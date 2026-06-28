/* ============================================================
   MuseLearn — Interactive Web Audio widgets
   All sound is synthesized in-browser (no audio files needed).
   Each widget: window.Widgets.<name>(rootEl)
   ============================================================ */
(function () {
  "use strict";

  let AC = null;
  function ctx() {
    if (!AC) AC = new (window.AudioContext || window.webkitAudioContext)();
    if (AC.state === "suspended") AC.resume();
    return AC;
  }
  const dpr = () => Math.min(window.devicePixelRatio || 1, 2);

  // High-DPI canvas helper
  function fitCanvas(c, h) {
    const w = c.clientWidth || c.parentElement.clientWidth;
    c.width = w * dpr();
    c.height = h * dpr();
    c.style.height = h + "px";
    const g = c.getContext("2d");
    g.setTransform(dpr(), 0, 0, dpr(), 0, 0);
    return { g, w, h };
  }
  const css = (v) => getComputedStyle(document.documentElement).getPropertyValue(v).trim();

  // Map a frequency (20..20000) to x using log scale
  function fx(freq, w, pad) {
    const min = Math.log10(20), max = Math.log10(20000);
    return pad + ((Math.log10(freq) - min) / (max - min)) * (w - 2 * pad);
  }

  function widgetShell(root, opts) {
    root.classList.add("widget");
    root.innerHTML = `
      <div class="widget-head"><span class="tag">${opts.tag || "Try it"}</span><h4>${opts.title}</h4></div>
      ${opts.desc ? `<p class="desc">${opts.desc}</p>` : ""}
      <div class="widget-inner"></div>
      <div class="audio-note">🔊 Turn your volume to a comfortable level. Sound starts only when you press play.</div>`;
    return root.querySelector(".widget-inner");
  }

  // small helper to build a labeled slider
  function slider(parent, label, min, max, val, step, fmt) {
    const wrap = document.createElement("div");
    wrap.className = "control";
    wrap.innerHTML = `<label>${label} <b></b></label><input type="range" min="${min}" max="${max}" step="${step}" value="${val}">`;
    parent.appendChild(wrap);
    const input = wrap.querySelector("input");
    const out = wrap.querySelector("b");
    const render = () => (out.textContent = fmt ? fmt(+input.value) : input.value);
    input.addEventListener("input", render);
    render();
    return input;
  }

  const Widgets = {};

  /* ---------------------------------------------------------
     1. FREQUENCY EXPLORER — tone generator + spectrum position
     --------------------------------------------------------- */
  Widgets.freqExplorer = function (root) {
    const inner = widgetShell(root, {
      title: "Frequency Explorer",
      tag: "Ear training",
      desc: "Drag the slider to hear different frequencies and see where they sit on the audible spectrum (20 Hz – 20 kHz). Train your ears to recognise the regions you'll EQ later.",
    });
    const canvas = document.createElement("canvas");
    inner.appendChild(canvas);
    const ctrls = document.createElement("div");
    ctrls.className = "controls";
    inner.appendChild(ctrls);

    const freqIn = slider(ctrls, "Frequency", Math.log10(20), Math.log10(20000), Math.log10(440), 0.001,
      (v) => Math.round(Math.pow(10, v)) + " Hz");
    const gainIn = slider(ctrls, "Volume", 0, 0.5, 0.18, 0.01, (v) => Math.round(v * 200) + "%");

    const btnRow = document.createElement("div");
    btnRow.className = "wbtn-row";
    btnRow.innerHTML = `<button class="wbtn play">▶ Play tone</button>
      <button class="wbtn sweep">↗ Sweep low→high</button>`;
    inner.appendChild(btnRow);

    const bands = [
      ["Sub", 20, 60, "--band-sub"], ["Bass", 60, 250, "--band-bass"],
      ["Low-mid", 250, 500, "--band-lowmid"], ["Mid", 500, 2000, "--band-mid"],
      ["High-mid", 2000, 6000, "--band-himid"], ["Air", 6000, 20000, "--band-high"],
    ];
    const curFreq = () => Math.pow(10, +freqIn.value);

    function draw() {
      const { g, w, h } = fitCanvas(canvas, 150);
      const pad = 8;
      g.clearRect(0, 0, w, h);
      bands.forEach(([name, lo, hi, c]) => {
        const x1 = fx(lo, w, pad), x2 = fx(hi, w, pad);
        g.fillStyle = css(c) + "22";
        g.fillRect(x1, 10, x2 - x1, h - 34);
        g.fillStyle = css(c);
        g.font = "600 10px Inter";
        g.textAlign = "center";
        g.fillText(name, (x1 + x2) / 2, h - 8);
      });
      // gridlines
      g.fillStyle = css("--text-faint");
      g.font = "500 9px JetBrains Mono";
      [50, 100, 500, 1000, 5000, 10000].forEach((f) => {
        const x = fx(f, w, pad);
        g.fillText(f >= 1000 ? f / 1000 + "k" : f, x, h - 20);
      });
      // marker
      const x = fx(curFreq(), w, pad);
      g.strokeStyle = css("--accent-2");
      g.lineWidth = 2;
      g.beginPath(); g.moveTo(x, 6); g.lineTo(x, h - 30); g.stroke();
      g.fillStyle = css("--accent-2");
      g.beginPath(); g.arc(x, 6, 4, 0, 7); g.fill();
    }

    let osc = null, gain = null, playing = false, sweeping = false;
    const playBtn = btnRow.querySelector(".play");
    function stop() {
      if (osc) { try { osc.stop(); } catch (e) {} osc = null; }
      playing = false; sweeping = false;
      playBtn.classList.remove("active");
      playBtn.textContent = "▶ Play tone";
    }
    function start() {
      const c = ctx();
      osc = c.createOscillator();
      gain = c.createGain();
      osc.type = "sine";
      osc.frequency.value = curFreq();
      gain.gain.value = +gainIn.value;
      osc.connect(gain).connect(c.destination);
      osc.start();
      playing = true;
      playBtn.classList.add("active");
      playBtn.textContent = "■ Stop";
    }
    playBtn.onclick = () => (playing ? stop() : start());
    freqIn.addEventListener("input", () => { if (osc) osc.frequency.setTargetAtTime(curFreq(), ctx().currentTime, 0.01); draw(); });
    gainIn.addEventListener("input", () => { if (gain) gain.gain.setTargetAtTime(+gainIn.value, ctx().currentTime, 0.01); });

    btnRow.querySelector(".sweep").onclick = () => {
      if (!playing) start();
      sweeping = true;
      const c = ctx(), t = c.currentTime;
      osc.frequency.cancelScheduledValues(t);
      osc.frequency.setValueAtTime(40, t);
      osc.frequency.exponentialRampToValueAtTime(16000, t + 6);
      const t0 = performance.now();
      (function anim() {
        if (!sweeping) return;
        const p = Math.min((performance.now() - t0) / 6000, 1);
        const f = 40 * Math.pow(16000 / 40, p);
        freqIn.value = Math.log10(f);
        freqIn.dispatchEvent(new Event("input"));
        if (p < 1) requestAnimationFrame(anim); else sweeping = false;
      })();
    };
    draw();
    window.addEventListener("resize", draw);
    root._cleanup = stop;
  };

  /* ---------------------------------------------------------
     2. HARMONIC SERIES — build timbre from harmonics
     --------------------------------------------------------- */
  Widgets.harmonics = function (root) {
    const inner = widgetShell(root, {
      title: "The Harmonic Series & Timbre",
      tag: "Sound design",
      desc: "A real instrument is a fundamental plus harmonics stacked on top. Toggle harmonics on/off and change their levels to hear how the same note changes character (timbre).",
    });
    const canvas = document.createElement("canvas");
    inner.appendChild(canvas);
    const grid = document.createElement("div");
    grid.className = "controls";
    grid.style.marginTop = "16px";
    inner.appendChild(grid);

    const N = 8, levels = [1, 0, 0, 0, 0, 0, 0, 0];
    const fund = 130.81; // C3
    for (let i = 0; i < N; i++) {
      const s = slider(grid, (i + 1) + (i === 0 ? " (fund)" : "× = " + Math.round(fund * (i + 1)) + "Hz"),
        0, 1, levels[i], 0.01, (v) => Math.round(v * 100) + "%");
      s.dataset.h = i;
      s.addEventListener("input", () => { levels[i] = +s.value; rebuild(); draw(); });
    }
    const btnRow = document.createElement("div");
    btnRow.className = "wbtn-row";
    btnRow.innerHTML = `<button class="wbtn play">▶ Play</button>
      <button class="wbtn p1">Sine (pure)</button><button class="wbtn p2">Sawtooth-ish</button><button class="wbtn p3">Square-ish</button>`;
    inner.appendChild(btnRow);

    let oscs = [], gains = [], master = null, playing = false;
    function build() {
      const c = ctx();
      master = c.createGain(); master.gain.value = 0.0;
      master.connect(c.destination);
      for (let i = 0; i < N; i++) {
        const o = c.createOscillator(), gn = c.createGain();
        o.type = "sine"; o.frequency.value = fund * (i + 1);
        gn.gain.value = levels[i] * (0.22 / (i + 1));
        o.connect(gn).connect(master); o.start();
        oscs.push(o); gains.push(gn);
      }
    }
    function rebuild() {
      if (!playing) return;
      const c = ctx();
      for (let i = 0; i < N; i++) gains[i].gain.setTargetAtTime(levels[i] * (0.22 / (i + 1)), c.currentTime, 0.02);
    }
    const playBtn = btnRow.querySelector(".play");
    function stop() {
      oscs.forEach((o) => { try { o.stop(); } catch (e) {} });
      oscs = []; gains = []; playing = false;
      playBtn.classList.remove("active"); playBtn.textContent = "▶ Play";
    }
    playBtn.onclick = () => {
      if (playing) return stop();
      build(); playing = true;
      master.gain.setTargetAtTime(1, ctx().currentTime, 0.02);
      playBtn.classList.add("active"); playBtn.textContent = "■ Stop";
    };
    function preset(arr) {
      for (let i = 0; i < N; i++) { levels[i] = arr[i] || 0; const sl = grid.querySelectorAll("input")[i]; sl.value = levels[i]; sl.dispatchEvent(new Event("input")); }
      rebuild(); draw();
    }
    btnRow.querySelector(".p1").onclick = () => preset([1]);
    btnRow.querySelector(".p2").onclick = () => preset([1, .5, .33, .25, .2, .16, .14, .12]); // saw: 1/n
    btnRow.querySelector(".p3").onclick = () => preset([1, 0, .33, 0, .2, 0, .14, 0]); // square: odd 1/n

    function draw() {
      const { g, w, h } = fitCanvas(canvas, 140);
      g.clearRect(0, 0, w, h);
      const samples = w;
      g.strokeStyle = css("--accent"); g.lineWidth = 2; g.beginPath();
      for (let x = 0; x < samples; x++) {
        const t = (x / samples) * (Math.PI * 2 * 2); // 2 cycles
        let y = 0, norm = 0;
        for (let i = 0; i < N; i++) { y += levels[i] * Math.sin(t * (i + 1)) / (i + 1); norm += levels[i] / (i + 1); }
        y = norm ? y / norm : 0;
        const py = h / 2 - y * (h / 2 - 12);
        x === 0 ? g.moveTo(x, py) : g.lineTo(x, py);
      }
      g.stroke();
      g.strokeStyle = css("--border"); g.lineWidth = 1;
      g.beginPath(); g.moveTo(0, h / 2); g.lineTo(w, h / 2); g.stroke();
    }
    draw();
    window.addEventListener("resize", draw);
    root._cleanup = stop;
  };

  /* ---------------------------------------------------------
     3. INTERACTIVE EQ — 4-band EQ on pink noise + curve
     --------------------------------------------------------- */
  Widgets.eq = function (root) {
    const inner = widgetShell(root, {
      title: "Interactive 4-Band EQ",
      tag: "Mixing",
      desc: "Press play to hear looping pink noise (it contains all frequencies). Boost and cut each band and watch the response curve — this is exactly how you sculpt tone in a mix.",
    });
    const canvas = document.createElement("canvas");
    inner.appendChild(canvas);
    const ctrls = document.createElement("div");
    ctrls.className = "controls";
    ctrls.style.marginTop = "16px";
    inner.appendChild(ctrls);

    const bandDefs = [
      { name: "Low shelf", type: "lowshelf", f: 120 },
      { name: "Low-mid (mud)", type: "peaking", f: 350 },
      { name: "Presence", type: "peaking", f: 3000 },
      { name: "High shelf (air)", type: "highshelf", f: 9000 },
    ];
    const gainsDb = [0, 0, 0, 0];
    bandDefs.forEach((b, i) => {
      const s = slider(ctrls, b.name + " @ " + (b.f >= 1000 ? b.f / 1000 + "k" : b.f), -18, 18, 0, 0.5, (v) => (v > 0 ? "+" : "") + v + " dB");
      s.addEventListener("input", () => { gainsDb[i] = +s.value; if (filters[i]) filters[i].gain.value = +s.value; draw(); });
    });
    const btnRow = document.createElement("div");
    btnRow.className = "wbtn-row";
    btnRow.innerHTML = `<button class="wbtn play">▶ Play pink noise</button><button class="wbtn reset">Reset bands</button>`;
    inner.appendChild(btnRow);

    let src = null, filters = [], playing = false;
    function makeNoise(c) {
      const len = c.sampleRate * 2, buf = c.createBuffer(1, len, c.sampleRate), d = buf.getChannelData(0);
      let b0 = 0, b1 = 0, b2 = 0; // pink-ish filter
      for (let i = 0; i < len; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.99765 * b0 + white * 0.0990460;
        b1 = 0.96300 * b1 + white * 0.2965164;
        b2 = 0.57000 * b2 + white * 1.0526913;
        d[i] = (b0 + b1 + b2 + white * 0.1848) * 0.05;
      }
      return buf;
    }
    const playBtn = btnRow.querySelector(".play");
    function stop() {
      if (src) { try { src.stop(); } catch (e) {} src = null; }
      filters = []; playing = false;
      playBtn.classList.remove("active"); playBtn.textContent = "▶ Play pink noise";
    }
    playBtn.onclick = () => {
      if (playing) return stop();
      const c = ctx();
      src = c.createBufferSource(); src.buffer = makeNoise(c); src.loop = true;
      let node = src;
      filters = bandDefs.map((b, i) => {
        const f = c.createBiquadFilter(); f.type = b.type; f.frequency.value = b.f;
        f.Q.value = b.type === "peaking" ? 1 : 0.7; f.gain.value = gainsDb[i];
        node.connect(f); node = f; return f;
      });
      const out = c.createGain(); out.gain.value = 0.7; node.connect(out).connect(c.destination);
      src.start(); playing = true;
      playBtn.classList.add("active"); playBtn.textContent = "■ Stop";
    };
    btnRow.querySelector(".reset").onclick = () => {
      ctrls.querySelectorAll("input").forEach((s, i) => { s.value = 0; gainsDb[i] = 0; if (filters[i]) filters[i].gain.value = 0; s.dispatchEvent(new Event("input")); });
      draw();
    };

    // compute combined biquad magnitude response
    function bandResponse(type, f0, gainDb, Q, f) {
      const A = Math.pow(10, gainDb / 40), w0 = 2 * Math.PI * f0 / 48000;
      const cw = Math.cos(w0), sw = Math.sin(w0), alpha = sw / (2 * Q);
      let b0, b1, b2, a0, a1, a2;
      if (type === "peaking") {
        b0 = 1 + alpha * A; b1 = -2 * cw; b2 = 1 - alpha * A; a0 = 1 + alpha / A; a1 = -2 * cw; a2 = 1 - alpha / A;
      } else if (type === "lowshelf") {
        const s = 2 * Math.sqrt(A) * alpha;
        b0 = A * ((A + 1) - (A - 1) * cw + s); b1 = 2 * A * ((A - 1) - (A + 1) * cw); b2 = A * ((A + 1) - (A - 1) * cw - s);
        a0 = (A + 1) + (A - 1) * cw + s; a1 = -2 * ((A - 1) + (A + 1) * cw); a2 = (A + 1) + (A - 1) * cw - s;
      } else {
        const s = 2 * Math.sqrt(A) * alpha;
        b0 = A * ((A + 1) + (A - 1) * cw + s); b1 = -2 * A * ((A - 1) + (A + 1) * cw); b2 = A * ((A + 1) + (A - 1) * cw - s);
        a0 = (A + 1) - (A - 1) * cw + s; a1 = 2 * ((A - 1) - (A + 1) * cw); a2 = (A + 1) - (A - 1) * cw - s;
      }
      const w = 2 * Math.PI * f / 48000, phi = Math.pow(Math.sin(w / 2), 2);
      const num = Math.pow(b0 + b1 + b2, 2) - 4 * (b0 * b1 + 4 * b0 * b2 + b1 * b2) * phi + 16 * b0 * b2 * phi * phi;
      const den = Math.pow(a0 + a1 + a2, 2) - 4 * (a0 * a1 + 4 * a0 * a2 + a1 * a2) * phi + 16 * a0 * a2 * phi * phi;
      return 10 * Math.log10(num / den);
    }
    function draw() {
      const { g, w, h } = fitCanvas(canvas, 160);
      const pad = 10; g.clearRect(0, 0, w, h);
      // 0 dB line + grid
      g.strokeStyle = css("--border"); g.lineWidth = 1;
      [-12, 0, 12].forEach((db) => {
        const y = h / 2 - (db / 18) * (h / 2 - 14);
        g.beginPath(); g.moveTo(pad, y); g.lineTo(w - pad, y); g.stroke();
        g.fillStyle = css("--text-faint"); g.font = "500 9px JetBrains Mono"; g.textAlign = "left";
        g.fillText((db > 0 ? "+" : "") + db, pad + 2, y - 2);
      });
      // curve
      g.beginPath();
      for (let x = pad; x <= w - pad; x++) {
        const min = Math.log10(20), max = Math.log10(20000);
        const f = Math.pow(10, min + ((x - pad) / (w - 2 * pad)) * (max - min));
        let db = 0;
        bandDefs.forEach((b, i) => { db += bandResponse(b.type, b.f, gainsDb[i], b.type === "peaking" ? 1 : 0.7, f); });
        const y = h / 2 - (db / 18) * (h / 2 - 14);
        x === pad ? g.moveTo(x, y) : g.lineTo(x, y);
      }
      const grad = g.createLinearGradient(0, 0, w, 0);
      grad.addColorStop(0, css("--accent")); grad.addColorStop(1, css("--accent-2"));
      g.strokeStyle = grad; g.lineWidth = 2.5; g.stroke();
      g.lineTo(w - pad, h / 2); g.lineTo(pad, h / 2); g.closePath();
      g.fillStyle = css("--accent") + "18"; g.fill();
    }
    draw();
    window.addEventListener("resize", draw);
    root._cleanup = stop;
  };

  /* ---------------------------------------------------------
     4. COMPRESSOR — transfer curve + live gain reduction
     --------------------------------------------------------- */
  Widgets.compressor = function (root) {
    const inner = widgetShell(root, {
      title: "Compressor Visualizer",
      tag: "Dynamics",
      desc: "A looping drum-ish pulse runs through a real compressor. Adjust threshold and ratio to see the transfer curve bend and watch live gain reduction. Lower threshold + higher ratio = more squashing.",
    });
    const wrap = document.createElement("div");
    wrap.style.cssText = "display:flex;gap:16px;flex-wrap:wrap";
    const canvas = document.createElement("canvas");
    canvas.style.cssText = "flex:1;min-width:220px";
    const meterC = document.createElement("canvas");
    meterC.style.cssText = "width:70px;flex:0 0 70px";
    wrap.appendChild(canvas); wrap.appendChild(meterC);
    inner.appendChild(wrap);
    const ctrls = document.createElement("div");
    ctrls.className = "controls"; ctrls.style.marginTop = "16px";
    inner.appendChild(ctrls);

    const p = { threshold: -28, ratio: 4, attack: 0.01, release: 0.18, makeup: 0 };
    slider(ctrls, "Threshold", -60, 0, p.threshold, 1, (v) => v + " dB").addEventListener("input", (e) => { p.threshold = +e.target.value; comp && (comp.threshold.value = p.threshold); draw(); });
    slider(ctrls, "Ratio", 1, 20, p.ratio, 0.5, (v) => v + ":1").addEventListener("input", (e) => { p.ratio = +e.target.value; comp && (comp.ratio.value = p.ratio); draw(); });
    slider(ctrls, "Attack", 0, 100, 10, 1, (v) => v + " ms").addEventListener("input", (e) => { p.attack = +e.target.value / 1000; comp && (comp.attack.value = p.attack); });
    slider(ctrls, "Release", 20, 600, 180, 10, (v) => v + " ms").addEventListener("input", (e) => { p.release = +e.target.value / 1000; comp && (comp.release.value = p.release); });
    slider(ctrls, "Makeup gain", 0, 18, 0, 0.5, (v) => "+" + v + " dB").addEventListener("input", (e) => { p.makeup = +e.target.value; makeup && (makeup.gain.value = Math.pow(10, p.makeup / 20)); });

    const btnRow = document.createElement("div"); btnRow.className = "wbtn-row";
    btnRow.innerHTML = `<button class="wbtn play">▶ Play loop</button>`;
    inner.appendChild(btnRow);
    const readout = document.createElement("div"); readout.className = "readout";
    readout.innerHTML = `Gain reduction: <b id="grv">0.0 dB</b>`;
    inner.appendChild(readout);

    let comp = null, makeup = null, playing = false, timer = null, loopT = null;
    function kick(c, t, freq, dur, type) {
      const o = c.createOscillator(), g = c.createGain();
      o.type = type || "sine";
      o.frequency.setValueAtTime(freq, t);
      o.frequency.exponentialRampToValueAtTime(freq * 0.4, t + dur);
      g.gain.setValueAtTime(0.9, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + dur);
      o.connect(g).connect(comp); o.start(t); o.stop(t + dur);
    }
    function hat(c, t) {
      const b = c.createBuffer(1, c.sampleRate * 0.05, c.sampleRate), d = b.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 3);
      const s = c.createBufferSource(); s.buffer = b;
      const f = c.createBiquadFilter(); f.type = "highpass"; f.frequency.value = 7000;
      const g = c.createGain(); g.gain.value = 0.25;
      s.connect(f).connect(g).connect(comp); s.start(t);
    }
    const playBtn = btnRow.querySelector(".play");
    function stop() {
      playing = false; clearInterval(timer); clearInterval(loopT);
      playBtn.classList.remove("active"); playBtn.textContent = "▶ Play loop";
    }
    playBtn.onclick = () => {
      if (playing) return stop();
      const c = ctx();
      comp = c.createDynamicsCompressor();
      comp.threshold.value = p.threshold; comp.ratio.value = p.ratio;
      comp.attack.value = p.attack; comp.release.value = p.release; comp.knee.value = 6;
      makeup = c.createGain(); makeup.gain.value = Math.pow(10, p.makeup / 20);
      comp.connect(makeup).connect(c.destination);
      playing = true;
      playBtn.classList.add("active"); playBtn.textContent = "■ Stop";
      let step = 0;
      const bpm = 120, sixteenth = 60 / bpm / 4;
      const tick = () => {
        const t = c.currentTime + 0.04;
        if (step % 4 === 0) kick(c, t, 150, 0.18);     // beats
        if (step % 8 === 4) kick(c, t, 220, 0.22, "triangle"); // snare-ish
        hat(c, t);
        step = (step + 1) % 16;
      };
      loopT = setInterval(tick, sixteenth * 1000);
      timer = setInterval(() => {
        if (comp) document.getElementById("grv").textContent = comp.reduction.toFixed(1) + " dB";
        drawMeter(comp ? comp.reduction : 0);
      }, 60);
    };

    function draw() {
      const { g, w, h } = fitCanvas(canvas, 180);
      const pad = 24; g.clearRect(0, 0, w, h);
      const x0 = pad, y0 = h - pad, sz = Math.min(w - 2 * pad, h - 2 * pad);
      // axes
      g.strokeStyle = css("--border"); g.lineWidth = 1;
      g.strokeRect(x0, y0 - sz, sz, sz);
      g.fillStyle = css("--text-faint"); g.font = "500 9px JetBrains Mono"; g.textAlign = "center";
      g.fillText("input →", x0 + sz / 2, h - 6);
      g.save(); g.translate(10, y0 - sz / 2); g.rotate(-Math.PI / 2); g.fillText("output →", 0, 0); g.restore();
      // unity reference
      g.strokeStyle = css("--border-strong"); g.setLineDash([4, 4]);
      g.beginPath(); g.moveTo(x0, y0); g.lineTo(x0 + sz, y0 - sz); g.stroke(); g.setLineDash([]);
      // transfer curve: db in -60..0
      g.beginPath();
      for (let i = 0; i <= 60; i++) {
        const inDb = -60 + i;
        let outDb = inDb;
        if (inDb > p.threshold) outDb = p.threshold + (inDb - p.threshold) / p.ratio;
        outDb += p.makeup; if (outDb > 0) outDb = 0;
        const x = x0 + ((inDb + 60) / 60) * sz;
        const y = y0 - ((outDb + 60) / 60) * sz;
        i === 0 ? g.moveTo(x, y) : g.lineTo(x, y);
      }
      g.strokeStyle = css("--accent"); g.lineWidth = 2.5; g.stroke();
      // threshold marker
      const tx = x0 + ((p.threshold + 60) / 60) * sz;
      g.strokeStyle = css("--bad"); g.lineWidth = 1; g.setLineDash([3, 3]);
      g.beginPath(); g.moveTo(tx, y0); g.lineTo(tx, y0 - sz); g.stroke(); g.setLineDash([]);
    }
    function drawMeter(reduction) {
      const { g, w, h } = fitCanvas(meterC, 180);
      g.clearRect(0, 0, w, h);
      g.fillStyle = css("--bg-elev-2"); g.fillRect(w / 2 - 12, 10, 24, h - 30);
      const amt = Math.min(-reduction / 24, 1);
      g.fillStyle = css("--bad");
      g.fillRect(w / 2 - 12, 10, 24, amt * (h - 30));
      g.fillStyle = css("--text-faint"); g.font = "600 9px JetBrains Mono"; g.textAlign = "center";
      g.fillText("GR", w / 2, h - 8);
    }
    draw(); drawMeter(0);
    window.addEventListener("resize", draw);
    root._cleanup = stop;
  };

  /* ---------------------------------------------------------
     5. BEAT SEQUENCER — programmable drum grid
     --------------------------------------------------------- */
  Widgets.sequencer = function (root) {
    const inner = widgetShell(root, {
      title: "Beat Maker",
      tag: "Production",
      desc: "Click the cells to program a 16-step pattern, then press play. Try a four-on-the-floor (kick on every 4th step) or load a preset. Adjust tempo and swing to feel how groove changes.",
    });
    const rows = [
      { name: "Kick", key: "kick" }, { name: "Snare", key: "snare" },
      { name: "Clap", key: "clap" }, { name: "Hat", key: "hat" }, { name: "Open hat", key: "ohat" },
    ];
    const STEPS = 16;
    const pat = {};
    rows.forEach((r) => (pat[r.key] = new Array(STEPS).fill(false)));

    const gridEl = document.createElement("div");
    gridEl.style.cssText = "display:flex;flex-direction:column;gap:6px;overflow-x:auto;padding-bottom:6px";
    inner.appendChild(gridEl);
    const cells = {};
    rows.forEach((r) => {
      const row = document.createElement("div");
      row.style.cssText = "display:flex;align-items:center;gap:6px";
      const lbl = document.createElement("div");
      lbl.textContent = r.name;
      lbl.style.cssText = "width:64px;flex:0 0 64px;font-size:12px;color:var(--text-dim);font-weight:600";
      row.appendChild(lbl);
      cells[r.key] = [];
      for (let i = 0; i < STEPS; i++) {
        const c = document.createElement("button");
        c.style.cssText = `width:26px;height:26px;flex:0 0 26px;border-radius:6px;border:1px solid var(--border);background:${i % 4 === 0 ? "var(--bg-elev-2)" : "var(--bg-elev)"};transition:.1s`;
        c.onclick = () => { pat[r.key][i] = !pat[r.key][i]; paint(); };
        row.appendChild(c); cells[r.key].push(c);
      }
      gridEl.appendChild(row);
    });
    function paint(active) {
      rows.forEach((r) => cells[r.key].forEach((c, i) => {
        c.style.background = pat[r.key][i] ? "var(--accent)" : (i % 4 === 0 ? "var(--bg-elev-2)" : "var(--bg-elev)");
        c.style.boxShadow = active === i ? "0 0 0 2px var(--accent-2)" : "none";
      }));
    }
    const ctrls = document.createElement("div"); ctrls.className = "controls"; ctrls.style.marginTop = "16px";
    inner.appendChild(ctrls);
    let bpm = 120, swing = 0;
    slider(ctrls, "Tempo", 70, 170, 120, 1, (v) => v + " BPM").addEventListener("input", (e) => (bpm = +e.target.value));
    slider(ctrls, "Swing", 0, 60, 0, 1, (v) => 50 + v / 2 + "%").addEventListener("input", (e) => (swing = +e.target.value));

    const btnRow = document.createElement("div"); btnRow.className = "wbtn-row";
    btnRow.innerHTML = `<button class="wbtn play">▶ Play</button>
      <button class="wbtn p-house">House preset</button><button class="wbtn p-boom">Boom-bap preset</button><button class="wbtn clear">Clear</button>`;
    inner.appendChild(btnRow);

    function voice(key, c, t) {
      if (key === "kick") {
        const o = c.createOscillator(), g = c.createGain();
        o.frequency.setValueAtTime(150, t); o.frequency.exponentialRampToValueAtTime(50, t + 0.12);
        g.gain.setValueAtTime(1, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.18);
        o.connect(g).connect(c.destination); o.start(t); o.stop(t + 0.2);
      } else if (key === "snare" || key === "clap") {
        const b = c.createBuffer(1, c.sampleRate * 0.2, c.sampleRate), d = b.getChannelData(0);
        for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, key === "clap" ? 4 : 6);
        const s = c.createBufferSource(); s.buffer = b;
        const f = c.createBiquadFilter(); f.type = "bandpass"; f.frequency.value = key === "clap" ? 1200 : 1800; f.Q.value = 0.7;
        const g = c.createGain(); g.gain.value = 0.6;
        s.connect(f).connect(g).connect(c.destination); s.start(t);
        if (key === "snare") { const o = c.createOscillator(), og = c.createGain(); o.type = "triangle"; o.frequency.value = 180; og.gain.setValueAtTime(0.3, t); og.gain.exponentialRampToValueAtTime(0.001, t + 0.1); o.connect(og).connect(c.destination); o.start(t); o.stop(t + 0.1); }
      } else {
        const dur = key === "ohat" ? 0.18 : 0.05;
        const b = c.createBuffer(1, c.sampleRate * dur, c.sampleRate), d = b.getChannelData(0);
        for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 2);
        const s = c.createBufferSource(); s.buffer = b;
        const f = c.createBiquadFilter(); f.type = "highpass"; f.frequency.value = 8000;
        const g = c.createGain(); g.gain.value = 0.22;
        s.connect(f).connect(g).connect(c.destination); s.start(t);
      }
    }
    let playing = false, step = 0, nextTime = 0, raf = null;
    const playBtn = btnRow.querySelector(".play");
    function scheduler() {
      const c = ctx();
      while (nextTime < c.currentTime + 0.1) {
        const swung = (step % 2 === 1) ? (swing / 100) * (60 / bpm / 4) : 0;
        const t = nextTime + swung;
        rows.forEach((r) => { if (pat[r.key][step]) voice(r.key, c, t); });
        const curStep = step;
        setTimeout(() => paint(playing ? curStep : undefined), Math.max(0, (nextTime - c.currentTime) * 1000));
        nextTime += 60 / bpm / 4;
        step = (step + 1) % STEPS;
      }
      raf = requestAnimationFrame(scheduler);
    }
    function stop() { playing = false; cancelAnimationFrame(raf); playBtn.classList.remove("active"); playBtn.textContent = "▶ Play"; paint(); }
    playBtn.onclick = () => {
      if (playing) return stop();
      const c = ctx(); playing = true; step = 0; nextTime = c.currentTime + 0.06;
      playBtn.classList.add("active"); playBtn.textContent = "■ Stop"; scheduler();
    };
    function load(p) { rows.forEach((r) => (pat[r.key] = (p[r.key] || new Array(STEPS).fill(false)).slice())); paint(); }
    btnRow.querySelector(".p-house").onclick = () => load({
      kick: bits("1000100010001000"), clap: bits("0000100000001000"),
      ohat: bits("0010001000100010"), hat: bits("1010101010101010"),
    });
    btnRow.querySelector(".p-boom").onclick = () => load({
      kick: bits("1000000010010000"), snare: bits("0000100000001000"),
      hat: bits("1010101010101010"),
    });
    btnRow.querySelector(".clear").onclick = () => load({});
    function bits(s) { return s.split("").map((x) => x === "1"); }
    // default
    load({ kick: bits("1000100010001000"), hat: bits("1010101010101010"), clap: bits("0000100000001000") });
    root._cleanup = stop;
  };

  /* ---------------------------------------------------------
     6. SCALE & CHORD PLAYER
     --------------------------------------------------------- */
  Widgets.chords = function (root) {
    const inner = widgetShell(root, {
      title: "Scales & Chord Progressions",
      tag: "Theory",
      desc: "Hear how scales and the most common chord progressions actually sound. Pick a key and progression, then press play. These four chords power thousands of hit songs.",
    });
    const ctrls = document.createElement("div");
    ctrls.style.cssText = "display:flex;gap:16px;flex-wrap:wrap;margin-bottom:8px";
    inner.appendChild(ctrls);
    const keys = ["C", "D", "E", "F", "G", "A"];
    const keyRoot = { C: 60, D: 62, E: 64, F: 65, G: 67, A: 69 };
    let key = "C";
    const sel = (label, options, cb) => {
      const wrap = document.createElement("div"); wrap.className = "control"; wrap.style.minWidth = "150px";
      wrap.innerHTML = `<label>${label}</label>`;
      const s = document.createElement("select");
      s.style.cssText = "padding:9px 12px;border-radius:9px;background:var(--bg-elev);border:1px solid var(--border-strong);color:var(--text);font-size:14px";
      options.forEach((o) => { const op = document.createElement("option"); op.value = o.v; op.textContent = o.t; s.appendChild(op); });
      s.onchange = () => cb(s.value); wrap.appendChild(s); ctrls.appendChild(wrap); return s;
    };
    sel("Key", keys.map((k) => ({ v: k, t: k + " major" })), (v) => (key = v));
    let prog = "1564";
    sel("Progression", [
      { v: "1564", t: "I–V–vi–IV (pop)" }, { v: "6415", t: "vi–IV–I–V (emotional)" },
      { v: "145", t: "I–IV–V (rock/blues)" }, { v: "2516", t: "ii–V–I (jazz)" },
      { v: "1645", t: "I–vi–IV–V (doo-wop)" },
    ], (v) => (prog = v));

    const degMap = { 1: [0, 4, 7], 2: [2, 5, 9], 3: [4, 7, 11], 4: [5, 9, 12], 5: [7, 11, 14], 6: [9, 12, 16] };
    const majScale = [0, 2, 4, 5, 7, 9, 11, 12];

    const btnRow = document.createElement("div"); btnRow.className = "wbtn-row";
    btnRow.innerHTML = `<button class="wbtn play">▶ Play progression</button><button class="wbtn scale">Play the scale</button>`;
    inner.appendChild(btnRow);

    function note(c, midi, t, dur, vol) {
      const freq = 440 * Math.pow(2, (midi - 69) / 12);
      const o = c.createOscillator(), o2 = c.createOscillator(), g = c.createGain();
      o.type = "triangle"; o2.type = "sine"; o.frequency.value = freq; o2.frequency.value = freq;
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime((vol || 0.16), t + 0.02);
      g.gain.setTargetAtTime(0.0001, t + dur * 0.7, dur * 0.2);
      o.connect(g); o2.connect(g); g.connect(c.destination);
      o.start(t); o2.start(t); o.stop(t + dur); o2.stop(t + dur);
    }
    btnRow.querySelector(".play").onclick = () => {
      const c = ctx(), base = keyRoot[key], dur = 0.9; let t = c.currentTime + 0.05;
      prog.split("").forEach((d) => { degMap[d].forEach((iv) => note(c, base + iv, t, dur, 0.13)); t += dur; });
    };
    btnRow.querySelector(".scale").onclick = () => {
      const c = ctx(), base = keyRoot[key]; let t = c.currentTime + 0.05;
      majScale.forEach((iv) => { note(c, base + iv, t, 0.32, 0.18); t += 0.34; });
    };
  };

  /* ---------------------------------------------------------
     7. LOUDNESS NORMALIZATION — visual demo (no audio)
     --------------------------------------------------------- */
  Widgets.loudness = function (root) {
    const inner = widgetShell(root, {
      title: "Why Loud Masters Don't Win",
      tag: "Mastering",
      desc: "Streaming platforms turn every track to the same loudness (~-14 LUFS). Slide your master's loudness and watch what the platform does. Crushing your master only makes it quieter AND more squashed at playback.",
    });
    const note = root.querySelector(".audio-note"); if (note) note.style.display = "none";
    const canvas = document.createElement("canvas");
    inner.appendChild(canvas);
    const ctrls = document.createElement("div"); ctrls.className = "controls"; ctrls.style.marginTop = "14px";
    inner.appendChild(ctrls);
    let lufs = -14;
    slider(ctrls, "Your master's loudness", -24, -6, -14, 0.5, (v) => v + " LUFS").addEventListener("input", (e) => { lufs = +e.target.value; draw(); });
    const readout = document.createElement("div"); readout.className = "readout";
    inner.appendChild(readout);

    function draw() {
      const { g, w, h } = fitCanvas(canvas, 170);
      g.clearRect(0, 0, w, h);
      const target = -14;
      const adjust = target - lufs; // gain platform applies
      // dynamics squashed as louder than ~-14
      const crush = Math.max(0, (-14 - lufs)) / 10; // 0..1 for louder than -14
      const dyn = Math.max(0.12, 1 - Math.max(0, (lufs + 14)) / 8); // smaller dynamics when louder
      const cols = [
        { x: w * 0.27, label: "Your master", off: 0, dynScale: dyn },
        { x: w * 0.73, label: "After Spotify normalizes", off: adjust, dynScale: dyn },
      ];
      cols.forEach((col) => {
        const cx = col.x, bw = w * 0.34, baseY = h - 34;
        // waveform block representing loudness + dynamics
        const amp = (1 - (-(lufs + col.off)) / 24) ; // taller = louder perceived
        const ampClamped = Math.max(0.1, Math.min(1, amp));
        g.fillStyle = css("--bg-elev-2");
        g.fillRect(cx - bw / 2, 14, bw, baseY - 14);
        // draw fake waveform
        g.fillStyle = col.label.includes("Your") ? css("--accent") : css("--accent-2");
        const n = 46;
        for (let i = 0; i < n; i++) {
          const seed = Math.sin(i * 12.9898) * 43758.5453; const r = seed - Math.floor(seed);
          const peak = (0.5 + 0.5 * r) * col.dynScale + (1 - col.dynScale);
          const barH = peak * ampClamped * (baseY - 24);
          const bx = cx - bw / 2 + 4 + i * ((bw - 8) / n);
          g.fillRect(bx, (14 + baseY) / 2 - barH / 2, (bw - 8) / n - 1, barH);
        }
        g.fillStyle = css("--text-dim"); g.font = "600 11px Inter"; g.textAlign = "center";
        g.fillText(col.label, cx, h - 12);
      });
      // arrow
      g.fillStyle = css("--text-faint"); g.font = "600 18px Inter"; g.textAlign = "center";
      g.fillText("→", w / 2, h / 2);
      readout.innerHTML = `Platform target: <b>-14 LUFS</b> &nbsp; Adjustment applied: <b>${adjust >= 0 ? "+" : ""}${adjust.toFixed(1)} dB</b> &nbsp; ${lufs < -14 ? "Turned up (no penalty) ✓" : lufs > -14 ? "Turned DOWN — your loudness gained nothing ✗" : "Right on target ✓"}`;
    }
    draw();
    window.addEventListener("resize", draw);
  };

  /* ---------------------------------------------------------
     8. STEREO / PANNING demo
     --------------------------------------------------------- */
  Widgets.panning = function (root) {
    const inner = widgetShell(root, {
      title: "Panning & the Stereo Field",
      tag: "Mixing",
      desc: "Press play and move the slider to hear an element travel across the stereo field. Use headphones for the full effect. In a real mix, spreading elements left-to-right is what creates space and separation.",
    });
    const ctrls = document.createElement("div"); ctrls.className = "controls"; ctrls.style.marginTop = "8px";
    inner.appendChild(ctrls);
    let pan = 0;
    const pIn = slider(ctrls, "Pan position", -1, 1, 0, 0.01, (v) => v < -0.05 ? Math.round(-v * 100) + "% L" : v > 0.05 ? Math.round(v * 100) + "% R" : "Center");
    const btnRow = document.createElement("div"); btnRow.className = "wbtn-row";
    btnRow.innerHTML = `<button class="wbtn play">▶ Play</button><button class="wbtn auto">↔ Auto-pan</button>`;
    inner.appendChild(btnRow);
    let osc = null, panner = null, gain = null, playing = false, autoR = null;
    const playBtn = btnRow.querySelector(".play");
    function stop() { if (osc) { try { osc.stop(); } catch (e) {} } osc = null; playing = false; cancelAnimationFrame(autoR); playBtn.classList.remove("active"); playBtn.textContent = "▶ Play"; }
    playBtn.onclick = () => {
      if (playing) return stop();
      const c = ctx(); osc = c.createOscillator(); panner = c.createStereoPanner(); gain = c.createGain();
      osc.type = "sawtooth"; osc.frequency.value = 330;
      const lp = c.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 1200;
      gain.gain.value = 0.0; panner.pan.value = pan;
      osc.connect(lp).connect(gain).connect(panner).connect(c.destination);
      osc.start(); gain.gain.setTargetAtTime(0.12, c.currentTime, 0.05);
      // gentle pulse
      setInterval(() => { if (gain) { gain.gain.setTargetAtTime(0.02, c.currentTime, 0.05); gain.gain.setTargetAtTime(0.12, c.currentTime + 0.12, 0.05); } }, 500);
      playing = true; playBtn.classList.add("active"); playBtn.textContent = "■ Stop";
    };
    pIn.addEventListener("input", () => { pan = +pIn.value; if (panner) panner.pan.setTargetAtTime(pan, ctx().currentTime, 0.01); });
    btnRow.querySelector(".auto").onclick = () => {
      if (!playing) playBtn.click();
      const t0 = performance.now();
      (function a() { const p = Math.sin((performance.now() - t0) / 700); pIn.value = p; pIn.dispatchEvent(new Event("input")); autoR = requestAnimationFrame(a); })();
    };
    root._cleanup = stop;
  };

  window.Widgets = Widgets;
})();
