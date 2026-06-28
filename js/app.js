/* ============================================================
   MuseLearn — App: router, rendering, progress, quizzes
   ============================================================ */
(function () {
  "use strict";
  const app = document.getElementById("app");
  const LESSONS = window.LESSON_INDEX;
  const STAGES = window.CURRICULUM;
  const CONTENT = window.CONTENT;
  const LV = window.LEVEL_LABELS;

  /* ---------- Progress (localStorage) ---------- */
  const PKEY = "muselearn.progress.v1";
  function loadProgress() { try { return new Set(JSON.parse(localStorage.getItem(PKEY)) || []); } catch (e) { return new Set(); } }
  function saveProgress(set) { try { localStorage.setItem(PKEY, JSON.stringify([...set])); } catch (e) {} }
  let DONE = loadProgress();
  const isDone = (id) => DONE.has(id);
  function toggleDone(id, val) {
    if (val === undefined) val = !DONE.has(id);
    val ? DONE.add(id) : DONE.delete(id);
    saveProgress(DONE);
    updateNavProgress();
  }
  const pct = () => Math.round((DONE.size / LESSONS.length) * 100);

  /* ---------- helpers ---------- */
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  function el(html) { const t = document.createElement("template"); t.innerHTML = html.trim(); return t.content.firstElementChild; }
  function ringSVG(percent, size) {
    const r = size / 2 - 3, c = 2 * Math.PI * r, off = c * (1 - percent / 100);
    return `<svg class="ring" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
      <circle class="bg" cx="${size / 2}" cy="${size / 2}" r="${r}" stroke-width="3"></circle>
      <circle class="fg" cx="${size / 2}" cy="${size / 2}" r="${r}" stroke-width="3" stroke-dasharray="${c}" stroke-dashoffset="${off}"></circle></svg>`;
  }
  function updateNavProgress() {
    const n = document.getElementById("navProg");
    if (n) n.outerHTML = navProgressHTML();
    // also refresh sidebar dots / cards if present
    document.querySelectorAll("[data-lessoncheck]").forEach((d) => {
      const id = d.getAttribute("data-lessoncheck");
      d.classList.toggle("complete", isDone(id));
    });
  }
  function navProgressHTML() {
    return `<span class="nav-progress" id="navProg" title="${DONE.size} of ${LESSONS.length} lessons complete">
      ${ringSVG(pct(), 30)}<span>${pct()}%</span></span>`;
  }

  function toast(msg) {
    const t = document.getElementById("toast");
    document.getElementById("toastMsg").textContent = msg;
    t.classList.add("show");
    clearTimeout(t._t); t._t = setTimeout(() => t.classList.remove("show"), 2600);
  }

  /* ---------- Reveal on scroll ---------- */
  let io;
  function observeReveals() {
    if (io) io.disconnect();
    io = new IntersectionObserver((entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.08 });
    document.querySelectorAll(".reveal").forEach((r) => io.observe(r));
  }

  /* ---------- Mount interactive widgets ---------- */
  let activeWidgets = [];
  function mountWidgets(scope) {
    cleanupWidgets();
    scope.querySelectorAll(".widget-mount").forEach((m) => {
      const name = m.getAttribute("data-widget");
      if (window.Widgets && window.Widgets[name]) {
        try { window.Widgets[name](m); activeWidgets.push(m); } catch (e) { console.warn("Widget failed:", name, e); }
      }
    });
  }
  function cleanupWidgets() {
    activeWidgets.forEach((m) => { if (m._cleanup) try { m._cleanup(); } catch (e) {} });
    activeWidgets = [];
  }

  /* ========================================================
     VIEWS
     ======================================================== */

  function viewHome() {
    const totalLessons = LESSONS.length;
    const totalMin = LESSONS.reduce((a, l) => a + (l.minutes || 0), 0);
    const stagesHTML = STAGES.map((s, i) => `
      <a class="path-card reveal" href="#/curriculum" style="animation-delay:${i * 60}ms">
        <div class="arc"></div>
        <div class="num">STAGE 0${i + 1}</div>
        <h3>${s.icon} ${s.name}</h3>
        <p>${esc(s.blurb)}</p>
      </a>`).join("");

    // featured lessons (one interactive from each stage)
    const featured = ["how-sound-works", "drum-programming", "eq", "loudness"]
      .map((id) => LESSONS.find((l) => l.id === id)).filter(Boolean);

    app.innerHTML = `
    <section class="hero"><div class="wrap"><div class="hero-grid">
      <div>
        <span class="pill">🎧 Free · self-paced · beginner-friendly</span>
        <h1>Learn to <span class="gradient-text">produce, mix &amp; master</span> music — from zero.</h1>
        <p class="lead">A guided, interactive course that takes you from "I've never opened a DAW" to confidently finishing your own tracks. Real audio demos. No fluff.</p>
        <div class="hero-actions">
          <a class="btn btn-primary" href="#/lesson/${LESSONS[0].id}">Start the first lesson →</a>
          <a class="btn btn-ghost" href="#/curriculum">Browse the curriculum</a>
        </div>
        <div class="hero-stats">
          <div class="stat"><div class="n gradient-text">${totalLessons}</div><div class="l">guided lessons</div></div>
          <div class="stat"><div class="n gradient-text">8</div><div class="l">interactive demos</div></div>
          <div class="stat"><div class="n gradient-text">${Math.round(totalMin / 60)}h+</div><div class="l">of material</div></div>
        </div>
      </div>
      <div class="hero-visual">
        <span class="label">// MIX BUS</span>
        <div class="eq-bars">${Array.from({ length: 28 }).map((_, i) => `<span style="animation-delay:${(i * 0.06).toFixed(2)}s"></span>`).join("")}</div>
      </div>
    </div></div></section>

    <section class="section"><div class="wrap">
      <div class="section-head center reveal">
        <span class="pill">The journey</span>
        <h2>Four stages, in the right order</h2>
        <p>Each stage builds on the last. Start at the very beginning — the Foundations track assumes you know nothing, on purpose.</p>
      </div>
      <div class="path">${stagesHTML}</div>
    </div></section>

    <section class="section" style="padding-top:0"><div class="wrap">
      <div class="section-head reveal">
        <span class="pill">Hands-on</span>
        <h2>Learn by <span class="gradient-text">doing</span>, not just reading</h2>
        <p>Play a real synthesized compressor, program a beat, sculpt an EQ curve and train your ears — right in the browser.</p>
      </div>
      <div class="modules">
        ${featured.map((l) => moduleCard(l, true)).join("")}
      </div>
    </div></section>

    ${footerHTML()}`;
    observeReveals();
    cleanupWidgets();
  }

  function moduleCard(l, showStage) {
    const done = isDone(l.id);
    return `<a class="module-card ${done ? "done" : ""}" href="#/lesson/${l.id}">
      <div class="mc-top">
        <div class="mc-icon">${done ? "✓" : l.icon}</div>
        <span class="mc-level lvl-${l.level}">${LV[l.level]}</span>
      </div>
      <h4>${esc(l.title)}</h4>
      <p>${esc(l.summary)}</p>
      <div class="mc-foot">
        ${showStage ? `<span>${l.stageIcon} ${l.stageName}</span>` : `<span>⏱ ${l.minutes} min</span>`}
        ${l.widgets ? `<span style="color:var(--accent-2)">● interactive</span>` : ""}
      </div>
    </a>`;
  }

  function viewCurriculum() {
    const blocks = STAGES.map((s, si) => {
      const total = s.lessons.length;
      const done = s.lessons.filter((l) => isDone(l.id)).length;
      const cards = s.lessons.map((l) => moduleCard(Object.assign({ stageIcon: s.icon, stageName: s.name }, l))).join("");
      return `<div class="stage-block reveal">
        <div class="stage-label">
          <span class="chip" style="background:${s.color}">STAGE 0${si + 1}</span>
          <h3>${s.icon} ${s.name}</h3>
          <span class="meta">${done}/${total} complete · ${esc(s.tagline)}</span>
        </div>
        <div class="modules">${cards}</div>
      </div>`;
    }).join("");

    app.innerHTML = `
    <section class="section"><div class="wrap">
      <div class="section-head reveal">
        <span class="pill">Curriculum</span>
        <h2>Your complete path to finished tracks</h2>
        <p>${LESSONS.length} lessons across four stages. Work top to bottom, or jump to what you need. Your progress saves automatically in this browser.</p>
      </div>
      ${blocks}
    </div></section>
    ${footerHTML()}`;
    observeReveals();
    cleanupWidgets();
  }

  function viewLesson(id) {
    const idx = LESSONS.findIndex((l) => l.id === id);
    if (idx < 0) { location.hash = "#/curriculum"; return; }
    const l = LESSONS[idx];
    const content = CONTENT[id] || { body: "<p>Lesson content coming soon.</p>" };
    const prev = LESSONS[idx - 1], next = LESSONS[idx + 1];

    app.innerHTML = `
    <div class="lesson-layout">
      ${sidebarHTML(id)}
      <div class="sb-backdrop" id="sbBackdrop"></div>
      <article class="lesson-main">
        <div class="lesson-breadcrumb"><a href="#/curriculum">Curriculum</a> › <span>${l.stageIcon} ${l.stageName}</span></div>
        <h1>${esc(l.title)}</h1>
        <div class="lesson-meta">
          <span class="pill">${l.stageIcon} ${l.stageName}</span>
          <span class="mc-level lvl-${l.level}" style="border-radius:6px">${LV[l.level]}</span>
          <span>⏱ ${l.minutes} min read</span>
          ${l.widgets ? `<span style="color:var(--accent-2)">● ${l.widgets.length} interactive demo${l.widgets.length > 1 ? "s" : ""}</span>` : ""}
        </div>
        <div class="lesson-body">${content.body}</div>
        ${content.quiz ? quizHTML(content.quiz, id) : ""}
        <div style="margin-top:36px">
          <button class="complete-btn ${isDone(id) ? "done" : ""}" id="completeBtn">
            <span>${isDone(id) ? "✓ Lesson completed" : "Mark lesson complete"}</span>
          </button>
        </div>
        <nav class="lesson-nav">
          ${prev ? `<a class="ln-btn" href="#/lesson/${prev.id}"><div class="dir">← Previous</div><div class="ttl">${esc(prev.title)}</div></a>` : `<button class="ln-btn" disabled><div class="dir">← Previous</div><div class="ttl">You're at the start</div></button>`}
          ${next ? `<a class="ln-btn next" href="#/lesson/${next.id}"><div class="dir">Next →</div><div class="ttl">${esc(next.title)}</div></a>` : `<a class="ln-btn next" href="#/curriculum"><div class="dir">Finished! →</div><div class="ttl">Back to curriculum</div></a>`}
        </nav>
      </article>
    </div>`;

    // wire up
    mountWidgets(app);
    wireQuiz(app);
    const cb = document.getElementById("completeBtn");
    cb.addEventListener("click", () => {
      const now = !isDone(id);
      toggleDone(id, now);
      cb.classList.toggle("done", now);
      cb.querySelector("span").textContent = now ? "✓ Lesson completed" : "Mark lesson complete";
      if (now) {
        toast(pct() === 100 ? "🎉 You finished the whole course!" : "Lesson complete — nice work!");
        // advance after a beat
        if (next) setTimeout(() => { if (location.hash.includes(id)) location.hash = "#/lesson/" + next.id; }, 850);
      }
      renderSidebarState();
    });
    wireSidebar();
    window.scrollTo(0, 0);
  }

  /* ---------- Lesson sidebar ---------- */
  function sidebarHTML(activeId) {
    const groups = STAGES.map((s) => {
      const open = s.lessons.some((l) => l.id === activeId);
      const lessons = s.lessons.map((l) => `
        <a class="sb-lesson ${l.id === activeId ? "active" : ""} ${isDone(l.id) ? "complete" : ""}" data-lessoncheck="${l.id}" href="#/lesson/${l.id}">
          <span class="dot">${isDone(l.id) ? "✓" : ""}</span><span>${esc(l.title)}</span>
        </a>`).join("");
      return `<div class="sb-module ${open ? "open" : ""}">
        <div class="sb-module-title"><span class="ic">${s.icon}</span><span>${s.name}</span><span class="caret">▶</span></div>
        <div class="sb-lessons">${lessons}</div>
      </div>`;
    }).join("");
    return `<aside class="lesson-sidebar" id="lessonSidebar">
      <a class="back" href="#/curriculum">← All lessons</a>
      <div class="sb-stage">Course outline</div>
      ${groups}
    </aside>`;
  }
  function renderSidebarState() {
    document.querySelectorAll("[data-lessoncheck]").forEach((a) => {
      const id = a.getAttribute("data-lessoncheck");
      a.classList.toggle("complete", isDone(id));
      a.querySelector(".dot").textContent = isDone(id) ? "✓" : "";
    });
  }
  function wireSidebar() {
    document.querySelectorAll(".sb-module-title").forEach((t) => {
      t.addEventListener("click", () => t.parentElement.classList.toggle("open"));
    });
    const sb = document.getElementById("lessonSidebar"), bd = document.getElementById("sbBackdrop");
    if (bd) bd.addEventListener("click", () => { sb.classList.remove("open"); bd.classList.remove("show"); });
    document.querySelectorAll(".sb-lesson").forEach((a) => a.addEventListener("click", () => { sb.classList.remove("open"); if (bd) bd.classList.remove("show"); }));
  }

  /* ---------- Quiz ---------- */
  function quizHTML(quiz, lessonId) {
    const qs = quiz.map((q, qi) => `
      <div class="quiz-q" data-qi="${qi}" data-answer="${q.answer}">
        <div class="qtext"><span class="qn">Q${qi + 1}</span>${esc(q.q)}</div>
        ${q.options.map((o, oi) => `
          <div class="quiz-opt" data-oi="${oi}"><span class="mark"></span><span>${esc(o)}</span></div>`).join("")}
        <div class="quiz-explain">${esc(q.explain)}</div>
      </div>`).join("");
    return `<div class="quiz" data-lesson="${lessonId}">
      <h4>🎯 Quick check</h4>
      <div class="qsub">Answer to test yourself — instant feedback, no pressure.</div>
      ${qs}
      <div class="quiz-result"></div>
    </div>`;
  }
  function wireQuiz(scope) {
    const quiz = scope.querySelector(".quiz");
    if (!quiz) return;
    const total = quiz.querySelectorAll(".quiz-q").length;
    let answered = 0, correct = 0;
    quiz.querySelectorAll(".quiz-q").forEach((qEl) => {
      const ans = +qEl.getAttribute("data-answer");
      qEl.querySelectorAll(".quiz-opt").forEach((opt) => {
        opt.addEventListener("click", () => {
          if (qEl.classList.contains("locked")) return;
          qEl.classList.add("locked");
          const chosen = +opt.getAttribute("data-oi");
          answered++;
          if (chosen === ans) { opt.classList.add("correct"); opt.querySelector(".mark").textContent = "✓"; correct++; }
          else {
            opt.classList.add("wrong"); opt.querySelector(".mark").textContent = "✕";
            const right = qEl.querySelector(`.quiz-opt[data-oi="${ans}"]`);
            right.classList.add("correct"); right.querySelector(".mark").textContent = "✓";
          }
          qEl.querySelectorAll(".quiz-opt").forEach((o) => o.classList.add("disabled"));
          qEl.querySelector(".quiz-explain").classList.add("show");
          if (answered === total) {
            const res = quiz.querySelector(".quiz-result");
            const score = Math.round((correct / total) * 100);
            res.classList.add("show");
            res.style.background = score >= 67 ? "rgba(52,211,153,.14)" : "rgba(251,191,36,.14)";
            res.style.color = score >= 67 ? "var(--good)" : "var(--warn)";
            res.textContent = `You scored ${correct}/${total} (${score}%) — ${score === 100 ? "perfect! 🎯" : score >= 67 ? "well done!" : "review the lesson and try again."}`;
          }
        });
      });
    });
  }

  /* ---------- Glossary ---------- */
  function viewGlossary() {
    const terms = [...window.GLOSSARY].sort((a, b) => a.term.localeCompare(b.term));
    const grid = (list) => list.map((t) => `
      <div class="gloss-item" data-term="${esc(t.term.toLowerCase())} ${esc(t.def.toLowerCase())}">
        <dt>${esc(t.term)} <span class="tag">${esc(t.cat)}</span></dt>
        <dd>${esc(t.def)}</dd>
      </div>`).join("");
    app.innerHTML = `
    <section class="section"><div class="wrap">
      <div class="section-head reveal">
        <span class="pill">Reference</span>
        <h2>Glossary</h2>
        <p>${terms.length} essential terms, in plain English. Search to jump straight to what you need.</p>
      </div>
      <div class="glossary-search"><input type="text" id="glossSearch" placeholder="Search terms… (e.g. LUFS, compression, reverb)" autocomplete="off"></div>
      <dl class="glossary-grid" id="glossGrid">${grid(terms)}</dl>
      <p class="muted" id="glossEmpty" style="display:none;margin-top:20px">No terms match your search.</p>
    </div></section>
    ${footerHTML()}`;
    observeReveals();
    cleanupWidgets();
    const input = document.getElementById("glossSearch");
    input.addEventListener("input", () => {
      const q = input.value.trim().toLowerCase();
      let shown = 0;
      document.querySelectorAll(".gloss-item").forEach((it) => {
        const match = it.getAttribute("data-term").includes(q);
        it.style.display = match ? "" : "none"; if (match) shown++;
      });
      document.getElementById("glossEmpty").style.display = shown ? "none" : "block";
    });
  }

  /* ---------- About ---------- */
  function viewAbout() {
    app.innerHTML = `
    <section class="section"><div class="wrap" style="max-width:780px">
      <div class="section-head reveal">
        <span class="pill">About</span>
        <h2>Why MuseLearn exists</h2>
        <p>Learning music production usually means stitching together a hundred scattered YouTube videos, forum posts and contradictory blog articles. MuseLearn pulls the essentials into one clear, ordered path.</p>
      </div>
      <div class="lesson-body reveal">
        <h2>How it's built</h2>
        <p>The curriculum moves in the order a real track is made — <strong>Foundations → Production → Mixing → Mastering</strong> — and the Foundations track genuinely assumes zero experience. Every concept is explained in plain English first, with concrete numbers and starting points where they help.</p>
        <h2>Learn by doing</h2>
        <p>The interactive demos are all synthesized live in your browser with the Web Audio API — no files to download. Sculpt an EQ curve, drive a real compressor, program a beat, train your ears on frequencies, and watch why a crushed master loses the loudness war. Hearing a concept beats reading about it.</p>
        <div class="callout key"><span class="ic">🔑</span><div class="ct"><strong>Your progress is private</strong>Lesson completion is saved only in this browser's local storage. Nothing is sent anywhere, and there's no account to create.</div></div>
        <h2>A note on accuracy</h2>
        <p>Content was compiled and cross-checked against widely respected industry sources — iZotope, Sound on Sound, Mastering The Mix, FabFilter, Mike Senior's <em>Mixing Secrets</em>, Sweetwater, Attack Magazine, and the streaming platforms' own published specs. Loudness targets in particular change over time, so always re-verify a platform's current numbers before a release.</p>
        <h2>Keep going</h2>
        <p>Reading is the start — the real learning happens when you open your DAW and apply one idea at a time. Finish a lesson, then go try it on a track. Then come back for the next.</p>
        <p style="margin-top:30px"><a class="btn btn-primary" href="#/lesson/${LESSONS[0].id}">Start learning →</a></p>
      </div>
    </div></section>
    ${footerHTML()}`;
    observeReveals();
    cleanupWidgets();
  }

  function footerHTML() {
    return `<footer class="footer"><div class="wrap">
      <div class="footer-grid">
        <div>
          <div class="fbrand"><span class="brand-mark" style="width:30px;height:30px"><svg viewBox="0 0 32 32" fill="none"><path d="M11 9v10.2A3.5 3.5 0 1 0 13 22V13l8-2v6.2A3.5 3.5 0 1 0 23 19V7z" fill="#0a0b0f"/></svg></span> MuseLearn</div>
          <p class="disc">A free, interactive course for learning music production, mixing and mastering — from absolute beginner to confident finisher.</p>
        </div>
        <div>
          <h5>Curriculum</h5>
          ${STAGES.map((s) => `<a href="#/curriculum">${s.icon} ${s.name}</a>`).join("")}
        </div>
        <div>
          <h5>Resources</h5>
          <a href="#/curriculum">All lessons</a>
          <a href="#/glossary">Glossary</a>
          <a href="#/about">About</a>
          <a href="#/lesson/${LESSONS[0].id}">Start learning</a>
        </div>
      </div>
      <div class="footer-bottom">
        <span>Built for learners. Not affiliated with any DAW or plugin maker.</span>
        <span>${pct()}% of the course complete in this browser</span>
      </div>
    </div></footer>`;
  }

  /* ========================================================
     ROUTER
     ======================================================== */
  function router() {
    const hash = location.hash.replace(/^#/, "") || "/";
    const parts = hash.split("/").filter(Boolean);
    cleanupWidgets();
    if (parts[0] === "lesson" && parts[1]) viewLesson(parts[1]);
    else if (parts[0] === "curriculum") viewCurriculum();
    else if (parts[0] === "glossary") viewGlossary();
    else if (parts[0] === "about") viewAbout();
    else viewHome();
    // refresh nav active + progress
    insertNavProgress();
    highlightNav(parts[0] || "");
  }

  function insertNavProgress() {
    const links = document.getElementById("navLinks");
    if (!links) return;
    let np = document.getElementById("navProg");
    if (np) np.remove();
    links.insertAdjacentHTML("afterbegin", navProgressHTML());
  }
  function highlightNav(section) {
    document.querySelectorAll(".nav-links a").forEach((a) => {
      const href = a.getAttribute("href").replace("#/", "").split("/")[0];
      a.style.color = "";
      if ((href === "" && section === "") || (href && href === section)) a.style.color = "var(--text)";
    });
  }

  /* mobile menu */
  document.getElementById("menuToggle").addEventListener("click", () => {
    const links = document.getElementById("navLinks");
    const open = links.style.display === "flex";
    links.style.cssText = open ? "" : "display:flex;position:absolute;top:64px;left:0;right:0;flex-direction:column;background:var(--bg-elev);padding:14px;border-bottom:1px solid var(--border);gap:6px";
  });
  // close mobile menu on nav click
  document.getElementById("navLinks").addEventListener("click", (e) => {
    if (e.target.tagName === "A" && window.innerWidth <= 980) document.getElementById("navLinks").style.cssText = "";
  });

  window.addEventListener("hashchange", router);
  router();
})();
