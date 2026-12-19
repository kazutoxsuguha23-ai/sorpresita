// Máquina Gachapon (lógica de premios) y Colección (los tickets están en config/tickets.js)
const Gacha = (() => {
  const $ = id => document.getElementById(id);
  function abrir() { Gacha3D.iniciar(); msg(Almacen.d.monedas < 1 ? "Necesitas monedas. ¡Gánalas jugando!" : ""); }
  function msg(t) { $("gachaMsg").textContent = t; }

  function elegir() {
    const disp = TICKETS.filter(t => t.disponible !== false && AJUSTES.rarezas[t.rareza]);
    if (!disp.length) return null;
    let pool = disp.filter(t => !Almacen.d.ciclo.includes(t.id));
    if (!pool.length) { Almacen.d.ciclo = []; pool = disp; } // ciclo completado: se reinicia
    const rars = [...new Set(pool.map(t => t.rareza))];
    let x = Math.random() * rars.reduce((s, r) => s + AJUSTES.rarezas[r].prob, 0), r = rars[0];
    for (const k of rars) { x -= AJUSTES.rarezas[k].prob; if (x < 0) { r = k; break; } }
    const cand = pool.filter(t => t.rareza === r);
    return cand[Math.floor(Math.random() * cand.length)];
  }

  function tirar() {
    if ($("gachaBtn").disabled) return;
    if (Almacen.d.monedas < 1) return msg("No tienes monedas suficientes 💲");
    const t = elegir();
    if (!t) return msg("No hay tickets disponibles. Revisa config/tickets.js");
    msg(""); $("gachaBtn").disabled = true;
    Almacen.d.monedas--; Almacen.d.ciclo.push(t.id);
    Almacen.d.tickets[t.id] = (Almacen.d.tickets[t.id] || 0) + 1; Almacen.guardar();
    Gacha3D.tirar(color => revelar(t, color));
  }
  function revelar(t, color) {
    const r = AJUSTES.rarezas[t.rareza], tk = $("premioTicket"), m = $("premio");
    document.querySelector(".mitad.arriba").style.background = color;
    tk.style.setProperty("--c", r.color); tk.innerHTML = ticketHTML(t);
    m.classList.remove("abierta"); m.classList.remove("oculto");
    setTimeout(() => m.classList.add("abierta"), 700);
  }
  $("gachaBtn").onclick = tirar;
  $("premioCerrar").onclick = () => { $("premio").classList.add("oculto"); Gacha3D.reponer(); $("gachaBtn").disabled = false; abrir(); };
  return { abrir };
})();

const Coleccion = (() => {
  const $ = id => document.getElementById(id);
  function abrir() {
    const g = $("colGrid"); g.innerHTML = ""; $("colDetalle").classList.add("oculto");
    const mios = TICKETS.filter(t => Almacen.d.tickets[t.id] > 0 && AJUSTES.rarezas[t.rareza]);
    $("colCont").textContent = mios.length ? `Tienes ${mios.length} de ${TICKETS.length} tickets. Toca uno para ver su descripción.` : "Aún no tienes tickets. ¡Prueba suerte en el Gachapon!";
    mios.forEach(t => {
      const r = AJUSTES.rarezas[t.rareza], b = document.createElement("button"); b.className = "mini";
      b.style.setProperty("--c", r.color);
      const n = Almacen.d.tickets[t.id];
      b.innerHTML = `<div class="ico">${iconoHTML(t)}</div><b>${esc(t.nombre)}</b><em>${esc(r.nombre)}${n > 1 ? " ×" + n : ""}</em>`;
      b.onclick = () => { const d = $("colDetalle"); d.style.setProperty("--c", r.color); d.innerHTML = ticketHTML(t); d.classList.remove("oculto"); d.scrollIntoView({ behavior: "smooth", block: "nearest" }); };
      g.appendChild(b);
    });
  }
  return { abrir };
})();
