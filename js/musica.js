/* Música original: lofi con melodía de 8 bits. Se genera en el navegador, no hay archivo de audio. */
const NEGRA = 60 / 92, PASO = NEGRA / 4;

function pista(ctx) {
  const hz = m => 440 * 2 ** ((m - 69) / 12);
  const nodo = (tipo, ps = {}) => { const n = ctx['create' + tipo](); for (const k in ps) n[k] instanceof AudioParam ? n[k].value = ps[k] : n[k] = ps[k]; return n; };
  const cadena = (...ns) => { ns.reduce((a, b) => (a.connect(b), b)); return ns[0]; };

  const volumen = nodo('Gain', { gain: 0 }), tono = nodo('BiquadFilter', { type: 'lowpass', frequency: 6500, Q: .4 });
  cadena(tono, nodo('DynamicsCompressor', { threshold: -16, ratio: 4 }), volumen, ctx.destination);
  const eco = nodo('Delay', { delayTime: PASO * 3 }), vuelta = nodo('Gain', { gain: .32 });
  cadena(eco, vuelta, eco); vuelta.connect(tono);

  const ruido = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate), r = ruido.getChannelData(0);
  for (let i = 0; i < r.length; i++) r[i] = Math.random() * 2 - 1;
  // púa de vinilo: chispazos sueltos
  const vinilo = ctx.createBuffer(1, ctx.sampleRate * 4, ctx.sampleRate), p = vinilo.getChannelData(0);
  for (let i = 0; i < p.length; i++) p[i] = r[i % r.length] * .012 + (Math.random() < .00012 ? Math.random() * .5 : 0);
  const pua = nodo('BufferSource', { buffer: vinilo, loop: true }); cadena(pua, nodo('Gain', { gain: .05 }), tono); pua.start();

  const nota = (tipo, m, t, dur, vol, corte, conEco) => {
    const o = nodo('Oscillator', { type: tipo, frequency: hz(m) }), g = nodo('Gain', { gain: 0 }), f = nodo('BiquadFilter', { type: 'lowpass', frequency: corte });
    cadena(o, f, g, tono); if (conEco) g.connect(eco);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .015); g.gain.exponentialRampToValueAtTime(vol * .45, t + dur * .7); g.gain.linearRampToValueAtTime(0, t + dur);
    o.start(t); o.stop(t + dur + .02);
  };
  const golpe = (t, tipo, corte, dur, vol) => {
    const s = nodo('BufferSource', { buffer: ruido }), g = nodo('Gain', { gain: vol }); cadena(s, nodo('BiquadFilter', { type: tipo, frequency: corte }), g, tono);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0008, t + dur); s.start(t, Math.random()); s.stop(t + dur);
  };
  const bombo = t => {
    const o = nodo('Oscillator'), g = nodo('Gain', { gain: 0 }); cadena(o, g, tono);
    o.frequency.setValueAtTime(120, t); o.frequency.exponentialRampToValueAtTime(42, t + .12); g.gain.setValueAtTime(.5, t); g.gain.exponentialRampToValueAtTime(.001, t + .28); o.start(t); o.stop(t + .3);
  };

  // Do mayor, luminoso: Do, Fa, Do, Sol / Fa, Do, Sol, Do. Bajo + acorde
  const ACORDES = [[36, 60, 64, 67], [41, 60, 65, 69], [36, 60, 64, 67], [43, 59, 62, 67], [41, 60, 65, 69], [36, 60, 64, 67], [43, 59, 62, 67], [36, 60, 64, 69]];
  const MELODIA = [
    [[0, 76, 2], [2, 79, 2], [4, 81, 2], [6, 79, 3], [10, 76, 2], [12, 79, 3]], [[0, 81, 2], [2, 84, 2], [4, 81, 2], [6, 79, 4], [12, 77, 2], [14, 79, 2]],
    [[0, 76, 2], [2, 79, 2], [4, 84, 4], [10, 79, 2], [12, 76, 3]], [[0, 74, 2], [2, 76, 2], [4, 79, 6], [12, 74, 2], [14, 76, 2]],
    [[0, 77, 2], [2, 81, 2], [4, 84, 2], [6, 81, 3], [10, 79, 2], [12, 77, 3]], [[0, 76, 2], [2, 79, 2], [4, 76, 2], [6, 72, 4], [12, 74, 2], [14, 76, 2]],
    [[0, 79, 3], [4, 83, 2], [6, 86, 3], [10, 83, 2], [12, 79, 3]], [[0, 84, 3], [4, 79, 2], [6, 76, 2], [8, 84, 6]]];

  const paso = (n, t, calma) => {
    const c = n % 16, compas = Math.floor(n / 16) % 16, a = ACORDES[compas % 8], [bajo, ...notas] = a;
    if (c % 2) t += .035;
    if ([0, 6, 12].includes(c)) notas.forEach((m, i) => nota('triangle', m, t + i * .012, PASO * (c ? 3 : 5), .08, 2100));
    if (c === 0) nota('triangle', bajo, t, PASO * 6, .3, 420); if (c === 8) nota('triangle', bajo + 7, t, PASO * 3, .22, 420); if (c === 12) nota('triangle', bajo + 12, t, PASO * 3, .18, 420);
    if (compas < 8) MELODIA[compas].forEach(([d, m, l]) => { if (d === c) nota('square', m, t, PASO * l, .04, 2600, true); });
    else if (c % 2 === 0) nota('square', notas[[0, 1, 2, 1][c / 2 % 4]] + 12, t, PASO * 1.6, .024, 2200, true);
    if (calma) return; // en la pandemia se corta la batería
    if (c === 0 || c === 7 || c === 10) bombo(t);
    if (c === 4 || c === 12) golpe(t, 'bandpass', 1700, .16, .2);
    if (c % 2 === 0) golpe(t, 'highpass', 7000, .05, c % 4 ? .07 : .045);
  };
  return { volumen, tono, paso };
}

(() => {
  const boton = document.querySelector('#musica'), encierro = document.querySelector('#pandemia'), Audio = window.AudioContext || window.webkitAudioContext;
  if (!Audio) { boton.remove(); return; }
  let ctx, m, n = 0, sig = 0, sonando = false;
  const guardar = v => { try { sessionStorage.setItem('musica', v); } catch (e) {} };
  const apagada = () => { try { return sessionStorage.getItem('musica') === 'no'; } catch (e) { return false; } };

  const agendar = () => {
    if (!sonando || ctx.state !== 'running') return;
    const c = encierro.getBoundingClientRect(), calma = c.top < innerHeight / 2 && c.bottom > innerHeight / 2;
    m.tono.frequency.setTargetAtTime(calma ? 900 : 6500, ctx.currentTime, .6);
    if (sig < ctx.currentTime) sig = ctx.currentTime + .06;
    while (sig < ctx.currentTime + .4) { m.paso(n++, sig, calma); sig += PASO; }
  };
  const poner = si => {
    if (si && !ctx) { ctx = new Audio(); m = pista(ctx); setInterval(agendar, 100); }
    sonando = si; boton.setAttribute('aria-pressed', si); boton.title = si ? 'Apagar la música' : 'Poner música';
    if (!ctx) return;
    if (si) ctx.resume();
    m.volumen.gain.setTargetAtTime(si ? .26 : 0, ctx.currentTime, si ? .5 : .07);
    if (!si) setTimeout(() => { if (!sonando) ctx.suspend(); }, 450);
  };
  boton.onclick = () => { poner(!sonando); guardar(sonando ? 'si' : 'no'); };

  // Arranca activa. Si el navegador la frena hasta que haya un gesto, se suelta con el primero que acepte
  const GESTOS = ['pointerdown', 'pointerup', 'touchend', 'click', 'keydown', 'wheel'];
  const soltar = e => { if (boton.contains(e.target)) return; if (sonando && ctx.state !== 'running') ctx.resume(); if (ctx && ctx.state === 'running') GESTOS.forEach(x => removeEventListener(x, soltar)); };
  if (!apagada()) { GESTOS.forEach(x => addEventListener(x, soltar, { passive: true })); poner(true); }
  document.addEventListener('visibilitychange', () => { if (sonando) document.hidden ? ctx.suspend() : ctx.resume(); });
})();
