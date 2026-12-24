// De dónde vienen las palabras: se ve al tocar una palabra en el texto que se ilumina (subrayado punteado).
//   en:    lo que quiere decir la palabra entera
//   parts: sus piezas: [ruso, guía, lo que quiere decir la pieza sola]
//   note:  opcional; la historia detrás, u otras palabras hechas igual
// Las claves son las palabras como salen en el curso, en minúscula y con su acento. Son las historias que
// cuentan los maestros de ruso; de algunas, los expertos conocen una más antigua y complicada. Un hablante
// nativo debe revisar cada entrada (docs/REVIEW.md).
window.ETYMOLOGY = {
  'здра́вствуйте': { en: 'hola (cortés)', parts: [['здра́вствовать', null, 'tener salud'], ['-те', null, '(cortés, a usted)']], note: 'Literalmente: ¡que tenga salud! La misma raíz de здоро́вье, salud, y здо́рово, genial.' },
  'спаси́бо': { en: 'gracias', parts: [['спаси́', null, '¡salva!'], ['Бог', null, 'Dios']], note: 'De спаси́ Бог, que Dios te salve: la г del final se fue perdiendo con los siglos.' },
  'пожа́луйста': { en: 'por favor; de nada', parts: [['пожа́луй', null, 'tenga la bondad, conceda'], ['-ста', null, '(una vieja terminación cortés)']], note: 'El -ста es lo que queda de una vieja palabra cortés, су́дарь, señor.' },
  'свида́ния': { en: 'un encuentro, volver a verse', parts: [['с-', null, 'juntos'], ['вид', null, 'ver'], ['-а́ние', null, '(hace un sustantivo)']], note: 'До свида́ния: hasta vernos, como hasta la vista. вид está también en ви́деть, ver, y уви́димся, nos vemos.' },
  'приве́т': { en: 'hola, un saludo', parts: [['при-', null, 'hacia'], ['вет', null, 'una palabra, un mensaje (antiguo)']], note: 'Un saludo enviado a alguien. Переда́йте приве́т: salúdelo (de mi parte).' },
  'вы́ход': { en: 'una salida', parts: [['вы-', null, 'fuera'], ['ход', null, 'ir']], note: 'El ir hacia fuera. вход, una entrada, es el ir hacia dentro. Busca las dos en los letreros de cualquier estación.' },
  'вокза́л': { en: 'una estación de tren', parts: [['Во́ксхолл', 'Vóksholl', 'Vauxhall, un jardín de paseo en Londres']], note: 'En 1838 el primer tren ruso llegaba a una sala de conciertos en Pávlovsk que se llamaba como los jardines Vauxhall de Londres; el nombre se le quedó a la estación, y luego a todas.' },
  'воскресе́нье': { en: 'domingo', parts: [['воскресе́ние', null, 'resurrección']], note: 'El día en que Cristo resucitó. Христо́с воскре́с: Cristo ha resucitado. Domingo también viene de la fe: el día del Señor.' },
  'понеде́льник': { en: 'lunes', parts: [['по', null, 'después'], ['неде́ля', null, 'una semana (antes: domingo, el día de no hacer nada)']], note: 'El día después del domingo. неде́ля antes era el domingo, de не де́лать, no trabajar; luego pasó a ser toda la semana.' },
  'вто́рник': { en: 'martes', parts: [['второ́й', null, 'segundo']], note: 'El segundo día.' },
  'среда́': { en: 'miércoles', parts: [['среда́', null, 'el medio']], note: 'La mitad de la semana. La misma raíz de сре́дний, medio, y среди́, entre.' },
  'четве́рг': { en: 'jueves', parts: [['четвёртый', null, 'cuarto']], note: 'El cuarto día.' },
  'пя́тница': { en: 'viernes', parts: [['пять', null, 'cinco']], note: 'El quinto día.' },
  'суббо́та': { en: 'sábado', parts: [['суббо́та', null, 'el sábado, día de descanso']], note: 'Del hebreo shabbat, por el griego. ¡La misma palabra que sábado!' },
  'за́втрак': { en: 'desayuno', parts: [['за́втра', null, 'mañana (antes: en la mañana)']], note: 'за́втра antes quería decir en la mañana: за у́тра. El desayuno es la comida de la mañana.' },
  'за́втра': { en: 'mañana (el día siguiente)', parts: [['за', null, 'tras, para'], ['у́тро', null, 'la mañana']], note: 'Para la mañana: cuando llegue la próxima. En español mañana también es las dos cosas.' },
  'сего́дня': { en: 'hoy', parts: [['сего́', null, 'de este (antiguo)'], ['дня', null, 'del día']], note: 'De este día. La г se dice v, como en todos los -ого. Hoy viene de lo mismo en latín: hoc die, en este día.' },
  'вчера́': { en: 'ayer', parts: [['в-', null, 'en'], ['ве́чер', null, 'la tarde, la noche']], note: 'Antes: en la tarde, la tarde anterior.' },
  'апте́ка': { en: 'una farmacia', parts: [['апте́ка', null, 'del griego apothḗkē, almacén']] },
  'больни́ца': { en: 'un hospital', parts: [['боль', null, 'dolor'], ['-ни́ца', null, 'un lugar']], note: 'Un lugar para los enfermos. боле́ть, estar enfermo; боли́т, duele.' },
  'лека́рство': { en: 'medicina', parts: [['ле́карь', null, 'un curandero (antiguo)'], ['-ство', null, '(hace un sustantivo)']] },
  'врач': { en: 'un médico', parts: [['врать', null, 'hablar (antes); hoy: mentir']], note: 'Antes un médico era quien decía conjuros. Hoy врать quiere decir mentir: a los rusos les divierte el chiste.' },
  'пра́здник': { en: 'una fiesta, un día festivo', parts: [['пра́здный', null, 'ocioso, vacío']], note: 'Un día vacío, sin trabajo.' },
  'споко́йной': { en: 'tranquila (como en buenas noches)', parts: [['с-', null, 'con'], ['поко́й', null, 'descanso, paz']], note: 'Споко́йной но́чи: (le deseo) una noche tranquila.' },
  'самолёт': { en: 'un avión', parts: [['сам', null, 'solo, por sí mismo'], ['лёт', null, 'vuelo']], note: 'Lo que vuela solo, como la alfombra mágica de los cuentos: ковёр-самолёт.' },
  'парохо́д': { en: 'un barco de vapor', parts: [['пар', null, 'vapor'], ['ход', null, 'andar']], note: 'Lo que anda con vapor.' },
  'метро́': { en: 'el metro', parts: [['метрополите́н', null, 'el (tren) metropolitano, del francés']] },
  'магази́н': { en: 'una tienda', parts: [['магази́н', null, 'del francés magasin, almacén']], note: 'Del francés, que la tomó del árabe májzan, almacén. En español de ahí mismo sale almacén.' },
  'неде́ля': { en: 'una semana', parts: [['не', null, 'no'], ['де́лать', null, 'hacer, trabajar']], note: 'Antes el día de no trabajar, el domingo; luego la semana.' },
  'Росси́и': { en: 'Rusia (en Rusia)', parts: [['Росси́я', null, 'Rusia, del griego Rhōsía'], ['Русь', null, 'Rus, el nombre antiguo']], note: 'ру́сский, ruso, también viene de Русь.' },
  'Москва́': { en: 'Moscú', parts: [['Москва́', null, 'el río Moscova']], note: 'La ciudad se llama como su río; de dónde viene el nombre del río, nadie lo sabe con seguridad.' },
  'сто́лик': { en: 'una mesita', parts: [['стол', null, 'una mesa'], ['-ик', null, 'pequeño']], note: 'стол, una mesa; сто́лик, una mesita (en un café). столи́ца, una capital, es donde estaba el trono, la mesa principal.' },
  'ба́бушка': { en: 'una abuela', parts: [['ба́ба', null, 'una mujer (antiguo)'], ['-у́шка', null, 'querida, pequeña']], note: 'Viejita querida. Де́душка, abuelo, es el дед querido.' },
  'де́душка': { en: 'un abuelo', parts: [['дед', null, 'abuelo, viejo'], ['-у́шка', null, 'querido, pequeño']] },
  'хорошо́': { en: 'bien, bueno', parts: [['хоро́ший', null, 'bueno']], note: 'Muchos adverbios terminan en -о: хорошо́, bien; пло́хо, mal; бы́стро, rápido (de donde quizá viene el café bistró).' },
  'вку́сно': { en: 'rico, sabroso', parts: [['вкус', null, 'gusto, sabor'], ['-но', null, '(cómo es)']] },
  'би́блия': { en: 'la Biblia', parts: [['би́блия', null, 'del griego biblía: los libros']] },
  'Христо́с': { en: 'Cristo', parts: [['Христо́с', null, 'del griego Christós: el ungido']] },
};

// Families of words that share a root: once you know it, you can guess the word.
window.ROOTS = [
  { root: 'ход', en: 'ir (a pie)', note: 'Los pedacitos de adelante dicen hacia dónde: вы-, fuera; в-, dentro; при-, llegar; у-, irse.', words: [['вы́ход', null, 'una salida'], ['вход', null, 'una entrada'], ['ходи́ть', null, 'caminar, ir'], ['пешехо́д', null, 'un peatón']] },
  { root: 'вод', en: 'agua', words: [['вода́', null, 'agua'], ['водопа́д', null, 'una cascada: caída de agua'], ['во́дка', null, 'vodka: agüita']] },
  { root: 'го́вор', en: 'hablar', words: [['говори́ть', null, 'hablar'], ['разгово́р', null, 'una conversación'], ['догово́р', null, 'un acuerdo'], ['договори́лись', null, '¡trato hecho!']] },
  { root: 'пис', en: 'escribir', words: [['писа́ть', null, 'escribir'], ['напиши́те', null, '¡escriba!'], ['письмо́', null, 'una carta'], ['писа́тель', null, 'un escritor']] },
  { root: 'вид', en: 'ver', words: [['ви́деть', null, 'ver'], ['свида́ние', null, 'un encuentro, una cita'], ['уви́димся', null, 'nos vemos'], ['телеви́зор', null, 'una televisión']] },
  { root: 'рабо́т', en: 'trabajo', words: [['рабо́та', null, 'trabajo, empleo'], ['рабо́тать', null, 'trabajar'], ['безрабо́тный', null, 'desempleado: sin trabajo']] },
  { root: 'люб', en: 'amor', words: [['люби́ть', null, 'amar, gustar'], ['любо́вь', null, 'amor'], ['люби́мый', null, 'favorito, amado']] },
  { root: 'нед', en: 'una semana', note: 'De не де́лать, no trabajar.', words: [['неде́ля', null, 'una semana'], ['понеде́льник', null, 'lunes: después del domingo']] },
  { root: 'здрав', en: 'salud', words: [['здра́вствуйте', null, 'hola: que tenga salud'], ['здоро́вье', null, 'salud'], ['здо́рово', null, '¡genial!']] },
];

// The transliteration comes from app/lang.js (romanize).
for (const e of Object.values(window.ETYMOLOGY)) for (const p of e.parts) if (!p[1]) p[1] = window.LANG.romanize(p[0]);
for (const r of window.ROOTS) for (const w of r.words) if (!w[1]) w[1] = window.LANG.romanize(w[0]);
