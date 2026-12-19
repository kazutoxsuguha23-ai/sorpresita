// Máquina Gachapon en 3D (usa js/lib/three.min.js, ya incluido: no necesita internet)
const Gacha3D = (() => {
  const C = new THREE.Vector3(0, 1.55, 0), GR = 1.45, BR = 0.27, N = 18; // centro y radio del globo, radio de bola, nº de bolas
  const cols = [0xff4fd8, 0x29f0ff, 0xb794ff, 0xffd84d, 0x6dff9c, 0xff8a5c];
  const rnd = (a, b) => a + Math.random() * (b - a);
  const mat = (c, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: 0.4, metalness: 0.2 }, o));
  const t1 = new THREE.Vector3(), t2 = new THREE.Vector3();
  let R, scene, cam, grp, palanca, wrap, balls = [], ready = false, fallo = false;
  let stir = 0, last = 0, lw = 0, lh = 0, mx = 0, libre = null, fase = 0, tl = 0, anim = null, cb = null, espera = 0, tiempo = 0;

  function bola(i) {
    const g = new THREE.Group(), c = cols[i % 6], o = { side: THREE.DoubleSide, roughness: 0.25 };
    g.add(new THREE.Mesh(new THREE.SphereGeometry(BR, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), mat(c, o)),
          new THREE.Mesh(new THREE.SphereGeometry(BR, 16, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), mat(0xf4eaff, o)));
    g.rotation.set(rnd(0, 6), rnd(0, 6), 0);
    grp.add(g);
    const b = { m: g, c, p: new THREE.Vector3(), v: new THREE.Vector3() };
    colocar(b, true); return b;
  }
  function colocar(b, aleatorio) {
    if (aleatorio) { const d = new THREE.Vector3(rnd(-1, 1), rnd(-0.2, 1), rnd(-1, 1)).normalize(); b.p.copy(C).addScaledVector(d, rnd(0, GR - BR - 0.1)); }
    else b.p.set(C.x + rnd(-0.3, 0.3), C.y + GR - BR - 0.1, C.z + rnd(-0.3, 0.3));
    b.v.set(0, 0, 0);
  }

  function iniciar() {
    if (ready || fallo) return;
    wrap = document.getElementById("gacha3d");
    try { R = new THREE.WebGLRenderer({ antialias: true, alpha: true }); }
    catch (e) { fallo = true; wrap.textContent = "Tu navegador no permite 3D"; return; }
    R.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2)); wrap.appendChild(R.domElement);
    scene = new THREE.Scene(); cam = new THREE.PerspectiveCamera(38, 1, 0.1, 60);
    cam.position.set(0, 1.3, 10.5); cam.lookAt(0, 0.35, 0);
    scene.add(new THREE.AmbientLight(0xffffff, 0.6));
    const l1 = new THREE.PointLight(0xff4fd8, 1.1, 40); l1.position.set(-5, 4, 6);
    const l2 = new THREE.PointLight(0x29f0ff, 1.1, 40); l2.position.set(5, 2, 6);
    const l3 = new THREE.DirectionalLight(0xffffff, 0.6); l3.position.set(0, 6, 8);
    scene.add(l1, l2, l3);
    grp = new THREE.Group(); scene.add(grp);
    const add = (geo, m, x, y, z) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); grp.add(o); return o; };
    add(new THREE.BoxGeometry(3, 2.3, 2.4), mat(0xff4fd8, { metalness: 0.35 }), 0, -1.15, 0);          // cuerpo
    add(new THREE.BoxGeometry(3.4, 0.25, 2.8), mat(0x5b2a9e), 0, -2.43, 0);                            // base
    add(new THREE.CylinderGeometry(1.2, 1.4, 0.35, 32), mat(0xb794ff, { metalness: 0.5 }), 0, 0.05, 0); // cuello
    add(new THREE.CylinderGeometry(0.5, 0.9, 0.3, 24), mat(0xb794ff, { metalness: 0.5 }), 0, C.y + GR + 0.05, 0); // tapa
    add(new THREE.BoxGeometry(1.1, 0.75, 0.1), mat(0x12062b), 0.65, -1.6, 1.23);                       // salida
    add(new THREE.BoxGeometry(1.2, 0.1, 0.7), mat(0x29f0ff, { metalness: 0.6 }), 0.65, -2.0, 1.55);    // bandeja
    add(new THREE.BoxGeometry(0.7, 0.1, 0.1), mat(0x12062b), -0.7, -0.3, 1.22);                         // ranura de monedas
    palanca = new THREE.Group(); palanca.position.set(-0.7, -1.05, 1.25); grp.add(palanca);
    const disco = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.14, 32), mat(0x29f0ff, { metalness: 0.6 })); disco.rotation.x = Math.PI / 2;
    const brazo = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.75, 0.12), mat(0xffd84d, { metalness: 0.5 })); brazo.position.set(0, 0.38, 0.1);
    const pomo = new THREE.Mesh(new THREE.SphereGeometry(0.17, 16, 12), mat(0xff4fd8)); pomo.position.set(0, 0.78, 0.1);
    palanca.add(disco, brazo, pomo);
    for (let i = 0; i < N; i++) balls.push(bola(i));
    const globo = new THREE.Mesh(new THREE.SphereGeometry(GR, 40, 28),
      new THREE.MeshPhysicalMaterial({ color: 0x9ff6ff, transparent: true, opacity: 0.18, roughness: 0, side: THREE.DoubleSide, depthWrite: false }));
    globo.position.copy(C); globo.renderOrder = 2; grp.add(globo);
    window.addEventListener("pointermove", e => { mx = (e.clientX / window.innerWidth) * 2 - 1; });
    ready = true; last = performance.now(); requestAnimationFrame(bucle);
  }

  function fisica(dt) {
    for (let s = 0; s < 2; s++) {
      const h = dt / 2;
      for (const b of balls) {
        if (b === libre) continue;
        b.v.y -= 13 * h;
        if (stir > 0) {
          b.v.x += -(b.p.z - C.z) * stir * h * 18 + rnd(-1, 1) * stir * h * 40;
          b.v.z += (b.p.x - C.x) * stir * h * 18 + rnd(-1, 1) * stir * h * 40;
          b.v.y += rnd(0, 1) * stir * h * 55;
        }
        if (b.v.length() > 12) b.v.setLength(12);
        b.p.addScaledVector(b.v, h);
        t1.subVectors(b.p, C); const L = t1.length(), lim = GR - BR;
        if (L > lim) { t1.divideScalar(L); b.p.copy(C).addScaledVector(t1, lim); const vn = b.v.dot(t1); if (vn > 0) b.v.addScaledVector(t1, -1.5 * vn); b.v.multiplyScalar(0.985); }
      }
      for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) {
        const a = balls[i], b = balls[j]; if (a === libre || b === libre) continue;
        t2.subVectors(b.p, a.p); const L = t2.length();
        if (L < 2 * BR && L > 1e-4) {
          t2.divideScalar(L); const o = (2 * BR - L) / 2; a.p.addScaledVector(t2, -o); b.p.addScaledVector(t2, o);
          const vr = t1.subVectors(b.v, a.v).dot(t2);
          if (vr < 0) { const j2 = -(1.4 * vr) / 2; a.v.addScaledVector(t2, -j2); b.v.addScaledVector(t2, j2); }
        }
      }
    }
    for (const b of balls) { if (b !== libre) { b.m.rotation.x += b.v.z * dt / BR; b.m.rotation.z -= b.v.x * dt / BR; } b.m.position.copy(b.p); }
  }

  function tirar(fin) {
    if (fallo) return fin("#ff4fd8");
    if (!ready || fase) return;
    fase = 1; tl = 0; cb = fin;
  }
  function elegirBola() {
    libre = balls.reduce((m, b) => (b.p.y < m.p.y ? b : m), balls[0]);
    const pts = [libre.p.clone(), new THREE.Vector3(0.3, 0.1, 0.2), new THREE.Vector3(0.65, -0.9, 0.7), new THREE.Vector3(0.65, -1.45, 1.2), new THREE.Vector3(0.65, -1.68, 1.55)];
    anim = { curve: new THREE.CatmullRomCurve3(pts), t: 0 }; fase = 2;
  }
  function reponer() { if (libre) { colocar(libre, false); libre = null; } fase = 0; anim = null; }

  function bucle(now) {
    requestAnimationFrame(bucle);
    if (!wrap.offsetParent) { last = now; return; }
    const dt = Math.min((now - last) / 1000, 0.033); last = now; tiempo += dt;
    const w = wrap.clientWidth, h = wrap.clientHeight;
    if (w && (w !== lw || h !== lh)) { R.setSize(w, h); cam.aspect = w / h; cam.updateProjectionMatrix(); lw = w; lh = h; }
    if (fase === 1) {
      tl += dt; const u = Math.min(tl / 1.1, 1);
      palanca.rotation.z = -(u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2) * Math.PI * 2;
      stir = tl < 0.1 ? 0 : tl < 1.2 ? 1 : tl < 1.6 ? (1.6 - tl) / 0.4 : 0;
      if (tl >= 1.7) { stir = 0; palanca.rotation.z = 0; elegirBola(); }
    }
    fisica(dt);
    if (fase === 2) {
      anim.t += dt / 1.5; const e = Math.min(anim.t, 1);
      libre.p.copy(anim.curve.getPoint(e * e)); libre.m.position.copy(libre.p); libre.m.rotation.x += dt * 6;
      if (anim.t >= 1) { fase = 3; espera = 0.5; }
    } else if (fase === 3) {
      espera -= dt;
      if (espera <= 0) { fase = 4; if (cb) cb("#" + new THREE.Color(libre.c).getHexString()); }
    }
    grp.rotation.y += ((mx * 0.45 + Math.sin(tiempo * 0.5) * 0.12) - grp.rotation.y) * 0.05;
    R.render(scene, cam);
  }
  return { iniciar, tirar, reponer };
})();
