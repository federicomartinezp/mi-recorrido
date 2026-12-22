/* Tercera etapa: Neuquén y hoy.
   Secciones: 13 Moodle a distancia · 14 escuelas · 15 capacitaciones · 16 Smarteam · 17 comercios · 18 cierre */
const HOGAR = 354, ESCUELAS = [370, 380, 390], STEAM = 441, CANCHA = 492, TIENDAS = [530, 546.5, 563];
const adulto = i => persona({ ropa: ['#ff8b2c', '#2f45e0', '#1fa35b', '#b3344a', '#ffc83d'][i % 5], pantalon: '#2b2f45', pelo: ['#54301b', '#241510', '#8b8b90', '#8a5a2c'][i % 4], piel: ['#f0b78c', '#c98a5e', '#f6cba8'][i % 3], largo: i % 2 === 0 });
const alamo = (b, x, z, s = 1) => b.cil('#8a5a3c', .1 * s, .13 * s, .7 * s, x, 0, z, 7).geo(new THREE.IcosahedronGeometry(.62 * s, 2), azar() < .5 ? '#e8b93a' : '#8fbf4d', x, 2.5 * s, z, 0, 0, 0, 1, 3.1, 1);
// barda: meseta en capas, típica de Neuquén
function barda(b, x, z, w, d, h) {
  const c = ['#c9663f', '#e08a57', '#d9754a', '#eba06c'];
  for (let i = 0; i < 4; i++) b.geo(new THREE.CylinderGeometry(1 - (i + 1) * .07, 1 - i * .07, h / 4, 9), c[i], x, h * (i + .5) / 4, z, 0, .3, 0, w / 2, 1, d / 2);
}

/* ---------- Neuquén: casa y tres escuelas ---------- */
{
  const b = armar(); isla(b, 340, 402, 85, 112);
  b.caja('#f6dcc6', 62, .03, 3.4, 371, 0, Z2);
  barda(b, 345, 90, 8, 7, 3.2); barda(b, 361.5, 88.6, 7, 5, 2.4);
  // el río
  b.caja('#5cc3ee', 62, .04, 3, 371, 0, 108.6).caja('#8ad7f5', 62, .05, .5, 371, 0, 108);
  for (let i = 0; i < 12; i++) alamo(b, 342 + i * 5.2, 105.6, .72);
  for (const [x, z] of [[350, 88.6], [348.6, 91.4], [363.8, 93]]) alamo(b, x, z, 1.05);

  // casa con escritorio en la galería
  b.caja('#ffffff', 6, 2.9, 3.6, HOGAR, 0, 90).caja('#2f45e0', .05, 1.2, 1.2, HOGAR + 3.01, .9, 90).caja(NEGRO, 1, 2, .05, HOGAR - 1.9, 0, 91.82).caja(VIDRIO, 1.8, 1.1, .05, HOGAR + .9, 1, 91.82);
  const techo = new THREE.Shape(); techo.moveTo(-3.5, 0); techo.lineTo(3.5, 0); techo.lineTo(0, 1.9);
  b.geo(new THREE.ExtrudeGeometry(techo, { depth: 4.4, bevelEnabled: false }), '#c9573f', HOGAR, 2.9, 87.8);
  b.caja('#e2b98c', 7, .1, 5.6, HOGAR, 0, 94.8); mesa2(b, HOGAR, 94.4, 3.6, 1.4);
  b.caja(NEGRO, 1.9, 1.15, .12, HOGAR, 1.45, 94.1).caja(NEGRO, .3, .35, .3, HOGAR, 1.1, 94.1).caja('#f98012', 1.7, .95, .02, HOGAR, 1.55, 94.17).caja('#d9dce6', .9, .06, .32, HOGAR, 1.14, 94.75);
  b.cil('#565a6e', .5, .5, .08, HOGAR, .1, 96.4, 16).cil('#565a6e', .07, .07, .6, HOGAR, .18, 96.4, 8).caja(ROJO, .95, .14, .9, HOGAR, .74, 96.4);
  const vs = [
    [ventana(4, 2.9, (x, w) => { barra(x, 0, 0, w, 88, '#1b1d2a'); texto(x, 'Fundación Bancar', 28, 47, 50, '#fff'); [['#ffc83d', .95], ['#38b6e8', .7], ['#1fa35b', .45]].forEach(([c, p], i) => { const y = 116 + i * 112; barra(x, 30, y, 84, 84, c); barra(x, 138, y + 8, 330, 22, '#1b1d2a'); barra(x, 138, y + 50, 440, 20, '#e3e5ee'); barra(x, 138, y + 50, 440 * p, 20, c); }); }), HOGAR - .4, 7.2, 92],
    [ventana(3.6, 2.6, (x, w) => { barra(x, 0, 0, w, 88, '#f98012'); texto(x, 'Campus Gett', 28, 47, 50, '#fff'); for (let i = 0; i < 6; i++) barra(x, 30 + (i % 3) * 200, 118 + (i / 3 | 0) * 160, 176, 130, ['#ffb1a0', '#cfd6ff', '#ffc83d', '#bdf0cf', '#9fd6f2', '#ffc9dd'][i]); }), HOGAR + 4, 5.4, 91]
  ];
  animar.push((t, s) => vs.forEach(([g, x, y, z], i) => { const a = rebote(rampa(13.02 + i * .1, 13.12 + i * .1, t)); g.scale.setScalar(Math.max(.001, a)); g.position.set(x, y - (1 - a) * 3 + Math.sin(s * 1.3 + i * 2) * .1, z); }));

  // escuelas: misma forma, distinto color, y una actividad en la vereda
  const nombres = ['COLEGIO SAN AGUSTÍN', 'VIRGEN DE LUJÁN', 'ESCUELA PRODIGY'], tonos = ['#c9573f', '#38b6e8', '#7a5af0'], pisos = ['#ffd2c4', '#c6ecff', '#e2d5ff'];
  ESCUELAS.forEach((x, k) => {
    b.caja(PARED, 8, 3.6, 4.4, x, 0, 89).caja(tonos[k], 8.4, .35, 4.8, x, 3.6, 89).caja(tonos[k], 3, 4.6, .6, x, 0, 91.2).caja(NEGRO, 1.3, 2, .06, x, 0, 91.52);
    for (const i of [-3.2, -2.1, 2.1, 3.2]) for (const y of [.7, 2.2]) b.caja(VIDRIO, .75, .95, .05, x + i, y, 91.22);
    for (const z of [87.8, 89, 90.2]) b.caja(VIDRIO, .05, 1, .7, x + 4.01, 1.4, z);
    b.caja(pisos[k], 7, .06, 5, x, 0, 95.4);
    etiquetas.push({ texto: ['San Agustín', 'Virgen de Luján', 'Prodigy'][k], pos: new V3(x, 5.4, 91), on: t => t > 14 + k * .27 && t < 14.24 + k * .27 });
    pon(cartel(nombres[k], 2.8, .42, tonos[k], '#ffffff'), x, 3.5, 91.52);
  });
  // San Agustín: robótica y multimedia
  let x = ESCUELAS[0]; const ra = pon(robot(.85)), rb = pon(robot(.6)), xa = x;
  b.geo(new THREE.TorusGeometry(1.3, .09, 6, 36), NEGRO, x - 1, .06, 95.4, 1.57, 0, 0, 1, 1, .3); tripode(b, x + 2.2, 96); b.caja(NEGRO, .42, .36, .6, x + 2.2, 1.4, 96, -2);
  // Virgen de Luján: informática
  x = ESCUELAS[1];
  for (const i of [-1.6, 1.6]) { mesa2(b, x + i, 95, 2.3, 1.1); b.caja(NEGRO, 1.15, .8, .1, x + i, 1.3, 94.7).caja('#38b6e8', 1, .62, .02, x + i, 1.4, 94.76).caja('#d9dce6', .7, .05, .25, x + i, 1.14, 95.15); }
  // Prodigy: brazo robot que apila cubos
  x = ESCUELAS[2]; mesa2(b, x, 95, 4, 1.6);
  const base = new THREE.Group(), codo = new THREE.Group(); base.add(armar().cil('#565a6e', .4, .5, .3, 0, 0, 0, 16).caja('#7a5af0', .26, 1.5, .26, 0, .3, 0).malla(), codo);
  codo.position.y = 1.8; codo.add(armar().bola(NEGRO, .2, 0, 0, 0).caja(AMARILLO, 1.4, .22, .22, .7, -.11, 0).caja(NEGRO, .08, .4, .3, 1.32, -.5, 0).malla()); pon(base, x - .3, 1.14, 95);
  b.caja(ROJO, .36, .36, .36, x + 1.3, 1.14, 95).caja(AZUL, .36, .36, .36, x + 1.3, 1.5, 95, .2).caja('#1fa35b', .36, .36, .36, x - 1.5, 1.14, 95.3, .5);
  const alumnos = []; ESCUELAS.forEach((c, k) => { const P = k === 1 ? [[-1.6, 96.3], [1.6, 96.3]] : [[-2.9, 96.6], [-1.6, 97.2], [1.5, 97.3]]; P.forEach(([dx, z], i) => { const n = nene(k + i * 2); pon(n.g, c + dx, .06, z, Math.PI + (k === 1 ? 0 : -dx * .15)); alumnos.push(n); }); });
  animar.push((t, s) => {
    const w = s * 1.2; ra.position.set(xa - 1 + Math.cos(w) * 1.3, .06, 95.4 + Math.sin(w) * 1.3); ra.rotation.y = -w; rb.position.set(xa - 1 - Math.cos(w) * 1.3, .06, 95.4 - Math.sin(w) * 1.3); rb.rotation.y = -w + 3.14;
    base.rotation.y = Math.sin(s * .9) * 1.2 - .3; codo.rotation.z = Math.sin(s * 1.8) * .35;
    alumnos.forEach((n, i) => { n.g.position.y = .06 + Math.max(0, Math.sin(s * 4 + i * 1.9)) * .1; if (i === 3 || i === 4) { n.g.position.y = .06; n.bi.rotation.x = -1.1 + Math.sin(s * 9 + i) * .1; n.bd.rotation.x = -1.1 - Math.sin(s * 9 + i) * .1; } else n.bd.rotation.z = Math.max(0, Math.sin(s * 1.4 + i * 2)) * 2.6; });
  });
  puente(b, 402, Z2, 424, Z2); escena.add(b.malla());
}

/* ---------- Enseñá por Argentina: un solo espacio STEAM con los lugares recorridos ---------- */
{
  const b = armar(), C = STEAM; isla(b, 424, 458, 85, 110);
  b.caja('#f6dcc6', 34, .03, 3.4, C, 0, Z2);
  // Rincón de los Sauces: barda y cigüeña petrolera
  let x = C - 13; barda(b, x - 1, 88.2, 5, 4, 2.6);
  b.caja('#8c8f9c', 4.4, .25, 1.4, x + 1, 0, 92).geo(new THREE.CylinderGeometry(.08, .1, 2.6, 6), NEGRO, x + .6, 1.45, 91.7, 0, 0, -.2).geo(new THREE.CylinderGeometry(.08, .1, 2.6, 6), NEGRO, x + 1.4, 1.45, 92.3, 0, 0, .2).caja(ROJO, .9, .8, .9, x + 2.6, .25, 92);
  const viga = pon(armar().caja(ROJO, 4, .26, .3, -.1, -.13, 0).caja(NEGRO, .5, .9, .45, -2, -.55, 0).caja('#8c8f9c', .7, .75, .5, 1.7, -.5, 0).malla(), x + 1, 2.75, 92);
  // Añelo: torre de perforación
  x = C - 4.6; b.caja('#8c8f9c', 2.8, .5, 2.4, x, 0, 89.4);
  for (const i of [-1, 1]) for (const k of [-1, 1]) b.geo(new THREE.CylinderGeometry(.06, .08, 5.4, 6), AZUL, x + i * .5, 3.15, 89.4 + k * .5, -k * .1, 0, i * .1);
  for (let i = 0; i < 5; i++) b.caja('#ffffff', 1.55 - i * .24, .1, 1.55 - i * .24, x, .9 + i * 1, 89.4); b.caja(AMARILLO, .8, .5, .8, x, 5.7, 89.4).caja('#565a6e', 1.4, .9, 1, x + 2.3, 0, 89.4);
  // San Patricio del Chañar: viñedos
  x = C + 4; b.caja('#c98f5a', 6, .06, 4.6, x, 0, 89.4);
  for (let i = 0; i < 4; i++) { b.caja('#8a5a3c', 5.4, .1, .1, x, .55, 87.7 + i * 1.15); for (let k = 0; k < 7; k++) b.bola('#4ea35f', .36, x - 2.4 + k * .8, .65, 87.7 + i * 1.15).bola('#7a2d6b', .18, x - 2.4 + k * .8, .38, 88 + i * 1.15); }
  // Bahía Blanca: faro, mar y barquito
  x = C + 13; b.caja('#5cc3ee', 7.6, .05, 7, x, 0, 88.6);
  b.cil('#d9c08c', 1.5, 1.8, .3, x - 1.6, 0, 89.6, 18).cil('#ffffff', .7, .95, 1.3, x - 1.6, .3, 89.6, 18).cil(ROJO, .6, .7, 1.1, x - 1.6, 1.6, 89.6, 18).cil('#ffffff', .5, .6, 1.1, x - 1.6, 2.7, 89.6, 18).cil('#fff3b8', .38, .38, .5, x - 1.6, 3.8, 89.6, 14).cono(ROJO, .58, .6, x - 1.6, 4.3, 89.6, 14);
  const barco = pon(armar().caja('#2b2f45', 2.4, .55, 1, 0, 0, 0).caja('#ffffff', .7, .7, .7, -.6, .55, 0).caja(AMARILLO, .5, .4, .7, .2, .55, 0).caja('#ff8b2c', .5, .4, .7, .8, .55, 0).malla(), x + 1.6, 0, 90.4), bx = x + 1.6;
  [['Rincón de los Sauces', -12.5, 92, 4.6], ['Añelo', -4.6, 89.4, 7.3], ['San Patricio del Chañar', 4, 89.4, 2.6], ['Bahía Blanca', 11.4, 89.6, 6.8]].forEach(([n, d, z, y]) => etiquetas.push({ texto: n, pos: new V3(C + d, y, z), borde: true, on: t => t > 15 && t < 15.64 }));

  // el espacio de trabajo: letras STEAM, mesas con robots y docentes
  b.caja('#ffe3ea', 19.4, .06, 5, C, 0, 96);
  [['S', ROJO], ['T', AZUL], ['E', '#1fa35b'], ['A', '#ff8b2c'], ['M', '#7a5af0']].forEach(([l, c], i) => { const X = C - 2.8 + i * 1.4; b.caja('#ffffff', 1.4, 1, .9, X, .06, 94.2).caja(c, 1.25, 1.25, .7, X, 1.06, 94.2); pon(cartel(l, 1.05, 1.05, c, '#ffffff'), X, 1.7, 94.56); });
  const bots = [], gente = [];
  [-6.7, 6.7].forEach((d, k) => {
    mesa2(b, C + d, 95.8, 3.8, 1.4); const r = robot(.5), q = robot(.5); pon(r); pon(q); bots.push([r, q, C + d]);
    [[-2.6, 96, 1.3], [-.9, 97.3, 2.9], [2.6, 95.8, -1.3]].forEach(([dx, z, g], i) => { const p = adulto(i + k * 3); pon(p.g, C + d + dx, .06, z, g); gente.push(p); });
  });
  for (let i = 0; i < 6; i++) alamo(b, 426.5 + i * 5.8, 106.4, .72);
  animar.push((t, s) => {
    viga.rotation.z = Math.sin(s * 1.5) * .22; barco.position.set(bx + Math.sin(s * .5) * .5, Math.sin(s * 1.6) * .06, 90.4);
    bots.forEach(([r, q, x], i) => { r.position.set(x - .9 + Math.sin(s * 1.2 + i) * .6, 1.14, 95.9); r.rotation.y = Math.cos(s * 1.2 + i) > 0 ? 1.57 : -1.57; q.position.set(x + 1.1, 1.14, 95.8); q.rotation.y = s * 1.4; });
    gente.forEach((p, i) => { p.cabeza.rotation.y = Math.sin(s * 1.1 + i * 2) * .3; p.bd.rotation.x = i % 3 === 0 ? -1.2 + Math.sin(s * 4 + i) * .25 : 0; });
  });
  puente(b, 458, Z2, 480, Z2); escena.add(b.malla());
}

/* ---------- Smarteam: Scratch y micro:bit con fútbol ---------- */
{
  const b = armar(); isla(b, 480, 506, 85, 113);
  b.caja('#dfe3f7', 26, .03, 3, 493, 0, Z2);
  // cancha
  b.caja('#57b06f', 24, .08, 9, 493, 0, 107); for (let i = 0; i < 4; i++) b.caja('#66bd7d', 3, .09, 9, 484 + i * 6, 0, 107);
  b.caja('#fff', .1, .1, 9, 493, 0, 107).geo(new THREE.TorusGeometry(1.5, .05, 5, 36), '#fff', 493, .09, 107, 1.57);
  for (const z of [102.6, 111.4]) b.caja('#fff', 24, .1, .1, 493, 0, z);
  for (const i of [-1, 1]) { const x = 493 + i * 11.4; b.caja('#fff', .13, 1.5, .13, x, 0, 105.6).caja('#fff', .13, 1.5, .13, x, 0, 108.4).caja('#fff', .13, .13, 2.93, x, 1.5, 107); }
  const eq = [[488.2, 106.4, 1.57], [497.8, 107.6, -1.57], [491, 109.8, 2.4], [495.6, 104.4, 0]].map(([x, z, g], i) => { const p = persona({ ropa: i % 2 ? AMARILLO : AZUL, pantalon: '#ffffff', pelo: ['#241510', '#8a5a2c', '#5b3420', '#c98d3f'][i], piel: ['#f0b78c', '#c98a5e', '#f6cba8', '#c98a5e'][i], largo: i > 1, zapas: ROJO, escala: .76 }); pon(p.g, x, .08, z, g); return p; });
  const pelota = armar().bola('#ffffff', .34, 0, 0, 0); for (const [x, y, z] of [[0, 1, 0], [0, -1, 0], [1, 0, 0], [-1, 0, 0], [0, 0, 1], [0, 0, -1]]) pelota.bola(NEGRO, .13, x * .25, y * .25, z * .25);
  const pel = pon(pelota.malla());

  // placa micro:bit gigante
  const px = CANCHA + 4.4, pz = 93;
  b.caja('#dfe3f7', 7.4, .3, 2.4, px, 0, pz).caja(NEGRO, 6, 4.8, .3, px, .3, pz).caja('#ffc83d', 6, .55, .32, px, .3, pz); for (const i of [-2.3, -1.15, 0, 1.15, 2.3]) b.geo(new THREE.CylinderGeometry(.3, .3, .34, 18), '#fff3b8', px + i, .75, pz, 1.57);
  for (const i of [-2.4, 2.4]) b.caja('#c9c7c2', .8, .8, .1, px + i, 2.5, pz + .18).geo(new THREE.CylinderGeometry(.25, .25, .2, 16), '#565a6e', px + i, 2.9, pz + .26, 1.57);
  const dibujos = ['0101011111111110111000100', '0111011011101011101101110', '0000001010000001000101110'], luz = MAT.clone(); luz.emissive.set('#c01808');
  for (let i = 0; i < 25; i++) b.caja('#3a3d4f', .3, .4, .04, px - 1.3 + (i % 5) * .65, 4.4 - (i / 5 | 0) * .68, pz + .15);
  const leds = dibujos.map(d => { const a = armar();[...d].forEach((c, i) => { if (c === '1') a.caja('#ff5a3c', .34, .44, .08, px - 1.3 + (i % 5) * .65, 4.38 - (i / 5 | 0) * .68, pz + .18); }); const m = pon(a.malla()); m.material = luz; return m; });

  // bloques de Scratch que se encastran con el scroll
  const sx = CANCHA - 5, bloques = [['al presionar A', '#ffbf00', NEGRO], ['mover 10 pasos', '#4c97ff', '#ffffff'], ['patear pelota', '#ff6680', '#ffffff'], ['¡gol!', '#9966ff', '#ffffff']].map(([tx, c, tinta], i) => {
    const a = armar().caja(c, 4.4, .95, .6, 0, 0, 0).caja(c, .7, .16, .6, -1.3, -.16, 0); if (!i) a.geo(new THREE.CylinderGeometry(.9, .9, .6, 28), c, -1.25, .92, 0, 1.5708, 0, 0, 1, 1, .4);
    const g = new THREE.Group(), l = cartel(tx, 3.9, .7, c, tinta); l.position.set(0, .48, .31); g.add(a.malla(), l); return pon(g);
  });
  b.caja('#dfe3f7', 5.6, .3, 2, sx, 0, pz);
  for (const [x, z] of [[482, 88], [504.4, 88], [482, 97]]) b.arbol(x, z, 1.1, azar() < .5 ? '#3f9d5c' : '#57b06f');
  animar.push((t, s) => {
    const f = (s * .55) % 2, g = f < 1 ? f : 2 - f; pel.position.set(488.8 + g * 8.4, .44 + Math.sin(g * Math.PI) * 1.6, 106.5 + g); pel.rotation.z = -s * 6;
    eq[0].pd.rotation.x = -1.1 * Math.max(0, 1 - Math.min(f, 2 - f) * 7); eq[1].pd.rotation.x = -1.1 * Math.max(0, 1 - Math.abs(f - 1) * 7);
    for (const i of [2, 3]) { eq[i].camina(s * 9 + i, .8); eq[i].g.position.x = (i === 2 ? 491 : 495.6) + Math.sin(s * .8 + i) * 1.6; eq[i].g.rotation.y = Math.cos(s * .8 + i) > 0 ? 1.57 : -1.57; }
    const k = Math.floor(s * .8) % 3; leds.forEach((l, i) => l.visible = i === k);
    bloques.forEach((m, i) => { const a = rampa(15.98 + i * .1, 16.1 + i * .1, t); m.position.set(sx + (1 - a) * (i % 2 ? 2.4 : -2.2), .46 + (3 - i) * .97 + (1 - a) * (2.4 + Math.sin(s * 2 + i) * .15), pz); m.rotation.z = (1 - a) * (i % 2 ? -.25 : .25); });
  });
  puente(b, 506, Z2, 520, Z2); escena.add(b.malla());
}

/* ---------- Clientes: web, anuncios y apps ---------- */
// dos locales por servicio; TIENDAS[k] es el punto medio de cada par
const LOCAL = TIENDAS.flatMap(x => [x - 3.75, x + 3.75]);
{
  const b = armar(); isla(b, 520, 575, 85, 111);
  b.caja('#dfe3f7', 55, .03, 4.6, 547.5, 0, Z2 + .2);
  const NARANJA = '#e07b3c', ROSA = '#d9006c', LIMA = '#c9cc3f', ORO = '#cdbf9f', NOGAL = '#3a2214', ROBLE = '#e0a145';
  const letrero = (n, x, y, z, w, h, f, c) => pon(cartel(n, w, h, f, c), x, y, z);
  const puerta = (x, c = NEGRO) => b.caja(c, 1.2, 2.3, .06, x, 0, 93.53);
  const techoDos = (c, w, d, x, y, z, h) => { const s = new THREE.Shape(); s.moveTo(-w / 2, 0); s.lineTo(w / 2, 0); s.lineTo(0, h); b.geo(new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false }), c, x, y, z); };

  // Drysur: casa en seco, mitad terminada y mitad con la estructura de acero a la vista
  let x = LOCAL[0];
  b.caja('#c9c7c2', 6.6, .25, 5.4, x, 0, 91).caja('#b9753f', 3.2, 3, 4.6, x - 1.5, .25, 91).caja(VIDRIO, 1.7, 1.6, .06, x - 1.9, .9, 93.33); techoDos('#2b2f3a', 3.7, 5.2, x - 1.5, 3.25, 88.4, 1.7);
  for (let i = 0; i < 4; i++) b.geo(new THREE.BoxGeometry(3.2, .03, .02), '#8f5629', x - 1.5, .8 + i * .7, 93.32);
  for (const z of [88.8, 93.2]) for (let i = 0; i < 5; i++) b.caja('#aeb8c6', .12, 3, .14, x + .3 + i * .7, .25, z);
  for (let i = 0; i < 5; i++) b.caja('#aeb8c6', .14, 3, .12, x + 3.1, .25, 89 + i * 1);
  for (const y of [.25, 3.15]) b.caja('#8f9bab', 3, .14, .18, x + 1.7, y, 93.2).caja('#8f9bab', 3, .14, .18, x + 1.7, y, 88.8).caja('#8f9bab', .18, .14, 4.5, x + 3.1, y, 91);
  b.caja('#f1ede3', 1.4, 2.4, .1, x + 1, .4, 89).caja(NARANJA, 1.5, .5, 1, x + 1.7, .25, 90.8).caja('#f1ede3', 1.7, .12, 1.1, x + 1.5, .1, 95.2, .15).caja('#f1ede3', 1.7, .12, 1.1, x + 1.5, .22, 95.2, .05).caja('#f1ede3', 1.7, .12, 1.1, x + 1.5, .34, 95.2, .12);
  b.caja(NEGRO, 3.6, .9, .14, x + 1.4, 3.35, 93.4); letrero('DRYSUR', x + 1.4, 3.8, 93.48, 3.4, .76, NEGRO, NARANJA);

  // Crea Red: sede y, en la vereda, el plato sano y el salero del juego
  x = LOCAL[1];
  b.caja(PARED, 6.2, 3.6, 4.8, x, 0, 91).caja(ROSA, 6.6, .3, 5.2, x, 3.6, 91).caja(VIDRIO, 2.8, 1.4, .06, x - 1.3, .6, 93.42).caja(NEGRO, 1.2, 2.1, .06, x + 1.2, 0, 93.42);
  [ROSA, '#ea5b23', LIMA, '#00a0d0'].forEach((c, i) => b.caja(c, .28, 1.5 - i * .25, .1, x + 1.1 + i * .42, 2.35, 93.42, 0, 0, -.35));
  letrero('Crea', x - 1.2, 2.95, 93.43, 2.3, .85, PARED, ROSA);
  b.cil(ROSA, 1.25, 1.35, .7, x - 1.4, 0, 95.8, 30).cil('#ffffff', 1.3, 1, .14, x - 1.4, .7, 95.8, 30)
    .bola('#e8432e', .36, x - 1.95, 1.15, 95.7).cil('#6b4428', .03, .03, .2, x - 1.95, 1.45, 95.7, 5).cil('#8fbf4d', .12, .15, .4, x - 1.2, .84, 95.3, 8).bola('#3f9d5c', .3, x - 1.2, 1.4, 95.3).bola('#3f9d5c', .22, x - 1.45, 1.3, 95.3).bola('#3f9d5c', .22, x - .95, 1.3, 95.3)
    .bola('#3f7a3a', .36, x - 1, 1.12, 96.2, 1.25, .8, .9).bola('#dbe88a', .3, x - 1, 1.18, 96.25, 1.2, .8, .95).bola('#8a5a3c', .14, x - 1, 1.36, 96.36);
  const na = pon(armar().cil('#eaf6ff', .4, .52, 1.1, 0, -.6, 0, 8).cil('#8c8f9c', .34, .42, .3, 0, .5, 0, 16).domo('#8c8f9c', .34, 0, .8, 0, .7).caja('#ea5b23', .5, .5, .02, 0, -.35, .47).malla(), x + 1.6, 2, 96);
  const sal = [...Array(8)].map(() => pon(armar().caja('#b9c4d6', .09, .09, .09, 0, 0, 0).malla())), salX = x + 1.6;

  // Clínica Cenit
  x = LOCAL[2];
  b.caja('#1a1917', 6.2, 4.2, 4.8, x, 0, 91).caja(ORO, 6.4, .14, 5, x, 4.2, 91).caja('#efe9db', 3, 2.2, .06, x - 1.2, .5, 93.42).caja('#efe9db', 1.2, 2.3, .06, x + 1.9, 0, 93.42); for (const i of [-2.7, .32]) b.caja(ORO, .1, 2.4, .1, x + i, .4, 93.45);
  letrero('CENIT', x, 3.5, 93.42, 3, .7, '#1a1917', ORO);
  const muela = pon(armar().bola('#ffffff', .62, 0, .9, 0, 1.15, .85, .85).bola('#ffffff', .36, -.36, 1.2, 0).bola('#ffffff', .36, .36, 1.2, 0).cono('#ffffff', .3, -1, -.34, 0.85, 0, 12).cono('#ffffff', .3, -1, .34, .85, 0, 12).malla(), x - 1.2, .55, 95.6);
  b.cil(ORO, .8, .8, .3, x - 1.2, 0, 95.6, 28);

  // Centro de Ciencias Confluencia
  x = LOCAL[3];
  b.caja(PARED, 6.4, 3, 4.8, x, 0, 91).caja('#7a5af0', 6.6, .25, 5, x, 3, 91).cil('#eceae4', 1.9, 1.9, .5, x, 3.25, 91, 26).domo('#cfd6ff', 1.8, x, 3.75, 91).geo(new THREE.CylinderGeometry(.24, .34, 1.9, 14), NEGRO, x + .75, 5.2, 91.9, .75, 0, -.6).caja(VIDRIO, 2, 1.3, .06, x - 1.7, .6, 93.42).caja(NEGRO, 1.2, 2.1, .06, x + 1.4, 0, 93.42);
  letrero('CENTRO DE CIENCIAS', x, 2.6, 93.43, 4.6, .56, PARED, '#7a5af0');
  const atomo = new THREE.Group(); atomo.add(armar().bola(ROJO, .24, 0, 0, 0).bola(AZUL, .2, .2, .12, .1).malla());
  const orbitas = [0, 1.05, 2.1].map(a => { const m = armar().geo(new THREE.TorusGeometry(.85, .035, 5, 34), '#7a5af0', 0, 0, 0, 0, 0, 0, 1, .42, 1).bola(AMARILLO, .11, .85, 0, 0).malla(); m.rotation.z = a; atomo.add(m); return m; }); pon(atomo, x - 1.5, 1.9, 95.8, .785); b.cil('#7a5af0', .09, .09, 1, x - 1.5, 0, 95.8, 8);

  // Mapell: taller de muebles
  x = LOCAL[4];
  b.caja(NOGAL, 6.2, 3.8, 4.8, x, 0, 91).caja(ROBLE, 6.6, .25, 5.2, x, 3.8, 91).caja('#ffe7bd', 3, 1.8, .06, x - 1.2, .6, 93.42).caja(ROBLE, 1.2, 2.3, .06, x + 1.9, 0, 93.42); for (let i = 0; i < 7; i++) b.caja('#5a3720', .1, 3.8, .05, x - 3 + i, 0, 93.4);
  b.caja(NOGAL, 5.8, .9, .1, x, 2.8, 93.46); letrero('MUEBLERÍA MAPELL', x, 3.25, 93.53, 5.5, .8, NOGAL, ROBLE);
  b.caja(ROBLE, 1.8, .12, 1, x - 1.6, .85, 95.6); for (const i of [-.75, .75]) for (const j of [-.35, .35]) b.caja('#5a3720', .11, .85, .11, x - 1.6 + i, 0, 95.6 + j);
  b.caja(ROBLE, .7, .1, .7, x + .1, .5, 95.7).caja(ROBLE, .7, .8, .1, x + .1, .6, 95.4); for (const i of [-.28, .28]) for (const j of [-.28, .28]) b.caja('#5a3720', .09, .5, .09, x + .1 + i, 0, 95.7 + j);

  // Cotillón Rulito: globos, guirnaldas y envíos
  x = LOCAL[5]; const fiesta = [ROJO, AMARILLO, '#38b6e8', '#ff7fa5', '#1fa35b'];
  b.caja('#fff0b8', 6.2, 3.6, 4.8, x, 0, 91).caja('#ff7fa5', 6.6, .3, 5.2, x, 3.6, 91).caja(VIDRIO, 3, 1.4, .06, x - 1.2, .6, 93.42).caja(NEGRO, 1.2, 2.2, .06, x + 1.9, 0, 93.42);
  for (let i = 0; i < 8; i++) b.geo(new THREE.BoxGeometry(.78, .1, 1.3), i % 2 ? '#ffffff' : '#ff7fa5', x - 2.73 + i * .78, 2.35, 94, .35);
  letrero('COTILLÓN RULITO', x, 3.05, 93.43, 4.8, .62, '#fff0b8', '#c42f63');
  const globos = [0, 1, 2, 3, 4].map(i => pon(armar().bola(fiesta[i], .4, 0, 0, 0, 1, 1.18, 1).cil('#8c8f9c', .015, .015, 1.5, 0, -1.95, 0, 4).malla()));
  const gx = x - 2.4;

  for (let i = 0; i < 9; i++) b.arbol(523.5 + i * 6, 107.6, .85, i % 2 ? '#3f9d5c' : '#57b06f');
  escena.add(b.malla());

  // camioneta de envíos
  const reparto = armar().caja('#ff7fa5', 2.6, 1.6, 1.6, -.4, .4, 0).caja('#ffffff', 1.1, 1, 1.5, 1.4, .4, 0).caja('#454a63', .7, .5, 1.52, 1.45, 1, 0).caja('#c98f5a', .8, .6, .8, -.7, 2, .1).caja('#c98f5a', .6, .5, .6, .2, 2, -.1).caja('#fff', .82, .1, .1, -.7, 2.25, .5);
  for (const i of [-1.1, 1.2]) for (const j of [-.75, .75]) reparto.geo(new THREE.CylinderGeometry(.36, .36, .22, 14), NEGRO, i, .36, j, 1.57);
  const flete = pon(reparto.malla(), 560, 0, 104.4), lado = cartel('Cotillón', 1.9, .7, '#ff7fa5', '#ffffff'); lado.position.set(-.4, 1.2, .81); flete.add(lado);

  // pantallas con cada trabajo
  const anuncio = (red, marca, linea, boton, fondo, tinta, acento) => (x, w, h) => { barra(x, 0, 0, w, h, fondo); barra(x, 0, 0, w, 74, '#ffffff'); texto(x, red, 28, 40, 38, '#1b1d2a', 700); texto(x, marca, 28, 148, 74, tinta); texto(x, linea, 28, 228, 44, tinta, 500); barra(x, 28, h - 128, 360, 90, acento); texto(x, boton, 54, h - 80, 42, fondo); };
  const P = [
    [ventana(4.2, 3, (x, w, h) => { barra(x, 0, 0, w, h, '#2b2f3a'); barra(x, 0, 0, w, 54, '#e3e5ee'); texto(x, 'drysur.com.ar', 28, 29, 30, '#1b1d2a', 700); x.fillStyle = '#b9753f'; x.beginPath(); x.moveTo(350, 330); x.lineTo(350, 210); x.lineTo(480, 120); x.lineTo(610, 210); x.lineTo(610, 330); x.fill(); barra(x, 420, 230, 110, 100, '#8fb7d9'); texto(x, 'DRYSUR', 28, 112, 58, '#fff'); texto(x, 'Construcción', 28, 188, 48, '#fff'); texto(x, 'en seco', 28, 242, 48, NARANJA); barra(x, 28, 300, 230, 62, NARANJA); texto(x, 'Contactanos', 50, 333, 32, '#fff'); barra(x, 0, 392, w, 70, '#1b1d2a'); }), 0, 0, 7.4],
    [ventana(3.8, 2.8, (x, w, h) => { barra(x, 0, 0, w, 60, ROSA); texto(x, 'Un juego de Crea', 28, 32, 32, '#fff'); texto(x, '¡ALERTA', 60, 160, 84, '#1b1d2a'); texto(x, 'SODIO!', 360, 160, 74, ROSA); [['#e8432e', 150], ['#3f9d5c', 290], ['#8fbf4d', 430]].forEach(([c, X]) => { x.fillStyle = c; x.beginPath(); x.arc(X + 35, 270, 46, 0, 7); x.fill(); }); barra(x, 176, 358, 300, 86, ROSA); texto(x, '¡Jugar ya!', 226, 403, 46, '#fff'); }), 0, 1, 7.2],
    [ventana(3.1, 2.4, anuncio('Google Ads', 'DRYSUR', 'Construcción en seco', 'Presupuesto', '#2b2f3a', '#ffffff', NARANJA)), 1, 2, 9],
    [ventana(3.1, 2.4, anuncio('Google Ads', 'Clínica Cenit', 'Odontología en Neuquén', 'Pedir turno', '#1a1917', ORO, ORO)), 1, 2, 6.4],
    [ventana(3.1, 2.4, anuncio('Meta Ads', 'Crea', 'Un espacio de jóvenes', 'Sumate', ROSA, '#ffffff', LIMA)), 1, 3, 9.4],
    [ventana(3.1, 2.4, anuncio('Meta Ads', 'Confluencia', 'Centro de Ciencias', 'Ver más', '#5a3fd0', '#ffffff', AMARILLO)), 1, 3, 6.8],
    [ventana(2.1, 3.6, (x, w, h) => { barra(x, 0, 0, w, h, '#fbf3e4'); barra(x, 0, 0, w, 190, NOGAL); texto(x, 'Mapell', 46, 102, 100, ROBLE); for (let i = 0; i < 4; i++) { const Y = 236 + i * 190; barra(x, 40, Y, 560, 160, '#ffffff'); barra(x, 64, Y + 26, 108, 108, [ROBLE, '#5a3720', '#c9a27a', '#b9753f'][i]); barra(x, 204, Y + 40, 330, 28, NOGAL); barra(x, 204, Y + 92, 360, 24, '#eadfcb'); barra(x, 204, Y + 92, 360 * [.9, .6, .4, .2][i], 24, ROBLE); } }), 2, 4, 7.2],
    [ventana(2.1, 3.6, (x, w, h) => { barra(x, 0, 0, w, h, '#ffffff'); barra(x, 0, 0, w, 190, '#ff7fa5'); texto(x, 'Envíos', 46, 102, 100, '#fff'); barra(x, 92, 300, 16, 620, '#e3e5ee'); for (let i = 0; i < 4; i++) { const Y = 300 + i * 200; x.fillStyle = i < 2 ? '#1fa35b' : i === 2 ? AMARILLO : '#c9cbd8'; x.beginPath(); x.arc(100, Y, 46, 0, 7); x.fill(); barra(x, 190, Y - 44, 340, 34, '#1b1d2a'); barra(x, 190, Y + 12, 240, 26, '#d5d8e4'); } }), 2, 5, 7]
  ];
  [['Web de Drysur', 0, 0, 9.7], ['Juego ¡Alerta Sodio!', 0, 1, 9.3], ['Google Ads', 1, 2, 11], ['Meta Ads', 1, 3, 11.4], ['Mueblería Mapell', 2, 4, 9.8], ['Gestión de envíos Cotillón', 2, 5, 9.6]].forEach(([n, k, l, y]) => etiquetas.push({ texto: n, pos: new V3(LOCAL[l], y, 93.5), on: t => t > 17 + k * .28 && t < (k < 2 ? 17.25 + k * .28 : 17.94) }));

  // clientes que llegan a los locales
  const puertas = [[0, -.2], [1, 1.2], [2, 1.9], [3, 1.4], [4, 1.9], [5, 1.9]].map(([l, d]) => LOCAL[l] + d);
  const gente = [...Array(12)].map((_, i) => { const p = adulto(i); escena.add(p.g); return p; });
  const confeti = [...Array(40)].map((_, i) => pon(armar().caja([ROJO, AMARILLO, '#ffffff', '#1fa35b', '#ff7fa5'][i % 5], .28, .05, .18).malla()));
  animar.push((t, s) => {
    P.forEach(([g, k, l, y], i) => { const a = rebote(rampa(16.98 + k * .28 + (i % 2) * .03, 17.07 + k * .28 + (i % 2) * .03, t)); g.scale.setScalar(Math.max(.001, a)); g.position.set(LOCAL[l], y + Math.sin(s * 1.3 + l * 2) * .1 - (1 - a) * 3, 93.5); });
    na.rotation.z = 2.3 + Math.sin(s * 5) * .16; na.position.y = 2.1; sal.forEach((g, i) => { const f = (s * .9 + i / 8) % 1; g.position.set(salX - .75 - (i % 3) * .12, 1.6 - f * 1.55, 96 + (i % 4) * .07); }); muela.rotation.y = s * .7; orbitas.forEach((o, i) => o.rotation.y = s * (1 + i * .4)); atomo.position.y = 1.9 + Math.sin(s * 1.5) * .08;
    globos.forEach((g, i) => { g.position.set(gx + i * .52 + Math.sin(s * 1.2 + i) * .1, 2.1 + (i % 2) * .5 + Math.sin(s * 1.6 + i * 1.3) * .12, 95.6 + (i % 2) * .3); });
    const v = Math.sin(s * .35); flete.position.x = 558 + v * 11; flete.position.y = Math.abs(Math.sin(s * 11)) * .04; flete.rotation.y = Math.cos(s * .35) > 0 ? 0 : Math.PI;
    gente.forEach((p, i) => {
      const l = i % 6, k = l >> 1, a = rampa(17.02 + k * .28, 17.12 + k * .28, t), f = (s * .1 + (i > 5 ? .5 : 0) + l * .13) % 1, lado = i > 5 ? 1 : -1, g = Math.min(1, f / .55), h = Math.max(0, (f - .55) / .45);
      p.g.visible = a > .05; p.g.position.set(puertas[l] + lado * (1 - g) * 4.5, 0, 101.9 - h * 8.1); p.g.rotation.y = h > 0 ? Math.PI : -lado * 1.57; p.camina(f * 34, 1); p.g.scale.setScalar(Math.max(.001, a * Math.min(1, f * 10, (1 - f) * 10)));
    });
    const c = rampa(17.95, 18.05, t); confeti.forEach((q, i) => { q.visible = c > .01; const f = (s * .22 + i * .137) % 1; q.position.set(TIENDAS[2] - 9 + (i * 7.3) % 17 + Math.sin(s * 2 + i) * .4, 11 * (1 - f), 95 + (i * 3.7) % 11); q.rotation.set(s * 3 + i, s * 2, i); q.scale.setScalar(c + .001); });
  });
}
