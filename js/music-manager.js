/* Música de fondo: botón para silenciar, respeta el bloqueo de reproducción automática del navegador
   y se pausa sola mientras suena un audio o vídeo dentro de una casilla (y vuelve al terminar). */
(function (A) {
  const KEY = "advent-music-off";
  let audio, btn, wantOn = true, ducked = false;

  const inModal = el => el && el.closest && el.closest("#modal");
  const anyModalPlaying = () => [...document.querySelectorAll("#modal audio,#modal video")].some(m => !m.paused && !m.ended);

  function update() {
    if (!audio) return;
    if (wantOn && !ducked) audio.play().catch(() => {});   // si el navegador lo bloquea, se reintenta en el primer clic
    else audio.pause();
  }
  function sync() {
    btn.setAttribute("aria-pressed", String(wantOn));
    btn.setAttribute("aria-label", wantOn ? "Silenciar música de fondo" : "Activar música de fondo");
  }

  function init(cfg) {
    const m = cfg.music || {};
    btn = document.getElementById("music-toggle");
    if (!m.enabled || !m.src) return;
    try { wantOn = localStorage.getItem(KEY) !== "1"; } catch (e) { /* sin almacenamiento: sigue activada */ }
    audio = new Audio(m.src); audio.loop = true; audio.volume = typeof m.volume === "number" ? m.volume : 0.4;
    audio.addEventListener("error", () => { console.warn("No se pudo cargar la música de fondo: " + m.src); btn.hidden = true; });
    btn.hidden = false; sync();
    btn.addEventListener("click", () => {
      wantOn = !wantOn; sync();
      try { localStorage.setItem(KEY, wantOn ? "0" : "1"); } catch (e) {}
      update();
    });
    // Los navegadores exigen un gesto del usuario para reproducir: lo intentamos ya y en la primera interacción.
    const unlock = e => { if (!btn.contains(e.target)) update(); };
    ["pointerdown", "keydown"].forEach(ev => document.addEventListener(ev, unlock));
    audio.addEventListener("playing", () => ["pointerdown", "keydown"].forEach(ev => document.removeEventListener(ev, unlock)), { once: true });
    update();
    // Pausa la música de fondo mientras suena el audio/vídeo de una casilla
    document.addEventListener("play", e => { if (inModal(e.target)) { ducked = true; update(); } }, true);
    const end = e => { if (inModal(e.target) && !anyModalPlaying()) { ducked = false; update(); } };
    document.addEventListener("pause", end, true); document.addEventListener("ended", end, true);
  }
  A.Music = { init };
})((globalThis.Advent = globalThis.Advent || {}));
