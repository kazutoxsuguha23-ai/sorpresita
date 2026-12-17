/* Escenario de Aincrad: fondo, HUD del jugador y gesto de deslizar hacia abajo. */
(function () {
  const S = window.SAO, $ = S.$, J = window.SAO_JUGADOR;
  let music, muted = false;
  S.prepareMusic = () => {   // se llama al pulsar LINK START (gesto del usuario) para que el navegador permita sonar luego
    if (!J.musicaFondo || music) return;
    music = new Audio(J.musicaFondo); music.loop = true; music.volume = J.volumenMusica ?? 0.5; music.muted = true;
    music.addEventListener("error", () => { $("mute").hidden = true; }); music.play().catch(() => {});
  };
  const startMusic = () => { if (!music) return; music.currentTime = 0; music.muted = muted; music.play().catch(() => {}); };
  $("mute").addEventListener("click", () => { if (!music) return; muted = !muted; music.muted = muted; $("mute").classList.toggle("off", muted); if (music.paused) music.play().catch(() => {}); });
  S.showScene = () => {
    startMusic();
    $("h-name").textContent = J.nombre; $("h-lv").textContent = "Lv." + J.nivel; $("h-uid").textContent = J.uid;
    $("h-hpt").textContent = `HP ${J.hp} / ${J.hpMax}`; $("h-st").textContent = J.estado;
    $("h-hp").style.setProperty("--w", Math.round(J.hp / J.hpMax * 100) + "%");
    $("aincrad").hidden = false;
  };
  let y0 = null, x0 = 0; const sc = $("aincrad");
  sc.addEventListener("pointerdown", e => { y0 = e.clientY; x0 = e.clientX; });
  sc.addEventListener("pointerup", e => { if (y0 !== null && e.clientY - y0 > 70 && Math.abs(e.clientX - x0) < e.clientY - y0) S.openMenu(); y0 = null; });
  sc.addEventListener("pointercancel", () => { y0 = null; });
  $("open").addEventListener("click", () => S.openMenu());   // alternativa al gesto
  document.addEventListener("keydown", e => { if (e.key === "ArrowDown" && !sc.hidden) S.openMenu(); });
})();
