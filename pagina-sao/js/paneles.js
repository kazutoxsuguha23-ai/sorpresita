/* Contenido de los apartados del menú: Equipo, Logros (reutiliza pagina-logros), Títulos e Inventario. */
(function () {
  const S = window.SAO, $ = S.$, el = S.el, J = window.SAO_JUGADOR;
  const media = it => { if (it.imagen) { const i = el("img"); i.src = it.imagen; i.alt = ""; i.onerror = () => i.replaceWith(el("span", "ph", "?")); return i; } return el("span", "ph", it.icono || "?"); };
  S.showInfo = it => {   // ventana informativa (equipo e inventario)
    const c = $("info-card"), x = el("button", "x", "✕"); x.type = "button"; x.addEventListener("click", () => S.closeInfo());
    c.replaceChildren(x, Object.assign(el("div", "info-img"), {}), el("h3", "", it.nombre), el("p", "", it.descripcion || ""));
    c.querySelector(".info-img").append(media(it)); if (it.especial) c.append(el("p", "special", "✦ " + it.especial));
    $("info").classList.add("show"); x.focus();
  };
  S.closeInfo = () => $("info").classList.remove("show");
  $("info").addEventListener("click", e => { if (e.target === $("info")) S.closeInfo(); });
  const slots = (list, box) => { list.forEach(it => { const b = el("button", "slot"); b.type = "button"; const f = el("span", "frame"); f.append(media(it));
    b.append(f, el("span", "slot-n", it.nombre)); b.addEventListener("click", () => { S.sfx("click"); box.querySelectorAll(".sel").forEach(s => s.classList.remove("sel")); b.classList.add("sel"); S.showInfo(it); }); box.append(b); }); };
  S.render = {
    equipo(b) {
      const w = el("div", "eq"), av = el("div", "avatar"), im = el("img"); im.src = J.avatar; im.alt = "Avatar de " + J.nombre; av.append(im);
      const st = el("div", "stats"), hp = el("div", "hp"), bar = el("i"); bar.style.setProperty("--w", Math.round(J.hp / J.hpMax * 100) + "%"); hp.append(bar);
      st.append(el("h3", "", J.nombre), el("p", "", `Lv.${J.nivel}  ·  ${J.uid}`), hp, el("p", "sm", `HP ${J.hp} / ${J.hpMax}`));
      st.append(el("h4", "", "EQUIPO")); const g = el("div", "slots"); slots(window.SAO_EQUIPO, g); st.append(g); w.append(av, st); b.append(w);
    },
    info(b) {   // ventana "Información" (como "Profile Info" del menú original)
      const w = el("div", "pinfo"), av = el("div", "avatar"), im = el("img"); im.src = J.avatar; im.alt = "Avatar de " + J.nombre; av.append(im);
      const rows = el("div", "rows"); [["Nombre", J.nombre], ["Nivel", J.nivel], ["UID", J.uid], ["HP", `${J.hp} / ${J.hpMax}`], ...J.info].forEach(([a, v]) => {
        const r = el("p", "row"); r.append(el("span", "k", a), el("span", "v", ": " + v)); rows.append(r); });
      w.append(av, rows); b.append(w);
    },
    logros(b) { const f = el("iframe", "embed"); f.src = "../pagina-logros/index.html?embed=1"; f.title = "Logros"; b.append(f); },   // reutiliza la página de logros del día 17
    titulos(b) { const l = el("div", "titles"); window.SAO_TITULOS.forEach(t => { const c = el("div", "title" + (t.desbloqueado ? "" : " off"));
      c.append(el("span", "ti", t.desbloqueado ? t.icono : "🔒"), Object.assign(el("div"), {}));
      c.lastChild.append(el("h3", "", t.nombre), el("p", "", t.descripcion)); l.append(c); }); b.append(l); },
    inventario(b) { const g = el("div", "slots inv"); slots(window.SAO_INVENTARIO, g); b.append(g); }
  };
})();
