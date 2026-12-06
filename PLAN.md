# Pura Vida Spanish: build plan

**Goal:** a phone app we both use daily until April, which **replaces Duolingo** and gets us from Duolingo level 6 to holding simple conversations in Costa Rica and being understood. It trains speaking, listening and typing.

**Timing:** the coding should be done by the **end of January**, so that February to April goes on learning Spanish, not building the app. Phases 1 to 4 matter most. Phases 6 and 7 are optional extras.

**How to use this with Claude Code:** do one phase at a time. Start each session by pasting that phase's prompt. Test on your phone, then commit before moving on. Tick the boxes as you go: `- [x]`.

---

## Phase 0: Set up the laptop (one evening)

- [x] Install **Git for Windows**: https://git-scm.com/downloads/win (accept the defaults)
- [x] Install **VS Code**: https://code.visualstudio.com, plus the **Live Server** extension
- [x] Install **Claude Code**. Pick one:
  - the **Claude desktop app** for Windows (open the **Code** tab), or
  - the **Claude Code extension** in VS Code (search *Claude Code* in Extensions), or
  - the terminal: open PowerShell and run `irm https://claude.ai/install.ps1 | iex`, then open a new window and run `claude --version`

  Docs: https://code.claude.com/docs/en/overview
- [x] Create a free **GitHub** account
- [x] Put this folder somewhere like `Documents\pura-vida-app` and open it in VS Code and Claude Code

**First prompt:**
> Read CLAUDE.md and PLAN.md. Then walk me through how this project fits together: what each file does and how a tap on "Say it" turns into a score. Keep it beginner-friendly. Then set up git for this folder and make the first commit.

---

## Phase 1: Get v1 onto both phones (a week)

- [ ] Run it locally with Live Server and click through every tab
- [x] Create the GitHub repository `pura-vida-spanish` and push the code
- [x] Turn on **GitHub Pages** (Settings → Pages → main / root)
- [x] Install the app on both Android phones from Chrome
- [ ] Field test on both phones and note what goes wrong in `ISSUES.md`:
  - [x] The mic asks for permission, then scores a phrase
  - [ ] The speaker button uses a Spanish voice (if not, install one in the phone's text-to-speech settings)
  - [x] The app opens in flight mode
  - [ ] Progress is still there after closing the app
  - [ ] Nothing is cut off or too small to tap

**Prompt:**
> Help me push this project to a new GitHub repository called pura-vida-spanish and turn on GitHub Pages. Explain each git command before you run it. Then give me a checklist for testing it on my Android phone.

---

## Phase 2: Fix what testing found (a week)

- [ ] Work through `ISSUES.md`, one issue per session
- [ ] Add a small **"What's new"** line to the Plan tab so you can tell the update reached the phone
- [ ] Add a **Settings** section: learner names, trip date, slow audio, **mic strictness** (relaxed, normal or strict, by changing the thresholds in `score()`), and **reset progress** with a confirmation step

**Prompt:**
> Here's ISSUES.md from testing on our phones. Pick the most important issue, explain what's causing it, fix it, and tell me how to check the fix on my phone. Remember to bump the version in sw.js.

---

## Phase 3: Typing and listening (two weeks)

The app replaces Duolingo, so it has to train all three skills: **speaking**, **listening** and **typing**. Typing is marked with some leeway (see the rules below), because the aim is to know the Spanish, not to type perfectly on a phone keyboard.

- [ ] **A shared `checkTyped()` function** in `app.js` that marks a typed answer word by word, using the leeway rules below. Show the result like the mic result: green, amber or red words, plus the correct answer underneath.
- [ ] **Type it on phrase cards:** next to "Say it", a "Type it" box. Show the English, type the Spanish. The result suggests a rating (Again / Got it / Easy) that you can override.
- [ ] **Dictation:** the app says a phrase without showing it, and you type what you heard. This trains listening and spelling together.
- [ ] **Listening drill:** the app plays a local's line at normal speed, and you pick the meaning or the right reply from 3 or 4 options. Understanding fast replies is our weakest skill.
- [ ] **Numbers and money:** prices in colones and dollars, times, and how long journeys take. Hear a number and type it, in digits or words.
- [ ] **Daily lesson:** one button that runs a 10 to 15 minute session mixing speaking, listening and typing, drawn from due cards and weak phrases, with a daily streak. This is what replaces opening Duolingo each day.

**Leeway rules for typed answers:**
- Capitals, punctuation and `¿ ¡` don't matter.
- **Missing accents or ñ count as correct**, with a hint: you typed *esta*, the answer is *está*. Accents are awkward on a phone keyboard, but you should still see them.
- **A small typo counts as close (amber):** one letter wrong in a short word, or two in a long one. Show the correct spelling.
- A wrong or missing word is red.
- Any of the alternatives in a phrase (separated by ` / ` in `data.js`) is accepted.
- The score works like the mic score, so the same green, amber and red colours mean the same thing everywhere.

**Prompt:**
> Let's do Phase 3, item 1: a checkTyped() function that marks a typed Spanish answer with the leeway rules in PLAN.md. Explain how it will differ from score(), show me some example answers and the marks they'd get, then build it.

---

## Phase 4: Make the pronunciation coach better (two weeks)

This phase matters most for us as beginners.

- [ ] **Tap a red or amber word to hear just that word**, slowly
- [ ] **Record and compare:** record yourself with `MediaRecorder` and play your attempt back straight after the model phrase. Keep recordings on the phone only, and only the most recent one.
- [ ] **Practise in chunks:** for long phrases, practise in parts (e.g. "¿Me regala…" then "…un casado con pescado?") before the whole thing
- [ ] **Sound drills:** a drill mode for each tip (r and rr, j, ll, ñ, vowels) with 5 or 6 short words each
- [ ] **Progress over time:** keep a dated history of scores and show a simple weekly chart per learner on the Sounds tab
- [ ] **Practise these next:** list each learner's 5 weakest phrases at the top of the Sounds tab

**Prompt:**
> Let's do Phase 4, item 1: tapping a red or amber word in the pronunciation result plays just that word slowly. Explain how you'll change the result display and the say() function, then build it.

---

## Phase 5: Make it ours (ongoing through January)

- [ ] **Our own scenes:** add role-plays for the places we've actually booked (hotels, tours, transfers) and the questions we'll really need
- [ ] **Phrase of the day** on the opening screen
- [ ] **Your own phrases:** add a phrase from the phone itself, without editing `data.js`
- [ ] **Verb practice:** a drill for the verbs a traveller actually uses, so you can say new things instead of only set phrases.
  - **Verbs (about 20):** ser, estar, tener, ir, querer, poder, necesitar, haber (*hay*), gustar, hacer, saber, venir, dar, decir, hablar, comer, tomar, pagar, buscar, llegar
  - **Tenses:** present, simple past (*fui, comimos*) and the near future with *ir a* (*vamos a pagar*). That covers most of what you'll need to say.
  - **People:** *yo*, *usted*, *nosotros* and *ustedes*. No *vosotros*, which isn't used in Latin America. Costa Ricans use *usted* far more than *tú*, so *tú* can be added later if wanted.
  - **Two kinds of question:** a bare form ("nosotros · tener · present" → *tenemos*), and a short sentence with a gap ("¿___ (poder) usted ayudarme?" → *puede*)
  - Answer by **typing** (marked with `checkTyped()`) or by **saying it** (marked with `score()`), and hear the right answer each time
  - Write the full conjugation tables into a `VERBS` list in `data.js`, not code that works the forms out, because the most useful verbs are irregular
  - Show each learner's weakest verbs and tenses, and bring those back more often, as the phrase cards do

**Prompt:**
> We're staying at [places] and doing [tours]. Write three new role-play scenes for these in the same format as data.js, using Costa Rican usage. Flag any Spanish you're not sure about so we can check it.

**Prompt for verb practice:**
> Let's build verb practice from Phase 5. First, plan the VERBS format in data.js and how the drill will pick questions, and show me two sample verbs with their full tables. Once I've checked them, write the rest and then build the drill.

---

## Phase 6 (optional): Learn better engineering habits

Good practice for a move into engineering, but not needed for the trip.

- [ ] **Tests for `score()`:** move it and `checkTyped()` into their own file and write tests with `node --test` (needs Node.js installed)
- [ ] **Split `app.js` into modules** (ES modules, no build step)
- [ ] **Automatic tests:** a GitHub Action that runs the tests on every push
- [ ] Write a short `ARCHITECTURE.md` in your own words: explaining the design is the best test of whether you understand it

---

## Phase 7 (optional): Bigger features

- [ ] **Shared progress:** sync scores between our two phones with Firebase (free tier), so we can see each other's progress. This needs accounts and a privacy check.
- [ ] **Play Store:** wrap the app with **Bubblewrap**, as a Trusted Web Activity, if we ever want it on Google Play
- [ ] **AI conversation partner:** free-form chat with a pretend Tico. This would need an API key and a small server, so it's a much bigger step.

---

## Working well with Claude Code

- **Plan first.** For anything bigger than a small fix, ask it to plan before it writes code, and read the plan.
- **One change at a time.** Test it, commit it, then start the next one.
- **Ask why.** "Explain that line" and "what would happen if…" are how you learn.
- **Keep CLAUDE.md current.** When you decide something ("we're using Firebase now"), add it there so every future session knows.
- **When something breaks**, paste the exact error from Chrome DevTools (F12 → Console), or say exactly what you tapped and what happened.
