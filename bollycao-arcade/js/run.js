// Bollycao Run: la puntuación sube con la distancia recorrida (más rápido cuanto más veloz vas)
const Run = (() => {
  const cv = document.getElementById("runCanvas"), cx = cv.getContext("2d");
  const W = 800, H = 300, SUELO = 250, R = AJUSTES.run, I = AJUSTES.imagenes, AIRE = 37; // AIRE = duración del salto en fotogramas
  const cargar = src => { const i = new Image(); i.ok = false; i.onload = () => i.ok = true; i.src = src; return i; };
  const spr = { correr: cargar(I.kuromiCorrer.archivo), salto: cargar(I.kuromiSalto.archivo), fondo: cargar(I.fondo), suelo: cargar(I.obstaculoSuelo), aire: cargar(I.obstaculoAire) };
  const $ = id => document.getElementById(id);
  const S = AJUSTES.sonidos, musica = new Audio(S.musica), sSalto = new Audio(S.salto);
  musica.loop = true; musica.volume = S.volumenMusica; sSalto.volume = S.volumenSalto;
  const sonar = a => { try { const p = a.play(); if (p) p.catch(() => {}); } catch (e) {} };
  const rand = (a, b) => a + Math.random() * (b - a);
  let p, obs, punt, seg, dist, vel, sig, estado = "fin", raf, ultimo, frame, tSalto;

  function pintar() { $("runPunt").textContent = punt; $("runRec").textContent = Almacen.d.record; }
  function iniciar() {
    p = { x: 70, y: SUELO - 70, w: 40, h: 70, vy: 0 }; // w y h = zona que cuenta para chocar
    obs = []; punt = 0; seg = 0; dist = 0; vel = R.velocidadInicial; sig = 300; frame = 0; tSalto = 0; estado = "jugando";
    ultimo = performance.now(); $("runFin").classList.add("oculto"); pintar();
    cancelAnimationFrame(raf); raf = requestAnimationFrame(bucle);
    musica.currentTime = 0; sonar(musica);
  }
  function parar() { estado = "fin"; cancelAnimationFrame(raf); musica.pause(); }
  const enSuelo = () => p.y >= SUELO - p.h - 0.5;
  function saltar() { if (estado === "jugando" && enSuelo()) { p.vy = -13; tSalto = 0; sSalto.currentTime = 0; sonar(sSalto); } }
  
  //function crear() {
    //if (seg >= 5 && Math.random() < 0.35) obs.push({ x: W, w: 50, h: 36, y: SUELO - 36 - rand(8, 20), aire: true });
    //else { const h = rand(40, 64); obs.push({ x: W, w: rand(28, 46), h, y: SUELO - h, aire: false }); }
  //}

    function crear() {
    const relacion = s => (s.ok ? s.width / s.height : 0.75); // ancho/alto de la imagen, para no deformarla
    if (seg >= 5 && Math.random() < 0.35) { const h = rand(44, 54); obs.push({ x: W, w: h * relacion(spr.aire), h, y: SUELO - h - rand(8, 20), aire: true }); }
    else { const h = rand(52, 70); obs.push({ x: W, w: h * relacion(spr.suelo), h, y: SUELO - h, aire: false }); }
  }
  function aviso(t) { const a = $("runAviso"); a.textContent = t; a.classList.remove("oculto"); setTimeout(() => a.classList.add("oculto"), 1500); }
  function fin() {
    estado = "fin"; musica.pause();
    if (punt > Almacen.d.record) { Almacen.d.record = punt; Almacen.guardar(); }
    pintar(); $("runFinPunt").textContent = punt; $("runFin").classList.remove("oculto");
  }
  function bucle(t) {
    if (estado !== "jugando") return;
    const d = Math.min((t - ultimo) / 16.67, 3); ultimo = t; frame += d;
    p.vy += 0.7 * d; p.y = Math.min(SUELO - p.h, p.y + p.vy * d); if (p.y >= SUELO - p.h) p.vy = 0; else tSalto += d;
    seg += d * 16.67 / 1000;
    vel = Math.min(R.velocidadMax, R.velocidadInicial + seg * R.aumento);
    dist += vel * d; // distancia recorrida
    if (Math.floor(dist / R.pixelesPorPunto) > punt) {
      const antes = Math.floor(punt / R.puntosPorMoneda);
      punt = Math.floor(dist / R.pixelesPorPunto);
      if (punt > Almacen.d.record) Almacen.d.record = punt;
      if (Math.floor(punt / R.puntosPorMoneda) > antes) { Almacen.sumarMonedas(1); aviso("+1 moneda 💲"); }
      pintar();
    }
    sig -= vel * d; if (sig <= 0) { crear(); sig = rand(280, 480) + vel * 28; }
    for (const o of obs) o.x -= vel * d * (o.aire ? 1.15 : 1);
    obs = obs.filter(o => o.x + o.w > -20);
    const m = 8;
    for (const o of obs) if (p.x + m < o.x + o.w - m && p.x + p.w - m > o.x + m && p.y + m < o.y + o.h - m && p.y + p.h - m > o.y + m) { dibujar(); return fin(); }
    dibujar(); raf = requestAnimationFrame(bucle);
  }
  function emoji(e, x, y, w, h) { cx.font = Math.min(w, h) * 1.1 + "px serif"; cx.textBaseline = "bottom"; cx.fillText(e, x, y + h); }
  function fondo() {
    const f = spr.fondo;
    if (!f.ok) { cx.fillStyle = "#4b1c8c"; cx.fillRect(0, 0, W, H); return; }
    const tw = f.width * H / f.height, off = (frame * vel * 0.3) % tw;
    for (let x = -off; x < W; x += tw) cx.drawImage(f, x, 0, tw + 1, H);
  }
  function kuromi() {
    const aire = !enSuelo(), a = aire ? I.kuromiSalto : I.kuromiCorrer, s = aire ? spr.salto : spr.correr;
    if (!s.ok) return emoji("😈", p.x - 8, p.y, 56, p.h);
    const n = a.frames, i = aire ? Math.min(n - 1, Math.floor(tSalto / AIRE * n)) : Math.floor(frame * 16.67 / a.ms) % n;
    const fw = s.width / n, dw = fw * R.escalaKuromi, dh = s.height * R.escalaKuromi;
    cx.drawImage(s, i * fw, 0, fw, s.height, p.x + p.w / 2 - dw / 2, p.y + p.h - dh + 2, dw, dh);
  }
  function dibujar() {
    cx.clearRect(0, 0, W, H); fondo();
    cx.fillStyle = "rgba(18,6,43,.55)"; cx.fillRect(0, SUELO + 2, W, H);
    cx.strokeStyle = "#29f0ff"; cx.shadowColor = "#29f0ff"; cx.shadowBlur = 10; cx.lineWidth = 3;
    cx.beginPath(); cx.moveTo(0, SUELO + 2); cx.lineTo(W, SUELO + 2); cx.stroke(); cx.shadowBlur = 0;
    kuromi();
    for (const o of obs) {
      const s = o.aire ? spr.aire : spr.suelo;
      s.ok ? cx.drawImage(s, o.x, o.y, o.w, o.h) : emoji(o.aire ? "🦇" : "🍩", o.x, o.y, o.w, o.h);
    }
  }
  document.addEventListener("keydown", e => {
    if (!$("run").classList.contains("activa")) return;
    if (e.code === "Space" || e.code === "ArrowUp") { e.preventDefault(); saltar(); }
  });
  $("run").addEventListener("pointerdown", e => { if (!e.target.closest("button")) saltar(); }); // tocar en cualquier parte
  $("runOtra").addEventListener("click", iniciar);
  function silenciar() { musica.pause(); }
  function reanudar() { if (estado === "jugando") sonar(musica); }
  return { iniciar, parar, silenciar, reanudar };
})();
