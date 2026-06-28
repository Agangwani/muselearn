/* MuseLearn — Production lesson content */
window.CONTENT = window.CONTENT || {};

CONTENT["choosing-daw"] = {
  body: `
<p>A <strong>DAW</strong> is the app where you make music — recording studio, mixing desk and tape machine in one. Here's the honest truth most pros agree on: <strong>the DAW barely affects how your final music sounds.</strong> They all produce professional results. Pick one, learn it deeply, and don't DAW-hop.</p>

<div class="callout tip"><span class="ic">💡</span><div class="ct"><strong>Almost all offer free trials</strong>Spend a week in two or three, pick the one whose workflow "clicks," and commit. Skill beats software every time.</div></div>

<h2>The major DAWs</h2>
<table class="spec-table">
  <thead><tr><th>DAW</th><th>Platform</th><th>Best for</th></tr></thead>
  <tbody>
    <tr><td><strong>Ableton Live</strong></td><td>Mac/Win</td><td>Electronic music &amp; live performance. Its Session View grid is great for building from loops/clips.</td></tr>
    <tr><td><strong>FL Studio</strong></td><td>Mac/Win</td><td>Beat-making (hip-hop/trap). Best piano roll in the business, and <em>lifetime free updates</em>.</td></tr>
    <tr><td><strong>Logic Pro</strong></td><td>Mac only</td><td>Songwriters &amp; band recording. Huge stock library for ~$199 one-time. Excellent value.</td></tr>
    <tr><td><strong>Pro Tools</strong></td><td>Mac/Win</td><td>The pro-studio &amp; film/TV standard. Best-in-class editing; overkill for most bedroom beginners.</td></tr>
    <tr><td><strong>Reaper</strong></td><td>Mac/Win/Linux</td><td>Incredible value (~$60), light on resources, deeply customizable.</td></tr>
    <tr><td><strong>Studio One</strong></td><td>Mac/Win</td><td>Modern drag-and-drop workflow, gentle learning curve, free tier available.</td></tr>
  </tbody>
</table>
<p>Also worth knowing: <strong>GarageBand</strong> (free on Mac/iOS — the best free starting point, and projects open straight into Logic later), <strong>Cubase</strong> (deep MIDI/scoring), and <strong>Bitwig</strong> (modular sound-design favourite).</p>

<h2>Quick picks</h2>
<ul>
  <li><strong>Mac, total beginner, $0:</strong> Start with GarageBand → upgrade to Logic Pro.</li>
  <li><strong>Electronic / EDM / live:</strong> Ableton Live (try Intro).</li>
  <li><strong>Hip-hop / trap beats:</strong> FL Studio (and never pay for upgrades again).</li>
  <li><strong>Tightest budget, any computer:</strong> Reaper.</li>
  <li><strong>Recording a band on Windows:</strong> Studio One or Reaper.</li>
</ul>
<div class="callout key"><span class="ic">🔑</span><div class="ct"><strong>The only wrong choice is not choosing</strong>Every DAW on this list has made countless hit records. Pick based on your genre, budget and OS — then go deep.</div></div>
`,
  quiz: [
    { q: "Which DAW is famous for offering lifetime free updates?", options: ["Pro Tools", "Logic Pro", "FL Studio", "Cubase"], answer: 2, explain: "FL Studio's standout feature is free updates for life — buy once, get every future version free." },
    { q: "Which DAW is Mac-only?", options: ["Ableton Live", "Logic Pro", "Reaper", "FL Studio"], answer: 1, explain: "Logic Pro (and GarageBand) run only on macOS. The others are cross-platform." },
    { q: "How much does your choice of DAW affect the final sound of your music?", options: ["It's the biggest factor", "Very little — they all produce pro results", "Only Pro Tools sounds professional", "Free DAWs always sound worse"], answer: 1, explain: "The DAW barely affects sound quality. Your skills, ears and decisions matter far more — so pick one and master it." },
  ],
};

CONTENT["midi-instruments"] = {
  body: `
<p>There are two completely different kinds of track in any DAW, and confusing them is the #1 beginner stumbling block.</p>

<div class="callout key"><span class="ic">🔑</span><div class="ct"><strong>MIDI is the recipe; audio is the cake</strong><em>Audio</em> is recorded sound — an actual waveform. <em>MIDI</em> is just instructions (which note, how hard, when, how long). MIDI makes <strong>no sound by itself</strong> — it tells a virtual instrument what to play.</div></div>

<h2>Why the difference matters</h2>
<ul>
  <li><strong>MIDI is endlessly editable.</strong> Wrong note? Drag it. Want a trumpet instead of a piano? Swap the instrument — same notes, totally different sound. Change tempo and it all still fits.</li>
  <li><strong>Audio is fixed and "real."</strong> It captures a genuine performance and its nuance, but it's much harder to change after the fact.</li>
</ul>
<p>A silent MIDI track almost always means you forgot to load an instrument on it — MIDI is just data until an instrument turns it into sound.</p>

<h2>Velocity &amp; the piano roll</h2>
<p>Every MIDI note carries a <strong>velocity</strong> (0–127) — how hard it was struck — which usually controls loudness and brightness. You draw and edit notes in the <strong>piano roll</strong>, a grid where time runs left-to-right and pitch bottom-to-top.</p>

<h2>Plugin formats</h2>
<p>A <strong>plugin</strong> is software that loads inside your DAW — either an <strong>instrument</strong> (makes sound from MIDI) or an <strong>effect</strong> (processes existing sound). Install whichever format your DAW uses:</p>
<dl class="terms">
  <div class="term"><dt>VST3</dt><dd>The modern cross-platform standard. Use this on Ableton, FL, Cubase, Studio One, Reaper, Bitwig.</dd></div>
  <div class="term"><dt>AU (Audio Units)</dt><dd>Apple's format — required by Logic Pro and GarageBand. Mac only.</dd></div>
  <div class="term"><dt>AAX</dt><dd>Pro Tools only.</dd></div>
  <div class="term"><dt>Standalone</dt><dd>Runs as its own app outside a DAW — handy for practice.</dd></div>
</dl>

<h2>Samplers</h2>
<p>A <strong>sampler</strong> plays recorded audio snippets (samples) across the keyboard, triggered by MIDI:</p>
<ul>
  <li><strong>One-shots</strong> play a sample fully each time — perfect for drum hits.</li>
  <li><strong>Multisampling</strong> stores many recordings (different notes <em>and</em> velocity layers) so a sampled piano sounds believable.</li>
  <li><strong>ROMplers</strong> are playback-only with a fixed factory library — load a preset and play.</li>
</ul>
<p>Native Instruments <strong>Kontakt</strong> is the most widely used sampler; your DAW also has built-in options (Ableton's Simpler, Logic's Sampler).</p>

<div class="callout tip"><span class="ic">💡</span><div class="ct"><strong>Freeze / bounce to audio</strong>To lock in a sound or save CPU, "freeze" or "render" a MIDI track to audio — turning the recipe into the finished cake. It's no longer easily editable, but it's lighter and portable.</div></div>
`,
  quiz: [
    { q: "Your MIDI track is silent. What's the most likely reason?", options: ["The sample rate is wrong", "No virtual instrument is loaded on it", "It's clipping", "The bit depth is too low"], answer: 1, explain: "MIDI is just note data — it makes no sound until it's pointed at a virtual instrument that generates the audio." },
    { q: "Which plugin format does Logic Pro require?", options: ["VST3", "AAX", "AU", "MP3"], answer: 2, explain: "Logic Pro and GarageBand use AU (Audio Units), Apple's Mac-only format." },
    { q: "What's the main advantage of MIDI over recorded audio?", options: ["It sounds more natural", "It's endlessly editable — change notes, instrument or tempo freely", "It uses less disk space only", "It can't be edited"], answer: 1, explain: "Because MIDI is data, you can fix notes, swap the instrument, or change tempo and everything still fits." },
  ],
};

CONTENT["recording"] = {
  body: `
<p>Recording captures real sound into your DAW through a <strong>microphone</strong> and <strong>audio interface</strong>. Three things make or break it: choosing/placing the mic, setting the level, and managing latency.</p>

<h2>Microphone basics</h2>
<dl class="terms">
  <div class="term"><dt>Dynamic mic</dt><dd>Rugged, handles loud sources, needs no phantom power, less sensitive to room noise. Forgiving in untreated rooms. (Shure SM57/SM7B.)</dd></div>
  <div class="term"><dt>Condenser mic</dt><dd>More sensitive and detailed, needs <strong>+48V phantom power</strong>, and picks up <em>everything</em> — wants a quiet/treated room. (AT2020, Rode NT1.)</dd></div>
</dl>
<p><strong>Polar pattern</strong> is where a mic "listens." <strong>Cardioid</strong> (heart-shaped — front only) is the default for most recording. The <strong>proximity effect</strong> is the bass boost you get the closer you move to a directional mic — use it as a tool (closer = warmer/bigger). A typical vocal distance is 6–10 inches, with a <strong>pop filter</strong> to tame plosive "p" and "b" blasts.</p>

<h2>Setting levels</h2>
<p>Aim for peaks around <code>−18 to −12 dBFS</code>, never hitting 0 dBFS. Modern 24-bit recording has huge dynamic range, so a clean, conservative take sounds far better than a hot one that clips. You'll raise the volume later in the mix.</p>
<div class="callout warn"><span class="ic">⚠️</span><div class="ct"><strong>Watch the clip light</strong>If your interface or DAW meter flashes red, turn down the interface's gain knob and re-record. Clipping at the source can't be undone.</div></div>

<h2>Latency &amp; buffer size</h2>
<p><strong>Latency</strong> is the small delay between performing and hearing yourself, caused by the computer processing audio in chunks called the <strong>buffer</strong>. Smaller buffer = lower latency but more CPU strain; larger buffer = more latency but smoother playback.</p>
<table class="spec-table">
  <thead><tr><th>Buffer (samples)</th><th>≈ one-way delay @ 44.1 kHz</th></tr></thead>
  <tbody>
    <tr><td>64</td><td>~1.5 ms</td></tr>
    <tr><td>128</td><td>~2.9 ms</td></tr>
    <tr><td>256</td><td>~5.8 ms</td></tr>
    <tr><td>512</td><td>~11.6 ms</td></tr>
    <tr><td>1024</td><td>~23.2 ms</td></tr>
  </tbody>
</table>
<div class="callout key"><span class="ic">🔑</span><div class="ct"><strong>The golden rule</strong>Low buffer (64–128) while <em>recording</em> so performers hear no delay; high buffer (512–1024) while <em>mixing</em> so the computer can run lots of plugins without glitching.</div></div>
<p><strong>Direct (zero-latency) monitoring</strong> is the real fix: most interfaces let you hear your mic signal in hardware <em>before</em> it reaches the computer, so buffer size barely matters while tracking. Look for a "Direct Monitor" switch or a mix/blend knob.</p>
`,
  quiz: [
    { q: "A condenser mic needs which of these that a dynamic mic doesn't?", options: ["A pop filter", "+48V phantom power", "A high buffer size", "A MIDI cable"], answer: 1, explain: "Condensers require +48V phantom power from the interface. Dynamics don't (and shouldn't get it on ribbon mics)." },
    { q: "While recording a vocalist, you should use…", options: ["A high buffer for stability", "A low buffer (and/or direct monitoring) for minimal delay", "The maximum buffer", "No interface"], answer: 1, explain: "Low buffer or direct monitoring keeps latency imperceptible so the performer isn't thrown off. Switch to a high buffer for mixing." },
    { q: "What level should your recording peaks aim for?", options: ["0 dBFS — as hot as possible", "Around −18 to −12 dBFS with headroom", "+6 dBFS", "−60 dBFS"], answer: 1, explain: "Conservative peaks around −18 to −12 dBFS stay clean with headroom to spare. You raise the level later in the mix." },
  ],
};

CONTENT["drum-programming"] = {
  body: `
<p>Drum programming means building a beat by placing hits on a grid instead of recording a live drummer. You decide which drum plays, when, and how hard. Master a few patterns and some human-feel tricks and you can make beats for almost any genre.</p>

<h2>The kit &amp; their jobs (in 4/4)</h2>
<ul>
  <li><strong>Kick</strong> — the low thump; the heartbeat, usually on the strong beats.</li>
  <li><strong>Snare / clap</strong> — the sharp crack on the <em>backbeat</em> (beats 2 and 4) — what makes you nod.</li>
  <li><strong>Hi-hat</strong> — the high ticks filling the gaps; open hats on the offbeat add bounce.</li>
</ul>

<div class="widget-mount" data-widget="sequencer"></div>

<h2>Common patterns</h2>
<dl class="terms">
  <div class="term"><dt>Four-on-the-floor (house/techno/EDM)</dt><dd>Kick on every beat (1,2,3,4); clap on 2 &amp; 4; open hats on the offbeats.</dd></div>
  <div class="term"><dt>Boom-bap / hip-hop</dt><dd>~85–95 BPM; kick on 1 plus a syncopated second hit; snare firmly on 2 &amp; 4; swung hats.</dd></div>
</dl>

<h2>Making it sound human</h2>
<p>A perfectly quantized, equal-velocity beat sounds robotic. Two fixes:</p>
<ul>
  <li><strong>Velocity</strong> — vary how hard each hit lands (0–127). Accent kicks/snares high; pull ghost hats lower. A ±10–20% random variation on hats alone brings them to life.</li>
  <li><strong>Swing / shuffle</strong> — delay every second 16th-note to add bounce. 50% is straight; <strong>54–58%</strong> is the classic hip-hop range; 66% is a full triplet (usually too mechanical). Start around 54–56% and adjust by ear.</li>
</ul>
<p><strong>Quantization</strong> snaps timing to the grid. 100% is perfectly tight but stiff; <strong>60–70% strength</strong> tightens while keeping some human looseness.</p>

<div class="callout tip"><span class="ic">💡</span><div class="ct"><strong>One number to remember</strong>In General MIDI, note <code>36</code> (often shown as C1) is always the kick drum. The letter name shifts between DAWs, but the note number stays put.</div></div>
`,
  quiz: [
    { q: "In a 'four-on-the-floor' pattern, where does the kick land?", options: ["Only on beat 1", "On every beat (1, 2, 3, 4)", "On beats 2 and 4 only", "On the offbeats"], answer: 1, explain: "Four-on-the-floor puts a kick on every quarter-note beat — the backbone of house, techno and most EDM." },
    { q: "What swing percentage is the classic hip-hop range?", options: ["50%", "54–58%", "66%", "75%"], answer: 1, explain: "54–58% gives the famous 'MPC swing' bounce. 50% is straight; 66% is a full triplet that usually sounds too mechanical." },
    { q: "What's the best way to make programmed hi-hats feel human?", options: ["Quantize everything to 100%", "Make every hit the same velocity", "Vary velocity and add a little swing", "Use only one hi-hat hit per bar"], answer: 2, explain: "Varying velocity (±10–20%) and adding subtle swing breaks up the robotic uniformity and creates groove." },
  ],
};

CONTENT["chords-melody"] = {
  body: `
<p>From a <strong>key</strong> you get a family of chords that sound good together. A <strong>progression</strong> is an order you play them in; the <strong>bassline</strong> follows their roots; the <strong>melody</strong> sits on top using the same family of notes. Learn a few stock moves and you can write songs immediately.</p>

<h2>Diatonic chords</h2>
<p>Every major key gives this exact pattern of chord qualities:</p>
<p style="font-family:var(--mono);color:var(--accent-2)"><strong>I</strong> maj · <strong>ii</strong> min · <strong>iii</strong> min · <strong>IV</strong> maj · <strong>V</strong> maj · <strong>vi</strong> min · <strong>vii°</strong> dim</p>
<p>In C major: <strong>C – Dm – Em – F – G – Am – B°</strong>. Memorize the <em>pattern</em> and you can build chords in any key.</p>

<div class="widget-mount" data-widget="chords"></div>

<h2>Go-to progressions (in C)</h2>
<table class="spec-table">
  <thead><tr><th>Progression</th><th>In C</th><th>Vibe</th></tr></thead>
  <tbody>
    <tr><td>I–V–vi–IV</td><td>C–G–Am–F</td><td>The "four-chord pop" — uplifting, universal</td></tr>
    <tr><td>vi–IV–I–V</td><td>Am–F–C–G</td><td>Emotional, anthemic</td></tr>
    <tr><td>I–IV–V</td><td>C–F–G</td><td>Rock, blues, country foundation</td></tr>
    <tr><td>ii–V–I</td><td>Dm–G–C</td><td>The jazz cornerstone — strong resolution</td></tr>
    <tr><td>I–vi–IV–V</td><td>C–Am–F–G</td><td>'50s doo-wop</td></tr>
  </tbody>
</table>
<p><strong>Why they work:</strong> strong progressions move <em>Tonic → Subdominant → Dominant → Tonic</em> — leaving home creates tension, returning resolves it. That push-and-pull is the engine of music.</p>

<h2>Basslines</h2>
<p>The never-wrong bassline plays the <strong>root note</strong> of each chord in time. To add motion, use other chord tones (the 3rd or 5th) or <em>passing notes</em> that walk between roots. Keep the bass mostly to one octave and lock its rhythm to the kick — a busy bass muddies the low end.</p>

<h2>Melody tips</h2>
<ul>
  <li><strong>Stay in the key</strong> — use scale notes and you can't go badly wrong. Memorable melodies often use fewer than seven unique notes.</li>
  <li><strong>Mix steps and leaps</strong> — stepwise motion is smooth; occasional leaps grab attention. Combine both.</li>
  <li><strong>Tension &amp; resolution</strong> — landing on a chord tone feels restful; a passing tone creates tension. End phrases on the tonic for arrival.</li>
  <li><strong>Call &amp; response</strong> — write a "question" phrase, then an "answer" that resolves it.</li>
  <li><strong>Use rests</strong> — silence makes the notes that <em>are</em> there more memorable. Don't fill every beat.</li>
</ul>
`,
  quiz: [
    { q: "In any major key, the chord built on the 6th degree (vi) is always…", options: ["Major", "Minor", "Diminished", "Augmented"], answer: 1, explain: "The diatonic pattern is I maj, ii min, iii min, IV maj, V maj, vi min, vii° dim — so vi is always minor (the relative minor)." },
    { q: "What's the simplest, never-wrong bassline?", options: ["Random notes", "The root note of each chord", "Always the 5th", "Chromatic runs"], answer: 1, explain: "Playing the root of each chord locks the bass to the harmony. You can then add chord tones and passing notes for motion." },
    { q: "Why do progressions like ii–V–I feel satisfying?", options: ["They're loud", "They move from tension (dominant) to resolution (tonic)", "They use seven chords", "They avoid the tonic"], answer: 1, explain: "Moving subdominant→dominant→tonic builds tension and releases it back home, which the ear finds satisfying." },
  ],
};

CONTENT["arrangement"] = {
  body: `
<p><strong>Arrangement</strong> is stretching a short looping idea into a full 3–5 minute song — deciding when sections start, what comes in or drops out, and how energy rises and falls. A great loop is <em>not</em> a song; listeners need contrast to stay engaged.</p>

<h2>Think in 8-bar phrases</h2>
<p>Most popular and electronic music is built in <strong>8-bar phrases</strong> (and multiples: 16, 32). The ear expects changes at these boundaries, so add an element, drop one, or change sections at the start of a new 8- or 16-bar block. Aligning to phrase boundaries is what makes an arrangement feel structured rather than random.</p>

<h2>Sections</h2>
<p><strong>Song (pop/rock):</strong> Intro → Verse → Pre-chorus → Chorus → Verse → Chorus → Bridge → Final Chorus → Outro. The verse tells the story (lower energy); the chorus is the repeated high-energy hook; the bridge adds contrast before the last chorus.</p>
<p><strong>Electronic / EDM:</strong></p>
<table class="spec-table">
  <thead><tr><th>Section</th><th>Typical length</th><th>Role</th></tr></thead>
  <tbody>
    <tr><td>Intro</td><td>8–16 bars</td><td>Sets tempo &amp; mood, often DJ-friendly</td></tr>
    <tr><td>Build-up</td><td>8–16 bars</td><td>Energy climbs — risers, added layers</td></tr>
    <tr><td>Drop</td><td>8–16 bars</td><td>The payoff — main hook, full beat</td></tr>
    <tr><td>Breakdown</td><td>16–32 bars</td><td>Energy pulls back, resets tension</td></tr>
    <tr><td>Outro</td><td>8–16 bars</td><td>Winds down, DJ-friendly</td></tr>
  </tbody>
</table>

<h2>Managing energy</h2>
<p>Picture the whole track as a graph of energy over time — it should never sit flat. Use the breakdown to <em>lower</em> energy so the drop/chorus feels bigger by comparison. Repetition creates motion; subtle changes (a new percussion layer, a filter opening) build anticipation. The core loop is <strong>tension → release</strong>, repeated and escalated.</p>

<h2>Transitions glue sections together</h2>
<ul>
  <li><strong>Risers</strong> — sounds sweeping upward through a build-up.</li>
  <li><strong>Impacts / downlifters</strong> — a boom or crash right on the downbeat of the new section.</li>
  <li><strong>Drum fills</strong> — a snare roll in the last bar before a change.</li>
  <li><strong>Filter &amp; noise sweeps</strong>, reverse cymbals, or a beat of silence right before the drop.</li>
</ul>
<div class="callout tip"><span class="ic">💡</span><div class="ct"><strong>Easy pro move</strong>Put a crash or impact on beat 1 of every new 8/16-bar section. It's a simple, reliable way to make transitions feel intentional.</div></div>

<p><strong>Track length:</strong> radio/streaming ~3–4 min (around 3:30 is common); club/DJ tracks ~5–7 min with longer beat-only intros and outros for mixing. For streaming, start the main hook reasonably early — listeners decide fast.</p>
`,
  quiz: [
    { q: "Most electronic and pop music is structured in phrases of…", options: ["3 bars", "5 bars", "8 bars (and multiples like 16, 32)", "7 bars"], answer: 2, explain: "The ear expects changes on 8-bar (and 16/32-bar) boundaries, which is what makes arrangements feel structured." },
    { q: "What's the purpose of a breakdown before a drop?", options: ["To end the song", "To lower energy so the drop feels bigger by contrast", "To increase the tempo", "To remove the melody permanently"], answer: 1, explain: "Pulling energy back creates contrast and tension, making the following drop or chorus hit harder." },
    { q: "Which is a common transition device into a new section?", options: ["Lowering the sample rate", "A riser or a crash/impact on the downbeat", "Muting the master", "Changing the key signature randomly"], answer: 1, explain: "Risers, impacts, drum fills and sweeps signal and smooth the move into a new section." },
  ],
};

CONTENT["sampling"] = {
  body: `
<p>A <strong>sample</strong> is a snippet of pre-recorded audio used as a building block — a drum hit, a vocal phrase, a chord stab, a chunk of an old record. <strong>Sampling</strong> is the craft of reshaping it: chopping, pitching, stretching and rearranging it into something new. It's the foundation of hip-hop, house, jungle and most modern electronic and pop music.</p>

<h2>Core techniques</h2>
<dl class="terms">
  <div class="term"><dt>One-shot vs loop</dt><dd>A one-shot is a single hit you trigger individually; a loop is a short seamlessly-repeating phrase. One-shots = more control and originality; loops = instant vibe but generic.</dd></div>
  <div class="term"><dt>Chopping / slicing</dt><dd>Cutting a sample into fragments to rearrange and replay — e.g. spreading a vocal or drum break across pads. Chopping the Amen break founded jungle/DnB.</dd></div>
  <div class="term"><dt>Time-stretching</dt><dd>Changing tempo without changing pitch — so a loop fits your BPM.</dd></div>
  <div class="term"><dt>Pitch-shifting</dt><dd>Changing pitch without changing tempo — to retune a sample to your key.</dd></div>
  <div class="term"><dt>Resampling</dt><dd>Re-recording a processed chain as one new sample — bounce complex sounds into a single easy-to-use file.</dd></div>
</dl>

<h2>The legal essentials — read this before you release</h2>
<div class="callout warn"><span class="ic">⚠️</span><div class="ct"><strong>Every commercial recording has TWO copyrights</strong>The <em>master recording</em> (owned by the label) and the <em>composition/publishing</em> (owned by the songwriter). To legally release a track that samples a record, you need permission for <strong>both</strong> — that's "sample clearance," and it can be slow and expensive.</div></div>
<ul>
  <li><strong>There is no legal "safe" amount.</strong> No number of seconds or bars makes sampling automatically legal. Even a tiny, altered fragment of a sound recording can infringe. "If you can tell where it came from, you need permission."</li>
  <li><strong>Re-playing it yourself ("interpolation")</strong> avoids the master clearance, but you still need the composition/publishing license if you reproduce the original melody.</li>
</ul>

<h2>The beginner-safe path</h2>
<p><strong>Sample packs</strong> (Splice, Loopmasters, Tracklib, Native Instruments) are <strong>pre-cleared and royalty-free</strong> — you pay or subscribe once and use the sounds commercially with no further clearance. Also safe: public-domain recordings, sounds you record yourself, and royalty-free generated content.</p>
<div class="callout tip"><span class="ic">💡</span><div class="ct"><strong>Practical advice</strong>Learn the craft — chopping, stretching, pitching, resampling — using royalty-free packs and your own recordings. Only sample copyrighted records once you understand clearance, and never release such a track commercially without clearing it.</div></div>
`,
  quiz: [
    { q: "How many separate copyrights typically exist in a commercial recording you'd want to sample?", options: ["One", "Two (the master recording and the composition)", "Three", "None"], answer: 1, explain: "You must clear both the master recording (label) and the composition/publishing (songwriter) to release a sampled track legally." },
    { q: "Is there a 'safe' number of seconds you can legally sample without permission?", options: ["Yes, under 7 seconds", "Yes, under 2 bars", "No — there is no legal safe amount", "Only if you pitch it down"], answer: 2, explain: "There's no legal safe threshold. Even a tiny, altered fragment can infringe. If it's recognisable, you need permission." },
    { q: "What's the recommended beginner-safe source of samples?", options: ["Ripping from streaming services", "Royalty-free / pre-cleared sample packs", "Any song on the radio", "Movie soundtracks"], answer: 1, explain: "Royalty-free sample packs (Splice, Loopmasters, etc.) are pre-cleared for commercial use, so you can learn and release with no legal risk." },
  ],
};
