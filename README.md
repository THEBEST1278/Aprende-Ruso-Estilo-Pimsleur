# Aprende ruso de oído

*Ру́сский на слух*

Un curso de **ruso** (el estándar de todos los días, con el вы de cortesía) gratis, explicado en español, que se
aprende **escuchando y hablando, sin tener que leer al principio**. Funciona como Pimsleur y Anki juntos. El
narrador habla español; las voces hablan ruso. En ruso ninguna regla dice qué sílaba es la fuerte, y los libros no
lo escriben, así que **cada palabra del curso lleva su acento marcado** y se entrena desde la primera semana.

Está hecho a partir de [Learn Thai by Ear](https://github.com/newhopelaw/learn-thai) de NewhopeLaw: el mismo
método y el mismo motor.

## Cómo usarlo

1. **Cada día: Palabras.** Toca Empezar. Unos 15 minutos.
2. **Después de cada unidad: Conversar.** Su lección pone las palabras en una conversación. Sin manos,
   de 20 a 30 minutos.
3. **Desde la segunda semana: Letras.** El alfabeto cirílico, unos minutos al día.
4. **Unos minutos, cuando puedas: Escuchar › Oye el acento y Sonidos difíciles.**

La tarjeta **Hoy** en Palabras siempre dice qué sigue. Ver [docs/FIRST-MONTH.md](docs/FIRST-MONTH.md).

## La pronunciación

- **El acento marcado en todo:** за́мок es un castillo, замо́к un candado. La ё siempre es fuerte.
- **Una guía en letras latinas** hecha para quien habla español: *joroshó*, *zdrástvuyte*. La х se escribe *j*.
- **Letras › Acento:** la tabla del acento, doce pares que solo cambian en eso, y los sonidos que no se dicen
  como se escriben: la о sin acento es *a* (молоко́, *ma-la-KO*), -ого es *-ovo*, хлеб es *jlep*.
- **Letras › Sonidos:** las 33 letras en 6 grupos, cada una comparada con el español.
- **Escuchar › Oye el acento:** ¿cuál sílaba es la fuerte?
- **Escuchar › Sonidos difíciles:** ы o и, dura o suave, ж o ш, х o к, р o л.
- **Toca cualquier palabra** en el texto que se ilumina: la tarjeta la separa en sílabas y dice qué significa.

## El método

- **Palabras** son tarjetas de audio con repaso espaciado. Cada frase tiene dos tarjetas: *¿Qué significa?*
  (ruso → español, entrena el oído) y *¿Cómo se dice…?* (español → ruso, entrena la boca).
- **Conversar** es una lección al estilo Pimsleur para cada unidad, alrededor de una conversación entre
  Iván y Anna ([app/dialogues.js](app/dialogues.js)).
- **Canciones:** un canto del acento, *Kalinka*, una rima para contar y el Salmo 23.
- **Familias de palabras:** las que comparten una raíz: вы́ход, вход, пешехо́д.

### Las voces

Las voces son las voces neuronales de Microsoft, Dmitry (aquí Iván) y Svetlana (Anna), hechas con
[edge-tts](https://github.com/rany2/edge-tts) (`tools/generate_audio.py`). El narrador en español es la voz del
navegador. Las grabaciones de un hablante nativo reemplazan a las voces de computadora frase por frase: se
graban en [record.html](record.html), con los pasos de [docs/RECORDING-GUIDE.md](docs/RECORDING-GUIDE.md).

## Estado

- **40 unidades (A1 y A2)**: 503 frases, 36 conversaciones, frases nuevas para escuchar, 4 canciones.
- Cada frase debe revisarla un hablante nativo: [docs/REVIEW.md](docs/REVIEW.md).

## Cómo está organizado

```
index.html              la app
app/lang.js             lo que el motor necesita saber del ruso
app/course.js           el curso: unidades y frases  ← aquí se agrega material
app/dialogues.js        una conversación para cada unidad
app/lexicon.js          el significado de cada palabra, para la tarjeta de la palabra
app/letters.js          el alfabeto, para la pestaña Letras
app/tones.js            la página Acento, y los pares de Sonidos difíciles
app/drills.js           frases nuevas para Escuchar › Frases nuevas
app/texts.js            short texts to read, with questions (Letters › Read)
app/write.js             the letters to write by hand (Letters › Write); licences in docs/licenses
app/trace.js             the pad they are written on, and how it checks them (tools/check_write.js)
app/etymology.js        de qué está hecha cada palabra, y las familias
app/songs.js            las canciones
app/app.js              el motor (del curso de tailandés), en español
audio/male, audio/female    las voces de computadora (tools/generate_audio.py)
audio/native            las grabaciones de un hablante nativo (tools/add_native.py)
worker/                 la sincronización entre dispositivos (un Cloudflare Worker)
```

### Agregar frases

Agrega un item a una unidad de `app/course.js`:

```js
I('thirsty', 'tengo sed (quiero beber)', 'Я хочу́ пить.'),
```

Y luego:

```sh
pip install edge-tts
node tools/check_course.js          # errores: palabras sin acento, repetidas, sin significado
python3 tools/generate_audio.py     # las voces para cada frase nueva
node tools/recording_list.js        # las listas para grabar
sh tools/bump.sh                    # versión nueva, para que las apps instaladas se actualicen
```

## Mazo de Anki

Todo el curso (menos las canciones) es también un mazo de Anki, con submazos para las unidades, los sonidos,
las conversaciones, las frases nuevas y las familias de palabras, y las mismas grabaciones (la de un hablante
nativo donde la hay). `.github/workflows/anki.yml` lo vuelve a crear cada vez que cambian el curso o sus audios
y lo adjunta a la [versión anki](../../releases/tag/anki); la pestaña Ayuda tiene el enlace. Para crearlo tú
mismo: `pip install genanki && python tools/make_anki.py`.

## Publicar

La app son archivos estáticos: no hay nada que compilar. Con **GitHub Pages**: **Settings › Pages**,
**Deploy from a branch**, rama `main`, carpeta `/ (root)`. La sincronización entre dispositivos corre en
un Cloudflare Worker (`worker/`), en la dirección `syncUrl` de `app/lang.js`.

## Licencia

CC BY-SA 4.0, como el curso de tailandés del que viene. Ver [LICENSE](LICENSE).
