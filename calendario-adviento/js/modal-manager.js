/* Ventana de contenido: apertura/cierre, foco y tecla Esc. */
(function (A) {
  let modal, lastFocus, onClose, box;
  function init() {
    modal = document.getElementById("modal");
    document.getElementById("modal-close").addEventListener("click", close);
    modal.addEventListener("click", e => { if (e.target === modal) close(); });
    document.addEventListener("keydown", e => { if (e.key !== "Escape") return; if (box) closeZoom(); else if (!modal.hidden) close(); });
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
    closeZoom();
    modal.classList.remove("show");
    modal.querySelectorAll("audio,video").forEach(m => m.pause());
    setTimeout(() => { modal.hidden = true; document.getElementById("modal-body").replaceChildren(); }, 250);
    if (lastFocus) lastFocus.focus();
    if (onClose) onClose();
  }
  /** Muestra una imagen ampliada a pantalla completa; se cierra al pulsar o con Esc. */
  function zoom(src, alt) {
    closeZoom();
    box = document.createElement("div"); box.className = "lightbox"; box.setAttribute("role", "dialog"); box.setAttribute("aria-label", alt || "Imagen ampliada");
    const img = document.createElement("img"); img.src = src; img.alt = alt || "";
    box.append(img); box.addEventListener("click", closeZoom); document.body.append(box);
    requestAnimationFrame(() => box && box.classList.add("show"));
  }
  function closeZoom() {
    if (!box) return;
    const b = box; box = null; b.classList.remove("show"); setTimeout(() => b.remove(), 250);
  }
  let toastTimer;
  /** Aviso breve (usado para los mensajes de ventana bloqueada). */
  function toast(text) {
    const t = document.getElementById("toast");
    t.textContent = text; t.hidden = false; void t.offsetWidth; t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { t.classList.remove("show"); setTimeout(() => { t.hidden = true; }, 300); }, 2800);
  }
  A.Modal = { init, open, close, toast, zoom };
})((globalThis.Advent = globalThis.Advent || {}));
