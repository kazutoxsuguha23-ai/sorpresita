/* Persistencia con localStorage (con respaldo en memoria si falla). Guarda SOLO qué días se abrieron. */
(function (A) {
  let memory = [], key = "advent-opened";
  function init(year) { key = "advent-" + year + "-opened"; }
  function load() {
    try { const v = JSON.parse(localStorage.getItem(key) || "[]"); memory = Array.isArray(v) ? v : []; }
    catch (e) { console.warn("localStorage no disponible; el progreso no se guardará.", e); }
    return new Set(memory);
  }
  function markOpened(day) {
    if (!memory.includes(day)) memory.push(day);
    try { localStorage.setItem(key, JSON.stringify(memory)); } catch (e) { console.warn("No se pudo guardar", e); }
  }
  function reset() { memory = []; try { localStorage.removeItem(key); } catch (e) { console.warn(e); } }
  A.Storage = { init, load, markOpened, reset };
})((globalThis.Advent = globalThis.Advent || {}));
