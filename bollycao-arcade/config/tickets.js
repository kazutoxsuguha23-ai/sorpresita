// ============ TICKETS (PREMIOS) ============
// Estos son tickets de EJEMPLO. Cámbialos por los tuyos.
// id: nombre único sin espacios (no lo repitas ni lo cambies después de jugar, o se pierde el progreso de ese ticket)
// rareza: "comun", "rara", "epica", "mitica" o "legendaria"
// icono: un emoji (🎟️) o la ruta de una imagen, por ejemplo "images/tickets/abrazo.png"
// disponible: true = puede salir, false = de momento no sale
const TICKETS = [
  {
    id: "t01",
    nombre: "Vale por una cartita",
    descripcion: "Una cartita escrita especialmente para ti, llena de cositas bonitas que quiero decirte. ❤️",
    rareza: "comun",
    icono: "💌",
    disponible: true
  },
  {
    id: "t02",
    nombre: "Vale por una tarde/noche de jueguitos",
    descripcion: "Tú eliges a qué jugamos y yo pongo las ganas de pasar tiempo contigo.",
    rareza: "comun",
    icono: "🎮",
    disponible: true
  },
  {
    id: "t03",
    nombre: "Vale por una tarde/noche de pelis",
    descripcion: "Tú eliges la película, preparamos algo rico y disfrutamos de una sesión de cine juntitos.",
    rareza: "comun",
    icono: "🍿",
    disponible: true
  },
  {
    id: "t04",
    nombre: "Vale por unas flores",
    descripcion: "Un ramito de flores para recordarte lo preciosa que eres y lo mucho que me gustas y te amo. 🌷",
    rareza: "rara",
    icono: "💐",
    disponible: true
  },
  {
    id: "t05",
    nombre: "Vale por abrir sobres juntitos",
    descripcion: "Una sesión de abrir sobres de One Piece juntos cuando nos veamos, yo los pongo (aunque no muchos seguramente T_T)",
    rareza: "rara",
    icono: "🃏",
    disponible: true
  },
  {
    id: "t06",
    nombre: "Vale por una sorpresa",
    descripcion: "Tengo que prepararte un detallito sorpresa. No puedes preguntar qué es, que pierde la gracia. 😝",
    rareza: "rara",
    icono: "🎁",
    disponible: true
  },
  {
    id: "t07",
    nombre: "Vale por mimitos",
    descripcion: "Una buena dosis de besitos, caricias, abrazos y todos los mimitos que quieras. Sin límite de existencias.",
    rareza: "epica",
    icono: "🥰",
    disponible: true
  },
  {
    id: "t08",
    nombre: "Vale por un paseo",
    descripcion: "Una tarde paseando juntitos, descubriendo sitios, hablando de nuestras cositas y disfrutando de tenernos cerquita.",
    rareza: "epica",
    icono: "🌸",
    disponible: true
  },
  {
    id: "t09",
    nombre: "Vale por un abrazo infinito",
    descripcion: "Un abrazo de esos que duran muchísimo, en los que no hace falta decir nada y en los que no pienso soltarte. ❤️",
    rareza: "mitica",
    icono: "💑",
    disponible: true
  },
  {
    id: "t10",
    nombre: "Vale por una cita",
    descripcion: "Una cita preparada para nosotros dos, con nuestro plan, nuestros caprichitos y muchos momentos bonitos que recordar, cuando tu quieras, tu eliges día.",
    rareza: "legendaria",
    icono: "💘",
    disponible: true
  },
  {
    id: "t11",
    nombre: "Vale por un día haciendo lo que quieras",
    descripcion: "Durante un día tú eliges que hacer, o que hago, lo que se te venga en gana. Hoy mandas tú, mi niña. 👑",
    rareza: "legendaria",
    icono: "👑",
    disponible: true
  }
];
