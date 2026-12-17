/* Pinta la página a partir de logros-data.js (no hace falta tocar este archivo). */
(function () {
  const D = window.LOGROS || {}, $ = id => document.getElementById(id);
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x !== undefined) e.textContent = x; return e; };
  let n = 0;

  //PARA SAO
  if (/[?&]embed/.test(location.search)) document.documentElement.classList.add("embed");

  function card(kind, it) {
    const li = el("li", "card " + kind + " reveal"); li.style.setProperty("--i", n++ % 8);
    const ic = el("div", "ic"); ic.setAttribute("aria-hidden", "true");
    if (kind === "ok" && it.foto) {
      const img = el("img"); img.src = it.foto; img.alt = ""; img.loading = "lazy";
      img.onerror = () => { img.remove(); ic.textContent = it.icono || "💖"; }; ic.append(img);
    } else ic.textContent = kind === "ok" ? (it.icono || "💖") : kind === "lock" ? "🔒" : "?";
    const b = el("div", "body");
    b.append(el("h3", "name", kind === "secret" ? "???" : it.nombre),
      el("p", "desc", kind === "secret" ? (it.pista || "Logro secreto") : (it.descripcion || "")),
      el("span", "tag", kind === "ok" ? "✓ Desbloqueado" + (it.fecha ? " · " + it.fecha : "") : kind === "lock" ? "🔒 Bloqueado" : "❔ Secreto"));
    li.append(ic, b); return li;
  }
  function fill(kind, list) { $("s-" + kind).hidden = !list.length; list.forEach(it => $("l-" + kind).append(card(kind, it))); }

  const ok = D.desbloqueados || [], lock = D.bloqueados || [];
  //PARA LOS LOGROS +NOSEQUE
  const mas = Math.max(0, +D.masBloqueados || 0);

  const secret = Array.isArray(D.secretos) ? D.secretos : Array.from({ length: Math.max(0, +D.secretos || 0) }, () => ({}));
  
  //PARA LOS LOGROS +NOSEQUE
  //const total = ok.length + lock.length + secret.length, pct = total ? Math.round(ok.length / total * 100) : 0;
  const total = ok.length + lock.length + mas + secret.length, pct = total ? Math.round(ok.length / total * 100) : 0;
 
  
  document.title = D.titulo || "Nuestros logros";
  $("title").textContent = D.titulo || "Nuestros logros"; $("subtitle").textContent = D.subtitulo || "";
  //PARA QUE CUENTE LOGROS TOTALES
  //$("back").href = D.volverUrl || "../index.html"; $("total").textContent = total;
  //PARA QUE LOS PONGA EN ???
  $("back").href = D.volverUrl || "../index.html"; $("total").textContent = "???";
  fill("ok", ok); fill("lock", lock); fill("secret", secret);
  //PARA LOS LOGROS +NOSEQUE
  if (mas) {
  $("s-lock").hidden = false;   // por si no hay ningún bloqueado escrito, que la sección se vea igual
  const li = el("li", "card lock reveal");
  li.style.setProperty("--i", n++ % 8);
  const ic = el("div", "ic", "🔒"); ic.setAttribute("aria-hidden", "true");
  const b = el("div", "body");
  b.append(el("h3", "name", "+" + mas + " logros más por desbloquear"),
           el("p", "desc", "Todavía queda mucho por vivir juntos"));   // ← cambia este texto como quieras
  li.append(ic, b);
  $("l-lock").append(li);
}

  document.querySelector(".bar").setAttribute("aria-valuenow", pct);
  setTimeout(() => { $("fill").style.width = pct + "%"; }, 150);
  if (reduce || !ok.length) $("num").textContent = ok.length;
  else { const t0 = performance.now(); (function tick(t) { const k = Math.min(1, (t - t0) / 1000); $("num").textContent = Math.round(ok.length * k); if (k < 1) requestAnimationFrame(tick); })(t0); }

  const items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduce) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .15 });
    items.forEach(i => io.observe(i));
  } else items.forEach(i => i.classList.add("in"));

  if (!reduce) for (let i = 0; i < 14; i++) {
    const s = el("span", "", "✦"); s.style.cssText = `left:${Math.random() * 100}%;font-size:${10 + Math.random() * 16}px;animation-duration:${8 + Math.random() * 10}s;animation-delay:${-Math.random() * 12}s`;
    $("sparks").append(s);
  }

  if (D.musica && D.musica.src) {
  const a = new Audio(D.musica.src); a.loop = true; a.volume = D.musica.volumen ?? 0.4;
  const btn = $("music"); btn.hidden = false;
  let on = true;
  const go = () => { if (on) a.play().catch(() => {}); };
  go();                                               // intenta sonar nada más entrar
  const unlock = e => { if (!btn.contains(e.target)) go(); };
  ["pointerdown", "keydown"].forEach(ev => document.addEventListener(ev, unlock));
  a.addEventListener("playing", () => ["pointerdown", "keydown"].forEach(ev => document.removeEventListener(ev, unlock)), { once: true });
  btn.addEventListener("click", () => { on = !on; btn.setAttribute("aria-pressed", on); on ? a.play().catch(() => {}) : a.pause(); });
}

})();
