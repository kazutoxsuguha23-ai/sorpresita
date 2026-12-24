/* ===========================================================
   CONFIGURACIÓN Y CONTENIDO — ÚNICO ARCHIVO QUE NECESITAS EDITAR
   =========================================================== */
const Advent = (globalThis.Advent = globalThis.Advent || {});

Advent.CONFIG = {
 // --- Textos generales ---
  name: "Calendario de Adviento",
  title: "Calendario de Adviento",          // INSERTAR AQUÍ EL TÍTULO
  subtitle: "Una sorpresita cada día hasta Navidad🥰",
  welcome: "Hecho con cariño, para el amor de mi vida....",           // INSERTAR AQUÍ EL MENSAJE DE BIENVENIDA
  showCountdown: true,

  // --- MENSAJES AL PULSAR UNA VENTANA BLOQUEADA (sale uno al azar) ---
  // INSERTAR AQUÍ TUS MENSAJES: añade, borra o cambia líneas. Cada una va entre comillas y termina en coma.
  lockedMessages: [
    "Sabía que harías eso... debes esperar cielo 💗",
    "Todavía no es el día. Paciencia 😏",
    "¡Eh! Esa ventana no se abre hasta su día 😠",
    "Qué impaciente... soy malo lo se... perdón 🥺",
    "Buen intento, pero aún no 😑"
  ],

  // --- Fechas ---
  year: 2026,                // Año del calendario
  testMode: false,           // ¡DEJAR EN false EN LA VERSIÓN FINAL!
  testDate: "2026-12-25",    // Fecha simulada (AAAA-MM-DD) solo si testMode es true.
                             // En modo pruebas también vale index.html?fecha=2026-12-05
  timeZone: null,            // null = zona del dispositivo. Ej.: "Europe/Madrid"

  // --- Colores ---
  colors: {
    bgTop: "#0d2b24", bgBottom: "#07130f",
    gold: "#e8c36a", cranberry: "#a3243b", cream: "#f6ecd6", ink: "#10201b"
  },
  backgroundImage: "",       // Ej.: "assets/backgrounds/fondo.jpg" (vacío = solo degradado)

  // --- Escena navideña (casita con humo, muñeco de nieve, Papá Noel) ---
  scene: { enabled: true, santa: true, santaSeconds: 28 },  // santaSeconds: lo que tarda en cruzar la pantalla

  // --- Animaciones (todo centralizado aquí) ---
  animation: {
    pressMs: 160,            // pulsación inicial
    openMs: 900,             // duración de apertura de la puerta
    contentDelayMs: 650,     // cuándo aparece el contenido (desde el inicio de la apertura)
    easing: "cubic-bezier(.2,.8,.2,1)",
    doorAngleDeg: 112,       // ángulo de apertura
    sparkles: true, sparkleCount: 18,
    snow: true, snowCount: 38, snowSpeed: 1   // snowSpeed: 0.5 lento, 2 rápido
  },


  // Audios de las casillas: true = suenan solos al abrir la ventana; false = hay que darle al play.
  // Para una casilla concreta: audioAutoplay: false (o autoplay: false dentro de un bloque "audio").
  autoplayAudio: true,
  // Volumen de los audios de las casillas, de 0 (nada) a 1 (máximo). Para una casilla: audioVolume: 0.5
  audioVolume: 1,

  //Zoom
  imageZoom: true,

  // Música de fondo: suena en toda la página (con botón ♪ para silenciarla) y se pausa sola
  // mientras suena un audio o vídeo dentro de una casilla.
  // 1) Copia tu canción a assets/audio/   2) Pon enabled en true   3) Escribe su ruta en src
  music: { enabled: true, src: "assets/audio/fondo.mp3", volume: 0.045 }   // volume: de 0 (nada) a 1 (máximo)
};

/* ===========================================================
   CONTENIDO DE LOS 24 DÍAS
   Tipos: "text" | "image" | "gallery" | "video" | "audio" | "link" | "custom"

   EJEMPLOS (cópialos sobre cualquier día):
   { day: 1, type: "text",    title: "...", message: "...", extra: "..." }
   { day: 1, type: "image",   title: "...", src: "assets/images/foto.jpg", alt: "Descripción", caption: "Pie de foto" }
   { day: 1, type: "gallery", title: "...", images: [ {src:"assets/images/a.jpg", alt:"..", caption:".."}, {src:"assets/images/b.jpg", alt:".."} ] }
   { day: 1, type: "video",   title: "...", src: "assets/videos/video.mp4" }          // MP4 local
   { day: 1, type: "video",   title: "...", embed: "https://www.youtube.com/embed/ID" } // enlace externo
   { day: 1, type: "audio",   title: "...", src: "assets/audio/cancion.mp3", message: "..." }
   { day: 1, type: "link",    title: "...", message: "...", url: "https://...", buttonText: "Abrir" }
   // VÍDEO O MÚSICA EXTRA EN CUALQUIER CASILLA (se muestran debajo del texto/foto):
   { day: 1, type: "text",    title: "...", message: "...", video: "assets/videos/video.mp4" }          // texto + vídeo debajo
   { day: 1, type: "text",    title: "...", message: "...", videoEmbed: "https://www.youtube.com/embed/ID" }
   { day: 1, type: "image",   title: "...", src: "assets/images/foto.jpg", alt: "..", audio: "assets/audio/cancion.mp3" }  // foto + música solo en esta casilla
   { day: 1, type: "custom",  title: "...", blocks: [ {type:"text", message:".."}, {type:"image", src:"..", alt:".."}, {type:"audio", src:".."}, {type:"link", url:"..", buttonText:".."} ] }
   =========================================================== */
Advent.DAYS = [
  { day: 1, type: "text", title: "Empieza la cuenta atrás", message: "Holi mi vida, feliz 1 de diciembre, ya en nada Navidad... ¿Quien iba a decir que aquel 27 de Agosto de 2026 Kingdom Hearts me traería al amor de mi vida? Si lo piensas bien es muy romántico ¿no? Nuestro juego favorito nos juntó en la vida, y ahora miranos, no te puedo querer más porque es imposible y explotaría de amor jsjsjs. Así que decidí hacerte un calendario de adviento personalizado con cositas nuestras, ya que vi un tiktok al cual diste repost y pusiste QUE BONITOOOOOO🥺 así que dije, ¿COMO NO SE ME HA OCURRIDO ANTES? Mi mujer se merece todo lo mejor del mundo, te mereces lo mejor cielo, asi que espero que te guste y nos vemos mañana con más...", extra: "PD. Aprovecho para recordarte una vez más que te amo con locura <3" 
    , image: "assets/images/Dia1/dia1.jpg"
    , audio: "assets/audio/dia1.mp3", audioVolume: 0.045
  },
  { day: 2, type: "custom", title: "Recuerdos...", blocks: [
  { type: "text", message: "Holi mi amor, bienvenida al día dos. Hoy va a ser un día con unos poquitos recuerdos de como empezó todo, de las primeritas semanas, como nos conocimos etc... Todo empezó con aquel tweet que pusiste sobre Kingdom Hearts, de ahi te respondi a otro más y ya me hablaste tú. Y despúes de 3 meses, una semana y 77365 mensajes (lo he actualizado hoy 2 de diciembre) estoy junto a lo que hoy día considero el amor de mi vida, la persona con la que quiero pasar el resto de mis días, hacerme viejito y formar una familia. Espero que te guste, y nos vemos mañana..." },
  { type: "gallery", images: [
      { src: "assets/images/Dia2/recuerdo1.jpeg", caption: "Como empezó todo..." },
      { src: "assets/images/Dia2/recuerdo2.jpeg", caption: "Cuando decidiste hablarme, tal vez no lo sabías pero cambiarías todo mi mundo..." },
      { src: "assets/images/Dia2/recuerdo3.jpeg", caption: "Cuando me diste tu insta..." },
      { src: "assets/images/Dia2/recuerdo4.jpeg", caption: "Cuando te pedí el número..." },
      { src: "assets/images/Dia2/recuerdo5.jpeg", caption: "Nuestros primeros mensajitos en WhatsApp" },
      { src: "assets/images/Dia2/recuerdo6.jpeg", caption: "Cuando me seguiste en tu candado..." },
      { src: "assets/images/Dia2/recuerdo7.jpeg", caption: "Nuestra primera conversación horny..."},
      { src: "assets/images/Dia2/recuerdo8.jpeg", caption: "Nuestra primera llamada en discord...6h y se me pasó como si fuese 1..." },
      { src: "assets/images/Dia2/recuerdo9.jpeg", caption: "Nuestra primera conversación en la candado..." },
      { src: "assets/images/Dia2/recuerdo10.jpeg", caption: "Cuando nos pusimos las fotos de discord matching de Kirito y Asuna... Me hizo mucha ilusión..." } ] },
  
     { type: "text", extra: "PD: Hoy mismo edite esto para recordarte que me tienes subiendome por las paredes, mas caliente que estufa en verano, te quiero comer todita que lo sepas. Te amo mucho <3"},
      { type: "audio", src: "assets/audio/dia2.mp3", audioVolume: 0.1 }
  
] }, // INSERTAR AQUÍ EL ENLACE
  { day: 3, type: "custom", title: "Mi punto...", blocks: [
      { type: "text", message: "Holi holii cielo, bienvenida un día mas a tu calendario de adviento personalizado, hoy día 3 toca un poquito mas de texto lo siento 😔. Que sepas que mientras estoy haciendo esto se me está haciendo complicado el tener que dosificar las cosas y no poner mucho, porque quiero decirte tanto y todo, que se me hace complicado repartirlo jasjsjs, pero bueno imagino que para ti se te hace más difícil aún el tener que esperar un día entero para seguir leyendo porque te conozco jiji, pero se siente habrá que aguantar 😝. Bueno ahora ya si, hoy quería contarte como fue aquel 27 y aquellos primeros mensajes que tuvimos desde mi punto de vista, y es que como bien te acordarás nosotros nos conocimos estando yo de viaje ese 27 de agosto, yo estaba en Edimburgo y de repente una noche en la habitación de donde me quedaba, replanteándome la vida, decidiste escribirme y la verdad que te lo agradezco un montón y no me arrepiento de nada haberte respondido a ese tweet, a partir de ahí seguimos hablando casi todo el tiempo, por no decir todo, que hasta el punto que iba mirando el móvil todo el rato mientras iba por la calle, cuando comía, etc, incluso hubo un punto que me dijeron en reiteradas ocasiones que me dejase un rato el movil. ¿Mi respuesta? Emm no gracias, quiero seguir hablando. Y tu cuñao, UY UY, CON QUIEN HABLAS? QUIEN ES MERY??? JJAJAJAJAS. En dos días me contaste un montón de cosas sobre ti, y yo sobre mi y encima te preocupabas ya por mi de que estuviera bien, que no me pasase nada, etc. No sé, nunca había conectado con nadie tan rápido, quería seguir hablando contigo, me levantaba y te escribía o tenía mensaje tuyo, me hacía  mucha ilusión todo, y a los 2 días creo ya tenía tu numero jsjsj, que por cierto, ¿te acuerdas como te agregué? LA MÁS GUAPA QUE HINATA, y a día de hoy lo sigo pensando, ¿o cuando te envié la fotito de aquel paisaje y te dije UNA VISTA BONITA PARA UNA PERSONITA BONITA 😊? AJAJSJSAJSAJ. En fin cielo, no me arrepiento de nada, ese día me cambiaste la vida que lo sepas... Perdón por la chapa y nos vemos mañana con mas... Te amo mucho y gracias por todo cariño 💗💜"},
      { type: "gallery", images: [
        {src: "assets/images/Dia3/dia3_1.jpeg", caption: "Como te agregué la primera vez, y algunos mensajitos tuyos que tengo destacados... <3"},
        {src: "assets/images/Dia3/dia3_2.jpeg", caption: "Una vista bonita para una personita bonita 😊"}
      ]},
      { type: "audio", src: "assets/audio/dia3.mp3", audioVolume: 0.1}
      // { type: "video", src: "assets/videos/chi.mp4", videoCaption: "Un mensaje..." },
      // { type: "image", src: "assets/images/dia3.jpg", alt: "Descripción", caption: "Pie de foto" },  // INSERTAR AQUÍ LA RUTA DE LA FOTOGRAFÍA
      // { type: "audio", src: "assets/audio/dia3.mp3" },                                                 // INSERTAR AQUÍ EL ARCHIVO DE AUDIO
      // { type: "link", url: "https://example.com", buttonText: "Ver más" } 
    ] },
  { day: 4, type: "custom", title: "La primera vez...", blocks: [
    { type: "text", message: "Jelouuuu darling, bienvenida al día 4 de tu calendariooo sii 👉😳👈 Hoy bueno, creo que tocará hablar nuestra primera vez... Y es que no sé si tú te acordarás pero la primera vez que escuché tu voz fue el mismo día que volví a casa del viaje, quedamos para jugar una partida y hacer llamada, me pasé todo el vuelo de vuelta pensando en ti, en querer aterrizar para poder seguir hablando contigo 👉👈 y llegar para jugar. Y aunque yo llegué de madrugada a casa, y aún tuve que deshacer todo y cenar, tú me esperaste pacientemente a que terminase para que hiciésemos llamadita 🥺 lo cual me hizo mucha ilusión, nadie había tenido tantas ganas de hablar conmigo nunca. Y bueno pues a la 1am hicimos nuestra primera llamadita, la cual duró 6h, como pudiste ver en el día 2 en la fotito. Que sepas que yo ese día estaba muy nervioso, como ya te conté alguna vez, siempre he sido muy tímido al principio porque no me gusta mucho mi voz 😔 así que estaba un poquito nervioso, pero se me pasó enseguida porque me sentí muy a gusto contigo, y a día de hoy también 🥰 ¿Que qué fue lo primero que pensé? Que que voz más bonita 😲 me podía quedar embobado escuchándote, las 6 horas se me pasaron como si fuesen cinco minutos de lo bien que estaba... Aunque perdimos casi todas las partidas, y al final acabó apagandose tu ordenador (la primera vez jsjsjs) era lo que menos me importaba en ese momento..."},
    { type: "gallery", images: [
      { src: "assets/images/Dia4/1.jpeg"},
      { src: "assets/images/Dia4/2.jpeg"},
      { src: "assets/images/Dia4/3.jpeg"},
      { src: "assets/images/Dia4/4.jpeg"},
      { src: "assets/images/Dia4/5.jpeg"},
      { src: "assets/images/Dia4/6.jpeg"},
      { src: "assets/images/Dia4/7.jpeg"},
      { src: "assets/images/Dia4/8.jpeg"},
      { src: "assets/images/Dia4/9.jpeg"},
      { src: "assets/images/Dia4/10.jpeg"},
      { src: "assets/images/Dia4/11.jpeg"},
      { src: "assets/images/Dia4/12.jpeg"},
      { src: "assets/images/Dia4/13.jpeg"},
      { src: "assets/images/Dia4/14.jpeg"},
      { src: "assets/images/Dia4/15.jpeg"}
    ]},
    { type: "text", extra: "Y si aquella primera llamada duró seis horas, no quiero ni imaginar todas las que todavía nos quedan por delante. Porque, sinceramente, no me canso de escucharte y quiero escucharte toda mi vida..."},
    { type: "audio", src: "assets/audio/dia4.mp3", audioVolume: 0.3}
  ]
    // , video: "assets/videos/dia4.mp4"      // ← quita las // del principio para poner un vídeo debajo del texto
    // , audio: "assets/audio/dia4.mp3"       // ← quita las // para una música que solo suena en esta casilla
  },
  { day: 5, type: "custom", title: "Confesión...", blocks: [
    { type: "text", message: "Bonjour mon amour, welcome al día 5. Hoy voy a hablarte, de mis héroes, que me vieron crecer. Okno, hoy creo que toca recordar aquella vez en la que te te propuse conocernos más en el ámbito romántico y te hice una web cartita diciendotelo. Por lo que me contaste más tarde también te quedaste un poco verbo tubi, y me respondiste que preferías ir despacito, a lo que te dije que obvio que esa era mi intención y que simplemente quería dejar claro que me interesabas. Y bueno, despacio despacio no es que fuésemos, a los pocos días ya estábamos llamándonos mi vida, amor, cielo, diciendo te quiero y te amo, etc. Un día me preguntaste que éramos y dijimos que ser pareja mejor decirlo cuando nos viésemos, pero aun así nos comportamos como tal. La verdad que no me arrepiento de nada, llegaste a mi vida sin buscarte, y encontré el amor de verdad, el amor de mi vida, y así quiero estar contigo para siempre. ¿Sábes que me parece lo más bonito? Que buscando en la conversación, releyendo todo, me dí cuenta que todo surgió solo, que vale sí, yo puede que incentivase un poquito con la carta, pero el decirnos amor, o llegar a ese punto fue solo y natural. Quiero que sepas, que te quiero y amo mucho de verdad."},
    { type: "gallery", images: [
      { src: "assets/images/Dia5/1.jpeg"},
      { src: "assets/images/Dia5/2.jpeg"},
      { src: "assets/images/Dia5/3.jpeg"},
      { src: "assets/images/Dia5/4.jpeg"},
      { src: "assets/images/Dia5/5.jpeg"}
    ]},
    { type: "text", extra: "Agradezco a la vida por cruzarme en tu camino, no me arrepiento de nada, tengo muchas ganas de verte y poder abrazarte, ojalá sea prontito... Te amo mucho mi vida <3"},
    { type: "link", url: "https://holiwi.vercel.app/", buttonText: "¿Te acuerdas...? Pulsame"},
    { type: "audio", src: "assets/audio/dia5.mp3", audioVolume: 0.2}
  ] },
  { day: 6, type: "custom", title: "Cuando te vi...", blocks: [
    { type: "text", message: "Holi mi vida buenas noches, porque imagino que estarás leyendo esto a media noche cuando sea la hora, no lo sé pero tampoco tengo dudas jiji y si me equivoco me lo dices mimimi 😝. Weno cielo, hoy vengo a recordarte nuestra primera videollamadita... Seguramente pensarás que la primera vez que te vi fue en fotitos, y razón no te falta, pero eso lo dejaremos para otro dia... Hoy toca hablar de la primera vez que te vi de verdad, en videollamada, que no se si te acordarás pero fue porque me querías enseñar tus cartitas del lol y one piece y todas las que tenías, porque ibas a ordenarlas y me dijiste, si quieres te las enseño... A lo que obviamente dije que si jiji. Al principio te daba vergüencita diciendo que tu cara lo jode todo, hay que ver... desde siempre boba, pero mi boba 🥺 Al final te armaste de valor y sí pusiste la cámara, yo nunca había hecho videollamada antes con nadie que lo sepas... Pero por ti le cogí la cámara a mi hermano y aunque dio 200 millones de problemas (que a día de hoy sigue dando .-.) conseguí ponerla y encenderla, y tu: MIRALO, y yo asi 😳😳😳 JAJSJAJ también me daba vergüencita, como sabes siempre he tenido complejos, pero en ese momento me daba todo igual solo quería verte y que me vieses y hacerte sentir cómoda 😊 Seguramente quieras saber que fue lo primero que pensé al verte, pues mi cara estaba así: 😍 que chica más guapa, y lo digo enserio, yo estaba un poquito nerviosito como seguramente te percataste ese día jijij. Pero bueno, la llamada se me pasó volando, me hiciste sentir muy cómodo y a gusto, que, a día de hoy me sigue pasando cada vez que hacemos llamada, pueden ser horas, que se me pasan enseguida de lo bien que me siento con tu compañía... Y bueno ya al final se te apagó tu pc, haciendo travesuras el pc desde chiquito JSJSJ y ya a partir de ahí todas las llamadas de discord fueron videollamadas... Quiero decirte tantas cosas... Pero me las guardaré para futuros días, te amo mucho cielo que lo sepas...🥺💗 Nos vemos mañana con mas..."},
    { type: "gallery", images: [
      { src: "assets/images/Dia6/1.jpeg"},
      { src: "assets/images/Dia6/2.jpeg"},
      { src: "assets/images/Dia6/3.jpeg"},
      { src: "assets/images/Dia6/4.jpeg"},
      { src: "assets/images/Dia6/5.jpeg"},
      { src: "assets/images/Dia6/6.jpeg"}
    ]},
    { type: "text", extra: "Y es que, aunque al principio nos diese vergüenza enseñarnos, ahora no sabes lo mucho que me gusta poder verte mientras hablamos, ver tus gestitos, tus expresiones y esa carita tan preciosa y esa sonrisita tan bonita que tienes. Y porfa, que esos ojazos no dejen de mirarme nunca..."},
    { type: "audio", src: "assets/audio/dia6.mp3", audioVolume: 0.2}
  ] },
  { day: 7, type: "custom", title: "El segundo día mas feliz de mi vida...", blocks: [
    { type: "text", message: "Oaaaa cieloooo, benvinguda al dia set. Conforme voy escribiendo todo me doy cuenta que lo estoy escribiendo en progresión y me parece bonito jsjsj 🤗 Pues para seguir con esta progresión quería contarte sobre la primera vez que me dijiste Te Amo. O mejor dicho sobre el segundo mejor día de mi vida, porque el primero fue conocerte jiji 🥰 Como bien dije en el día 5, dijimos de ir despacito, pero que despacito la verdad no es que fuésemos JAJAJ, porque literalmente a los días ya nos llamábamos de todo, pero bueno que le voy a hacer, estaba, estoy y estaré muy enamorado de ti cielo... Pero en fin que me voy por las ramas, yo nunca olvidaré el día en el que me dijiste por primera vez Te Amo, es cierto que antes de eso ya pues nos llamábamos cielo, amor, te quiero mucho, vida etc, pero un día mirando el móvil con una sonrisa de tonto mientras hablaba contigo sobre lo gilipollas y retrasado que era tu ex, y lo feo que se volvió porque te escribió con una cuenta fake de volver, pero weno no vamos a recordar eso porque me dan ganas de matarlo sinceramente y hablando bien .-. Weno la cosa es que ese día tu tenías que ir al médico, un 13 de septiembre porque te encontrabas mal y tu primo estaba por ahí de fiesta a las 16:20 y yo te dije de llamarte para que no fueses solita, y antes de llamarte te dije que te quería mucho, y tú me dijiste ''Y yo a ti mi vida'' ''Te amo 💗'' En ese momento yo me puse muy feliz porque era la primera vez que me lo decías y me hizo mucha ilusión y muy feliz, tanto que se me salieron las lagrimitas. Ese día me hiciste el hombre mas feliz del mundo, y a día de hoy me sigues haciendo... Te dejo con recuerditos que tengo muchas cositas guardadas de ti aunque no lo creas... y nos vemos mañana..."},
    { type: "gallery", images: [
      { src: "assets/images/Dia7/1.jpeg"},
      { src: "assets/images/Dia7/2.jpeg"},
      { src: "assets/images/Dia7/3.jpeg"},
      { src: "assets/images/Dia7/4.jpeg"},
      { src: "assets/images/Dia7/5.jpeg"},
      { src: "assets/images/Dia7/6.jpeg"},
      { src: "assets/images/Dia7/7.jpeg"},
      { src: "assets/images/Dia7/8.jpeg"},
      { src: "assets/images/Dia7/9.jpeg"},
      { src: "assets/images/Dia7/10.jpeg"},
      { src: "assets/images/Dia7/11.jpeg"},
      { src: "assets/images/Dia7/12.jpeg"},
      { src: "assets/images/Dia7/13.jpeg"},
      { src: "assets/images/Dia7/14.jpeg"},
      { src: "assets/images/Dia7/15.jpeg"},
      { src: "assets/images/Dia7/16.jpeg"},
      { src: "assets/images/Dia7/17.jpeg"},
      { src: "assets/images/Dia7/18.jpeg"},
      { src: "assets/images/Dia7/19.jpeg"}
    ]},
    { type: "text", extra: "Nunca te vayas de mi vida porfi... Te amo muchisimo 🥺"},
    { type: "audio", src: "assets/audio/dia7.mp3", audioVolume: 0.2}
  ] },
  { day: 8, type: "custom", title: "✨Y cuando te vi...✨", blocks: [
    { type: "text", message: "Holiii muy buenas mi criaturita del señor, o mejor dicho... mi vida, mi amor, mi mundo, mi galaxia, mi universo, mi tesoro más preciado, mi personita más importante, mi todo jsjs 🥰. Aquí tu marido un día más trayéndote otro día de tu calendario de adviento personalizado. En el día de hoy, día 8 quería contarte sobre cómo viví yo la primera vez que te me enviaste una fotito, y si se que rompe un poco el orden porque esto fue antes de que nos llamáramos amor y todo, mimimi, pero bueno ya que se me ocurrió mientras escribía el día anterior pues mejor ahora que en lo último ¿no? 😝 Bueno, seguramente pienses que la primera vez que te vi en foto fue por twitter, y la verdad que razón no te falta, cuando empezamos a hablar un día me contaste que te meabas porque un pavo te abrió por instagram y te dijo la famosa frase de ''Hola, intuyo que estás buena, me equivoco?'' JAJASJ, bueno pues me estabas contando todo eso y yo te dije que no puedo opinar porque te conocía de poquito y pues lo único que tengo de referencia tuyo es tu foto de perfil que es Hinata, así que para mi te asocio a Hinata JASJJ. A lo que tú me dijiste que te podía ver si quiero y me enviaste un post tuyo de twitter en el que salías haciendo imagino que era un trend de 2016 vs 2026, digo imagino porque como ya sabes soy del 67 y tengo 60 años...🙄 Bueno la cosa es que ahí me pareciste muy guapa, tanto en las dos fotitos 🥺😍 pero yo no vine a hablar de esto, si no a hablarte de la primera fotito que me mandaste tu a mi para mi, la cual atesoro con todo mi corazón, el momento en el que me la enviaste me sentí muy feliz, y ya a partir de ahi ha habido muchas más, ya sea haciendo cositas random o posando JSJSJSJ Todas las guardo con mucho cariño que lo sepas... Quería aprovechar también para agradecerte algo, y es que, como sabes, yo también te he pasado muchas fotitos y fotitos de mi de peque y fotos que a mi me dan mucha vergüenza del insti, etc. Que sepas que nunca he enviado fotos a nadie voluntariamente, eres la primera persona, con voluntariamente me refiero a hacerme una foto y mandarla, o una foto mía mandarla, nunca a nadie, eres la primera. Como sabes he sido muy tímido y con muchas inseguridades, por eso gracias por hacerme sentir siempre tan cómodo, respetado y amado 💗... Nos vemos mañana con más, cielo...  "},
    { type: "gallery", images: [
      { src: "assets/images/Dia8/1.jpeg"},
      { src: "assets/images/Dia8/2.jpeg"},
      { src: "assets/images/Dia8/3.jpeg"},
      { src: "assets/images/Dia8/4.jpeg"},
      { src: "assets/images/Dia8/5.jpeg"},
      { src: "assets/images/Dia8/6.jpeg"},
      { src: "assets/images/Dia8/7.jpeg", caption: "La primera fotito que me mandaste...🥺"},
      { src: "assets/images/Dia8/8.jpeg", caption: "Tu rinconcito especial en mi teléfono, tu propio álbum..."}
    ]},
    { type: "text", message: "Bueno ahora te dejo con unas fotitos que me encantan y que tengo todas guardadas en tu album el cual es muy especial para mi... También quería hacer mención a mi foto favorita de todas, la cual te hice mientras estábamos en llamada y me puse de fondo de pantalla, sé que me has dicho mil veces que a ti no te gusta que hay mejores, pero te digo en serio cuando digo que es mi favorita, en ese momento no estabas mirando a la pantalla, me estabas mirando a mí con esos ojitos tan preciosos llenos de amor y esa sonrisa tan bonita, la hice porque fue la primera vez que alguien me miraba así cómo me mirabas tú con tanto amor de verdad... 🥺 Así que lo siento mucho, pero es mi foto favorita que lo sepas cielo..."},
    { type: "gallery", images: [
      { src: "assets/images/Dia8/9.jpeg", caption: "😍😍😍😍😍"},
      { src: "assets/images/Dia8/10.jpeg", caption: "Mi primer fondo de chat contigo..."},
      { src: "assets/images/Dia8/11.jpeg", caption: "Te quiero con locura que lo sepas..."},
      { src: "assets/images/Dia8/12.jpeg", caption: "No he podido tener más suerte en conocer a una chica tan guapa y tan increíble 🥺🥺"},
      { src: "assets/images/Dia8/13.jpeg", caption: "Cuando tu primo te encerro con el gatete en la terraza... jsjsjsj"},
      { src: "assets/images/Dia8/14.jpeg", caption: "Mírala ella, to sersi to porno jjsjssjj"},
      { src: "assets/images/Dia8/15.jpeg", caption: "Cuando Puck me miraba mal porque le robaba a su mami..."},
      { src: "assets/images/Dia8/16.jpeg", caption: "Me la como 🥺🥰"}
    ]},
    { type: "text", extra: "PD. Tengo muchas ganitas de verte y achucharte...🥺💗💜"},
    { type: "audio", src: "assets/audio/dia8.mp3", audioVolume: 0.1}
  ] },
  { day: 9, type: "custom", title: "✨Nou Nou Nou✨", blocks: [
    { type: "text", message:"Holi mi amor se bienvenida a este maravilloso, fantástico, fabuloso, maravitupendo y estupendástico calendario, hoy día 9. Pues bueno cielo, creo que tengo un problema, aunque yo no lo llamaría así... Y es que estoy muy muy enamorado de ti, porque he ido a mi página donde hago todas las cositas que te he ido haciendo de cartitas y todo y la tengo llena de cosas tuyas jijij. Y es que no sé, es mi manera de demostrar cariño, cuando estas mal, malita, o con ánimos decaídos, o simplemente porque sí, me sale hacer estas tonterás para intentar animarte un poquito aunque sea, porque ya verte sonreir un poco y que estés bien ya me llena de felicidad a mi. No sé si te acordarás porque fue hace meses ya, pero como aquella vez que te dije te amo en 100 idiomas distintos jsjsj, o cuando te dije 100 cosas que amaba de ti, que posteriormente te las volví a hacer en una cartita web de esas, o por tu cumple, o cuando hicimos 2 meses de conocernos jsjsj. En fin, se que son tonterías cielo, pero si estas tonterías te sacan una sonrisita al menos, seguiré haciendo todas las tonterás que hagan falta de por vida por ti 🥺🥰"},
    { type: "gallery", images: [
      { src: "assets/images/Dia9/1.jpeg"},
      { src: "assets/images/Dia9/2.jpeg"},
      { src: "assets/images/Dia9/3.jpeg"},
      { src: "assets/images/Dia9/4.jpeg"},
      { src: "assets/images/Dia9/5.jpeg"},
      { src: "assets/images/Dia9/6.jpeg"},
      { src: "assets/images/Dia9/7.jpeg"},
      { src: "assets/images/Dia9/8.jpeg"},
      { src: "assets/images/Dia9/9.jpeg"},
      { src: "assets/images/Dia9/10.jpeg"},
      { src: "assets/images/Dia9/11.jpeg"},
      { src: "assets/images/Dia9/12.jpeg"},
    ]},
    { type: "link", url: "https://cumple-omega-gules.vercel.app/", buttonText: "Lo que te hice por tu cumplee jiji... Púlsame"},
    { type: "link", url: "https://feliz-wine.vercel.app/", buttonText: "Por el día que había que regalar flores amarillas... Púlsame"},
    { type: "link", url: "https://felices2mesees.vercel.app/", buttonText: "Por los dos meses... Púlsame"},
    { type: "link", url: "https://para-ti-xi-blush.vercel.app/", buttonText: "Un corazoncito... Púlsame"},
    { type: "link", url: "https://bobi-seven.vercel.app/", buttonText: "Lo primero que te hice... Púlsame"},
    { type: "text", extra: "TE AMO TE AMO TE AMO TE AMO TE AMOOOOOOO 💗💗💗💗"},
    { type: "audio", src: "assets/audio/dia9.mp3", audioVolume: 0.1}
  ] },
  { day: 10, type: "custom", title: "🔥Nuestro futuro...🔥", blocks: [
    { type: "text", message: "Kon'nichiwaaa anataa 👉👈 bienvenida al día 10, día par como a ti te gusta jsjsjs. Hoy me dedicaré a decir cositas que me hicieron enamorarme y que me enamoran de ti cada vez más... Y bueno obviamente a parte de que me quieras, me ames y me desees, lo que me hizo enamorarme aún más de ti, fue que cuando un día que estabas de bajón, te dije que estaré siempre contigo, que no te pienso dejar ir por nada en la vida, porque quiero pasar el resto de mi vida contigo, casarnos y llegar a viejitos juntos, y tú me respondiste que por favor y gracias que me amabas mucho... eso me hizo muy feliz que lo sepas, que siguieses pensando en un futuro conmigo, me hizo mucha ilusión y la persona más feliz del mundo, nunca antes nadie había querido nada asi conmigo, pero tú me demostraste que sí que quieres y que merece la pena luchar por ti y nosotros🥺... Otras cosas que me enamoran de ti, pueees cuando en videollamada te digo algo que te da vergüencita y giras la cabeza para que no te vea... tus estornuditos de pikachu... tus gustos, los cuales compartimos muchos de ellos... tu obsesión con Jay Wheeler, el cómo cantas cuando estamos en llamadita... el como cada vez me siento más cerca de ti cuando me cuentas tu día, las cosas que te pasan aunque parezca tontería, cuando te pasa algo, como me hablas de tu pasado, de tu familia, parece tontería pero esas cosas me hacen muy feliz porque me siento incluido en tu vida y cada vez más... que me digas que me quieres, que me amas, amoooo jsjsjsj 🥰... Y bueno hay más cositas que me reservaré para otro momento... En fin te dejo con la dicha conversación mi vida..."},
    { type: "gallery", images: [
      { src: "assets/images/Dia10/1.jpeg"},
      { src: "assets/images/Dia10/2.jpeg"},
      { src: "assets/images/Dia10/3.jpeg"},
      { src: "assets/images/Dia10/4.jpeg"},
      { src: "assets/images/Dia10/5.jpeg"},
      { src: "assets/images/Dia10/6.jpeg"},
      { src: "assets/images/Dia10/7.jpeg"},
      { src: "assets/images/Dia10/8.jpeg"},
      { src: "assets/images/Dia10/9.jpeg"},
      { src: "assets/images/Dia10/10.jpeg", caption: "Miraaaa cuando compartimos un Paopuuuu 🥺 Para siempre..."}
    ]},
    { type: "text", message: "Bueno también quería hacer mención a otra conversación que sucedió antes que la anterior, y fue la primera vez que tú me dijiste que querías un futuro conmigo... Y es que me gusta mucho porque pasamos de una conversación horny 😳 a la conversación más bonita y preciosa que he tenido en mi vida🥺... te dejo que lo leas por ti misma..."},
    { type: "gallery", images: [
      {src: "assets/images/Dia10/11.jpeg"},
      {src: "assets/images/Dia10/12.jpeg"},
      {src: "assets/images/Dia10/13.jpeg"},
      {src: "assets/images/Dia10/14.jpeg"},
      {src: "assets/images/Dia10/15.jpeg"},
      {src: "assets/images/Dia10/16.jpeg"},
      {src: "assets/images/Dia10/17.jpeg"},
      {src: "assets/images/Dia10/18.jpeg"},
      {src: "assets/images/Dia10/19.jpeg"},
      {src: "assets/images/Dia10/20.jpeg"},
      {src: "assets/images/Dia10/21.jpeg"},
      {src: "assets/images/Dia10/22.jpeg"},
      {src: "assets/images/Dia10/23.jpeg"},
      {src: "assets/images/Dia10/24.jpeg"},
      {src: "assets/images/Dia10/25.jpeg"},
      {src: "assets/images/Dia10/26.jpeg"},
    ]},
    { type: "text", extra: "Quiero que sepas que a día de hoy sigo queriendo ese futuro y esa vida a tu lado.... 💗💜"},
    { type: "audio", src: "assets/audio/dia10.mp3", audioVolume: 0.1}
  ] },
  { day: 11, type: "custom", title: "💦Cositas...💦", blocks: [
    { type: "text", message: "Ahlaan ya habibi 🙉, bienvenida al día 11 de tu calendario. Hoy no vengo a ponerme tan sentimental como ayer, o eso intentaré JAJAJA. Hoy quería dedicarte un día a todas esas tonterías nuestras que seguramente si las ve otra persona no entendería absolutamente nada, bueno en la mayoría de casos, pero que para nosotros son tan especiales... Sé que habrán muchas más que no están y que seguramente hayamos dicho nuevas tras escribir esto, pero me reservaré para más días porque si te digo todo ya🙄..."},
    { type: "image", src: "assets/images/Dia11/1.jpeg"},
    { type: "text", extra: "Bé per fer-ho especial et dedicaré unes paraules en català, ho he escrit jo a mà amb el meu coneixement de la llengua valenciana, però he utilitzat el traductor per comprovar quines paraules canvien, no m'ho tinguis en compte boba 😝. I bé volia dir-te que Doraemon pot tenir moltes coses increïbles a la butxaca màgica, però mai tindrà la dona més increïble del planeta, perquè ja la tinc jo, et tinc a tu 😏😏 Que sàpigues que tots utilitzen la porta màgica per anar a llocs increïbles, jo la utilitzaria una vegada i una altra per anar a veure't i poder estar juntets 😳😳 I bé, ja ni et parlo de la màquina del temps, perquè jo la utilitzaria per anar cap a aquest futur junts 😉😉 Bueno, no se si el traductor se habrá colado en algo, pero yo lo escribí medianamente bien creo yo ehhh, en fin, espero que te haya gustado cielo y nos vemos mañana con más... Te amo demasiadoooooo <3333"},
    { type: "audio", src: "assets/audio/dia11.mp3", audioVolume: 0.5}
  ] },
  { day: 12, type: "custom", title: "❤️Mi luz...💜", blocks: [
    { type: "text", message: "Holi mi vidaaaaa, bienvenida al día 12 de tu calendarioOoOoOoOoOO. Hoy toca hablar de algo que seguramente no te esperes, o tal vez si, no se, dimelo tu, mimimimi 😝 y es que si hay algo que tenemos en común desde el principio es nuestro querido Kingdom Hearts, por eso hoy me toca hacer el tonto jsjsj. Quién me iba a decir a mí que responder a un tweet sobre un mi jueguito favorito acabaría siendo una de las mejores decisiones que he tomado en mi vida 🥺. Mira que hay mundos, personajes y corazones por descubrir, pero resulta que mi aventura favorita empezó conociéndote a ti. 😳"},
    { type: "image", src: "assets/images/Dia12/1.gif", caption: "El gif con el que me presenté en tu vida JASJDAKJ"},
    { type: "text", message: "Y bueno, sé que Kingdom Hearts es una saga muy especial para ti, no solo porque te guste, sino por todo lo que me contaste de tu mami. Sé que es importante para ti y que tiene un significado muy especial, por eso me parece aún más bonito que este juego nos haya unido así ❤️"},
    { type: "image", src: "assets/images/Dia12/2.gif"},
    { type: "text", message: "Por otro lado, hay algo que me parece curioso, y es que Sora ha viajado por muchísimos mundos, ha conocido a un montón de personas y ha conseguido abrir muchísimos corazones. Pues bien, yo no necesito recorrer tantos mundos ni buscar tantos corazones, porque he tenido la suerte de poder entrar en el tuyo. Y no sé si será el efecto de algún hechizo de Donald o qué, pero se ha convertido en mi mundo favorito. Y tú, obviamente, eres mi persona favorita de él. 😳"},
    { type: "text", message: "Y bueno, hay otro momento de Kingdom Hearts que me gustaría utilizar para decirte algo. ¿Recuerdas cuando Sora se convierte en un sincorazón y Kairi consigue reconocerlo y devolverlo a su forma humana con un abrazo? Pues no sé, a veces pienso que antes de conocerte yo también estaba un poquito como Sora en ese momento JAJAJAJA. Venía de una época en la que no estaba demasiado bien y en la que, siendo sincero, había perdido un poquito la ilusión por estas cosas. Pero entonces apareciste tú, y sin darte cuenta empezaste a cambiar muchísimas cosas en mí. Me devolviste unas ganas de ilusionarme, de sonreír y de imaginar cosas bonitas que echaba muchísimo de menos. No es que tuvieras que arreglar nada de mí, ni mucho menos, simplemente llegaste a mi vida y me hiciste inmensamente feliz. Y por eso siempre voy a estar tan agradecido de haberte encontrado ❤️PD. No lloré escribiendo esto. Sí..."},
    { type: "gallery", images: [
      { src: "assets/images/Dia12/3.webp"},
      { src: "assets/images/Dia12/4.webp"}
    ]},
    { type: "text", message: "Aunque claro, tampoco podemos olvidarnos de que vivimos en mundos bastante alejados JASJAJSDJ. ¿Recuerdas el final de Kingdom Hearts 1, cuando Kairi vuelve a las Islas del Destino y Sora se queda al otro lado? Pues hay algo que me gustaría decirte, y es lo mismo que Sora le dice a Kairi, aunque bueno fue ella quien se lo dijo primero anteriormente pero ya me entiendes jsjs: «No importa dónde estés, siempre estaré contigo». Porque aunque ahora mismo haya unos cuantos kilómetros entre nosotros, quiero que tengas presente que eso no cambia lo que siento por ti. Y que, al igual que Sora no dejó de buscar a Kairi durante su aventura, yo tampoco voy a dejar de luchar por ese momento en el que por fin podamos estar juntitos. Que ya va siendo hora de que me des ese abrachito, ¿no crees? 😭❤️"},
    { type: "gallery", images: [
      { src: "assets/images/Dia12/5.webp"},
      { src: "assets/images/Dia12/6.jpeg"}
    ]},
    { type: "text", message: "Y hablando de aventuras, hay una cosa que tengo muchísimas ganas de hacer contigo: jugar a Kingdom Hearts IV cuando salga. No sé cuanto habrá que esperar para que salga, pero espero que digan más cositas pronto, porque teóricamente sale el año que viene, bueno este que entra, y además este mes son los game awards, no sé si en este día ya habrá sido porque no me acuerdo, pero ojalá hayan dicho algo de KH IV. Pero sí, me haría muchísima ilusión descubrirlo contigo en personita, ver tus reacciones, escuchar tus teorías y seguramente pasarlo mal con algun enemigo JAJSJASD. Y quién sabe, quizá algún día podamos recordar también esa aventura como uno de nuestros recuerdos juntos...."},
    { type: "image", src: "assets/images/Dia12/7.jpeg"},
    { type: "text", message: "En fin ya me callo y dejo de decir tonterias AJSDJKS, pero antes quiero decirte que, Sora tendrá que salvar mundos, buscar corazones y enfrentarse a un montón de enemigos, pero yo ya he encontrado algo que me hace muchísimo más feliz: haberte encontrado a ti. Y ojalá nos queden muchísimas aventuras y cositas por vivir juntos..."},
    { type: "image", src: "assets/images/Dia12/8.jpeg"},
    { type: "text", extra: "Te amo muchísimo, mi Keyblader Chiquita JSDJJ 🥺❤️❤️"},
    { type: "audio", src: "assets/audio/dia12.mp3", audioVolume: 0.16}
  ] },
  { day: 13, type: "custom", title: "👨‍👩‍👧Un regalo...👨‍👩‍👧", blocks: [
    { type: "text", message: "Privet, privet, moya zhizn' bienvenida al día con una rima poderosa y sabrosa y grosa y gosa esta prosa AJSDKAJSDKJ 😝❤️ En fin, hoy vengo a hablarte de alguien muy especial para nosotros, alguien que llegó a nuestras vidas sin esperarlo y que, desde entonces, se ha convertido en una parte fundamental de nosotros... Sí, estoy hablando de nuestra queridísima hija, KUROMI JAKSJDKJ 🤗 "},
    { type: "text", message: "Y es que seguramente (espero porque sino se pondrá triste) recordarás que cuando fui al Salón Manga te compré una Kuromi pequeñita porque me acordé de ti al verla (en verdad llevaba pensando en ti todo el día y buscando algo que comprarte de detallito...) y quise hacerte un detallito. Mi intención era dártela cuando nos viéramos, para que tuvieses un detallito mío y pudieras tenerla contigo y acordarte de mí siempre que la vieses... Pero claro, lo que no me esperaba era que acabásemos adoptándola entre los dos. 😭"},
    { type: "text", message: "Porque recuerdo perfectamente que te dije «mira, esto es tuyo», y tú, me respondiste que no, que era nuestro. Y yo, evidentemente, no podía hacer otra cosa que aceptar que acabábamos de tener nuestra primera hija JASKDJAK 🙄🙄 Pero que sepas que me hizo mucha ilusión, no sé puede parecer una tontería pero me hizo feliz jsjsj..."},
    { type: "image", src: "assets/images/Dia13/1.jpg"},
    { type: "text", message: "Desde entonces, somos oficialmente una familia de tres, aunque uno de sus miembros todavía no sepa hablar, no pague alquiler y dependa completamente de nosotros... Espera... He dicho que no sabe hablar...? 😳"},
    { type: "video", src: "assets/videos/dia13.mp4"},
    { type: "text", message: "En fin, mi vida, puede parecer una tontería, pero me hacen muchísima ilusión estas pequeñas cositas nuestras. Me encanta que podamos convertir algo tan sencillo como un peluchito en una anécdota que recordar y que sea algo que compartamos los dos. Y espero que algún día podamos tener muchísimas más cositas así, estando juntitos y pudiendo disfrutar de ellas en persona."},
    { type: "text", message: "Tenemos que cuidar mucho de nuestra pequeña, que es nuestra responsabilidad como padres. Y no la malcríes demasiado, que ya bastante tiene con tener un padre como yo. 😭"},
    { type: "text", extra: "Te amo demasiado, bueno, te amamos demasiado ❤️❤️"},
    { type: "audio", src: "assets/audio/dia13.mp3", audioVolume: 0.1}
  ] },
  { day: 14, type: "custom", title: "💕Porfi...💕", blocks: [
    { type: "text", message: "Buongiorno, buonasera a los signori e la principessa Non capito l'italiani, ma italiani de la zona Il bambino Don Patricio e Cruzzi Cafunotti De la piazza de la Caleta para el mundo entero Pizza prosciutto, pizza tropicale, pan con ajo Dos cincuenta, Coca-Cola grande Espero que disfrute de tu día 14 del calendario mimimi  😝❤️ Hoy quería hablarte de algo que llevo pensando desde que nos conocemos y que me hace muchísima ilusión. Y es poder hacer cositas juntos por muy pequeñas que sean, me hace mucha ilusión y que, por culpa de esos cuantos kilómetros que tenemos entre nosotros, aún no hemos podido disfrutar. Así que hoy voy a contarte algunas de ellas, aunque seguramente me deje bastantes por el camino porque ya me conoces y si me pongo no acabo nunca JAJAJAJA."},
    { type: "image", src: "assets/images/Dia14/1.jpeg"},
    { type: "text", message: "Para empezar, tengo muchísimas ganas de poder presentarte a mi familia y a mis amigos. Que por fin puedan conocerte en persona, ponerle cara a esa personita de la que tanto les hablo y que seguramente estén ya un poquito hartos de escucharme mencionar JASKDJ 😭 Me hace ilusión pensar en que algún día puedas compartir momentos con ellos, que te sientas cómoda y que poco a poco también tengas tu huequito con ellos."},
    { type: "text", message: "Y obviamente también me gustaría conocer algún día a la tuya. Poder poner cara (físicamente) a todas esas personas de las que me hablas, conocerlas tranquilamente y compartir algún momento con ellas, que me llenen de sus famosas preguntas no pasa nada me parece bien ASJKDJs. Sé que actualmente nu me conocen , ya que prefieres nu decir nada por todo lo que me dijiste que prefieres que no se metan ni tener que dar explicaciones ni nada, lo cual entiendo y nu me importa ya que nu quiero que estes incómoda. Como diría Karol G y Anuel, lo de lo nosotro e un secreto que nadie se entere, brrrr real hasta la muerte, lo intocable lo iluminati AJSKDJAKJ. Simplemente me hace ilusión que, algún día cuando llegue el momento y tú estés cómoda, también poder conocer un poquito más de ese mundo que forma parte de ti, de tu familia ❤️"},
    { type: "text", message: "Y hay otras dos personitas a las que también me habría hecho muchísima ilusión conocer. Me refiero a tu mami y a tu abuelito. Recuerdo que una vez me dijiste que eran las dos personas más importantes de tu vida y que te habría gustado presentármelos, y la verdad es que cuando me dijiste eso me hizo muy feliz, simplemente el hecho de quererme presentar a dos de tus personas más importantes de tu vida me hizo inmensamente feliz y decirme a mi mismo, la amo demasiado joder, no se que hice yo para merecerte la verdad. Que sepas que a mí también me habría encantado poder conocerlos, y me haría muchísima ilusión que algún día pudieras presentarmelos🥺 Me gustaría poder contarles lo maravillosa que es su hija y nieta, lo feliz que me hace y lo afortunado que me siento de haberla encontrado. Y tambien poder decirles que no se preocupen que pienso quererla, respetarla y cuidarla con mi vida ❤️"},
    { type: "image", src: "assets/images/Dia14/2.jpeg"},
    { type: "text", message: "También tengo muchísimas ganas de hacer cosas tan sencillas como salir a pasear contigo, ir a comprar cositas frikis y acabar comprando mil cosas que seguramente no necesitamos, cocinar juntitos, ver una película abrazaditos, ver anime juntitos o simplemente estar tirados haciendo absolutamente nada. Que seguramente acabemos haciendo el tonto igualmente, pero bueno, eso ya vendrá incluido en el pack de estar conmigo. 🙄"},
    { type: "text", message: "Y otra cosa que me hace mucha ilusión es poder hacernos fotitos juntos 👉👈 Aunque ya sabes que no me gustan mucho por mis inseguridades, contigo me da  igual todo, quiero tener recuerdos de los dos, de nuestros paseos, de nuestras tonterías y de esos momentos que seguramente en ese instante parezcan normales, pero que después nos encantará recordar. Aunque eso sí, espero que no me hagas posar demasiado porque no sé qué hacer con mi cara cuando me hacen fotos AJSDKJ "},
    { type: "text", message: "Pero si hay algo que me hace especial ilusión de todo esto es poder llegar a compartir contigo nuestro día a día sin estar detrás de una pantalla. Poder mirarte mientras me cuentas cualquier cosa, darte un abrazo cuando te apetezca, cogerte de la manita o simplemente estar a tu lado mientras hacemos cualquier cosa. Que no tenga que imaginarme cómo sería tenerte aquí porque pueda disfrutar de esos momentos contigo."},
    { type: "image", src: "assets/images/Dia14/3.gif"},
    { type: "text", message: "Y bueno, podría seguir diciendo muchísimas más cosas, pero tampoco quiero contártelo todo hoy, que todavía nos quedan bastantes días de calendario y tengo que reservarme alguna cosita 😏"},
    { type: "text", message: "Al final mi amor tengo muchísimas ganas e ilusión de compartir contigo tanto los momentos especiales como los más normales, porque estoy seguro de que incluso los días más sencillos serán bonitos si puedo vivirlos a tu lado."},
    { type: "text", message: "Sé que todavía tenemos unos cuantos kilómetros entre nosotros y que hay muchas cositas que tendrán que esperar, pero me hace muy feliz el pensar en todas las experiencias que nos quedan por descubrir y en todos esos recuerdos que todavía no hemos creado."},
    { type: "image", src: "assets/images/Dia14/4.jpeg"},
    { type: "text", extra: "Te amo muchísimo, mi vida. Ojalá nos queden infinitas pequeñas cositas por vivir juntitos❤️❤️"},
    { type: "audio", src: "assets/audio/dia14.mp3", audioVolume: 0.1}
  ] },
  { day: 15, type: "custom", title: "🎆En todos lados...🎆", blocks: [
    { type: "text", message: "Salve amor meus, benvenutus ad diem quintum decimum calendarii tui. 😝❤️ Hoy quería hablarte de algo que seguramente te haga darte cuenta de que estás mucho más en mi vida de lo que tú te crees, porque resulta que hay muchísimas cosas que me recuerdan a ti JAJAJAJA. Y es que, aunque algunas sean bastante evidentes y otras más aún porque es que te recuerdo por todo JASKDJ, de una forma u otra has conseguido que muchas cositas de mi día a día me hagan pensar en ti. Así que hoy voy a enumerarte algunas de ellas. 😳"},
    { type: "image", src: "assets/images/Dia15/1.jpeg"},
    { type: "text", message: "Empezamos por lo más evidente y que obviamente no podía faltar: Kingdom Hearts. Nuestro querido jueguito, el favorito de los dos y, sobre todo, el culpable de que hoy estemos aquí. Un tweet me trajo al amor de mi vida, qué cosas mas locas... Ahora cada vez que veo algo de Kingdom Hearts inevitablemente me acuerdo de ti, porque ya no es solamente mi juego favorito, sino que también es algo que compartimos y que siempre me va a recordar a nosotros. ❤️"},
    { type: "image", src: "assets/images/Dia15/2.gif"},
    { type: "text", message: "Después tenemos a Kuromi, que bueno, no sé por qué será... Quizá porque tenemos una hija en común y soy un padre responsable que piensa en su familia constantemente 🙄 JAJAJAJA. Ahora en serio, aparte de eso, por lo que me recuerda a ti es porque sé que te encanta Kuromi, por eso cada vez que veo algo suyo me acuerdo instantáneamente de ti..."},
    { type: "image", src: "assets/images/Dia15/3.gif"},
    { type: "text", message: "También está JoJo's, que creo que no hace falta que te explique demasiado por qué JAJAJAJA. Entre todas las veces que me has hablado de ello, los personajes y las cosas que me has ido enseñando, es imposible que vea algo relacionado con JoJo's y no piense en ti. Aunque todavía me queda mucho por aprender de tu querido anime 😭 y que sepas que me gustaría mucho verlo contigo..."},
    { type: "image", src: "assets/images/Dia15/4.jpeg"},
    { type: "text", message: "Y bueno, no podía faltar.... Jay Wheeler. Madre mía, que sepas  que antes de conocerte  si había escuchado antes música de él, pero seguramente no habría escuchado tantas canciones suyas como ahora. Y especialmente hay una que se me ha quedado grabadísima: De lejitos. Porque recuerdo perfectamente cómo se te pegaba y me la cantabas un montón durante las llamadas. Y cómo olvidarme de Qué rico chingamos, de Rauw Alejandro, que por lo que sea fue tu Top 1 del wrapped... JAJAJAJA. Al final me has descubierto música nueva, que aunque ya conocía, me hiciste escucharlas hasta el punto de engancharme y que ahora, en cuanto empiezan a sonar, hacen que me acuerde de ti automáticamente. 😭Quiero contarte un secreto... Y es que, tengo una lista de Jay Wheeler en mi spotify que me hice para ponerme de vez en cuando para poder aprenderme las canciones del artista que tanto te gusta y aprender mas de la música que te gusta. Al igual que otras... Por cierto, que es Fondo Flamenco? MIMIMIM 😝"},
    { type: "gallery", images: [
      { src: "assets/images/Dia15/5.gif"},
      { src: "assets/images/Dia15/6.jpeg"}
    ]},
    { type: "text", message: "Y obviamente SAO. Sobre todo Kirito y Asuna, porque no solamente son dos personajes que nos gustan, sino que también son un nuestros representantes oficiales JSKDJAKJ. Tenemos nuestras fotitos match, y cada vez que veo algo de ellos me acuerdo de nosotros dos. No sé, me hace ilusión pensar que tenemos a nuestra propia parejita de anime que nos representa 👉👈"},
    { type: "gallery", images: [
      { src: "assets/images/Dia15/7.jpeg"},
      { src: "assets/images/Dia15/8.jpeg"}
    ]},
    { type: "text", message: "One Piece tampoco podía faltar, especialmente por las cartitas. Porque sé lo mucho que te gusta coleccionarlas, abrir sobres y descubrir qué te ha tocado. Y precisamente por eso quise hacerte aquel jueguito de abrir cartas de One Piece, para que pudieras tener una pequeña cosita relacionada con algo que te encanta y sin tener que gastar dinero.... Así que cada vez que veo cartas, sobres o alguna colección de One Piece, y sobre todo Bonney, inevitablemente me acuerdo de ti y de tu emoción por conseguir esas cartitas que tanto te gustan ❤️"},
    { type: "image", src: "assets/images/Dia15/9.jpeg"},
    { type: "text", message: "Y bueno, hay algo que me pasa bastante y es que cuando veo algún anime, alguna escena romántica o incluso alguna parejita por ahí, muchas veces me acuerdo de ti. Y pienso: ''Jolín, qué bonito, nosotros podríamos ser así'' JAJAJAJA. Me pasa especialmente cuando veo a dos personajes haciendo alguna tontería juntos o disfrutando de algo tan sencillo como estar el uno con el otro. Y no sé, me hace imaginar cómo seríamos nosotros cuando podamos hacer todas esas cositas en persona 😳"},
    { type: "image", src: "assets/images/Dia15/10.jpeg"},
    { type: "text", message: "Y hay un montón más de cosas que me recuerdan a ti, algunas que seguramente aún no habré descubierto todavía. Pero creo que precisamente eso es lo bonito, que poco a poco has ido formando parte de tantas cosas que ahora es inevitable encontrarte en pequeños detalles de mi día a día. "},
    { type: "text", message: "Al final mi vida, no necesito estar hablando contigo en ese mismo instante para acordarme de ti. A veces basta con escuchar una canción, ver un personaje, encontrar alguna cosita que sé que te gustaría o simplemente cruzarme con algo bonito y automáticamente apareces en mi cabeza. Aunque a quien quiero engañar, pienso en ti en todo momento, cuando estás en el trabajo te echo de menos, pienso en ti, me pregunto que tal irá tu día, cuando sales que tal lo estarás pasando, si comes. Estoy siempre pensando en ti aunque no lo creas..."},
    { type: "image", src: "assets/images/Dia15/11.gif"},
    { type: "text", extra: "Te amo muchísimo, mi niña (siempre quise decirlo a ver que tal, nu se si te gustará si no te gusta me lo dices cielo) eres lo más bonito que tengo, y espero que poco a poco podamos convertir muchas de estas cosas que ahora nos recuerdan el uno al otro en recuerdos que hayamos vivido juntitos de verdad ❤️❤️"},
    { type: "audio", src: "assets/audio/dia15.mp3", audioVolume: 0.2}
  ] },
  { day: 16, type: "custom", title: "Lo más bonito que tengo...", blocks: [
    { type: "text", message: "Hei kjære deg, velkommen til dag seksten i kalenderen din ❤️ Hoy toca un día de un poquito de texto y sentimentalismo perdón... (Casi escribo sementalismo... NADA QUE VER 😭🤯) Quería dedicarte un día a algo que considero bastante importante y que quiero que tengas siempre presente, porque hay cositas que aunque seguramente ya te haya dicho alguna vez, nunca me cansaré de repetirte. Y es que quiero hablarte de ti, de lo que siento por ti y de algo que espero que nunca olvides..."},
    { type: "image", src: "assets/images/Dia16/1.jpeg"},
    { type: "text", message: "Y es que, cielo, quiero que sepas que sé que hay veces en las que puedes tener tus bajoncitos, tus días malos o momentos en los que te cuesta un poquito más ver las cosas de forma positiva. También sé que has pasado por muchas cosas, que tienes tus inseguridades, tus miedos y que a veces puedes darle demasiadas vueltas a la cabeza. Y quiero que sepas que lo entiendo, de verdad que sí. No te juzgo por ello, ni muchísimo menos, me pareces una persona muy fuerte e increíble. No espero que estés siempre bien, que tengas siempre una sonrisa o que nunca tengas dudas. Eres una personita con sentimientos, con sus días buenos y sus días malos, y yo te quiero tal y como eres, con todo lo que eso implica. 🥺"},
    { type: "image", src: "assets/images/Dia16/2.jpeg"},
    { type: "text", message: "Y hay algo que sí quiero que entiendas, y es que las veces que me dices que no me mereces, que merezco a alguien mejor o cosas por el estilo, me gustaría poder hacerte ver lo equivocada que estás. Porque yo no quiero a alguien mejor, no quiero a otra persona, no estoy buscando a nadie más. Te quiero a ti. Quiero que seas tú, y solamente tú, con quien compartir mi vida, con quien hacerme viejito y con quien vivir todas esas cositas de las que tanto hemos hablado. Y es que, mi vida, para mí no hay nadie mejor que tú, ni nadie que pueda llegar a ser más perfecta a mis ojos. No necesito buscar a otra persona porque eres tú la persona con la que quiero estar. Y no cambiaría lo que tenemos ni lo que siento por ti por nada del mundo."},
    { type: "text", message: "Desde que llegaste a mi vida soy muchísimo más feliz, y no te haces una idea de lo agradecido que estoy de haberte encontrado. Me has hecho sentir cosas que nunca antes había sentido y me has devuelto una ilusión que echaba muchísimo de menos. Me has hecho sentirme, querido, amado, respetado y hasta incluso deseado. Y por eso, independientemente de lo difíciles que puedan ser algunas cosas o de los obstáculos que nos encontremos por el camino, quiero afrontarlos contigo. No porque todo tenga que ser siempre fácil o perfecto, sino porque quiero que seas tú quien esté a mi lado cuando las cosas vayan bien y también cuando no vayan tan bien, al igual que yo para tí. Porque para mí merece la pena compartir todo eso contigo, merece la pena cada kilómetro y mereces muchísimo la pena mi vida..."},
    { type: "image", src: "assets/images/Dia16/3.gif"},
    { type: "text", message: "De hecho, quiero que sepas que me gustaría muchísimo llegar a ser esa personita en la que puedas confiar para contarme cualquier cosita. Tanto si te ha pasado algo maravilloso y estás deseando contárselo a alguien, como si has tenido un día horrible, algo te preocupa o simplemente necesitas desahogarte. Y sé que poco a poco ya lo estás haciendo, que cada vez me cuentas más cositas, compartes conmigo tus preocupaciones y me dejas conocer partes de ti que quizá no siempre resulta fácil enseñar. Y quiero que sepas que valoro muchísimo esa confianza que estás depositando en mí, de verdad. No quiero que sientas que tienes que cargar con todo tú solita, amor (Y si algún día no sabes ni qué decirme, tampoco pasa nada. Podemos quedarnos ahí haciendo el tonto, mandándonos stickers sin sentido o diciendo cualquier estupidez hasta que se nos pase un poquito el día malo). Me gustaría poder compartir contigo tanto tus alegrías como tus preocupaciones, escucharte, acompañarte y que podamos hablar de las cosas cuando algo nos preocupe. Y no quiero que pienses que tienes que guardarte lo malo para no preocuparme o porque puedas sentir que eres una carga. Al contrario, prefiero que puedas abrirte conmigo y contarme lo que te pasa, porque me importas, me preocupo por ti y quiero formar parte de tu vida en todos esos momentos, no solamente cuando todo va bien 🥺❤️"},
    { type: "image", src: "assets/images/Dia16/4.gif"},
    { type: "text", message: "Otra cosita que quiero decirte y siempre te digo y que jamás me cansaré de recordarte, es que sé que muchas veces no te ves con los mismos ojitos con los que te veo yo, y ojalá pudieras hacerlo aunque fuese durante un ratito. Porque desde mis ojos eres una personita increíble, preciosa, maravillosa y con muchísimas cosas bonitas que quizá a veces tu misma no ves... Y mira que me gustaría poder arrancarme los ojitos, prestártelos un ratito y que vieses lo que veo yo cuando te miro JASKDJKASJD, aunque luego me quedaría sin ojos y sería un poquito complicado seguir mirándote, pero bueno, ya encontraríamos alguna solución tengo muchas imágenes mentales tuyas de tanto verte, nada cochino MIMIMIMI 🙄😭 Eso sí si te presto mis ojos para que veas lo mucho que me gustas, tal vez incluso te enamores de ti y me dejes por ti 😱😱"},
    { type: "text", message: "Y no, no me voy a cansar de recordártelo en la vida. Voy a seguir diciéndote por y para siempre cada vez que lo necesites y todas las veces que haga falta, lo maravillosa que eres, lo mucho que te quiero y lo afortunado que me siento de tenerte en mi vida. Porque aunque a veces tú no consigas verlo, yo sí veo todas esas cosas bonitas que tienes y quiero que poco a poco también puedas reconocerlas tú 🥰"},
    { type: "image", src: "assets/images/Dia16/5.gif"},
    { type: "text", message: "8.330 millones de personas en el mundo, 4.190 millones de hombres y 4.140 millones de mujeres, entre todas las personas que podría haber encontrado en este mundo, yo te he encontrado a ti y no te cambiaría por ninguna otra. Quiero seguir conociéndote, queriéndote, amándote, respetándote, cuidándote, haciendo el tonto contigo y construyendo poquito a poquito todo eso que tanto deseamos. Porque mi futuro favorito sigue siendo ese en el que estamos tú y yo, haciéndonos viejitos y recordando todas las tonterías que hemos vivido juntos. Eso sí, cuando seamos viejitos espero que sigas teniendo paciencia conmigo, porque seguramente seguiré haciendo las mismas tonterías, pero con dolor de espalda y quejándome de las rodillas. 😭"},
    { type: "text", extra: "Así que lo dicho mi amor, te amo muchísimo, a ti y sólo a ti, por y para siempre. Porque como dijo una vez Meliodas: No importa cuantas vidas viva, te buscaré y encontraré en cada una de ellas y te amaré en todas y cada una de tus versiones ❤️❤️"},
    { type: "image", src: "assets/images/Dia16/6.gif"},
    { type: "audio", src: "assets/audio/dia16.mp3", audioVolume: 0.2}
  ] },
  { day: 17, type: "custom", title: "Día especial...", blocks: [
      { type: "text", message: "Holiii mi vida, ya estamos a día 17, cada vez queda menos para que esto se acabe... Pero no te preocupes que si te piensas que no te haré más de estas tonterías estás muy equivocada... Bueno, pues hoy día 17 hice algo un poquito especial, hice nuestros pequeñitos logros... Cuando pulses el botón te llevará a una página donde podrás ver nuestros logros y lo que todavía nos queda... Así que, espero que te guste aunque sea un poquito y nos vemos mañana con más... Te amo mi niña hermosa, preciosa, bellísima ❤️" },   // INSERTAR AQUÍ EL TEXTO DEL DÍA 17
      { type: "link", url: "./pagina-logros/index.html", buttonText: "Ver nuestros logros", sameTab: true },// abre la carpeta pagina-logros/
      { type: "text", extra: "MUAK MUAK MUAK TE LOVE YOUUUUU <3333333"},
      { type: "audio", src: "assets/audio/dia17.mp3", audioVolume: 0.1}
  ] },
  { day: 18, type: "custom", title: "Bienvenida al Juego...", blocks: [
    { type: "text", message: "Holiii cielooo, bienvenida al dia 18, hoy lo hice un poquito especial también y espero que te guste. Ya me dices cuando lo veas si te gustó o no, se honesta mimimi. PD. Puedes hacer click en todos los objetos, y antes de entrar, no le des a saltar 🤨 y cuando estés ya dentro del todo, mira abajo que te dice lo que hacer en parpadeo, tendrás que deslizar hacia abajo. Suerteee <3 Ah y asegurate de tener sonido para escucharlo jiji" },
    { type: "text", extra: "TE ADORO"},
    { type: "link", url: "./pagina-sao/index.html", buttonText: "LINK START", sameTab: true }
] },
  { day: 19, type: "custom", title: "Los Bollycao Games ^^", blocks: [
    { type: "text", message: "JELOUDA MI AMOOOR, welcome to the Dia 19 del calendarioooo. Estos días me dio por currarmelo un poco mas ya que imagino que estarás cansada de leer textacos y que me repita tanto, asi que hoy, te hice unos jueguitos. Los jueguitos te darán monedas que podras gastar para tirar de gachapon y conseguir Vales 😱"},
    { type: "text", message: "Espero que te guste cielo, te quiero tres mil <3333"},
    { type: "link", url: "./bollycao-arcade/index.html", buttonText: "¡QUE COMIENCEN LOS JUEGOS!", sameTab: true }
  ] },
  { day: 20, type: "custom", title: "👉UwU👈", blocks: [
    { type: "text", message: "Holiwi, mi niña bonitaaa 😝❤️ Creo que durante todos estos días te he hablado muchísimo de mí, de lo que siento por ti, de las cositas que me gustan de ti y de todas las cosas que me gustaría vivir contigo JAJAJAJA. Así que hoy quería hacer algo un poquito diferente."},
    { type: "text", message: "Esta vez me gustaría que este día sea un rinconcito para ti. Un lugar donde puedas dejarme cualquier cosita que te apetezca compartir conmigo, algún pensamiento, algo que tengas guardado, una preocupación, una ilusión, algo que nunca me hayas contado o simplemente una tontería que se te haya pasado por la cabeza."},
    { type: "text", message: "No tienes que escribir nada especial, ni perfecto, ni pensar que tienes que escribir algo importante. Puedes escribir lo que quieras, cuando quieras y como quieras. Y, obviamente tampoco hace falta escribir nada si no te apetece, esto va a estar aqui siempre, así que sientete libre. Si hay algo lo podré leer el día 25 (lo que tu pongas lo puedes leer cuando quieras, yo no jskdjskdj) y quien sabe... tal vez tu también tengas algo... aún quedan 5 días para navidad...."},
    { type: "text", message: "Vas a poder crear tu propio arbolito y, cada vez que quieras dejarme algo, aparecerá un regalito nuevo entre sus ramas. Porque cada cosita que quieras compartir conmigo, por pequeña que sea, merece tener su propio huequito (frase de bobo si lo se aksjdakjsd)"},
    { type: "text", message: "Así que espero que te guste esta pequeña tontería que he preparado para ti. Cuida mucho de nuestro arbolito, ¿vale? Que poquito a poco puede llenarse de muchas cositas tuyas. 🥺❤️"},
    { type: "text", message: "PD: Holiii este texto lo acabo de editar hoy día que has subido el arbolito a insta, para decir que esto lo hice antes de todo jsjd perdón si repetí la idea, pero bueno al menos este lo hice yo a mano T_T. Espero que te guste cielo...."},
    { type: "text", extra: "Te amo muchísimo mi vida 🥺🥺🥺"},
    { type: "link", url: "./nuestro-arbol/index.html", buttonText: "A POR EL ARBOLITOOO 🍁", sameTab: true}
  ] },
  { day: 21, type: "custom", title: "💞Eres...💞", blocks: [
    { type: "text", message: "Annyeong nae insaeng 🙄" },
    { type: "text", message: "Hoy quería hacer algo un poquito diferente, porque creo que tal vez no te he dicho como tal. Y es que, desde que llegaste a mi vida, poco a poco te has ido convirtiendo en mi persona favorita. Mi persona favorita para compartir cosas, para hacer el tonto, para jugar, para hablar de cualquier estupidez y, en general, para muchísimas cosas más JASKDJAKDJ." },
    { type: "image", src: "assets/images/Dia21/1.gif"},
    { type: "text", message: "Y la verdad que resulta que ahora hay un montón de cosas que, cuando pienso en hacerlas, automáticamente pienso en ti. Así que hoy quería hacerte una pequeña lista de algunas de ellas, porque sí, señorita, te has ganado el puesto. 😌" },
    { type: "text", message: "Mi persona favorita para jugar y arrasar en la bot, o simplemente perder ARAMs porque parece que ganar ahí no es lo nuestro 😔; mi persona favorita para ver animes y pelis, porque quiero ver contigo tus animes favoritos y compartir contigo los míos 👉👈 Porque cada vez que veo alguno pienso que me gustaría poder enseñártelo y verlo a tu lado; mi persona favorita para hablar durante horas sin hacer nada más, incluso cuando no tenemos absolutamente nada que contar 🥰; mi persona favorita para ver TikToks y reírnos con todas las tonterías que nos salen, la Ruth, la Maeb y demás BAJSDBJ 🤣; mi persona favorita para compartir gustos y canciones, porque nunca esperé encontrar a alguien a quien también le gustasen Piter-G, Porta, Paulo Londra y tantas otras cosas que me gustan a mí; mi persona favorita para hacerme sonreír incluso cuando no estoy en mi mejor día, porque es hablar contigo y se me pasa todo ; mi persona favorita para molestar, porque sí, en eso tengo un talento especial MIMIMIMI; y, por último, mi persona favorita porque eres simplemente tú. Porque no necesito que hagamos nada especial para disfrutar de tenerte ahí conmigo. 🥺❤️" },
    { type: "gallery", images: [
      { src: "assets/images/Dia21/2.png"},
      { src: "assets/images/Dia21/3.png"},
      { src: "assets/images/Dia21/4.jpg"},
      { src: "assets/images/Dia21/5.jpg"},
      { src: "assets/images/Dia21/6.jpg"},
      { src: "assets/images/Dia21/7.jpg", caption: "NO ME PUEDES DECIR QUE NO SON IGUALES AKSJDKAJSDK"},
      { src: "assets/images/Dia21/8.jpg"}
    ]},
    { type: "text", message: "Y bueno, podría seguir haciendo una lista interminable, pero tampoco quiero aquí hacer la del ticket de la compra de la Maeb del chein o primor no recuerdo 🤨 AJSKDJAK." },
    { type: "text", message: "Solo quería recordarte que, entre tantísimas personas que hay en el mundo, tú te has convertido en esa persona con la que me apetece compartir todas estas pequeñas cosas. Y ojalá podamos ir añadiendo muchísimas más a esta lista con el tiempo." },
    { type: "text", extra: "Te amo muchísimo, mi personita favorita 🥺❤️" },
    { type: "image", src: "assets/images/Dia21/9.gif"},
    { type: "audio", src: "assets/audio/dia21.mp3", audioVolume: 0.2}
  ] },
  { day: 22, type: "custom", title: "¡SE ME HACE EL CHICHI PESICOLA! 💦", blocks: [
    { type: "text", message: "Merhaba hayatım ❤️"},
    { type: "text", message: "Hoy vengo a presentarte a alguien que posiblemente pueda cambiar tu forma de ver el futuro... o al menos eso me ha dicho AKSJDKJ." },
    { type: "text", message: "Después de una larga investigación, he conseguido contactar con una de las pitonisas más prestigiosas del universo. Una mujer con unas capacidades extraordinarias, capaz de ver cosas que todavía no han sucedido y revelar acontecimientos que están escritos en nuestro destino." },
    { type: "text", message: "Su nombre es... **LA PITONISA REYNOLDS** 🔮✨" },
    { type: "image", src: "assets/images/Dia22/1.jpg"},
    { type: "text", message: "Me ha comentado que tiene muchísimas cosas que contarnos sobre el futuro. Algunas pueden ser bastante bonitas, otras un poquito inesperadas y alguna que otra puede que sea una tontería, pero bueno, habrá que confiar en sus poderes ¿no? 🤨" },
    { type: "text", message: "Así que espero que te guste cielo esta tontería y disfrutes de la mejor sesión pitonisista jamás vista." },
    { type: "text", message: "Eso sí, espero que sus predicciones se cumplan... porque hay algunas, por no decir todas, que tengo muchísimas ganas de vivir contigo, porque quiero que sólo sea contigo mi amor 🥺❤️" },
    { type: "text", message: "¿Preparada para conocer que futuro te espera mi señorita?" },
    { type: "text", message: "Que comience la sesión... 🔮" },
    { type: "text", message: "PD: Hay un total de unos 27 que salen aleatoriamente, ¿serás capaz de verlos todos? 🧐"},
    { type: "text", extra: "TE QUIERO UN MONTONAZO CIELO NO LO SABES TU BIEN... 🥺"},
    { type: "link", url: "./pitonisa-reynolds/index.html", buttonText: "AVANTI 🔮", sameTab: true}
  ] },
  { day: 23, type: "custom", title: "Un día normal...", blocks: [
    { type: "text", message: "Chào cuộc sống của tôi 🙉" },

        { type: "text", message: "Hoy quería hablarte de una cosita que, aunque pueda parecer bastante sencilla, es algo que me hace muchísima ilusión. Y es que, después de tanto tiempo hablando a través de una pantalla, a veces me pongo a pensar en cómo sería un día cualquiera si ahora mismo pudiéramos estar juntos, sin tener que preocuparnos por los kilómetros ni por esperar a que llegue el momento de vernos. Antes de nada agradecer a la IA por las fotos porque yo dibujar no sé 😭😭😭😭" },
        { type: "text", message: "Así que hoy quería enseñarte un poquito cómo me imagino uno de esos días contigo. No tiene por qué ser un día especial, ni tener ningún plan extraordinario, simplemente uno de esos días normales que podríamos compartir si estuviéramos juntitos ❤️" },
        { type: "text", message: "Lo primero de todo sería despertarnos juntitos. Me imagino abriendo los ojitos y encontrándote todavía dormidita a mi lado, probablemente toda acurrucadita y hecha una bolita entre las mantas. Y seguramente me quedaría un ratito mirándote, porque jo, qué bonita eres 🥺🥺🥺🥺 Te daría un besito en la frente para darte los buenos días y dejaría que siguieras durmiendo un poquito más si todavía tienes sueño. Aunque probablemente algún día seas tú la que se levante antes que yo y me toque a mí ser el dormilón AKSJDKAJSD." },
        { type: "image", src: "assets/images/Dia23/1.jpeg" },
        { type: "text", message: "Si me levantase yo primero, seguramente aprovecharía para prepararte el desayuno, aunque ya sé que no sueles desayunar señorita 😭 Pero Bueno, al menos intentaría hacerte algo para que tengas un poquito de alimento en el cuerpo y puedas afrontar el día con energía." },
        { type: "image", src: "assets/images/Dia23/2.jpeg" },
        { type: "text", message: "Si ese día te toca trabajar, antes de que te marches te daría un besito y un abrazo bien fuerte, te desearía una buena jornada y te mandaría con un poquito de cariño extra para que empezases el día con una sonrisa 🥰" },
        { type: "image", src: "assets/images/Dia23/3.jpeg" },
        { type: "text", message: "Mientras tanto, yo aprovecharía la mañana para hacer cositas por casa, estudiar o, quién sabe, quizá para entonces también estaría trabajando. Pero, de no ser así, seguramente estaría esperando a que llegase tu descanso, echándote de menos cada segundo 🥺" },
        { type: "text", message: "Y, por supuesto, intentaría tenerte algo rico preparado para cuando llegases, para que pudieras comer o picar alguna cosita. Porque conociéndote, seguro que habrías comido poquito porque no te gustaba lo que tenías en el trabajo JJAJSJS. Durante ese ratito tal vez aprovecharías para estudiar, dormir un poquitito más si lo necesitas o simplemente quedarte conmigo charlando sobre cómo nos está yendo el día, contándonos cualquier tontería que nos haya pasado." },
        { type: "text", message: "Después volverías a hacer las horitas que te quedasen y yo aprovecharía para continuar con mis cosas: hacer la compra, preparar la cenita, limpiar un poquito, seguir estudiando... Vamos, todas esas responsabilidades de adulto que seguramente nos tocaría repartirnos. Aunque me la pasaría pensandote mimimimi" },
        { type: "image", src: "assets/images/Dia23/4.jpeg" },
        { type: "text", message: "Y cuando por fin terminases tu jornada y volvieses a casa, allí estaría yo esperándote para darte un abracito enorme, porque seguramente estarías reventadita y necesitarías un poquito de cariño. Te dejaría descansar, nos pondríamos cómodos y, después de comer algo, podríamos relajarnos un ratito juntos." },
        { type: "image", src: "assets/images/Dia23/5.jpeg" },
        { type: "text", message: "Quizá pondríamos una película, o algún anime, quién sabe. Nos quedaríamos acurrucaditos en el sofá, disfrutando de la compañía del otro, haciendo comentarios de lo que veamos y seguramente molestándonos mutuamente JIJIJI. O tal vez alguno de los dos aprovecharía para estudiar un poquito mientras el otro está a su lado. Que tampoco todos los días tienen que ser de estar haciendo cosas, ¿no? A veces simplemente estar juntitos ya sería suficiente ❤️🩹" },
        { type: "image", src: "assets/images/Dia23/6.jpeg" },
        { type: "text", message: "Y ya, cuando llegase el final del día, nos iríamos a la camita, nos daríamos las buenas noches y nos quedaríamos dormiditos abrazados. Aunque seguramente tendríamos un pequeño problema que tendremos que solucionar en algún momento, y es que estoy bastante seguro de que alguno de los dos acabará robándole la manta al otro durante la noche y luego negará absolutamente todo JSJSJSJ (sisoy, puede 🙄)" },
        { type: "image", src: "assets/images/Dia23/7.jpeg" },
        { type: "text", message: "Y bueno, podría seguir imaginándome muchísimas más cositas, pero creo que ya te haces una idea de lo que quiero decirte. Al final, puede que todo esto suene bastante normal y que no tenga nada de extraordinario, pero precisamente eso es lo que más ilusión me hace." },
        { type: "text", message: "Porque no necesito que todos los días sean especiales, ni que tengamos que hacer planes increíbles para disfrutar de estar contigo. Me haría feliz despertarme a tu lado, prepararte algo de comer, esperarte cuando vuelvas del trabajo, compartir las tareas de casa, ver una película abrazaditos o simplemente estar cada uno haciendo sus cositas mientras nos tenemos cerquita." },
        { type: "text", message: "Son pequeñas cosas que quizá para otras personas sean parte de su rutina, pero que yo tengo muchísimas ganas de poder compartir contigo." },
        { type: "text", message: "Y ojalá algún día podamos dejar de imaginarlas y convertirlas en nuestra rutina. Porque si hay algo que tengo claro es que, mientras sea contigo, hasta el día más normal y aburrido del mundo puede convertirse en uno de mis días favoritos." },
        { type: "text", extra: "Te amo muchísimo cielo. Y tengo unas ganas enormes de vivir todos esos días contigo. 🥺❤️❤️❤️❤️❤️❤️❤️❤️❤️" },
        { type: "audio", src: "assets/audio/dia23.mp3", audioVolume: 0.3}
  ] },
  { day: 24, type: "custom", title: "🎄Nochebuenaaaaa❤️", blocks: [
    { type: "text", message: "Holiii mi amoooor 🥰🥰" },
        { type: "text", message: "Antes de nada, ¡¡¡FELIZ NOCHEBUENAAAA!!! AJSKDAJ. Espero que hoy pases un día y una noche bonita junto a tu familia, tus hermanos, tu papi y tus cuñadas ❤️" },
        { type: "image", src: "assets/images/Dia24/1.gif"},
        { type: "text", message: "Y bueno, también quería aprovechar para decirte que, sé que estas fechas ya no las disfrutas tanto y no te hacen especial ilusión por todo lo que me has contado. Y aunque sé que no puedo cambiar eso ni hacer que de repente vuelvas a vivir estas fechas de la misma manera, sí que me apetecía intentar aportar mi pequeño granito de arena para que esta Navidad tuvieses alguna cosita diferente y bonita." },
        { type: "text", message: "Por eso he querido prepararte todas estas cositas durante estos días, darte pequeños detalles, hacerte reír, sorprenderte de vez en cuando y recordarte lo mucho que te quiero. Y quiero que sepas que todo esto lo he hecho porque me ha nacido hacerlo, porque me hace muchísima ilusión preparar cositas para ti y hacerte detallitos, porque a parte de que te los mereces, porque disfruto un montón imaginando tu carita al verlas. No tienes que devolverme nada ni sentir que tienes que reaccionar de ninguna manera especial. Con saber que he conseguido sacarte alguna sonrisita, ya me doy más que por satisfecho. 🥺" },
        { type: "image", src: "assets/images/Dia24/2.gif"},
        { type: "text", message: "Y bueno, espero que, aunque sea un poquito, este calendario y todas las tonterías que te he ido preparando hayan conseguido hacerte estas fechas un poquitín más amenas aunque sea. Porque si hay algo que me gusta es verte sonreír, y si encima puedo ser yo quien consiga sacarte alguna de esas sonrisitas, pues imagínate lo feliz que me haces a mí también mimimii🙄❤️" },
        { type: "text", message: "Así que eso amor, disfruta mucho de esta noche, come cositas ricas que seguro prepara tu padre, recibe muchos mimitos y, sobre todo, cuídate mucho. Te mando un achuchón y muchísimos besitos, de esos que algún día espero poder darte en persona, y ojalá algún día poder pasar estas fechas juntitos 🥺🥰" },
        { type: "text", extra: "Feliz Nochebuena, mi vida. Te quiero muchísimo. 🥺❤️🎄" },
        { type: "image", src: "assets/images/Dia24/3.png"},
        { type: "audio", src: "assets/audio/dia24.mp3", audioVolume: 0.3}
  ] },
  // DÍA 25: la ventana grande del centro
  { day: 25, type: "custom", title: "🎄🎅¡FELIZ NAVIDAAAD!🎅🎄", blocks: [
    { type: "text", message: "FELIZ NAVIDAD, MI AMOOOOR 🥰🥰" },
{ type: "text", message: "Y feliz Navidad, Kirito... Bueno, lastimosamente, el día de hoy hemos llegado al final de este calendario. Día 25 ya... Espero que hayas abierto todos los demás días y que te hayan gustado. Espero también que todos estos detallitos, recuerdos, tonterías y sorpresas te hayan sacado muchas sonrisitas durante estos días." },
{ type: "text", message: "Pero bueno, no quería terminar este calendario sin dedicarte una última cosita, y es que esta vez hice algo «distinto», digamos JASDKJ. Te hice una cartita con todo lo que te quiero decir y todo lo que ha significado para mí conocerte. Bueno, tal vez no todo y me he dejado algo, pero eso te lo diré en su momento..." },
{ type: "text", message: "Aquí no tendrás que hacer nada si no quieres, las cosas van pasando solas. Solo tienes que darle a comenzar una vez dentro y ya. Y si quieres, también puedes ir haciendo clic para pasar y deslizar hacia arriba o abajo para ir leyendo. Te aviso de que viene un textaco, lo siento..." },
{ type: "text", message: "Ojalá te guste, mi vida. Te amo. ❤️" },
    { type: "link", url: "./pelicula/index.html", buttonText: "✨HAZ CLICK AQUI PARA QUE EMPIECE LA FUNCIÓN✨", sameTab: true},
    { type: "image", src: "assets/images/Dia25/1.jpg"}
  ] }
];
