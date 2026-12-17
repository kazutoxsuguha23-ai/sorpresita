/* Convierte la configuración de un día en elementos DOM. Usa textContent (sin HTML inyectado). */
(function (A) {
  function el(tag, cls, text) { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; }
  function safeUrl(u) { return /^(https?:\/\/|assets\/|\.\/|\.\.\/)/i.test(u || "") ? u : "#"; }

  const renderers = {
    text(b) { const f = document.createDocumentFragment();
      if (b.message) f.append(el("p", "msg", b.message));
      if (b.description) f.append(el("p", "msg", b.description));
      if (b.extra) f.append(el("p", "extra", b.extra)); return f; },
    image(b) { const fig = el("figure"); const i = el("img"); i.src = b.src; i.alt = b.alt || ""; i.loading = "lazy";
      if (A.CONFIG.imageZoom !== false) {   // al pulsar la imagen se amplía (ratón, táctil o teclado)
        const go = () => A.Modal.zoom(b.src, b.alt);
        i.classList.add("zoomable"); i.tabIndex = 0; i.setAttribute("role", "button"); i.title = "Pulsa para ampliar";
        i.addEventListener("click", go);
        i.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(); } });
      }
      i.onerror = () => fig.replaceChildren(el("p", "extra", "No se encuentra la imagen: " + b.src)); fig.append(i);
      if (b.caption) fig.append(el("figcaption", "", b.caption)); return fig; },
    gallery(b) { const g = el("div", "gallery"); (b.images || []).forEach(x => g.append(renderers.image(x))); return g; },
    video(b) {   // con pie de vídeo si hay caption (o videoCaption)
      const media = renderers._video(b), cap = b.caption !== undefined ? b.caption : b.videoCaption;
      if (!cap) return media;
      const fig = el("figure"); fig.append(media, el("figcaption", "", cap)); return fig; },
    _video(b) { if (b.embed) { const f = el("iframe", "video"); f.src = safeUrl(b.embed); f.title = b.title || "Vídeo"; f.allowFullscreen = true; f.loading = "lazy";
      // YouTube exige que la página envíe su dirección (Referer); sin esto, o abriendo el archivo con doble clic, da el error 153
      f.referrerPolicy = "strict-origin-when-cross-origin";
      f.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
      return f; }
      const v = el("video", "video"); v.controls = true; v.preload = "metadata"; v.src = b.src; return v; },
    audio(b) { const w = el("div"); if (b.message) w.append(el("p", "msg", b.message));
      const a = el("audio"); a.controls = true; a.preload = "none"; a.src = b.src; a.style.width = "100%"; w.append(a);
      // Volumen de 0 a 1 (por casilla: audioVolume / volume; general: CONFIG.audioVolume)
      const own = b.volume !== undefined ? b.volume : b.audioVolume;   // vale "volume" o "audioVolume"
      const vol = own !== undefined ? own : (A.CONFIG.audioVolume !== undefined ? A.CONFIG.audioVolume : 1);
      a.volume = Math.min(1, Math.max(0, Number(vol) || 0));
      // Se reproduce sola al abrir la casilla (pulsar la ventana cuenta como gesto del usuario).
      // Se puede ajustar por casilla con autoplay:false / audioAutoplay:false, o en general con CONFIG.autoplayAudio.
      const ownAuto = b.autoplay !== undefined ? b.autoplay : b.audioAutoplay;
      const auto = ownAuto !== undefined ? ownAuto : (A.CONFIG.autoplayAudio !== false);
      if (auto) a.play().catch(() => { /* el navegador lo bloqueó: queda el botón de play */ });
      return w; },
    link(b) { const w = el("div"); if (b.message) w.append(el("p", "msg", b.message));
      const a = el("a", "btn", b.buttonText || "Abrir enlace"); a.href = safeUrl(b.url); if (!b.sameTab) { a.target = "_blank"; a.rel = "noopener noreferrer"; }   // sameTab:true = misma pestaña
      w.append(a); return w; }
  };

  /** Rellena `container` con el contenido del día. */
  function render(dayData, container) {
    container.replaceChildren();
    const blocks = dayData.type === "custom" ? (dayData.blocks || []) : [dayData];
    if (dayData.type !== "custom") {   // extras opcionales en cualquier día: image, video / videoEmbed, audio
      const d = dayData;
      if (d.image) blocks.push({ type: "image", src: d.image, alt: d.imageAlt, caption: d.imageCaption });
      if (d.videoEmbed) blocks.push({ type: "video", embed: d.videoEmbed, caption: d.videoCaption });
      else if (d.video) blocks.push({ type: "video", src: d.video, caption: d.videoCaption });
      if (d.audio) blocks.push({ type: "audio", src: d.audio, message: d.audioMessage, autoplay: d.audioAutoplay, volume: d.audioVolume });
    }
    blocks.forEach(b => { const r = renderers[b.type]; if (r) container.append(r(Object.assign({ title: dayData.title }, b))); else console.warn("Tipo desconocido:", b.type); });
  }
  A.Content = { render };
})((globalThis.Advent = globalThis.Advent || {}));
