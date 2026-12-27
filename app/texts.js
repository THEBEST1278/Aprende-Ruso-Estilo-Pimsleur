// Short texts to read (Letters › Read › Short texts): signs, messages and a story, from words of the course.
// after: the unit that has most of its words. voice: who reads it ('male', 'female'; null: the learner's own voice).
//   lines: [ruso, pronunciation guide, meaning]   (guide: null, from app/lang.js at the end of this file)
//   questions: [question, right answer, wrong, wrong]; a number stands for that line of the text (0: the first)
window.TEXTS = [
  { key: "signs", level: "A1", after: "directions", voice: null, title: "Letreros en la calle", kind: "Letreros", lines: [
    ["откры́то", null, "Abierto"],
    ["сего́дня закры́то", null, "Cerrado hoy"],
    ["вы́ход", null, "Salida"],
    ["туале́т", null, "Baño"],
    ["апте́ка", null, "Farmacia"],
  ], questions: [
    ["¿Qué letrero indica por dónde salir?", 2, 0, 4],
    ["Te duele la cabeza. ¿Qué letrero buscas?", 4, 3, 2],
    ["¿Cuál te dice que vuelvas mañana?", 1, 0, 3],
  ] },
  { key: "hello-note", level: "A1", after: "about-you", voice: "female", title: "Anna se presenta", kind: "Una presentación", lines: [
    ["здра́вствуйте! меня́ зову́т А́нна.", null, "¡Hola! Me llamo Anna."],
    ["я живу́ в Москве́.", null, "Vivo en Moscú."],
    ["мне три́дцать лет, и я учи́тельница.", null, "Tengo treinta años y soy maestra."],
    ["я за́мужем, и у меня́ дво́е дете́й.", null, "Estoy casada y tengo dos hijos."],
    ["я люблю́ му́зыку.", null, "Me gusta la música."],
  ], questions: [
    ["¿Cuántos años tiene Anna?", "Treinta", "Veinte", "Cincuenta"],
    ["¿En qué trabaja?", "Es maestra", "Es doctora", "Es estudiante"],
    ["¿Cuántos hijos tiene?", "Dos", "Uno", "Tres"],
  ] },
  { key: "late-friend", level: "A1", after: "telling-time", voice: "male", title: "Un amigo que llega tarde", kind: "Un mensaje", lines: [
    ["приве́т! извини́, я опозда́л.", null, "¡Hola! Perdón, voy tarde."],
    ["идёт си́льный дождь.", null, "Está lloviendo mucho."],
    ["я в авто́бусе.", null, "Estoy en el autobús."],
    ["че́рез де́сять мину́т я бу́ду в кафе́.", null, "Llego al café en diez minutos."],
    ["я о́чень го́лоден! до встре́чи!", null, "¡Tengo mucha hambre! ¡Nos vemos pronto!"],
  ], questions: [
    ["¿Qué tiempo hace?", "Está lloviendo", "Hace sol", "Está nevando"],
    ["¿Cómo viene tu amigo?", "En autobús", "En tren", "A pie"],
    ["¿Dónde se van a ver?", "En el café", "En la estación", "En el hotel"],
  ] },
  { key: "shopping-list", level: "A1", after: "market", voice: "female", title: "La lista de compras", kind: "Una nota", lines: [
    ["сходи́ на ры́нок, пожа́луйста.", null, "Por favor, ve al mercado."],
    ["нам нужны́ хлеб, молоко́ и я́йца.", null, "Necesitamos pan, leche y huevos."],
    ["и килогра́мм помидо́ров.", null, "Y un kilo de tomates."],
    ["не покупа́й ры́бу: э́то сли́шком до́рого.", null, "No compres pescado: es demasiado caro."],
    ["спаси́бо! уви́димся ве́чером.", null, "¡Gracias! Nos vemos esta noche."],
  ], questions: [
    ["¿Cuántos tomates tienes que comprar?", "Un kilo", "Medio kilo", "Dos kilos"],
    ["¿Qué no debes comprar?", "Pescado", "Huevos", "Pan"],
    ["¿Cuándo se van a ver?", "Esta noche", "Mañana", "El domingo"],
  ] },
  { key: "trip-message", level: "A2", after: "past", voice: "female", title: "Un mensaje desde Kazán", kind: "Un mensaje", lines: [
    ["приве́т! я сейча́с в Каза́ни.", null, "¡Hola! Ahora estoy en Kazán."],
    ["я здесь впервы́е, и здесь о́чень краси́во.", null, "Es mi primera vez aquí, y es muy bonito."],
    ["вчера́ я ходи́ла в музе́й.", null, "Ayer fui al museo."],
    ["еда́ о́чень вку́сная, и э́то дёшево.", null, "La comida es muy buena y es barata."],
    ["за́втра бу́дет дождь, поэ́тому я бу́ду в гости́нице.", null, "Mañana va a llover, así que me quedo en el hotel."],
    ["я скуча́ю по тебе́!", null, "¡Te extraño!"],
  ], questions: [
    ["¿Qué hizo ayer tu amiga?", "Fue al museo", "Fue al mercado", "Fue a la playa"],
    ["¿Cómo es la comida?", "Buena y barata", "Buena pero cara", "No muy buena"],
    ["¿Por qué se queda mañana en el hotel?", "Va a llover", "Va a hacer mucho calor", "El museo está cerrado"],
  ] },
  { key: "get-well", level: "A2", after: "health", voice: "female", title: "Un mensaje de la abuela", kind: "Un mensaje", lines: [
    ["здра́вствуй, {>дорого́й|дорога́я}! как ты сего́дня?", null, "¡Hola, mi amor! ¿Cómo estás hoy?"],
    ["ма́ма говори́т, что у тебя́ температу́ра.", null, "Tu mamá dice que tienes fiebre."],
    ["пей чай и мно́го спи.", null, "Toma té y duerme mucho."],
    ["не ходи́ за́втра на рабо́ту.", null, "No vayas al trabajo mañana."],
    ["я молю́сь за тебя́.", null, "Estoy orando por ti."],
    ["выздора́вливай! храни́ тебя́ Бог!", null, "Que te mejores pronto. ¡Dios te bendiga!"],
  ], questions: [
    ["¿Qué dice mamá?", "Que tienes fiebre", "Que te duele la cabeza", "Que llegas tarde"],
    ["¿Qué debes tomar?", "Té", "Café", "Leche"],
    ["¿Qué no debes hacer mañana?", "Ir al trabajo", "Dormir mucho", "Tomar té"],
  ] },
  { key: "lost-wallet", level: "A2", after: "story", voice: null, title: "La billetera perdida", kind: "Un cuento", lines: [
    ["одна́жды О́льга пошла́ на ры́нок.", null, "Un día, Olga fue al mercado."],
    ["вдруг она́ сказа́ла: \"где мой кошелёк?\"", null, "De repente dijo: «¿Dónde está mi billetera?»."],
    ["она́ о́чень волнова́лась.", null, "Estaba muy preocupada."],
    ["мужчи́на сказа́л: \"э́то ваш кошелёк?\"", null, "Un hombre dijo: «¿Esta es tu billetera?»."],
    ["\"да! спаси́бо!\" сказа́ла О́льга.", null, "«¡Sí! ¡Gracias!», dijo Olga."],
    ["в конце́ она́ была́ сча́стлива. \"сла́ва Бо́гу!\"", null, "Al final estaba feliz. «¡Gracias a Dios!»."],
  ], questions: [
    ["¿Adónde fue Olga?", "Al mercado", "Al banco", "Al hotel"],
    ["¿Qué le faltaba?", "La billetera", "El teléfono", "La llave"],
    ["¿Quién la tenía?", "Un hombre", "Una amiga", "Su esposo"],
  ] },
];
for (const t of window.TEXTS) for (const l of t.lines) if (!l[1]) l[1] = window.LANG.romanize(l[0]);
