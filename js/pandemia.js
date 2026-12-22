/* Segunda etapa: llega la pandemia, granja de impresoras 3D, arreglo de compus y cursos en Moodle.
   Secciones: 9 pandemia · 10 máscaras · 11 compus · 12 Moodle */
const PIN = mapa(-57.1, -36.7), Z2 = PIN.z; // Pinamar: de ahí sale el micro, siempre por z = Z2
let ventana, texto, barra; // dibujan las pantallas flotantes (también las usa neuquen.js)
const GRANJA = 235, TALLER = 250, CASA = 285;

function mesa2(b, x, z, w, d = 1.6, c = '#ffffff') {
  b.caja(c, w, .14, d, x, 1, z);
  for (const i of [-1, 1]) for (const j of [-1, 1]) b.caja('#c9a27a', .13, 1, .13, x + i * (w / 2 - .15), 0, z + j * (d / 2 - .15));
}
// máscara facial: vincha impresa + visor transparente
const ACETATO = new THREE.MeshLambertMaterial({ color: '#bfeaff', transparent: true, opacity: .5, side: THREE.DoubleSide, depthWrite: false });
const vincha = () => armar().geo(new THREE.TorusGeometry(.37, .055, 6, 20, 4.4), '#ff8b2c', 0, 0, 0, 1.5708, 0, -.63 + 0).malla();
function careta() {
  const g = new THREE.Group(); g.add(vincha());
  const v = new THREE.Mesh(new THREE.CylinderGeometry(.42, .4, .62, 18, 1, true, -1.15, 2.3), ACETATO); v.position.y = -.28; g.add(v);
  return g;
}
const ponerCareta = p => { const c = careta(); c.position.set(0, .4, .06); p.cabeza.add(c); return p; };

/* ---------- Virus sobre el mapa ---------- */
{
  const M = mapa(-63.6, -38.6), virus = [], brilla = MAT.clone(); brilla.emissive.set('#8a2a1a');
  for (let i = 0; i < 16; i++) {
    const b = armar().bola(i % 3 ? '#e8432e' : '#ff7a5c', 1, 0, 0, 0);
    for (let k = 0; k < 14; k++) {
      const y = 1 - 2 * (k + .5) / 14, r = Math.sqrt(1 - y * y), a = k * 2.4, d = new V3(Math.cos(a) * r, y, Math.sin(a) * r), q = new THREE.Euler().setFromQuaternion(new THREE.Quaternion().setFromUnitVectors(new V3(0, 1, 0), d));
      b.geo(new THREE.CylinderGeometry(.09, .09, .5, 6), '#ffb1a0', d.x * 1.15, d.y * 1.15, d.z * 1.15, q.x, q.y, q.z).bola('#ffb1a0', .2, d.x * 1.42, d.y * 1.42, d.z * 1.42);
    }
    const m = pon(b.malla()), a = i * 2.39996, r = 5 + Math.sqrt(i) * 8;
    m.material = brilla; virus.push({ m, x: M.x + Math.cos(a) * r, z: M.z + Math.sin(a) * r, e: .9 + azar() * 1.1, f: i });
  }
  animar.push((t, s) => {
    const fuera = rampa(9.55, 9.85, t);
    virus.forEach((v, i) => {
      const a = rebote(rampa(9.12 + i * .012, 9.26 + i * .012, t)) * (1 - fuera);
      v.m.visible = a > .01; if (!v.m.visible) return;
      v.m.scale.setScalar(v.e * a);
      v.m.position.set(v.x + Math.sin(s * .5 + v.f) * 2, 5 + Math.sin(s * .8 + v.f * 2) * 1.2 + (1 - a) * 14, v.z + Math.cos(s * .4 + v.f) * 2);
      v.m.rotation.set(s * .4 + v.f, s * .6, 0);
    });
  });
}

/* ---------- Educar: granja de impresoras y taller ---------- */
{
  const b = armar(); puente(b, PIN.x + 1, Z2, 212, Z2); isla(b, 212, 257, 85, 109);
  b.caja('#dff3f1', 45, .03, 3.6, 234.5, 0, Z2);

  // edificio de Educar, con sus cuatro columnas
  b.caja('#e6e1d6', 13, .4, 8.4, 220, 0, 91).caja(PARED, 12, 4, 6, 220, .4, 90.4).caja('#c9573f', 12.8, .4, 6.8, 220, 4.4, 90.4);
  const fr = new THREE.Shape(); fr.moveTo(-3.3, 0); fr.lineTo(3.3, 0); fr.lineTo(0, 1.5);
  b.geo(new THREE.ExtrudeGeometry(fr, { depth: 1.8, bevelEnabled: false }), '#ffffff', 220, 4.75, 93).caja('#eceae4', 6.6, .5, 1.8, 220, 4.3, 93.9);
  for (const x of [-2.7, -.95, .95, 2.7]) b.cil('#fff', .25, .28, 3.9, 220 + x, .4, 94.5, 12);
  b.caja(NEGRO, 1.4, 2.5, .06, 220, .4, 93.42);
  for (const x of [-5, -3.7, 3.7, 5]) for (const y of [.9, 2.7]) b.caja(VIDRIO, .7, 1.1, .05, 220 + x, y, 93.42);
  for (const z of [88.4, 90.2, 92]) b.caja(VIDRIO, .05, 1.8, .8, 226.01, 1.4, z);
  pon(cartel('EDUCAR', 2.6, .42, '#eceae4', NEGRO), 220, 4.55, 94.82);
  for (const [x, z] of [[214, 106], [218, 105], [223, 106.6], [229, 105.6], [244, 106.4], [254, 105.8], [213.6, 96.6], [228, 87]]) b.arbol(x, z, z > 100 ? .8 : 1.1, azar() < .5 ? '#3f9d5c' : '#57b06f');

  // granja: 12 impresoras trabajando a la vez
  b.caja('#cdeeea', 14, .06, 9.6, GRANJA, 0, 93.2);
  const maquinas = [], colores = ['#ff8b2c', '#ffc83d', '#38b6e8'];
  for (let f = 0; f < 3; f++) {
    const z = 89.6 + f * 2.7; mesa2(b, GRANJA, z, 13, 1.7);
    for (let c = 0; c < 4; c++) {
      const x = GRANJA - 4.8 + c * 3.2, y = 1.14;
      b.caja(NEGRO, 1.7, .22, 1.5, x, y, z).caja('#ffd9c2', 1.25, .05, 1.1, x, y + .22, z);
      for (const i of [-1, 1]) b.caja(ROJO, .12, 1.7, .12, x + i * .79, y + .22, z - .3);
      b.caja(ROJO, 1.7, .13, .13, x, y + 1.85, z - .3);
      const pieza = pon(armar().geo(new THREE.TorusGeometry(.36, .07, 6, 20, 4.4), colores[(c + f) % 3], 0, .07, 0, 1.5708, 0, -.63, 1, 1, 5).malla(), x, y + .27, z);
      const pico = pon(armar().caja('#565a6e', .3, .26, .3, 0, .12, 0).cono(AMARILLO, .08, -.12, 0, .12, 0, 8).malla());
      maquinas.push({ x, y, z, pieza, pico, d: azar() });
    }
  }
  // cinta con máscaras armadas, rumbo a las cajas de salud
  b.caja('#8c8f9c', 12.4, .7, .9, GRANJA - .6, 0, 98).caja(NEGRO, 12.4, .08, .8, GRANJA - .6, .7, 98);
  const enCinta = [...Array(6)].map(() => pon(careta()));
  const cruz = (x, y, z, e) => b.caja(ROJO, .24 * e, .8 * e, .04, x, y, z).caja(ROJO, .8 * e, .24 * e, .04, x, y + .28 * e, z);
  for (const [x, y, z] of [[242.2, 0, 98], [243.6, 0, 97.4], [242.8, 1.1, 97.7]]) { b.caja('#ffffff', 1.25, 1.1, 1.1, x, y, z); cruz(x, y + .2, z + .57, .85); }
  // ambulancia
  b.caja('#ffffff', 4.2, 2, 2, 239, .45, 104.6).caja('#ffffff', 1.4, 1.2, 1.9, 241.7, .45, 104.6).caja('#454a63', .9, .6, 1.92, 241.5, 1.3, 104.6).caja(ROJO, 4.22, .25, 2.03, 239, 1, 104.6).caja('#38b6e8', .5, .22, .9, 240.4, 2.45, 104.6); cruz(238.6, 1.35, 105.63, 1);
  for (const x of [237.7, 241.4]) for (const z of [103.7, 105.5]) b.geo(new THREE.CylinderGeometry(.44, .44, .26, 16), NEGRO, x, .44, z, 1.57);

  const salud = [persona({ ropa: '#38b6e8', pantalon: '#38b6e8', pelo: '#3b2518', largo: true }), persona({ ropa: '#ffffff', pantalon: '#38b6e8', pelo: '#1c1310', piel: '#c98a5e', bata: true })].map(ponerCareta);
  pon(salud[0].g, 244, 0, 99.6, -.9); pon(salud[1].g, 242.6, 0, 101.9, .5);
  const operario = ponerCareta(persona({ ropa: AMARILLO, pelo: '#6b4428' })); pon(operario.g, 229.6, 0, 99.1, Math.PI);
  animar.push((t, s) => {
    maquinas.forEach(m => {
      const f = (s * .16 + m.d) % 1.15, a = Math.min(1, f); // al terminar, la pieza se despega
      m.pieza.scale.set(1, Math.max(.02, a), 1); m.pieza.position.y = m.y + .27 + Math.max(0, f - 1) * 5; m.pieza.visible = f < 1.13;
      m.pico.position.set(m.x + Math.cos(s * 5 + m.d * 9) * .34, m.y + .42 + a * .36, m.z + Math.sin(s * 5 + m.d * 9) * .34);
    });
    enCinta.forEach((c, i) => { const f = (s * .07 + i / 6) % 1; c.position.set(228.6 + f * 12, 1.36, 98); c.scale.setScalar(Math.max(.001, Math.min(1, f * 12, (1 - f) * 12))); });
    salud[0].bi.rotation.x = salud[0].bd.rotation.x = -1.1 + Math.sin(s * 2.4) * .3;
    salud[1].bd.rotation.z = 2.6 + Math.sin(s * 5) * .3;
    operario.bi.rotation.x = -1 + Math.sin(s * 4) * .3; operario.bd.rotation.x = -1 - Math.sin(s * 4) * .3;
  });

  // taller: estantes con compus que vuelven a encender
  b.caja('#e6dcff', 10.4, .06, 8, TALLER, 0, 95);
  const X = TALLER;
  for (const y of [1, 2.9]) b.caja('#c9a27a', 8.6, .14, 1.3, X, y, 92);
  for (const i of [-4.25, 0, 4.25]) b.caja('#a9825c', .14, 4.6, 1.3, X + i, 0, 92);
  const pinta = ok => lienzo(256, 176, (c, w, h) => {
    c.fillStyle = ok ? '#1fa35b' : '#2a2d3d'; c.fillRect(0, 0, w, h); c.strokeStyle = ok ? '#fff' : '#e8432e'; c.lineWidth = 24; c.lineCap = c.lineJoin = 'round'; c.beginPath();
    if (ok) { c.moveTo(78, 92); c.lineTo(114, 126); c.lineTo(180, 54); } else { c.moveTo(94, 54); c.lineTo(162, 122); c.moveTo(162, 54); c.lineTo(94, 122); } c.stroke();
  });
  const rota = new THREE.MeshBasicMaterial({ map: pinta(false) }), sana = new THREE.MeshBasicMaterial({ map: pinta(true) }), pantallas = [];
  for (const y of [1.14, 3.04]) for (let i = 0; i < 4; i++) {
    const x = X - 3.2 + i * 2.13; b.caja(NEGRO, 1.6, 1.15, .14, x, y + .22, 92).caja(NEGRO, .3, .24, .3, x, y, 92);
    pantallas.push(pon(new THREE.Mesh(new THREE.PlaneGeometry(1.42, .97), rota), x, y + .8, 92.08));
  }
  for (let i = 0; i < 6; i++) b.caja(i % 2 ? '#d9dce6' : '#aeb3c4', 1.3, .13, .95, X + 4.2, i * .14, 96.2, i * .07);
  for (let i = 0; i < 4; i++) b.caja(i % 2 ? '#d9dce6' : '#aeb3c4', 1.3, .13, .95, X + 4.2, i * .14, 97.6, -i * .09);

  // sobre la mesa, una PC en vista explotada que se arma con el scroll
  mesa2(b, X, 97, 5.4, 1.9);
  b.caja('#e8432e', .5, .3, .3, X - 2.2, 1.14, 97.4).caja('#565a6e', .08, .08, .6, X - 1.6, 1.14, 97.5, .5).caja(AMARILLO, .14, .14, .3, X - 1.4, 1.14, 97.85, .5);
  const px = X + .5, py = 1.14, pz = 97;
  const partes = [ // [malla, armada, separada]
    [armar().caja('#d9dce6', 1.9, .1, 1.5, 0, 0, 0).caja('#d9dce6', .1, 1.7, 1.5, -.9, .1, 0).caja('#d9dce6', 1.9, 1.7, .1, 0, .1, -.7), [0, 0, 0], [0, 0, 0]],
    [armar().caja('#1fa35b', 1.4, 1.3, .08, 0, 0, 0).caja(NEGRO, .4, .4, .1, -.2, .6, .05).caja(AMARILLO, .5, .1, .1, .2, .25, .05), [0, .2, -.55], [-.6, 1.5, -.3]],
    [armar().caja('#2f45e0', .12, .9, .16, 0, 0, 0).caja('#2f45e0', .12, .9, .16, .22, 0, 0), [.35, .5, -.42], [.9, 2.4, 0]],
    [armar().geo(new THREE.CylinderGeometry(.34, .34, .16, 18), NEGRO, 0, 0, 0, 1.57).geo(new THREE.CylinderGeometry(.12, .12, .18, 12), ROJO, 0, 0, 0, 1.57).caja('#8c8f9c', .56, .1, .19, 0, -.05, 0).caja('#8c8f9c', .1, .56, .19, 0, -.28, 0), [-.2, 1, -.35], [-.8, 3.2, .3]],
    [armar().caja('#8c8f9c', .8, .3, .6, 0, 0, 0).caja('#fff', .6, .02, .4, 0, .3, 0), [.4, .1, .2], [1.7, 1.1, .3]],
    [armar().caja('#eceae4', .08, 1.8, 1.5, 0, 0, 0), [.92, 0, 0], [2.3, 0, .1]]
  ].map(([a, j, l]) => ({ m: pon(a.malla()), j, l }));
  animar.push((t, s) => {
    const n = rampa(10.98, 11.5, t) * 9; pantallas.forEach((p, i) => { p.material = i < n - .5 ? sana : rota; });
    const a = rampa(11.02, 11.42, t);
    partes.forEach((p, i) => { const c = Math.min(1, Math.max(0, a * 1.6 - i * .11)), o = (1 - c) * Math.sin(s * 2 + i) * .07; p.m.position.set(px + p.l[0] + (p.j[0] - p.l[0]) * c, py + p.l[1] + (p.j[1] - p.l[1]) * c + (i ? o : 0), pz + p.l[2] + (p.j[2] - p.l[2]) * c); });
    partes[3].m.rotation.z = s * (1 + a * 7);
  });
  puente(b, 257, Z2, 273, Z2); escena.add(b.malla());
}

/* ---------- Casa en Capital: cursos en Moodle ---------- */
{
  const b = armar(); isla(b, 273, 299, 84, 111);
  b.caja('#dfe3f7', 26, .03, 3, 286, 0, Z2);
  // departamento en corte
  b.caja('#e2b98c', 12, .12, 9.6, CASA, 0, 93.4).caja('#ffd9c9', 12.2, 5, .25, CASA, 0, 88.6).caja('#ffc7b2', .25, 5, 9.8, CASA - 6.1, 0, 93.4);
  for (let i = 0; i < 8; i++) b.caja('#d5a878', 12, .01, .05, CASA, .12, 89.4 + i * 1.2);
  b.caja('#9fd6f2', 2.6, 2, .06, CASA + 3.6, 1.9, 88.76).caja('#fff', 2.9, .14, .12, CASA + 3.6, 1.8, 88.78).caja('#fff', 2.9, .14, .12, CASA + 3.6, 3.86, 88.78).caja('#fff', .1, 2, .1, CASA + 3.6, 1.9, 88.8);
  b.geo(new THREE.CylinderGeometry(1.9, 1.9, .03, 28), '#7fa8e8', CASA, .14, 94.6, 0, 0, 0, 1.3, 1, 1);
  // escritorio, monitor, teclado y mate
  mesa2(b, CASA, 91, 4.2, 1.6); b.caja(NEGRO, 2.1, 1.3, .12, CASA, 1.5, 90.6).caja(NEGRO, .3, .4, .3, CASA, 1.1, 90.6).caja('#f98012', 1.9, 1.1, .02, CASA, 1.6, 90.67).caja('#d9dce6', 1, .06, .35, CASA, 1.14, 91.3);
  b.cil('#8a5a3c', .17, .12, .26, CASA + 1.5, 1.14, 91.2, 12).cil('#57b06f', .14, .14, .03, CASA + 1.5, 1.4, 91.2, 12).geo(new THREE.CylinderGeometry(.025, .025, .4, 6), '#8c8f9c', CASA + 1.56, 1.5, 91.2, 0, 0, -.35).cil('#1fa35b', .15, .15, .6, CASA + 1.85, 1.14, 90.8, 12);
  b.cil('#565a6e', .5, .5, .08, CASA, .12, 93.2, 16).cil('#565a6e', .07, .07, .6, CASA, .2, 93.2, 8).caja(AZUL, .95, .14, .9, CASA, .76, 93.2);
  // biblioteca y planta
  b.caja('#c9a27a', .7, 3.4, 2.6, CASA - 5.5, .12, 91.2); for (let y = 0; y < 3; y++) for (let i = 0; i < 6; i++) b.caja([ROJO, AMARILLO, AZUL, '#fff', '#1fa35b', '#ff9fb4'][(i + y * 2) % 6], .3, .7, .28, CASA - 5.1, .4 + y * 1.05, 90.2 + i * .36);
  b.cil('#fff', .4, .3, .7, CASA + 5, .12, 90, 14).bola('#3f9d5c', .6, CASA + 5, 1.4, 90, 1, 1.4, 1).bola('#57b06f', .4, CASA + 4.7, 1.1, 90.4);
  for (const [x, z] of [[275.4, 87], [276, 97.4], [297, 88], [296.4, 96]]) b.arbol(x, z, 1, azar() < .5 ? '#3f9d5c' : '#57b06f');

  // quienes cursan, cada cual desde su lugar
  const alumnos = [281, 286, 291, 296].map((x, i) => {
    b.cil(['#ffd2c4', '#cfd6ff', '#bdf0cf', '#ffc9dd'][i], 1.75, 1.75, .1, x, 0, 104.6, 28); mesa2(b, x, 105.3, 1.7, .9);
    b.caja('#8c8f9c', .8, .05, .5, x, 1.14, 105.2).caja('#8c8f9c', .8, .55, .05, x, 1.16, 105.48);
    const p = persona({ ropa: [ROJO, AZUL, '#1fa35b', '#b3344a'][i], pelo: ['#241510', '#8b8b90', '#8a5a2c', '#54301b'][i], piel: ['#f0b78c', '#f6cba8', '#c98a5e', '#f0b78c'][i], largo: i % 2 === 0, escala: .9 });
    pon(p.g, x, .1, 104.1, .3); p.bi.rotation.x = p.bd.rotation.x = -1.1; return p;
  });
  escena.add(b.malla());

  // ventanas de Moodle flotando, de frente a la cámara
  ventana = (w, h, pinta) => {
    const c = document.createElement('canvas'); c.width = 640; c.height = Math.round(640 * h / w); const x = c.getContext('2d'), tx = new THREE.CanvasTexture(c); tx.anisotropy = 4;
    const f = () => { x.fillStyle = '#fff'; x.fillRect(0, 0, 640, c.height); x.textBaseline = 'middle'; pinta(x, 640, c.height); tx.needsUpdate = true; }; f(); repintar.push(f);
    const g = new THREE.Group(), m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tx })); m.position.z = .08;
    g.add(armar().caja(NEGRO, w + .16, h + .16, .12, 0, -h / 2 - .08, 0).malla(), m); g.rotation.y = Math.PI / 4; escena.add(g); return g;
  };
  texto = (x, s, X, Y, px, c, peso = 800) => { x.fillStyle = c; x.font = `${peso} ${px}px Gabarito, sans-serif`; x.textAlign = 'left'; x.fillText(s, X, Y); };
  barra = (x, X, Y, w, h, c) => { x.fillStyle = c; x.fillRect(X, Y, w, h); };
  const vs = [
    [ventana(4.6, 3.3, (x, w) => { barra(x, 0, 0, w, 84, '#f98012'); texto(x, 'Plan Juana Manso', 30, 45, 48, '#fff'); [['#2f45e0', .9], ['#1fa35b', .65], ['#e8432e', .4]].forEach(([c, p], i) => { const y = 118 + i * 112; barra(x, 30, y, 84, 84, c); barra(x, 138, y + 8, 320, 22, '#1b1d2a'); barra(x, 138, y + 50, 440, 20, '#e3e5ee'); barra(x, 138, y + 50, 440 * p, 20, '#f98012'); }); }), CASA - 2.6, 6.6, 90.4],
    [ventana(3.8, 2.7, (x, w) => { barra(x, 0, 0, w, 84, '#1fa3a0'); texto(x, 'Cursos para la comunidad', 24, 45, 42, '#fff'); for (let i = 0; i < 6; i++) barra(x, 30 + (i % 3) * 200, 116 + (i / 3 | 0) * 160, 176, 130, ['#ffc83d', '#cfd6ff', '#ffb1a0', '#bdf0cf', '#ffc9dd', '#9fd6f2'][i]); }), CASA + 2.6, 6.3, 88.6],
    [ventana(2.5, 1.9, (x, w, h) => { barra(x, 0, 0, w, h, '#2f45e0'); x.fillStyle = '#fff'; x.beginPath(); x.arc(320, h / 2, 130, 0, 7); x.fill(); x.fillStyle = '#e8432e'; x.beginPath(); x.moveTo(285, h / 2 - 64); x.lineTo(285, h / 2 + 64); x.lineTo(394, h / 2); x.fill(); }), CASA + 6.2, 4.6, 88.8]
  ];
  // recursos que viajan de la casa a cada pantalla
  const envios = [...Array(12)].map((_, i) => pon(armar().caja(['#f98012', AZUL, '#1fa35b'][i % 3], .42, .52, .1, 0, 0, 0).caja('#fff', .24, .06, .12, 0, .32, 0).caja('#fff', .24, .06, .12, 0, .18, 0).malla(), 0, 0, 0, .785));
  animar.push((t, s) => {
    vs.forEach(([g, x, y, z], i) => { const a = rebote(rampa(12.03 + i * .1, 12.13 + i * .1, t)); g.scale.setScalar(Math.max(.001, a)); g.position.set(x, y - (1 - a) * 3 + Math.sin(s * 1.3 + i * 2) * .1, z); });
    const a = rampa(12.25, 12.4, t);
    envios.forEach((e, i) => { const k = i % 4, f = (s * .22 + (i / 4 | 0) / 3 + k * .08) % 1, d = alumnos[k].g.position; e.position.set(CASA + (d.x - CASA) * f, 2.2 + Math.sin(f * 3.1416) * 4.4 - f * .7, 91 + 14 * f); e.scale.setScalar(Math.max(.001, a * Math.min(1, f * 8, (1 - f) * 8))); });
    alumnos.forEach((p, i) => { p.cabeza.rotation.x = .15 + Math.sin(s * 1.5 + i) * .08; p.bd.rotation.x = -1.1 + Math.sin(s * 7 + i) * .1; if (t > 12.66) p.bi.rotation.z = -2.5 * rampa(12.66, 12.72, t) + Math.sin(s * 6 + i) * .25; else p.bi.rotation.z = 0; });
  });
}
