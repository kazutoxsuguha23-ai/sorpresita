(() => {
  "use strict";
  const C = window.CONFIG;
  const $ = id => document.getElementById(id);
  const reducido = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const raiz = document.documentElement.style;
  const H = C.historia, R = C.creditos, F = C.final, M = C.musica;

  /* ---------- Textos y tiempos desde config.js ---------- */
  document.title = C.tituloPestana;
  $("frase").textContent = C.inicio.frase;
  $("comenzar").textContent = C.inicio.boton;
  $("pista").textContent = H.pistaContinuar;
  $("mensaje").textContent = F.mensaje;
  $("secundario").textContent = F.textoSecundario;
  $("secundario").hidden = !F.textoSecundario;
  $("corazon").style.display = F.corazon ? "" : "none";
  Object.entries({
    "--trans": C.duracionTransicion, "--entrada": H.duracionEntrada, "--paso": H.retrasoPorPalabra,
    "--salida": H.duracionSalida, "--final": F.duracionAparicion
  }).forEach(([k, v]) => raiz.setProperty(k, v + "ms"));
  raiz.setProperty("--hueco", R.espaciado + "px");
  raiz.setProperty("--bloque", R.espacioBloque + "px");

  const mostrar = id => {
    document.querySelectorAll(".pantalla").forEach(p => p.classList.toggle("activa", p.id === id));
  };

  /* ---------- Música (un único reproductor: nunca se reinicia) ---------- */
  let audio = null, pausadaPorSalir = false;
  if (M.activada && M.archivo) {
    audio = new Audio(M.archivo);
    audio.loop = M.bucle;
    audio.volume = Math.min(1, Math.max(0, M.volumen));
    audio.preload = "auto";
  }
  const sonar = () => audio && audio.play().catch(() => {});
  const salir = () => { if (audio && !audio.paused) { audio.pause(); pausadaPorSalir = true; } };
  const volver = () => { if (pausadaPorSalir) { pausadaPorSalir = false; sonar(); } };
  document.addEventListener("visibilitychange", () => document.hidden ? salir() : volver());
  addEventListener("pagehide", salir);
  addEventListener("pageshow", volver);

  /* ---------- Historia ---------- */
  const caja = $("fragmento");
  let indice = 0, estado = "espera", reloj, desde = 0;   // espera | entrando | completo | saliendo

  function pintar() {
    let i = 0;
    caja.className = "";
    caja.replaceChildren(...H.fragmentos[indice].split(/\n+/).filter(Boolean).map(parrafo => {
      const p = document.createElement("p");
      parrafo.trim().split(/\s+/).forEach(palabra => {
        const s = document.createElement("span");
        s.className = "palabra";
        s.textContent = palabra;
        s.style.setProperty("--i", i++);
        p.append(s, " ");
      });
      return p;
    }));
    $("historia").scrollTop = 0;
    void caja.offsetWidth;               // fuerza el estado inicial antes de animar
    caja.classList.add("visible");
    estado = "entrando";
    reloj = setTimeout(completar, (i - 1) * H.retrasoPorPalabra + H.duracionEntrada);
  }

  function completar() {
    clearTimeout(reloj);
    caja.classList.add("completo");
    estado = "completo";
    desde = performance.now();
    $("pista").classList.add("ver");
    if (H.esperaAutomatica > 0) reloj = setTimeout(avanzar, Math.max(400, H.esperaAutomatica));
  }

  function avanzar() {
    if (estado === "entrando") return completar();
    // Margen breve para que un doble toque no salte el fragmento
    if (estado !== "completo" || performance.now() - desde < 350) return;
    clearTimeout(reloj);
    $("pista").classList.remove("ver");
    if (indice === H.fragmentos.length - 1) return iniciarCreditos();
    estado = "saliendo";
    caja.classList.add("saliendo");
    reloj = setTimeout(() => { indice++; pintar(); }, H.duracionSalida);
  }

  $("historia").addEventListener("click", avanzar);

  $("comenzar").addEventListener("click", () => {
    $("comenzar").disabled = true;
    sonar();
    mostrar("historia");
    $("historia").focus({ preventScroll: true });
    reloj = setTimeout(pintar, C.duracionTransicion * .7);
  }, { once: true });

  /* ---------- Créditos ---------- */
  const rollo = $("rollo"), pantallaCreditos = $("creditos");
  R.contenido.forEach(b => {
    const el = document.createElement("div");
    el.className = "c-" + b.type;
    el.textContent = b.text || "";
    rollo.append(el);
  });

  let y = 0, actual = R.velocidad, pulsando = false, antes = null, rodando = false;

  function iniciarCreditos() {
    estado = "espera";
    y = innerHeight;
    rollo.style.transform = `translate3d(0,${y}px,0)`;
    mostrar("creditos");
    pantallaCreditos.focus({ preventScroll: true });
    setTimeout(() => { rodando = true; requestAnimationFrame(rodar); }, C.duracionTransicion);
  }

  function rodar(t) {
    const dt = antes === null ? 0 : Math.min((t - antes) / 1000, .05);  // sin saltos al volver a la pestaña
    antes = t;
        if (arrastrando) {
      actual = 0;
    } else {
      const objetivo = pulsando ? R.velocidadPulsando : R.velocidad;
      actual += (objetivo - actual) * (1 - Math.exp(-dt * 5));
      y -= actual * dt;
    }
    rollo.style.transform = `translate3d(0,${y}px,0)`;
    if (y + rollo.offsetHeight > 0) return requestAnimationFrame(rodar);
    rodando = false;
    mostrar("final");
  }

  let arrastrando = false, inicioY = 0, ultimoY = 0;
  const soltar = () => { pulsando = false; arrastrando = false; };

  pantallaCreditos.addEventListener("pointerdown", e => {
    pulsando = true;
    inicioY = ultimoY = e.clientY;
    pantallaCreditos.setPointerCapture(e.pointerId);
  });

  pantallaCreditos.addEventListener("pointermove", e => {
    if (!pulsando && !arrastrando) return;
    // Si el dedo se mueve más de 10 px, es un deslizamiento y no una pulsación
    if (!arrastrando && Math.abs(e.clientY - inicioY) > 10) {
      arrastrando = true;
      pulsando = false;
    }
    if (arrastrando) y = Math.min(innerHeight, y + e.clientY - ultimoY);
    ultimoY = e.clientY;
  });

  ["pointerup", "pointercancel", "lostpointercapture"].forEach(n => pantallaCreditos.addEventListener(n, soltar));
  addEventListener("blur", soltar);
  addEventListener("contextmenu", e => e.preventDefault());

  /* ---------- Teclado (ordenador): espacio o Intro ---------- */
  const esTecla = e => e.key === " " || e.key === "Enter";
  addEventListener("keydown", e => {
    if (!esTecla(e) || e.target.tagName === "BUTTON") return;
    e.preventDefault();
    if (rodando) pulsando = true;
    else if (!e.repeat && $("historia").classList.contains("activa")) avanzar();
  });
  addEventListener("keyup", e => { if (esTecla(e)) soltar(); });

  /* ---------- Partículas ---------- */
  const lienzo = $("particulas"), ctx = lienzo.getContext("2d");
  let an, al, motas = [];
  const brillo = document.createElement("canvas");
  brillo.width = brillo.height = 32;
  const g = brillo.getContext("2d"), grad = g.createRadialGradient(16, 16, 0, 16, 16, 16);
  grad.addColorStop(0, "rgba(255,236,196,1)");
  grad.addColorStop(.25, "rgba(226,190,120,.55)");
  grad.addColorStop(1, "rgba(201,169,106,0)");
  g.fillStyle = grad;
  g.fillRect(0, 0, 32, 32);

  function ajustar() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    an = innerWidth; al = innerHeight;
    lienzo.width = an * dpr; lienzo.height = al * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (reducido) dibujar(0);
  }
  function crear() {
    motas = Array.from({ length: Math.min(55, Math.round(innerWidth / 18) + 18) }, () => ({
      x: Math.random(), y: Math.random(), r: 2 + Math.random() * 5,
      v: .004 + Math.random() * .012, f: Math.random() * 6.28
    }));
  }
  function dibujar(t) {
    const s = t / 1000;
    ctx.clearRect(0, 0, an, al);
    motas.forEach(m => {
      const py = ((m.y - s * m.v) % 1 + 1) % 1;
      ctx.globalAlpha = .18 + .3 * (1 + Math.sin(s * .7 + m.f)) / 2;
      ctx.drawImage(brillo, m.x * an + Math.sin(s * .25 + m.f) * 14, py * al, m.r * 2, m.r * 2);
    });
    if (!reducido) requestAnimationFrame(dibujar);
  }
  crear();
  addEventListener("resize", ajustar);
  ajustar();
  if (!reducido) requestAnimationFrame(dibujar);

  mostrar("inicio");
})();
