/* Pantalla LINK START + animación de conexión. También define ayudas comunes (SAO.$, SAO.el). */
(function () {
  const S = window.SAO = window.SAO || {}, $ = S.$ = id => document.getElementById(id);
  S.el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x !== undefined) e.textContent = x; return e; };
  const sfx = {};   // sonidos del menú: S.sfx("abrir" | "click" | "cerrar"), rutas en data/jugador.js
  S.sfx = n => { const src = (window.SAO_JUGADOR.sonidos || {})[n]; if (!src) return; const a = sfx[n] || (sfx[n] = new Audio(src)); a.volume = 0.8; a.currentTime = 0; a.play().catch(() => {}); };
  const J = window.SAO_JUGADOR, reduce = matchMedia("(prefers-reduced-motion: reduce)").matches, W = $("warp"), q = s => W.querySelector(s);
  let timers = [], done = false;
  const at = (ms, f) => timers.push(setTimeout(f, ms));
  const on = (sel, a, b) => { at(a, () => q(sel).classList.add("on")); if (b) at(b, () => q(sel).classList.remove("on")); };
  const dots = (id, from, n, step) => { for (let i = 1; i <= n; i++) at(from + i * step, () => { $(id).textContent = "●".repeat(i); }); };
  function finish() {   // destello blanco y entrada a Aincrad
    if (done) return; done = true; timers.forEach(clearTimeout); $("flash").classList.add("on");
    setTimeout(() => { W.hidden = true; S.showScene(); $("flash").classList.remove("on"); }, 700);
  }
  /* Secuencia calcada del vídeo de referencia (tiempos en ms desde que se pulsa LINK START, 19 s, igual que su audio):
     0-2s oscuro→blanco · 2-5s estallido de rayos de colores · 6-8s comprobación de los 5 sentidos · 9s Language ·
     10-12s Log in · 12-14s registro de personaje (nombre) · 14-16s Welcome to SAO · 16-18s rayos azules y destello */
  $("link").addEventListener("click", () => {
    $("link").disabled = true; if (S.prepareMusic) S.prepareMusic(); $("intro").classList.add("out"); W.hidden = false;
    const snd = J.sonidoInicio; if (snd) { const a = new Audio(snd); a.play().catch(() => {}); }   // si no hay archivo, no pasa nada
    $("regname").textContent = J.nombreRegistro || "Asuna(F)";   // aquí iba "Kirito(M)"
    $("skip").onclick = finish;
    if (reduce) { on(".welcome", 0); at(1800, finish); return; }
    at(30, () => q(".veil").classList.add("go"));
    on(".dot", 2000, 2900);
    at(2900, () => { q(".burst").className = "burst s1"; }); at(3300, () => { q(".burst").className = "burst s2"; }); at(4800, () => { q(".burst").className = "burst s0"; });
    on(".pair", 5000, 5900);
    on(".bl", 5900, 8000); on(".rings", 5900, 8000);
    ["Vision", "Hearing", "Touch", "Smell", "Taste"].forEach((t, i) => at(6000 + i * 250, () => { $("sense").textContent = t; }));
    on(".greens", 8000, 9000); on(".lang", 9000, 10000); on(".login", 10000, 12000);
    dots("acc", 10200, 9, 80); dots("pw", 11000, 8, 90);
    on(".reg", 12000, 14000); at(13000, () => $("yes").classList.add("y"));
    at(14000, () => q(".dim").classList.add("on")); on(".welcome", 14000, 16000); at(16000, () => q(".dim").classList.remove("on"));
    at(16000, () => { q(".bray").className = "bray s1"; }); at(16500, () => { q(".bray").className = "bray s2"; });
    at(18000, finish);
  });
})();
