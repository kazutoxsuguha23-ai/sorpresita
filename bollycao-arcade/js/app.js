// Navegación entre pantallas y música
const musSala = crearMusica(AJUSTES.sonidos.musicaSala, AJUSTES.sonidos.volumenSala);
const musQuiz = crearMusica(AJUSTES.sonidos.musicaQuiz, AJUSTES.sonidos.volumenQuiz);
function musicaPantalla(id) { // sala, Gachapon y colección: música de la sala. Cada minijuego: la suya
  (id === "sala" || id === "gacha" || id === "coleccion") ? musSala.on() : musSala.off();
  id === "quiz" ? musQuiz.on() : musQuiz.off();
}
function mostrar(id) {
  Run.parar();
  document.querySelectorAll(".pantalla").forEach(p => p.classList.toggle("activa", p.id === id));
  window.scrollTo(0, 0);
  musicaPantalla(id);
  if (id === "run") Run.iniciar();
  if (id === "quiz") Quiz.iniciar();
  if (id === "gacha") Gacha.abrir();
  if (id === "coleccion") Coleccion.abrir();
  actualizarMonedas();
}
document.addEventListener("click", e => { const b = e.target.closest("[data-ir]"); if (b) mostrar(b.dataset.ir); });
document.addEventListener("keydown", e => {
  if ((e.key === "Enter") && e.target.matches(".maquina")) mostrar(e.target.dataset.ir);
});
document.getElementById("btnEmpezar").onclick = () => {
  musSala.on(); // se activa aquí, con el toque, para que el móvil permita el sonido
  const i = document.getElementById("inicio"); i.classList.add("saliendo");
  setTimeout(() => { i.classList.remove("saliendo"); mostrar("sala"); }, 600);
};
Almacen.cargar(); actualizarMonedas();
// Al salir de la web (móvil: cambiar de app o bloquear) se silencia; al volver, continúa
document.addEventListener("visibilitychange", () => {
  const id = document.querySelector(".pantalla.activa").id;
  if (document.hidden) { musSala.off(); musQuiz.off(); Run.silenciar(); }
  else if (id !== "inicio") { musicaPantalla(id); if (id === "run") Run.reanudar(); }
});
