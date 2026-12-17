/* ===========================================================
   LOGROS — EDITA SOLO ESTE ARCHIVO
   desbloqueados: nombre, descripcion, foto (opcional, pequeña), fecha (opcional), icono (emoji si no hay foto)
   bloqueados:    nombre, descripcion (salen en gris con candado)
   secretos:      un número (cuántos "???" quieres) o una lista [{ pista: "..." }, ...]
   =========================================================== */
window.LOGROS = {
  titulo: "Nuestros logros",
  subtitulo: "Todo lo que hemos conseguido juntos",   // INSERTAR AQUÍ TU SUBTÍTULO
  volverUrl: "../index.html",                          // a dónde lleva el botón "Volver"
  musica: { src: "../assets/audio/dia17.mp3", volumen: 0.1 },   // volumen de 0 a 1
  desbloqueados: [
    // INSERTAR AQUÍ TUS LOGROS. Foto: copia la imagen a pagina-logros/fotos/ y escribe su ruta.
    { nombre: "🏆 El comienzo de una aventura", descripcion: "Conocer a una personita por un tweet de Kingdom Hearts y acabar haciendome la persona más feliz del planeta", foto: "fotos/1.jpg", fecha: "27/08/2026" },
    { nombre: "🎙️ ¿Una llamadita?", descripcion: "Conseguir la primera llamada y que dure casi 6 horas 😱", foto: "fotos/2.jpg", fecha: "30/08/2026"},
    { nombre: "📸 Superando la vergüenza", descripcion: "Sobrevivir a nuestra primera videollamada y descubrir que detrás de la pantalla había una chica preciosa e increíble", foto: "fotos/3.jpg", fecha: "4/09/2026"},
    { nombre: "💬 Daily Chat", descripcion: "Superar los 80000 mensajes por WhatsApp y seguir teniendo cosas que contarnos cada día", foto: "fotos/4.jpg"},
    { nombre: "⚔️ Besto Match", descripcion: "Ponernos fotos Matching de pareja de Kirito y Asuna en Discord y Twitter y ser representados por ellos dos jsjs", foto: "fotos/5.jpg", fecha: "20/09/2026"},
    { nombre: "❤️ Primer Te Amo", descripcion: "Primera vez que se dijo Te Amo", foto: "fotos/6.jpeg", fecha: "13/09/2026"},
    { nombre: "👶 Paternidad inesperada", descripcion: "Adoptar a nuestra pequeña Kuromi y convertirnos en ''Padres'' sin haberlo planeado.", foto: "fotos/7.jpg", fecha: "21/11/2026"},
    { nombre: "1️⃣ Primer mes", descripcion: "Por hacer un mesecito", foto: "fotos/8.jpeg", fecha: "27/09/2026"},
    { nombre: "💏 Tres meses", descripcion: "Por seguir aguantando tres mesecitos...", foto: "fotos/9.jpeg", fecha: "27/11/2026"},
    { nombre: "🎂 Tu primer cumple conmigo (a distancia jsjs)", descripcion: "Por vivir tu primer cumple de muchos juntitos aunque sea a la distancia...", foto: "fotos/10.jpeg", fecha: "02/10/2026"},
    { nombre: "🌾 Día de las flores amarillas", descripcion: "Primeras flores amarillas", foto: "fotos/11.jpeg", fecha: "21/09/2026"},
    { nombre: "📸 Primera foto enviada", descripcion: "Primera vez que enviaste una foto", foto: "fotos/12.jpeg", fecha: "31/08/2026"},
    { nombre: "👓 Primera foto recibida", descripcion: "Primera vez que recibes una foto mía", foto: "fotos/13.jpeg", fecha: "8/09/2026"},
    { nombre: "💕 Emotes", descripcion: "Nuestros dos corazones", foto: "fotos/14.jpeg", fecha: "23/09/2026"},
    { nombre: "🍫 Bollycao", descripcion: "Primer mote cariñoso que me pusiste", foto: "fotos/15.jpeg", fecha: "28/11/2026"},
    { nombre: "🔑 Mi Keyblader chiquita", descripcion: "Mote cariñoso que te puse yo por ser mas chiquita que yo mimimi", foto: "fotos/16.jpeg", fecha: "28/11/2026" },
    { nombre: "🩹 Primera ''crisis'' superada", descripcion: "Primer contratiempo superado, aquel día casi se me cae el mundo de pensar que te perdia...🥺", foto: "fotos/17.jpeg", fecha: "07/11/2026" },
    { nombre: "🔥 La cosa está que arde", descripcion: "Primera conversación horny que tuvimos", foto: "fotos/18.jpeg", fecha: "07/09/2026"},
    { nombre: "🛐 Pantalla protegida por amor", descripcion: "Primer fondo de pantalla que pusimos", foto: "fotos/19.jpeg", fecha: "08/09/2026"},
    { nombre: "💞 Mi mundo", descripcion: "Poder decir que es el amor de mi vida", foto: "fotos/20.jpeg"}



    
  ],
  bloqueados: [
    { nombre: "Primer abrazo", descripcion: "Por desbloquear el abrazo que llevamos tanto tiempo esperando." },
    { nombre: "Primera cita oficial", descripcion: "Por salir juntos y fingir que no estamos nerviosos." },
    { nombre: "Primera foto juntos", descripcion: "Por tener por fin una foto que no sea un match de anime JAJAJA." },
    { nombre: "Modo cooperativo: sofá", descripcion: "Por jugar a Kingdom Hearts juntos sin tener que compartir pantalla." },
    { nombre: "Compras irresponsables", descripcion: "Por entrar a una tienda friki a mirar y salir con media tienda." },
    { nombre: "Reunión familiar", descripcion: "Por reunirnos los tres: papá, mamá y nuestra pequeña Kuromi." },
    { nombre: "Un día cualquiera", descripcion: "Por pasar un día entero juntos sin necesitar ningún plan especial." },
    { nombre: "Adiós, kilómetros", descripcion: "Por vernos por fin" },
    { nombre: "¿Cinco minutitos más?", descripcion: "Por quedarse abrazados sin querer separarse." },
    { nombre: "Inventario compartido", descripcion: "Por tener cosas del otro" },
    { nombre: "Jefe final: conocer a la familia", descripcion: "Por superar la presentación oficial a las familias.😱" },
    { nombre: "Aventura cooperativa", descripcion: "Por hacer nuestro primer viaje juntos." },
    { nombre: "Final verdadero", descripcion: "Por llegar a viejecitos y seguir aguantando las tonterías del otro." }
    


  ],
  masBloqueados: 1000000,
  secretos: 6
};
