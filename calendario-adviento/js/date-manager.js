/* Validación de fechas. Trabaja con (año, mes, día) como números para evitar problemas de zona horaria. */
(function (A) {
  /** Devuelve {y,m,d} de "hoy" según la configuración (modo pruebas, ?fecha=, zona horaria). */
  function getToday(cfg, search) {
    let iso = null;
    if (cfg.testMode) {
      const q = search && /[?&]fecha=(\d{4}-\d{2}-\d{2})/.exec(search);
      iso = q ? q[1] : cfg.testDate;
    }
    if (iso) { const [y, m, d] = iso.split("-").map(Number); return { y, m, d }; }
    const now = new Date();
    if (cfg.timeZone) {
      const p = new Intl.DateTimeFormat("en-CA", { timeZone: cfg.timeZone, year: "numeric", month: "2-digit", day: "2-digit" }).format(now).split("-").map(Number);
      return { y: p[0], m: p[1], d: p[2] };
    }
    return { y: now.getFullYear(), m: now.getMonth() + 1, d: now.getDate() };
  }

  /** ¿Se puede abrir el día `day` (1-25) en la fecha `today` ({y,m,d}) del calendario `year`? */
  function canOpenDay(day, today, year) {
    if (!Number.isInteger(day) || day < 1 || day > 25) return false;
    if (today.y < year) return false;
    if (today.y > year) return true;
    if (today.m < 12) return false;
    return today.d >= day;
  }

  /** Días hasta el 25 de diciembre; negativo si ya pasó. */
  function daysUntilChristmas(today, year) {
    return Math.round((Date.UTC(year, 11, 25) - Date.UTC(today.y, today.m - 1, today.d)) / 86400000);
  }
  A.DateManager = { getToday, canOpenDay, daysUntilChristmas };
})((globalThis.Advent = globalThis.Advent || {}));
