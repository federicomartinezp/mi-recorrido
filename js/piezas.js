/* Piezas básicas: un "armador" que junta muchas formas en una sola malla
   (rápido en celulares), personas, carteles y árboles. */
const V3 = THREE.Vector3;
const MAT = new THREE.MeshLambertMaterial({ vertexColors: true });

function armar() {
  const P = [], N = [], C = [];
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), col = new THREE.Color();
  const o = {
    // x,y,z = centro de la forma
    geo(g, c, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = sx, sz = sx) {
      if (g.index) g = g.toNonIndexed();
      m.compose(new V3(x, y, z), q.setFromEuler(e.set(rx, ry, rz)), new V3(sx, sy, sz));
      g.applyMatrix4(m);
      const p = g.attributes.position.array, n = g.attributes.normal.array;
      col.set(c);
      for (let i = 0; i < p.length; i += 3) {
        P.push(p[i], p[i + 1], p[i + 2]); N.push(n[i], n[i + 1], n[i + 2]); C.push(col.r, col.g, col.b);
      }
      return o;
    },
    // y = base de la caja
    caja(c, w, h, d, x = 0, y = 0, z = 0, ry = 0, rx = 0, rz = 0) {
      return o.geo(new THREE.BoxGeometry(w, h, d), c, x, y + h / 2, z, rx, ry, rz);
    },
    cil(c, r1, r2, h, x = 0, y = 0, z = 0, n = 20, rx = 0, rz = 0) {
      return o.geo(new THREE.CylinderGeometry(r1, r2, h, n), c, x, y + h / 2, z, rx, 0, rz);
    },
    cono(c, r, h, x, y, z, n = 6, ry = 0) {
      return o.geo(new THREE.ConeGeometry(r, h, n), c, x, y + h / 2, z, 0, ry, 0);
    },
    bola(c, r, x, y, z, sx = 1, sy = sx, sz = sx) {
      return o.geo(new THREE.IcosahedronGeometry(r, 2), c, x, y, z, 0, 0, 0, sx, sy, sz);
    },
    domo(c, r, x, y, z, sy = 1) {
      return o.geo(new THREE.SphereGeometry(r, 24, 10, 0, 6.2832, 0, 1.5708), c, x, y, z, 0, 0, 0, 1, sy, 1);
    },
    arbol(x, z, s = 1, c = '#3f9d5c') {
      return o.cil('#8a5a3c', .12 * s, .15 * s, .9 * s, x, 0, z, 8).bola(c, .85 * s, x, 1.5 * s, z, 1, 1.1, 1);
    },
    pino(x, z, s = 1, y = 0) {
      return o.cil('#7a4e33', .1 * s, .12 * s, .5 * s, x, y, z, 6).cono('#2c7a55', .75 * s, 1.1 * s, x, y + .4 * s, z, 8).cono('#35905f', .55 * s, 1 * s, x, y + 1 * s, z, 8);
    },
    malla() {
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
      g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3));
      g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3));
      const k = new THREE.Mesh(g, MAT);
      k.castShadow = k.receiveShadow = true;
      return k;
    }
  };
  return o;
}

function lienzo(w, h, pinta) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  pinta(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.anisotropy = 4;
  return t;
}

// Cartel plano mirando a +z. Los textos se repintan cuando carga la tipografía.
const repintar = [];
function cartel(texto, w, h, fondo, tinta) {
  const c = document.createElement('canvas'); c.height = 128; c.width = Math.round(128 * w / h);
  const x = c.getContext('2d'), t = new THREE.CanvasTexture(c); t.anisotropy = 4;
  const pinta = () => {
    x.fillStyle = fondo; x.fillRect(0, 0, c.width, 128);
    x.fillStyle = tinta; x.textAlign = 'center'; x.textBaseline = 'middle';
    let s = 92; do { x.font = `800 ${s}px Gabarito, sans-serif`; s -= 3; } while (x.measureText(texto).width > c.width * .9 && s > 12);
    x.fillText(texto, c.width / 2, 70); t.needsUpdate = true;
  };
  pinta(); repintar.push(pinta);
  return new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: t }));
}

// Persona en cajitas, mide 2 unidades y mira a +z.
function persona({ ropa = '#2f45e0', pantalon = '#2b2f45', pelo = '#3b2518', piel = '#f0b78c', zapas = '#ffffff', bata = false, largo = false, escala = 1 } = {}) {
  const g = new THREE.Group();
  const extremidad = (b, x, y) => { const k = b.malla(); k.position.set(x, y, 0); g.add(k); return k; };
  const pierna = s => extremidad(armar().caja(pantalon, .25, .72, .27, 0, -.72, 0).caja(zapas, .27, .15, .4, 0, -.78, .06), s * .16, .78);
  const brazo = s => extremidad(armar().caja(ropa, .19, .5, .22, 0, -.5, 0).caja(piel, .17, .16, .2, 0, -.64, 0), s * .42, 1.42);
  const t = armar().caja(ropa, .64, bata ? .95 : .74, .4, 0, bata ? .5 : .72, 0);
  if (bata) t.caja('#d9dce6', .03, .9, .02, 0, .52, .2);
  g.add(t.malla());
  const cb = armar().caja(piel, .52, .5, .48, 0, 0, 0).caja(pelo, .57, .2, .53, 0, .4, -.01).caja(pelo, .57, largo ? .55 : .34, .14, 0, largo ? .02 : .18, -.22)
    .caja('#1b1d2a', .07, .09, .02, -.12, .22, .24).caja('#1b1d2a', .07, .09, .02, .12, .22, .24);
  const cabeza = cb.malla(); cabeza.position.y = 1.48; g.add(cabeza);
  const r = { g, cabeza, pi: pierna(-1), pd: pierna(1), bi: brazo(-1), bd: brazo(1) };
  g.scale.setScalar(escala);
  r.camina = (fase, amp) => {
    const s = Math.sin(fase) * .75 * amp;
    r.pi.rotation.x = s; r.pd.rotation.x = -s; r.bi.rotation.x = -s; r.bd.rotation.x = s;
    r.bi.rotation.z = r.bd.rotation.z = 0;
  };
  return r;
}

function tripode(b, x, z, y = 0) {
  for (const a of [0, 2.1, 4.2]) b.geo(new THREE.CylinderGeometry(.04, .04, 1.45, 5), '#1b1d2a', x + Math.sin(a) * .28, y + .7, z + Math.cos(a) * .28, -Math.cos(a) * .4, 0, Math.sin(a) * .4);
  return b;
}
