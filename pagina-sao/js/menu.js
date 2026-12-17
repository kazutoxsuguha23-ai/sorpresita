/* Menú estilo SAO: columna de iconos redondos, pestañas que salen al lado (naranja al seleccionar) y ventanas blancas. */
(function () {
  const S = window.SAO, $ = S.$, el = S.el, isOpen = () => $("menu").classList.contains("open");
  const IC = { perfil: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-5 4-8 8-8s8 3 8 8z"/>',
    logros: '<path d="M7 3h10v5a5 5 0 0 1-10 0zM3 4h3v2.5a2 2 0 0 0 1 1.5V10a4 4 0 0 1-4-4zM21 4h-3v2.5a2 2 0 0 1-1 1.5V10a4 4 0 0 0 4-4zM11 14h2v4h4v3H7v-3h4z"/>',
    titulos: '<path d="M3 8l5 4 4-7 4 7 5-4-2 11H5z"/>',
    inventario: '<path d="M6 8h12l1 13H5z"/><path d="M9 8V6a3 3 0 0 1 6 0v2" fill="none" stroke="currentColor" stroke-width="2"/>' };
  const ITEMS = [["perfil", "Perfil"], ["logros", "Logros"], ["titulos", "Títulos"], ["inventario", "Inventario"]];   // nombres del menú
  const TABS = { perfil: [["equipo", "Equipo"], ["info", "Información"]] };   // pestañas que salen al pulsar un icono
  const TITLE = { equipo: "Equipo", info: "Información del jugador", logros: "Logros", titulos: "Títulos", inventario: "Inventario" };
  ITEMS.forEach(([id, nm], i) => { const b = el("button", "mi"), ic = el("span", "ico"); b.type = "button"; b.dataset.id = id; b.style.setProperty("--i", i);
    ic.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' + IC[id] + "</svg>"; b.append(ic, el("span", "lbl", nm)); b.addEventListener("click", () => pick(id)); $("menu").append(b); });
  const tabsOn = () => $("tabs").classList.contains("show"), panelOn = () => $("panel").classList.contains("show");
  function hidePanel() { $("panel").classList.remove("show"); $("tabs").querySelectorAll(".on").forEach(t => t.classList.remove("on")); setTimeout(() => { if (!panelOn()) $("pbody").replaceChildren(); }, 450); }
  function showTabs(id) {
    const t = $("tabs"); t.replaceChildren();
    TABS[id].forEach(([k, nm], i) => { const b = el("button", "tab"); b.type = "button"; b.style.setProperty("--i", i); b.append(el("span", "d"), el("span", "", nm));
      b.addEventListener("click", () => { S.sfx("click"); t.querySelectorAll(".on").forEach(x => x.classList.remove("on")); b.classList.add("on"); S.openPanel(k); }); t.append(b); });
    t.classList.add("show");
  }
  function pick(id) {
    S.sfx("click");
    document.querySelectorAll(".mi").forEach(m => m.classList.toggle("on", m.dataset.id === id)); $("menu").classList.add("shift"); hidePanel();
    if (TABS[id]) showTabs(id); else { $("tabs").classList.remove("show"); S.openPanel(id); }
  }
  S.openPanel = key => {
    $("ptitle").textContent = TITLE[key]; $("pbody").replaceChildren(); $("pbody").className = "pbody" + (key === "logros" ? " flush" : "");
    S.render[key]($("pbody")); $("panel").classList.toggle("wt", tabsOn()); $("panel").classList.add("show");
  };
  S.closePanel = () => { hidePanel(); $("tabs").classList.remove("show"); $("menu").classList.remove("shift"); document.querySelectorAll(".mi.on").forEach(m => m.classList.remove("on")); };
  S.openMenu = () => { if (isOpen()) return; S.sfx("abrir"); $("menu").classList.add("open"); $("veil").classList.add("show"); $("menu").firstChild.focus(); };
  S.closeMenu = () => { S.sfx("cerrar"); S.closePanel(); $("menu").classList.remove("open"); $("veil").classList.remove("show"); };
  $("back").addEventListener("click", () => { S.sfx("click"); S.closePanel(); }); $("exit").addEventListener("click", S.closeMenu); $("veil").addEventListener("click", S.closeMenu);
  document.addEventListener("keydown", e => { if (e.key !== "Escape") return;
    if ($("info").classList.contains("show")) S.closeInfo(); else if (panelOn() || tabsOn()) S.closePanel(); else if (isOpen()) S.closeMenu(); });
})();
