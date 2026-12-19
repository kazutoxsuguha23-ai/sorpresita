// ============ AJUSTES GENERALES ============
// Aquí cambias rutas de imágenes, rarezas, probabilidades y reglas de monedas.
const AJUSTES = {
  // Imágenes de Bollycao Run (carpeta "images"). Si falta alguna, se dibuja una sustitución sencilla.
  imagenes: {
    // Animaciones de Kuromi: una "hoja" con todos los fotogramas en fila, de izquierda a derecha.
    kuromiCorrer: { archivo: "images/kuromi-correr.png", frames: 6, ms: 90 }, // ms = duración de cada fotograma
    kuromiSalto:  { archivo: "images/kuromi-salto.png",  frames: 6 },         // se reparte a lo largo del salto
    fondo: "images/fondo.png",
    obstaculoSuelo: "images/obstaculo-suelo.png",
    obstaculoAire: "images/obstaculo-aire.png"
  },
  run: {
    escalaKuromi: 0.29,    // tamaño de Kuromi en pantalla (más alto = más grande)
    velocidadInicial: 5,   // velocidad al empezar
    velocidadMax: 1000000,      // velocidad máxima
    aumento: 0.3,          // cuánto sube la velocidad cada segundo
    pixelesPorPunto: 50,   // 1 punto por cada 50 "pasos" de distancia. Más bajo = la puntuación sube MÁS rápido
    puntosPorMoneda: 100   // cada X puntos = 1 moneda
  },
  // Sonidos (carpeta "sounds"). Volumen de 0 (mudo) a 1 (máximo)
  sonidos: {
    musica: "sounds/musica.mp3", volumenMusica: 0.4,  // suena en bucle durante Bollycao Run
    salto: "sounds/salto.mp3",   volumenSalto: 0.2,   // suena al saltar
    musicaSala: "sounds/sala.mp3", volumenSala: 0.2,  // música de la sala (si no existe el archivo, no suena nada)
    musicaQuiz: "sounds/quiz.mp3", volumenQuiz: 0.5                  // música del concurso (vacío = sin música)
  },
  quiz: {
    porcentajeParaMoneda: 50, // % de aciertos necesario para ganar 1 moneda (100 = todas bien, 50 = la mitad)
    segundosPorPregunta: 20    // segundos para responder cada pregunta. 0 = sin límite
  },
  // Rarezas: "prob" es el peso. Más alto = sale más. (Se usan los nombres comun, rara, epica, mitica, legendaria)
  rarezas: {
    comun:      { nombre: "Común",      color: "#9aa0a6", prob: 50 },
    rara:       { nombre: "Rara",       color: "#3ddc84", prob: 28 },
    epica:      { nombre: "Épica",      color: "#3d8bff", prob: 13 },
    mitica:     { nombre: "Mítica",     color: "#b84dff", prob: 7 },
    legendaria: { nombre: "Legendaria", color: "#ffb02e", prob: 2 }
  }
};
