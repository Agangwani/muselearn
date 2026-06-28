/* MuseLearn — Mastering lesson content */
window.CONTENT = window.CONTENT || {};

CONTENT["what-is-mastering"] = {
  body: `
<p><strong>Mastering</strong> is the final stage of audio production — it takes your finished, mixed stereo file and prepares it for the world. The mastering engineer makes broad, subtle moves so the track sounds polished, cohesive, loud enough, and translates well across every system (phone, earbuds, car, club), while meeting the technical specs of each destination.</p>

<h2>What mastering IS</h2>
<ul>
  <li>The bridge between your creative mix and the listener's playback device.</li>
  <li>A holistic, subtle, broad-stroke process on the full stereo mix (the "2-bus").</li>
  <li>Quality control — catching clicks, clipping, harshness and phase issues.</li>
  <li>Format prep — hitting loudness targets, setting true-peak ceilings, dithering, and sequencing an album.</li>
</ul>

<h2>What mastering is NOT</h2>
<div class="callout warn"><span class="ic">⚠️</span><div class="ct"><strong>It can't un-bake the cake</strong>Mastering cannot rescue a bad mix. It can't separate a too-loud vocal from the music, fix a muddy instrument, or repair phase problems baked into the mix. "Fix it in mastering" is a myth — and it's not just "making it loud," either.</div></div>

<h2>Mixing vs mastering</h2>
<table class="spec-table">
  <thead><tr><th></th><th>Mixing</th><th>Mastering</th></tr></thead>
  <tbody>
    <tr><td>Input</td><td>Many individual tracks</td><td>One finished stereo file</td></tr>
    <tr><td>Scope</td><td>Balance every element</td><td>Polish the whole as one object</td></tr>
    <tr><td>Moves</td><td>Many, often large</td><td>Few, small, broad (~0.5–2 dB EQ)</td></tr>
    <tr><td>Goal</td><td>Make the parts work together</td><td>Make it compete &amp; translate everywhere</td></tr>
  </tbody>
</table>

<h2>The goals of mastering</h2>
<ol>
  <li><strong>Tonal balance</strong> — a pleasing, even spectrum that holds up everywhere.</li>
  <li><strong>Translation</strong> — sounds good on cheap and expensive systems alike.</li>
  <li><strong>Loudness &amp; consistency</strong> — appropriate level; album tracks feel cohesive.</li>
  <li><strong>Technical compliance</strong> — correct peak ceiling, dither, format, no errors.</li>
</ol>
`,
  quiz: [
    { q: "Can mastering fix a vocal that's buried too low in the mix?", options: ["Yes, easily", "No — it works on the whole stereo file, not individual elements", "Only with AI", "Yes, by adding reverb"], answer: 1, explain: "Mastering processes one combined stereo file and can't rebalance individual instruments. That has to be fixed in the mix." },
    { q: "Compared to mixing, mastering EQ moves are typically…", options: ["Larger and more surgical", "Small and broad (around 0.5–2 dB)", "Always full cuts", "Never used"], answer: 1, explain: "Mastering uses gentle, broad moves on the whole mix; big surgical EQ belongs in the mix stage." },
    { q: "Which is a true goal of mastering?", options: ["Separating the stems again", "Making the track translate and compete across all playback systems", "Re-recording the vocals", "Writing the melody"], answer: 1, explain: "Mastering optimises tonal balance, loudness and translation so the finished track holds up everywhere." },
  ],
};

CONTENT["prep-master"] = {
  body: `
<p>A great master starts with a great delivery. Get this right and the mastering stage (whether it's you or someone else) has room to work.</p>

<h2>Leave headroom</h2>
<p>Aim for mix peaks around <code>−6 dBFS</code> (anywhere in the −3 to −6 range is fine). The exact number matters less than the principle: <strong>leave clean digital headroom and don't clip.</strong> With 24-bit or 32-bit-float files there's no noise penalty for a quieter file, so erring toward more headroom is safe.</p>

<h2>Remove the mix-bus limiter</h2>
<div class="callout warn"><span class="ic">⚠️</span><div class="ct"><strong>Bypass any brickwall/loudness limiter before exporting</strong>A limiter glued to the 2-bus crushes the transients and dynamics the mastering stage needs intact. Mix-bus <em>glue</em> compression and EQ that are part of your sound are fine — just don't push them into limiting. If unsure, export one version with and one without.</div></div>

<h2>Export correctly</h2>
<table class="spec-table">
  <thead><tr><th>Setting</th><th>Use</th></tr></thead>
  <tbody>
    <tr><td>Format</td><td><strong>WAV or AIFF</strong> (lossless). Never MP3 for delivery.</td></tr>
    <tr><td>Bit depth</td><td><strong>24-bit</strong> (or 32-bit float) — preserves dynamic range.</td></tr>
    <tr><td>Sample rate</td><td><strong>Match your project's native rate</strong> (44.1 or 48 kHz). Don't convert on export.</td></tr>
    <tr><td>Tails</td><td>Let reverbs/delays ring out fully — don't cut them off.</td></tr>
  </tbody>
</table>
<p>Don't normalize, don't dither, and don't add fades you don't want at this stage.</p>

<h2>Stereo vs stem mastering</h2>
<dl class="terms">
  <div class="term"><dt>Stereo (2-track)</dt><dd>The standard — one full stereo mixdown. Simpler, cheaper, respects your mix decisions.</dd></div>
  <div class="term"><dt>Stem mastering</dt><dd>Deliver a few grouped buses (drums, bass, music, vocals, FX), all from time zero at mix levels. More control to rebalance, but more work, more cost, and it blurs into re-mixing. Use only when you genuinely need that flexibility.</dd></div>
</dl>
`,
  quiz: [
    { q: "Roughly how much peak headroom should a mix leave for mastering?", options: ["0 dB", "Around −6 dBFS", "−40 dBFS", "+3 dB"], answer: 1, explain: "Peaks around −6 dBFS (−3 to −6 is fine) give the mastering processors clean room to work." },
    { q: "Before exporting a mix for mastering, you should…", options: ["Add a brickwall limiter to maximize it", "Remove/bypass any mix-bus limiter so dynamics stay intact", "Convert to MP3", "Normalize to 0 dB"], answer: 1, explain: "A 2-bus limiter crushes the transients mastering needs. Bypass it and deliver an unlimited, headroom-rich file." },
    { q: "What's the recommended delivery format and bit depth?", options: ["MP3, 128 kbps", "WAV/AIFF, 24-bit, native sample rate", "MP3, 320 kbps", "WAV, 8-bit"], answer: 1, explain: "Deliver lossless WAV/AIFF at 24-bit (or 32-float), keeping the project's native sample rate. No on-export conversion." },
  ],
};

CONTENT["mastering-chain"] = {
  body: `
<p>Order matters in a mastering chain because each processor reacts to what came before. Here's a common, logical flow — a sensible default, not a law. Engineers swap steps to taste, but two rules are near-universal: <strong>limiter last, dither very last.</strong></p>

<h2>The typical chain</h2>
<ol>
  <li><strong>Corrective / subtractive EQ</strong> — fix problems first (tame a low-mid buildup, control excess sub, soften harshness). Gentle moves, ~0.5–2 dB, wide Q. Doing this first means everything downstream reacts to a clean signal.</li>
  <li><strong>Compression (broadband "glue")</strong> — light and subtle for cohesion and a touch of density. Often just 1–3 dB of gain reduction.</li>
  <li><strong>Multiband compression</strong> (optional, surgical) — control a specific problem band dynamically (a pumping bass, a harsh 3 kHz that spikes only in loud sections). Use sparingly.</li>
  <li><strong>Saturation / harmonic excitement</strong> (optional) — adds warmth, harmonics, perceived loudness and glue. Placed before the limiter so the limiter catches the extra energy.</li>
  <li><strong>Stereo / mid-side processing</strong> (optional) — widen highs, tighten/mono the lows, balance the image. Always check mono.</li>
  <li><strong>Tonal / "musical" EQ</strong> (optional) — broad, additive shaping for final character (a gentle high shelf for air).</li>
  <li><strong>Limiter (true-peak / brickwall)</strong> — always last in the audio path. Catches cumulative peaks, raises average loudness to target, sets the true-peak ceiling.</li>
  <li><strong>Dither</strong> — the very last process, and only when reducing bit depth (24→16-bit).</li>
</ol>

<div class="callout key"><span class="ic">🔑</span><div class="ct"><strong>Why this order</strong>Fix before you enhance (corrective EQ first), shape dynamics in the middle, add harmonic energy before the limiter so it's controlled, and let the limiter set the final ceiling. Dither only ever comes last.</div></div>

<div class="callout tip"><span class="ic">💡</span><div class="ct"><strong>Less is more</strong>A good master is often only a handful of gentle moves. If you're making big changes, the fix probably belongs back in the mix.</div></div>
`,
  quiz: [
    { q: "Which processor is always last in the mastering audio chain?", options: ["EQ", "The limiter", "Saturation", "Multiband compression"], answer: 1, explain: "The brickwall/true-peak limiter goes last to catch cumulative peaks and set the final loudness ceiling. (Dither, when used, comes after as the very final step.)" },
    { q: "Why does corrective EQ usually come first in the chain?", options: ["It's the loudest tool", "So every downstream processor reacts to a clean, balanced signal", "It must come after the limiter", "It adds dither"], answer: 1, explain: "Fixing tonal problems first means compression, saturation and limiting all work on already-balanced audio." },
    { q: "Where is saturation typically placed relative to the limiter?", options: ["After the limiter", "Before the limiter, so the limiter controls the added harmonic energy", "It's never used", "After dither"], answer: 1, explain: "Saturation goes before the limiter so the extra harmonics and loudness it generates are caught and controlled by the limiter." },
  ],
};

CONTENT["loudness"] = {
  body: `
<p>Loudness is the most misunderstood part of mastering. Modern streaming changed the rules completely — and understanding it frees you from the "loudness war."</p>

<h2>LUFS — measuring perceived loudness</h2>
<p><strong>LUFS</strong> (Loudness Units Full Scale) is a standardized measurement weighted to mimic human hearing. It comes in three time windows:</p>
<dl class="terms">
  <div class="term"><dt>Integrated (LUFS-I)</dt><dd>Average loudness over the <em>entire</em> track. This is the number streaming platforms read to normalize playback — the single most important loudness number.</dd></div>
  <div class="term"><dt>Short-term</dt><dd>A 3-second window — good for watching verse-vs-chorus balance.</dd></div>
  <div class="term"><dt>Momentary</dt><dd>A 400 ms window — instantaneous loudness.</dd></div>
</dl>

<h2>True Peak (dBTP)</h2>
<p><strong>True peak</strong> is the real peak level <em>between</em> digital samples ("inter-sample peaks"). A signal can read 0 dBFS on a normal meter yet actually exceed 0 when reconstructed — causing distortion, especially after lossy MP3/AAC encoding. A <strong>true-peak meter</strong> catches this, which is why mastering targets a ceiling <em>below</em> 0, commonly <code>−1 dBTP</code>.</p>

<h2>Dynamic range &amp; LRA</h2>
<p><strong>LRA</strong> (Loudness Range) is the spread between a track's quiet and loud parts. High LRA = very dynamic (classical, jazz); low LRA = consistent/dense (pop, EDM). Over-limiting destroys dynamic range, making tracks fatiguing and flat.</p>

<h2>The loudness war — and why it's over</h2>
<p>For two decades masters got progressively louder, crushing dynamics so songs would sound louder than the competition. The cost: distortion, fatigue, lifeless transients.</p>
<div class="callout key"><span class="ic">🔑</span><div class="ct"><strong>Loudness normalization ended the war</strong>Streaming turns every track to the same playback level, so a hyper-loud master no longer <em>plays</em> louder — it just sounds more squashed at the same volume. <strong>Dynamics are now a competitive advantage</strong>, not a liability.</div></div>

<div class="widget-mount" data-widget="loudness"></div>
`,
  quiz: [
    { q: "Which LUFS measurement do streaming platforms use to normalize a track?", options: ["Momentary", "Short-term", "Integrated (whole-track average)", "True peak"], answer: 2, explain: "Integrated LUFS — the average over the entire track — is what platforms read to decide how much to turn your song up or down." },
    { q: "Why master to a ceiling of −1 dBTP instead of 0 dBFS?", options: ["To make it quieter overall", "To leave room for inter-sample peaks that lossy encoding can push above 0", "It's a legal requirement", "To remove the bass"], answer: 1, explain: "Lossy codecs add inter-sample peaks; a −1 dBTP ceiling prevents the decoded file from clipping." },
    { q: "Under loudness normalization, what happens if you crush your master super loud?", options: ["It plays louder than everyone else", "It gets turned down to the same level and just sounds more squashed", "It's banned from streaming", "It gains dynamic range"], answer: 1, explain: "Normalization turns every track to the same loudness, so extra loudness buys nothing — you only keep the squashed sound." },
  ],
};

CONTENT["streaming-targets"] = {
  body: `
<p>Streaming platforms <strong>normalize</strong> playback to a target loudness. You usually submit <em>one</em> master and each platform turns it up or down to its target. So you don't make a separate master per platform — you master once, sensibly.</p>

<div class="callout warn"><span class="ic">⚠️</span><div class="ct"><strong>These are published specs that change</strong>The numbers below were verified in 2026, but always re-check each platform's own help page before a release.</div></div>

<h2>Current normalization targets</h2>
<table class="spec-table">
  <thead><tr><th>Platform</th><th>Target (Integrated)</th><th>True-peak ceiling</th><th>Boosts quiet tracks up?</th></tr></thead>
  <tbody>
    <tr><td><strong>Spotify</strong></td><td>−14 LUFS</td><td>−1 dBTP</td><td>Yes</td></tr>
    <tr><td><strong>Apple Music</strong></td><td>−16 LUFS</td><td>−1 dBTP</td><td>Effectively (gain only)</td></tr>
    <tr><td><strong>YouTube</strong></td><td>−14 LUFS</td><td>−1 dBTP</td><td>No (turn-down only)</td></tr>
    <tr><td><strong>Tidal</strong></td><td>−14 LUFS</td><td>−1 dBTP</td><td>No</td></tr>
    <tr><td><strong>Amazon Music</strong></td><td>−14 LUFS</td><td><strong>−2 dBTP</strong> (strictest)</td><td>No</td></tr>
    <tr><td><strong>SoundCloud</strong></td><td>−14 LUFS</td><td>−1 dBTP</td><td>No</td></tr>
    <tr><td><strong>Deezer</strong></td><td>~−15 LUFS</td><td>−1 dBTP</td><td>varies</td></tr>
  </tbody>
</table>

<h2>The practical takeaway</h2>
<div class="callout key"><span class="ic">🔑</span><div class="ct"><strong>Master once to ~−14 LUFS integrated with a −1 dBTP ceiling.</strong>This is ideal for the big "−14 cluster" (Spotify, YouTube, Tidal, Amazon, SoundCloud) and plays fine on Apple's quieter −16 (Apple just turns it down). The 2 LU differences aren't worth separate masters. If Amazon is a priority, tighten the ceiling to −2 dBTP. For very dynamic genres, mastering quieter (−16 to −18 LUFS) is completely fine.</div></div>

<h2>The "loudness penalty"</h2>
<p>If your master is <em>louder</em> than the target, the platform turns it <strong>down</strong> — you gain nothing from being loud, you only keep the squashed sound. If it's <em>quieter</em>, turn-up platforms boost it (no harm); turn-down-only platforms leave it as is. Free tools like the Loudness Penalty Analyzer show exactly how each platform will adjust your file.</p>
`,
  quiz: [
    { q: "What's the sensible single target most sources recommend mastering to?", options: ["0 LUFS, 0 dBTP", "−14 LUFS integrated, −1 dBTP", "−30 LUFS, −10 dBTP", "+3 LUFS"], answer: 1, explain: "≈−14 LUFS with a −1 dBTP ceiling suits the big streaming cluster and plays fine everywhere else. No need for per-platform masters." },
    { q: "Which platform enforces the strictest true-peak ceiling (−2 dBTP)?", options: ["Spotify", "Apple Music", "Amazon Music", "SoundCloud"], answer: 2, explain: "Amazon Music shares the −14 LUFS target but recommends the tighter −2 dBTP ceiling." },
    { q: "If your master is louder than a platform's target, what happens?", options: ["It plays louder than other songs", "The platform turns it down — your loudness gained nothing", "It's rejected", "Nothing changes"], answer: 1, explain: "Normalization turns louder masters down to the target, so over-loud masters keep only their squashed sound, not extra volume." },
  ],
};

CONTENT["limiting"] = {
  body: `
<p>The <strong>limiter</strong> is the loudness engine of a master — an extreme-ratio compressor with near-instant response that prevents the signal ever crossing a ceiling, while raising the average level beneath it.</p>

<h2>True-peak limiting</h2>
<p>Use the limiter in <strong>true-peak mode</strong> so it accounts for inter-sample peaks, and set the output ceiling to <code>−1 dBTP</code> (or −2 for Amazon/safety).</p>

<h2>Loud without crushing</h2>
<ul>
  <li><strong>Push gently</strong> — aim for a few dB of gain reduction on peaks, not a constantly pinned meter.</li>
  <li><strong>Let normalization do the work</strong> — there's no payoff in slamming past your dynamic target. Choose your sound, not a number.</li>
  <li><strong>Use the right tools upstream</strong> — clippers, saturation and compression <em>before</em> the limiter reduce peak energy musically, so the limiter has less to do and produces fewer artifacts.</li>
  <li><strong>Stage gain</strong> across multiple limiters/clippers rather than one heavy instance.</li>
  <li><strong>Tune attack/release</strong> — faster release = louder but more distortion; slower = cleaner but quieter.</li>
  <li><strong>Listen at matched loudness</strong> — louder always seems better, so A/B level-matched to judge quality, not volume.</li>
</ul>

<div class="callout mistake"><span class="ic">🚫</span><div class="ct"><strong>Red flags you've over-limited</strong>Dulled, lifeless transients; distortion on the loudest sections; a "wall of sound" with no punch; listener fatigue; pumping. If the gain-reduction meter is pinned, back off.</div></div>

<div class="callout tip"><span class="ic">💡</span><div class="ct"><strong>Clippers before limiters</strong>A touch of clipping or saturation shaves the sharpest transient peaks before the limiter sees them. The limiter then works less hard, so you get more loudness with fewer pumping artifacts.</div></div>
`,
  quiz: [
    { q: "What does 'true-peak mode' on a limiter account for?", options: ["The tempo", "Inter-sample peaks that occur between digital samples", "Stereo width", "The key"], answer: 1, explain: "True-peak detection catches peaks that occur between samples, which a normal sample-peak meter misses — preventing post-encoding clipping." },
    { q: "Why use clippers or saturation before the limiter?", options: ["To add reverb", "To shave peak energy musically so the limiter works less hard with fewer artifacts", "To lower the sample rate", "To widen the mix"], answer: 1, explain: "Reducing peaks upstream means the limiter has less to do, yielding more loudness with fewer pumping/distortion artifacts." },
    { q: "Which is a sign you've over-limited a master?", options: ["More punch and dynamics", "Lifeless transients, distortion and listener fatigue", "Wider stereo", "Lower loudness"], answer: 1, explain: "Crushed transients, audible distortion, a flat 'wall of sound' and fatigue all signal too much limiting. Back off the gain reduction." },
  ],
};

CONTENT["metering-reference"] = {
  body: `
<p>You can't master what you can't measure — or compare. Meters keep you honest about loudness and peaks; references keep you honest about tone and translation.</p>

<h2>Meters to use</h2>
<dl class="terms">
  <div class="term"><dt>LUFS / loudness meter</dt><dd>Read <em>Integrated</em> for your target and <em>Short-term</em> for section balance. (Youlean Loudness Meter, iZotope Insight.)</dd></div>
  <div class="term"><dt>True-peak meter</dt><dd>Confirm you're under your dBTP ceiling.</dd></div>
  <div class="term"><dt>Spectrum analyzer</dt><dd>Compare your tonal balance to references; spot resonances and excess sub.</dd></div>
  <div class="term"><dt>Correlation / phase meter</dt><dd>Check stereo width and mono-compatibility.</dd></div>
</dl>

<h2>Reference tracks — essential discipline</h2>
<ul>
  <li>Pick <strong>2–4 commercially released, professionally mastered</strong> tracks in the same genre that you admire.</li>
  <li><strong>Loudness-match</strong> them to your master before comparing — otherwise the louder one wins by illusion.</li>
  <li>Compare <strong>tonal balance, low-end weight, stereo width, brightness and dynamics</strong> — not just loudness.</li>
  <li>A dedicated reference plugin (Reference 2, Metric AB) makes instant, level-matched A/B easy.</li>
</ul>
<div class="callout warn"><span class="ic">⚠️</span><div class="ct"><strong>Your ears lie when tired</strong>Take breaks, check on multiple systems (phone, car, earbuds), and sleep on it. References ground your master in what actually competes in the marketplace — meters and references together stop ear-fatigue from skewing your decisions.</div></div>
`,
  quiz: [
    { q: "Which meter reading tells you whether you've hit your streaming loudness target?", options: ["Momentary LUFS", "Integrated LUFS", "Peak meter", "Correlation meter"], answer: 1, explain: "Integrated LUFS is the whole-track average that platforms normalize to, so it's the number you check against your target." },
    { q: "Before comparing your master to a reference track, you must…", options: ["Make the reference louder", "Loudness-match them", "Convert both to MP3", "Mute the bass"], answer: 1, explain: "Level-matching removes the 'louder sounds better' bias so you compare tone, width and dynamics honestly." },
    { q: "What should you compare against a reference besides loudness?", options: ["Only the title", "Tonal balance, low-end, stereo width, brightness, dynamics", "The artwork", "The file name"], answer: 1, explain: "References are for matching the overall character — spectrum, low-end weight, width, brightness and dynamics — not just level." },
  ],
};

CONTENT["stereo-ms-master"] = {
  body: `
<p>Stereo processing in mastering can add width and polish — but it's also where mono-compatibility goes to die if you're careless. Enhance, don't inflate.</p>

<h2>Mid/Side in mastering</h2>
<p><strong>Mid/Side (M/S)</strong> decodes the stereo signal into <strong>Mid</strong> (the mono/center content — lead vocal, kick, snare, bass) and <strong>Side</strong> (the difference/stereo content — reverb, panned elements, width), so you can process center and sides independently.</p>

<h2>Common moves</h2>
<ul>
  <li><strong>Mono the lows</strong> — keep everything below roughly 80–120 Hz in mono (or narrow the Sides there). Stereo bass is weak, phasey, and problematic on club systems and vinyl. This tightens and powers up the low end.</li>
  <li><strong>Widen the highs</strong> — gently boost the Side signal in the upper mids/highs for air and spaciousness. Subtly.</li>
  <li><strong>Balance the image</strong> — fix a mix that leans left/right; control overly wide reverbs.</li>
</ul>

<h2>Mono-compatibility cautions</h2>
<div class="callout warn"><span class="ic">⚠️</span><div class="ct"><strong>Always check the mono sum</strong>Aggressive widening creates phase cancellation — content that thins or vanishes when summed to mono. Club PAs, many Bluetooth speakers, phone speakers and vinyl bass are all mono or near-mono. Watch your correlation meter (stay positive); if width disappears or the track gets hollow in mono, back off.</div></div>

<div class="callout key"><span class="ic">🔑</span><div class="ct"><strong>The rule</strong>Use M/S to <em>narrow</em> the lows and gently widen the highs — never the other way around. Width should be a subtle enhancement, not the main event.</div></div>
`,
  quiz: [
    { q: "In mastering, what should you typically do with frequencies below ~80–120 Hz?", options: ["Widen them as much as possible", "Keep them mono (or narrow the sides)", "Remove them entirely", "Pan them left"], answer: 1, explain: "Mono lows are tight and powerful and avoid phase problems on club systems and vinyl. Stereo bass is weak and phasey." },
    { q: "What's the main danger of aggressive stereo widening?", options: ["Higher sample rate", "Phase cancellation — content vanishes when summed to mono", "It removes reverb", "It raises the LUFS"], answer: 1, explain: "Widening pushes content out of phase, so it cancels in mono — and many playback systems are mono or near-mono." },
    { q: "What does the 'Side' signal in M/S contain?", options: ["The centered vocal and kick", "The stereo/difference content — width, reverb, panned elements", "Only the bass", "The tempo"], answer: 1, explain: "Side is what differs between L and R (the width); Mid is the mono/center content like lead vocal, kick and bass." },
  ],
};

CONTENT["dither-export"] = {
  body: `
<p>The final steps: dither (when needed) and exporting the right files for each destination.</p>

<h2>Dither — what &amp; when</h2>
<p>When you reduce bit depth (e.g. your 24-bit master down to <strong>16-bit</strong> for CD), you create <strong>quantization error</strong> — low-level distortion on quiet passages and fade tails. <strong>Dither</strong> adds a tiny, shaped layer of noise that converts that distortion into benign, inaudible hiss, preserving low-level detail.</p>
<div class="callout key"><span class="ic">🔑</span><div class="ct"><strong>The dither rules</strong>Apply dither <em>only once</em>, as the <strong>absolute last step</strong>, and <strong>only when reducing bit depth</strong>. No bit-depth reduction → no dither. Exporting a 24-bit master from a 24-bit session? Don't dither. Never dither twice.</div></div>

<h2>Final delivery settings</h2>
<table class="spec-table">
  <thead><tr><th>Destination</th><th>Bit depth</th><th>Sample rate</th><th>Format</th></tr></thead>
  <tbody>
    <tr><td>Streaming / distributors</td><td>24-bit (16 also OK)</td><td>44.1 kHz (48 fine)</td><td>WAV / AIFF</td></tr>
    <tr><td>CD (Red Book)</td><td>16-bit (dither!)</td><td>44.1 kHz</td><td>WAV</td></tr>
    <tr><td>Hi-res tiers</td><td>24-bit</td><td>96 kHz</td><td>WAV / AIFF</td></tr>
  </tbody>
</table>
<ul>
  <li>Deliver at the project's native sample rate when possible and let the distributor handle conversions.</li>
  <li>Keep the final file under your true-peak ceiling (−1 dBTP typical).</li>
  <li>Leave a clean tail, correct fades, and confirm there are no clicks at the start or end.</li>
</ul>
`,
  quiz: [
    { q: "When should you apply dither?", options: ["On every export", "Only when reducing bit depth (e.g. 24→16-bit), as the very last step", "Before the limiter", "Never"], answer: 1, explain: "Dither is only needed when truncating bit depth, and it must be the final process applied — and only once." },
    { q: "You're exporting a 24-bit master from a 24-bit session. Do you dither?", options: ["Yes, always", "No — there's no bit-depth reduction, so no dither", "Only if it's loud", "Twice for safety"], answer: 1, explain: "No bit-depth reduction means no quantization error to mask, so dithering is unnecessary (and dithering twice is harmful)." },
    { q: "What sample rate is the safe universal deliverable for streaming?", options: ["8 kHz", "44.1 kHz", "192 kHz", "22 kHz"], answer: 1, explain: "44.1 kHz is the safe universal rate for streaming/CD (48 kHz is also fine). Deliver native and let distributors convert." },
  ],
};

CONTENT["mastering-options"] = {
  body: `
<p>You don't have to master everything yourself, and you shouldn't always send a single streaming master to every format. Here's how to choose your approach — and adapt for each destination.</p>

<h2>DIY vs engineer vs AI</h2>
<table class="spec-table">
  <thead><tr><th>Approach</th><th>Pros</th><th>Cons</th></tr></thead>
  <tbody>
    <tr><td><strong>DIY</strong></td><td>Free, full control, fast iteration, you learn</td><td>Hard to be objective on your own mix; needs a treated room + trained ears</td></tr>
    <tr><td><strong>Pro engineer</strong></td><td>Expert ears, treated room, objective second opinion, album consistency</td><td>Most expensive (~$50–150+/track), turnaround time</td></tr>
    <tr><td><strong>AI (LANDR, eMastered, Ozone Assistant)</strong></td><td>Cheap, instant, consistent baseline, great learning aid</td><td>No musical context or taste; can over-process; one-size-fits-all</td></tr>
  </tbody>
</table>
<div class="callout tip"><span class="ic">💡</span><div class="ct"><strong>Honest guidance</strong>AI mastering is genuinely useful for demos, references and tight budgets. For a flagship release, a skilled human (or a well-trained you in a good room) still wins on taste, context and translation. iZotope Ozone is a hybrid — its AI assistant suggests a chain you then refine manually.</div></div>

<h2>Mastering for different formats</h2>
<dl class="terms">
  <div class="term"><dt>Streaming (default)</dt><dd>~−14 LUFS, −1 dBTP, true-peak limiting. Dynamics are safe to keep.</dd></div>
  <div class="term"><dt>CD (Red Book)</dt><dd>16-bit / 44.1 kHz, dithered. No playback normalization, but you still don't need to crush it.</dd></div>
  <div class="term"><dt>Vinyl</dt><dd>A separate, more conservative master: <strong>mono the lows</strong> (below ~80–100 Hz), tame sibilance/harsh highs, leave headroom and go easy on limiting. Don't send a brickwalled streaming master to a cutting house — ask for their spec.</dd></div>
  <div class="term"><dt>Club / DJ</dt><dd>Strong but tight, mostly-mono low end for big PA subs; keep dynamics and punch; mono-compatibility is essential. Often 24-bit WAV.</dd></div>
</dl>

<h2>Common mastering mistakes to avoid</h2>
<div class="callout mistake"><span class="ic">🚫</span><div class="ct"><strong>The usual suspects</strong>Trying to "fix the mix" in mastering · over-limiting / chasing loudness · no true-peak headroom (use −1 dBTP) · judging at unmatched loudness · over-widening the stereo image · dithering wrong (or twice) · using one master for every format · over-EQing (mastering EQ is broad and gentle, ~0.5–2 dB).</div></div>
`,
  quiz: [
    { q: "Vinyl masters specifically require you to…", options: ["Maximize loudness to 0 dB", "Mono the low end and tame harsh highs, with more headroom", "Use 8-bit audio", "Add heavy stereo widening to the bass"], answer: 1, explain: "Stereo bass makes the cutting stylus skip, and harsh highs cause distortion. Vinyl needs mono lows, controlled highs and preserved dynamics." },
    { q: "When is AI mastering a reasonable choice?", options: ["Always, for every flagship release", "For demos, references, social clips and tight budgets", "Only for vinyl", "Never"], answer: 1, explain: "AI mastering is genuinely useful for demos, drafts, references and budget releases. A skilled human still wins for important releases." },
    { q: "Which is a common mastering mistake?", options: ["Leaving −1 dBTP headroom", "Using gentle EQ", "Judging changes at unmatched loudness", "Mono-ing the low end"], answer: 2, explain: "Comparing at unmatched loudness fools you into preferring the louder version. Always level-match your A/Bs." },
  ],
};
