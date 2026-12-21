(() => {
  "use strict";
  const C = window.CONFIG;
  const $ = (id) => document.getElementById(id);
  if (!C) { document.body.textContent = "Hay un error en js/config.js: revisa comillas y comas."; return; }

  const sinMovimiento = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const limitar = (v) => Math.min(1, Math.max(0, Number(v) || 0));
  const azar = (a, b) => a + Math.random() * (b - a);

  document.title = C.nombre;
  $("titulo").textContent = C.tituloBienvenida;
  $("subtitulo").textContent = C.textoBienvenida;
  $("comenzar").textContent = C.textoBoton;
  $("invitacion").textContent = C.textoBola;

  $("volverTexto").textContent = C.textoVolver || "Volver al calendario";
  $("volver").href = C.rutaVolver || "../index.html";

  /* ── Sonido ─────────────────────────────── */
  let musica = null, audio = null, silenciado = false;
  if (C.musicaActivada && C.rutaMusica) {
    musica = new Audio(C.rutaMusica);
    musica.loop = true;
    musica.preload = "auto";
    musica.volume = limitar(C.volumenMusica);
    musica.addEventListener("error", () => console.warn("No se encontró la música:", C.rutaMusica));
  }
  if (!musica && !C.sonidosActivados) $("silencio").hidden = true;

  const tocarMusica = () => { if (musica && !silenciado) musica.play().catch(() => {}); };

  function campanillas() {
    if (!C.sonidosActivados || silenciado) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    audio = audio || new AC();
    audio.resume();
    [659, 880, 1109, 1319, 1760].forEach((frecuencia, i) => {
      const osc = audio.createOscillator(), vol = audio.createGain();
      const t = audio.currentTime + i * 0.09;
      osc.frequency.value = frecuencia;
      vol.gain.setValueAtTime(0.0001, t);
      vol.gain.exponentialRampToValueAtTime(Math.max(0.0002, limitar(C.volumenSonidos) * 0.5), t + 0.02);
      vol.gain.exponentialRampToValueAtTime(0.0001, t + 1.1);
      osc.connect(vol).connect(audio.destination);
      osc.start(t);
      osc.stop(t + 1.2);
    });
  }

  $("silencio").addEventListener("click", () => {
    silenciado = !silenciado;
    $("silencio").textContent = silenciado ? "🔇" : "🔊";
    $("silencio").setAttribute("aria-pressed", silenciado);
    if (silenciado) musica?.pause(); else tocarMusica();
  });

  /* ── Bienvenida → consulta ──────────────── */
  let dentro = false;
  $("comenzar").addEventListener("click", () => {
    $("comenzar").disabled = true;
    dentro = true;
    tocarMusica();           // dentro del clic, para que el navegador lo permita
    campanillas();
    const r = $("comenzar").getBoundingClientRect();
    const portal = $("portal");
    portal.style.left = r.left + r.width / 2 + "px";
    portal.style.top = r.top + r.height / 2 + "px";
    portal.classList.add("abrir");
    setTimeout(() => {
      $("bienvenida").classList.remove("activa");
      $("bienvenida").inert = true;
      $("consulta").classList.add("activa");
      $("consulta").inert = false;
    }, sinMovimiento ? 0 : 650);
  });

  /* ── Predicciones ───────────────────────── */
  let ultima = null, ocupada = false, energia = 0;
  function elegir() {
    const lista = (C.predicciones || []).filter((f) => typeof f === "string" && f.trim());
    const opciones = lista.filter((f) => f !== ultima);
    const de = opciones.length ? opciones : lista;
    ultima = de[Math.floor(Math.random() * de.length)] || "Añade predicciones en js/config.js";
    return ultima;
  }

  function mostrar(frase) {
    const p = $("prediccion");
    p.textContent = "";
    frase.split(" ").forEach((palabra, i) => {
      const s = document.createElement("span");
      s.textContent = palabra;
      s.style.animationDelay = i * 0.07 + "s";
      p.append(s, " ");
    });
    p.classList.remove("oculta");
  }

  $("bola").addEventListener("click", () => {
    if (ocupada) return;
    ocupada = true;
    energia = 1;
    campanillas();
    $("bola").classList.add("activa");
    $("prediccion").classList.add("oculta");
    chispas();
    setTimeout(() => {
      mostrar(elegir());
      $("bola").classList.remove("activa");
      ocupada = false;
    }, Math.max(0, Number(C.duracionRevelacion) || 0));
  });

  /* ── Partículas e interior de la bola ───── */
  const fondo = $("particulas"), f = fondo.getContext("2d");
  const niebla = $("niebla"), n = niebla.getContext("2d");
  let ancho = 0, alto = 0, motas = [], destellos = [];

  function ajustar() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    ancho = innerWidth; alto = innerHeight;
    fondo.width = ancho * dpr; fondo.height = alto * dpr;
    f.setTransform(dpr, 0, 0, dpr, 0, 0);
    const total = Math.min(Number(C.cantidadParticulas) || 0, 200);
    motas = Array.from({ length: total }, () => ({
      x: azar(0, ancho), y: azar(0, alto), r: azar(0.5, 2), v: azar(4, 16), fase: azar(0, 6.3),
      color: Math.random() < 0.4 ? "#f6d583" : "#d9c6ff",
    }));
  }

  function chispas() {
    if (sinMovimiento) return;
    const r = niebla.getBoundingClientRect();
    for (let i = 0; i < 36; i++) {
      const a = azar(0, 6.3), v = azar(60, 220);
      destellos.push({ x: r.left + r.width / 2, y: r.top + r.height / 2, vx: Math.cos(a) * v, vy: Math.sin(a) * v, vida: 1 });
    }
  }

  const punto = (ctx, x, y, r, color, a) => {
    ctx.globalAlpha = a; ctx.fillStyle = color;
    ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill();
  };

  const nubes = ["160,80,255", "70,110,255", "240,110,220", "255,200,110", "90,210,240"];
  const estrellas = Array.from({ length: 45 }, () => ({ d: Math.sqrt(Math.random()) * 160, a: azar(0, 6.3), r: azar(0.6, 2.4), v: azar(0.05, 0.3) }));

  function dibujarBola(t) {
    n.clearRect(0, 0, 360, 360);
    n.globalCompositeOperation = "lighter";
    n.globalAlpha = 1;
    nubes.forEach((rgb, i) => {
      const a = t * (0.25 + i * 0.07) * (i % 2 ? -1 : 1) + i * 1.3;
      const x = 180 + Math.cos(a) * (45 + i * 9), y = 180 + Math.sin(a * 1.2) * (40 + i * 8);
      const radio = 110 + Math.sin(t + i) * 20 + energia * 40;
      const g = n.createRadialGradient(x, y, 0, x, y, radio);
      g.addColorStop(0, `rgba(${rgb},${0.5 + energia * 0.3})`);
      g.addColorStop(1, `rgba(${rgb},0)`);
      n.fillStyle = g;
      n.fillRect(0, 0, 360, 360);
    });
    estrellas.forEach((e) => {
      const a = e.a + t * e.v;
      punto(n, 180 + Math.cos(a) * e.d, 180 + Math.sin(a) * e.d * 0.8, e.r, "#fff", 0.35 + 0.65 * Math.abs(Math.sin(t * 2 + e.a * 5)));
    });
  }

  let antes = performance.now(), giro = 0;
  function cuadro(ahora) {
    const dt = Math.min((ahora - antes) / 1000, 0.05);
    antes = ahora;
    energia = Math.max(0, energia - dt * 0.6);
    giro += dt * (1 + energia * 5);
    f.clearRect(0, 0, ancho, alto);
    motas.forEach((m) => {
      m.y -= m.v * dt;
      if (m.y < -5) { m.y = alto + 5; m.x = azar(0, ancho); }
      punto(f, m.x + Math.sin(ahora / 1500 + m.fase) * 8, m.y, m.r, m.color, 0.25 + 0.6 * Math.abs(Math.sin(ahora / 900 + m.fase)));
    });
    destellos = destellos.filter((d) => d.vida > 0);
    destellos.forEach((d) => {
      d.x += d.vx * dt; d.y += d.vy * dt; d.vida -= dt;
      punto(f, d.x, d.y, 2.5, "#ffe9ac", Math.max(0, d.vida));
    });
    if (dentro) {
      if (window.Escena3D) window.Escena3D.dibujar(giro, energia);
      else dibujarBola(giro);
    }
    if (!sinMovimiento) requestAnimationFrame(cuadro);
  }

  addEventListener("resize", () => { ajustar(); if (sinMovimiento) requestAnimationFrame(cuadro); });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) musica?.pause(); else if (dentro) tocarMusica();
  });
  if (sinMovimiento) $("comenzar").addEventListener("click", () => requestAnimationFrame(cuadro));
  ajustar();
  requestAnimationFrame(cuadro);
})();
