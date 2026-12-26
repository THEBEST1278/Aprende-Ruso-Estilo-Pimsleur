# Checking the Russian (and the Spanish): a guide for the native speaker

The course was written by Claude, not by a native speaker, so every phrase needs a native speaker's eye
before learners rely on it. The phrases are in [app/course.js](../app/course.js), the conversations in
[app/dialogues.js](../app/dialogues.js). Almost all the Russian is the same as in the
[course for English speakers](https://github.com/THEBEST1278/learn-russian-pimsleur-style); the Spanish side is new.

## What to look for

1. **Would people actually say it this way?** The course teaches everyday spoken Russian, with вы.
2. **The stress marks.** Learners copy them.
3. **The Spanish meanings and notes.** They are in Latin American Spanish (mostly Mexican). Change anything
   that sounds wrong or too regional.
4. **The computer voice.** Listen in the app: if a voice says something wrong, note it. Your recording (see
   [RECORDING-GUIDE.md](RECORDING-GUIDE.md)) replaces it.

Edit the file on GitHub (the pencil icon), or tell Claude the phrase id (like `hello`) and the fix. After
changing a phrase, run `node tools/check_course.js` and `python tools/generate_audio.py`.

Also worth a look: how each sound is compared with Spanish in [app/letters.js](../app/letters.js), the stress page
and the sound pairs in [app/tones.js](../app/tones.js), the new sentences in [app/drills.js](../app/drills.js), the
word stories in [app/etymology.js](../app/etymology.js), the songs in [app/songs.js](../app/songs.js) and the word
meanings in [app/lexicon.js](../app/lexicon.js).

## Please check these first

| Phrase id | Question |
|---|---|
| `bag` | Паке́т ну́жен?: what cashiers actually ask? |
| `keep-change` | Сда́чи не на́до: natural, or too blunt? |
| `shoes-off` | Разува́ться?: natural as a guest's question, or Мне разу́ться? |
| `ac-broken`, `wifi` | Кондиционе́р, вай-фа́й: stressed as people say them? |
| `what-job` | Кем вы рабо́таете?: or Чем вы занима́етесь? |
| `caught-cold` | Я {простуди́лся\|простуди́лась}: natural for "estoy resfriado"? |
| `same` | Одина́ковые: right for "iguales" on its own? |
| `depends` | Э́то зави́сит: Russians usually add от чего́. Better as Смотря́ как? |
| `no-way` | Да ла́дно!: right for "¡no me digas!"? |
| `stress` (song) | The stress chant: are all the pairs (за́мок / замо́к, му́ка / мука́, пла́чу / плачу́) said as marked? |
| `count` (song) | Раз, два, три, четы́ре, пять: the second half was written for this course. Natural? |
| `psalm` | Psalm 23:1–2 (22 in Russian Bibles) from the Synodal translation (1876), in modern spelling: please check against your Bible. |

## Spellings for the voices

The voices get the text without its stress marks: they know the stress of almost every word, and a mark made them break
the word at it (до́ма came out as *dama*, замо́к as *zamoka*). Words told apart only by their stress are respelled for
them, with a doubled letter where the stress falls (замо́к is given as замоок); the screen keeps the normal spelling.
The list is `SAY` in [tools/ru.py](../tools/ru.py). The pairs that are still hard to tell apart by ear are ру́ки / руки́,
по́лки / полки́, кру́жки / кружки́ and пла́чу / плачу́: a native recording helps most there.
