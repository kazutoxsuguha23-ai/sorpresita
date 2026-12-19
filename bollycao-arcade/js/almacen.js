// Guardado automático en localStorage (monedas, tickets, ciclo y récord)
const Almacen = {
  clave: "bollycaoArcade",
  d: { monedas: 0, tickets: {}, ciclo: [], record: 0 },
  cargar() { try { Object.assign(this.d, JSON.parse(localStorage.getItem(this.clave)) || {}); } catch (e) {} },
  guardar() { try { localStorage.setItem(this.clave, JSON.stringify(this.d)); } catch (e) {} actualizarMonedas(); },
  sumarMonedas(n) { this.d.monedas += n; this.guardar(); }
};
function actualizarMonedas() { document.querySelectorAll(".monedas").forEach(e => e.textContent = Almacen.d.monedas); }
function esc(s) { return String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c])); }
function iconoHTML(t) { return /[./]/.test(t.icono) ? `<img src="${esc(t.icono)}" alt="">` : `<span>${esc(t.icono)}</span>`; }
function ticketHTML(t) {
  const r = AJUSTES.rarezas[t.rareza];
  return `<div class="ico">${iconoHTML(t)}</div><h3>${esc(t.nombre)}</h3><em>${esc(r.nombre)}</em><p>${esc(t.descripcion)}</p>`;
}

// Música en bucle con encendido/apagado (si no hay archivo indicado, no hace nada)
function crearMusica(src, vol) {
  if (!src) return { on() {}, off() {} };
  const a = new Audio(src); a.loop = true; a.volume = vol;
  return { on() { try { const p = a.play(); if (p) p.catch(() => {}); } catch (e) {} }, off() { a.pause(); } };
}
