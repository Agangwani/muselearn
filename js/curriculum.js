/* MuseLearn — Curriculum structure
   Each lesson references body/quiz content from window.CONTENT (content-*.js) */
window.CURRICULUM = [
  {
    id: "foundations",
    name: "Foundations",
    tagline: "Start here — the prerequisites no one tells beginners.",
    blurb: "Zero experience? Perfect. Build the mental model — sound, gear, theory and signal flow — that makes everything else click.",
    color: "#6366f1",
    icon: "🎓",
    lessons: [
      { id: "what-is-production", title: "What Is Music Production?", level: "foundation", icon: "🧭", minutes: 7, summary: "The three stages — producing, mixing, mastering — and how a song actually gets made." },
      { id: "how-sound-works", title: "How Sound Works", level: "foundation", icon: "🌊", minutes: 9, summary: "Frequency, amplitude, harmonics and timbre — the physics behind every decision you'll make.", widgets: ["freqExplorer", "harmonics"] },
      { id: "decibels-gain", title: "Decibels & Gain Staging", level: "foundation", icon: "📊", minutes: 9, summary: "Why dB isn't normal math, the difference between dB SPL and dBFS, and how to keep clean levels." },
      { id: "digital-audio", title: "Digital Audio Explained", level: "foundation", icon: "💾", minutes: 8, summary: "Sample rate, bit depth, DAWs and audio interfaces — how your computer captures sound." },
      { id: "studio-monitoring", title: "Monitoring & Room Acoustics", level: "foundation", icon: "🔊", minutes: 8, summary: "Monitors vs headphones, why your room lies to you, and the cheap fixes that matter most." },
      { id: "music-theory", title: "Music Theory Essentials", level: "foundation", icon: "🎼", minutes: 11, summary: "Notes, scales, chords, rhythm, tempo and structure — just enough theory to write music.", widgets: ["chords"] },
      { id: "signal-flow", title: "Signal Flow & Routing", level: "foundation", icon: "🔀", minutes: 9, summary: "Inserts vs sends, buses, and the channel-strip order that keeps a mix clean." },
    ],
  },
  {
    id: "production",
    name: "Production",
    tagline: "Turn ideas into finished arrangements.",
    blurb: "Choose your tools and learn to build beats, chords, melodies and full arrangements from scratch.",
    color: "#8b5cf6",
    icon: "🎹",
    lessons: [
      { id: "choosing-daw", title: "Choosing Your DAW", level: "beginner", icon: "🖥️", minutes: 7, summary: "Ableton, FL, Logic, Pro Tools, Reaper, Studio One — which fits you, and why it barely matters." },
      { id: "midi-instruments", title: "MIDI, Instruments & Samplers", level: "beginner", icon: "🎛️", minutes: 9, summary: "The recipe vs the cake — MIDI, virtual instruments, plugin formats and samplers demystified." },
      { id: "recording", title: "Recording Audio", level: "beginner", icon: "🎤", minutes: 9, summary: "Mic types, placement, setting levels and conquering latency with the buffer-size golden rule." },
      { id: "drum-programming", title: "Drum Programming & Beats", level: "beginner", icon: "🥁", minutes: 10, summary: "Build patterns on a real sequencer, then bring them to life with velocity and swing.", widgets: ["sequencer"] },
      { id: "chords-melody", title: "Chords, Basslines & Melodies", level: "intermediate", icon: "🎵", minutes: 11, summary: "Diatonic chords, go-to progressions, and the principles of memorable melody writing.", widgets: ["chords"] },
      { id: "arrangement", title: "Arrangement & Song Structure", level: "intermediate", icon: "🏗️", minutes: 9, summary: "Stretch a loop into a song with 8-bar phrasing, energy management and pro transitions." },
      { id: "sampling", title: "Sampling", level: "intermediate", icon: "✂️", minutes: 9, summary: "Chopping, stretching and pitching — plus the copyright essentials you must know before releasing." },
    ],
  },
  {
    id: "mixing",
    name: "Mixing",
    tagline: "Make every element sit, breathe and shine.",
    blurb: "Balance, EQ, compression, effects and automation — the craft of turning many tracks into one cohesive mix.",
    color: "#d946ef",
    icon: "🎚️",
    lessons: [
      { id: "mixing-mindset", title: "The Mixing Mindset & Balance", level: "beginner", icon: "🧠", minutes: 9, summary: "The goals of a mix, trusting your room, reference tracks, and why balance is 80% of the job." },
      { id: "panning-stereo", title: "Panning & Stereo Imaging", level: "beginner", icon: "↔️", minutes: 8, summary: "Build a left-to-right stage — and keep it mono-compatible.", widgets: ["panning"] },
      { id: "eq", title: "EQ: Shaping Frequency", level: "intermediate", icon: "🎚️", minutes: 12, summary: "The full frequency map, subtractive vs additive, filters, Q, and carving space between instruments.", widgets: ["eq"] },
      { id: "compression", title: "Compression & Dynamics", level: "intermediate", icon: "🗜️", minutes: 12, summary: "Threshold, ratio, attack, release — with a live compressor you can hear and see in action.", widgets: ["compressor"] },
      { id: "reverb-delay", title: "Reverb & Delay", level: "intermediate", icon: "🌌", minutes: 10, summary: "Add depth and space with the right reverb types, pre-delay, and tempo-synced delays — on sends." },
      { id: "saturation", title: "Saturation & Color", level: "intermediate", icon: "🔥", minutes: 8, summary: "Warmth, density and perceived loudness through tape, tube and transistor harmonics." },
      { id: "automation", title: "Automation", level: "intermediate", icon: "📈", minutes: 8, summary: "Vocal rides, section dynamics and effect throws that turn a static mix into a living one." },
      { id: "bus-parallel-sidechain", title: "Buses, Parallel & Sidechain", level: "advanced", icon: "🔗", minutes: 10, summary: "Glue groups, get punch from parallel compression, and create the classic sidechain pump." },
      { id: "advanced-mixing", title: "Advanced: M/S, Dynamic EQ & More", level: "advanced", icon: "🛠️", minutes: 10, summary: "Mid/Side, dynamic EQ, multiband, de-essing and transient shaping — precision tools for real problems." },
      { id: "mixing-workflow", title: "Mixing Workflow & Finishing", level: "intermediate", icon: "✅", minutes: 9, summary: "A reliable order of operations — and how to know when a mix is actually done." },
    ],
  },
  {
    id: "mastering",
    name: "Mastering",
    tagline: "The final polish that makes it release-ready.",
    blurb: "Loudness, the mastering chain, streaming targets and delivery — finish your tracks to a professional standard.",
    color: "#22d3ee",
    icon: "💎",
    lessons: [
      { id: "what-is-mastering", title: "What Mastering Is", level: "intermediate", icon: "💎", minutes: 7, summary: "What mastering can and can't do, and how it differs from mixing." },
      { id: "prep-master", title: "Preparing Your Mix", level: "intermediate", icon: "📦", minutes: 8, summary: "Headroom, removing the mix-bus limiter, correct exports, and stems vs stereo." },
      { id: "mastering-chain", title: "The Mastering Chain", level: "advanced", icon: "⛓️", minutes: 9, summary: "The order of EQ, compression, saturation, stereo and limiting — and why order matters." },
      { id: "loudness", title: "Loudness: LUFS & True Peak", level: "intermediate", icon: "📏", minutes: 10, summary: "LUFS, true peak, dynamic range, and why the loudness war is finally over.", widgets: ["loudness"] },
      { id: "streaming-targets", title: "Streaming Loudness Targets", level: "intermediate", icon: "🎯", minutes: 8, summary: "Current Spotify, Apple, YouTube, Tidal and Amazon targets — and the one master that fits them all." },
      { id: "limiting", title: "Limiting & Loudness", level: "advanced", icon: "🧱", minutes: 9, summary: "True-peak limiting and getting loud without destroying your dynamics." },
      { id: "metering-reference", title: "Metering & References", level: "advanced", icon: "📟", minutes: 7, summary: "The meters that keep you honest and how to use reference tracks objectively." },
      { id: "stereo-ms-master", title: "Stereo & Mid/Side", level: "advanced", icon: "🎧", minutes: 8, summary: "Widen the highs, mono the lows, and never break mono-compatibility." },
      { id: "dither-export", title: "Dither & Export", level: "advanced", icon: "📤", minutes: 7, summary: "When (and when not) to dither, plus the right delivery settings for every destination." },
      { id: "mastering-options", title: "DIY vs Pro vs AI · Formats", level: "intermediate", icon: "🚀", minutes: 9, summary: "Choosing your mastering approach and adapting masters for streaming, CD, vinyl and club." },
    ],
  },
];

/* Flatten into an ordered lesson list with stage info attached */
window.LESSON_INDEX = (function () {
  const flat = [];
  window.CURRICULUM.forEach((stage) => {
    stage.lessons.forEach((l) => {
      flat.push(Object.assign({}, l, { stageId: stage.id, stageName: stage.name, stageColor: stage.color, stageIcon: stage.icon }));
    });
  });
  return flat;
})();

window.LEVEL_LABELS = {
  foundation: "Foundation",
  beginner: "Beginner",
  intermediate: "Intermediate",
  advanced: "Advanced",
};
