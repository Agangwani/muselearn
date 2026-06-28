# 🎧 MuseLearn

**Live demo:** https://agangwani.github.io/muselearn/ *(published by `.github/workflows/pages.yml` once the PR is merged and Pages is enabled — Settings → Pages → Source: GitHub Actions)*

A free, **interactive** learning platform that takes a complete beginner from *"I've never opened a DAW"* all the way to confidently **producing, mixing, and mastering** their own music.

No build step, no dependencies, no accounts — it's a self-contained static site that runs anywhere.

---

## What's inside

**34 guided lessons** across four stages, taught in the order a real track is made:

| Stage | What you learn |
|-------|----------------|
| 🎓 **Foundations** | Prerequisites for zero-experience learners — how sound works, decibels & gain staging, digital audio, monitoring & room acoustics, music theory, signal flow. |
| 🎹 **Production** | Choosing a DAW, MIDI & virtual instruments, recording, drum programming, chords/basslines/melodies, arrangement, and sampling (incl. the copyright essentials). |
| 🎚️ **Mixing** | Balance, panning & stereo imaging, EQ, compression, reverb & delay, saturation, automation, buses/parallel/sidechain, advanced M/S & dynamic EQ, and a finishing workflow. |
| 💎 **Mastering** | What mastering is, prepping a mix, the mastering chain, LUFS & true peak, current streaming targets, limiting, metering & references, mid/side, dither & export, and DIY vs pro vs AI. |

### 8 hands-on Web Audio demos
Every interactive demo is **synthesized live in the browser** (no audio files):

- **Frequency Explorer** — ear-training tone generator across the audible spectrum
- **Harmonic Series** — build a timbre from a fundamental + harmonics
- **Interactive 4-Band EQ** — sculpt a real response curve over pink noise
- **Compressor Visualizer** — a live compressor with transfer curve & gain-reduction meter
- **Beat Maker** — a programmable 16-step drum sequencer with swing
- **Scales & Chord Progressions** — hear the common progressions in any key
- **Loudness Normalization** — see why crushed masters lose the loudness war
- **Panning & Stereo Field** — move a sound across the stereo image

### Plus
- ✅ **Progress tracking** saved locally in your browser (no account needed)
- 🧠 **Quizzes** with instant feedback on key lessons
- 📖 A searchable **glossary** of 60+ terms
- 📱 Responsive, sleek dark design

---

## Running it

It's a static site — just serve the folder:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

(or any static server / open `index.html` directly).

---

## Project structure

```
index.html                  # app shell
css/styles.css              # design system (dark, studio-inspired)
js/
  audio.js                  # Web Audio interactive widgets
  glossary.js               # glossary data
  curriculum.js             # course structure & lesson metadata
  content-foundations.js    # lesson content (body HTML + quizzes)
  content-production.js
  content-mixing.js
  content-mastering.js
  app.js                    # router, rendering, progress, quizzes
```

The content is data-driven: `curriculum.js` defines the structure and `content-*.js`
files hold each lesson's HTML body and quiz. Lessons embed interactive demos via
`<div class="widget-mount" data-widget="...">`, mounted at runtime from `audio.js`.

---

## A note on accuracy

Lesson content was compiled and cross-checked against widely respected industry sources
(iZotope, Sound on Sound, Mastering The Mix, FabFilter, Mike Senior's *Mixing Secrets*,
Sweetwater, Attack Magazine, and the streaming platforms' own published specs).
**Loudness targets change over time** — always re-verify a platform's current numbers
before a release.

Not affiliated with any DAW or plugin maker.
