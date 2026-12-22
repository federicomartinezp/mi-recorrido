/* El mundo: cada parada es una isla. x crece hacia abajo-derecha, z hacia abajo-izquierda.
   Cada bloque agrega sus objetos a "escena" y sus animaciones a "animar" (f(t, s, dt)):
   t = posición del scroll en paradas, s = segundos. */
const escena = new THREE.Scene();
const animar = [];
const etiquetas = []; // {texto, pos, on(t)}
const pon = (o, x = 0, y = 0, z = 0, ry = 0) => { o.position.set(x, y, z); o.rotation.y = ry; escena.add(o); return o; };
const rampa = (a, b, t) => { t = Math.min(1, Math.max(0, (t - a) / (b - a))); return t * t * (3 - 2 * t); };
const rebote = f => f <= 0 ? 0 : f >= 1 ? 1 : 1 + 2.2 * Math.pow(f - 1, 3) + 1.2 * Math.pow(f - 1, 2);
let semilla = 7; const azar = () => (semilla = (semilla * 16807) % 2147483647) / 2147483647;

const PISO = '#f8f6f1', CANTO = '#ddd8cc', PARED = '#ffffff', VIDRIO = '#8fb7d9', GRIS = '#c9c7c2', NEGRO = '#1b1d2a', ROJO = '#e8432e', AMARILLO = '#ffc83d', AZUL = '#2f45e0';
const isla = (b, x1, x2, z1, z2) => b.caja(CANTO, x2 - x1, 1.3, z2 - z1, (x1 + x2) / 2, -1.5, (z1 + z2) / 2).caja(PISO, x2 - x1, .2, z2 - z1, (x1 + x2) / 2, -.2, (z1 + z2) / 2);
function puente(b, x1, z1, x2, z2) {
  const enX = z1 === z2, L = enX ? x2 - x1 : z2 - z1, n = Math.floor(L / 3);
  b.caja('#565a6e', enX ? L : 3.4, .3, enX ? 3.4 : L, (x1 + x2) / 2, -.31, (z1 + z2) / 2);
  for (let i = 0; i < n; i++) { const p = (i + .5) * L / n; b.caja('#fff', enX ? 1.3 : .14, .02, enX ? .14 : 1.3, enX ? x1 + p : x1, 0, enX ? z1 : z1 + p); }
}

/* ---------- La Plata ---------- */
{
  const b = armar(); isla(b, -20, 20, -20, 20);
  // plano de la ciudad: cuadrícula con diagonales y plazas
  const plano = lienzo(1024, 1024, (c, w) => {
    const k = w / 40;
    c.fillStyle = '#e3ded2'; c.fillRect(0, 0, w, w);
    c.fillStyle = PISO; for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) c.fillRect((i * 5 + .65) * k, (j * 5 + .65) * k, 3.7 * k, 3.7 * k);
    c.strokeStyle = '#e3ded2'; c.lineWidth = 1.5 * k; c.beginPath();
    c.moveTo(0, 0); c.lineTo(w, w); c.moveTo(w, 0); c.lineTo(0, w); c.moveTo(w / 2, 0); c.lineTo(w, w / 2); c.lineTo(w / 2, w); c.lineTo(0, w / 2); c.closePath(); c.stroke();
    c.fillStyle = '#9ed3a6'; for (const [x, z] of [[10, 10], [30, 10], [10, 30], [20, 20]]) { c.save(); c.translate(x * k, z * k); c.rotate(.785); c.fillRect(-1.7 * k, -1.7 * k, 3.4 * k, 3.4 * k); c.restore(); }
  });
  const p = pon(new THREE.Mesh(new THREE.PlaneGeometry(40, 40), new THREE.MeshLambertMaterial({ map: plano })), 0, .01, 0); p.rotation.x = -Math.PI / 2; p.receiveShadow = true;

  // casitas
  const libre = (x, z) => !(x > -17 && x < -3 && z > -12 && z < 1) && !(x > -2 && x < 15 && z > -14 && z < 1) && !(x > .5 && z > 1 && z < 19) && !(x < -6 && z > 0 && z - x > 14)
    && Math.abs(Math.abs(x) - Math.abs(z)) > 1.9 && Math.abs(Math.abs(x) + Math.abs(z) - 20) > 1.9;
  for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) for (const [u, v] of [[1.6, 1.6], [3.4, 1.6], [1.6, 3.4], [3.4, 3.4]]) {
    const x = -20 + i * 5 + u, z = -20 + j * 5 + v; if (!libre(x, z) || azar() < .25) continue;
    const h = .7 + azar() * (z > 0 ? .7 : 1.8), c = ['#fff', '#fff', '#fbe3b3', '#f7c9b8'][azar() * 4 | 0];
    b.caja(c, 1.45, h, 1.45, x, 0, z).caja(ROJO, .3, .3, .02, x, h * .35, z + .73);
  }

  // Facultad
  b.caja(PARED, 10, 4.6, 5.5, -10, 0, -6).caja('#eceae4', 10.5, .35, 6, -10, 4.6, -6).caja('#eceae4', 4.2, 5.4, 1, -10, 0, -3.4).caja(ROJO, 4.5, .3, 1.2, -10, 5.4, -3.4);
  for (const x of [-14, -13, -7, -6]) for (const y of [.8, 2.8]) b.caja(VIDRIO, .62, 1.1, .05, x, y, -3.24);
  for (const y of [.8, 2.8]) for (const z of [-7.8, -6.4, -5]) b.caja(VIDRIO, .05, 1.1, .7, -4.99, y, z);
  b.caja(NEGRO, 1.3, 2.2, .06, -10, .3, -2.88).caja('#eceae4', 3.4, .15, 1.6, -10, 0, -2.3).caja('#eceae4', 2.8, .3, 1, -10, 0, -2.5);
  for (const x of [-11.6, -8.4]) b.cil('#fff', .2, .22, 4, x, .2, -2.6, 12);
  b.caja('#eceae4', 4, .5, .9, -10, 4.2, -2.7);
  b.caja(AMARILLO, .8, 2.4, .06, -12.6, 1.8, -3.2).caja(AZUL, .8, 2.4, .06, -7.7, 1.8, -3.2);
  pon(cartel('FACULTAD DE ARTES', 3.7, .46, '#eceae4', NEGRO), -10, 4.45, -2.23);
  b.arbol(-15.6, -2, 1.1).arbol(-4, -2.6, 1.2, '#57b06f').arbol(-14, 1.9, .8, '#57b06f').arbol(-5.6, 2, .8);

  // Teatro Argentino: volúmenes de hormigón en voladizo
  const H1 = '#d3d0c9', H2 = '#bebab1', H3 = '#a9a59b';
  b.caja(H3, 11, 1.8, 7, 6, 0, -7).caja('#454a63', 10.4, 1.4, .1, 6, .2, -3.46).caja(H1, 13, 1.5, 8.6, 6, 1.8, -7).caja(H2, 11.4, 1.3, 7.6, 6, 3.3, -7.2).caja(H1, 9, 1.8, 6, 5, 4.6, -8).caja(H2, 5, 2.6, 4, 4, 6.4, -8.6);
  for (let i = 0; i < 9; i++) b.caja(H2, .3, 1.5, .3, .4 + i * 1.4, 1.8, -2.75);
  for (const x of [1, 11]) b.caja(H1, .7, 1.8, .7, x, 0, -3.2);
  b.caja('#e9e6df', 10, .16, 2, 6, 0, -2);
  pon(cartel('TEATRO ARGENTINO', 7.4, .9, H2, NEGRO), 6, 3.95, -3.38);
  // escenario al aire libre
  b.cil(ROJO, 1.3, 1.3, .22, 7.6, .16, -1.7, 28);
  const luz = new THREE.Mesh(new THREE.ConeGeometry(1.25, 5, 28, 1, true), new THREE.MeshBasicMaterial({ color: '#fff3b8', transparent: true, opacity: .4, depthWrite: false, side: THREE.DoubleSide }));
  pon(luz, 7.6, 2.8, -1.7);
  const baila = persona({ ropa: '#ff7fa5', pantalon: '#ffc2d3', pelo: '#241510', largo: true });
  baila.g.add(armar().cil('#ff9dba', .35, .85, .2, 0, .72, 0, 16).malla()); pon(baila.g, 7.6, .38, -1.7);
  animar.push((t, s) => {
    const a = rampa(.8, 1.05, t); luz.material.opacity = .42 * a * (1 - rampa(1.6, 1.8, t));
    baila.g.rotation.y = s * 2.2; baila.g.position.y = .38 + Math.abs(Math.sin(s * 3)) * .25;
    baila.bi.rotation.z = -2.5 + Math.sin(s * 3) * .3; baila.bd.rotation.z = 2.5 - Math.sin(s * 3) * .3; baila.pd.rotation.x = -.7;
  });

  // Parque Saavedra
  b.caja('#8fd09a', 17, .12, 14, 11, 0, 10).caja('#f1e3bd', 17, .02, 2, 11, .12, 8).caja('#f1e3bd', 2, .02, 6, 10, .12, 5);
  b.geo(new THREE.CylinderGeometry(3, 3, .05, 32), '#6cc4ea', 7.2, .13, 13, 0, 0, 0, 1.2, 1, .8).bola('#fff', .28, 6.2, .32, 12.8, 1.3, .8, .8).bola('#fff', .28, 8, .32, 13.6, 1.3, .8, .8);
  for (const [x, z, s] of [[4, 4.5, 1.2], [6.5, 4.4, 1], [13, 4.4, 1.3], [15.5, 4.8, 1.1], [18, 4.4, 1.2], [3.4, 7, .9], [3.6, 15.8, .8], [12.4, 15.6, .8], [15, 16, .9], [18, 15, .8], [18.4, 11.4, .8]]) b.arbol(x, z, s, azar() < .5 ? '#3f9d5c' : '#57b06f');
  // glorieta con músicos
  b.cil('#fff', 1.9, 2, .35, 14.4, .12, 6, 8);
  const guitarra = persona({ ropa: AMARILLO, pelo: '#1c1310' }), bombo = persona({ ropa: ROJO, pelo: '#6b4428', largo: true });
  guitarra.g.add(armar().geo(new THREE.CylinderGeometry(.3, .3, .14, 16), '#c77a35', -.08, .95, .32, 1.57).geo(new THREE.CylinderGeometry(.24, .24, .14, 16), '#c77a35', .22, 1.06, .32, 1.57).caja('#7b4520', .9, .1, .08, .75, 1.22, .32, 0, 0, .35).malla());
  bombo.g.add(armar().geo(new THREE.CylinderGeometry(.42, .42, .5, 18), '#fff', 0, .85, .5, 1.57).geo(new THREE.CylinderGeometry(.44, .44, .3, 18), '#a65a2e', 0, .85, .5, 1.57).malla());
  pon(guitarra.g, 13.7, .47, 6.2, .3); pon(bombo.g, 15.2, .47, 6.2, .1);
  const notas = [0, 1, 2].map(i => pon(armar().bola(NEGRO, .16, 0, 0, 0, 1.2, .9, .9).caja(NEGRO, .05, .6, .05, .15, 0, 0).caja(NEGRO, .3, .1, .05, .28, .5, 0).malla()));
  animar.push((t, s) => {
    guitarra.bd.rotation.x = -.9 + Math.sin(s * 9) * .18; guitarra.bi.rotation.x = -.9; guitarra.g.rotation.z = Math.sin(s * 3) * .05;
    bombo.bi.rotation.x = -1 + Math.sin(s * 6) * .35; bombo.bd.rotation.x = -1 - Math.sin(s * 6) * .35;
    const a = rampa(1.75, 2, t);
    notas.forEach((n, i) => { const f = (s * .35 + i / 3) % 1; n.position.set(13.6 + i * .8 + Math.sin(f * 6) * .3, 2.8 + f * 2.4, 6); n.scale.setScalar(a * Math.sin(f * 3.14) + .001); });
  });
  puente(b, 20, 8, 44, 8);
  escena.add(b.malla());
}

/* ---------- Congreso ---------- */
{
  const b = armar(); isla(b, 44, 72, -12, 16);
  const cx = 58, cobre = '#5fb3a1';
  b.caja('#a9d8ad', 9, .06, 4.4, 50.5, 0, 12.5).caja('#a9d8ad', 9, .06, 4.4, 65.5, 0, 12.5).caja('#e9e3d6', 28, .02, 3.6, 58, 0, 8);
  b.caja('#e6e1d6', 19, .5, 9, cx, 0, -4).caja(PARED, 18, 3.6, 7, cx, .5, -4.4).caja('#eceae4', 18.5, .4, 7.5, cx, 4.1, -4.4);
  b.caja(PARED, 6.4, 4.6, 1.8, cx, .5, -.6).caja('#e6e1d6', 7.4, .3, 1.6, cx, 0, 1);
  for (let i = 0; i < 6; i++) b.cil('#fff', .22, .25, 3.7, cx - 2.75 + i * 1.1, .5, .65, 12);
  b.caja('#eceae4', 6.8, .55, 1.6, cx, 4.2, .1);
  const fr = new THREE.Shape(); fr.moveTo(-3.4, 0); fr.lineTo(3.4, 0); fr.lineTo(0, 1.4);
  b.geo(new THREE.ExtrudeGeometry(fr, { depth: 1.4, bevelEnabled: false }), '#fff', cx, 4.75, -.6);
  for (const s of [-1, 1]) for (let i = 0; i < 4; i++) for (const y of [1, 2.7]) b.caja(VIDRIO, .7, 1, .05, cx + s * (4.2 + i * 1.3), y, -.88);
  for (let i = 0; i < 4; i++) b.caja(VIDRIO, .05, 1.6, .7, cx + 9.01, 1.4, -6.8 + i * 1.6);
  b.caja(PARED, 5, 1.6, 5, cx, 4.5, -4.6).cil('#fff', 2.05, 2.05, 2, cx, 6, -4.6, 28);
  for (let i = 0; i < 14; i++) b.cil('#eceae4', .13, .13, 2, cx + Math.sin(i * .4488) * 2.2, 6, -4.6 + Math.cos(i * .4488) * 2.2, 8);
  b.cil('#eceae4', 2.45, 2.45, .3, cx, 8, -4.6, 28).domo(cobre, 2.2, cx, 8.3, -4.6, 1.3).cil('#fff', .45, .5, .9, cx, 11, -4.6, 12).cono(cobre, .5, 1.3, cx, 11.9, -4.6, 12);
  for (const s of [-1, 1]) b.domo(cobre, .8, cx + s * 8, 4.5, -2.2, 1.1);
  for (const [x, z] of [[46, 12], [48.5, 13.4], [53, 12.6], [64, 12.8], [68, 12.2], [70, 13.6], [46, 3], [70.5, 3]]) b.arbol(x, z, .95, azar() < .5 ? '#3f9d5c' : '#57b06f');
  b.cil('#8c8f9c', .06, .08, 6, 52.5, 0, 4, 8);
  b.caja(NEGRO, .1, 1.3, .1, 59.6, 0, 5.9).caja(NEGRO, .5, .05, .5, 59.6, 0, 5.9);
  tripode(b, 57.2, 7); b.caja(NEGRO, .5, .42, .75, 57.2, 1.4, 7, 2.2).caja('#555a70', .28, .28, .3, 57.62, 1.46, 6.68, 2.2);
  // tacho de luz
  tripode(b, 61.6, 6.4); b.caja(NEGRO, .8, .6, .3, 61.6, 1.9, 6.4, -.9).caja('#fff3b8', .68, .48, .04, 61.46, 1.96, 6.52, -.9);
  puente(b, 72, 8, 92, 8); escena.add(b.malla());

  const paño = ['#75b8e6', '#ffffff', '#75b8e6'].map((c, i) => { const m = pon(armar().caja(c, 2.2, .45, .04, 1.1, 0, 0).malla(), 52.5, 5.5 - i * .45, 4); return m; });
  const diputado = persona({ ropa: '#38405f', pantalon: '#2b2f45', pelo: '#8b8b90', zapas: NEGRO }), otra = persona({ ropa: '#b3344a', pantalon: '#2b2f45', pelo: '#54301b', largo: true, zapas: NEGRO });
  diputado.g.add(armar().caja('#fff', .22, .4, .02, 0, 1.05, .2).caja(ROJO, .08, .36, .03, 0, 1.03, .21).malla());
  pon(diputado.g, 59.6, 0, 5.1, -.35); pon(otra.g, 61, 0, 4.2, -.4);
  const burbuja = pon(new THREE.Group(), 60.2, 3.1, 5.1, .785);
  burbuja.add(armar().caja('#fff', 1.9, .95, .12, 0, 0, 0).caja('#fff', .3, .3, .12, -.5, -.18, 0, 0, 0, .785).malla());
  const puntos = [-.5, 0, .5].map(x => { const m = armar().bola(AZUL, .14, 0, 0, 0).malla(); m.position.set(x, .48, .1); burbuja.add(m); return m; });
  animar.push((t, s) => {
    paño.forEach((m, i) => m.rotation.y = Math.sin(s * 2) * .18 - .2);
    diputado.bd.rotation.x = -.8 + Math.sin(s * 3) * .4; diputado.cabeza.rotation.y = Math.sin(s * 1.3) * .2;
    burbuja.scale.setScalar(Math.max(.001, rebote(rampa(2.98, 3.08, t)) * (1 - rampa(3.5, 3.6, t))));
    puntos.forEach((p, i) => p.position.y = .48 + Math.max(0, Math.sin(s * 5 - i * .8)) * .16);
  });
}

/* ---------- Tecnópolis ---------- */
const ESTACIONES = ['Pantalla verde', 'Stop motion', 'Diseño 3D', 'Impresión 3D', 'Realidad virtual', 'Realidad aumentada', 'Robótica'];
const estX = k => 99 + k * 6, estT = k => 4.05 + k * .115;
const nene = i => persona({ bata: true, ropa: '#ffffff', pantalon: ['#2f45e0', '#565a6e', '#8a5a3c'][i % 3], pelo: ['#241510', '#8a5a2c', '#5b3420', '#c98d3f'][i % 4], piel: ['#f0b78c', '#c98a5e', '#f6cba8'][i % 3], largo: i % 2 === 1, zapas: ROJO, escala: .74 });
{
  const b = armar(); isla(b, 92, 141, -14, 20);
  b.caja('#ffe08a', 49, .03, 4.6, 116.5, 0, 8.6);
  const colores = ['#bdf0cf', '#ffd2c4', '#cfd6ff', '#fff0b8', '#ffc9dd', '#c6ecff', '#e2d5ff'];
  for (let k = 0; k < 7; k++) b.caja(colores[k], 5, .08, 5, estX(k), 0, 3);

  // fondo: cartel, cúpula, dinosaurio, micro escolar
  b.caja(NEGRO, .3, 2.4, .3, 101, 0, -7).caja(NEGRO, .3, 2.4, .3, 113, 0, -7).caja(ROJO, 15, 2.8, .5, 107, 2.4, -7);
  pon(cartel('TECNÓPOLIS', 14.4, 2.3, ROJO, '#ffffff'), 107, 3.8, -6.73);
  b.cil('#fff', 5, 5, 1.2, 123, 0, -7, 24).domo('#fff', 4.8, 123, 1.2, -7, .95);
  const dino = armar(), vd = '#4fb477', vo = '#3c9762';
  dino.bola(vd, 1.5, 0, 2.6, 0, 1.5, 1, .9).cil(vo, .4, .36, 1.8, -1, 0, .7, 10).cil(vo, .4, .36, 1.8, 1, 0, .7, 10).cil(vo, .4, .36, 1.8, -1, 0, -.7, 10).cil(vo, .4, .36, 1.8, 1, 0, -.7, 10)
    .geo(new THREE.CylinderGeometry(.36, .75, 4, 10), vd, 2.6, 4.6, 0, 0, 0, -.45).bola(vd, .6, 3.7, 6.6, 0, 1.35, .85, .9).bola(NEGRO, .1, 4, 6.8, .5).geo(new THREE.ConeGeometry(.75, 4, 10), vd, -3.2, 2.3, 0, 0, 0, 1.75);
  const dn = pon(dino.malla(), 134, 0, -5.5, -.5);
  b.caja('#ff8b2c', 5.4, 1.5, 2, 96.5, .5, 13.6).caja('#fff', 5.4, .7, 2, 96.5, 2, 13.6).caja('#454a63', 5.42, .5, 1.7, 96.5, 2.05, 13.6).caja('#454a63', 4.8, .5, 2.02, 96.5, 2.05, 13.6);
  for (const x of [94.9, 98.1]) for (const z of [12.7, 14.5]) b.geo(new THREE.CylinderGeometry(.48, .48, .3, 16), NEGRO, x, .48, z, 1.57);
  pon(cartel('ESCOLARES', 3.4, .7, '#ff8b2c', '#ffffff'), 96.5, 1.25, 14.62);
  for (const [x, z] of [[94, -3], [98, -10], [117, -11], [130, -10], [139, 0], [104, 16], [112, 17], [120, 16.4], [128, 17], [136, 16]]) b.arbol(x, z, z > 0 ? .8 : 1.2, azar() < .5 ? '#3f9d5c' : '#57b06f');
  puente(b, 141, 8, 147, 8);

  const A = k => t => rampa(estT(k) - .03, estT(k) + .025, t);
  // 1. pantalla verde: el fondo se convierte en espacio y el nene vuela
  let x = estX(0);
  b.caja('#1fc25b', 4.4, 3.4, .15, x, .08, 1).caja('#1fc25b', 4.4, .06, 2.6, x, .08, 2.3);
  tripode(b, x + 1.9, 5); b.caja(NEGRO, .42, .36, .6, x + 1.9, 1.4, 5);
  const espacio = lienzo(512, 396, (c, w, h) => {
    c.fillStyle = '#141a4d'; c.fillRect(0, 0, w, h); c.fillStyle = '#fff'; for (let i = 0; i < 60; i++) c.fillRect(azar() * w, azar() * h, 3, 3);
    c.fillStyle = '#ff8b5c'; c.beginPath(); c.arc(400, 110, 52, 0, 7); c.fill(); c.strokeStyle = '#ffd9a0'; c.lineWidth = 9; c.beginPath(); c.ellipse(400, 110, 88, 20, -.35, 0, 7); c.stroke();
    c.fillStyle = '#6fd0f5'; c.beginPath(); c.arc(90, 400, 120, 0, 7); c.fill();
  });
  const fondo = pon(new THREE.Mesh(new THREE.PlaneGeometry(4.4, 3.4), new THREE.MeshBasicMaterial({ map: espacio, transparent: true })), x, 1.78, 1.09);
  const vuela = nene(1); vuela.g.add(armar().caja(ROJO, .7, 1, .06, 0, .45, -.32, 0, .25).malla()); pon(vuela.g, x, .14, 2.4, .4);
  animar.push((t, s) => { const a = A(0)(t); fondo.material.opacity = a; vuela.g.position.y = .14 + a * (1 + Math.sin(s * 2.4) * .18); vuela.g.rotation.z = a * -.25; vuela.bd.rotation.x = -3 * a; vuela.pi.rotation.x = .4 * a; });

  // 2. stop motion: el muñeco se mueve de a saltos, cuadro por cuadro
  x = estX(1);
  const mesa = (bb, x, z, w = 3) => { bb.caja('#fff', w, .14, 1.7, x, 1, z); for (const i of [-1, 1]) for (const j of [-1, 1]) bb.caja('#c9a27a', .13, 1, .13, x + i * (w / 2 - .15), 0, z + j * .7); };
  function setStop(bb, x, z, on) {
    mesa(bb, x, z, 3.2); bb.caja('#8ad0f0', 3.2, 1.7, .1, x, 1.14, z - .8).bola('#fff', .3, x - .8, 2.4, z - .72, 1.5, .8, .3).caja('#8fd09a', 3.2, .05, 1.6, x, 1.14, z);
    tripode(bb, x + .4, z + 1.6); bb.caja(NEGRO, .42, .36, .6, x + .4, 1.4, z + 1.55);
    const m = pon(armar().bola('#ff6a3d', .3, 0, .3, 0, 1, 1.05, .9).bola('#ff6a3d', .2, 0, .72, 0).bola('#fff', .07, -.07, .76, .16).bola('#fff', .07, .09, .76, .16).malla(), x, 1.19, z);
    animar.push((t, s) => { const c = on(t) > .5 ? Math.floor(s * 6) : 0, f = c % 12; m.position.x = x - 1.2 + f * .21; m.position.y = 1.19 + (f % 3 === 1 ? .3 : 0); m.scale.set(1, f % 3 === 2 ? .7 : 1, 1); m.rotation.y = (c % 2) * .3; });
  }
  setStop(b, x, 2.4, A(1));

  // 3. diseño 3D: el modelo sale del monitor
  x = estX(2);
  mesa(b, x, 2.4, 3.4); b.caja(NEGRO, 2.6, 1.7, .14, x, 1.5, 1.9).caja('#23307f', 2.4, 1.5, .02, x, 1.6, 1.98).caja(NEGRO, .3, .4, .2, x, 1.1, 1.9).caja('#d9dce6', 1.3, .06, .4, x, 1.14, 2.9);
  const solido = new THREE.TorusKnotGeometry(.5, .17, 50, 7), modelo = pon(new THREE.Group(), x, 2.4, 2.4);
  const alambre = new THREE.LineSegments(new THREE.WireframeGeometry(solido), new THREE.LineBasicMaterial({ color: '#ffc83d' }));
  const lleno = new THREE.Mesh(solido, new THREE.MeshLambertMaterial({ color: '#ff6a3d' })); lleno.castShadow = true; modelo.add(alambre, lleno);
  animar.push((t, s) => { const a = A(2)(t); modelo.rotation.set(s * .5, s * .8, 0); modelo.position.y = 2.4 + a * 1.5; modelo.scale.setScalar(.75 + a * .6); lleno.scale.setScalar(Math.max(.001, rampa(.5, 1, a))); });

  // 4. impresión 3D: crece capa por capa
  function impresora(bb, x, y, z, e, on) {
    bb.caja(NEGRO, 2 * e, .25 * e, 1.8 * e, x, y, z).caja('#ffb48a', 1.5 * e, .05 * e, 1.3 * e, x, y + .25 * e, z);
    for (const i of [-1, 1]) bb.caja(ROJO, .14 * e, 2.3 * e, .14 * e, x + i * .93 * e, y + .25 * e, z - .3 * e);
    bb.caja(ROJO, 2 * e, .16 * e, .16 * e, x, y + 2.5 * e, z - .3 * e);
    const capas = []; for (let i = 0; i < 14; i++) { const r = (.34 + Math.sin(i * .42) * .16) * e, c = pon(armar().cil(i % 2 ? '#38b6e8' : '#5cc6ef', r, r, .1 * e, 0, 0, 0, 18).malla(), x, y + (.3 + i * .1) * e, z); capas.push(c); }
    const pico = pon(armar().caja('#565a6e', .4 * e, .32 * e, .4 * e, 0, .14 * e, 0).cono('#ffc83d', .1 * e, -.16 * e, 0, .14 * e, 0, 8).caja('#8c8f9c', .07 * e, .07 * e, .07 * e, 0, .46 * e, 0).malla(), x, y, z);
    animar.push((t, s) => { const n = on(t, s) * 14; capas.forEach((c, i) => c.visible = i < n); pico.position.set(x + Math.sin(s * 7) * .3 * e, y + (.32 + Math.min(14, Math.ceil(n)) * .1) * e, z + Math.cos(s * 5) * .15 * e); });
  }
  x = estX(3); mesa(b, x, 2.4, 3); impresora(b, x, 1.14, 2.4, 1, t => rampa(estT(3) - .05, estT(3) + .06, t));

  // 5. realidad virtual
  const lentes = p => p.cabeza.add(armar().caja(NEGRO, .58, .26, .26, 0, .15, .28).caja('#6fd0f5', .46, .14, .02, 0, .21, .42).caja(NEGRO, .56, .08, .5, 0, .23, 0).malla());
  x = estX(4);
  const vr = nene(0); lentes(vr); pon(vr.g, x, .08, 3, .5);
  b.geo(new THREE.TorusGeometry(1.3, .05, 6, 36), AZUL, x, .1, 3, 1.57);
  const formas = [[new THREE.BoxGeometry(.55, .55, .55), AZUL], [new THREE.ConeGeometry(.36, .65, 4), '#ff6a3d'], [new THREE.IcosahedronGeometry(.36, 0), AMARILLO], [new THREE.TorusGeometry(.28, .11, 8, 18), '#1fc25b'], [new THREE.OctahedronGeometry(.36), ROJO]].map(([g, c]) => pon(armar().geo(g, c).malla()));
  const vx = x;
  animar.push((t, s) => { const a = A(4)(t); vr.bi.rotation.x = vr.bd.rotation.x = -1.4 * a + Math.sin(s * 3) * .25 * a; vr.cabeza.rotation.y = Math.sin(s) * .5 * a; formas.forEach((f, i) => { const w = s * .8 + i * 1.2566; f.position.set(vx + Math.cos(w) * 1.9 * a, 1.4 + a * .5 + Math.sin(s * 2 + i) * .3, 3 + Math.sin(w) * 1.9 * a); f.rotation.set(s, s * 1.3, 0); f.scale.setScalar(Math.max(.001, rebote(a))); }); });

  // 6. realidad aumentada: un volcán aparece sobre la mesa
  x = estX(5); mesa(b, x, 2.1, 2.6); b.caja(NEGRO, 1.1, .02, 1.1, x, 1.14, 2.1).caja('#fff', .8, .03, .8, x, 1.14, 2.1).caja(NEGRO, .4, .04, .4, x, 1.14, 2.1);
  const ra = nene(3); ra.g.add(armar().caja(NEGRO, .75, .52, .06, 0, .95, .72, 0, -.35).caja('#6fd0f5', .65, .42, .02, 0, .99, .68, 0, -.35).malla()); ra.bi.rotation.x = ra.bd.rotation.x = -1.2; pon(ra.g, x + .2, .08, 4.2, Math.PI);
  const volcan = pon(armar().cil('#a9643f', .22, .85, 1, 0, 0, 0, 9).cil('#ff5a2c', .23, .3, .14, 0, .92, 0, 9).cono('#4fb477', .2, .5, -.7, 0, .3, 6).cono('#4fb477', .16, .4, .7, 0, .35, 6).malla(), x, 1.2, 2.1);
  const lava = [0, 1, 2, 3, 4].map(() => pon(armar().bola('#ff8b2c', .13, 0, 0, 0).malla())), rx = x;
  animar.push((t, s) => { const a = A(5)(t); volcan.scale.setScalar(Math.max(.001, rebote(a) * 1.25)); volcan.rotation.y = s * .4; lava.forEach((l, i) => { const f = (s * .7 + i * .2) % 1; l.position.set(rx + Math.sin(i * 2.5) * f * .9, 2.4 + Math.sin(f * 3.1) * 1.1, 2.1 + Math.cos(i * 2.5) * f * .9); l.scale.setScalar(Math.max(.001, a * (1 - f))); }); });

  // 7. robótica
  x = estX(6);
  function robot(e = 1) {
    const g = new THREE.Group(), c = armar().caja(AMARILLO, .9, .55, 1.1, 0, .25, 0).caja('#fff', .7, .5, .5, 0, 1, .05).caja(NEGRO, .56, .28, .02, 0, 1.12, .31).caja('#6fd0f5', .1, .14, .02, -.13, 1.19, .33).caja('#6fd0f5', .1, .14, .02, .13, 1.19, .33).cil('#565a6e', .12, .12, .22, 0, .8, 0, 10).cil(NEGRO, .03, .03, .35, 0, 1.5, 0, 6).bola(ROJO, .09, 0, 1.9, 0);
    for (const i of [-1, 1]) for (const j of [-.35, .35]) c.geo(new THREE.CylinderGeometry(.27, .27, .18, 14), NEGRO, i * .53, .27, j, 0, 0, 1.57);
    g.add(c.malla()); g.scale.setScalar(e); return g;
  }
  b.geo(new THREE.TorusGeometry(1.5, .1, 6, 40), NEGRO, x, .08, 3, 1.57, 0, 0, 1, 1, .3);
  const r1 = pon(robot(1.1)), r2 = pon(robot(.75)), rbx = x;
  animar.push((t, s) => { const w = s * 1.1 * A(6)(t) + .6; r1.position.set(rbx + Math.cos(w) * 1.5, .08, 3 + Math.sin(w) * 1.5); r1.rotation.y = -w; r2.position.set(rbx - Math.cos(w) * 1.5, .08, 3 - Math.sin(w) * 1.5); r2.rotation.y = -w + 3.14; });

  ESTACIONES.forEach((n, k) => etiquetas.push({ texto: n, pos: new V3(estX(k), 4.5, 3), on: t => t > estT(k) - .03 && t < estT(k) + .09 }));
  escena.add(b.malla());
  animar.push((t, s) => { dn.rotation.z = Math.sin(s * .9) * .025; });

  /* ---------- EducLab ---------- */
  const d = armar(); isla(d, 147, 179, -10, 17);
  d.caja('#dfe3f7', 32, .03, 4, 163, 0, 3).caja('#dfe3f7', 4, .03, 14, 174, 0, 10);
  d.caja(PARED, 15, 4.2, 5, 158, 0, -6).caja('#eceae4', 15.4, .3, 5.4, 158, 4.2, -6).caja(AZUL, 2, 2.6, .1, 158, 0, -3.48);
  for (const i of [-3, -2, -1, 1, 2, 3]) d.caja(VIDRIO, 1.4, 2, .06, 158 + i * 2, 1, -3.48);
  pon(cartel('EDUCAR', 5, 1, AZUL, '#ffffff'), 158, 3.6, -3.42);
  for (const [x, z] of [[149, -2], [168, -7], [171, -4], [176.6, -6], [149, 14], [156, 15], [164, 15], [168.5, 14.6]]) d.arbol(x, z, z > 0 ? .8 : 1.15, azar() < .5 ? '#3f9d5c' : '#57b06f');
  setStop(d, 168.2, 7.6, t => rampa(5.28, 5.33, t));
  // el nene que anima: subido a un banquito, mueve el muñeco cuadro por cuadro
  d.caja(AMARILLO, .8, .34, .8, 166, 0, 7.9);
  const anima = nene(3); pon(anima.g, 166, .34, 7.9, 1.5);
  animar.push((t, s) => { const c = t > 5.3 ? Math.floor(s * 6) % 3 : 0; anima.bd.rotation.x = -1.5 - (c === 1 ? .35 : 0); anima.bi.rotation.x = -1.15 + (c === 2 ? .3 : 0); anima.cabeza.rotation.y = Math.sin(s * .9) > .6 ? -.9 : 0; anima.cabeza.rotation.x = .12; });
  // chicos probando cosas
  const v2 = nene(2); lentes(v2); pon(v2.g, 155, 0, 7.6, .6);
  const mira = [nene(1), nene(3), nene(4)]; mira.forEach((n, i) => pon(n.g, 160.6 + i * 1.05, 0, 6.2, Math.PI + (i - 1) * .2));
  const r3 = pon(robot(.9), 153, 0, 10);
  animar.push((t, s) => {
    v2.bi.rotation.x = -1.3 + Math.sin(s * 3) * .3; v2.bd.rotation.x = -1.3 - Math.sin(s * 2.4) * .3; v2.cabeza.rotation.y = Math.sin(s * 1.2) * .5;
    r3.position.x = 156 + Math.sin(s * .7) * 3; r3.rotation.y = Math.cos(s * .7) > 0 ? 1.57 : -1.57;
    const chau = rampa(5.62, 5.68, t); mira.forEach((n, i) => { n.bd.rotation.z = chau * (2.6 + Math.sin(s * 9 + i) * .3); n.g.position.y = Math.abs(Math.sin(s * 4 + i)) * .12; n.g.rotation.y = Math.PI * (1 - chau * .7); });
  });
  puente(d, 174, 17, 174, 96); escena.add(d.malla());

  // Camioneta y tráiler, los dos miran a +x
  var camioneta = new THREE.Group(), trailer = new THREE.Group();
  const cm = armar().caja(ROJO, 3.6, .75, 1.7, 0, .45, 0).caja(ROJO, 1.7, .85, 1.6, .1, 1.2, 0).caja('#454a63', 1.72, .55, 1.4, .1, 1.32, 0).caja('#454a63', 1.4, .55, 1.62, .1, 1.32, 0).caja('#a83020', 1.1, .1, 1.4, -1.2, 1.16, 0).caja('#fff3b8', .04, .25, .3, 1.81, .75, .55).caja('#fff3b8', .04, .25, .3, 1.81, .75, -.55);
  for (const i of [-1.1, 1.15]) for (const j of [-.8, .8]) cm.geo(new THREE.CylinderGeometry(.42, .42, .28, 16), NEGRO, i, .42, j, 1.57);
  camioneta.add(cm.malla()); escena.add(camioneta);
  const T = armar().caja('#565a6e', 1.6, .12, .16, 3.8, .55, 0).caja('#ffffff', 6.4, 1, 2.4, 0, .6, 0).caja('#ffffff', 6.4, .5, 2.4, 0, 3, 0).caja('#ffffff', 6.4, 1.4, .15, 0, 1.6, -1.12).caja('#ffffff', .8, 1.4, 2.4, -2.8, 1.6, 0).caja('#ffffff', .8, 1.4, 2.4, 2.8, 1.6, 0)
    .caja('#fff1c4', 4.8, 1.4, .04, 0, 1.6, -1.02).caja(AMARILLO, 6.44, .28, 2.44, 0, .6, 0).caja(AMARILLO, 6.6, .16, 2.6, 0, 3.5, 0).caja('#d9dce6', 5, .1, .6, 0, 1.55, 1.4).caja('#8c8f9c', .9, .35, .8, -1.6, 3.66, 0);
  for (const i of [-.6, .5]) for (const j of [-1.1, 1.1]) T.geo(new THREE.CylinderGeometry(.46, .46, .26, 16), NEGRO, i, .46, j, 1.57);
  // en el mostrador: impresoras, lentes y robot
  for (const i of [-1.7, -.5]) T.caja(NEGRO, .8, .1, .7, i, 1.62, .1).caja(ROJO, .07, .9, .07, i - .36, 1.7, 0).caja(ROJO, .07, .9, .07, i + .36, 1.7, 0).caja(ROJO, .8, .07, .07, i, 2.55, 0).cil('#38b6e8', .16, .22, .45, i, 1.72, .1, 14);
  T.caja(NEGRO, .5, .25, .3, .55, 1.66, 1.4).caja('#6fd0f5', .4, .14, .02, .55, 1.7, 1.56);
  trailer.add(T.malla()); const rt = robot(.55); rt.position.set(1.6, 1.62, .3); trailer.add(rt);
  const nombre = cartel('EducLab', 3.2, .82, '#ffffff', AZUL); nombre.position.set(0, 1.18, 1.215); trailer.add(nombre);
  const atras = cartel('EducLab', 2, .6, '#ffffff', AZUL); atras.position.set(3.21, 2.3, 0); atras.rotation.y = 1.57; trailer.add(atras);
  const tapa = new THREE.Group(); tapa.add(armar().caja(AZUL, 4.8, 1.42, .1, 0, -1.42, 0).malla()); tapa.position.set(0, 3.02, 1.2);
  const letra = cartel('EducLab', 3.6, 1, AZUL, '#ffffff'); letra.position.set(0, -.71, .06); tapa.add(letra); trailer.add(tapa); escena.add(trailer);
  animar.push(t => { tapa.rotation.x = -1.75 * rampa(4.93, 5.05, t) * (1 - rampa(5.58, 5.66, t)); });
}

/* ---------- Argentina ---------- */
const BX = 174, BZ = 98; // Ciudad de Buenos Aires en el mundo; el norte apunta hacia arriba de la pantalla
const local = (lon, lat) => [(lon + 58.4) * 2.4, (lat + 34.6) * 3];
const mapa = (lon, lat, y = 0) => { const [e, n] = local(lon, lat); return new V3(BX + (e - n) * .7071, y, BZ + (-e - n) * .7071); };
const PARADAS = [
  { n: 'Chubut', c: [-65.6, -43.2], t: [6.3, 6.42] }, { n: 'San Martín de los Andes', c: [-70.9, -40.2], t: [6.72, 6.84] },
  { n: 'Mendoza', c: [-68.5, -33.4], t: [7.14, 7.22] }, { n: 'San Juan', c: [-67.7, -30.9], t: [7.4, 7.5] }, { n: 'Córdoba', c: [-63.9, -31.7], t: [7.7, 7.82] },
  { n: 'Jujuy', c: [-65.1, -24.4], t: [8.12, 8.2] }, { n: 'Misiones', c: [-55.2, -27.1], t: [8.42, 8.5] }, { n: 'Corrientes', c: [-58.2, -28.7], t: [8.6, 8.68] }, { n: 'Pinamar', c: [-57.6, -36.9], t: [8.92, 11] }
];
{
  const borde = [[-67.2, -22.8], [-66.2, -21.8], [-65, -22.1], [-64.3, -22.8], [-62.8, -22], [-61, -23.4], [-59, -24.4], [-57.7, -25.3], [-58.6, -27.2], [-57, -27.4], [-55.9, -27.4], [-54.9, -26.6], [-54.6, -25.6], [-53.8, -25.7], [-53.7, -26.7], [-54.4, -27.5], [-55.8, -28.4], [-56.8, -29.3], [-57.6, -30.2], [-57.9, -31.3], [-58.1, -32.3], [-58.3, -33.5], [-58.4, -34.3], [-57.6, -34.9], [-57.1, -35.5], [-57.3, -36.2], [-56.7, -36.5], [-56.8, -37.2], [-57.5, -38.1], [-59, -38.7], [-61, -39], [-62.2, -38.8], [-62.3, -39.7], [-62.1, -40.6], [-63, -41.1], [-64.8, -40.8], [-65.1, -41.6], [-64.3, -42.2], [-63.6, -42.1], [-63.6, -42.7], [-64.7, -42.8], [-65, -43.4], [-65.4, -44.6], [-66.7, -45.2], [-67.5, -46], [-66.6, -47], [-65.8, -47.8], [-67.3, -49], [-67.8, -50], [-69, -50.8], [-68.4, -52.3], [-70, -52], [-71.9, -52], [-72.4, -51.5], [-72.3, -50.6], [-73.3, -50], [-73.5, -49.2], [-72.4, -48.5], [-72.2, -47.5], [-71.8, -46.7], [-71.7, -45.5], [-71.3, -44.7], [-71.8, -43.5], [-71.9, -42], [-71.8, -40.5], [-71.5, -39.2], [-71, -38], [-71.1, -36.7], [-70.4, -36.1], [-70.1, -34.4], [-69.9, -33.2], [-70.5, -31.8], [-70, -30.2], [-69.7, -28.6], [-68.8, -27.2], [-68.4, -26.2], [-68.5, -24.8], [-67.3, -24]];
  const fuego = [[-68.6, -52.7], [-68.6, -54.85], [-66.5, -55], [-65.2, -54.7], [-66.6, -54.2], [-68, -53.3]];
  const malvO = [[-60.9, -51.4], [-59.9, -51.3], [-59.4, -51.6], [-60, -52], [-60.8, -52.1]], malvE = [[-59, -51.4], [-58, -51.3], [-57.7, -51.7], [-58.6, -52], [-59.2, -52.3], [-59.4, -51.9]];
  const b = armar();
  for (const pts of [borde, fuego, malvO, malvE]) {
    const f = new THREE.Shape(pts.map(p => new THREE.Vector2(...local(...p))));
    for (const [c, h, y] of [['#a9cf98', 1.3, -1.5], ['#dff0c8', .2, -.2]]) { const g = new THREE.ExtrudeGeometry(f, { depth: h, bevelEnabled: false }); g.rotateX(-Math.PI / 2); g.rotateY(Math.PI / 4); b.geo(g, c, BX, y, BZ); }
  }
  // cordillera
  const monte = (bb, x, z, r, h, c = '#a9a2b5') => bb.cono(c, r, h, x, 0, z, 6, azar() * 2).cono('#fff', r * .37, h * .37, x, h * .635, z, 6, 0);
  borde.slice(54).forEach(([lon, lat], i) => { for (const k of [0, 1]) { const p = mapa(lon + .75 + azar() * .3, lat - k * .55 + .1), g = 1.1 + azar() * .5; if (Math.abs(lat + 40.3) > .9) monte(b, p.x, p.z, g, g * 2, k ? '#b8b1c4' : '#a099ae'); } });
  for (let i = 0; i < 26; i++) { const p = mapa(-62.5 + azar() * 3.6, -38 + azar() * 4); b.arbol(p.x, p.z, .45, '#7cc186'); }
  escena.add(b.malla());

  // un adorno típico por lugar; se dibuja en ejes de pantalla: +x derecha, +z hacia abajo
  const adorno = (i, lon, lat, dibuja) => { const a = armar(); dibuja(a); const m = pon(a.malla(), 0, 0, 0, Math.PI / 4); m.position.copy(mapa(lon, lat)); const P = PARADAS[i]; animar.push(t => m.scale.setScalar(.25 + .75 * rebote(rampa(P.t[0] - .1, P.t[0] + .02, t)))); return m; };
  const ballena = adorno(0, -62.6, -44, a => a.geo(new THREE.CylinderGeometry(.3, .8, 2.6, 12), '#31507c', 0, .3, 0).geo(new THREE.SphereGeometry(1, 12, 8), '#31507c', -.95, 1.8, 0, 0, 0, -.55, 1.15, .28, .6).geo(new THREE.SphereGeometry(1, 12, 8), '#31507c', .95, 1.8, 0, 0, 0, .55, 1.15, .28, .6).geo(new THREE.TorusGeometry(1.5, .08, 6, 30), '#fff', 0, -1.2, 0, 1.57));
  animar.push((t, s) => { ballena.position.y = -.2 + Math.sin(s * 1.4) * .3; ballena.rotation.z = Math.sin(s * 1.4) * .08; });
  adorno(1, -70.4, -39, a => { a.geo(new THREE.CylinderGeometry(1.6, 1.6, .06, 28), '#4fb0e0', 1.2, .04, 1.4, 0, 0, 0, 1.4, 1, .7); monte(a, -1.4, -1.2, 1.8, 3.8); for (const [x, z, s] of [[.4, -.6, 1], [1.5, -.9, 1.2], [2.6, -.4, 1], [-2.4, .8, .9], [3.6, .6, .8]]) a.pino(x, z, s); });
  adorno(2, -68.2, -35.1, a => { monte(a, -3.2, 0, 1.9, 4.4); for (let i = 0; i < 4; i++) { a.caja('#8a5a3c', 3.4, .1, .1, 1, .55, -1.2 + i * .85); for (let j = 0; j < 5; j++) a.bola('#4ea35f', .32, -.4 + j * .7, .6, -1.2 + i * .85).bola('#7a2d6b', .17, -.4 + j * .7, .35, -.95 + i * .85); } });
  adorno(3, -68.4, -29.4, a => a.cil('#d9754a', .35, .6, 1.5, 0, 0, 0, 8).cil('#e88f5f', 1.25, .7, .5, 0, 1.5, 0, 9).cil('#c9623c', 1, 1.25, .3, 0, 2, 0, 9).cil('#e88f5f', .4, .8, .7, 2, 0, .5, 7).cil('#d9754a', .5, .9, .5, -1.8, 0, .7, 7));
  adorno(4, -63.6, -30.3, a => { a.bola('#7cc186', 1.5, -1.7, 0, -.4, 1.2, .8, 1).bola('#5fae74', 1.2, .4, 0, -.9, 1.2, .8, 1); for (const x of [1.5, 3.3]) a.caja('#fff', .7, 2.5, .7, x, 0, .3).cono(ROJO, .6, .8, x, 2.5, .3, 4, .785); a.caja('#fff', 1.4, .5, .5, 2.4, 1.5, .3); });
  adorno(5, -65.6, -22.9, a => { const c = ['#c4473a', '#e8803e', '#f3c14b', '#e9a5a0', '#8fb98a', '#9c6fae', '#d9574a']; for (const [x, z, r] of [[-1.2, 0, 2], [1.4, -.5, 2.4]]) for (let i = 0; i < 7; i++) a.cil(c[(i + (x > 0 ? 2 : 0)) % 7], r * (1 - (i + 1) / 7.6), r * (1 - i / 7.6), r * .22, x, i * r * .22, z, 7); for (const [x, z] of [[3.9, .8], [-3.4, 1]]) a.cil('#3f8f58', .17, .17, 1.5, x, 0, z, 8).caja('#3f8f58', .8, .18, .18, x, .7, z).caja('#3f8f58', .18, .5, .18, x + .35, .75, z).caja('#3f8f58', .18, .5, .18, x - .35, .75, z); });
  adorno(6, -54.4, -26.1, a => { a.caja('#4ea35f', 4.4, 2, 1.6, 0, 0, -.8).caja('#6fd0f5', 3.2, 1.96, .14, 0, .06, .06); for (let i = 0; i < 6; i++) a.caja('#fff', .22, 1.98, .06, -1.35 + i * .54, .06, .14).bola('#fff', .36, -1.4 + i * .56, .15, .5); a.geo(new THREE.CylinderGeometry(1.7, 1.7, .06, 24), '#6fd0f5', 0, .05, 1, 0, 0, 0, 1.2, 1, .7).arbol(-1.8, 0, .1).bola('#3f9d5c', .7, -1.7, 2.3, -.9).bola('#57b06f', .6, 1.7, 2.3, -.8).bola('#3f9d5c', .5, .6, 2.2, -1.2); });
  adorno(7, -57.6, -29.8, a => { a.geo(new THREE.CylinderGeometry(1.8, 1.8, .06, 26), '#6cc4ea', 0, .04, 0, 0, 0, 0, 1.3, 1, .75).caja('#4c8a4f', 1.7, .32, .6, 0, .08, .1).caja('#4c8a4f', .8, .2, .4, 1.2, .08, .1).caja('#4c8a4f', 1.2, .18, .25, -1.4, .08, .1); for (let i = 0; i < 5; i++) a.cono('#3a6e3f', .1, .2, -.7 + i * .35, .4, .1, 4); a.bola('#fff', .1, .75, .45, .28).bola('#fff', .1, .75, .45, -.08); for (const [x, z] of [[-1.9, -.7], [1.8, -.8], [-1.6, 1]]) a.cil('#7cc186', .05, .07, 1, x, 0, z, 5).cil('#8a5a3c', .1, .1, .35, x, .9, z, 6); });
  adorno(8, -57.35, -37.55, a => { a.geo(new THREE.CylinderGeometry(1.9, 1.9, .06, 26), '#f7dc9a', 0, .03, 0, 0, 0, 0, 1.2, 1, .8).cil('#fff', .06, .06, 1.9, .3, 0, -.2, 8); for (let i = 0; i < 8; i++) a.geo(new THREE.ConeGeometry(1.1, .6, 1, 1, true, 0, .7854), i % 2 ? '#fff' : ROJO, .3, 1.95, -.2, 0, i * .7854, 0); a.cono(ROJO, 1.1, .55, .3, 1.65, -.2, 12).caja(AZUL, .7, .1, 1.3, -1.1, .1, .1).pino(-2.6, -1.2, 1).pino(-3.4, -.5, .8); });
  PARADAS.forEach(p => etiquetas.push({ texto: p.n, pos: mapa(p.c[0], p.c[1], 3.4), mapa: true, on: t => t > p.t[0] - .06 && (t < p.t[1] + .06 || t > 8.9) && t < 9.24, corre: p.n === 'San Juan' ? -46 : 0 }));
}

/* ---------- Ruta del tráiler ---------- */
const m2 = (a, b) => mapa(a, b);
const ruta = new THREE.CatmullRomCurve3([
  new V3(146, 0, 3), new V3(156, 0, 3), new V3(166.5, 0, 3), new V3(171, 0, 3.2), new V3(173.8, 0, 6), new V3(174, 0, 20), new V3(174, 0, 60), new V3(174, 0, 88), m2(-58.7, -34.8), m2(-61.4, -37.6), m2(-64.6, -40.2),
  m2(...PARADAS[0].c), m2(-68.6, -42), m2(...PARADAS[1].c), m2(-69.2, -37), m2(...PARADAS[2].c), m2(...PARADAS[3].c), m2(...PARADAS[4].c), m2(-64.3, -28), m2(...PARADAS[5].c), m2(-61, -26.2), m2(-57.9, -27.7), m2(...PARADAS[6].c), m2(...PARADAS[7].c), m2(-59.4, -32.6), m2(-58.9, -35.6), m2(...PARADAS[8].c)
], false, 'centripetal');
ruta.arcLengthDivisions = 1500;
const LARGO = ruta.getLength();
const cercaDe = p => { let m = 1e9, u = 0; for (let i = 0; i <= 3000; i++) { const d = ruta.getPointAt(i / 3000).distanceToSquared(p); if (d < m) { m = d; u = i / 3000; } } return u; };
const uSale = cercaDe(new V3(166.5, 0, 3)), uMapa = cercaDe(m2(-58.7, -34.8));
const clavesRuta = [[0, uSale], [5.68, uSale], [6, uMapa]];
PARADAS.forEach(p => { const u = cercaDe(m2(...p.c)); clavesRuta.push([p.t[0], u], [p.t[1], u]); });

// cinta roja que se dibuja detrás del tráiler
const cinta = (() => {
  const n = 700, P = [], I = [], a = new V3(), d = new V3();
  for (let i = 0; i <= n; i++) { const u = uMapa + (1 - uMapa) * i / n; ruta.getPointAt(u, a); ruta.getTangentAt(u, d); P.push(a.x - d.z * .22, .05, a.z + d.x * .22, a.x + d.z * .22, .05, a.z - d.x * .22); if (i < n) { const k = i * 2; I.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I);
  const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: ROJO, side: THREE.DoubleSide })); m.frustumCulled = false; escena.add(m);
  return u => g.setDrawRange(0, Math.max(0, Math.floor((u - uMapa) / (1 - uMapa) * n)) * 6);
})();
