// El alfabeto cirílico, para la pestaña Letras: 33 letras. Cinco se ven y suenan como en español, siete
// parecen letras nuestras pero son otros sonidos (las falsas amigas: В es v, Н es n, Р es r, С es s), y las
// demás son formas nuevas. El ruso se lee casi como se escribe si sabes dos cosas: qué sílaba lleva el
// acento (la página Acento), y que una consonante antes de е ё и ю я ь es suave.
//
//   th      – la letra, mayúscula y minúscula, grande en la pantalla
//   name    – el nombre de la letra, que dice la voz (así aprenden el alfabeto los niños rusos)
//   rom     – el nombre en letras latinas (de app/lang.js)
//   kind    – 'same', 'false', 'new', 'vowel', 'soft' o 'sign'
//   sound   – el sonido, corto: grande en la tarjeta de Sonidos
//   say     – lo que dice el narrador sobre el sonido, comparado con el español
//   example – una palabra con ella {th, en}
// Un hablante nativo debe revisar cada ejemplo (docs/REVIEW.md).

(() => {
  const S = (kind, th, name, sound, say, example, more = {}) => ({ id: 'L:' + th[0], th, name, kind, sound, say, example, ...more });
  const ex = (th, en) => ({ th, en });

  window.LETTERS = {
    groups: [
      {
        key: 'same', title: 'Letras 1 · Igual que en español',
        items: [
          S('same', 'А а', 'а', 'a', 'А es a, como en mamá. Sin acento sigue siendo a', ex('ма́ма', 'mamá')),
          S('same', 'К к', 'ка', 'k', 'К es k, como la c de casa', ex('кот', 'un gato')),
          S('same', 'М м', 'эм', 'm', 'М es m. La minúscula es una mayúscula chiquita', ex('мо́ре', 'el mar')),
          S('same', 'О о', 'о', 'o', 'О es o, pero solo cuando lleva el acento. En cualquier otro lugar se dice a', ex('о́блако', 'una nube')),
          S('same', 'Т т', 'тэ', 't', 'Т es t, con la lengua en los dientes, como en español. En letra manuscrita la minúscula parece una m', ex('там', 'ahí, allá')),
        ],
      },
      {
        key: 'false', title: 'Letras 2 · Falsas amigas',
        items: [
          S('false', 'В в', 'вэ', 'v', 'В parece una B pero es v, con los dientes de arriba sobre el labio de abajo', ex('вода́', 'agua')),
          S('false', 'Е е', 'е', 'ye', 'Е es ye, como en yerba; después de una consonante es solo e, y vuelve suave esa consonante', ex('е́сли', 'si')),
          S('false', 'Н н', 'эн', 'n', 'Н parece una H pero es n', ex('нос', 'una nariz')),
          S('false', 'Р р', 'эр', 'r', 'Р parece una P pero es r, un golpecito o una vibración de la lengua, como la nuestra', ex('ры́ба', 'un pez, pescado')),
          S('false', 'С с', 'эс', 's', 'С parece una C pero siempre es s, nunca k', ex('сок', 'jugo')),
          S('false', 'У у', 'у', 'u', 'У parece una y pero es u, como en uva', ex('у́тро', 'mañana (parte del día)')),
          S('false', 'Х х', 'ха', 'j', 'Х parece una X pero es la j de México, suave: jota', ex('хлеб', 'pan')),
        ],
      },
      {
        key: 'new1', title: 'Letras 3 · Formas nuevas',
        items: [
          S('new', 'Б б', 'бэ', 'b', 'Б es b, siempre con los labios bien cerrados. La minúscula parece un 6', ex('брат', 'un hermano')),
          S('new', 'Г г', 'гэ', 'g', 'Г es g, como en gato, nunca como en gente', ex('год', 'un año')),
          S('new', 'Д д', 'дэ', 'd', 'Д es d, con la lengua en los dientes y bien firme', ex('дом', 'una casa')),
          S('new', 'З з', 'зэ', 'z', 'З es una s con voz, como el zumbido de una abeja: zzz. Parece un 3', ex('зо́нтик', 'un paraguas')),
          S('new', 'И и', 'и', 'i', 'И es i, como en sí. Parece una N al revés', ex('и́мя', 'un nombre')),
          S('new', 'Л л', 'эль', 'l', 'Л es l, pero oscura, con la lengua hacia atrás, como la l del inglés en milk', ex('ла́мпа', 'una lámpara')),
          S('new', 'П п', 'пэ', 'p', 'П es p. Parece la letra griega pi', ex('па́па', 'papá')),
          S('new', 'Ф ф', 'эф', 'f', 'Ф es f', ex('фо́то', 'una foto')),
        ],
      },
      {
        key: 'new2', title: 'Letras 4 · Sonidos que silban y й',
        items: [
          S('new', 'Ж ж', 'жэ', 'zh', 'Ж es como la ll y la y de Buenos Aires, pero con voz: zh, un zumbido. Siempre es dura', ex('жена́', 'una esposa')),
          S('new', 'Ш ш', 'ша', 'sh', 'Ш es sh, como para pedir silencio, con la lengua hacia atrás. Siempre es dura', ex('шко́ла', 'una escuela')),
          S('new', 'Щ щ', 'ща', 'shch', 'Щ es una sh larga y suave, con la lengua más adelante, casi sonriendo', ex('борщ', 'borsch')),
          S('new', 'Ч ч', 'че', 'ch', 'Ч es ch, como en chico, siempre suave', ex('чай', 'té')),
          S('new', 'Ц ц', 'цэ', 'ts', 'Ц es ts, como en pizza', ex('цирк', 'un circo')),
          S('new', 'Й й', 'и кра́ткое', 'y', 'Й es una i corta, la y de hoy. Nunca forma una sílaba sola', ex('мой', 'mi, mío')),
        ],
      },
      {
        key: 'vowels', title: 'Letras 5 · ы, э y las vocales con y',
        items: [
          S('vowel', 'Ы ы', 'ы', 'y', 'Ы no existe en español: di i con la lengua hacia atrás, como si fueras a decir u pero sin redondear los labios', ex('ты', 'tú')),
          S('vowel', 'Э э', 'э', 'e', 'Э es e, como en eso, sin volver suave la consonante de antes', ex('э́то', 'esto, es')),
          S('soft', 'Я я', 'я', 'ya', 'Я es ya, como en ya; después de una consonante la vuelve suave', ex('я́блоко', 'una manzana')),
          S('soft', 'Ю ю', 'ю', 'yu', 'Ю es yu, como en yuca', ex('юг', 'el sur')),
          S('soft', 'Ё ё', 'ё', 'yo', 'Ё es yo, como en yo, y siempre lleva el acento. Muchas veces se escribe е, pero se sigue diciendo yo', ex('ёлка', 'un abeto')),
        ],
      },
      {
        key: 'signs', title: 'Letras 6 · Los signos',
        items: [
          S('sign', 'Ь ь', 'мя́гкий знак', 'suave', 'Ь, el signo suave, no suena. Vuelve suave la consonante de antes: брат, un hermano, y брать, tomar', ex('мать', 'una madre')),
          S('sign', 'Ъ ъ', 'твёрдый знак', 'duro', 'Ъ, el signo duro, no suena. Separa una consonante de la vocal con y que sigue: с, luego ъ, luego ешь', ex('съешь', 'cómetelo todo')),
        ],
      },
    ],
  };

  // The names and the examples in Latin letters come from app/lang.js.
  for (const g of window.LETTERS.groups) for (const it of g.items) {
    it.rom = it.rom || window.LANG.romanize(it.name);
    if (it.example && !it.example.rom) it.example.rom = window.LANG.romanize(it.example.th);
  }
})();
