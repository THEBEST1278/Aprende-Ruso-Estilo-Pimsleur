// Canciones para la pestaña Canción. Solo palabras de uso libre: un canto escrito para esta app, una canción
// y una rima para contar del siglo XIX, y dos versículos de un Salmo en la Biblia sinodal de 1876.
//   sections: líneas de th (ruso), en (significado), gloss: pares [español, ruso] en el orden del español,
//             para que el significado se ilumine palabra por palabra. La guía: app/lang.js.
//   words: vocabulario clave, que se enseña al principio de la canción (y se suma a Palabras)
// node tools/check_course.js también las revisa. Un hablante nativo debe revisar cada línea.
window.SONGS = [
  {
    id: 'stress',
    title: 'За́мок и замо́к',
    titleEn: 'El canto del acento',
    artist: 'Un canto para el acento · escrito para esta app',
    source: '',
    video: '',
    about: 'Palabras que se escriben igual pero llevan el acento en distinto lugar, y luego frasecitas que las usan. Exagera: haz la sílaba con acento larga y fuerte, y deja las otras chiquitas. Golpea la mesa en cada acento.',
    sections: [
      { name: 'Canto', lines: [
        { th: 'За́мок, замо́к', en: 'un castillo, un candado', gloss: [['un castillo', 'За́мок'], ['un candado', 'замо́к']] },
        { th: 'На за́мке замо́к', en: 'un candado en el castillo', gloss: [['un candado', 'замо́к'], ['en el castillo', 'На за́мке']] },
        { th: 'Му́ка, мука́', en: 'tormento, harina', gloss: [['tormento', 'Му́ка'], ['harina', 'мука́']] },
        { th: 'Без муки́ — му́ка!', en: 'sin harina, ¡qué tormento!', gloss: [['sin harina', 'Без муки́'], ['tormento', 'му́ка']] },
        { th: 'Я пла́чу, я плачу́', en: 'lloro, pago', gloss: [['lloro', 'Я пла́чу'], ['pago', 'я плачу́']] },
        { th: 'Я пла́чу, когда́ плачу́', en: 'lloro cuando pago', gloss: [['lloro', 'Я пла́чу'], ['cuando', 'когда́'], ['pago', 'плачу́']] },
      ] },
    ],
    words: [
      { id: 'song-castle', en: 'un castillo', th: 'За́мок' },
      { id: 'song-lock', en: 'un candado', th: 'Замо́к' },
      { id: 'song-flour', en: 'la harina', th: 'Мука́' },
      { id: 'song-pay', en: 'pago', th: 'Я плачу́' },
    ],
    more: [
      { id: 'song-torment', en: 'el tormento', th: 'Му́ка' },
      { id: 'song-cry', en: 'lloro', th: 'Я пла́чу' },
    ],
  },
  {
    id: 'kalinka',
    title: 'Кали́нка',
    titleEn: 'Kalinka (la bayita roja)',
    artist: 'Iván Larionov, 1860',
    source: '',
    video: '',
    about: 'La escribió Iván Larionov en 1860 y se canta tanto que casi todos los rusos creen que es una canción popular. Кали́нка es la bayita roja del mundillo, un arbusto; мали́нка, una frambuesita: la terminación -инка las hace pequeñas y queridas. Empieza lento y va cada vez más rápido.',
    sections: [
      { name: 'Coro', lines: [
        { th: 'Кали́нка, кали́нка, кали́нка моя́!', en: 'bayita roja, ¡bayita roja mía!', gloss: [['bayita roja', 'Кали́нка'], ['bayita roja', 'кали́нка'], ['mía', 'моя́'], ['bayita roja', 'кали́нка']] },
        { th: 'В саду́ я́года мали́нка, мали́нка моя́!', en: 'en el jardín una baya, frambuesita, ¡frambuesita mía!', gloss: [['en el jardín', 'В саду́'], ['una baya', 'я́года'], ['frambuesita', 'мали́нка'], ['mía', 'моя́'], ['frambuesita', 'мали́нка']] },
      ] },
      { name: 'Estrofa', lines: [
        { th: 'Ах, под сосно́ю, под зелёною', en: 'ay, bajo el pino, bajo el verde', gloss: [['ay', 'Ах'], ['bajo el pino', 'под сосно́ю'], ['bajo el verde', 'под зелёною']] },
        { th: 'Спать положи́те вы меня́', en: 'acuéstenme a dormir', gloss: [['acuesten', 'положи́те вы'], ['me', 'меня́'], ['a dormir', 'Спать']] },
      ] },
    ],
    words: [
      { id: 'song-garden', en: 'en el jardín', th: 'В саду́' },
      { id: 'song-berry', en: 'una baya', th: 'Я́года' },
      { id: 'song-raspberry', en: 'una frambuesa', th: 'Мали́на' },
      { id: 'song-sleep', en: 'dormir', th: 'Спать' },
    ],
    more: [
      { id: 'song-pine', en: 'un pino', th: 'Сосна́' },
      { id: 'song-green', en: 'verde', th: 'Зелёный' },
    ],
  },
  {
    id: 'count',
    title: 'Раз, два, три, четы́ре, пять',
    titleEn: 'Uno, dos, tres, cuatro, cinco',
    artist: 'Rima para contar · los dos primeros versos son de Fiódor Miller, siglo XIX; el resto se escribió para esta app',
    source: '',
    video: '',
    about: 'La rima para contar que todo niño ruso conoce: una liebrecita sale a pasear. Раз es como se dice uno cuando cuentas en voz alta. Da una palmada en cada acento y fíjate dónde cae: четы́ре, погуля́ть.',
    sections: [
      { name: 'Rima', lines: [
        { th: 'Раз, два, три, четы́ре, пять,', en: 'uno, dos, tres, cuatro, cinco,', gloss: [['uno', 'Раз'], ['dos', 'два'], ['tres', 'три'], ['cuatro', 'четы́ре'], ['cinco', 'пять']] },
        { th: 'Вы́шел за́йчик погуля́ть.', en: 'una liebrecita salió a pasear.', gloss: [['una liebrecita', 'за́йчик'], ['salió', 'Вы́шел'], ['a pasear', 'погуля́ть']] },
        { th: 'Шесть, семь, во́семь, де́вять, де́сять,', en: 'seis, siete, ocho, nueve, diez,', gloss: [['seis', 'Шесть'], ['siete', 'семь'], ['ocho', 'во́семь'], ['nueve', 'де́вять'], ['diez', 'де́сять']] },
        { th: 'За́йчик до́ма, хо́чет спать.', en: 'la liebrecita está en casa, quiere dormir.', gloss: [['la liebrecita', 'За́йчик'], ['está en casa', 'до́ма'], ['quiere', 'хо́чет'], ['dormir', 'спать']] },
      ] },
    ],
    words: [
      { id: 'song-hare', en: 'una liebrecita, un conejito', th: 'За́йчик' },
      { id: 'song-walk', en: 'pasear un rato', th: 'Погуля́ть' },
    ],
    more: [
      { id: 'song-went-out', en: 'salió', th: 'Вы́шел' },
    ],
  },
  {
    id: 'psalm',
    title: 'Госпо́дь — Па́стырь мой',
    titleEn: 'El Señor es mi pastor (Salmo 23:1–2)',
    artist: 'Salmo 23:1–2 (22:1–2 en la numeración sinodal) · la traducción sinodal, 1876 · ortografía moderna',
    source: '',
    video: '',
    about: 'Los dos primeros versículos del Salmo 23 en la Biblia sinodal, la Biblia rusa de los últimos 150 años. Su lenguaje es antiguo y solemne, como el de la Reina-Valera antigua: па́стырь es una palabra vieja para pastor, y па́жити son pastos. En las Biblias rusas este es el Salmo 22.',
    sections: [
      { name: 'Versículo 1', lines: [
        { th: 'Госпо́дь — Па́стырь мой;', en: 'el Señor es mi pastor;', gloss: [['el Señor', 'Госпо́дь'], ['mi', 'мой'], ['pastor', 'Па́стырь']] },
        { th: 'я ни в чём не бу́ду нужда́ться:', en: 'nada me va a faltar:', gloss: [['yo', 'я'], ['no voy', 'не бу́ду'], ['a necesitar', 'нужда́ться'], ['nada', 'ни в чём']] },
      ] },
      { name: 'Versículo 2', lines: [
        { th: 'Он поко́ит меня́ на зла́чных па́житях', en: 'él me da descanso en verdes pastos', gloss: [['él', 'Он'], ['da descanso', 'поко́ит'], ['me', 'меня́'], ['en verdes', 'на зла́чных'], ['pastos', 'па́житях']] },
        { th: 'и во́дит меня́ к во́дам ти́хим.', en: 'y me lleva a aguas tranquilas.', gloss: [['y', 'и'], ['lleva', 'во́дит'], ['me', 'меня́'], ['a', 'к'], ['tranquilas', 'ти́хим'], ['aguas', 'во́дам']] },
      ] },
    ],
    words: [
      { id: 'song-lord', en: 'el Señor', th: 'Госпо́дь' },
      { id: 'song-shepherd', en: 'un pastor (palabra antigua)', th: 'Па́стырь' },
      { id: 'song-quiet', en: 'tranquilo, callado', th: 'Ти́хий' },
    ],
    more: [
      { id: 'song-waters', en: 'aguas', th: 'Во́ды' },
      { id: 'song-leads', en: 'él lleva, él guía', th: 'Он во́дит' },
    ],
  },
];

// The transliteration comes from app/lang.js (romanize).
for (const song of window.SONGS) {
  for (const sec of song.sections || []) for (const line of sec.lines) if (!line.rom) line.rom = window.LANG.romanize(line.th);
  for (const w of [...song.words, ...(song.more || [])]) if (!w.rom) w.rom = window.LANG.romanize(w.th);
}

// Each song's words become a Words unit (key words first), so they get spaced repetition like everything else.
for (const song of window.SONGS) {
  song.more = song.more || [];
  window.COURSE.units.push({ key: `song-${song.id}`, title: `Canción · ${song.titleEn}`, items: [...song.words, ...song.more], song: song.id });
}
