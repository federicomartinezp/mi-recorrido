/* El scroll mueve todo: t = número de sección + avance dentro de ella (ej.: 4.5 = mitad de Tecnópolis). */
{
  const $ = s => document.querySelector(s), quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const secciones = [...document.querySelectorAll('main section')], tarjetas = secciones.map(s => s.querySelector('article'));
  const mezcla = (a, b, f) => a + (b - a) * f;

  /* --- Fede --- */
  const fede = persona({ ropa: '#23262f', pantalon: '#3f5a8a', pelo: '#3b2518' });
  fede.g.add(armar().caja('#f4f4f2', .24, .6, .03, 0, .84, .2).caja(ROJO, .5, .62, .24, 0, .82, -.31).caja('#b83120', .36, .26, .08, 0, .88, -.46).malla());
  fede.cabeza.add(armar().caja('#a87a5b', .53, .12, .02, 0, 0, .24).caja('#7a3b2c', .18, .04, .02, 0, .08, .255).caja('#3b2518', .4, .1, .12, .05, .5, .2).malla());
  // lentes sutiles: solo un marco fino, sin cristales, y las patillas
  const MARCO = '#94694f', lentes = armar().caja(MARCO, .07, .014, .012, 0, .275, .25);
  for (const l of [-1, 1]) lentes.caja(MARCO, .19, .016, .012, l * .125, .335, .25).caja(MARCO, .19, .016, .012, l * .125, .175, .25).caja(MARCO, .016, .17, .012, l * .038, .178, .25).caja(MARCO, .016, .17, .012, l * .212, .178, .25).caja(MARCO, .01, .016, .26, l * .264, .3, .12);
  fede.cabeza.add(lentes.malla());
  const birrete = armar().caja(NEGRO, .56, .16, .54, 0, .56, 0).caja(NEGRO, .95, .06, .95, 0, .72, 0, .785).caja(AMARILLO, .04, .34, .04, .5, .42, .3).malla(); fede.cabeza.add(birrete);
  const diploma = armar().geo(new THREE.CylinderGeometry(.09, .09, .6, 10), '#fff', 0, -.6, .1, 0, 0, 1.57).geo(new THREE.CylinderGeometry(.1, .1, .1, 10), ROJO, 0, -.6, .1, 0, 0, 1.57).malla(); fede.bd.add(diploma);
  const camara = armar().caja(NEGRO, .34, .36, .85, .3, 1.5, .3).geo(new THREE.CylinderGeometry(.17, .13, .32, 12), '#565a6e', .3, 1.68, .86, 1.57).caja('#565a6e', .08, .1, .5, .3, 1.9, .25).bola(ROJO, .05, .3, 1.9, .7).malla(); fede.g.add(camara);
  const barbijo = armar().caja('#8fd8ee', .56, .22, .06, 0, .02, .25).caja('#ffffff', .54, .03, .5, 0, .16, .01).malla(); fede.cabeza.add(barbijo);
  fede.g.scale.setScalar(1.15); escena.add(fede.g);

  // [t, x, z, modo desde acá, hacia dónde mira al estar parado]. modo: p = a pie, b = micro, c = camioneta
  const pasos = [[0, -10, -1.7, 'p', .6], [.3, -10, -1.7, 'p', .6], [.4, -10, .1, 'p', 0], [1, 4.9, .1, 'p', 2.2], [1.45, 4.9, .1, 'p', 2.2], [1.62, 10, .1, 'p', 0], [1.98, 10, 8, 'p', 2], [2.45, 10, 8, 'p', 2],
    [2.62, 19.5, 8, 'b'], [2.93, 46, 8, 'p'], [3.04, 56, 8, 'p', 2.5], [3.5, 56, 8, 'p', 2.5], [3.68, 71, 8, 'b'], [3.95, 94, 8, 'p']];
  ESTACIONES.forEach((n, k) => pasos.push([estT(k), estX(k) + .4, 7, 'p', .5], [estT(k) + .08, estX(k) + .4, 7, 'p', .5]));
  pasos.push([4.86, 139, 8, 'b'], [4.96, 149, 8, 'p'], [5.05, 158.2, 6.6, 'p', .5], [5.24, 158.2, 6.6, 'p', .5], [5.32, 165.9, 9.8, 'p', 2.2], [5.53, 165.9, 9.8, 'p', 2.2], [5.57, 170.9, 10.2, 'p'], [5.605, 170.9, 6, 'p'], [5.63, 169.4, 5.4, 'p'], [5.67, 166.8, 4.4, 'c']);
  pasos.push([8.94, PIN.x, Z2, 'p', .785], [9.5, PIN.x, Z2, 'b'], [9.9, 214, Z2, 'p'], [10.05, GRANJA + 1, Z2 + .3, 'p', .4], [10.72, GRANJA + 1, Z2 + .3, 'p', .4],
    [10.97, TALLER - .6, 99.1, 'p', 2.7], [11.56, TALLER - .6, 99.1, 'p', 2.7], [11.66, 256, Z2, 'b'], [11.9, 274.5, Z2, 'p'], [11.98, CASA + 1.6, Z2, 'p'], [12.05, CASA, 93.2, 'p', 2.75], [12.68, CASA, 93.2, 'p', 2.75], [12.75, CASA + 1.6, Z2, 'p'], [12.8, 296, Z2, 'a'], [12.97, 344, Z2, 'p'], [13.02, HOGAR + 1.6, Z2, 'p'], [13.05, HOGAR, 96.4, 'p', 2.75], [13.6, HOGAR, 96.4, 'p', 2.75], [13.66, HOGAR + 1.6, Z2, 'p']);
  ESCUELAS.forEach((x, k) => pasos.push([14.02 + k * .27, x + .3, 98.6, 'p', .5], [14.2 + k * .27, x + .3, 98.6, 'p', .5]));
  pasos.push([14.8, 400, Z2, 'b'], [14.96, 426, Z2, 'p'], [15.05, STEAM - 4.6, 98.9, 'p', .4], [15.25, STEAM - 4.6, 98.9, 'p', .4], [15.38, STEAM + 10, 98.9, 'p', .4], [15.58, STEAM + 10, 98.9, 'p', .4], [15.66, 457, Z2, 'b'], [15.95, 482, Z2, 'p'],
    [16.04, CANCHA, 97.4, 'p', .6], [16.6, CANCHA, 97.4, 'p', .6], [16.7, 505, Z2, 'b'], [16.93, 521.5, Z2, 'p'], [17.03, TIENDAS[0], 98.4, 'p', .6], [17.22, TIENDAS[0], 98.4, 'p', .6], [17.31, TIENDAS[1], 98.4, 'p', .6], [17.5, TIENDAS[1], 98.4, 'p', .6], [17.59, TIENDAS[2] - .6, 98.4, 'p', .785], [99, TIENDAS[2] - .6, 98.4, 'p', .785]);
  let ac = 0; pasos.forEach((p, i) => { if (i) ac += Math.hypot(p[1] - pasos[i - 1][1], p[2] - pasos[i - 1][2]); p.dist = ac; });
  function donde(t) {
    let i = 0; while (i < pasos.length - 2 && t >= pasos[i + 1][0]) i++;
    const a = pasos[i], b = pasos[i + 1], f = Math.min(1, Math.max(0, (t - a[0]) / (b[0] - a[0]))), e = mezcla(f, rampa(0, 1, f), .6), va = b.dist - a.dist > .01;
    return { x: mezcla(a[1], b[1], e), z: mezcla(a[2], b[2], e), modo: a[3], f, va, dist: mezcla(a.dist, b.dist, e), giro: va ? Math.atan2(b[1] - a[1], b[2] - a[2]) : a[4] ?? .6 };
  }

  /* --- Micro a Capital --- */
  const micro = new THREE.Group();
  { const b = armar().caja('#ffffff', 1.9, 1.9, 5.4, 0, .45, 0).caja(AZUL, 1.94, .6, 5.44, 0, .6, 0).caja('#454a63', 1.94, .65, 4.8, 0, 1.45, 0).caja('#454a63', 1.6, .8, .06, 0, 1.3, 2.7); for (const i of [-1, 1]) for (const j of [-1.7, 1.7]) b.geo(new THREE.CylinderGeometry(.46, .46, .26, 16), NEGRO, i * .85, .46, j, 0, 0, 1.57); micro.add(b.malla()); escena.add(micro); }

  /* --- Avión a Neuquén --- */
  const avion = new THREE.Group();
  { const b = armar().geo(new THREE.CylinderGeometry(.95, .95, 6, 18), '#ffffff', 0, 1.5, 0, 1.5708).geo(new THREE.SphereGeometry(.95, 18, 12), '#ffffff', 0, 1.5, 3, 0, 0, 0, 1, 1, 1.5).geo(new THREE.ConeGeometry(.95, 2.4, 18), '#ffffff', 0, 1.5, -4.2, -1.5708).caja('#454a63', 1.3, .4, .5, 0, 1.9, 3.6).caja(AZUL, 9.6, .16, 1.7, 0, 1.2, .2).caja(AZUL, 3.6, .14, 1, 0, 1.8, -4.4).caja(ROJO, .16, 1.9, 1.3, 0, 2.1, -4.5); for (const i of [-1, 1]) { b.geo(new THREE.CylinderGeometry(.4, .4, 1.3, 14), NEGRO, i * 2.5, .8, .6, 1.5708); for (let k = 0; k < 6; k++) b.caja('#8fb7d9', .05, .32, .32, i * .94, 1.55, -2.2 + k * .85); } avion.add(b.malla()); escena.add(avion); }

  /* --- Escuela que lo sigue en Tecnópolis --- */
  const grado = [...Array(6)].map((_, i) => { const n = nene(i); n.g.position.set(96 + (i % 3), 0, 11 + (i / 3 | 0)); n.fase = i; escena.add(n.g); return n; });

  /* --- Luz, cámara y render --- */
  let R; try { R = new THREE.WebGLRenderer({ canvas: $('#mundo'), antialias: true }); } catch (e) { $('#mundo').remove(); }
  const cielo = new THREE.HemisphereLight('#ffffff', '#cfd2ea', .72); escena.add(cielo);
  const sol = new THREE.DirectionalLight('#ffffff', .4); sol.castShadow = true; sol.shadow.mapSize.set(2048, 2048); sol.shadow.bias = -.0008; sol.shadow.normalBias = .04; escena.add(sol, sol.target);
  const agua = new THREE.Mesh(new THREE.PlaneGeometry(400, 400), new THREE.ShadowMaterial({ opacity: .13 })); agua.rotation.x = -Math.PI / 2; agua.position.y = -1.5; agua.receiveShadow = true; escena.add(agua);
  const cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 1, 500);
  if (R) { R.setPixelRatio(Math.min(devicePixelRatio, 2)); R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap; }

  const claves = (lista, t) => { let i = 0; while (i < lista.length - 2 && t >= lista[i + 1][0]) i++; const a = lista[i], b = lista[i + 1]; return [a, b, rampa(a[0], b[0], t)]; };
  const num = (l, t) => { const [a, b, f] = claves(l, t); return mezcla(a[1], b[1], f); };
  const ALTURA = [[0, 21], [.4, 21], [1, 20], [1.6, 22], [2, 20], [2.5, 20], [2.75, 32], [3, 22], [3.5, 22], [3.8, 32], [4.02, 17], [4.8, 17], [4.95, 24], [5.1, 18], [5.6, 18], [5.85, 40], [6.2, 40], [8.9, 40], [9.16, 82], [9.5, 82], [9.9, 28], [10.05, 21], [10.72, 21], [10.97, 15], [11.56, 15], [11.78, 28], [12.05, 19], [12.68, 19], [12.88, 36], [13.03, 19], [13.6, 19], [13.8, 24], [14.02, 18], [14.76, 18], [14.88, 28], [15.04, 21], [15.6, 21], [15.8, 28], [16.04, 21], [16.6, 21], [16.8, 28], [17.03, 22], [17.85, 22], [18.05, 25], [19, 25]];
  const FONDO = [[0, '#ffc83d'], [1.4, '#ffc83d'], [2, '#ffb1a0'], [2.5, '#ffb1a0'], [2.95, '#ff9fb4'], [3.55, '#ff9fb4'], [3.95, '#2f45e0'], [4.8, '#2f45e0'], [5, '#ff9a3d'], [5.65, '#ff9a3d'], [5.95, '#5cc3ee'], [9.1, '#5cc3ee'], [9.28, '#2a2d4a'], [9.6, '#2a2d4a'], [10, '#1fa3a0'], [10.7, '#1fa3a0'], [11, '#b9a5f5'], [11.6, '#b9a5f5'], [12, '#ffc83d'], [12.72, '#ffc83d'], [12.95, '#e98a5b'], [13.65, '#e98a5b'], [14, '#5cc3ee'], [14.76, '#5cc3ee'], [15, '#ff9fb4'], [15.76, '#ff9fb4'], [16, '#1fa3a0'], [16.6, '#1fa3a0'], [17, '#2f45e0'], [17.85, '#2f45e0'], [18.08, '#ffc83d'], [19, '#ffc83d']].map(([t, c]) => [t, new THREE.Color(c)]);
  // mirar un poco al costado del personaje, hacia lo que está pasando
  const MIRA = [[0, 0, 1.6, -2.5], [.4, 0, 1.6, -2.5], [1, 1.6, 1.8, -2], [1.45, 1.6, 1.8, -2], [2, 2, 1, 0], [2.5, 2, 1, 0], [2.9, 0, 1, 0], [3.04, 2.2, 2.8, -4], [3.5, 2.2, 2.8, -4], [3.8, 0, 1, 0], [4.02, 0, 1.5, -2], [4.8, 0, 1.5, -2], [5.05, 2, 1.4, -2], [5.6, 0, 1.4, -2], [5.8, 0, 0, 0], [9.9, 0, 1, 0], [10.05, 0, 1.2, -4], [10.72, 0, 1.2, -4], [10.97, 1, 1.8, -3], [11.56, 1, 1.8, -3], [11.8, 0, 1, 0], [12.05, 1.8, 2.6, 2.4], [12.68, 1.8, 2.6, 2.4], [12.88, 0, 3, 0], [13.03, 1.6, 3, -1.5], [13.6, 1.6, 3, -1.5], [13.8, 0, 1, 0], [14.02, 1, 1.8, -3], [14.76, 1, 1.8, -3], [14.88, 0, 1, 0], [15.04, 1, 2, -4], [15.25, 1, 2, -4], [15.38, -2, 2, -4], [15.6, -2, 2, -4], [15.8, 0, 1, 0], [16.04, .6, 2, 1], [16.6, .6, 2, 1], [16.8, 0, 1, 0], [17.03, 1, 5.6, -2], [19, 1, 5.6, -2]];

  let W = 1, H = 1, movil = false, topes = [];
  function medir() {
    W = document.documentElement.clientWidth; H = $('#mundo') ? $('#mundo').clientHeight : innerHeight; movil = W <= 820;
    tarjetas.forEach((a, i) => a && secciones[i].style.setProperty('--h', a.offsetHeight + 'px'));
    topes = secciones.map(s => [s.offsetTop, s.offsetHeight]); if (R) R.setSize(W, H, false);
  }
  const leer = () => { const y = scrollY; let i = topes.length - 1; while (i > 0 && y < topes[i][0]) i--; return i + Math.min(1, Math.max(0, (y - topes[i][0]) / topes[i][1])); };
  const irA = t => { const i = Math.floor(t); scrollTo({ top: topes[i][0] + (t - i) * topes[i][1], behavior: quieto ? 'auto' : 'smooth' }); };

  /* --- Textos sobre la escena --- */
  const caja = $('#etiquetas'), visor = $('#visor'), tc = $('#tc'), cabezal = $('#cabezal');
  etiquetas.forEach(e => { e.el = document.createElement('div'); e.el.className = 'et'; e.el.textContent = e.texto; caja.append(e.el); });
  ESTACIONES.forEach((n, k) => { const li = document.createElement('li'), b = document.createElement('button'); b.type = 'button'; b.textContent = n; b.onclick = () => irA(estT(k) + .03); li.append(b); $('#lista').append(li); });
  const botones = [...document.querySelectorAll('#lista button')], enlaces = [...document.querySelectorAll('nav a')], hasta = [3, 4, 5, 6, 9, 12, 13, 17, 99];
  $('#onda').innerHTML = [...Array(60)].map((_, i) => { const h = 4 + Math.abs(Math.sin(i * .9) * Math.sin(i * .23)) * 24; return `<rect x="${i * 5}" y="${15 - h / 2}" width="3" height="${h}" fill="#8fd3a0"/>`; }).join('');
  const TOMAS = [[1, 1.45, 7.4, 1.6, -1.7], [1.96, 2.45, 14.4, 1.7, 6.2], [3.03, 3.5, 60.2, 1.5, 4.8]];
  const v = new V3(), der = new V3(1, 0, -1).normalize(), arr = new V3(-1, 2, -1).normalize(), foco = new V3(), centro = new V3(), color = new THREE.Color();
  const pantalla = (x, y, z) => { v.set(x, y, z).project(cam); return [(v.x + 1) / 2 * W, (1 - v.y) / 2 * H]; };
  const girar = (o, a, k) => { let d = (a - o.rotation.y) % 6.2832; if (d > 3.1416) d -= 6.2832; if (d < -3.1416) d += 6.2832; o.rotation.y += d * k; };

  let t = 0, antes = 0, primera = true;
  const pc = new V3(), pt = new V3(), dir = new V3();
  function cuadro(ms) {
    requestAnimationFrame(cuadro);
    const dt = Math.min(.2, (ms - antes) / 1000); antes = ms; const s = quieto ? 1 : ms / 1000, meta = leer();
    t = primera || quieto ? meta : mezcla(t, meta, 1 - Math.exp(-dt * 7)); if (Math.abs(t - meta) < .0002) t = meta;
    const k = primera || quieto ? 1 : 1 - Math.exp(-dt * 10); primera = false;

    // personaje
    const q = donde(t);
    fede.g.visible = q.modo === 'p'; fede.g.position.set(q.x, 0, q.z); girar(fede.g, q.giro, k);
    if (q.va) fede.camina(q.dist * 2.1, 1); else fede.camina(0, 0);
    if (!q.va) fede.g.position.y = Math.abs(Math.sin(s * 2)) * .04;
    birrete.visible = diploma.visible = t < .72; camara.visible = t > .72 && t < 2.6;
    if (birrete.visible && !q.va) { fede.bd.rotation.x = -2.6 + Math.sin(s * 3) * .2; birrete.position.y = Math.max(0, Math.sin(s * 3)) * .3; } else birrete.position.y = 0;
    if (camara.visible) { fede.bd.rotation.x = -1.9; }
    if (!q.va && t > 4 && t < 4.85) { fede.bi.rotation.z = 0; fede.bd.rotation.z = 1.9 + Math.sin(s * 4) * .15; }
    if (!q.va && t > 5 && t < 5.3) fede.bi.rotation.z = -2 + Math.sin(s * 4) * .15;
    barbijo.visible = t > 9.24 && t < 11.95;
    if (!q.va && t > 10 && t < 10.75) fede.bi.rotation.z = -1.9 + Math.sin(s * 4) * .15;
    if (!q.va && t > 10.9 && t < 11.6) { fede.bd.rotation.x = -1.3 + Math.sin(s * 9) * .2; fede.bi.rotation.x = -1.2; }
    if (!q.va && (t > 12.04 && t < 12.69 || t > 13.04 && t < 13.61)) { fede.g.position.y = 0; fede.pi.rotation.x = fede.pd.rotation.x = -1.45; { fede.bi.rotation.x = -1.15 + Math.sin(s * 11) * .1; fede.bd.rotation.x = -1.15 - Math.sin(s * 11) * .1; } }
    if (t > 8.94 && t < 9.24 || t > 17.95) { fede.bi.rotation.z = -2.6 + Math.sin(s * 6) * .25; fede.bd.rotation.z = 2.6 - Math.sin(s * 6) * .25; }
    micro.visible = q.modo === 'b'; if (micro.visible) { micro.position.set(q.x, 0, q.z); micro.rotation.y = q.giro; micro.scale.setScalar(rebote(Math.min(1, q.f * 14, (1 - q.f) * 14)) + .001); }

    avion.visible = q.modo === 'a'; if (avion.visible) { avion.position.set(q.x, Math.sin(q.f * Math.PI) * 6, q.z); avion.rotation.set(-Math.cos(q.f * Math.PI) * .22, q.giro, 0, 'YXZ'); avion.scale.setScalar(rebote(Math.min(1, q.f * 14, (1 - q.f) * 14)) + .001); }
    if (!q.va && (t > 14 && t < 15.8 || t > 17 && t < 17.95)) fede.bd.rotation.z = 2 + Math.sin(s * 4) * .15;
    if (!q.va && t > 16 && t < 16.65) fede.bi.rotation.z = -2 + Math.sin(s * 4) * .15;

    // grado
    const gx = Math.min(135, Math.max(97, t > 4 ? q.x : 97));
    grado.forEach((n, i) => {
      const x = gx - 1.7 - (i % 3) * 1.05 + (i > 2 ? .4 : 0), z = 9.1 + (i / 3 | 0) * 1.1, dx = x - n.g.position.x, dz = z - n.g.position.z, d = Math.hypot(dx, dz), f = quieto ? 1 : 1 - Math.exp(-dt * (4.5 - i * .35));
      n.g.position.x += dx * f; n.g.position.z += dz * f; n.fase += d * f * 3.2;
      if (d > .15) { n.camina(n.fase, 1); girar(n.g, Math.atan2(dx, dz), k); } else { n.camina(0, 0); girar(n.g, t > 4.85 ? .785 : 2.7, k); }
      n.g.position.y = d > .15 ? 0 : Math.max(0, Math.sin(s * 5 + i * 1.7)) * .1; if (t > 4.84) n.bd.rotation.z = 2.7 + Math.sin(s * 8 + i) * .3;
    });

    // tráiler
    const u = num(clavesRuta, t), e = mezcla(1, .74, rampa(5.8, 6, t));
    ruta.getPointAt(u, pc); ruta.getTangentAt(u, dir); camioneta.position.copy(pc); camioneta.rotation.y = Math.atan2(-dir.z, dir.x);
    ruta.getPointAt(Math.max(0, u - 6.4 * e / LARGO), pt); dir.subVectors(pc, pt).normalize(); trailer.position.copy(pt); trailer.rotation.y = Math.atan2(-dir.z, dir.x);
    camioneta.scale.setScalar(e); trailer.scale.setScalar(e);
    const andando = Math.sin(num(clavesRuta, t - .01) !== u ? s * 22 : 0) * .05; camioneta.position.y = andando; trailer.position.y = -andando;
    cinta(u);

    for (const f of animar) f(t, s, dt);

    // cámara
    const [ma, mb, mf] = claves(MIRA, t), sigue = rampa(5.6, 5.7, t) * (1 - rampa(8.92, 9.1, t)), fin = rampa(8.96, 9.16, t) * (1 - rampa(9.5, 9.85, t)), pena = rampa(9.1, 9.28, t) * (1 - rampa(9.6, 10, t));
    cielo.intensity = .72 - .3 * pena; sol.intensity = .4 - .22 * pena;
    foco.set(q.x + mezcla(ma[1], mb[1], mf), mezcla(ma[2], mb[2], mf), q.z + mezcla(ma[3], mb[3], mf));
    if (sigue) foco.lerp(pc, sigue);
    if (fin) foco.lerp(v.copy(mapa(-63.6, -38.6)), fin);
    let alto = num(ALTURA, t); const asp = W / H; alto = Math.max(alto, alto * (movil ? .74 : .95) / asp);
    const port = 1 - rampa(.35, .9, t), cx = movil ? .5 : mezcla(.66, .74, port), cy = movil ? mezcla(t > 3.9 && t < 4.95 ? .33 : .36, .74, port) : mezcla(.53, .64, port), an = alto * asp;
    centro.copy(foco).addScaledVector(der, -(cx - .5) * an).addScaledVector(arr, -(.5 - cy) * alto);
    cam.left = -an / 2; cam.right = an / 2; cam.top = alto / 2; cam.bottom = -alto / 2; cam.position.copy(centro).add(v.set(130, 130, 130)); cam.lookAt(centro); cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    const [ca, cb, cf] = claves(FONDO, t); color.copy(ca[1]).lerp(cb[1], cf);
    const sx = Math.round(centro.x / 4) * 4, sz = Math.round(centro.z / 4) * 4, r = Math.max(24, Math.max(an, alto) * .85), sc = sol.shadow.camera;
    sol.target.position.set(sx, 0, sz); sol.position.set(sx - 40, 90, sz + 48); if (Math.abs(sc.right - r) > .5) { sc.left = sc.bottom = -r; sc.right = sc.top = r; sc.near = 1; sc.far = 260; sc.updateProjectionMatrix(); }
    agua.position.x = centro.x; agua.position.z = centro.z;
    if (R) { R.setClearColor(color); R.render(escena, cam); } else document.documentElement.style.background = '#' + color.getHexString();

    // textos
    etiquetas.forEach(o => {
      const on = o.on(t); if (on !== o.act) o.el.classList.toggle('on', o.act = on);
      if (!on) return; const [x, y] = pantalla(o.pos.x, o.pos.y, o.pos.z), w = o.el.offsetWidth / 2 + 8;
      if (o.borde) o.el.style.visibility = x < 20 || x > W - 20 ? 'hidden' : '';
      o.el.style.transform = `translate(${Math.min(W - w, Math.max(w, x))}px,${y + (o.corre || 0) * .5}px) translate(-50%,-100%)`;
    });
    const toma = TOMAS.find(a => t > a[0] && t < a[1]); visor.classList.toggle('on', !!toma);
    if (toma) { const [x, y] = pantalla(toma[2], toma[3], toma[4]), px = H / alto, w = px * 6, h = px * 4.6; visor.style.cssText = `width:${w}px;height:${h}px;transform:translate(${x - w / 2}px,${y - h / 2}px)`; const g = Math.floor((t - toma[0]) * 60); tc.textContent = '00:' + String(g).padStart(2, '0'); }
    cabezal.style.left = `calc(8px + (100% - 19px) * ${Math.min(1, Math.max(0, (t - 1.9) / .6))})`;
    const est = t > 4 && t < 5 ? Math.max(0, ESTACIONES.findIndex((_, i) => t < estT(i) + .095)) : -1; botones.forEach((b, i) => { const on = String(i === est && t < 4.85); if (b.getAttribute('aria-current') !== on) b.setAttribute('aria-current', on); });
    const ch = t < .7 ? -1 : hasta.findIndex(x => t < x - .12); enlaces.forEach((a, i) => a.classList.toggle('activa', i === ch));
  }
  medir(); addEventListener('resize', medir); addEventListener('load', medir);
  if (document.fonts) document.fonts.load('800 40px Gabarito').then(() => { repintar.forEach(f => f()); medir(); }).catch(() => { });
  requestAnimationFrame(cuadro);
}
