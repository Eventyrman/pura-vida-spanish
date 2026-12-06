# Pura Vida Spanish

An Android app for practising conversational Spanish for Costa Rica as a pair: role-plays, a pronunciation coach that checks each word, phrase cards and a phrasebook.

It's an **installable web app** (a PWA). You publish it once to a free web address, then each of you opens it in Chrome on your phone and installs it to your home screen. It opens full-screen like a normal app, works offline (except the mic check), and saves progress on each phone.

## What's in the folder

| File | What it does |
|---|---|
| `index.html` | The screens and the styling |
| `data.js` | All the phrases, scenes and pronunciation tips. **Edit this to add your own.** |
| `app.js` | How everything works: cards, scoring, mic, audio |
| `sw.js` | Lets the app open offline. Contains a version number you bump after changes. |
| `manifest.webmanifest` | Tells Android the app's name, icon and colours |
| `icons/` | The home-screen icons |

---

## Step 1: Set up your laptop (once, about 10 minutes)

1. Install **Visual Studio Code**, a free code editor, from https://code.visualstudio.com.
2. Open VS Code, click the **Extensions** icon on the left (four squares), search for **Live Server** (by Ritwick Dey) and install it.
3. Unzip `pura-vida-app.zip` somewhere easy, such as `Documents\pura-vida-app`.
4. In VS Code: **File → Open Folder…** and choose that folder.

## Step 2: Run it on your laptop

1. In VS Code, right-click `index.html` and choose **Open with Live Server**.
2. Chrome opens the app at an address like `http://127.0.0.1:5500`.
3. Try the mic on the Pronunciation tab. Chrome will ask for microphone permission the first time.

Leave Live Server running while you edit. The page reloads each time you save a file.

> Use **Chrome or Edge** for the mic check. Firefox doesn't support speech recognition.

## Step 3: Put it online for free with GitHub Pages

Your phones need a proper `https://` address, both to install the app and for the microphone to work.

1. Create a free account at https://github.com.
2. Click **+** (top right) → **New repository**. Name it `pura-vida-spanish`, leave it **Public**, and click **Create repository**.
3. On the next page click **uploading an existing file**. Drag in **everything inside** your `pura-vida-app` folder (not the folder itself), including the `icons` folder. Click **Commit changes**.
4. Go to the repository's **Settings → Pages**. Under *Build and deployment*, set **Source** to *Deploy from a branch*, choose **main** and **/ (root)**, then **Save**.
5. Wait a minute or two and refresh. GitHub shows your address, something like
   `https://YOUR-USERNAME.github.io/pura-vida-spanish/`

Public means anyone with the link can open the app. It holds no personal data, because each person's progress stays on their own phone.

## Step 4: Install it on both phones

On each Android phone:

1. Open the GitHub Pages address in **Chrome**.
2. Tap the **⋮** menu → **Add to home screen** (or **Install app**) → **Install**.
3. Open it from the home screen and allow the microphone the first time you tap **Say it**.

**No Spanish voice?** If the speaker button reads phrases in an English accent, add a Spanish voice. Open the phone's **Settings**, search for **Text-to-speech**, open the preferred engine (usually Speech Services by Google), and install a Spanish (Mexico, US or Spain) voice.

**The mic check needs internet.** Chrome on Android sends your speech to Google's recogniser. Everything else works offline, so on the plane use partner check instead.

## Step 5: Making changes

1. Edit the files in VS Code. Live Server shows your changes straight away.
2. Open `sw.js` and bump the version, e.g. `"pura-vida-v1"` → `"pura-vida-v2"`.
3. In your GitHub repository click **Add file → Upload files**, drag in the files you changed, and **Commit changes**.
4. On the phones, close the app fully and open it again (sometimes twice) to pick up the new version.

### Adding a phrase

In `data.js`, copy a line in the `P` list and change it. The id must be unique:

```js
["f13","food","¿Tiene opciones vegetarianas?","Do you have vegetarian options?",""],
```

Topics: `basics`, `food`, `move`, `stay`, `nature`, `money`, `help`, `tico`.

### Adding a scene

In `data.js`, copy one of the blocks in the `D` list. Each line is `["A" or "L", Spanish, English]`. A is the traveller and L is the local. The `c:` list holds that scene's curveballs.

---

## How the pronunciation check works

When you tap **Say it**, Chrome's speech recognition (set to Costa Rican Spanish) writes down what it heard. The app then lines up each word with the target phrase, allowing for small differences:

- **green**: matched
- **amber**: close (one or two letters off, e.g. *un* vs *una*)
- **red**: missed

The score is the share of words that came across. It checks whether you were **understood**, not how native your accent sounds, and for a two-week trip that's the right goal. The scoring code is `score()` in `app.js`, if you want to tune how strict it is.

## Ideas for what to build next

- **Shared progress:** add a free Firebase database so you can see each other's scores.
- **Record and compare:** record yourself and play your audio back next to the model phrase.
- **Your own scenes:** add the places you're actually staying, and the tours you've booked.
- **A Play Store app:** wrap this same app in a "Trusted Web Activity" with Bubblewrap if you ever want it on Google Play.
