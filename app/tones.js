// El acento y los sonidos difíciles del ruso, para Letras › Acento, Escuchar › Oye el acento y Escuchar ›
// Sonidos difíciles.
//
// Cada palabra rusa de dos sílabas o más tiene una sílaba fuerte, como en español, pero ninguna regla dice
// cuál, y cambia la palabra: за́мок es un castillo, замо́к un candado. También cambia las vocales: solo la
// vocal con acento conserva su sonido; una о sin acento se dice a (молоко́ es ma-la-KO), y una е o я sin
// acento, i (сестра́ es si-STRA). Por eso el curso marca el acento en cada palabra (за́мок), como los libros
// de ruso; los rusos escriben sin la marca.
//
//   check(palabra)     el acento de una palabra: sus sílabas, cuál es la fuerte, y cómo suena
//   CHART              palabras de dos, tres y cuatro sílabas, según la sílaba fuerte
//   CONTRASTS          palabras que solo cambian en el acento
//   CHANGES            sonidos que no se dicen como se escriben, con ejemplos
//   SOUNDS, KINDS      pares de palabras a un sonido de distancia
//
// Un hablante nativo debe revisar cada palabra (docs/REVIEW.md).
(function () {
  const LANG = typeof window !== 'undefined' && window.LANG ? window.LANG : require('./lang.js');

  // The patterns are the stressed syllable, counted from the start. The ear drill asks which syllable
  // of the word it is (BY_SYLLABLE): the word is shown without its mark, one button per syllable.
  const LIST = ['1', '2', '3', '4'];
  const ORD = { 1: 'primera', 2: 'segunda', 3: 'tercera', 4: 'cuarta', 5: 'quinta', 6: 'sexta' };
  const LABEL = { 1: 'Acento en la 1.ª', 2: 'Acento en la 2.ª', 3: 'Acento en la 3.ª', 4: 'Acento en la 4.ª' };
  const SHORT = { 1: '1.ª', 2: '2.ª', 3: '3.ª', 4: '4.ª' };
  const TONE_NAMES = { 1: 'de primera sílaba', 2: 'de segunda sílaba', 3: 'de tercera sílaba', 4: 'de cuarta sílaba' };
  const TONE_HOW = { 1: 'la primera sílaba es la fuerte', 2: 'la segunda sílaba es la fuerte', 3: 'la tercera sílaba es la fuerte', 4: 'la cuarta sílaba es la fuerte' };
  // A little drawing for each: a line with a peak at the stressed syllable.
  const peak = x => `M2 13 L${x - 3} 13 L${x} 3 L${x + 3} 13 L22 13`;
  const CONTOUR = { 1: peak(5), 2: peak(10), 3: peak(15), 4: peak(19) };

  // How a syllable sounds: an unstressed о is said a, an unstressed е or я (not at the end) like i.
  function said(syls, word) {
    const bare = word.replace(/́/g, '').toLowerCase();
    return syls.map((s, k) => {
      let t = s.text;
      if (s.stressed) return t.toUpperCase();
      t = t.replace(/o/g, 'a');
      if (k < syls.length - 1) t = t.replace(/ya$/, 'yi').replace(/e$/, 'i').replace(/ye$/, 'yi');
      return t;
    }).join('-');
  }

  // The stress of a word. Null for anything that is not one word.
  function check(word, rom) {
    const w = String(word || '').replace(LANG.notLetters, '');
    if (!w || /[^а-яёА-ЯЁ́]/.test(w)) return null;
    const parts = LANG.syllables(w);
    const n = parts.length;
    let k = parts.findIndex(s => s.stressed);
    if (n > 1 && k < 0) return null; // a long word without its mark: unknown
    if (k < 0) k = 0;
    const syls = parts.map((s, i) => ({ ch: s.ch, text: s.text, tone: i === k ? 'hi' : 'lo', stressed: i === k, drop: false }));
    const tone = String(k + 1);
    const a = { syls, tones: syls.map(s => s.tone), tone, pattern: tone, drop: k + 1, morae: n, stress: k };
    // words said differently from their spelling (его́: yevó) are given as said, not syllable by syllable
    const whole = LANG.word(w).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
    a.sound = whole === syls.map(s => s.text).join('').toLowerCase() ? said(syls, w) : LANG.word(w);
    a.why = n < 2
      ? `Una sola sílaba: no hay nada que escoger, esa es la fuerte.`
      : `${n} sílabas (${parts.map(s => s.ch).join('·')}): el acento va en la ${ORD[k + 1]}, ${parts[k].ch}. Suena más o menos ${a.sound}: solo la vocal con acento conserva todo su sonido.`;
    return a;
  }

  const W = (th, rom, en) => [th, rom || LANG.romanize(th), en];

  const CHART = {
    heads: ['2 sílabas', '3 sílabas', '4 sílabas'],
    cols: [
      { key: '1', label: '1.ª', sub: 'acento al principio' },
      { key: '2', label: '2.ª', sub: 'acento en la segunda' },
      { key: '3', label: '3.ª', sub: 'acento en la tercera' },
      { key: '4', label: '4.ª', sub: 'acento en la cuarta' },
    ],
    rows: {
      '2 sílabas': { 1: [W('ма́ма', null, 'mamá')], 2: [W('вода́', null, 'agua')], 3: [], 4: [] },
      '3 sílabas': { 1: [W('я́блоко', null, 'una manzana')], 2: [W('соба́ка', null, 'un perro')], 3: [W('молоко́', null, 'leche')], 4: [] },
      '4 sílabas': { 1: [W('ра́достная', null, 'alegre')], 2: [W('пожа́луйста', null, 'por favor')], 3: [W('балала́йка', null, 'una balalaika')], 4: [W('сковорода́', null, 'un sartén')] },
    },
  };

  // Words that differ only in stress. The ear drill plays one and asks which.
  const CONTRASTS = [
    { key: 'zamok', title: 'за́мок o замо́к', note: 'Un castillo lleva el acento al principio: ZA-mak. Un candado lo lleva al final: za-MOK.', words: [W('за́мок', null, 'un castillo'), W('замо́к', null, 'un candado')] },
    { key: 'muka', title: 'му́ка o мука́', note: 'El tormento es MU-ka; la harina es mu-KA.', words: [W('му́ка', null, 'tormento, sufrimiento'), W('мука́', null, 'harina')] },
    { key: 'plachu', title: 'пла́чу o плачу́', note: 'Lloro: PLA-chu. Pago: pla-CHU.', words: [W('пла́чу', null, 'lloro'), W('плачу́', null, 'pago')] },
    { key: 'stoit', title: 'сто́ит o стои́т', note: 'Cuesta: STO-it (Ско́лько сто́ит?). Está de pie: sta-IT.', words: [W('сто́ит', null, 'cuesta'), W('стои́т', null, 'está de pie')] },
    { key: 'organ', title: 'о́рган o орга́н', note: 'Un órgano del cuerpo: OR-gan. El instrumento musical: ar-GAN.', words: [W('о́рган', null, 'un órgano (del cuerpo)'), W('орга́н', null, 'un órgano (el instrumento)')] },
    { key: 'atlas', title: 'а́тлас o атла́с', note: 'Un libro de mapas: AT-las. El satín, la tela: at-LAS.', words: [W('а́тлас', null, 'un atlas'), W('атла́с', null, 'satín')] },
    { key: 'ruki', title: 'ру́ки o руки́', note: 'Manos: RU-ki. De la mano: ru-KI. El acento se mueve cuando cambia la terminación.', words: [W('ру́ки', null, 'manos'), W('руки́', null, 'de la mano')] },
    { key: 'polki', title: 'по́лки o полки́', note: 'Repisas: POL-ki. Regimientos: pal-KI.', words: [W('по́лки', null, 'repisas'), W('полки́', null, 'regimientos')] },
    { key: 'belki', title: 'бе́лки o белки́', note: 'Ardillas: BYEL-ki. Proteínas (y claras de huevo): bil-KI.', words: [W('бе́лки', null, 'ardillas'), W('белки́', null, 'proteínas; claras de huevo')] },
    { key: 'khlopok', title: 'хло́пок o хлопо́к', note: 'Algodón: JLO-pak. Una palmada: jla-POK.', words: [W('хло́пок', null, 'algodón'), W('хлопо́к', null, 'una palmada, un estallido')] },
    { key: 'kruzhki', title: 'кру́жки o кружки́', note: 'Tazas: KRUZH-ki. Clubes (un taller de la escuela, un círculo): kruzh-KI.', words: [W('кру́жки', null, 'tazas'), W('кружки́', null, 'clubes, círculos')] },
    { key: 'vina', title: 'ви́на o вина́', note: 'Vinos: VI-na. Culpa: vi-NA.', words: [W('ви́на', null, 'vinos'), W('вина́', null, 'culpa')] },
  ];

  // Sounds that are not said the way they are spelled. Shown on the Stress page, one card each.
  const CHANGES = [
    { key: 'akanye', title: 'Sin acento, о se dice a', note: 'Solo la о con acento suena o. En cualquier otro lugar se dice a, o una a muy breve lejos del acento: молоко́ es ma-la-KO, хорошо́ ja-ra-SHO. Es lo más importante que hay que imitar.',
      words: [W('молоко́', null, 'leche'), W('хорошо́', null, 'bien, bueno'), W('вода́', null, 'agua'), W('Москва́', null, 'Moscú')] },
    { key: 'ikanye', title: 'Sin acento, е y я se dicen i', note: 'Antes del acento, е y я pierden su sonido y se dicen como una i breve: сестра́ es si-STRA, язы́к yi-ZYK, телефо́н ti-li-FON.',
      words: [W('сестра́', null, 'una hermana'), W('язы́к', null, 'un idioma; una lengua'), W('телефо́н', null, 'un teléfono'), W('пе́ред', null, 'delante de')] },
    { key: 'yo', title: 'ё siempre lleva el acento', note: 'ё (yo) lleva el acento donde quiera que esté, así que las palabras con ё no necesitan marca. Los rusos muchas veces la escriben е, pero la siguen diciendo yo.',
      words: [W('всё', null, 'todo'), W('ещё', null, 'más; todavía'), W('ёлка', null, 'un abeto; un árbol de Navidad'), W('тётя', null, 'una tía')] },
    { key: 'devoice', title: 'б д г в з ж al final: p t k f s sh', note: 'Al final de una palabra, una consonante con voz se dice sin voz: хлеб es jlep, друг druk, гара́ж ga-RASH. La guía conserva la ortografía, así que escúchalo.',
      words: [W('хлеб', null, 'pan'), W('друг', null, 'un amigo'), W('год', null, 'un año'), W('гара́ж', null, 'un garaje')] },
    { key: 'assim', title: 'Consonantes que se contagian de la siguiente', note: 'Dos consonantes juntas llevan voz las dos o ninguna, como la segunda: вокза́л es vag-ZAL, всё fsyo, сде́лать ZDYE-lat, футбо́л fud-BOL.',
      words: [W('вокза́л', null, 'una estación de tren'), W('всё', null, 'todo'), W('сде́лать', null, 'hacer'), W('футбо́л', null, 'fútbol')] },
    { key: 'silent', title: 'Letras que no se dicen', note: 'En algunos grupos una letra desaparece: здра́вствуйте es ZDRAST-vuy-tye (la primera в no suena), со́лнце SON-tse, пра́здник PRAZ-nik.',
      words: [W('здра́вствуйте', null, 'hola'), W('со́лнце', null, 'el sol'), W('пра́здник', null, 'un día de fiesta'), W('се́рдце', null, 'el corazón')] },
    { key: 'ogo', title: '-ого y -его se dicen -ovo, -evo', note: 'En estas terminaciones la г se dice v: его́ es yi-VO, сего́дня si-VOD-nya, ничего́ ni-chi-VO. La guía las escribe como suenan.',
      words: [W('его́', null, 'a él; su, de él'), W('сего́дня', null, 'hoy'), W('ничего́', null, 'nada; no hay problema'), W('но́вого', null, 'nuevo (de)')] },
    { key: 'chto', title: 'что es shto', note: 'En что y unas pocas palabras más, ч se dice sh: что es shto, коне́чно ka-NYESH-na, ску́чно SKUSH-na.',
      words: [W('что', null, 'qué; que'), W('коне́чно', null, 'claro que sí'), W('ску́чно', null, 'aburrido')] },
    { key: 'tsya', title: '-тся y -ться se dicen -tsa', note: 'La terminación reflexiva es un solo sonido, ts, y luego a: нра́вится es NRA-vit-sa, улыба́ться u-ly-BAT-sa.',
      words: [W('нра́вится', null, 'gusta (me gusta)'), W('улыба́ться', null, 'sonreír'), W('занима́ться', null, 'estudiar, practicar (un deporte)')] },
    { key: 'soft', title: 'Consonantes suaves y ь', note: 'Una consonante antes de е, ё, и, ю, я o ь es suave: se dice con el centro de la lengua levantado, como si siguiera una y chiquita (piensa en la ñ frente a la n). Hermano y tomar solo se distinguen por eso: брат, брать.',
      words: [W('брат', null, 'un hermano'), W('брать', null, 'tomar'), W('у́гол', null, 'una esquina, un rincón'), W('у́голь', null, 'carbón')] },
  ];

  // Pairs one sound apart, for Listen › Tricky sounds.
  const SOUNDS = [
    { key: 'byl', kind: 'yi', title: 'был o бил', words: [W('был', null, 'era, estuvo'), W('бил', null, 'golpeó, pegaba')] },
    { key: 'myl', kind: 'yi', title: 'мыл o мил', words: [W('мыл', null, 'lavó'), W('мил', null, 'querido, amable')] },
    { key: 'byt', kind: 'yi', title: 'быть o бить', words: [W('быть', null, 'ser, estar'), W('бить', null, 'golpear')] },
    { key: 'brat', kind: 'soft', title: 'брат o брать', words: [W('брат', null, 'un hermano'), W('брать', null, 'tomar')] },
    { key: 'ugol', kind: 'soft', title: 'у́гол o у́голь', words: [W('у́гол', null, 'una esquina, un rincón'), W('у́голь', null, 'carbón')] },
    { key: 'polka', kind: 'soft', title: 'по́лка o по́лька', words: [W('по́лка', null, 'una repisa'), W('по́лька', null, 'una polca; una polaca')] },
    { key: 'ves', kind: 'soft', title: 'вес o весь', words: [W('вес', null, 'peso'), W('весь', null, 'todo, entero')] },
    { key: 'zhar', kind: 'zh', title: 'жар o шар', words: [W('жар', null, 'calor fuerte; fiebre'), W('шар', null, 'una bola, un globo')] },
    { key: 'zhit', kind: 'zh', title: 'жить o шить', words: [W('жить', null, 'vivir'), W('шить', null, 'coser')] },
    { key: 'khod', kind: 'kh', title: 'ход o код', words: [W('ход', null, 'una jugada, un paso'), W('код', null, 'un código')] },
    { key: 'khit', kind: 'kh', title: 'хит o кит', words: [W('хит', null, 'un éxito (canción)'), W('кит', null, 'una ballena')] },
    { key: 'rad', kind: 'r', title: 'рад o лад', words: [W('рад', null, 'contento'), W('лад', null, 'armonía')] },
    { key: 'rak', kind: 'r', title: 'рак o лак', words: [W('рак', null, 'un cangrejo de río'), W('лак', null, 'barniz')] },
  ];
  const KINDS = { yi: 'ы o и', soft: 'Dura o suave', zh: 'ж o ш', kh: 'х o к', r: 'р o л' };

  const api = { check, CHART, CONTRASTS, CHANGES, SOUNDS, KINDS, LIST, LABEL, SHORT, CONTOUR, TONE_NAMES, TONE_HOW, TONE_SHORT: SHORT, BY_SYLLABLE: true, SIGN_NAMES: {}, CLASS_NAMES: {}, MARK_NAMES: {} };
  if (typeof window !== 'undefined') window.TONES = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
