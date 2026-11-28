/* Animaciones: apertura de puertas (coordina clases CSS), destellos y ambiente. */
(function (A) {
  const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const wait = ms => new Promise(r => setTimeout(r, ms));

  function applyTheme(cfg) {
    const s = document.documentElement.style, c = cfg.colors, a = cfg.animation;
    s.setProperty("--bg-top", c.bgTop); s.setProperty("--bg-bottom", c.bgBottom); s.setProperty("--gold", c.gold);
    s.setProperty("--cran", c.cranberry); s.setProperty("--cream", c.cream); s.setProperty("--ink", c.ink);
    s.setProperty("--open-ms", a.openMs + "ms"); s.setProperty("--press-ms", a.pressMs + "ms");
    s.setProperty("--ease", a.easing); s.setProperty("--angle", "-" + a.doorAngleDeg + "deg");
    if (cfg.backgroundImage) document.body.style.backgroundImage = `linear-gradient(#0008,#000a), url("${cfg.backgroundImage}")`;
  }

  function sparkles(door, a) {
    if (!a.sparkles || reduced()) return;
    for (let i = 0; i < a.sparkleCount; i++) {
      const p = document.createElement("i"); p.className = "spark";
      const ang = Math.random() * 6.283, dist = 30 + Math.random() * 60;
      p.style.setProperty("--dx", Math.cos(ang) * dist + "px"); p.style.setProperty("--dy", Math.sin(ang) * dist + "px");
      door.append(p); setTimeout(() => p.remove(), 1000);
    }
  }

  /** Secuencia: pulsar → abrir 3D → destellos → contenido → marcar abierta. */
  async function openDoor(door, a, showContent) {
    const fast = reduced();
    door.classList.add("pressing"); await wait(fast ? 0 : a.pressMs);
    door.classList.remove("pressing"); door.classList.add("opening");
    sparkles(door, a);
    await wait(fast ? 0 : a.contentDelayMs);
    showContent();
    await wait(fast ? 0 : Math.max(0, a.openMs - a.contentDelayMs));
    door.classList.remove("opening");
  }

  function ambient(a) {
    const box = document.getElementById("ambient");
    if (!a.snow || reduced()) return;
    for (let i = 0; i < a.snowCount; i++) {
      const f = document.createElement("i"), size = 2 + Math.random() * 4;
      f.style.cssText = `left:${Math.random() * 100}%;width:${size}px;height:${size}px;opacity:${0.3 + Math.random() * 0.6};` +
        `animation-duration:${(8 + Math.random() * 10) / (a.snowSpeed || 1)}s;animation-delay:${-Math.random() * 15}s`;
      box.append(f);
    }
  }
  A.Animation = { applyTheme, openDoor, ambient };
})((globalThis.Advent = globalThis.Advent || {}));
