<img src="mobile/assets/icon.png" width="96" alt="OpenPanda icon">

# OpenPanda

**Making a personalized language tutor available to everyone.**

OpenPanda is the free, open source, community-driven alternative for AI language
tutoring.

Fuck the subscriptions. Fuck the learning apps. We're building something
cheaper, faster and better.

<img src="store/ios/screenshots/1_home.png" width="24%" alt="Home: the week and where it goes wrong">
<img src="store/ios/screenshots/2_rp2.png" width="24%" alt="Role-play in a restaurant">
<img src="store/ios/screenshots/3_writing.png" width="24%" alt="Writing, corrected and explained">
<img src="store/ios/screenshots/4_practice.png" width="24%" alt="All the ways to practice">

## What it does

Free, without an API key:

- **Flashcards** with spaced repetition: words you struggle with come back sooner
- **Grammar lessons** with exercises
- **Speaking practice**: say a sentence and see which words were understood
- **A level check, a weekly plan and a daily streak**

With the AI tutor, on your own key:

- **Lessons from your own mistakes**, fitted to your goals
- **Conversations** out loud, and **role-play** in real situations
- **Writing** with corrections, **reading** and **listening** at your level
- **Level exams**, marked and explained

Flashcards and grammar also work offline.

## Languages

| You speak | You learn | Status |
|---|---|---|
| Hungarian | English (A1–B1) | Ready |
| English | Danish (A1–B1) | Ready, not yet reviewed by a native speaker |
| English | Spanish (A1–B1) | In progress, not in the app yet |

**Want another language? Add it.** It is content, not code:

1. `mobile/src/languages/`: how the language is written, checked and spoken.
   Its menus and what the AI teaches per level are here too. Skip it if the
   language is already there.
2. `mobile/src/courses/<course>/`: vocabulary, speaking sentences and grammar
   lessons as JSON, explained in the language the learner speaks. Copy the shape
   of `english/`.
3. An entry at the end of `mobile/src/courses/index.ts`.

Never change the id of a course, word or lesson: progress is stored under it.

`npm test` checks the content of every course. Open an issue to say which
language you want, or send a pull request.

## What it costs

The app is free. The AI features run on your own
[OpenRouter](https://openrouter.ai) API key, so you pay OpenRouter for what you
use. That can get expensive with heavy use or a pricier model. If more people
find the app useful, we'll optimize it further to bring the cost down.

Set the key in the app under Profile → OpenRouter key. It is kept in the
device's encrypted storage and is never built into the app.

## Privacy

No account, no ads, no tracking and no server of ours. Your progress stays on
your phone. What is sent to OpenRouter, Google, Apple and Expo, and when, is in
the [privacy policy](PRIVACY.md).

## Install

Android 7 or newer: download the APK from
[Releases](https://github.com/Zeroupper/openpanda/releases/latest).

Coming from Fluentine, the old name of the app? OpenPanda installs next to it.
The [release notes](https://github.com/Zeroupper/openpanda/releases/latest) say
how to move your progress.

An iPhone version is being prepared.

## Development

The app is in `mobile/`: Expo, React Native and TypeScript.

```bash
cd mobile
npm install
npm run android     # on a phone or an emulator
npm test
npm run typecheck
npm run release -- -m "What changed"   # live update to Android phones
../deploy.sh        # signed release APK onto the connected phone
```

A live update carries code, content and assets. It reaches only APKs with the
same native side, so a new native package, permission or Expo SDK needs a new
APK from `deploy.sh`.

| Folder in `mobile/src/` | What is in it |
|---|---|
| `languages/`, `courses/` | Everything specific to a language |
| `core/` | The learning rules: plain functions, no React |
| `data/` | What is stored on the device |
| `ai/` | Prompts and the OpenRouter client |
| `state/` | What the screens share |
| `device/` | Speech, microphone, reminders, files |
| `ui/`, `components/` | Building blocks of the screens |
| `app/` | The screens: one file per route |

The first version, in Flutter, is still in the root (`lib/`, `assets/`, `test/`)
until the new one has proven itself. [PLAN.md](PLAN.md) is its original plan.

The scripts in `tool/` read the OpenRouter key from `.env` (gitignored, see
`.env.example`).

The English vocabulary (2000 words) is generated offline from the CEFR-J
wordlist and a Wiktionary `.mobi` dictionary. Common words are hand-verified in
`tool/overrides.json`.

```bash
pip install mobi beautifulsoup4 wordfreq
python tool/build_vocab.py --mobi "path/to/Hungarian-English Wiktionary dictionary.mobi"
```

The Danish course is written by hand in `tool/da/`. Genders and word forms come
from the [Danish Wiktionary extract](https://kaikki.org/dictionary/Danish/).

```bash
uv run --with wordfreq tool/da/build_vocab.py kaikki.org-dictionary-Danish.jsonl
python tool/da/build_lessons.py
```

## License

The code is [MIT](LICENSE). The vocabulary data is CC BY-SA 4.0. Sounds
and animations have their own terms. See
[LICENSES.md](mobile/src/courses/LICENSES.md).
