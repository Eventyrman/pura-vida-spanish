# Pura Vida Spanish: notes for Claude Code

## What this is
An installable web app (PWA) that helps two beginners learn conversational Spanish before a trip to Costa Rica in April 2027. They use it on **Android phones in Chrome**, installed to the home screen. Both are at roughly Duolingo level 6. Being **understood when speaking** matters as much as learning phrases.

The app **replaces Duolingo** for them, so it must train all three skills: **speaking**, **listening** and **typing**.

Main features:
- **Practise together:** scripted role-plays. One person is the traveller and the other the local, with random "curveball" lines.
- **Pronunciation coach:** speak a phrase and get word-by-word feedback (green, amber or red) plus a score.
- **Phrase cards:** spaced repetition, with a separate deck for each learner.
- **Phrasebook:** searchable, with Costa Rican usage notes.
- **Plan:** a study plan in phases up to the trip.
- **Planned (PLAN.md Phase 3):** typed answers, dictation, a listening drill, numbers, and a daily mixed lesson.

## The person you're working with
- They're a data and analytics manager who knows Alteryx, Tableau, SQL and some Python. They're **new to web development and JavaScript.**
- They want to **learn while building**, not just receive code. Before a change, say what you'll do in plain English. After it, explain briefly what changed and why.
- Work in small steps. Suggest a git commit after each step that works.
- They're on **Windows** and use VS Code with the Live Server extension.

## Tech stack: keep it simple
- Plain HTML, CSS and JavaScript. **No framework, no build step, no npm dependencies** unless we decide together to add one. If a feature seems to need a library, say why and ask first.
- Hosted as static files on **GitHub Pages**.
- Data is stored in `localStorage` on each phone. There's no server.
- Speech uses browser APIs: `webkitSpeechRecognition` for the mic check (lang `es-CR`, falling back to `es-MX` then `es-ES`) and `speechSynthesis` for audio.

## Files
| File | Role |
|---|---|
| `index.html` | Markup and all CSS. Each section has its own small `<style>` block above its HTML. |
| `data.js` | Content only: `CATS` (topics), `P` (phrases), `D` (role-play scenes), `TIPS` (sound tips). |
| `app.js` | All logic, wrapped in one `{ }` block. Includes state `S`, `save()`, `say()`, `startMic()`, `score()`, and one render function per tab (`together`, `sound`, `cards`, `book`, `plan`). |
| `sw.js` | Service worker for offline use, network-first with a cache fallback. |
| `manifest.webmanifest`, `icons/` | Install metadata |

## Rules
1. **Bump `VERSION` in `sw.js` on every change you ship**, or phones keep the old version. Update `WHATS_NEW` at the top of `app.js` to match, so the Plan tab shows which version the phone is running.
2. Keep content in `data.js` and logic in `app.js`.
3. Escape any text before it goes into HTML strings with `esc()`. Existing code builds HTML with template strings.
4. Design for a **412px-wide phone first**. The bottom tab bar appears below 600px. Tap targets are at least 44px. Check that nothing scrolls sideways.
5. The app must still open and work **offline**. Only the mic check needs internet.
6. If the user's saved data might change shape, keep old `localStorage` data working by migrating it, not wiping it.
7. Keep the look: rainforest green (`--band`, `--leaf`), toucan yellow (`--sun`), sand background, the Lexend font, and light and dark themes through `light-dark()`.
8. Spanish content should be Latin American, specifically Costa Rican where it differs: *usted*, *me regala…*, *pura vida*, *mae*, *presa*, *la maría*. Flag anything you're unsure is correct Costa Rican usage instead of guessing.

## How to test
- **Laptop:** right-click `index.html` → *Open with Live Server*, then use Chrome DevTools device mode (Pixel size).
- **Phone:** push to GitHub, wait for Pages to deploy, then fully close and reopen the installed app.
- After any change to `score()`, check a few sample phrases still score sensibly. A perfect match should score 100%, and *casa* vs *casado* should count as close, not a match.
- Typed answers get leeway (full rules in PLAN.md Phase 3). Ignore capitals and punctuation. A missing accent or ñ counts as correct, with a hint (*esta* for *está*). A small typo counts as close (amber). Any ` / ` alternative is accepted. *casa* for *casado* is not correct.

## Plan
See `PLAN.md` for the roadmap. Work through it one phase at a time and tick items off as they're done.
