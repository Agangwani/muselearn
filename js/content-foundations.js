/* MuseLearn — Foundations lesson content */
window.CONTENT = window.CONTENT || {};

CONTENT["what-is-production"] = {
  body: `
<p>Welcome. Before you touch a single knob, it helps to see the whole map. <strong>Music production</strong> is the journey of turning a musical idea into a finished, polished recording someone can stream. That journey runs through three big stages, and almost everything on this site lives inside one of them.</p>

<div class="callout key"><span class="ic">🧭</span><div class="ct"><strong>The big picture</strong>Songwriting → <em>Production</em> (arranging &amp; recording) → <em>Mixing</em> → <em>Mastering</em>. Each stage solves a different problem. Rushing or skipping one is the most common reason a track sounds "amateur" even when the song is good.</div></div>

<h2>A cooking analogy</h2>
<p>The industry's favourite analogy: <strong>recording</strong> is gathering your ingredients, <strong>production/arranging</strong> is choosing the recipe, <strong>mixing</strong> is cooking and balancing all the ingredients together, and <strong>mastering</strong> is the final seasoning and plating before the dish leaves the kitchen.</p>

<h2>The three stages</h2>

<h3>1 · Production (writing, arranging &amp; recording)</h3>
<p>This is where the song is created: choosing sounds and instruments, building the arrangement (intro, verse, chorus…), and <strong>recording</strong> each part. Recording is also called <em>tracking</em> because each instrument lands on its own <strong>track</strong>. The <strong>producer</strong> is the creative director — like a film director — shaping vision, emotion and sound choices. In a bedroom studio, that's just you wearing every hat.</p>
<p><strong>Deliverable:</strong> a set of recorded or programmed <strong>multitracks</strong> — the raw, separate ingredients.</p>

<h3>2 · Mixing</h3>
<p>Combining all those individual tracks into one cohesive <strong>stereo</strong> file. The mix engineer balances <strong>levels</strong>, positions sounds left-to-right (<strong>panning</strong>) and front-to-back (depth), and shapes tone and dynamics with <strong>EQ</strong>, <strong>compression</strong>, <strong>reverb</strong>, <strong>delay</strong> and <strong>automation</strong>. The goal: every element is clear, sits in its own space, and the song feels emotionally cohesive.</p>
<p><strong>Deliverable:</strong> a single finished <strong>stereo mix</strong> with <em>headroom</em> left for mastering — typically peaks around −6 dBFS.</p>

<h3>3 · Mastering</h3>
<p>The final polish on the finished stereo mix. Broad, subtle moves — gentle EQ, compression, <strong>limiting</strong> and stereo enhancement — make the track sound balanced, loud enough, and consistent across every system (phone, earbuds, car, club). For an album, mastering also matches the loudness and tone of every song so they feel like one body of work.</p>
<p><strong>Deliverable:</strong> final <strong>master</strong> files at the right loudness and format for release.</p>

<table class="spec-table">
  <thead><tr><th>Stage</th><th>Works on…</th><th>Main goal</th></tr></thead>
  <tbody>
    <tr><td><strong>Production</strong></td><td>The idea &amp; raw recordings</td><td>Create the song and capture the parts</td></tr>
    <tr><td><strong>Mixing</strong></td><td>Many separate tracks</td><td>Make the parts work together</td></tr>
    <tr><td><strong>Mastering</strong></td><td>One stereo file</td><td>Make the whole song compete &amp; translate everywhere</td></tr>
  </tbody>
</table>

<div class="callout tip"><span class="ic">💡</span><div class="ct"><strong>You don't need to be three people</strong>Most modern producers do all three stages themselves. This course teaches them in order so each one makes sense before you move on. Take your time in the Foundations track — it makes everything later click.</div></div>
`,
  quiz: [
    { q: "Which stage combines many individual tracks into one cohesive stereo file?", options: ["Mastering", "Mixing", "Tracking", "Sequencing"], answer: 1, explain: "Mixing blends all the separate tracks into a single balanced stereo mix. Mastering then polishes that finished stereo file." },
    { q: "Mastering primarily works on…", options: ["Each separate instrument track", "The single finished stereo mix", "The MIDI data", "The raw mic signals"], answer: 1, explain: "Mastering operates on one combined stereo file — it can't rebalance individual instruments, which is why a good mix matters first." },
    { q: "Roughly how much headroom should a mix leave before mastering?", options: ["0 dB — as loud as possible", "About −6 dBFS of peak headroom", "−60 dBFS", "It doesn't matter"], answer: 1, explain: "Leaving peaks around −6 dBFS gives the mastering stage clean room to work without fighting an already-maximized signal." },
  ],
};

CONTENT["how-sound-works"] = {
  body: `
<p>Everything you'll do as a producer is really just shaping two things: <strong>frequency</strong> and <strong>amplitude</strong>. Understand them once and EQ, mixing and synthesis all start to make sense.</p>

<p>Sound is a <strong>vibration</strong> travelling through air as waves of pressure. Something vibrates — a string, a speaker, your vocal cords — pushing air molecules together and apart. Those ripples reach your eardrum and your brain hears them.</p>

<h2>Frequency = pitch</h2>
<p><strong>Frequency</strong> is how many wave cycles happen per second, measured in <strong>hertz (Hz)</strong>. More cycles per second = higher pitch. A deep bass note might be 50 Hz; a cymbal's shimmer reaches past 10,000 Hz (10 kHz). Healthy human hearing spans roughly <code>20 Hz – 20 kHz</code>. The tuning reference note A4 sits at exactly <code>440 Hz</code>.</p>

<div class="widget-mount" data-widget="freqExplorer"></div>

<h2>Amplitude = loudness</h2>
<p><strong>Amplitude</strong> is the <em>size</em> of the wave — how far the pressure swings from rest. Bigger swing = louder. Crucially, amplitude and frequency are <strong>independent</strong>: you can play the same pitch loud or soft. Faders and compressors move you in amplitude; EQ moves you in frequency.</p>

<h2>Wavelength: why bass is hard to tame</h2>
<p><strong>Wavelength</strong> is the physical length of one cycle. With the speed of sound ≈ 343 m/s, wavelength = speed ÷ frequency:</p>
<ul>
  <li><strong>100 Hz</strong> → ~3.4 m (11 ft) — long, room-filling bass waves</li>
  <li><strong>1,000 Hz</strong> → ~34 cm</li>
  <li><strong>10,000 Hz</strong> → ~3.4 cm — tiny high-frequency waves</li>
</ul>
<p>This is <em>why</em> bass is difficult to control in small rooms — its waves are physically longer than the room — and why low frequencies wrap around objects while highs are easily blocked.</p>

<h2>Harmonics &amp; timbre: why instruments sound different</h2>
<p>Real instruments never produce one pure frequency — they produce a <strong>stack</strong> of related frequencies at once. The lowest is the <strong>fundamental</strong> (the pitch you name). Above it sit <strong>harmonics</strong> (a.k.a. overtones) at whole-number multiples: a 100 Hz note also contains 200, 300, 400 Hz and so on.</p>
<p><strong>Timbre</strong> ("TAM-ber") is the tone colour that lets you tell a flute from a violin on the same note — it's set entirely by <em>which harmonics are present and how loud each one is</em>. Shaping harmonics is exactly what you do with EQ, distortion and synthesis.</p>

<div class="widget-mount" data-widget="harmonics"></div>

<div class="callout key"><span class="ic">🔑</span><div class="ct"><strong>The one-sentence summary</strong>The <em>fundamental gives you the note</em>; the <em>harmonics give you the character</em>. Frequency is pitch, amplitude is loudness, and your ear judges timbre.</div></div>
`,
  quiz: [
    { q: "What does frequency (measured in Hz) determine?", options: ["Loudness", "Pitch", "Stereo width", "Tempo"], answer: 1, explain: "Frequency = cycles per second = pitch. More cycles per second means a higher-pitched sound." },
    { q: "Two instruments play the same note at the same loudness but sound different. What's responsible?", options: ["Their wavelength", "Their amplitude", "Their timbre (harmonic content)", "Their tempo"], answer: 2, explain: "Timbre comes from the unique pattern of harmonics each instrument produces above the fundamental." },
    { q: "Why is bass especially hard to control in a small room?", options: ["Bass has very short wavelengths", "Low frequencies have long wavelengths — often longer than the room", "Bass is quieter than treble", "Rooms only reflect high frequencies"], answer: 1, explain: "A 100 Hz wave is about 3.4 m long, so low frequencies interact strongly with room dimensions, causing peaks and nulls." },
  ],
};

CONTENT["decibels-gain"] = {
  body: `
<p>Decibels confuse almost every beginner — because they don't behave like normal numbers. Get comfortable with them and metering, gain staging and loudness all become simple.</p>

<h2>The decibel is logarithmic</h2>
<p>A <strong>decibel (dB)</strong> compares how strong one signal is relative to another. The scale is <strong>logarithmic</strong>, which compresses a huge range of real-world loudness into manageable numbers and roughly matches how our ears actually hear. You <em>cannot</em> add them like ordinary numbers. A few rules of thumb cover almost everything:</p>
<dl class="terms">
  <div class="term"><dt>+10 dB ≈ twice as loud</dt><dd>The perception milestone — it takes about 10× the power to <em>sound</em> twice as loud.</dd></div>
  <div class="term"><dt>+6 dB = double the amplitude</dt><dd>A clearly audible jump (4× the power).</dd></div>
  <div class="term"><dt>+3 dB = double the power</dt><dd>Physically twice the energy, but barely noticeable.</dd></div>
  <div class="term"><dt>−6 dB = half the level</dt><dd>So −6 dBFS is a signal at 50% of full scale.</dd></div>
</dl>

<h2>Two scales: dB SPL vs dBFS</h2>
<p>Decibels are always <em>relative to something</em>, so you must know which scale you're on:</p>
<ul>
  <li><strong>dB SPL</strong> measures real loudness in the air. 0 dB SPL is the threshold of hearing; whisper ≈ 30, conversation ≈ 60, loud club ≈ 100–110. Sustained exposure above ~85 dB SPL risks hearing damage.</li>
  <li><strong>dBFS</strong> (decibels Full Scale) measures level <em>inside</em> your DAW. Here <strong>0 dBFS is the absolute maximum</strong> — the digital ceiling. Because nothing can be louder, normal digital levels are <strong>negative</strong>: −6, −18, −24 dBFS. The number tells you how much headroom is left.</li>
</ul>

<div class="callout warn"><span class="ic">⚠️</span><div class="ct"><strong>0 dBFS is a wall</strong>Try to push past it and the wave's tops get chopped off — <strong>digital clipping</strong>, a harsh, permanent distortion. Never let your peaks hit 0 dBFS.</div></div>

<h2>Gain staging</h2>
<p><strong>Gain staging</strong> means keeping your signal in a healthy range at <em>every</em> point in the chain — input, each track, each plugin, each bus, the master. Strong enough to stay clean, never so hot it clips.</p>

<table class="spec-table">
  <thead><tr><th>Stage</th><th>Aim for (average)</th><th>Keep peaks below</th></tr></thead>
  <tbody>
    <tr><td>Recording / tracking</td><td>~ −18 dBFS</td><td>~ −6 dBFS</td></tr>
    <tr><td>Individual mix track</td><td>~ −18 dBFS</td><td>~ −10 dBFS</td></tr>
    <tr><td>Mix bus before mastering</td><td>~ −12 to −10 dBFS</td><td>~ −6 dBFS</td></tr>
  </tbody>
</table>

<h3>Why −18 dBFS?</h3>
<p>−18 dBFS is commonly calibrated to equal <strong>0 VU</strong> — the neutral "ideal" operating level on classic analog gear. Most plugins, especially analog-modeled EQs, compressors and saturators, are designed to "see" their input around that level and behave best there. Feed them something too hot and they distort unnaturally; too quiet and you lose detail.</p>

<h3>Why it matters</h3>
<ul>
  <li>It prevents clipping at every stage.</li>
  <li>It keeps plugins in their designed sweet spot.</li>
  <li>It leaves <strong>room for the mix to grow</strong> — when you stack tracks, boost EQ and add effects, levels add up. Start low and you won't run out of headroom and have to fight clipping later.</li>
  <li>It hands the mastering stage a clean mix with room to work.</li>
</ul>

<div class="callout tip"><span class="ic">💡</span><div class="ct"><strong>Practical habit</strong>Set good levels at the source first ("garbage in, garbage out"). If a track is too loud, turn it down at an early gain stage — using clip gain or a trim plugin — not just at the very end.</div></div>
`,
  quiz: [
    { q: "In the digital domain (dBFS), what does 0 dBFS represent?", options: ["Silence", "The quietest usable level", "The absolute maximum before clipping", "The ideal mixing level"], answer: 2, explain: "0 dBFS is the digital ceiling. Normal levels are negative numbers below it; exceeding it causes clipping." },
    { q: "Roughly how much louder does a sound need to be to sound 'twice as loud'?", options: ["+3 dB", "+6 dB", "+10 dB", "+1 dB"], answer: 2, explain: "About +10 dB (≈10× the power) is the rule of thumb for a doubling of perceived loudness." },
    { q: "Why do many plugins behave best with input around −18 dBFS?", options: ["It's the loudest possible level", "It's calibrated to 0 VU, the level analog gear expects", "It removes all noise", "It doubles the bit depth"], answer: 1, explain: "−18 dBFS maps to 0 VU on analog meters, the operating level analog-modeled plugins are designed around." },
  ],
};

CONTENT["digital-audio"] = {
  body: `
<p>Your computer can't store a continuous sound wave — it stores <em>snapshots</em>. Two settings control how good those snapshots are: <strong>sample rate</strong> (how often you measure) and <strong>bit depth</strong> (how precisely you measure each one).</p>

<h2>Sample rate &amp; the Nyquist rule</h2>
<p><strong>Sample rate</strong> is how many samples are captured per second, in kHz. The <strong>Nyquist theorem</strong> says you must sample at more than <em>twice</em> the highest frequency you want to capture. Flip it: a sample rate can only reproduce frequencies up to <strong>half</strong> of itself.</p>
<table class="spec-table">
  <thead><tr><th>Sample rate</th><th>Captures up to</th><th>Use</th></tr></thead>
  <tbody>
    <tr><td><strong>44.1 kHz</strong></td><td>~22 kHz</td><td>CD quality — music for streaming/CD</td></tr>
    <tr><td><strong>48 kHz</strong></td><td>~24 kHz</td><td>Video/broadcast standard; common in studios</td></tr>
    <tr><td><strong>96 kHz</strong></td><td>~48 kHz</td><td>Extra processing headroom; doubles CPU &amp; file size</td></tr>
  </tbody>
</table>
<p>If a frequency above the Nyquist limit sneaks in, it folds back as false tones called <strong>aliasing</strong>. As a beginner, use 44.1 kHz for music or 48 kHz if your work touches video — skip 96 kHz.</p>

<h2>Bit depth &amp; dynamic range</h2>
<p><strong>Bit depth</strong> is how many volume levels each sample can represent. More bits = a wider gap between the quietest and loudest sound you can capture cleanly — the <strong>dynamic range</strong>. Each bit adds about 6 dB.</p>
<table class="spec-table">
  <thead><tr><th>Bit depth</th><th>Dynamic range</th><th>Use</th></tr></thead>
  <tbody>
    <tr><td><strong>16-bit</strong></td><td>~96 dB</td><td>Final delivery (CD, MP3, streaming export)</td></tr>
    <tr><td><strong>24-bit</strong></td><td>~144 dB</td><td>The standard for recording &amp; mixing</td></tr>
    <tr><td><strong>32-bit float</strong></td><td>effectively unlimited</td><td>Recording safety — virtually impossible to clip</td></tr>
  </tbody>
</table>
<div class="callout tip"><span class="ic">💡</span><div class="ct"><strong>Record &amp; mix in 24-bit</strong>It gives a huge safety margin so you can record at conservative levels and stay clean. Export to 16-bit only for final CD delivery (and apply dither just once at that step).</div></div>

<h2>The DAW &amp; the audio interface</h2>
<p>A <strong>DAW</strong> (Digital Audio Workstation) is the software where you record, edit, arrange and mix — the hub of the whole studio. An <strong>audio interface</strong> is the hardware box that bridges the analog and digital worlds. It handles:</p>
<ul>
  <li><strong>AD conversion</strong> (analog→digital) when recording, and <strong>DA conversion</strong> (digital→analog) when playing back to your speakers.</li>
  <li><strong>Preamps</strong> that boost a weak mic signal up to usable "line level," plus <strong>+48V phantom power</strong> for condenser mics.</li>
  <li>Low-latency monitoring and proper inputs/outputs.</li>
</ul>
<p>Your built-in soundcard technically does this too, but a dedicated interface offers cleaner converters, real preamps and far lower latency.</p>
`,
  quiz: [
    { q: "A 44.1 kHz sample rate can accurately reproduce frequencies up to about…", options: ["44.1 kHz", "22 kHz", "88 kHz", "11 kHz"], answer: 1, explain: "By the Nyquist theorem, the highest reproducible frequency is half the sample rate — about 22 kHz, just above human hearing." },
    { q: "Which bit depth is the standard for recording and mixing?", options: ["8-bit", "16-bit", "24-bit", "64-bit"], answer: 2, explain: "24-bit (~144 dB of dynamic range) gives plenty of headroom for clean recording. 16-bit is for final delivery." },
    { q: "What does an audio interface's preamp do?", options: ["Convert MIDI to audio", "Boost a weak mic signal up to line level", "Add reverb", "Increase the sample rate"], answer: 1, explain: "Mics output a very weak signal; the preamp amplifies it to a usable line level before AD conversion." },
  ],
};

CONTENT["studio-monitoring"] = {
  body: `
<p>You can own world-class plugins and still mix badly if you can't <em>trust what you're hearing</em>. Your monitoring chain — speakers, headphones and the room — is the lens you make every decision through.</p>

<h2>Studio monitors vs headphones</h2>
<p><strong>Studio monitors</strong> are speakers designed to be <strong>accurate and "flat"</strong> — they reveal problems instead of flattering your mix the way hi-fi speakers do. <strong>Nearfield monitors</strong> are the home-studio standard: you sit close (about 1 m / 3 ft away), with your head and the two speakers forming an <strong>equilateral triangle</strong> and tweeters at ear height. Sitting close means you hear more of the speaker and less of the room.</p>
<p><strong>Headphones</strong> bypass the room entirely — useful when you can't treat your space, for catching fine detail, and for recording (no bleed into the mic).</p>
<dl class="terms">
  <div class="term"><dt>Closed-back</dt><dd>Sealed cups. Block outside noise and stop sound leaking — best for recording/tracking.</dd></div>
  <div class="term"><dt>Open-back</dt><dd>Vented cups. More natural, spacious, "speaker-like" — preferred for mixing, but they leak sound.</dd></div>
</dl>
<div class="callout tip"><span class="ic">💡</span><div class="ct"><strong>The translation habit</strong>Mix primarily on monitors, then cross-check on headphones, cheap earbuds, a phone speaker and in mono. If it holds up everywhere, it'll translate for your listeners.</div></div>

<h2>Room acoustics: treatment, not soundproofing</h2>
<p>Sound bounces off your walls, floor and ceiling, and those <strong>reflections</strong> arrive at your ears slightly late, creating peaks and dips that lie to you — especially in the bass. Two different things often get confused:</p>
<ul>
  <li><strong>Acoustic treatment</strong> controls reflections <em>inside</em> the room to make mixes more accurate. <em>This is what producers need.</em></li>
  <li><strong>Soundproofing</strong> stops sound getting in or out. It's expensive, needs heavy mass, and does <em>nothing</em> for mixing accuracy.</li>
</ul>

<h3>Treatment in priority order</h3>
<ol>
  <li><strong>Bass traps</strong> in the room corners — where low frequencies build up. The single most important treatment, because bass problems (booming, uneven low end from <em>room modes</em>) are the hardest to hear and fix.</li>
  <li><strong>First-reflection panels</strong> on the side walls (and the ceiling point above you). <em>The mirror trick:</em> slide a mirror along the wall while seated at your mix position — wherever you can see a speaker, put a panel there.</li>
  <li><strong>Diffusion</strong> (optional) behind you to scatter sound so the room doesn't feel dead.</li>
</ol>

<div class="callout key"><span class="ic">🔑</span><div class="ct"><strong>Spend here first</strong>A modest pair of monitors in a treated room beats expensive monitors in an untreated one. Treatment is cheap and high-impact.</div></div>
`,
  quiz: [
    { q: "What makes studio monitors different from regular hi-fi speakers?", options: ["They're always louder", "They aim for a flat, accurate response that reveals problems", "They boost bass and treble", "They're wireless"], answer: 1, explain: "Monitors are designed to be honest, not flattering, so you can hear and fix issues. Hi-fi speakers hype bass and treble." },
    { q: "Which treatment should you prioritise first in an untreated room?", options: ["Diffusion behind you", "Bass traps in the corners", "Soundproofing the door", "Foam on the ceiling only"], answer: 1, explain: "Bass traps in corners tackle the hardest-to-hear low-frequency problems and give the biggest accuracy improvement." },
    { q: "Acoustic treatment and soundproofing are…", options: ["The same thing", "Different — treatment improves accuracy, soundproofing blocks noise transfer", "Both about stopping neighbours hearing you", "Only needed in pro studios"], answer: 1, explain: "Treatment controls reflections inside the room (mixing accuracy); soundproofing isolates the room (noise) and won't help your mixes." },
  ],
};

CONTENT["music-theory"] = {
  body: `
<p>You don't need to read sheet music to produce — but a little theory makes writing melodies, chords and basslines far faster, and stops tracks from sounding "wrong." Here's the essential toolkit.</p>

<h2>The 12 notes</h2>
<p>Western music uses <strong>12 notes</strong>, then repeats higher or lower. Natural notes are A B C D E F G; the gaps are filled by <strong>sharps (#)</strong> and <strong>flats (♭)</strong>:</p>
<p style="font-family:var(--mono);color:var(--accent-2);font-size:15px">C – C# – D – D# – E – F – F# – G – G# – A – A# – B – (C)</p>
<p>The smallest step is a <strong>semitone</strong> (one fret / one piano key). Two semitones make a <strong>whole tone</strong>. There's no black key between E–F and B–C, so those pairs are only a semitone apart. An <strong>octave</strong> is the distance to the next note of the same name — its frequency exactly <em>doubles</em>, which is why it sounds like "the same note, higher."</p>

<h2>Scales &amp; keys</h2>
<p>A <strong>scale</strong> is a chosen subset of those 12 notes that sound good together; a <strong>key</strong> is the scale a song is built around. The two big ones are built from fixed step patterns (W = whole, H = half):</p>
<ul>
  <li><strong>Major</strong> (bright, happy): <code>W–W–H–W–W–W–H</code>. Starting on C gives C D E F G A B — all white keys.</li>
  <li><strong>Natural minor</strong> (darker, sadder): <code>W–H–W–W–H–W–W</code>. Starting on A gives A B C D E F G — also all white keys (A minor is the "relative minor" of C major).</li>
</ul>

<div class="widget-mount" data-widget="chords"></div>

<h2>Chords</h2>
<p>A <strong>chord</strong> is several notes played together. The basic building block is the <strong>triad</strong> — scale degrees 1-3-5:</p>
<dl class="terms">
  <div class="term"><dt>Major triad (happy)</dt><dd>Semitones 0–4–7. E.g. C–E–G.</dd></div>
  <div class="term"><dt>Minor triad (sad)</dt><dd>Semitones 0–3–7. E.g. C–E♭–G.</dd></div>
  <div class="term"><dt>Seventh chords</dt><dd>Add a 4th note (degree 7) for richer, jazzier colour: Cmaj7, C7, Cm7.</dd></div>
</dl>
<p>Build a triad on every note of a major scale and you get the key's <strong>diatonic chords</strong>, always in this pattern: <strong>I</strong> major, <strong>ii</strong> minor, <strong>iii</strong> minor, <strong>IV</strong> major, <strong>V</strong> major, <strong>vi</strong> minor, <strong>vii°</strong> diminished. In C major: C, Dm, Em, F, G, Am, B°. The four-chord progression <strong>I–V–vi–IV</strong> (C–G–Am–F) powers a huge number of hits.</p>

<h2>Rhythm, tempo &amp; structure</h2>
<p><strong>Tempo</strong> is the speed of the beat in <strong>BPM</strong> (beats per minute). <strong>Time signature</strong> groups beats into bars — <strong>4/4</strong> (four beats per bar) covers nearly all pop, rock, hip-hop and electronic music. Start everything in 4/4.</p>
<table class="spec-table">
  <thead><tr><th>Genre</th><th>Typical BPM</th></tr></thead>
  <tbody>
    <tr><td>Hip-hop / boom-bap</td><td>~85–95</td></tr>
    <tr><td>House</td><td>~120–128</td></tr>
    <tr><td>Techno</td><td>~125–140</td></tr>
    <tr><td>Trap</td><td>~130–145 (half-time feel ~70)</td></tr>
    <tr><td>Dubstep</td><td>~140</td></tr>
    <tr><td>Drum &amp; bass</td><td>~170–174</td></tr>
  </tbody>
</table>
<p>A classic <strong>song structure</strong>: Intro → Verse → Chorus → Verse → Chorus → Bridge → Chorus → Outro. Electronic tracks often use Intro → Build-up → Drop → Breakdown → Build-up → Drop → Outro, in tidy 8- or 16-bar blocks.</p>
`,
  quiz: [
    { q: "How many notes are there before the pattern repeats at the octave?", options: ["7", "8", "12", "5"], answer: 2, explain: "There are 12 semitones in an octave. The 7 lettered notes plus 5 sharps/flats." },
    { q: "What chords does the pattern I–V–vi–IV give you in C major?", options: ["C–G–Am–F", "C–D–E–F", "Am–Bm–C–D", "C–F–G–C"], answer: 0, explain: "I=C, V=G, vi=Am, IV=F. This four-chord loop appears in countless pop songs." },
    { q: "Which time signature covers the vast majority of modern music?", options: ["3/4", "6/8", "4/4", "5/4"], answer: 2, explain: "4/4 — four beats per bar — is the default for pop, rock, hip-hop and electronic music." },
  ],
};

CONTENT["signal-flow"] = {
  body: `
<p><strong>Signal flow</strong> is simply the path your audio takes from where it's created to where you hear it. Understanding it is the key to plugging things in correctly, getting clean recordings and troubleshooting silence.</p>

<h2>Source → speakers</h2>
<ol>
  <li><strong>Source</strong> — a voice, instrument or synth.</li>
  <li><strong>Microphone / DI</strong> — captures it as a weak analog signal.</li>
  <li><strong>Preamp</strong> — boosts that signal to line level (usually built into your interface).</li>
  <li><strong>Interface (AD)</strong> — converts analog to digital.</li>
  <li><strong>DAW</strong> — records, edits, mixes; all your plugins live here.</li>
  <li><strong>Interface (DA)</strong> — converts back to analog.</li>
  <li><strong>Monitors / headphones</strong> — turn it back into sound.</li>
</ol>
<p>So the analog→digital→analog journey happens <em>twice</em> at the interface: once in (recording), once out (monitoring).</p>

<h2>The channel insert chain — order matters</h2>
<p>On a single channel, <strong>inserts</strong> process in series, each feeding the next. A reliable default order:</p>
<ol>
  <li><strong>Gain / trim</strong> — set a sensible working level.</li>
  <li><strong>High-pass filter / gate</strong> — remove rumble and noise first.</li>
  <li><strong>Subtractive EQ</strong> — cut problems <em>before</em> compression so the compressor reacts to clean sound.</li>
  <li><strong>Compression</strong> — control dynamics.</li>
  <li><strong>Saturation</strong> — add warmth/character.</li>
  <li><strong>Additive EQ</strong> — shape tone to taste.</li>
  <li><strong>Time-based FX</strong> (reverb/delay) — usually last, and usually on <em>sends</em> rather than inserts.</li>
</ol>
<div class="callout key"><span class="ic">🔑</span><div class="ct"><strong>Remember</strong>EQ → Compressor → Saturation → tone EQ → effects. It's not a rigid law, but it's the dependable starting point.</div></div>

<h2>Inserts vs sends</h2>
<dl class="terms">
  <div class="term"><dt>Insert</dt><dd>The plugin sits directly in the channel; the whole signal passes through it. Use for EQ, compression, gates, saturation.</dd></div>
  <div class="term"><dt>Send (aux)</dt><dd>Copies a portion of the signal to a separate return track (commonly a shared reverb/delay), leaving the original intact. Lets many channels share one effect — cohesive and CPU-friendly.</dd></div>
</dl>
<p><strong>Pre-fader</strong> sends tap before the channel fader (used for headphone mixes); <strong>post-fader</strong> sends tap after it, so the effect level tracks the fader — the natural choice for reverb/delay.</p>

<h2>Buses &amp; groups</h2>
<p>A <strong>bus</strong> sums multiple tracks into one so you can process them together — route all your drums to a <strong>Drum Bus</strong> and one compressor glues the whole kit, one fader controls its volume. Every channel ultimately feeds the <strong>master bus</strong>, where gentle bus processing, a limiter and finally <em>dither</em> (on export) live.</p>
<div class="callout tip"><span class="ic">💡</span><div class="ct"><strong>Rule of thumb</strong>Put reverb and delay on <em>sends</em>; put EQ and compression on <em>inserts</em>; group related tracks onto <em>buses</em> to stay organized and cohesive.</div></div>
`,
  quiz: [
    { q: "In a typical channel chain, where does subtractive (corrective) EQ usually go?", options: ["After the compressor", "Before the compressor", "On a send", "Last, after reverb"], answer: 1, explain: "Cutting problems before compression means the compressor reacts to the cleaned-up signal, not the mud." },
    { q: "Which effects are best placed on a shared send rather than as inserts?", options: ["EQ and compression", "Reverb and delay", "Gates", "Saturation"], answer: 1, explain: "Reverb and delay on sends let many tracks share one space — cohesive and CPU-efficient. EQ/compression go on inserts." },
    { q: "What does a bus do?", options: ["Copies a signal to a return track", "Sums multiple tracks so you can process them together", "Converts analog to digital", "Removes low frequencies"], answer: 1, explain: "A bus sums tracks (e.g. a drum bus) so one set of processing and one fader controls the whole group." },
  ],
};
