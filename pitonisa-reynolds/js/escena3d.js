/* Bola y mesa en 3D (Three.js). Si el navegador no tiene WebGL, se ve la versión sencilla. */
(() => {
  "use strict";
  const caja = document.querySelector(".escena"), boton = document.getElementById("bola");
  if (!window.THREE) return;
  const T = window.THREE;
  let render;
  try { render = new T.WebGLRenderer({ antialias: true, alpha: true }); } catch (e) { return; }
  render.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  render.domElement.className = "lienzo3d";
  caja.prepend(render.domElement);
  caja.classList.add("tres-d");

  const escena = new T.Scene();
  const camara = new T.PerspectiveCamera(30, 1, 0.1, 50);
  camara.position.set(0, 1.84, 7.85);
  camara.lookAt(0, -1.02, 0);

  const lienzo = (w, h, pintar) => {
    const c = document.createElement("canvas");
    c.width = w; c.height = h;
    pintar(c.getContext("2d"));
    const tex = new T.CanvasTexture(c);
    tex.anisotropy = render.capabilities.getMaxAnisotropy();
    return tex;
  };
  const halo = (rgb) => lienzo(128, 128, (g) => {
    const d = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    d.addColorStop(0, `rgba(${rgb},1)`); d.addColorStop(0.4, `rgba(${rgb},.45)`); d.addColorStop(1, `rgba(${rgb},0)`);
    g.fillStyle = d; g.fillRect(0, 0, 128, 128);
  });
  const simbolo = (g, s, x, y, tam) => { g.font = `${tam}px serif`; g.fillText(s, x, y); };

  /* Luces: ambiente morado, luz cálida de vela, azul lateral y resplandor de la bola */
  escena.add(new T.AmbientLight(0x8a6bc4, 0.55));
  const calida = new T.DirectionalLight(0xffdca0, 0.5); calida.position.set(-3, 5, 4);
  const azul = new T.DirectionalLight(0x6f7dff, 0.4); azul.position.set(5, 1, 1);
  const magia = new T.PointLight(0xb985ff, 0.6, 6); magia.position.set(0, 0.1, 0.9);
  escena.add(calida, azul, magia);

  const mundo = new T.Group();      // todo lo que gira
  escena.add(mundo);
  const oro = new T.MeshPhongMaterial({ color: 0xa87c32, specular: 0xb89a60, shininess: 60, emissive: 0x1c1003 });

  /* ── Mesa cuadrada ───────────────────── */
  const L = 1.22, Y = -1.48;        // mitad del lado y altura de la tapa
  const tapa = lienzo(1024, 1024, (g) => {
    const d = g.createRadialGradient(512, 512, 60, 512, 512, 700);
    d.addColorStop(0, "#8b45bd"); d.addColorStop(1, "#32145c");
    g.fillStyle = d; g.fillRect(0, 0, 1024, 1024);
    g.strokeStyle = g.fillStyle = "#f0ce7a";
    g.lineWidth = 14; g.strokeRect(20, 20, 984, 984);
    g.lineWidth = 4; g.setLineDash([8, 18]); g.strokeRect(64, 64, 896, 896); g.setLineDash([]);
    [330, 410].forEach((r) => { g.beginPath(); g.arc(512, 512, r, 0, 7); g.stroke(); });
    g.textAlign = "center"; g.textBaseline = "middle";
    ["♈︎","♉︎","♊︎","♋︎","♌︎","♍︎","♎︎","♏︎","♐︎","♑︎","♒︎","♓︎"].forEach((s, i) => {
      const a = i * Math.PI / 6;
      simbolo(g, s, 512 + Math.cos(a) * 370, 512 + Math.sin(a) * 370, 54);
    });
    [[130,130],[894,130],[130,894],[894,894]].forEach(([x, y]) => simbolo(g, "✦", x, y, 80));
  });
  const plana = new T.Mesh(new T.PlaneGeometry(L * 2, L * 2), new T.MeshPhongMaterial({ map: tapa, shininess: 18 }));
  plana.rotation.x = -Math.PI / 2; plana.position.y = Y;
  mundo.add(plana);

  // Faldón del mantel: cuatro caras con pliegues, festón y flecos
  const tela = lienzo(1024, 384, (g) => {
    const d = g.createLinearGradient(0, 0, 0, 384);
    d.addColorStop(0, "#6a2c99"); d.addColorStop(1, "#210d47");
    g.fillStyle = d;
    g.beginPath(); g.moveTo(0, 0); g.lineTo(1024, 0); g.lineTo(1024, 330);
    for (let x = 1024; x > 0; x -= 128) g.quadraticCurveTo(x - 64, 390, x - 128, 330);
    g.fill();
    g.strokeStyle = g.fillStyle = "#f3d88f";
    g.lineWidth = 9; g.beginPath(); g.moveTo(0, 8); g.lineTo(1024, 8); g.stroke();
    g.lineWidth = 16; g.setLineDash([5, 7]); g.beginPath(); g.moveTo(0, 330);
    for (let x = 0; x < 1024; x += 128) g.quadraticCurveTo(x + 64, 390, x + 128, 330);
    g.stroke();
    g.textAlign = "center"; g.textBaseline = "middle";
    simbolo(g, "☾", 512, 165, 170);
    simbolo(g, "✦", 250, 115, 80); simbolo(g, "✦", 774, 115, 80);
    simbolo(g, "★", 340, 245, 48); simbolo(g, "★", 684, 245, 48);
    simbolo(g, "☽︎", 100, 200, 70); simbolo(g, "☼", 924, 200, 70);
  });
  const telaMat = new T.MeshPhongMaterial({ map: tela, side: T.DoubleSide, alphaTest: 0.5, shininess: 14, emissive: 0xffffff, emissiveMap: tela, emissiveIntensity: 0.08 });
  for (let lado = 0; lado < 4; lado++) {
    const geo = new T.PlaneGeometry(L * 2, 1.0, 64, 8), p = geo.attributes.position, uv = geo.attributes.uv;
    for (let i = 0; i < p.count; i++) {
      const u = uv.getX(i), baja = 1 - uv.getY(i);
      const vuelo = baja * (0.2 + 0.09 * Math.sin(u * Math.PI * 12));   // pliegues
      p.setXYZ(i, p.getX(i) * (1 + vuelo / L), Y - baja * 1.0, L + vuelo);
    }
    geo.computeVertexNormals();
    const cara = new T.Mesh(geo, telaMat);
    cara.rotation.y = lado * Math.PI / 2;
    mundo.add(cara);
  }

  /* ── Peana dorada ────────────────────── */
  const perfil = [[0,0],[.86,0],[.88,.07],[.74,.12],[.62,.2],[.56,.34],[.68,.45],[.66,.5],[.5,.48],[0,.46]];
  const peana = new T.Mesh(new T.LatheGeometry(perfil.map(([x, y]) => new T.Vector2(x, y)), 64), oro);
  peana.position.y = Y;
  peana.scale.set(.88, 1, .88);
  mundo.add(peana);
  [[.766,.05],[.59,.47]].forEach(([r, y]) => {
    const aro = new T.Mesh(new T.TorusGeometry(r, .035, 12, 64), oro);
    aro.rotation.x = Math.PI / 2; aro.position.y = Y + y;
    mundo.add(aro);
  });
  for (let i = 0; i < 8; i++) {
    const gema = new T.Mesh(new T.OctahedronGeometry(.07), new T.MeshPhongMaterial({ color: 0x8d4dff, emissive: 0x4a1f99, shininess: 100 }));
    const a = i * Math.PI / 4;
    gema.position.set(Math.cos(a) * .575, Y + .22, Math.sin(a) * .575);
    mundo.add(gema);
  }

  /* ── Bola de cristal ─────────────────── */
  const fondoBola = new T.Mesh(new T.SphereGeometry(1, 64, 48),
    new T.MeshBasicMaterial({ color: 0x10063a, side: T.BackSide, transparent: true, opacity: 0.95, depthWrite: false }));
  fondoBola.renderOrder = 1;
  escena.add(fondoBola);

  const nubes = ["170,90,255", "70,120,255", "245,110,220", "255,200,120", "90,215,240"].map((rgb, i) => {
    const s = new T.Sprite(new T.SpriteMaterial({ map: halo(rgb), blending: T.AdditiveBlending, transparent: true, depthWrite: false, opacity: 0.4 }));
    s.renderOrder = 2; s.userData.i = i;
    escena.add(s);
    return s;
  });

  const posiciones = [];
  for (let i = 0; i < 260; i++) {
    const v = new T.Vector3().randomDirection().multiplyScalar(0.9 * Math.cbrt(Math.random()));
    posiciones.push(v.x, v.y, v.z);
  }
  const polvoGeo = new T.BufferGeometry();
  polvoGeo.setAttribute("position", new T.Float32BufferAttribute(posiciones, 3));
  const polvo = new T.Points(polvoGeo, new T.PointsMaterial({ map: halo("255,255,255"), size: 0.09, transparent: true, depthWrite: false, blending: T.AdditiveBlending }));
  polvo.renderOrder = 3;
  escena.add(polvo);

  // Superficie de cristal: borde luminoso y reflejos calculados sobre la esfera
  const cristal = new T.ShaderMaterial({
    transparent: true, depthWrite: false, blending: T.CustomBlending,
    blendSrc: T.OneFactor, blendDst: T.OneMinusSrcAlphaFactor,
    uniforms: { energia: { value: 0 } },
    vertexShader: `varying vec3 n; varying vec3 v;
      void main(){ vec4 p = modelViewMatrix * vec4(position,1.0); n = normalize(normalMatrix*normal); v = -p.xyz; gl_Position = projectionMatrix*p; }`,
    fragmentShader: `uniform float energia; varying vec3 n; varying vec3 v;
      float luz(vec3 r, vec3 d, float k){ return pow(max(dot(r, normalize(d)),0.0), k); }
      void main(){
        vec3 N = normalize(n), V = normalize(v), R = reflect(-V, N);
        float borde = pow(1.0 - max(dot(N,V),0.0), 2.6);
        vec3 c = mix(vec3(.55,.4,1.0), vec3(.85,.8,1.0), borde) * borde * (.7 + energia);
        c += vec3(1.0) * (smoothstep(.90,.98, dot(R, normalize(vec3(-.5,.65,.6)))) * .75 + luz(R, vec3(-.5,.65,.6), 14.0) * .25);
        c += vec3(1.0,.82,.5) * luz(R, vec3(.75,-.45,.35), 24.0) * .7;
        c += vec3(.6,.75,1.0) * luz(R, vec3(.8,.3,.45), 90.0) * .8;
        gl_FragColor = vec4(c, borde * .35);
      }`,
  });
  const superficie = new T.Mesh(new T.SphereGeometry(1.005, 64, 48), cristal);
  superficie.renderOrder = 4;
  escena.add(superficie);

  /* ── Tamaño y zona pulsable ──────────── */
  let t = 0, e = 0, ratonX = 0;
  addEventListener("pointermove", (ev) => { ratonX = ev.clientX / innerWidth - 0.5; }, { passive: true });
  let giroRaton = 0;

  function dibujar(tiempo, energia) {
    t = tiempo; e = energia;
    giroRaton += (ratonX * 0.5 - giroRaton) * 0.05;
    mundo.rotation.y = 0.42 + Math.sin(t * 0.22) * 0.2 + giroRaton;
    polvo.rotation.set(Math.sin(t * 0.3) * 0.25, t * 0.25, 0);
    nubes.forEach((s) => {
      const i = s.userData.i, a = t * (0.3 + i * 0.08) * (i % 2 ? -1 : 1) + i * 1.3;
      s.position.set(Math.cos(a) * 0.34, Math.sin(a * 1.2) * 0.3, Math.sin(a) * 0.3);
      s.scale.setScalar(0.95 + Math.sin(t + i) * 0.15 + e * 0.15);
      s.material.opacity = Math.min(1, 0.4 + e * 0.5);
    });
    cristal.uniforms.energia.value = e;
    magia.intensity = 0.6 + Math.sin(t * 1.7) * 0.15 + e * 2;
    render.render(escena, camara);
  }

  function ajustar() {
    const w = caja.clientWidth, h = caja.clientHeight;
    if (!w || !h) return;
    render.setSize(w, h, false);
    camara.aspect = w / h;
    camara.updateProjectionMatrix();
    camara.updateMatrixWorld();
    // El botón invisible se coloca justo encima de la bola proyectada
    const c = new T.Vector3().project(camara);
    const borde = new T.Vector3(1, 0, 0).project(camara);
    const r = (borde.x - c.x) * w / 2 * 1.01;
    boton.style.left = (c.x + 1) * w / 2 - r + "px";
    boton.style.top = (1 - c.y) * h / 2 - r + "px";
    boton.style.width = boton.style.height = r * 2 + "px";
    dibujar(t, e);
  }
  new ResizeObserver(ajustar).observe(caja);

  render.domElement.addEventListener("webglcontextlost", () => {
    caja.classList.remove("tres-d");
    boton.removeAttribute("style");
    render.domElement.remove();
    delete window.Escena3D;
  });
  window.Escena3D = { dibujar };
})();
