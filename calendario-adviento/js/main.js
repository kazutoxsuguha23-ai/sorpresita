/* Arranque y coordinación. */
(function (A) {
  document.addEventListener("DOMContentLoaded", () => {
    const cfg = A.CONFIG, today = A.DateManager.getToday(cfg, location.search);
    document.title = cfg.name;
    document.getElementById("title").textContent = cfg.title;
    document.getElementById("subtitle").textContent = cfg.subtitle;
    document.getElementById("welcome").textContent = cfg.welcome;
    if (cfg.showCountdown) {
      const n = A.DateManager.daysUntilChristmas(today, cfg.year), c = document.getElementById("countdown");
      c.textContent = n > 1 ? `Faltan ${n} días para Navidad` : n === 1 ? "Mañana es Navidad" : n === 0 ? "¡Feliz Navidad!" : "";
    }
    if (cfg.testMode) { const t = document.getElementById("test-banner"); t.hidden = false;
      t.textContent = `MODO DE PRUEBAS · fecha simulada ${today.y}-${String(today.m).padStart(2, "0")}-${String(today.d).padStart(2, "0")}`; }
    const sc = cfg.scene || {};
    if (!sc.enabled) { document.getElementById("scene").hidden = true; document.documentElement.style.setProperty("--scene-h", "0px"); document.getElementById("sky").hidden = true; }
    else { if (!sc.santa) document.querySelector(".santa").hidden = true;
      document.documentElement.style.setProperty("--santa-s", (sc.santaSeconds || 28) + "s"); }
    A.Music.init(cfg); A.Animation.applyTheme(cfg); A.Animation.ambient(cfg.animation);
    A.Storage.init(cfg.year); A.Modal.init(); A.Calendar.init(cfg, today);
    document.getElementById("reset").addEventListener("click", () => {
      if (confirm("¿Seguro que quieres reiniciar el progreso? Todas las ventanas volverán a cerrarse.")) A.Calendar.reset();
    });
  });
})((globalThis.Advent = globalThis.Advent || {}));
