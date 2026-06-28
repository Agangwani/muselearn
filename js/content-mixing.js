/* MuseLearn — Mixing lesson content */
window.CONTENT = window.CONTENT || {};

CONTENT["mixing-mindset"] = {
  body: `
<p><strong>Mixing</strong> is the stage between production and mastering where you blend all your individual tracks into one cohesive, balanced, emotional stereo file. You're deciding what the listener notices, when, and how loud.</p>

<h2>The goals of a mix</h2>
<ul>
  <li><strong>Balance</strong> — every element audible at the right relative level. The single most important goal.</li>
  <li><strong>Clarity / separation</strong> — each instrument has its own frequency and stereo space; nothing is masked or muddy.</li>
  <li><strong>Depth</strong> — a front-to-back sense of space (some things close/dry, some far/reverberant).</li>
  <li><strong>Width</strong> — a believable, mono-compatible stereo image.</li>
  <li><strong>Translation</strong> — it sounds good <em>everywhere</em>: monitors, laptop, phone, earbuds, car, club.</li>
</ul>
<div class="callout key"><span class="ic">🔑</span><div class="ct"><strong>The root of most mixing problems</strong>As Mike Senior (<em>Mixing Secrets for the Small Studio</em>) puts it: not being able to hear what you need to hear, or not knowing how to listen to it. A great decision made on a system you can't trust is just luck.</div></div>

<h2>Your listening environment</h2>
<ul>
  <li><strong>Treat the room before upgrading gear.</strong> Reflections distort what you hear, especially bass.</li>
  <li><strong>Monitor at a moderate level</strong> — around 75–85 dB SPL. Our ears hear bass and treble differently at different volumes (the <em>equal-loudness</em> curves), so mix mostly at a consistent, moderate level and check quietly too.</li>
  <li><strong>Check on multiple systems</strong> — monitors, headphones, phone, car, and crucially <strong>in mono</strong>.</li>
</ul>

<h2>Reference tracks are essential</h2>
<p>A reference is a commercial, professionally mixed song in a similar genre that you compare against. Use 2–4 of them.</p>
<div class="callout warn"><span class="ic">⚠️</span><div class="ct"><strong>Level-match first</strong>Drop the reference's volume to match your unmastered mix — otherwise "louder always sounds better" fools you into bad decisions. A reference also tells you whether your room is hyping or hiding certain frequencies.</div></div>

<h2>Build the balance first</h2>
<p>Most of "the mix" is actually just good balance. Before any EQ or compression:</p>
<ol>
  <li>Import, name, colour and group your tracks; remove obvious problems (clicks, noise).</li>
  <li>Start from the most important element — usually the lead vocal (pop) or kick + snare (electronic).</li>
  <li>Pull all faders down, then bring elements in one at a time, balancing against that anchor.</li>
  <li>Get a rough static balance that already sounds like a song <em>before</em> reaching for plugins.</li>
</ol>
<p>If the balance is wrong, no amount of EQ or compression fixes it — you'd just be polishing a broken foundation.</p>
`,
  quiz: [
    { q: "What is the single most important goal of a mix?", options: ["Maximum loudness", "Balance — the right relative levels", "Heavy compression", "Wide stereo on everything"], answer: 1, explain: "Good balance is most of the mix. If the relative levels are wrong, processing won't save it." },
    { q: "Why must you level-match a reference track to your mix?", options: ["To save CPU", "Because louder always seems better and will fool your judgement", "To make the reference quieter than yours", "It isn't necessary"], answer: 1, explain: "Our ears prefer whatever is louder, so unless you match levels, a louder reference (or mix) wins by illusion, not quality." },
    { q: "At roughly what level should you monitor most of the time?", options: ["As loud as possible", "A moderate ~75–85 dB SPL", "Barely audible only", "It doesn't matter"], answer: 1, explain: "A consistent, moderate level avoids ear fatigue and the bass/treble exaggeration that happens at high volumes (equal-loudness curves)." },
  ],
};

CONTENT["panning-stereo"] = {
  body: `
<p><strong>Panning</strong> places a sound between the left and right speaker; <strong>stereo imaging</strong> is how wide the whole mix feels. Together they create a left-to-right "stage" so instruments stop piling up in the center fighting each other.</p>

<div class="widget-mount" data-widget="panning"></div>

<h2>What to center, what to spread</h2>
<ul>
  <li><strong>Keep centered:</strong> lead vocal, kick, bass, snare. Low-frequency and lead energy belongs in the middle for power and stability.</li>
  <li><strong>Pan everything else</strong> to make room: doubles, backing vocals, guitars, hats, percussion, synths.</li>
  <li><strong>Balance the picture:</strong> pan a tambourine right? Put a shaker left. Keep weight even side-to-side.</li>
</ul>
<p><strong>LCR mixing</strong> is a clean discipline where elements go hard left, dead center, or hard right — forcing decisive separation and staying very mono-stable. <strong>Stereo doubling</strong> (two takes of a guitar panned hard L/R) gives natural width better than artificial wideners.</p>

<h2>Mono compatibility — check it</h2>
<div class="callout warn"><span class="ic">⚠️</span><div class="ct"><strong>The old rule still holds</strong>If it sounds good in mono, it'll sound great in stereo. Phones, club PAs and many Bluetooth speakers are mono or near-mono — always collapse your mix to mono and listen.</div></div>
<ul>
  <li>Excessive artificial widening causes <strong>phase cancellation</strong> — widened content loses level or vanishes when summed to mono.</li>
  <li><strong>Keep low frequencies mono</strong> (below ~100–150 Hz). Wide bass is unstable, sums poorly and wastes energy.</li>
  <li>Panning a mono track hard L/R drops its mono-summed level by up to ~3 dB — normal, just be aware.</li>
</ul>

<div class="callout mistake"><span class="ic">🚫</span><div class="ct"><strong>Common beginner mistakes</strong>Leaving everything centered (cluttered, narrow, muddy); over-widening until the mix collapses in mono; panning the kick/bass off-center; never checking mono and being surprised when elements disappear on a phone.</div></div>
`,
  quiz: [
    { q: "Which elements should usually stay centered in a mix?", options: ["Hi-hats and shakers", "Lead vocal, kick, bass and snare", "Backing vocals", "Wide synth pads"], answer: 1, explain: "Lead and low-frequency energy belongs in the center for power and stability; spread the supporting elements around them." },
    { q: "Why keep low frequencies (below ~100–150 Hz) in mono?", options: ["It sounds wider", "Wide bass is unstable, sums poorly and wastes energy", "Mono bass is louder", "It improves the sample rate"], answer: 1, explain: "Stereo bass causes phase issues and weak summing on mono and club systems. Mono lows are tight and powerful." },
    { q: "What problem does over-widening with stereo plugins cause?", options: ["Higher latency", "Phase cancellation — elements vanish in mono", "Clipping", "Lower bit depth"], answer: 1, explain: "Aggressive widening puts content out of phase, so it cancels and disappears when the mix is summed to mono." },
  ],
};

CONTENT["eq"] = {
  body: `
<p><strong>EQ (equalization)</strong> adjusts the volume of specific frequency ranges. It's how you make things brighter, darker, fuller or thinner — and, most importantly, how you carve out space so instruments stop fighting each other (<strong>frequency masking</strong>).</p>

<h2>The frequency map — memorize this</h2>
<table class="spec-table">
  <thead><tr><th>Range</th><th>Hz</th><th>What lives there</th></tr></thead>
  <tbody>
    <tr><td><strong>Sub-bass</strong></td><td>20–60</td><td>Felt more than heard — rumble, weight, deep sub. Too much eats headroom.</td></tr>
    <tr><td><strong>Bass</strong></td><td>60–250</td><td>Punch &amp; body of kick and bass. Too much = boomy; too little = thin.</td></tr>
    <tr><td><strong>Low-mids</strong></td><td>250–500</td><td>Warmth — but the <em>mud zone</em>. Buildup here is the #1 cause of a cloudy mix.</td></tr>
    <tr><td><strong>Mids</strong></td><td>500 Hz–2 kHz</td><td>Body and tone of most instruments. Excess ~800 Hz–1 kHz = boxy, nasal.</td></tr>
    <tr><td><strong>High-mids</strong></td><td>2–5 kHz</td><td>Attack, presence, intelligibility, snare crack. Ear is most sensitive here — boosting fatigues fast.</td></tr>
    <tr><td><strong>Presence</strong></td><td>5–8 kHz</td><td>Edge, definition; <em>sibilance</em> ("s"/"sh") lives here.</td></tr>
    <tr><td><strong>Air</strong></td><td>8–20 kHz</td><td>Sparkle, shimmer, "air." Above ~12 kHz mostly atmosphere.</td></tr>
  </tbody>
</table>

<div class="widget-mount" data-widget="eq"></div>

<h2>Subtractive vs additive</h2>
<ul>
  <li><strong>Subtractive (cut)</strong> is the default — removing problem frequencies is transparent and creates space. Cut mud, boxiness, harshness and resonances.</li>
  <li><strong>Additive (boost)</strong> adds character or presence — use sparingly with a wider Q. Boosting raises level, so re-check balance.</li>
</ul>
<p><strong>Pro habit:</strong> cut narrow, boost wide.</p>

<h2>Filters &amp; bands</h2>
<dl class="terms">
  <div class="term"><dt>High-pass filter (HPF)</dt><dd>Removes everything below a set point. High-pass non-bass tracks ~80–150 Hz to clear rumble and free headroom.</dd></div>
  <div class="term"><dt>Low-pass filter (LPF)</dt><dd>Removes highs — tames fizz, pushes elements back in depth.</dd></div>
  <div class="term"><dt>Shelf</dt><dd>Boosts/cuts everything above or below a point — great for broad tonal moves (a high shelf for "air").</dd></div>
  <div class="term"><dt>Bell / peak</dt><dd>Boost or cut a band centered on one frequency — the workhorse.</dd></div>
  <div class="term"><dt>Notch</dt><dd>A very narrow, deep cut to kill a single resonance or hum.</dd></div>
  <div class="term"><dt>Q</dt><dd>Band width. High Q = narrow/surgical; low Q = wide/musical.</dd></div>
</dl>

<h2>Finding &amp; carving</h2>
<p><strong>Sweep technique:</strong> boost a narrow bell ~6–12 dB and sweep until the offending frequency jumps out, then <em>cut</em> it instead. <strong>Complementary EQ:</strong> if you boost the kick at 60 Hz, cut the bass slightly at 60 Hz (and vice versa) so they interlock instead of fighting. Decide which element "owns" each range.</p>

<div class="callout mistake"><span class="ic">🚫</span><div class="ct"><strong>Common mistakes</strong>Boosting to fix everything (creates buildup &amp; harshness); never high-passing; EQing a soloed track to sound great alone instead of <em>in context</em>; over-boosting 2–5 kHz into harshness.</div></div>
`,
  quiz: [
    { q: "Which frequency range is known as the 'mud zone' that clouds a mix?", options: ["20–60 Hz", "250–500 Hz", "2–5 kHz", "8–20 kHz"], answer: 1, explain: "Low-mid buildup around 250–500 Hz is the most common cause of a muddy, cloudy mix." },
    { q: "Which approach is generally the default for clean mixing?", options: ["Additive (boosting)", "Subtractive (cutting) problem frequencies", "Only using high shelves", "Maximum Q boosts everywhere"], answer: 1, explain: "Cutting problem frequencies is more transparent and creates space. The habit: cut narrow, boost wide." },
    { q: "Why high-pass filter non-bass instruments around 80–150 Hz?", options: ["To make them louder", "To clear useless low-end rumble and free up headroom", "To add sub-bass", "To widen them"], answer: 1, explain: "Removing low-end that an instrument doesn't need declutters the foundation and frees headroom for kick and bass." },
  ],
};

CONTENT["compression"] = {
  body: `
<p>A <strong>compressor</strong> automatically turns a signal down when it exceeds a set level, reducing the gap between loud and quiet parts (the <strong>dynamic range</strong>). After making up the lost volume, the result is more consistent, controlled and often punchier.</p>

<div class="widget-mount" data-widget="compressor"></div>

<h2>The parameters</h2>
<dl class="terms">
  <div class="term"><dt>Threshold</dt><dd>The level where compression starts. Lower threshold = more of the signal compressed.</dd></div>
  <div class="term"><dt>Ratio</dt><dd>How hard it clamps above threshold. 4:1 = 4 dB in becomes 1 dB out. 2–3:1 gentle; 4–6:1 firm; ∞:1 = limiting.</dd></div>
  <div class="term"><dt>Attack</dt><dd>How fast it reacts. <em>Fast</em> tames transients (can dull punch); <em>slow</em> (20–50 ms+) lets the transient through, preserving punch.</dd></div>
  <div class="term"><dt>Release</dt><dd>How fast it recovers. Too fast = distortion/pumping; too slow = it chokes. Match to the groove; Auto is a safe default.</dd></div>
  <div class="term"><dt>Knee</dt><dd>Hard = sudden/aggressive (drums); soft = gradual/transparent (vocals, bus).</dd></div>
  <div class="term"><dt>Makeup gain</dt><dd>Boosts output to compensate for lost level so you can A/B fairly.</dd></div>
</dl>

<h2>How to set one</h2>
<ol>
  <li>Set the ratio (e.g. 3:1 for vocals).</li>
  <li>Lower the threshold until you see the desired <strong>gain reduction (GR)</strong> on the meter.</li>
  <li>Dial attack/release to taste (slow attack for punch).</li>
  <li>Apply makeup gain to match the bypassed level.</li>
  <li><strong>A/B at matched loudness</strong> — does it actually sound better, or just louder?</li>
</ol>

<h2>Starting points</h2>
<table class="spec-table">
  <thead><tr><th>Source</th><th>Ratio</th><th>Attack / Release</th><th>Gain reduction</th></tr></thead>
  <tbody>
    <tr><td>Lead vocal</td><td>3:1</td><td>5–15 ms / 60–150 ms</td><td>2–4 dB</td></tr>
    <tr><td>Snare / drums</td><td>4–6:1</td><td>10–30 ms / 50–120 ms</td><td>2–4 dB</td></tr>
    <tr><td>Bass</td><td>4:1</td><td>10–25 ms / 80–200 ms</td><td>3–6 dB</td></tr>
    <tr><td>Drum bus (glue)</td><td>2:1</td><td>20–30 ms / auto</td><td>1–2 dB</td></tr>
    <tr><td>Mix bus (glue)</td><td>1.5–2:1</td><td>20–30 ms / auto</td><td>0.5–2 dB</td></tr>
  </tbody>
</table>

<div class="callout mistake"><span class="ic">🚫</span><div class="ct"><strong>The #1 mistake: over-compression</strong>Flat, lifeless, pumping, fatiguing audio. Other traps: comparing without loudness-matching; fast attack on drums killing the punch you wanted; compressing just because "you're supposed to" when the source is already consistent.</div></div>
`,
  quiz: [
    { q: "A ratio of 4:1 means…", options: ["4 dB over threshold becomes 1 dB over", "The signal is 4× louder", "4 bands are compressed", "Attack is 4 ms"], answer: 0, explain: "Ratio is the input:output relationship above threshold. 4:1 reduces 4 dB of overshoot to 1 dB." },
    { q: "You want to preserve the punch of a snare. What attack setting helps?", options: ["The fastest possible attack", "A slower attack that lets the initial transient through", "Zero attack", "It doesn't matter"], answer: 1, explain: "A slower attack lets the transient pass before compression clamps down, keeping the snare's punch and crack." },
    { q: "Why apply makeup gain and A/B at matched loudness?", options: ["To make it louder permanently", "So you judge whether compression improved the sound, not just raised volume", "To skip the threshold", "To add harmonics"], answer: 1, explain: "Louder seems better. Matching levels lets you honestly evaluate the compression's effect on tone and dynamics." },
  ],
};

CONTENT["reverb-delay"] = {
  body: `
<p>Time-based effects add space and depth. <strong>Reverb</strong> is the wash of reflections a sound makes in a room; <strong>delay</strong> plays back distinct echoes. Dry = close and upfront; wet = distant. This is how you build a 3D mix.</p>

<h2>Reverb</h2>
<table class="spec-table">
  <thead><tr><th>Type</th><th>Character / use</th></tr></thead>
  <tbody>
    <tr><td><strong>Room</strong></td><td>Short, natural ambience — the most versatile, easiest to hide.</td></tr>
    <tr><td><strong>Hall</strong></td><td>Large, lush, long — strings, pads, ballad vocals. Muddies busy mixes fast.</td></tr>
    <tr><td><strong>Plate</strong></td><td>Bright, dense, smooth — classic on vocals and snares.</td></tr>
    <tr><td><strong>Spring</strong></td><td>Boingy, mechanical — guitars, dub, lo-fi.</td></tr>
  </tbody>
</table>
<dl class="terms">
  <div class="term"><dt>Pre-delay</dt><dd>The gap before the reverb starts. Longer = bigger space and keeps the dry source clear. Try 20–50 ms on vocals.</dd></div>
  <div class="term"><dt>Decay (RT60)</dt><dd>How long the tail takes to fade. Match to tempo so it doesn't smear into the next beat.</dd></div>
</dl>
<div class="callout tip"><span class="ic">💡</span><div class="ct"><strong>Use reverb on a send</strong>Set the reverb 100% wet and send multiple tracks to it — one shared space keeps the mix cohesive and saves CPU. Then <strong>high-pass the reverb return ~200–300 Hz</strong> (and often low-pass the highs) so the tail sits behind the dry sound instead of adding mud.</div></div>

<h2>Delay</h2>
<p>Delay adds width, depth and groove with <em>less</em> mud than reverb, because the repeats are discrete.</p>
<ul>
  <li><strong>Slapback</strong> — a single fast echo (~60–180 ms, low feedback) that thickens vocals and guitars.</li>
  <li><strong>Tempo-synced</strong> — lock to note values: 1/4 (spacious), 1/8 (steady groove), <strong>1/8 dotted</strong> (the wide pop/hip-hop vocal throw), 1/16 (fast).</li>
  <li><strong>Ping-pong</strong> — repeats bounce L→R for width without crowding the center.</li>
  <li><strong>Feedback</strong> — how many repeats; ~30–50% is a useful range.</li>
</ul>
<p>EQ the delay return too — high-pass ~250–400 Hz and roll off the top so echoes support rather than clutter.</p>

<div class="callout mistake"><span class="ic">🚫</span><div class="ct"><strong>Common mistakes</strong>Drenching everything (distant, washed-out, muddy); not high-passing returns; tails clashing with the tempo; zero pre-delay on vocals pushing them back and losing intelligibility. Use less than you think.</div></div>
`,
  quiz: [
    { q: "Why put reverb on a send (aux) rather than as an insert on every track?", options: ["It's louder", "Many tracks share one cohesive space, saving CPU and gluing the mix", "It removes the dry signal", "It adds latency"], answer: 1, explain: "A shared 100%-wet reverb send creates one consistent room for multiple tracks — cohesive and efficient." },
    { q: "What does adding pre-delay (e.g. 20–50 ms) to a vocal reverb do?", options: ["Makes the vocal quieter", "Keeps the dry vocal clear and upfront while suggesting a bigger space", "Removes sibilance", "Doubles the tempo"], answer: 1, explain: "Pre-delay separates the dry sound from the reverb onset, preserving intelligibility and implying room size." },
    { q: "Which delay division is the classic wide vocal 'throw'?", options: ["1/4", "1/8 dotted", "1/2", "1/64"], answer: 1, explain: "1/8-dotted delay gives that wide, syncopated bounce heard on countless pop and hip-hop vocals." },
  ],
};

CONTENT["saturation"] = {
  body: `
<p><strong>Saturation</strong> adds new harmonics to a signal — the way analog tape, tubes and transistors naturally coloured sound. The result is warmth, density, perceived loudness and "analog" character that clean digital lacks. It's distortion on a spectrum: gentle = warmth and glue; extreme = obvious grit.</p>

<h2>Why it matters</h2>
<ul>
  <li>Makes elements sound <strong>fuller and louder without raising the fader</strong> — added harmonics fill out the spectrum.</li>
  <li>Helps thin/quiet elements (like a sub bass) become <strong>audible on small speakers</strong> by adding upper harmonics phones can reproduce.</li>
  <li>Adds cohesion and life that surgically clean mixes can lack.</li>
</ul>

<h2>Flavours</h2>
<dl class="terms">
  <div class="term"><dt>Tape</dt><dd>Gentle compression + smoothed transients + warm low-mids. Glue on drums, buses, master.</dd></div>
  <div class="term"><dt>Tube</dt><dd>Mostly <em>even-order</em> harmonics → smooth, warm, rich. Great on vocals and bass.</dd></div>
  <div class="term"><dt>Transistor / transformer</dt><dd>Mostly <em>odd-order</em> harmonics → edgier, grittier, more aggressive. Good for attitude.</dd></div>
  <div class="term"><dt>Exciter</dt><dd>Adds high-frequency harmonics (~3 kHz up) for air and presence without a plain EQ boost.</dd></div>
</dl>

<h2>How to use it</h2>
<ul>
  <li>Start with <strong>a little</strong> — dial the drive up until you just notice it, then back off.</li>
  <li>Try it as a subtle <strong>parallel</strong> layer to add density while keeping the original's clarity.</li>
  <li>Lightly saturate a <strong>sub bass</strong> to create upper harmonics so it survives on laptops and phones.</li>
  <li>Even-order (tube/tape) for warmth; odd-order (transistor/fuzz) for aggression.</li>
</ul>
<div class="callout mistake"><span class="ic">🚫</span><div class="ct"><strong>Common mistakes</strong>Too much drive (fizzy, harsh, fatiguing); saturating without level-matching (harmonics raise loudness → false "better"); heavy saturation on the full mix bus crushing transients and clarity.</div></div>
`,
  quiz: [
    { q: "What does saturation fundamentally add to a signal?", options: ["Reverb tails", "New harmonics (overtones)", "Stereo width", "Latency"], answer: 1, explain: "Saturation generates harmonics musically related to the input, which is what produces warmth, density and perceived loudness." },
    { q: "How can saturation help a sub bass that disappears on phone speakers?", options: ["By making it quieter", "By adding upper harmonics that small speakers can reproduce", "By removing the fundamental", "By widening it"], answer: 1, explain: "Phones can't reproduce deep sub frequencies, but they can play the added upper harmonics, so the bassline stays audible." },
    { q: "Which harmonic type is generally smoother and warmer?", options: ["Odd-order (transistor/fuzz)", "Even-order (tube/tape)", "Neither adds harmonics", "Both are identical"], answer: 1, explain: "Even-order harmonics (tube, tape) sound smooth and warm; odd-order (transistor, fuzz) sound edgier and more aggressive." },
  ],
};

CONTENT["automation"] = {
  body: `
<p><strong>Automation</strong> records changes to any parameter — volume, pan, send level, a filter cutoff — over time, so the mix isn't static. It's how a fixed fader balance becomes a living, dynamic mix that builds and breathes with the song.</p>

<h2>Why it matters</h2>
<p>A great static balance is rarely perfect for the <em>whole</em> song. Verses, choruses and bridges need different treatment. Automation keeps the most important element always upfront, builds energy across sections, and adds movement the ear locks onto.</p>

<h2>The highest-impact moves</h2>
<dl class="terms">
  <div class="term"><dt>Vocal rides</dt><dd>Manually "ride" the lead vocal so every word sits perfectly — catch quiet syllables, tame loud ones. This does what a compressor can't do musically.</dd></div>
  <div class="term"><dt>Section dynamics</dt><dd>Push elements up in the chorus, pull them back in the verse; mute elements for contrast and build-ups.</dd></div>
  <div class="term"><dt>Effects throws</dt><dd>Automate a reverb/delay <em>send</em> so a big throw lands only on the last word of a line.</dd></div>
  <div class="term"><dt>Filter sweeps</dt><dd>Open a low-pass filter through a build-up for energy and transitions.</dd></div>
</dl>

<h2>Workflow</h2>
<ul>
  <li>Do automation <strong>late</strong>, after balance, EQ, compression and effects.</li>
  <li>Ride vocals first — it's the highest-impact automation there is.</li>
  <li>Even a slow 1–2 dB lift into the chorus makes a song feel like it's building.</li>
  <li>Use it to fix what static plugins can't (one problem word) rather than over-compressing.</li>
</ul>

<div class="callout mistake"><span class="ic">🚫</span><div class="ct"><strong>Common mistakes</strong>Relying only on a compressor for vocals when manual riding sounds far more natural; static mixes with no movement; over-automating with jerky, distracting moves (automation should usually be <em>felt, not heard</em>); automating before the static balance is finished and then redoing it.</div></div>
`,
  quiz: [
    { q: "What is a 'vocal ride'?", options: ["A reverb preset", "Manually automating the lead vocal's volume word-by-word so every line sits right", "A type of microphone", "Panning the vocal left to right"], answer: 1, explain: "Riding the vocal level by hand achieves natural, musical consistency that compression alone often can't." },
    { q: "When in the mixing process should you usually do detailed automation?", options: ["First, before balancing", "Late, after balance, EQ, compression and effects", "Only during mastering", "Never"], answer: 1, explain: "Automation comes near the end so you're refining a finished mix rather than redoing moves after other changes." },
    { q: "Good automation should generally be…", options: ["Loud and obvious", "Felt, not heard — subtle and supportive", "Random", "Applied only to panning"], answer: 1, explain: "Most automation should serve the song subtly. Jerky, obvious moves distract; gentle moves add life and build energy." },
  ],
};

CONTENT["bus-parallel-sidechain"] = {
  body: `
<p>Once your individual tracks are balanced, group and glue them. These techniques add cohesion, power and rhythmic energy that you can't get track-by-track.</p>

<h2>Bus / group processing</h2>
<p>Route related tracks (all drums, all backing vocals) to a single <strong>bus</strong>, then process the whole group together. Get each element's balance right <em>first</em>, then treat the group as one instrument. A little <strong>glue compression</strong> on the drum bus (~2:1, slow attack, 1–2 dB GR) makes the kit sound like one performance. Typical grouping: Drums, Bass, Music, Vocals → mix bus.</p>

<h2>Parallel compression (New York compression)</h2>
<p>Blend a <strong>heavily compressed</strong> copy of a signal underneath the dry original. You get the density and body of heavy compression <em>plus</em> the punch and dynamics of the untouched signal — best of both worlds, especially on drums and vocals.</p>
<p><strong>How:</strong> send the signal to an aux, compress that aux hard (8:1+, low threshold, 8–15 dB GR), then blend it under the dry track to taste. Many compressors have a wet/dry mix knob that does this in one plugin.</p>

<h2>Sidechain compression</h2>
<p>A compressor triggered by a <em>different</em> signal (the "key") rather than the audio it's compressing. The classic use: the <strong>kick ducks the bass</strong> so the kick punches through every hit — the EDM/house "pump."</p>
<ul>
  <li>Sidechain the bass (or pads) from the kick. Fast attack; release tuned to the tempo so the bass recovers right before the next kick.</li>
  <li>Subtle in pop/rock (just enough to clear the kick); dramatic and audible in EDM.</li>
</ul>
<div class="callout tip"><span class="ic">💡</span><div class="ct"><strong>Sidechain filter on bus compressors</strong>Most bus/mix compressors have an internal sidechain high-pass filter (~80–120 Hz) so loud bass energy doesn't trigger the whole compressor to pump. Very useful on the mix bus.</div></div>

<div class="callout mistake"><span class="ic">🚫</span><div class="ct"><strong>Watch out</strong>Parallel and sidechain compression are different things — don't confuse them. And don't stack heavy bus/master compression on top of already-crushed tracks.</div></div>
`,
  quiz: [
    { q: "What does parallel ('New York') compression achieve?", options: ["It removes the low end", "Density and body of heavy compression while keeping the dry signal's punch", "It widens the stereo image", "It only works on vocals"], answer: 1, explain: "Blending a heavily-compressed copy under the dry track adds weight without sacrificing the transients and dynamics." },
    { q: "In classic EDM sidechain compression, what triggers the compressor on the bass?", options: ["The vocal", "The kick drum", "The hi-hat", "The reverb return"], answer: 1, explain: "The kick is used as the sidechain key so the bass ducks on every kick hit, creating the pumping groove." },
    { q: "Why do bus compressors often have an internal sidechain high-pass filter?", options: ["To boost the bass", "So loud low frequencies don't trigger the whole compressor to pump", "To add reverb", "To increase latency"], answer: 1, explain: "Filtering the detector's low end stops bass/kick energy from making the entire bus pump unmusically." },
  ],
};

CONTENT["advanced-mixing"] = {
  body: `
<p>These are precision tools for specific problems — not everyday processors. Reach for them when good balance, static EQ and compression have already done their job and a targeted issue remains.</p>

<h2>Mid/Side (M/S) processing</h2>
<p>Split the stereo signal into <strong>Mid</strong> (what's common to both channels — the centered vocal, kick, bass, snare) and <strong>Side</strong> (what differs — the stereo width content), and process each independently. Add air/width to the Sides without smearing the centered vocal; tighten or mono the low-mid Mid for a focused low end. Powerful on the mix bus and in mastering, and it can improve mono-compatibility.</p>

<h2>Dynamic EQ</h2>
<p>An EQ band that only acts <strong>when a chosen frequency exceeds a threshold</strong> — EQ's surgical precision plus a compressor's only-when-needed behavior. Tame a vocal that's harsh <em>only</em> on loud notes, control a boomy note that rings on certain pitches, or fix resonances that come and go — without permanently dulling the source. Very transparent.</p>

<h2>Multiband compression</h2>
<p>Splits the signal into frequency bands, each with its own compressor. Control a boomy low end without squashing the highs, even out harsh upper-mids, or glue a mix on the master.</p>
<div class="callout key"><span class="ic">🔑</span><div class="ct"><strong>Dynamic EQ vs multiband</strong>Both solve "I only want to compress <em>this</em> frequency range." Dynamic EQ is more precise/surgical for fast, narrow events; multiband is broader and more program-dependent.</div></div>

<h2>De-essing</h2>
<p>A specialized compressor/dynamic-EQ that turns down harsh <strong>sibilance</strong> ("s", "sh", "t") only when it occurs. Sibilance lives around <strong>5–8 kHz</strong> (higher for bright voices). Reduce only the sharp peaks by a few dB — overdo it and you give the singer a lisp.</p>

<h2>Transient shaping</h2>
<p>A transient shaper directly controls a sound's <strong>attack</strong> and <strong>sustain</strong>, regardless of level — unlike a compressor working off a threshold. Add attack to make a kick or snare punchier; reduce sustain to tighten a boomy room or shorten a long decay. More direct and predictable than wrangling a compressor's attack/release.</p>

<div class="callout mistake"><span class="ic">🚫</span><div class="ct"><strong>Common mistakes</strong>Reaching for surgical tools to fix what are really balance/arrangement problems; over-de-essing into a lisp; using M/S to <em>widen</em> the lows (use it to narrow them); treating these as everyday tools instead of precision instruments.</div></div>
`,
  quiz: [
    { q: "What does Mid/Side processing let you do?", options: ["Speed up the track", "Process the center (Mid) and the stereo width (Side) independently", "Remove all reverb", "Change the key"], answer: 1, explain: "M/S separates mono/center content from stereo/side content so you can, for example, widen the sides without touching the centered vocal." },
    { q: "When is dynamic EQ especially useful?", options: ["To boost everything equally", "To tame a frequency only when it becomes a problem (e.g. harshness on loud notes)", "To add latency", "To replace the compressor entirely"], answer: 1, explain: "Dynamic EQ acts on a band only when it crosses a threshold, fixing intermittent problems without permanently dulling the source." },
    { q: "Sibilance that a de-esser targets typically lives around…", options: ["60–120 Hz", "500 Hz", "5–8 kHz", "20 Hz"], answer: 2, explain: "Harsh 's' and 'sh' sounds sit around 5–8 kHz (higher for bright voices). De-ess only the sharp peaks, a few dB." },
  ],
};

CONTENT["mixing-workflow"] = {
  body: `
<p>There's no single law, but this proven sequence keeps you efficient. Let your ears decide which steps each track actually needs — not everything needs everything.</p>

<h2>Order of operations</h2>
<ol>
  <li><strong>Prep &amp; organize</strong> — name, colour, group; order tracks; comp the best takes; clean up noise.</li>
  <li><strong>Gain stage</strong> — set tracks to ~−18 to −12 dBFS peaks; leave ~−6 dB on the mix bus.</li>
  <li><strong>Static balance</strong> — build a rough balance from your anchor until it already sounds like a song. <em>Spend real time here — it's most of the mix.</em></li>
  <li><strong>Panning &amp; stereo image</strong> — place elements; keep kick/bass/lead vocal centered; check mono.</li>
  <li><strong>Subtractive EQ</strong> — high-pass, cut mud, remove harshness, carve space. EQ in context, not soloed.</li>
  <li><strong>Compression</strong> — control dynamics where needed; A/B at matched loudness.</li>
  <li><strong>Tone EQ &amp; saturation</strong> — add presence, air, warmth, character.</li>
  <li><strong>Bus &amp; parallel processing</strong> — glue groups, parallel-compress, set up sidechains.</li>
  <li><strong>Time-based FX on sends</strong> — reverb &amp; delay buses (EQ'd returns) for depth.</li>
  <li><strong>Automation</strong> — vocal rides, section dynamics, throws, movement.</li>
  <li><strong>Mix-bus glue &amp; checks</strong> — gentle optional bus comp/EQ, then translate-test.</li>
</ol>
<p>Mixing is non-linear — you'll loop back constantly.</p>

<h2>How to know a mix is done</h2>
<ul>
  <li>It matches your <strong>level-matched references</strong> in balance, low-end, brightness and (RMS) loudness — without yet being mastered-loud.</li>
  <li><strong>It translates</strong>: good on monitors, headphones, phone, in mono and in the car.</li>
  <li><strong>Sleep on it</strong> — fresh ears the next day reveal what fatigue hid. If you keep flip-flopping on the same tiny tweak, you're done.</li>
  <li>Nothing important is masked; the lead is clearly audible everywhere.</li>
  <li>Leave ~−6 dB headroom, no master limiter, and bounce — it's ready for mastering.</li>
</ul>
<div class="callout key"><span class="ic">🔑</span><div class="ct"><strong>Beware diminishing returns</strong>At some point further tweaks stop improving and start risking. A mix is never "perfect," only "finished." Done beats perfect.</div></div>
`,
  quiz: [
    { q: "What should you spend the most time on, since it's 'most of the mix'?", options: ["Reverb", "The static fader balance", "Mastering", "Stereo widening"], answer: 1, explain: "A strong static balance is the foundation. Get it sounding like a song before reaching for EQ and compression." },
    { q: "Before bouncing a mix for mastering, you should…", options: ["Maximize it to 0 dBFS with a limiter", "Leave ~−6 dB headroom and remove any master-bus limiter", "Convert to MP3", "Pan the bass hard left"], answer: 1, explain: "Mastering needs clean headroom (~−6 dB) and no brickwall limiter on the mix bus to do its job." },
    { q: "A reliable sign a mix is finished is that…", options: ["It's the loudest it can be", "It translates well across systems and matches level-matched references", "You've used every plugin you own", "It only sounds good in your room"], answer: 1, explain: "Translation across systems and a favorable comparison to references (level-matched) are the real finish line — plus fresh-ears confirmation." },
  ],
};
