# Data sources & licenses

The bundled learning content is derived from open, license-safe sources.
Attribution is also shown in the app's About screen.

## Vocabulary

- **Word list & CEFR levels** — CEFR-J Wordlist v1.5
  (github.com/openlanguageprofiles/olp-en-cefrj). © CEFR-J. Licensed under
  **CC BY-SA 4.0**.
- **Frequency ranking** — `wordfreq` (github.com/rspeer/wordfreq), used at build
  time to order words by commonness. **CC BY-SA 4.0**.
- **English→Hungarian translations** — inverted from a Hungarian→English
  dictionary generated from **Wiktionary** content. Wiktionary text is
  **CC BY-SA 4.0**, © Wikimedia Foundation and contributors. The most common
  words were additionally hand-verified (`tool/overrides.json`).

Because CEFR-J, wordfreq and Wiktionary are all CC BY-SA 4.0, the derived
`vocabulary.json` is distributed under **CC BY-SA 4.0**.

### Danish

- **Word list, levels and translations**: written for this project
  (`tool/da/words_*.txt`).
- **Genders and word forms**: Danish entries of the English **Wiktionary**,
  extracted by kaikki.org. **CC BY-SA 4.0**, © Wikimedia Foundation and
  contributors.
- **Order**: `wordfreq`, as above.

### Spanish

As Danish, from `tool/es/` and the Spanish entries of Wiktionary.

## Grammar lessons and speaking sentences

Authored for this project from the standard A1–B1 syllabus. English is explained
in Hungarian, Danish and Spanish in English. Original content.

## Sounds and animations

- **Right answer** (`correct.mp3`): `confirmation_001` of Interface Sounds by
  Kenney (kenney.nl). **CC0**.
- **Wrong answer and streak** (`wrong.mp3`, `streak.mp3`, `streak_week.mp3`):
  AI-generated for this project.
- **Animations** (`mobile/assets/animations/`): drawn by `mobile/tool/flame.mjs`.

## Runtime services

- **Text-to-speech** — the device's platform TTS engine via `expo-speech`.
- **AI sentence evaluation & reading generation** — OpenRouter (OpenAI-compatible
  API), using the user's own API key set in Settings.

## Rebuilding vocabulary.json

    pip install mobi beautifulsoup4 wordfreq
    python tool/build_vocab.py --mobi "path/to/Hungarian-English Wiktionary dictionary.mobi"

Danish and Spanish: see `tool/da/` and `tool/es/`.
