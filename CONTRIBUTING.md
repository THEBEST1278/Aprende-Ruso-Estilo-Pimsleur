# Contributing

Corrections and new phrases are welcome. Open an issue or a pull request.

## Conventions

- **Audience:** Spanish-speaking beginners. The app, the narrator and the notes are in Spanish (Latin
  American, with *tú*); the course teaches everyday standard Russian, with the polite *вы*.
- **Phrases** (`app/course.js`): `I(id, meaning in Spanish, Russian, note in Spanish, parts)`. Russian inside a
  note is said by the Russian voice.
- **Gender:** `{m|f}` changes with who speaks (я {уста́л|уста́ла}, estoy {cansado|cansada}), `{>m|f}` with the
  person they talk to.
- **Stress marks:** every word of two syllables or more has one (за́мок); ё needs none. `python tools/stress.py`
  puts them in; check them by eye, because learners copy what they see.
- **The pronunciation guide** is made by `app/lang.js` from the Russian; don't type it.
- **Check your work:** `node tools/check_course.js` catches duplicates, words without a stress mark, and words
  without a meaning.
- **Accuracy:** if you're not a native speaker, say so in your pull request so a native speaker can review.
