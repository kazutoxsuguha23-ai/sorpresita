/* ============================================================
   CONFIGURACIÓN: aquí se cambia todo. No hace falta tocar nada más.
   Los tiempos van en milisegundos (1000 = 1 segundo).
   Cuidado con las comillas y las comas al editar.
   ============================================================ */
window.CONFIG = {
  tituloPestana: "Nuestra película",

  inicio: {
    frase: "Espero que estes lista para este último día...🙄",
    boton: "COMENZAR"
  },

  historia: {
    // Cada elemento es una pantalla. Usa \n\n para separar párrafos.
    fragmentos: [
      "Todo empezó como empiezan las cosas pequeñas.\n\nSin avisar.",
      "Un mensaje.\n\nLuego otro.\n\nY, sin darme cuenta, ya estaba esperando el siguiente con una sonrisita tonta cada vez...",
      "Vinieron las conversaciones largas, las llamadas que no querían terminar y las risas por cualquier tontería.",
      "En algún momento dejaste de ser alguien con quien hablaba.\n\nY pasaste a ser mi parte favorita del día.",
      "Así que hoy quise contártelo todo...\n\nEspero que te guste este último día...\n\nNo puedo prometer no llorar escribiendo..."
    ],
    retrasoPorPalabra: 160,   // velocidad de aparición (menos = más rápido)
    duracionEntrada: 1200,    // fundido de entrada de cada palabra
    duracionSalida: 700,      // fundido de salida del fragmento
    esperaAutomatica: 3000,   // ms con el texto completo antes de pasar solo (0 = desactivado)
    pistaContinuar: "toca para continuar"   // "" para ocultarla
  },

  creditos: {
    velocidad: 42,            // píxeles por segundo
    velocidadPulsando: 180,   // píxeles por segundo al mantener pulsado
    espaciado: 34,            // separación entre textos (píxeles)
    espacioBloque: 110,       // altura de cada { type: "spacer" }

    // Tipos: "heading" (título), "text", "highlight" (destacado),
    //        "divider" (línea dorada), "spacer" (hueco)
    contenido: [
      { type: "text", text: "Holi, mi vidaaaa ❤️❤️❤️" },
      { type: "text", text: "Antes de nada, ¡¡¡FELIZ NAVIDAAAAAAAD!!! Espero que pases un día muy bonito, rodeada de todas esas personitas a las que quieres, que disfrutes muchísimo, que comas cositas muy ricas y que tengas un día precioso. 🥰" },
      { type: "text", text: "Y bueno... a falta de dos días para que hagamos cuatro meses desde que nos conocemos, quería aprovechar este momento para decirte algunas cositas que llevo dentro y que, aunque seguramente ya te haya repetido muchas veces durante estos días y ya estés cansada de escuchar JAKSDJ, pero yo nunca me cansaré de decirte." },
      { type: "text", text: "Sinceramente, se me ha pasado volando. Parece que fue ayer aquel 27 de agosto, cuando no esperaba conocer a nadie, cuando después de todo lo que había pasado no tenía especialmente ilusión por conocer a alguien nuevo, y de repente apareciste tú. No te esperaba, no sabía que acabaría conociendo a alguien como tú y mucho menos que, en tan poquito tiempo, llegarías a significar tantísimo para mí." },
      { type: "text", text: "Y es que, aunque hayan pasado solamente cuatro meses, me has hecho sentir la persona más feliz del mundo, y lo digo completamente en serio. Antes de conocerte llevaba muchísimo tiempo sin disfrutar realmente de las cosas, sin tener demasiadas ganas de hacer nada, sin esa ilusión por levantarme cada día y disfrutar de lo que me rodeaba. Muchas veces sonreía por sonreír, aunque por dentro no estuviese precisamente bien. Y no era algo de unos días o unas semanas, llevaba así bastante tiempo." },
      { type: "text", text: "Pero entonces te conocí y, poco a poco, empezaron a cambiar muchas cosas. Me devolviste las ganas de sonreír, de ilusionarme, de hacer planes, de soñar con un futuro bonito y, sobre todo, de volver a querer compartir mi vida con alguien. Me has hecho descubrir lo bonito que es sentirse querido y amado, y no sabes lo muchísimo que significa eso para mí." },
      { type: "text", text: "Como sabes, también tengo mis complejos, mis inseguridades y mis cositas. Hay veces que ni yo mismo soy capaz de ver las cosas bonitas que otras personas pueden ver en mí y eso que yo soy el que te suele decir a ti que ojalá te veas con mis ojitos jsjsjs. Por eso, que tú me valores, que me respetes, que me quieras y que tengas esos detalles tan bonitos conmigo significa muchísimo. Puede que a veces no sepa expresártelo como me gustaría, pero créeme cuando te digo que valoro cada una de esas cosas muchísimo más de lo que podría explicarte con palabras. Nunca antes me había sentido así, nunca había estado tan enamorado de alguien y nunca había tenido tantas ganas de compartir algo tan bonito con otra persona." },
      { type: "text", text: "Sé que no todo ha sido siempre fácil. Hemos tenido conversaciones y momentos que no han sido precisamente bonitos, sabemos que la distancia es complicada y que todavía tenemos pendiente ese momento de conocernos en persona. Y créeme que no sabes las ganas que tengo de que llegue ese día. No sabes como me gustaría poder estar a dos pasos de ti, de poder darte un abrazo cuando lo necesites, de estar a tu lado cuando estés malita, de llevarte a cenar, de dar paseos contigo, de hacer planes por muy tontos que sean y, simplemente, de poder disfrutar de tu compañía sin tener que despedirnos a través de una pantalla." },
      { type: "text", text: "También sé que todavía no somos pareja, que acordamos dejar esa decisión para cuando podamos vernos y que hay muchas cosas que todavía tenemos que descubrir el uno del otro. No quiero adelantar acontecimientos ni que sientas que tienes que tener todas las respuestas ahora mismo. Pero sí quiero que sepas algo: yo quiero que seas tú. Quiero que seas tú la persona con la que pueda compartir todas esas pequeñas cosas del día a día, con la que pueda construir un futuro y con la que pueda vivir muchísimos momentos que todavía ni siquiera imaginamos." },
      { type: "text", text: "Sé que tienes tus miedos, que has pasado por situaciones que te han hecho daño y que sé que quizá no siempre sea fácil volver a confiar o dejarse llevar. Sé que tienes miedo de querer a alguien, de abrirte y dejar que esa persona forme parte de tu vida para que después termine marchándose. Y también sé que te preocupa que, cuando por fin nos veamos, las cosas puedan ser diferentes a como las imaginamos, que quizá no sintamos lo mismo en persona o que yo pueda terminar alejándome de ti si no sale como esperamos." },
      { type: "text", text: "Y quiero que sepas que entiendo esos miedos. No quiero que sientas que tienes que esconderlos conmigo ni que tengas que fingir que no existen. Yo también tengo mis propios miedos, por supuesto que los tengo. Tengo miedo de no gustarte en persona, de que las cosas no sean como esperamos, de que puedas terminar alejándote de mí... Tengo miedo de perderte, María, porque te has convertido en alguien increíblemente importante para mí. Pero, aun así, quiero seguir conociéndote, seguir compartiendo momentos contigo y seguir intentando que esto tan bonito que tenemos pueda crecer poquito a poco." },
      { type: "text", text: "A mí me gustaría muchísimo que pudiésemos dar ese pasito más, que llegase el día de conocernos, que pudiésemos abrazarnos por fin y descubrir cómo nos sentimos estando el uno delante del otro. Y si los dos seguimos sintiendo lo mismo, me encantaría que pudiésemos intentar construir algo juntos, ir conociéndonos todavía más y ver hasta dónde podemos llegar. No quiero que tengamos que correr ni que sintamos que tenemos que decidirlo todo de golpe. Me gustaría que fuésemos poco a poco, disfrutando de cada paso sin presiones ni nada." },
      { type: "text", text: "Y hay algo que también quiero que tengas muy presente: pase lo que pase cuando llegue ese momento, salga bien o las cosas terminen siendo diferentes a lo que esperamos, vas a seguir teniéndome aquí. Claro que deseo con todas mis fuerzas que salga bien, que nos gustemos todavía más en persona y que podamos vivir todas esas cositas que tantas veces hemos imaginado. Es lo que quiero y lo que más ilusión me hace. Pero no quiero que tengas miedo de conocerme pensando que, si no sale como esperamos, vas a perderme también. Todo lo que hemos compartido, nuestras conversaciones, nuestras risas, nuestros momentos y todo el cariño que nos hemos dado ya tiene muchísimo valor para mí. Y eso no va a dejar de tenerlo simplemente porque las cosas puedan tomar un camino diferente. Eres alguien muy importante para mí y no quiero que sientas que tienes que demostrarme nada ni que todo tiene que salir perfecto para que sigas siendo especial en mi vida." },
      { type: "text", text: "No sé qué nos deparará el futuro, ni cómo serán las cosas cuando por fin podamos estar juntos en persona. Lo que sí sé es que me hace muchísima ilusión descubrirlo contigo. Quiero que estemos bien, que nos sintamos cómodos el uno con el otro, que podamos hablar de cualquier cosa, reírnos de cualquier tontería, apoyarnos en los días malos y disfrutar muchísimo de los buenos. No quiero que tengas que ser alguien diferente conmigo, quiero que puedas ser tú misma, con tus días buenos, tus días malos, tus virtudes y tus defectillos, porque todo eso también forma parte de ti, al igual que yo también tengo los míos..." },
      { type: "text", text: "Y aunque no pueda prometerte que voy a ser perfecto, porque sé que no lo soy ni lo seré, sí puedo prometerte que voy a esforzarme por cuidarte, respetarte, escucharte y darte todo el cariño que pueda y mereces. Quiero que te sientas querida, valorada y acompañada. Porque tú te mereces cosas bonitas, te mereces que te quieran bien, te mereces que te traten bien y, si me dejas, me gustaría poder demostrártelo y aportar muchas de esas cositas a tu vida." },
      { type: "text", text: "Tu sonrisa es de las cosas más bonitas que he tenido la suerte de conocer, y ojalá poder seguir viéndola durante muchísimo, muchísimo tiempo🥺❤️" },
      { type: "text", text: "Y bueno, después de todo este testamento JSJSJADK, también me gustaría saber qué piensas tú de todo esto. ¿Qué me dices cielo? ¿A ti también te hace ilusión pensar en que podamos dar ese pasito más cuando nos conozcamos? ¿Te gustaría que fuésemos descubriendo poquito a poco qué puede salir de todo esto? Me gustaría saber cómo lo ves tú, qué sientes y qué te gustaría que viviésemos juntos. No tienes que tener todas las respuestas ni decidir nada ahora mismo, simplemente quiero escucharte y saber qué tienes tú en ese corazoncito. Al final, esto es cosa de los dos 🥺" },
      { type: "text", text: "Te amo muchísimo mi amor. Gracias por aquel 27 de agosto, por aparecer cuando menos lo esperaba y por convertirte, sin darte cuenta, en alguien tan especial para mí ❤️❤️❤️" },
      { type: "spacer" },
      { type: "highlight", text: "Y si pudiera volver atrás y encontrarme de nuevo con aquel tweet de Kingdom Hearts, volvería a responderte una y mil veces más 🥰🥺🥺🥺" }
    ]
  },

  final: {
    mensaje: "Feliz Navidad, mi vida. Y ojalá esta sea solamente la primera de muchísimas Navidades que algún día podamos compartir juntitos ❤️💜",
    textoSecundario: "Tu Bollycao",      // opcional
    corazon: true,
    duracionAparicion: 4500
  },

  musica: {
    activada: true,
    archivo: "assets/music/cancion.mp3",
    bucle: true,
    volumen: 0.3              // de 0 a 1
  },

  duracionTransicion: 1800    // cambio entre las partes de la película
};
