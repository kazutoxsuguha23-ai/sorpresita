// ¿Quién quiere ser millonario?  (las preguntas están en config/preguntas.js)
const Quiz = (() => {
  const $ = id => document.getElementById(id);
  let lista, i, aciertos, respondida;
  
    let reloj = null, restante = 0;
  const TIEMPO = AJUSTES.quiz.segundosPorPregunta || 0;
  function pararReloj() { clearInterval(reloj); reloj = null; }
  function pintarReloj() {
    $("quizTiempo").textContent = Math.ceil(restante);
    $("quizReloj").style.width = (restante / TIEMPO * 100) + "%";
    $("quizReloj").classList.toggle("poco", restante <= 5);
  }
  function arrancarReloj() {
    pararReloj();
    $("quizRelojCaja").classList.toggle("oculto", !TIEMPO);
    if (!TIEMPO) return;
    restante = TIEMPO; pintarReloj();
    reloj = setInterval(() => {
      if (document.hidden) return; // en el móvil, si sales de la web, el tiempo se detiene
      if (!$("quiz").classList.contains("activa")) return pararReloj();
      restante = Math.max(0, restante - 0.1); pintarReloj();
      if (restante <= 0) tiempoAgotado();
    }, 100);
  }
  function tiempoAgotado() {
    if (respondida) return;
    respondida = true; pararReloj();
    document.querySelectorAll(".opcion").forEach(o => { o.disabled = true; if (o.dataset.ok === "true") o.classList.add("bien"); });
    $("quizMensaje").textContent = "⏰ ¡Se acabó el tiempo!";
    $("quizSig").textContent = i + 1 < lista.length ? "Siguiente" : "Ver resultado";
    $("quizSig").classList.remove("oculto");
  }

  const mezclar = a => a.map(v => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map(x => x[1]);

  function iniciar() {
        pararReloj();
    lista = PREGUNTAS.filter(q => q.pregunta && Array.isArray(q.respuestas) && q.respuestas.length === 4 && q.correcta >= 0 && q.correcta <= 3);
    i = 0; aciertos = 0; $("quizPunt").textContent = 0;
    $("quizFin").classList.add("oculto"); $("quizJuego").classList.remove("oculto");
    if (!lista.length) { $("quizPregunta").textContent = "No hay preguntas. Añádelas en config/preguntas.js"; $("quizOpciones").innerHTML = ""; $("quizSig").classList.add("oculto"); return; }
    mostrar();
  }
  function mostrar() {
    
    const q = lista[i]; respondida = false;
    $("quizProg").textContent = `Pregunta ${i + 1} de ${lista.length}`;
    $("quizBarra").style.width = (i / lista.length * 100) + "%";
    $("quizPregunta").textContent = q.pregunta; $("quizMensaje").textContent = "";
    $("quizSig").classList.add("oculto");
    const cont = $("quizOpciones"); cont.innerHTML = "";
    const letras = ["A", "B", "C", "D"];
    mezclar(q.respuestas.map((t, k) => ({ t, ok: k === q.correcta }))).forEach((r, k) => {
      const b = document.createElement("button"); b.className = "opcion";
      b.innerHTML = `<b>${letras[k]}:</b> ${esc(r.t)}`; b.dataset.ok = r.ok;
      b.onclick = () => responder(b, r.ok); cont.appendChild(b);
    });
        arrancarReloj();
  }
  function responder(b, ok) {
    if (respondida) return; respondida = true;  pararReloj();
    document.querySelectorAll(".opcion").forEach(o => { o.disabled = true; if (o.dataset.ok === "true") o.classList.add("bien"); });
    if (ok) { aciertos++; $("quizPunt").textContent = aciertos; $("quizMensaje").textContent = "✅ ¡Correcto!"; }
    else { b.classList.add("mal"); $("quizMensaje").textContent = "❌ Incorrecto"; }
    $("quizSig").textContent = i + 1 < lista.length ? "Siguiente" : "Ver resultado";
    $("quizSig").classList.remove("oculto");
  }
  function siguiente() { i++; i < lista.length ? mostrar() : terminar(); }
  function terminar() {
        pararReloj();
    $("quizBarra").style.width = "100%"; $("quizJuego").classList.add("oculto"); $("quizFin").classList.remove("oculto");
    const pct = aciertos / lista.length * 100, gana = pct >= AJUSTES.quiz.porcentajeParaMoneda;
    let t = `Has acertado ${aciertos} de ${lista.length}. `;
    if (gana) { Almacen.sumarMonedas(1); t += "🎉 ¡Has ganado 1 moneda!"; } else t += "Esta vez no hay moneda. ¡Inténtalo otra vez!";
    $("quizResultado").textContent = t;
  }
  $("quizSig").onclick = siguiente; $("quizOtra").onclick = iniciar;
  return { iniciar };
})();
