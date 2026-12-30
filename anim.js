'use strict';
/* Animaciones de técnica: un muñeco dibujado en un canvas, sin vídeos que descargar.
   La escena mide 320×220 y encima lleva una franja para el rótulo. Suelo en y=200, tobillo de pie en y=194.
   Vistas: 's' de lado (mira a la derecha), 'f' de frente, 'c' desde arriba, 'p' huellas de los pies.
   Postura de lado: raíz h (cadera), s (hombro), k (rodilla) o tb (tobillo); t = inclinación del tronco
   (0 de pie, 90 boca abajo, -90 boca arriba); c = curva de la espalda (+ redondeada, - arqueada).
   Brazo: m (mano) o b [ángulo brazo, ángulo antebrazo]; pierna: p (tobillo) o g [muslo, espinilla].
   Ángulos: 0 abajo, 90 hacia delante, 180 arriba. El sufijo 2 es el lado del fondo. */
{
const ALTO = 264, SUBE = 32, TR = 48, BR = 27, AN = 25, MU = 40, ES = 40, G = Math.PI / 180;
const dir = a => [Math.sin(a * G), Math.cos(a * G)];
const mas = (p, d, l = 1) => [p[0] + d[0] * l, p[1] + d[1] * l];
const lerp = (a, b, k) => a == null ? b : b == null ? a : Array.isArray(a) ? a.map((x, i) => lerp(x, b[i], k)) : typeof a === 'number' ? a + (b - a) * k : k < .5 ? a : b;
const CERO = {c: 0, cb: 0, sh: 0, t: 0};
const mezcla = (A, B, k) => { const o = {}; for (const q of new Set([...Object.keys(A), ...Object.keys(B)])) o[q] = lerp(A[q] ?? CERO[q], B[q] ?? CERO[q], k); return o; };
const COL = {fondo: '#e8edf6', suelo: '#c3ccdc', piel: '#d9a27c', pielF: '#b9835f', cam: '#d7262e', camF: '#a81b22', pan: '#23283a', panF: '#171b28', zap: '#f7f7f7', zapF: '#c9ced8', pelo: '#3a2a20', hierro: '#3f4757', hierro2: '#6b7488', acol: '#8593b8', cable: '#4a5366', marca: '#1f4fd1', mal: '#c01c24'};

/* Articulación intermedia de un brazo o una pierna */
function dobla(a, b, l1, l2, sg) {
  let dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || .01; const D = Math.min(Math.max(d, Math.abs(l1 - l2) + .5), l1 + l2 - .3); dx /= d; dy /= d;
  const x = (l1 * l1 - l2 * l2 + D * D) / (2 * D), y = Math.sqrt(Math.max(0, l1 * l1 - x * x));
  return [[a[0] + dx * x + dy * y * sg, a[1] + dy * x - dx * y * sg], [a[0] + dx * D, a[1] + dy * D], d - D];
}
function lado(P) {
  const t = P.t || 0, u = [Math.sin(t * G), -Math.cos(t * G)], fr = [Math.cos(t * G), Math.sin(t * G)]; let h = P.h;
  if (P.s) h = mas(P.s, u, -TR); else if (P.k) h = mas(P.k, dir(P.g[0]), -MU); else if (P.tb) h = mas(mas(P.tb, dir(P.g[1]), -ES), dir(P.g[0]), -MU);
  const s0 = mas(h, u, TR), s = mas(s0, u, P.sh || 0), J = {u, fr, cad: h, hom: s, err: 0};
  const cb = t + (P.cb || 0), cu = [Math.sin(cb * G), -Math.cos(cb * G)]; J.cue = mas(s, cu, 7); J.cab = mas(s0, cu, 19); J.cfr = [Math.cos(cb * G), Math.sin(cb * G)];
  const brazo = (b, m, e, sg) => { if (e) return [mas(s, e), m]; if (b) { const c = mas(s, dir(b[0]), BR); return [c, mas(c, dir(b[1]), AN)]; } const r = dobla(s, m, BR, AN, sg ?? -1); if (Math.abs(r[2]) > Math.abs(J.err)) J.err = r[2]; return r; };
  const pierna = (g, p, sg) => { if (g) { const k = mas(h, dir(g[0]), MU); return [k, mas(k, dir(g[1]), ES)]; } const r = dobla(h, p, MU, ES, sg ?? 1); if (Math.abs(r[2]) > Math.abs(J.err)) J.err = r[2]; return r; };
  [J.cod, J.man] = brazo(P.b, P.m, P.e, P.sg);
  [J.cod2, J.man2] = P.b2 || P.m2 ? brazo(P.b2, P.m2, P.e2, P.sg2) : [mas(J.cod, [3, -1]), mas(J.man, [3, -1])];
  [J.rod, J.tob] = pierna(P.g, P.p); [J.rod2, J.tob2] = P.g2 || P.p2 ? pierna(P.g2, P.p2) : [mas(J.rod, [4, -1]), mas(J.tob, [5, -1])];
  J.fp = P.fp || 0; J.fp2 = P.fp2 ?? J.fp; J.pie = mas(J.tob, [Math.cos(J.fp * G), Math.sin(J.fp * G)], 9);
  const md = [(h[0] + s[0]) / 2, (h[1] + s[1]) / 2]; J.ctl = mas(md, fr, -2 * (P.c || 0)); J.lum = mas(mas(md, u, -10), fr, -9 - (P.c || 0)); J.pecho = mas(mas(s, u, -12), fr, 10);
  return J;
}
/* De frente: coordenadas desde el centro (x=160); el lado izquierdo es espejo salvo sufijo 2 */
function frente(P) {
  const cx = P.x ?? 160, h = [cx + (P.h?.[0] || 0), P.h[1]], t = P.t || 0, u = [Math.sin(t * G), -Math.cos(t * G)], la = [Math.cos(t * G), Math.sin(t * G)], tl = TR * (P.tl || 1), c = mas(h, u, tl), sw = P.sw ?? 16, hw = P.hw ?? 8;
  const J = {u, la, cad: h, err: 0, cue: mas(c, u, 6), cab: mas(c, u, 18), pecho: mas(c, u, -14), lum: mas(h, u, 14)};
  [1, -1].forEach((z, i) => {
    const q = i ? '2' : '', s = mas(mas(c, la, sw * z), u, P.sh || 0), k = mas(h, la, hw * z), b = P['b' + q] || (i && P.m2 ? null : P.b), m = P['m' + q] || P.m, r = P['r' + q] || P.r, p = P['p' + q] || P.p, propio = n => i && P[n + '2'] ? 1 : z;
    J['hom' + q] = s; J['cad' + q] = i ? k : J.cad; J['ing' + q] = k;
    if (b) { const zz = propio('b'); J['cod' + q] = mas(s, [Math.sin(b[0] * G) * zz, Math.cos(b[0] * G)], BR * (P.bl || 1)); J['man' + q] = mas(J['cod' + q], [Math.sin(b[1] * G) * zz, Math.cos(b[1] * G)], AN * (P.al || 1)); }
    else { const M = [cx + m[0] * propio('m'), m[1]], e = P['e' + q] || P.e; J['man' + q] = M; J['cod' + q] = e ? [cx + e[0] * propio('e'), e[1]] : P.recto ? [(s[0] + M[0]) / 2 + z * 3, (s[1] + M[1]) / 2 + 2] : dobla(s, M, BR, AN, -z)[0]; }
    J['tob' + q] = [cx + p[0] * propio('p'), p[1]]; J['rod' + q] = r ? [cx + r[0] * propio('r'), r[1]] : dobla(k, J['tob' + q], MU, ES, z)[0];
    J['pie' + q] = mas(J['tob' + q], [z * 4, 4]);
  });
  if (P.rot) { const c = Math.cos(P.rot * G), n = Math.sin(P.rot * G), gira = ([x, y]) => [x * c - y * n, x * n + y * c]; for (const q in J) if (Array.isArray(J[q])) J[q] = q === 'u' || q === 'la' ? gira(J[q]) : mas(gira([J[q][0] - 160, J[q][1] - 194]), P.en); }
  return J;
}

/* ---------- dibujo ---------- */
let X;
const linea = (a, b, w, c, cap = 'round') => { X.beginPath(); X.lineCap = cap; X.lineWidth = w; X.strokeStyle = c; X.moveTo(...a); X.lineTo(...b); X.stroke(); };
const disco = (p, r, c) => { X.beginPath(); X.fillStyle = c; X.arc(p[0], p[1], r, 0, 7); X.fill(); };
function cono(a, b, r1, r2, c) {
  const d = Math.atan2(b[1] - a[1], b[0] - a[0]), n = [-Math.sin(d), Math.cos(d)]; X.beginPath(); X.fillStyle = c;
  X.moveTo(...mas(a, n, r1)); X.lineTo(...mas(b, n, r2)); X.lineTo(...mas(b, n, -r2)); X.lineTo(...mas(a, n, -r1)); X.fill(); disco(a, r1, c); disco(b, r2, c);
}
function pierna(k, r, t, fp, lejos) {
  const f = [Math.cos(fp * G), Math.sin(fp * G)], ab = [-f[1], f[0]], z = lejos ? COL.zapF : COL.zap, tal = mas(mas(t, f, -4), ab, 2.5), pun = mas(mas(t, f, 12), ab, 3.2);
  cono(r, t, 6, 4.2, lejos ? COL.pielF : COL.piel); cono(k, r, 9.5, 6.8, lejos ? COL.panF : COL.pan);
  cono(tal, pun, 4.2, 3, z); X.lineWidth = .8;
}
function brazo(s, c, m, lejos) { cono(c, m, 4.6, 3.6, lejos ? COL.pielF : COL.piel); cono(s, c, 6.2, 4.8, lejos ? COL.pielF : COL.piel); const q = [s[0] + (c[0] - s[0]) * .5, s[1] + (c[1] - s[1]) * .5]; cono(s, q, 6.9, 6.2, lejos ? COL.camF : COL.cam); disco(m, 4.6, lejos ? COL.pielF : COL.piel); }
function tronco(J) {
  const n = 16; for (let i = 0; i <= n; i++) { const k = i / n, a = (1 - k) * (1 - k), b = 2 * k * (1 - k), c = k * k; disco([a * J.cad[0] + b * J.ctl[0] + c * J.hom[0], a * J.cad[1] + b * J.ctl[1] + c * J.hom[1]], 9 + 2 * Math.sin(k * 2.2), k < .16 ? COL.pan : COL.cam); }
}
function cabeza(J) { cono(J.hom, J.cue, 5, 4.6, COL.piel); disco(mas(J.cab, J.cfr, -1.6), 10.4, COL.pelo); disco(mas(J.cab, J.cfr, 1.6), 9.2, COL.piel); disco(mas(J.cab, J.cfr, 11), 1.9, COL.piel); }
function figura(J, v, medio) {
  if (v === 's') {
    pierna(J.cad, J.rod2, J.tob2, J.fp2, true); brazo(J.hom, J.cod2, J.man2, true); medio(1);
    cabeza(J); tronco(J); pierna(J.cad, J.rod, J.tob, J.fp, false); medio(2); brazo(J.hom, J.cod, J.man, false); medio(3);
  } else {
    medio(1); for (const q of ['2', '']) { const z = q ? -1 : 1, t = J['tob' + q]; cono(J['rod' + q], t, 6, 4.2, COL.piel); cono(J['ing' + q], J['rod' + q], 9, 6.8, COL.pan); cono(mas(t, J.u, -1), mas(mas(t, J.la, z * 4), J.u, -5), 4, 4.4, COL.zap); }
    X.beginPath(); X.fillStyle = COL.cam; X.strokeStyle = COL.cam; X.lineJoin = 'round'; X.lineWidth = 10; X.moveTo(...J.hom); X.lineTo(...J.hom2); X.lineTo(...J.ing2); X.lineTo(...J.ing); X.closePath(); X.fill(); X.stroke(); cono(J.ing, J.ing2, 7, 7, COL.pan);
    cono(mas(J.cue, J.u, -4), J.cue, 5, 5, COL.piel); disco(mas(J.cab, J.u, 2), 10.6, COL.pelo); disco(mas(J.cab, J.u, -1.4), 9.6, COL.piel); if (!J.espalda) { disco(mas(J.cab, J.la, 3.4), 1.1, COL.pelo); disco(mas(J.cab, J.la, -3.4), 1.1, COL.pelo); }
    medio(2); for (const q of ['2', '']) brazo(J['hom' + q], J['cod' + q], J['man' + q], false); medio(3);
  }
}
/* Material. Cada pieza: [capa, función(J, P)] ; capa 0 fondo, 1 detrás del tronco, 2 delante del tronco, 3 delante de todo */
const placa = (p, r = 16) => { X.globalAlpha = .93; disco(p, r, COL.hierro); X.globalAlpha = 1; disco(p, r * .72, COL.hierro2); disco(p, r * .62, COL.hierro); disco(p, 3, '#cfd5e2'); };
const pesa = (p, a = 0, l = 9) => { const d = [Math.cos(a * G), Math.sin(a * G)]; linea(mas(p, d, -l), mas(p, d, l), 3, COL.hierro2); for (const z of [-1, 1]) linea(mas(p, d, z * l), mas(p, d, z * (l + 3)), 13, COL.hierro, 'butt'); };
const pad = (a, b, w = 9) => linea(a, b, w, COL.acol);
const pata = (x, y) => linea([x, y], [x, 199], 4, COL.hierro2, 'butt');
const torre = (x, y) => { linea([x, 200], [x, Math.min(y, 30) - 8], 7, COL.hierro2, 'butt'); disco([x, y], 6, COL.hierro); disco([x, y], 2, '#cfd5e2'); };
const Q = {
  barraMano: [[1, J => placa(J.man)], [3, J => disco(J.man, 2.6, '#cfd5e2')]],
  barraMano2: [[1, J => placa(J.man, 13)], [3, J => disco(J.man, 2.6, '#cfd5e2')]],
  barraEsp: [[1, J => placa(mas(mas(J.hom, J.fr, -8), J.u, 3), 17)], [3, J => disco(mas(mas(J.hom, J.fr, -8), J.u, 3), 3, '#cfd5e2')]],
  barraCad: [[2, J => placa(mas(J.cad, J.fr, 13), 17)], [3, J => disco(mas(J.cad, J.fr, 13), 3, '#cfd5e2')]],
  pesaCad: [[3, J => pesa(mas(J.cad, J.fr, 13), 90, 5)]],
  pesas: [[1, J => pesa(J.man2, 0, 4)], [3, J => pesa(J.man, 0, 5)]],
  pesasV: [[1, J => pesa(J.man2, 90, 4)], [3, J => pesa(J.man, 90, 5)]],
  pesaGoblet: [[3, J => pesa(mas(J.man, [4, -4]), 90, 7)]],
  lastre: [[2, J => { linea(J.cad, mas(J.cad, [6, 30]), 2, COL.cable); placa(mas(J.cad, [6, 34]), 9); }]],
  barraFija: [[0, (J, P) => { const y = P.m[1] - 6; linea([P.m[0] - 44, y], [P.m[0] - 44, 200], 5, COL.hierro2, 'butt'); linea([P.m[0] - 44, y + 1], [P.m[0], y + 5], 4, COL.hierro2); }], [3, (J, P) => disco([P.m[0], P.m[1]], 3.4, COL.hierro)]],
  bancoPlano: [[0, () => { pad([92, 155], [192, 155]); pata(106, 159); pata(180, 159); }]],
  bancoRespaldo: [[0, J => { const a = mas(J.cad, J.fr, -15); pad(mas(a, J.u, -2), mas(a, J.u, 74)); pad(mas(J.cad, [-6, 15]), mas(J.cad, [24, 13])); pata(J.cad[0] + 4, J.cad[1] + 18); linea(mas(a, J.u, 44), [J.cad[0] - 16, 199], 4, COL.hierro2); }]],
  bancoPecho: [[2, J => { const a = mas(J.cad, J.fr, 15); pad(mas(a, J.u, -2), mas(a, J.u, 44)); linea(mas(a, J.u, 26), [a[0] + 26, 199], 4, COL.hierro2); linea(mas(a, J.u, 4), [a[0] - 4, 199], 4, COL.hierro2); }]],
  bancoThrust: [[0, () => { pad([82, 164], [116, 164], 10); pata(88, 169); pata(110, 169); }]],
  asiento: [[0, J => { pad(mas(J.cad, [-12, 14]), mas(J.cad, [22, 14])); pata(J.cad[0] + 4, J.cad[1] + 18); }]],
  asientoFijo: [[0, () => { pad([118, 174], [168, 174]); pata(130, 178); pata(156, 178); }]],
  paralelas: [[1, () => { linea([126, 121], [196, 121], 4, COL.hierro2); pata(130, 121); pata(192, 121); }], [3, J => disco(J.man, 4.6, COL.piel)]],
  rueda: [[1, J => { disco(mas(J.man, [0, 1]), 12, COL.hierro); disco(mas(J.man, [0, 1]), 7, COL.hierro2); }]],
  rodillo: [[3, J => { disco(mas(J.tob, [Math.cos(J.fp * G), Math.sin(J.fp * G) - .4], 7), 6, COL.acol); }]],
  rodilloTalon: [[3, J => { const d = [J.rod[0] - J.tob[0], J.rod[1] - J.tob[1]], l = Math.hypot(...d); disco([J.tob[0] + d[1] / l * 9, J.tob[1] - d[0] / l * 9], 6, COL.acol); }]],
  predicador: [[1, J => { const d = [.707, .707], a = mas(J.hom, [-3, 14]); pad(a, mas(a, d, 48), 10); linea(mas(a, d, 26), [a[0] + 22, 199], 5, COL.hierro2); }]],
  polea: (x, y) => [[0, () => torre(x, y)], [1, J => linea([x, y], J.man, 1.6, COL.cable)]],
  agarre: [[3, J => linea(mas(J.man, [0, -6]), mas(J.man, [0, 6]), 3.5, COL.hierro)]],
  cuerda: [[3, J => { linea(J.man, mas(J.man, [-2, 9]), 3.5, '#8a6b45'); disco(mas(J.man, [-2, 10]), 3, '#8a6b45'); }]],
  /* de frente */
  fBarra: [[1, J => { const y = J.hom[1] - 2; linea([84, y], [236, y], 3.5, COL.hierro2); for (const x of [92, 228]) linea([x, y - 17], [x, y + 17], 8, COL.hierro, 'butt'); }]],
  fBarraManos: [[3, J => { const y = J.man[1], c = (J.man[0] + J.man2[0]) / 2; linea([c - 74, y], [c + 74, y], 3.5, COL.hierro2); for (const x of [c - 68, c + 68]) linea([x, y - 16], [x, y + 16], 8, COL.hierro, 'butt'); }]],
  fPesas: [[3, J => { pesa(J.man, 90, 4); pesa(J.man2, 90, 4); }]],
  fBanco: [[0, () => { X.fillStyle = COL.acol; X.beginPath(); X.roundRect(144, 22, 32, 140, 8); X.fill(); }]],
  fLandmine: [[1, J => { linea([160, 214], mas(J.man, [0, -4]), 6, COL.hierro2); }], [3, J => { disco(mas(J.man, [-3, -4]), 8, COL.hierro); disco(mas(J.man, [-3, -4]), 3, '#cfd5e2'); }]],
  fPolea: [[0, () => torre(290, 96)], [2, J => linea([290, 96], J.man, 1.6, COL.cable)], [3, J => linea(mas(J.man, [-3, -5]), mas(J.man, [-3, 5]), 4, COL.hierro)]],
  fCuerda: [[3, J => { for (const m of [J.man, J.man2]) linea(m, [160, 92], 2, '#8a6b45'); }]]
};
function cenital(P) {
  const g = (P.g || 0) * G, ro = (x, y) => [160 + x * Math.cos(g) - y * Math.sin(g), 128 + x * Math.sin(g) + y * Math.cos(g)], M = [160 + P.m[0], P.m[1]];
  torre(292, 128); linea([292, 128], M, 1.8, COL.cable);
  for (const z of [-1, 1]) { X.save(); X.translate(160 + z * 20, 136); X.fillStyle = COL.zap; X.beginPath(); X.ellipse(0, -8, 6.5, 14, z * .12, 0, 7); X.fill(); X.restore(); }
  const a = ro(-22, 0), b = ro(22, 0), J = {hom: b, hom2: a, man: M, cad: [160, 140], pecho: ro(0, -9)}; [J.cod] = dobla(b, M, BR, AN, 1); [J.cod2] = dobla(a, M, BR, AN, -1);
  brazo(a, J.cod2, M); brazo(b, J.cod, M); cono(a, b, 11, 11, COL.cam); disco(ro(0, 0), 11, COL.pelo); disco(ro(0, -9), 2.5, COL.piel); J.cab = ro(0, 0); linea(mas(M, [0, -5]), mas(M, [0, 5]), 4, COL.hierro);
  return J;
}
function huellas(P) {
  const y = 118, J = {pie: [160 + P.a, y - 34], pie2: [160 - P.a, y - 34], hom: [160 + 34, 40]};
  X.setLineDash([5, 5]); for (const z of [-1, 1]) linea([160 + z * 34, 46], [160 + z * 34, 190], 1.6, COL.hierro2); X.setLineDash([]);
  X.fillStyle = COL.hierro2; X.font = '600 13px Inter,sans-serif'; X.textAlign = 'center'; X.fillText('Ancho de los hombros', 160, 212);
  for (const z of [-1, 1]) { X.save(); X.translate(160 + z * P.a, y + 34); X.rotate(z * P.g * G); X.fillStyle = COL.pan; X.beginPath(); X.moveTo(-9, 0); X.bezierCurveTo(-11, -30, -17, -44, -13, -66); X.bezierCurveTo(-8, -84, 12, -80, 14, -62); X.bezierCurveTo(16, -40, 9, -28, 9, 0); X.bezierCurveTo(8, 12, -8, 12, -9, 0); X.fill(); linea([0, 0], [0, -92], 2, COL.marca); X.restore();
    linea([160 + z * P.a, y + 34], [160 + z * P.a, y - 58], 1.4, COL.hierro2); }
  if (P.g > 4) { X.fillStyle = COL.marca; X.font = '700 15px Inter,sans-serif'; for (const z of [-1, 1]) X.fillText(Math.round(P.g) + 'º', 160 + z * (P.a + 32), y - 52); }
  return J;
}
function escena(v, P, eq) {
  if (v === 'c') return cenital(P); if (v === 'p') return huellas(P);
  const J = v === 's' ? lado(P) : frente(P), L = (eq || []).flatMap(q => Array.isArray(q) ? q : Q[q]); J.espalda = P.espalda;
  const capa = n => { for (const [c, f] of L) if (c === n) f(J, P); }; capa(0); figura(J, v, capa); return J;
}

/* ---------- guion: cuatro partes, cada una con sus tomas ---------- */
const suave = k => .5 - Math.cos(Math.PI * k) / 2;
function guion(E) {
  const base = {v: E.v || 's', eq: E.eq, A: E.A, B: E.B}, con = o => ({...base, ...(o || {})}), out = [[], [], [], []];
  for (const [txt, at, o] of E.col) { const q = con(o), P = o?.P ? {...q.A, ...o.P} : q.A; out[0].push({dur: 3, v: q.v, eq: q.eq, txt, at, pose: () => P}); }
  const rep = (q, T, txts, extra) => { const [a, p, b, r = .5] = T, dur = a + p + b + r; return {dur, v: q.v, eq: q.eq, txts, T, ...extra, pose: t => q.sec ? (() => { const n = q.sec.length - 1, k = Math.min(t / (a + p + b), .9999) * n, i = Math.floor(k); return mezcla(q.sec[i], q.sec[i + 1], suave(k - i)); })() : mezcla(q.A, q.B, t < a ? suave(t / a) : t < a + p ? 1 : t < a + p + b ? 1 - suave((t - a - p) / b) : 0)}; };
  const grupos = l => { const g = []; for (const m of l) { const u = g.at(-1); if (u && u.o === m[2]) u.l.push(m); else g.push({o: m[2], l: [m]}); } return g; };
  for (const g of grupos(E.com)) { const q = con(g.o), n = Math.max(1, Math.ceil(g.l.length / 2)); if (q.sec || E.sec) { out[1].push(rep({...q, sec: q.sec || E.sec}, [2, 1.6, 2], g.l)); continue; } for (let i = 0; i < n; i++) out[1].push(rep(q, [1.7, .5, 1.7], g.l.slice(i * 2, i * 2 + 2))); }
  for (const g of grupos(E.exp)) { const q = con(g.o), T = g.o?.T || E.T; out[2].push(rep(q.sec || E.sec ? {...q, sec: q.sec || E.sec} : q, T, g.l, {cuenta: E.exc, sec: !!(q.sec || E.sec)})); }
  for (const [txt, at, a, b, o] of E.mal) { const q = con(o); out[3].push(rep({...q, sec: o?.sec || null, A: {...q.A, ...a}, B: {...q.B, ...(b || a)}}, o?.rap ? (E.exc === 'ida' ? [.5, .4, 1.4, .9] : [1.4, .3, .4, 1]) : [1.6, .9, 1.4, .4], [[txt, at]], {mal: true, sec: o?.sec})); }
  return out;
}
function rotulo(txt, J, at, mal, t) {
  const yb = 6 - SUBE;
  const c = mal ? COL.mal : COL.marca, p = Array.isArray(at) ? at : J[at]; X.font = '700 14px Inter,system-ui,sans-serif'; X.textAlign = 'left';
  const w = Math.min(X.measureText(txt).width + (mal ? 36 : 20), 312), y = yb; if (p) { const r = 12 + Math.sin(t * 5) * 1.6; X.beginPath(); X.lineWidth = 2.6; X.strokeStyle = '#fff'; X.arc(p[0], p[1], r + 1.6, 0, 7); X.stroke(); X.beginPath(); X.strokeStyle = c; X.arc(p[0], p[1], r, 0, 7); X.stroke(); const x0 = Math.min(Math.max(p[0], 16), w - 4), d = Math.hypot(p[0] - x0, p[1] - y - 25); if (p[1] - r > y + 27) linea([x0, y + 25], [p[0] + (x0 - p[0]) * r / d, p[1] - (p[1] - y - 25) * r / d], 1.6, c); }
  X.fillStyle = c; X.beginPath(); X.roundRect(6, y, w, 25, 8); X.fill(); X.fillStyle = '#fff'; X.textBaseline = 'middle'; if (mal) { linea([15, y + 8], [24, y + 17], 3, '#fff'); linea([24, y + 8], [15, y + 17], 3, '#fff'); } X.fillText(txt, mal ? 32 : 16, y + 13); X.textBaseline = 'alphabetic';
}
function pinta(cx, W, H, T, t) {
  X = cx; const k = W / 320; X.setTransform(k, 0, 0, k, 0, 0); X.fillStyle = COL.fondo; X.fillRect(0, 0, 320, ALTO); X.setTransform(k, 0, 0, k, 0, SUBE * k);
  if (T.v !== 'p' && T.v !== 'c' && !T.pose(0).arriba) { X.fillStyle = COL.suelo; X.fillRect(0, 200, 320, 40); }
  const J = escena(T.v, T.pose(t), T.eq); let m = T.txts ? T.txts[Math.min(T.txts.length - 1, Math.floor(t / T.dur * T.txts.length))] : [T.txt, T.at]; if (m[0]) rotulo(m[0], J, m[1], T.mal, t);
  if (T.cuenta && !T.sec) { const [a, p, b] = T.T, ida = T.cuenta === 'ida'; let s = '', n = 0; if (ida ? t < a : t >= a + p && t < a + p + b) { s = 'Frena'; n = Math.floor(ida ? t : t - a - p) + 1; } else if (p >= 1 && t >= a && t < a + p) { s = 'Aguanta'; n = Math.floor(t - a) + 1; }
    if (n) { X.fillStyle = '#ffcc00'; X.beginPath(); X.roundRect(214, 203, 100, 26, 8); X.fill(); X.fillStyle = '#1a1400'; X.textAlign = 'left'; X.font = '600 14px Inter,sans-serif'; X.fillText(s, 223, 221); X.textAlign = 'right'; X.font = '700 21px Oswald,sans-serif'; X.fillText(n, 305, 224); } }
  return J;
}

window.ANIM = {EJ: {}, Q, COL, camiseta(c, f) { COL.cam = c; COL.camF = f; }, pad, pata, disco, placa, torre, dir, punto: mas, linea: (a, b, w, c = COL.hierro2) => linea(a, b, w, c), guion, pinta, lado, frente,
  /* Reproduce en un canvas. alCambiar(parte) avisa de qué consejo se está viendo. */
  reproductor(cv, clave, alCambiar) {
    const G4 = guion(this.EJ[clave]), cx = cv.getContext('2d'); let parte = 0, i = 0, t = 0, vel = 1, fija = false, on = false, id = 0, ant = 0, ancho = 0;
    const dib = () => { const w = cv.clientWidth, d = Math.min(devicePixelRatio || 1, 3); if (!w) return; if (w !== ancho || cv.width !== Math.round(w * d)) { ancho = w; cv.width = Math.round(w * d); cv.height = Math.round(w * d * ALTO / 320); } pinta(cx, cv.width, cv.height, G4[parte][i], t); };
    const tic = n => { if (!cv.isConnected) { on = false; return; } t += Math.min(.1, (n - ant) / 1000) * vel; ant = n; if (t >= G4[parte][i].dur) { t = 0; if (++i >= G4[parte].length) { i = 0; if (!fija) { parte = (parte + 1) % 4; alCambiar(parte); } } } dib(); if (on) id = requestAnimationFrame(tic); };
    const R = {sigue() { if (!on) { on = true; ant = performance.now(); id = requestAnimationFrame(tic); } }, para() { on = false; cancelAnimationFrame(id); }, get on() { return on; }, ve(p) { fija = p != null; if (p != null) { parte = p; i = 0; t = 0; } alCambiar(parte); dib(); }, get fija() { return fija; }, lento(v) { vel = v; }};
    alCambiar(0); dib(); return R;
  }};
}
