/* Genera las 24 ventanas y gestiona sus estados: bloqueada / disponible / abierta. */
(function (A) {
  let cfg, today, opened, list;
  const labels = { locked: "bloqueada", available: "disponible", open: "abierta" };

  function stateOf(day) { return !A.DateManager.canOpenDay(day, today, cfg.year) ? "locked" : opened.has(day) ? "open" : "available"; }

  let lastMsg = -1;
  /** Elige un mensaje al azar de config.js (evitando repetir el mismo dos veces seguidas). */
  function pickLockedMessage() {
    const m = (cfg.lockedMessages && cfg.lockedMessages.length) ? cfg.lockedMessages : ["Todavía no se puede abrir."];
    let i = Math.floor(Math.random() * m.length);
    if (m.length > 1 && i === lastMsg) i = (i + 1) % m.length;
    lastMsg = i; return m[i];
  }

  function paint(btn, day) {
    const s = stateOf(day);
    btn.dataset.state = s;
    btn.classList.toggle("is-open", s === "open");
    btn.setAttribute("aria-label", `Día ${day}, ${labels[s]}`);
    btn.setAttribute("aria-disabled", s === "locked" ? "true" : "false");
  }

  function build() {
    list = document.getElementById("calendar"); list.replaceChildren();
    // 24 ventanas pequeñas en orden mezclado + el día 25 (ventana grande central, al final de la lista)
    const order = [...Array(24).keys()].map(i => i + 1).sort((a, b) => ((a * 7) % 24) - ((b * 7) % 24));
    order.push(25);
    order.forEach((day, i) => {
      const li = document.createElement("li"), b = document.createElement("button");
      b.type = "button"; b.className = "door"; b.dataset.day = day; b.style.setProperty("--i", i);
      b.style.setProperty("--tilt", day === 25 ? "0deg" : ((day * 37) % 5 - 2) * 0.4 + "deg");
      if (day === 25) li.className = "big";
      b.innerHTML = '<span class="inside" aria-hidden="true">✦</span><span class="sash left" aria-hidden="true"></span><span class="sash right" aria-hidden="true"></span><span class="num"></span><span class="lock" aria-hidden="true"></span>';
      b.querySelector(".num").textContent = day;
      b.addEventListener("click", () => activate(b, day));
      paint(b, day); li.append(b); list.append(li);
    });
  }

  function activate(btn, day) {
    const s = stateOf(day);
    if (s === "locked") {
      btn.classList.remove("shake"); void btn.offsetWidth; btn.classList.add("shake");
      A.Modal.toast(pickLockedMessage());   // mensaje aleatorio de CONFIG.lockedMessages
      return;
    }
    const data = A.DAYS.find(d => d.day === day); if (!data) return;
    if (s === "open") return A.Modal.open(data, null, btn);
    if (btn.classList.contains("opening") || btn.classList.contains("pressing")) return;
    A.Animation.openDoor(btn, cfg.animation, () => {
      opened.add(day); A.Storage.markOpened(day); paint(btn, day);
      A.Modal.open(data, null, btn);
    });
  }

  function init(config, today_) { cfg = config; today = today_; opened = A.Storage.load(); build(); }
  function reset() { A.Storage.reset(); opened = A.Storage.load(); build(); }
  A.Calendar = { init, reset };
})((globalThis.Advent = globalThis.Advent || {}));
