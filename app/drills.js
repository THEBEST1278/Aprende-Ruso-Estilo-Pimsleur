// Frases nuevas para Escuchar › Frases nuevas: cosas que el estudiante nunca ha oído, hechas solo con
// palabras que ya conoce. Un grupo por unidad, que se abre cuando se aprendieron sus palabras. Las frases
// de un grupo se parecen a propósito: las respuestas falsas de una son los significados de las otras.
//   [ruso, significado]   (la guía de pronunciación sale de app/lang.js, al final de este archivo)
// node tools/check_course.js también las revisa.
(() => {
const S = (unit, ...items) => ({ unit, items: items.map(([th, en]) => [th, null, en]) });
window.SENTENCES = [
  S('greetings', ['До́брый ве́чер! Как дела́?', '¡Buenas noches! ¿Cómo está?'], ['Спаси́бо, хорошо́.', 'Gracias, bien.'], ['Приве́т! Пока́!', '¡Hola! ¡Chao!'], ['Споко́йной но́чи, ма́ма.', 'Buenas noches, mamá.']),
  S('getting-by', ['Я не говорю́ по-испа́нски.', 'No hablo español.'], ['Вы понима́ете?', '¿Entiende?'], ['Повтори́те ме́дленнее.', 'Repita más despacio.'], ['Я не зна́ю, что э́то.', 'No sé qué es esto.']),
  S('numbers', ['Мне два́дцать лет.', 'Tengo veinte años.'], ['Три и четы́ре — семь.', 'Tres y cuatro son siete.'], ['Сто оди́н.', 'Ciento uno.'], ['Ско́лько? Пять?', '¿Cuántos? ¿Cinco?']),
  S('money', ['Э́то сто́ит сто рубле́й.', 'Cuesta cien rublos.'], ['Э́то о́чень дёшево!', '¡Es muy barato!'], ['Мо́жно нали́чными?', '¿Puedo pagar en efectivo?'], ['Паке́т не ну́жен.', 'No necesito bolsa.']),
  S('want-have-can', ['Я не хочу́ есть.', 'No tengo hambre.'], ['У вас есть чай?', '¿Tiene té?'], ['Мне нужна́ вода́.', 'Necesito agua.'], ['Мо́жно здесь?', '¿Se puede aquí?']),
  S('question-words', ['Куда́ вы е́дете?', '¿Adónde va (en transporte)?'], ['Кто там?', '¿Quién anda ahí?'], ['Почему́ вы здесь?', '¿Por qué está usted aquí?'], ['Отку́да э́то?', '¿De dónde es esto?']),
  S('cafe', ['Два ко́фе, пожа́луйста.', 'Dos cafés, por favor.'], ['Чай с молоко́м.', 'Té con leche.'], ['Ко́фе с собо́й.', 'Un café para llevar.'], ['Вода́ с га́зом.', 'Agua con gas.']),
  S('food', ['Я люблю́ ры́бу.', 'Me encanta el pescado.'], ['Я не ем ку́рицу.', 'No como pollo.'], ['Э́тот суп о́чень вку́сный!', '¡Esta sopa está muy rica!'], ['Хлеб, пожа́луйста.', 'Pan, por favor.']),
  S('market', ['Есть друго́й разме́р?', '¿Hay otra talla?'], ['Мо́жно посмотре́ть э́то?', '¿Puedo ver esto?'], ['Где здесь ры́нок?', '¿Dónde está el mercado?'], ['Я возьму́ два.', 'Me llevo dos.']),
  S('directions', ['Банк напра́во.', 'El banco está a la derecha.'], ['Иди́те нале́во, пото́м пря́мо.', 'Vaya a la izquierda y luego derecho.'], ['Э́то о́чень далеко́.', 'Está muy lejos.'], ['Метро́ ря́дом.', 'El metro está al lado.']),
  S('transport', ['Я е́ду на авто́бусе.', 'Voy en autobús.'], ['Два биле́та, пожа́луйста.', 'Dos boletos, por favor.'], ['Где остано́вка?', '¿Dónde está la parada?'], ['Мне ну́жно такси́.', 'Necesito un taxi.']),
  S('airport', ['Я из Росси́и.', 'Soy de Rusia.'], ['На одну́ неде́лю.', 'Por una semana.'], ['Где вы́ход?', '¿Dónde está la salida?'], ['Э́то мой бага́ж.', 'Este es mi equipaje.']),
  S('hotel', ['У меня́ нет ключа́.', 'No tengo llave.'], ['За́втрак в во́семь.', 'El desayuno es a las ocho.'], ['Но́мер на две но́чи.', 'Una habitación por dos noches.'], ['Вай-фа́й не рабо́тает.', 'El wifi no funciona.']),
  S('about-you', ['Я живу́ в Петербу́рге.', 'Vivo en San Petersburgo.'], ['Вы студе́нт?', '¿Es usted estudiante?'], ['Мне со́рок лет.', 'Tengo cuarenta años.'], ['Я учу́ испа́нский.', 'Estoy aprendiendo español.']),
  S('family', ['У меня́ есть сестра́.', 'Tengo una hermana.'], ['Мой па́па врач.', 'Mi papá es médico.'], ['Э́то ваш сын?', '¿Es su hijo?'], ['У меня́ нет дете́й.', 'No tengo hijos.']),
  S('free-time', ['Я люблю́ му́зыку.', 'Me encanta la música.'], ['Вы лю́бите спорт?', '¿Le gusta el deporte?'], ['Дава́йте пойдём в парк.', 'Vamos al parque.'], ['В суббо́ту я {за́нят|занята́}.', 'El sábado estoy {ocupado|ocupada}.']),
  S('days', ['За́втра воскресе́нье.', 'Mañana es domingo.'], ['Я рабо́таю ка́ждый день.', 'Trabajo todos los días.'], ['Вчера́ была́ среда́.', 'Ayer fue miércoles.'], ['В пя́тницу я до́ма.', 'El viernes estoy en casa.']),
  S('telling-time', ['Сейча́с пять часо́в.', 'Ahora son las cinco.'], ['Дава́йте в де́вять.', 'Mejor a las nueve.'], ['Че́рез де́сять мину́т.', 'En diez minutos.'], ['Магази́н откры́т до восьми́.', 'La tienda está abierta hasta las ocho.']),
  S('weather', ['Сего́дня о́чень хо́лодно.', 'Hoy hace mucho frío.'], ['За́втра бу́дет снег.', 'Mañana va a nevar.'], ['Я люблю́ о́сень.', 'Me encanta el otoño.'], ['Ле́том жа́рко.', 'En verano hace calor.']),
  S('feelings', ['Мне о́чень ску́чно.', 'Estoy muy {aburrido|aburrida}.'], ['Вы уста́ли?', '¿Está {>cansado|cansada}?'], ['Я о́чень {рад|ра́да}.', 'Estoy muy {contento|contenta}.'], ['Не волну́йтесь, всё хорошо́.', 'No se preocupe, todo está bien.']),
  S('health', ['У меня́ боли́т рука́.', 'Me duele el brazo.'], ['Где апте́ка?', '¿Dónde está la farmacia?'], ['Мне ну́жно лека́рство.', 'Necesito medicina.'], ['У вас температу́ра?', '¿Tiene fiebre?']),
  S('phone', ['Позвони́те мне за́втра.', 'Llámeme mañana.'], ['Како́й у вас телефо́н?', '¿Cuál es su teléfono?'], ['Я вам напишу́.', 'Yo le escribo.'], ['Вас хорошо́ слы́шно.', 'Lo oigo bien.']),
  S('city', ['Где музе́й?', '¿Dónde está el museo?'], ['Э́то о́чень краси́вая у́лица.', 'Es una calle muy bonita.'], ['Це́рковь в це́нтре го́рода.', 'La iglesia está en el centro de la ciudad.'], ['В па́рке мно́го люде́й.', 'En el parque hay mucha gente.']),
  S('faith', ['Бог лю́бит нас.', 'Dios nos ama.'], ['Я чита́ю Би́блию.', 'Leo la Biblia.'], ['Мы мо́лимся ка́ждый день.', 'Oramos todos los días.'], ['Мир вам и ва́шей семье́.', 'Paz a usted y a su familia.']),
  S('reactions', ['Коне́чно, мо́жно!', '¡Claro que se puede!'], ['Э́то пра́вда?', '¿Es verdad?'], ['Как здо́рово!', '¡Qué genial!'], ['Поня́тно, спаси́бо.', 'Ya entiendo, gracias.']),
  S('home', ['Сади́тесь, хоти́те ко́фе?', 'Siéntese, ¿quiere café?'], ['Где ку́хня?', '¿Dónde está la cocina?'], ['Нам пора́.', 'Ya nos tenemos que ir.'], ['Э́то для вас.', 'Esto es para usted.']),
  S('problems', ['Я {потеря́л|потеря́ла} телефо́н.', 'Perdí el teléfono.'], ['Позвони́те в поли́цию!', '¡Llame a la policía!'], ['Телефо́н не рабо́тает.', 'El teléfono no funciona.'], ['Всё хорошо́?', '¿Todo bien?']),
  S('opinions', ['Э́то о́чень ва́жно.', 'Es muy importante.'], ['Я ду́маю, э́то тру́дно.', 'Pienso que es difícil.'], ['Вы согла́сны?', '¿Está de acuerdo?'], ['Мне не нра́вится э́тот го́род.', 'No me gusta esta ciudad.']),
  S('work', ['Я рабо́таю в о́фисе.', 'Trabajo en una oficina.'], ['Мой нача́льник о́чень хоро́ший.', 'Mi jefe es muy bueno.'], ['За́втра у меня́ совеща́ние.', 'Mañana tengo una junta.'], ['Я в о́тпуске.', 'Estoy de vacaciones.']),
  S('describing', ['Э́то но́вый дом.', 'Es una casa nueva.'], ['Го́род о́чень ста́рый.', 'La ciudad es muy vieja.'], ['Здесь сли́шком гро́мко.', 'Aquí hay demasiado ruido.'], ['Ма́ленький, но краси́вый.', 'Pequeño, pero bonito.']),
  S('past', ['Вчера́ я {чита́л|чита́ла} кни́гу.', 'Ayer leí un libro.'], ['Мы бы́ли в па́рке.', 'Estuvimos en el parque.'], ['Бы́ло о́чень хо́лодно.', 'Hizo mucho frío.'], ['Что вы купи́ли?', '¿Qué compró?']),
  S('future', ['За́втра я бу́ду до́ма.', 'Mañana voy a estar en casa.'], ['Мы пое́дем в Сиби́рь.', 'Vamos a ir a Siberia.'], ['Я бу́ду учи́ть ру́сский.', 'Voy a aprender ruso.'], ['Что бу́дет за́втра?', '¿Qué va a pasar mañana?']),
  S('doing-now', ['Я сейча́с иду́ в магази́н.', 'Ahora voy a la tienda.'], ['Ма́ма гото́вит обе́д.', 'Mamá está haciendo la comida.'], ['Что он де́лает?', '¿Qué está haciendo él?'], ['Мы ждём авто́бус.', 'Estamos esperando el autobús.']),
  S('comparing', ['Чай доро́же, чем вода́.', 'El té es más caro que el agua.'], ['Сего́дня лу́чше, чем вчера́.', 'Hoy está mejor que ayer.'], ['Э́то са́мый большо́й го́род.', 'Es la ciudad más grande.'], ['Мне ну́жно ме́ньше.', 'Necesito menos.']),
  S('connectors', ['Чай и́ли ко́фе?', '¿Té o café?'], ['Я до́ма, потому́ что идёт дождь.', 'Estoy en casa porque está lloviendo.'], ['Е́сли мо́жно, за́втра.', 'Si se puede, mañana.'], ['Он то́же здесь.', 'Él también está aquí.']),
  S('story', ['Одна́жды я {е́здил|е́здила} в Москву́.', 'Una vez fui a Moscú.'], ['Пото́м мы пошли́ в кино́.', 'Luego fuimos al cine.'], ['Вдруг пошёл дождь.', 'De repente empezó a llover.'], ['Э́то бы́ло о́чень давно́.', 'Eso fue hace muchísimo tiempo.']),
];

// The transliteration comes from app/lang.js (romanize).
for (const set of window.SENTENCES) for (const it of set.items) if (!it[1]) it[1] = window.LANG.romanize(it[0]);
})();
