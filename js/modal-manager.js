/* Ventana de contenido: apertura/cierre, foco y tecla Esc. */
(function (A) {
  let modal, lastFocus, onClose;
  function init() {
    modal = document.getElementById("modal");
    document.getElementById("modal-close").addEventListener("click", close);
    modal.addEventListener("click", e => { if (e.target === modal) close(); });
    document.addEventListener("keydown", e => { if (e.key === "Escape" && !modal.hidden) close(); });
  }
  function open(day, cb, originEl) {
    lastFocus = document.activeElement; onClose = cb;
    document.getElementById("modal-title").textContent = day.title || "Día " + day.day;
    A.Content.render(day, document.getElementById("modal-body"));
    modal.hidden = false;
    const card = modal.querySelector(".modal-card");
    if (originEl) { const r = originEl.getBoundingClientRect(); // el zoom nace en el centro de la ventana pulsada
      card.style.transformOrigin = (r.left + r.width / 2 - card.offsetLeft) + "px " + (r.top + r.height / 2 - card.offsetTop) + "px"; }
    requestAnimationFrame(() => modal.classList.add("show"));
    document.getElementById("modal-close").focus();
  }
  function close() {
    modal.classList.remove("show");
    modal.querySelectorAll("audio,video").forEach(m => m.pause());
    setTimeout(() => { modal.hidden = true; document.getElementById("modal-body").replaceChildren(); }, 250);
    if (lastFocus) lastFocus.focus();
    if (onClose) onClose();
  }
  let toastTimer;
  /** Aviso breve (usado para los mensajes de ventana bloqueada). */
  function toast(text) {
    const t = document.getElementById("toast");
    t.textContent = text; t.hidden = false; void t.offsetWidth; t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { t.classList.remove("show"); setTimeout(() => { t.hidden = true; }, 300); }, 2800);
  }
  A.Modal = { init, open, close, toast };
})((globalThis.Advent = globalThis.Advent || {}));
