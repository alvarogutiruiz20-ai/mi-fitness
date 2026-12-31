'use strict';
/* Mi fitness: entrenos, dieta y progreso. Sin servidores: todo se guarda en este móvil (localStorage). */
{
const CLAVE = 'fitness.v1';
const PREVIA = !!window.VISTA_PREVIA;
const MOVIL = window.Movil || null; /* puente con Android cuando la app va dentro de una APK */
/* Colores por gym: nombre, barra del móvil, iconos oscuros en la barra, sombra y color de la camiseta del muñeco. El resto, en estilo.css */
const TEMAS = {rojo: ['Rojo', '#d7262e', false, '#a81b22'], turquesa: ['Turquesa y negro', '#01bcb5', true, '#018f8a'], negro: ['Negro y amarillo', '#0d0d0d', false, '#c9a11d', '#f2cb3c']};
function tema(t) {
  const [, c, osc, f, cam = c] = TEMAS[t] || TEMAS.rojo, k = TEMAS[t] ? t : 'rojo', d = document.documentElement; if (d.dataset.tema === k) return;
  d.dataset.tema = k; document.querySelector('meta[name=theme-color]')?.setAttribute('content', c); window.ANIM?.camiseta(cam, f); try { MOVIL?.barra(c, osc); } catch (e) {}
}

/* ---------- utilidades ---------- */
const $ = i => document.getElementById(i);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'})[c]);
const clon = o => JSON.parse(JSON.stringify(o));
const num = v => { if (v === '' || v == null) return null; const n = parseFloat(String(v).replace(',', '.')); return Number.isFinite(n) ? n : null; };
const n1 = x => (Math.round(x * 100) / 100).toLocaleString('es-ES', {maximumFractionDigits: 1});
const n2 = x => (Math.round(x * 100) / 100).toLocaleString('es-ES', {maximumFractionDigits: 2, useGrouping: false});
const norm = s => String(s ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
const slug = s => norm(s).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 48) || 'x';
const nuevoId = () => 'x' + Date.now().toString(36) + Math.floor(Math.random() * 1296).toString(36);
const ymd = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const fechaDe = s => { const [a, b, c] = s.split('-').map(Number); return new Date(a, b - 1, c); };
const mas = (f, n) => { const d = fechaDe(f); d.setDate(d.getDate() + n); return ymd(d); };
const difDias = (a, b) => Math.round((fechaDe(b) - fechaDe(a)) / 864e5);
const lunes = f => mas(f, -((fechaDe(f).getDay() + 6) % 7));
const DIAS = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
const DN = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
const MES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
const fmt = f => { const d = fechaDe(f); return d.getDate() + ' ' + MES[d.getMonth()]; };
const media = v => v.reduce((a, b) => a + b, 0) / v.length;

/* ---------- datos ---------- */
const EJEMPLO = () => ({
  app: 'fitness', v: 1,
  plan: {
    a: {n: 'Día A', t: 'Gimnasio', ej: [
      {id: 'sentadilla', n: 'Sentadilla', s: 3, r: '6-8', kg: 40, u: 'kg'},
      {id: 'press-banca', n: 'Press banca', s: 3, r: '6-8', kg: 40, u: 'kg'},
      {id: 'remo-polea', n: 'Remo en polea', s: 3, r: '8-10', kg: 35, u: 'kg'}]},
    b: {n: 'Día B', t: 'Gimnasio', ej: [
      {id: 'hip-thrust', n: 'Hip thrust', s: 3, r: '8-10', kg: 40, u: 'kg'},
      {id: 'press-militar', n: 'Press militar con mancuernas', s: 3, r: '8-10', kg: 12, u: 'kg'},
      {id: 'jalon-al-pecho', n: 'Jalón al pecho', s: 3, r: '8-10', kg: 40, u: 'kg'}]},
    off: {n: 'Descanso', t: 'Descanso', off: true}
  },
  semana: ['off', 'a', 'off', 'b', 'off', 'a', 'off'],
  gyms: [{id: 'gym', n: 'Mi gym'}],
  dieta: {comidas: []},
  cfg: {gym: 'gym', perfil: ''},
  ses: {}, dias: {}, pesos: {}, comido: {}, cambiosDieta: [], tec: {}
});

const OBJ = o => (o && typeof o === 'object' && !Array.isArray(o)) ? o : {};
const ARR = a => Array.isArray(a) ? a : [];
const TXT = (s, n = 300) => typeof s === 'string' || typeof s === 'number' ? String(s).slice(0, n) : '';
const ID = s => /^[a-zA-Z0-9_-]{1,64}$/.test(s) && !['__proto__', 'constructor', 'prototype'].includes(s);
const FE = f => /^\d{4}-\d{2}-\d{2}$/.test(f) && ymd(fechaDe(f)) === f;
const UN = u => u === 'kg' || u === '+kg' ? u : null;

function limpiaEj(e, conSub = true) {
  e = OBJ(e);
  const o = {id: ID(e.id) ? e.id : slug(e.n), n: TXT(e.n, 120) || 'Ejercicio', s: Math.min(20, Math.max(1, Math.round(num(e.s)) || 3)), r: TXT(e.r, 60), kg: num(e.kg), u: UN(e.u)};
  if (e.rep === 'seg') o.rep = 'seg';
  if (e.nota) o.nota = TXT(e.nota);
  if (TXT(e.d).trim()) o.d = TXT(e.d, 40);
  if (num(e.inc) > 0) o.inc = num(e.inc);
  if (e.ap) { o.ap = true; o.apKg = num(e.apKg); o.apR = num(e.apR); }
  if (conSub && e.sub) { o.sub = {}; for (const [g, x] of Object.entries(OBJ(e.sub))) if (ID(g)) o.sub[g] = limpiaEj(x, false); }
  return o;
}
function limpiaSet(x) { x = OBJ(x); const o = {ok: !!x.ok}; if (num(x.kg) != null) o.kg = num(x.kg); if (num(x.reps) != null) o.reps = num(x.reps); return o; }
function limpiaComidas(cs) {
  return ARR(cs).map(c => { c = OBJ(c); return {id: c.id && ID(c.id) ? c.id : nuevoId(), n: TXT(c.n, 80) || 'Comida', items: ARR(c.items).map(i => {
    i = OBJ(i); const o = {id: ID(i.id) ? i.id : nuevoId(), n: TXT(i.n, 160) || 'Alimento', g: num(i.g), u: TXT(i.u, 20), c: ['entreno', 'descanso'].includes(i.c) ? i.c : 'siempre'};
    if (i.max != null && num(i.max) != null) o.max = num(i.max);
    if (i.finde) o.finde = true; if (i.olla) o.olla = true; return o; })}; });
}
/* Revisa cualquier dato que entra (copia, archivo o lo guardado) y tira lo que no encaja. */
function limpia(o) {
  o = OBJ(o);
  if (o.app !== 'fitness' || !o.plan) throw new Error('Esto no es una copia de esta app.');
  const S = {app: 'fitness', v: 1, plan: {}};
  for (const [k, p0] of Object.entries(OBJ(o.plan))) {
    if (!ID(k)) continue; const p = OBJ(p0);
    const q = S.plan[k] = {n: TXT(p.n, 40) || k, t: TXT(p.t, 80)};
    if (p.off) q.off = true; else if (p.clase) q.clase = true; else q.ej = ARR(p.ej).map(e => limpiaEj(e));
    if (p.bike) q.bike = true; if (p.casa) q.casa = true;
  }
  if (!Object.values(S.plan).some(p => p.off)) S.plan.off = {n: 'Descanso', t: 'Descanso', off: true};
  const off = Object.keys(S.plan).find(k => S.plan[k].off);
  S.semana = Array.from({length: 7}, (_, i) => S.plan[ARR(o.semana)[i]] ? o.semana[i] : off);
  S.gyms = ARR(o.gyms).filter(g => g && ID(g.id)).map(g => ({id: g.id, n: TXT(g.n, 40) || 'Gym', ...(TEMAS[g.tema] ? {tema: g.tema} : {}), ...(TXT(g.cardio, 40).trim() ? {cardio: TXT(g.cardio, 40)} : {})}));
  if (!S.gyms.length) S.gyms = [{id: 'gym', n: 'Mi gym'}];
  const c = OBJ(o.cfg), p = OBJ(c.peso);
  S.cfg = {gym: S.gyms.some(g => g.id === c.gym) ? c.gym : S.gyms[0].id, perfil: TXT(c.perfil, 8000), copia: num(c.copia), inicio: num(c.inicio) || Date.now()};
  if (num(p.min) != null && num(p.max) != null) S.cfg.peso = {min: num(p.min), max: num(p.max)};
  if (FE(c.arrozAt)) S.cfg.arrozAt = c.arrozAt;
  if (c.ajuste) S.cfg.ajuste = num(c.ajuste);
  const d = OBJ(o.dieta), es = OBJ(d.escalera), ca = OBJ(d.cambios);
  S.dieta = {comidas: limpiaComidas(d.comidas), finde: !!d.finde, notas: ARR(d.notas).map(x => TXT(x)), cambios: {
    carbo: ARR(ca.carbo).filter(x => num(x?.x)).map(x => ({n: TXT(x.n, 60), x: num(x.x)})), prote: ARR(ca.prote).map(x => TXT(x))}};
  if (ID(es.cena) && ID(es.comida)) S.dieta.escalera = {cena: es.cena, comida: es.comida, pasos: ARR(es.pasos).filter(x => num(x?.[0]) && num(x?.[1])).map(x => [num(x[0]), num(x[1])])};
  S.dias = {}; for (const [f, k] of Object.entries(OBJ(o.dias))) if (FE(f) && S.plan[k]) S.dias[f] = k;
  S.ses = {};
  for (const [f, s0] of Object.entries(OBJ(o.ses))) {
    if (!FE(f)) continue; const s = OBJ(s0), q = S.ses[f] = {fecha: f, dia: ID(s.dia) ? s.dia : off, ej: {}, nota: TXT(s.nota, 5000), hecho: !!s.hecho};
    if (ID(s.gym)) q.gym = s.gym; if (num(s.bike)) q.bike = num(s.bike); if (s.diaN) q.diaN = TXT(s.diaN, 40);
    for (const [id, e0] of Object.entries(OBJ(s.ej))) { if (!ID(id)) continue; const e = OBJ(e0), z = q.ej[id] = {sets: ARR(e.sets).slice(0, 40).map(limpiaSet)};
      if (e.cal) z.cal = limpiaSet(e.cal); if (e.n) { z.n = TXT(e.n, 120); z.u = UN(e.u); if (e.rep === 'seg') z.rep = 'seg'; } }
    for (const [id, e] of Object.entries(OBJ(s.swap))) if (ID(id)) (q.swap ||= {})[id] = limpiaEj(e, false);
    for (const [id, e] of Object.entries(OBJ(s.sug))) if (ID(id) && num(e?.kg) != null) (q.sug ||= {})[id] = {kg: num(e.kg), reps: num(e.reps)};
  }
  S.pesos = {}; for (const [f, x] of Object.entries(OBJ(o.pesos))) { const k = num(typeof x === 'object' ? x?.kg : x); if (FE(f) && k > 0) S.pesos[f] = k; }
  S.comido = {}; for (const [f, m] of Object.entries(OBJ(o.comido))) if (FE(f)) { S.comido[f] = {}; for (const i in OBJ(m)) if (ID(i) && m[i]) S.comido[f][i] = 1; }
  S.tec = {}; for (const [id, t] of Object.entries(OBJ(o.tec))) if (ID(id) && typeof t === 'string') S.tec[id] = t.slice(0, 3000);
  S.cambiosDieta = ARR(o.cambiosDieta).filter(x => FE(x?.f)).map(x => ({f: x.f, t: TXT(x.t)}));
  return S;
}

let S = null, hoy = ymd(new Date()), sel = hoy, tab = 'entreno', dietaTodo = false, cocido = '', exSel = '', falloGuardar = false, dañado = null;
try { const t = localStorage.getItem(CLAVE) || MOVIL?.lee(); if (t) { try { S = limpia(JSON.parse(t)); } catch (e) { dañado = t; } } } catch (e) { falloGuardar = true; }
if (!S && window.DATOS_PREVIA) S = limpia(window.DATOS_PREVIA);

let pedido = false;
function guardar() {
  try { const t = JSON.stringify(S); localStorage.setItem(CLAVE, t); falloGuardar = false; MOVIL?.espejo(t); }
  catch (e) { if (!falloGuardar) toast('No se ha podido guardar en este móvil. Haz una copia de seguridad.'); falloGuardar = true; }
  if (!pedido) { pedido = true; navigator.storage?.persist?.().catch(() => {}); }
}
/* Cambia algo y ofrece deshacerlo. */
function accion(txt, fn) { const antes = JSON.stringify(S); fn(); guardar(); pinta(); toast(txt, antes); }

let tt = 0, deshacer = null;
function toast(txt, antes = null) {
  clearTimeout(tt); deshacer = antes;
  $('toast').innerHTML = `<span>${esc(txt)}</span>${antes ? '<button data-a="deshacer">Deshacer</button>' : ''}`;
  $('toast').hidden = false; tt = setTimeout(cierraToast, antes ? 8000 : 5000);
}
function cierraToast() { clearTimeout(tt); $('toast').hidden = true; deshacer = null; }

/* ---------- lógica de entreno ---------- */
const okSets = (f, id) => (S.ses[f]?.ej?.[id]?.sets || []).filter(x => x.ok);
const hayTrabajo = s => !!s && (s.hecho || !!s.bike || Object.values(s.ej || {}).some(e => (e.sets || []).some(x => x.ok)));
function diaDe(f) {
  const s = S.ses[f];
  if (hayTrabajo(s) && S.plan[s.dia]) return s.dia;
  const k = S.dias[f] || s?.dia; return S.plan[k] ? k : S.semana[fechaDe(f).getDay()];
}
/* Un día ya entrenado recuerda su gym; los demás usan el que esté elegido. */
const gymDe = f => hayTrabajo(S.ses[f]) && S.gyms.some(g => g.id === S.ses[f].gym) ? S.ses[f].gym : S.cfg.gym;
const cardioDe = id => S.gyms.find(g => g.id === id)?.cardio || 'Air bike';
const nomGym = id => S.gyms.find(g => g.id === id)?.n || '';
/* Sesión para escribir: se crea la primera vez que se apunta algo. */
function sesion(f) { const k = diaDe(f); const s = S.ses[f] ||= {fecha: f, dia: k, ej: {}, nota: '', hecho: false}; s.dia = k; s.diaN = S.plan[k].n; if (!s.gym || !hayTrabajo(s)) s.gym = S.cfg.gym; return s; }

function ejsDe(f) {
  const p = S.plan[diaDe(f)]; if (!p?.ej) return [];
  const s = S.ses[f], g = gymDe(f);
  const out = p.ej.map(e => { const h = s?.swap?.[e.id], b = !p.casa && e.sub?.[g]; return {x: h || b || e, e, tipo: h ? 'hoy' : b ? 'gym' : ''}; });
  for (const id in s?.ej || {}) if (okSets(f, id).length && !out.some(o => o.x.id === id)) out.push({x: {...defDe(id), s: s.ej[id].sets.length, r: ''}, e: null, tipo: 'extra'});
  return out;
}
/* Todos los ejercicios conocidos: rutina, sustitutos y los que solo están en el historial. */
function todos() {
  const m = new Map(), pon = e => { if (!m.has(e.id)) m.set(e.id, e); };
  for (const p of Object.values(S.plan)) (p.ej || []).forEach(pon);
  for (const p of Object.values(S.plan)) for (const e of p.ej || []) Object.values(e.sub || {}).forEach(pon);
  for (const f of Object.keys(S.ses).sort().reverse()) { const s = S.ses[f]; Object.values(s.swap || {}).forEach(pon);
    for (const [id, e] of Object.entries(s.ej)) if (okSets(f, id).length) pon({id, n: e.n || id, u: e.u ?? (e.sets.some(x => x.kg != null) ? 'kg' : null), rep: e.rep}); }
  return m;
}
const defDe = id => todos().get(id) || {id, n: id, u: null};
function ultima(id, antes) {
  for (const f of Object.keys(S.ses).sort().reverse()) if (f < antes) { const st = okSets(f, id); if (st.length) return {f, sets: st, gym: S.ses[f].gym}; }
  return null;
}
function ultimoCal(id, antes) {
  for (const f of Object.keys(S.ses).sort().reverse()) if (f < antes) { const c = S.ses[f].ej[id]?.cal; if (c?.ok) return c; }
  return null;
}
const subida = x => x.inc || (x.u === '+kg' || (x.kg ?? 0) >= 20 ? 2.5 : 1);
function rango(r) { const m = String(r).match(/(\d+)\s*(?:-|–|a)\s*(\d+)/); if (m) return [+m[1], +m[2]]; const u = String(r).match(/^\s*(\d+)/); return u ? [+u[1], +u[1]] : null; }
/* Descanso: si escribe solo números, pone la unidad (hasta 10 son minutos; más, segundos). */
const descanso = t => { t = String(t).trim(); const m = t.match(/^\d+(?:[.,]\d+)?(?:\s*(?:-|a|y)\s*(\d+(?:[.,]\d+)?))?$/i); return m ? `${t} ${num(m[1] ?? t) <= 10 ? 'min' : 's'}` : t; };
/* Propone subir si la última vez salieron todas las series con las repeticiones altas. */
function sugiere(x, f) {
  const l = ultima(x.id, f), r = rango(x.r);
  if (!l || !r || l.sets.length < x.s || !l.sets.every(s => (s.reps ?? 0) >= r[1])) return null;
  if (!x.u) return {txt: `Última vez: todas en ${r[1]}. Añade alguna repetición o hazlo un poco más difícil.`};
  if (l.sets.some(s => s.kg == null)) return null;
  const b = Math.min(...l.sets.map(s => s.kg));
  return {kg: Math.round((b + subida({...x, kg: b})) * 100) / 100, reps: r[0], tope: r[1]};
}
function mejorAntes(id, f) { let m = null; for (const g in S.ses) if (g < f) for (const x of okSets(g, id)) if (x.kg != null && (m == null || x.kg > m)) m = x.kg; return m; }
const kgTxt = (x, k) => (x.u === '+kg' ? '+' : '') + n2(k) + ' kg';

/* Alternativas por tipo de ejercicio */
const ALT = [
  [/hip thrust|gluteo|pull.?through/, ['Hip thrust a una pierna con mancuerna|kg|10-12', 'Puente de glúteo en el suelo con peso|kg|12-15', 'Pull-through en polea|kg|10-12', 'Patada de glúteo en polea|kg|10-12']],
  [/pallof|antirrot|landmine/, ['Pallof press|kg|10-12 por lado', 'Pallof press con goma||10-12 por lado', 'Plancha lateral|seg|30-40 por lado', 'Bird dog||10-12 por lado']],
  [/dragon|rueda|crunch|l-?sit|abdom|plancha|elevacion(es)? de piernas/, ['Rueda abdominal||8-12', 'Crunch en polea|kg|10-12', 'Elevación de piernas colgado||8-12', 'Dead bug||10-12 por lado', 'Plancha|seg|30-45']],
  [/ext\w* (de )?cuadriceps/, ['Prensa a una pierna|kg|10-12', 'Sentadilla goblet con talones elevados|kg|10-12', 'Extensión de cuádriceps a dos piernas|kg|10-12', 'Sentadilla isométrica en pared|seg|30-45']],
  [/sentadilla|prensa|hack/, ['Sentadilla con cinturón en máquina|kg|8-10', 'Sentadilla búlgara con mancuernas|kg|8-10 por pierna|14|Apunta lo que pesa cada mancuerna', 'Sentadilla goblet|kg|8-10', 'Sentadilla en multipower|kg|6-8', 'Sentadilla hack en máquina|kg|8-10', 'Prensa a una pierna|kg|8-10']],
  [/femoral|muerto|rumano|hiperext/, ['Peso muerto rumano con mancuernas|kg|8-10', 'Curl femoral tumbado|kg|10-12', 'Curl femoral sentado|kg|10-12', 'Hiperextensiones||10-12']],
  [/dominada|jalon/, ['Jalón al pecho|kg|8-10', 'Jalón con agarre neutro|kg|8-10', 'Dominada sin lastre||6-10', 'Dominada asistida||6-10']],
  [/face ?pull|pajaro|posterior/, ['Pájaros con mancuernas|kg|12-15', 'Face pull en polea|kg|12-15', 'Pájaros en máquina|kg|12-15', 'Face pull con goma||15-20']],
  [/remo/, ['Remo en polea sentado con barra larga|kg|8-10', 'Remo en máquina con pecho apoyado|kg|8-10', 'Remo con mancuernas en banco inclinado|kg|8-10', 'Remo a una mano con mancuerna|kg|8-10']],
  [/inclinad/, ['Press inclinado con mancuernas|kg|8-10', 'Press inclinado en multipower|kg|8-10', 'Press inclinado en máquina|kg|8-10', 'Flexiones con pies elevados||8-15']],
  [/militar|hombro/, ['Press de hombro en máquina|kg|8-10', 'Press militar con mancuernas sentado|kg|8-10', 'Press landmine a una mano|kg|8-10']],
  [/frances|triceps|encima de la cabeza/, ['Extensión de tríceps en polea con barra|kg|10-12', 'Extensión de tríceps en polea con cuerda|kg|10-12', 'Press francés con mancuernas|kg|8-10', 'Flexiones cerradas||8-15']],
  [/banca|pecho|fondos|flexion/, ['Press banca con mancuernas|kg|8-10', 'Press de pecho en máquina|kg|8-10', 'Fondos en máquina|kg|8-10', 'Flexiones con lastre|+kg|8-12']],
  [/lateral/, ['Elevación lateral en polea|kg|12-15', 'Elevación lateral en máquina|kg|12-15', 'Elevación lateral con mancuernas|kg|12-15']],
  [/antebrazo/, ['Curl de antebrazo con barra|kg|15-20', 'Paseo del granjero|seg|30-40', 'Colgarse de la barra|seg|30-40']],
  [/curl|biceps|predicador/, ['Curl con mancuernas|kg|8-12', 'Curl martillo|kg|8-12', 'Curl en polea|kg|10-12', 'Curl con barra Z|kg|8-10']]
];
function creaAlt(n, base, u = base.u, r = base.r, kg = null, nota = '') {
  const ya = [...todos().values()].find(e => norm(e.n) === norm(n));
  const o = {id: ya?.id || slug(n), n, s: base.s, r, kg: ya?.kg ?? kg, u: u === 'seg' ? null : u};
  if (u === 'seg' || (u === base.u && base.rep === 'seg')) o.rep = 'seg';
  if (nota) o.nota = nota;
  if (ya) { if (ya.nota) o.nota = ya.nota; if (ya.inc) o.inc = ya.inc; }
  return o;
}
function alternativas(base, usados) {
  const g = ALT.find(([re]) => re.test(norm(base.n))); if (!g) return [];
  return g[1].map(t => { const [n, u, r, kg, nota] = t.split('|'); return creaAlt(n, base, u || null, r, num(kg), nota); }).filter(a => !usados.includes(a.id) && norm(a.n) !== norm(base.n)).slice(0, 6);
}

/* Consejo de técnica: el que haya escrito la persona o, si no, el de tecnica.js */
const ROT = ['Colocación', 'Cómo se hace', 'Para exprimirlo', 'Evita'];
/* En casa (gym «casa» o día de casa) se busca antes la versión con «(casa)». */
const enCasa = () => !!S && (!!S.plan[diaDe(sel)]?.casa || gymDe(sel) === 'casa');
const tecFila = x => { const n = norm(x.n) + (enCasa() ? ' (casa)' : ''); return (window.TECNICA || []).find(([re]) => re.test(n)); };
function tecBase(x) { const t = tecFila(x); return t ? t[1].map((l, i) => `${ROT[i]}: ${l}`).join('\n') : ''; }
const tecDe = x => S.tec[x.id] ?? tecBase(x);
const tecHtml = t => t.split('\n').filter(l => l.trim()).map(l => { const m = l.match(/^([^:]{2,24}):\s+(.+)$/); return `<p>${m ? `<b>${esc(m[1])}.</b> ${esc(m[2])}` : esc(l)}</p>`; }).join('');

/* ---------- dieta y peso ---------- */
const itemDe = id => S.dieta.comidas.flatMap(c => c.items).find(i => i.id === id);
const cant = i => (i.g == null ? '' : n2(i.g) + (i.max != null ? '-' + n2(i.max) : '') + (i.u ? ' ' + i.u : ''));
const esFinde = f => [0, 6].includes(fechaDe(f).getDay());
const esEntreno = f => !S.plan[diaDe(f)].off;
function comidasDe(f, todo = false) {
  const c = esEntreno(f) ? 'entreno' : 'descanso', soloF = S.dieta.finde && esFinde(f) && !todo;
  return S.dieta.comidas.map(m => ({...m, items: m.items.filter(i => (i.c === 'siempre' || i.c === c) && (!soloF || i.finde))})).filter(m => m.items.length);
}
function semanasPeso(minimo = 1) {
  const m = {}; for (const f of Object.keys(S.pesos).sort()) (m[lunes(f)] ||= []).push(S.pesos[f]);
  return Object.entries(m).filter(([, v]) => v.length >= minimo).map(([x, v]) => ({x, y: media(v), n: v.length}));
}
function consejo() {
  const b = S.cfg.peso, e = S.dieta.escalera; if (!b || !e) return null;
  const espera = S.cfg.arrozAt ? 14 - difDias(S.cfg.arrozAt, hoy) : 0;
  if (espera > 0) return {k: 'igual', t: 'Sigue igual por ahora', d: `Cambiaste el arroz el ${fmt(S.cfg.arrozAt)}. ${espera === 1 ? 'Falta 1 día' : `Faltan ${espera} días`} para volver a valorarlo.`};
  const w = semanasPeso(2), u = w.at(-1), est = semanasPeso().find(x => x.x === lunes(hoy))?.n || 0;
  const pide = {k: 'datos', t: 'Faltan pesadas', d: `Pésate en ayunas al menos 2 días por semana. Esta semana llevas ${est}.`};
  if (!u || difDias(u.x, hoy) > 20) return pide;
  const ant = w.slice(0, -1).filter(x => !S.cfg.arrozAt || x.x >= lunes(S.cfg.arrozAt)).map(x => ({...x, h: difDias(x.x, u.x) / 7})).filter(x => x.h <= 3);
  const p = ant.find(x => x.h === 2) || ant.find(x => x.h === 3) || ant.find(x => x.h === 1);
  const rg = `${n1(b.min)}-${n1(b.max)} kg`;
  if (!p) return {...pide, d: `Media de la semana: ${n1(u.y)} kg. Con otra semana de pesadas ya puedo compararla.`};
  const r2 = x => Math.round(x * 100) / 100, m = r2(u.y), rit = r2((u.y - p.y) / p.h), tend = p.h >= 2;
  const dato = `Media ${n1(m)} kg, ${rit > 0 ? '+' : ''}${n2(rit)} kg por semana. Tu rango: ${rg}.`;
  let k = 'igual';
  if ((m < b.min && r2(p.y) < b.min && rit <= .05) || (tend && rit < -.25 && m <= b.max)) k = 'sube';
  else if ((m > b.max && r2(p.y) > b.max && rit >= -.05) || (tend && rit > .2 && m >= b.min)) k = 'baja';
  if (k === 'igual') return {k, t: 'Sigue igual', d: dato};
  const c = itemDe(e.cena), a = itemDe(e.comida), i = e.pasos.findIndex(x => x[0] === c?.g && x[1] === a?.g), sig = i < 0 ? null : e.pasos[i + (k === 'sube' ? 1 : -1)];
  const t = k === 'sube' ? 'Sube el arroz' : 'Baja el arroz';
  if (!sig) return {k, t, d: dato + (i < 0 ? ` Cambia unos 30 g en una comida.` : ' Ya estás en el último paso previsto: exporta tus datos y pide que te revisen la dieta.')};
  return {k, t, d: `${dato} ${sig[0] !== c.g ? `Cena: de ${n2(c.g)} a ${n2(sig[0])} g.` : ''}${sig[1] !== a.g ? ` Comida: de ${n2(a.g)} a ${n2(sig[1])} g.` : ''}`, sig};
}

/* ---------- pintar ---------- */
const ICO = {
  entreno: '<path d="M6 8v8M3 10v4M18 8v8M21 10v4M6 12h12"/>', dieta: '<path d="M4 12h16a8 8 0 0 1-16 0zM9 8c0-2 2-2 2-4M14 8c0-2 2-2 2-4"/>',
  progreso: '<path d="M4 19h16M5 15l5-5 3 3 6-7"/>', ajustes: '<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>'};
const NOM = {entreno: 'Entreno', dieta: 'Dieta', progreso: 'Progreso', ajustes: 'Ajustes'};

function pinta() {
  const act = document.activeElement?.id;
  $('nav').hidden = !S;
  if (!S) { bienvenida(); return; }
  cabecera();
  $('nav').innerHTML = Object.keys(NOM).map(k => `<button id="nav-${k}" data-a="tab" data-v="${k}"${k === tab ? ' aria-current="page"' : ''}><svg viewBox="0 0 24 24" aria-hidden="true">${ICO[k]}</svg>${NOM[k]}</button>`).join('');
  ({entreno: vEntreno, dieta: vDieta, progreso: vProgreso, ajustes: vAjustes})[tab]();
  if (act && act !== document.activeElement?.id && !$('dlg').open) $(act)?.focus({preventScroll: true});
}
function cabecera() {
  tema(S.gyms.find(g => g.id === (tab === 'entreno' ? gymDe(sel) : S.cfg.gym))?.tema);
  let h = `<div class="top"><h1>Mi fitness</h1><select id="gymSel" aria-label="Gym">${S.gyms.map(g => `<option value="${esc(g.id)}"${g.id === (tab === 'entreno' ? gymDe(sel) : S.cfg.gym) ? ' selected' : ''}>${esc(g.n)}</option>`).join('')}</select></div>`;
  if (tab === 'entreno' || tab === 'dieta') h += '<div class="week">' + Array.from({length: 7}, (_, i) => {
    const f = mas(lunes(sel), i), d = fechaDe(f).getDay(), p = S.plan[diaDe(f)];
    return `<button id="w-${i}" data-a="dia" data-v="${f}" class="${f === sel ? 'sel' : ''} ${f === hoy ? 'hoy' : ''}" aria-label="${DIAS[d]}, ${esc(p.n)}"${f === sel ? ' aria-current="date"' : ''}><b>${DN[d]}</b>${p.off ? 'Libre' : esc(p.n)}${hayTrabajo(S.ses[f]) ? '<i></i>' : ''}</button>`; }).join('') + '</div>';
  $('cab').innerHTML = h;
}
function bienvenida() {
  $('cab').innerHTML = '<div class="top"><h1>Mi fitness</h1></div>';
  if (window.INICIAL && !dañado) {
    $('v').innerHTML = `<h2>Trae tus entrenos</h2><p style="margin:8px 0 12px">Para no perder lo que ya tienes apuntado:</p>
    <ol style="margin:0 0 16px;padding-left:22px;display:grid;gap:6px"><li>Abre la app anterior y entra en <b>Ajustes</b>.</li><li>Toca <b>Hacer copia</b> y guarda el archivo en el móvil.</li><li>Vuelve aquí, toca <b>Traer mis datos</b> y elige ese archivo.</li></ol>
    <div class="row ig"><button class="pri" data-a="restaurar">Traer mis datos</button><button data-a="inicial">Empezar sin historial</button></div>
    <p class="mut peq" style="margin-top:12px">En los dos casos ya vienen dentro la rutina, la dieta, los consejos y los vídeos.</p>`;
    return;
  }
  $('v').innerHTML = `<h2>${dañado ? 'No puedo leer tus datos' : 'Empieza con tus datos'}</h2>
  <p style="margin:8px 0 16px">${dañado ? 'Lo guardado en este móvil está dañado. Restaura tu última copia.' : 'Carga el archivo con tu rutina, tu dieta y tu historial. Se queda en este móvil y no se envía a ningún sitio.'}</p>
  <div class="row ig"><button class="pri" data-a="restaurar">Cargar mis datos</button>${dañado ? '<button data-a="bajaDañado">Descargar lo dañado</button>' : '<button data-a="ejemplo">Probar con un ejemplo</button>'}</div>
  <p class="mut peq" style="margin-top:20px">En iPhone, añade antes la app a la pantalla de inicio y carga los datos desde ese icono: Safari y la app no comparten lo guardado.</p>`;
}
function avisoCopia() {
  if (PREVIA) return '<div class="aviso"><span><b>Vista previa.</b> Toca lo que quieras: lo que apuntes aquí no pasa a la app definitiva.</span></div>';
  if (falloGuardar) return '<div class="aviso baja"><span><b>No se está guardando.</b> Este navegador no deja guardar datos o está lleno. Haz una copia ya.</span><button data-a="copia">Hacer copia</button></div>';
  const d = Math.floor((Date.now() - (S.cfg.copia || S.cfg.inicio)) / 864e5);
  return d >= 30 ? `<div class="aviso baja"><span><b>${S.cfg.copia ? `Llevas ${d} días sin hacer copia.` : 'Aún no has hecho ninguna copia.'}</b> Si pierdes el móvil, pierdes tus datos.</span><button data-a="copia">Hacer copia</button></div>` : '';
}

function vEntreno() {
  const k = diaDe(sel), p = S.plan[k], s = S.ses[sel], d = fechaDe(sel).getDay();
  let h = avisoCopia() + `<div class="dayhead"><div><h2>${esc(p.n)}</h2><p class="mut">${DIAS[d]} ${fmt(sel)}${sel === hoy ? ' (hoy)' : ''} · ${p.ej && !p.casa && enCasa() ? 'En casa' : esc(p.t)}</p></div><button data-a="semana">Mover días</button></div>`;
  if (sel < lunes(hoy)) h += '<p style="margin-bottom:12px"><button data-a="dia" data-v="' + hoy + '">Volver a hoy</button></p>';
  if (p.off || p.clase) h += `<div class="big"><label class="chk"><input type="checkbox" id="hecho"${s?.hecho ? ' checked' : ''}> ${p.off ? 'Descanso cumplido' : 'Clase hecha'}</label></div>`;
  else {
    h += '<p class="mut peq" style="margin-bottom:12px"><b>RPE 8:</b> termina cada serie con unas 2 repeticiones en recámara.</p>';
    h += ejsDe(sel).map((o, i) => tarjeta(o, i)).join('') + `<button class="add" data-a="nuevo" style="margin:0 0 16px">+ Añadir ejercicio</button>`;
    if (p.bike) h += `<div class="bike" id="bike"><h3>${esc(cardioDe(gymDe(sel)))}</h3><p>20 s fuerte, 40 s suave. RPE 8.${s?.bike ? ` Hecho: ${s.bike} rondas.` : ''}</p>
      <div class="clock"><b id="bT">0:20</b><span id="bF">Listo</span><span id="bR"></span></div>
      <div class="row"><select id="bN" aria-label="Rondas"${bici ? ' disabled' : ''}>${[6, 7, 8].map(x => `<option value="${x}"${x === (bici?.n || biciN) ? ' selected' : ''}>${x} minutos</option>`).join('')}</select><button data-a="bici" id="bGo">${bici ? 'Parar' : 'Empezar'}</button></div></div>`;
  }
  h += `<div class="bloque"><h3>Notas del día</h3><textarea id="nota" aria-label="Notas del día" placeholder="Cómo te has sentido, molestias, técnicas de clase…">${esc(s?.nota)}</textarea></div>`;
  $('v').innerHTML = h; biciPinta();
}
function valores(x, i) {
  const st = S.ses[sel]?.ej[x.id]?.sets || [], g = S.ses[sel]?.sug?.[x.id], l = ultima(x.id, sel), a = l && (l.sets[i] || l.sets.at(-1));
  let kg = null; for (let j = i - 1; j >= 0 && kg == null; j--) kg = st[j]?.kg ?? null;
  return {kg: kg ?? g?.kg ?? a?.kg ?? x.kg, reps: (g?.reps) ?? a?.reps ?? (x.rep === 'seg' ? rango(x.r)?.[0] ?? null : rango(x.r)?.[0] ?? null)};
}
function fila(x, i, v, ph) {
  const c = i === 'c', id = `${x.id}-${i}`, q = c ? 'calentamiento' : 'serie ' + (i + 1);
  return `<div class="set${x.u ? '' : ' nokg'}${c ? ' cal' : ''}${v.ok ? ' done' : ''}"><span${c ? ' title="Calentamiento"' : ''}>${c ? 'C' : i + 1}</span>` +
    (x.u ? `<div class="kg"><button data-a="mm" data-e="${esc(x.id)}" data-i="${i}" data-v="-1" id="m-${id}" aria-label="Menos peso, ${q}">−</button><input id="k-${id}" data-e="${esc(x.id)}" data-i="${i}" data-k="kg" inputmode="decimal" autocomplete="off" value="${v.kg == null ? '' : n2(v.kg)}" placeholder="${ph.kg == null ? '' : n2(ph.kg)}" aria-label="Kilos, ${q}"><button data-a="mm" data-e="${esc(x.id)}" data-i="${i}" data-v="1" id="p-${id}" aria-label="Más peso, ${q}">+</button></div>` : '') +
    `<input id="r-${id}" data-e="${esc(x.id)}" data-i="${i}" data-k="reps" inputmode="numeric" autocomplete="off" value="${v.reps ?? ''}" placeholder="${ph.reps ?? ''}" aria-label="${x.rep === 'seg' ? 'Segundos' : 'Repeticiones'}, ${q}"><button class="ok" id="o-${id}" data-a="ok" data-e="${esc(x.id)}" data-i="${i}" aria-pressed="${!!v.ok}" aria-label="Hecho, ${q}">✓</button></div>`;
}
function tarjeta({x, e, tipo}, i) {
  const s = S.ses[sel], z = s?.ej[x.id] || {sets: []}, l = ultima(x.id, sel), n = Math.max(x.s, z.sets.length), alguna = z.sets.some(q => q.ok);
  const top = mejorAntes(x.id, sel), rec = x.u && top != null && z.sets.some(q => q.ok && q.kg > top);
  const casa = S.plan[diaDe(sel)].casa;
  const info = l ? `Última (${fmt(l.f)}${l.gym && !casa && l.gym !== gymDe(sel) && nomGym(l.gym) ? ', ' + esc(nomGym(l.gym)) : ''}): <i>${l.sets.map(q => (x.u ? (x.u === '+kg' ? '+' : '') + (q.kg == null ? '-' : n2(q.kg)) + '×' : '') + (q.reps ?? '-')).join(', ')}</i>` : x.kg != null ? `Peso de partida: <i>${kgTxt(x, x.kg)}</i>` : x.u ? 'Primera vez: apunta el peso que uses' : '';
  const por = tipo === 'hoy' ? `Solo hoy, en vez de ${esc(e.n)}` : tipo === 'gym' ? x.id === e.id || enCasa() ? '' : `En ${esc(nomGym(gymDe(sel)))}, en vez de ${esc(e.n)}` : tipo === 'extra' ? 'Apuntado antes de cambiar la rutina' : '';
  const g = alguna || tipo === 'extra' ? null : sugiere(x, sel), ac = s?.sug?.[x.id];
  const sug = !g ? '' : ac ? `<div class="sug"><span>Hoy toca <b>${kgTxt(x, ac.kg)}</b></span><button data-a="sugNo" data-v="${esc(x.id)}">Quitar</button></div>`
    : g.txt ? `<div class="sug"><span>${g.txt}</span></div>` : `<div class="sug"><span>Hiciste todas las series a ${g.tope}. Si te sobraban 2, sube.</span><button data-a="sugSi" data-v="${esc(x.id)}" data-kg="${g.kg}" data-r="${g.reps}">Subir a ${kgTxt(x, g.kg)}</button></div>`;
  let fs = `<div class="set cab${x.u ? '' : ' nokg'}"><span></span>${x.u ? `<span>${x.u === '+kg' ? 'kg de lastre' : 'kg'}</span>` : ''}<span>${x.rep === 'seg' ? 'seg' : 'reps'}</span><span></span></div>`;
  if (x.ap) { const c = ultimoCal(x.id, sel); fs += fila(x, 'c', z.cal || {}, {kg: c?.kg ?? x.apKg, reps: c?.reps ?? x.apR}); }
  for (let j = 0; j < n; j++) fs += fila(x, j, z.sets[j] || {}, valores(x, j));
  return `<section class="ej"><div class="ejt"><h3>${esc(x.n)}${rec ? ' <span class="pill">Récord</span>' : ''}</h3><button class="info" id="t-${esc(x.id)}" data-a="tec" data-v="${esc(x.id)}" aria-label="Técnica de ${esc(x.n)}">?</button></div>
  <div class="ejt ejb"><small>${x.r ? `${x.s} × ${esc(x.r)}` : ''}</small>${e ? `<div class="row"><button data-a="cambiar" data-v="${i}" aria-label="Cambiar ${esc(x.n)}">Cambiar</button><button data-a="editar" data-v="${i}" aria-label="Editar ${esc(x.n)}">Editar</button></div>` : ''}</div>
  <div class="meta">${[por && `<b>${por}</b>`, info, esc(x.nota)].filter(Boolean).join('<br>')}</div>${e ? `<label class="desc">Descanso<input id="d-${esc(x.id)}" data-desc="${i}" autocomplete="off" maxlength="40" value="${esc(x.d)}" placeholder="Por ejemplo, 2-3 min"></label>` : ''}${sug}<div class="sets">${fs}</div><button class="add" data-a="serie" data-v="${esc(x.id)}" data-n="${n}">+ Añadir serie</button></section>`;
}

const formPeso = () => `<form class="pwf" id="pwForm"><input id="pwKg" inputmode="decimal" autocomplete="off" placeholder="Peso (kg)" aria-label="Peso en kg"><input id="pwF" type="date" value="${hoy}" max="${hoy}" aria-label="Fecha"><button class="pri">Guardar</button></form>`;
function vDieta() {
  const cs = comidasDe(sel, dietaTodo), m = S.comido[sel] || {}, its = cs.flatMap(c => c.items), hechos = its.filter(i => m[i.id]).length, c = consejo();
  const finde = S.dieta.finde && esFinde(sel);
  let h = avisoCopia() + `<div class="dayhead"><div><h2>${finde && !dietaTodo ? 'Fin de semana libre' : esEntreno(sel) ? 'Día de entreno' : 'Día de descanso'}</h2><p class="mut">${DIAS[fechaDe(sel).getDay()]} ${fmt(sel)}${its.length ? ` · ${hechos} de ${its.length} hechos` : ''}</p></div><button data-a="dietaEd">Editar</button></div>`;
  if (its.length) h += `<div class="barra"><i style="width:${hechos / its.length * 100}%"></i></div>`;
  if (c) h += `<div class="aviso ${c.k}"><span><b>${c.t}.</b> ${esc(c.d)}</span>${c.sig ? `<button data-a="arroz" data-v="${c.sig.join()}">Aplicar a mi dieta</button>` : ''}</div>`;
  if (!S.dieta.comidas.length) h += '<p>Aún no hay dieta. Toca «Editar» para crearla o carga tus datos en Ajustes.</p>';
  h += cs.map(q => { const t = q.items.every(i => m[i.id]);
    return `<section class="meal"><div class="row" style="flex-wrap:nowrap"><h3>${esc(q.n)}</h3>${q.items.length > 1 ? `<button class="lnk" id="c-${q.id}" data-a="comida" data-v="${q.id}">${t ? 'Desmarcar' : 'Marcar todo'}</button>` : ''}</div>${q.items.map(i => `<label class="food"><input type="checkbox" id="f-${i.id}" data-food="${i.id}"${m[i.id] ? ' checked' : ''}><span>${esc(i.n)}</span><b>${esc(cant(i))}</b></label>`).join('')}</section>`; }).join('');
  if (finde) h += `<button data-a="dietaTodo">${dietaTodo ? 'Ver solo lo del fin de semana' : 'Ver la dieta completa'}</button>`;
  const ol = S.dieta.comidas.flatMap(q => q.items.filter(i => i.olla && i.g).map(i => ({...i, m: q.n})));
  if (ol.length > 1) h += `<div class="bloque"><h3>Repartir el arroz</h3><p>Haz <b>${n2(ol.reduce((a, i) => a + i.g, 0))} g</b> en seco. Pésalo ya cocido, sin la olla, y escribe cuánto da.</p><input id="cocido" inputmode="decimal" autocomplete="off" placeholder="Gramos ya cocido" aria-label="Gramos de arroz ya cocido" value="${esc(cocido)}"><div class="olla" id="reparto"></div></div>`;
  const ar = itemDe(S.dieta.escalera?.cena), cb = S.dieta.cambios;
  if ((ar?.g && cb.carbo.length) || cb.prote.length) h += `<div class="bloque"><h3>Cambios en la cena</h3>${ar?.g && cb.carbo.length ? `<p>En vez de ${n2(ar.g)} g de arroz:</p><ul>${cb.carbo.map(x => `<li>${n2(Math.round(ar.g * x.x / 5) * 5)} g de ${esc(x.n)}</li>`).join('')}</ul>` : ''}${cb.prote.length ? `<p>En vez de la carne:</p><ul>${cb.prote.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}</div>`;
  h += `<div class="bloque"><h3>Mi peso</h3>${formPeso()}</div>`;
  if (S.dieta.notas.length) h += `<div class="bloque"><h3>A tener en cuenta</h3><ul>${S.dieta.notas.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>`;
  $('v').innerHTML = h; reparto();
}
function reparto() {
  const d = $('reparto'); if (!d) return;
  const ol = S.dieta.comidas.flatMap(q => q.items.filter(i => i.olla && i.g).map(i => ({g: i.g, m: q.n}))), t = ol.reduce((a, i) => a + i.g, 0), c = num(cocido);
  d.innerHTML = ol.map(i => `<div><span>${esc(i.m)}</span><b>${c > 0 ? n2(Math.round(c * i.g / t)) + ' g' : '–'}</b><span>${n2(i.g)} g en seco</span></div>`).join('');
}

const e1 = (kg, r) => kg && r ? kg * (1 + Math.min(r, 12) / 30) : 0;
const mejorSet = (st, u) => st.reduce((a, b) => { const x = a.kg ?? 0, y = b.kg ?? 0, p = a.reps ?? 0, q = b.reps ?? 0; return (u ? y > x || (y === x && q > p) : q > p) ? b : a; });
const setTxt = (x, q) => (x.u ? (x.u === '+kg' ? '+' : '') + (q.kg == null ? '-' : n2(q.kg)) + '×' : '') + (q.reps ?? '-');
const nomDia = s => s.diaN || S.plan[s.dia]?.n || 'Entreno';
const entrenos = () => Object.values(S.ses).filter(s => hayTrabajo(s) && !S.plan[s.dia]?.off).sort((a, b) => a.fecha < b.fecha ? 1 : -1);
function toneladas(ss) { const T = todos(); let t = 0; for (const s of ss) for (const [id, z] of Object.entries(s.ej)) if (T.get(id)?.u === 'kg') for (const q of z.sets) if (q.ok) t += (q.kg || 0) * (q.reps || 0); return t; }

function grafica(svg, series, o = {}) {
  if (!svg) return; const all = series.flatMap(s => s.pts); svg.toggleAttribute('hidden', !all.length); if (!all.length) return;
  const W = svg.clientWidth || 340, H = 210, L = 42, R = 10, T = 16, B = 26, ys = all.map(p => p.y).concat(o.banda || []);
  let y0 = Math.min(...ys), y1 = Math.max(...ys); const pad = Math.max((y1 - y0) * .15, o.pad || 1); y0 -= pad; y1 += pad;
  const xs = all.map(p => +fechaDe(p.x)); let x0 = Math.min(...xs), x1 = Math.max(...xs); const f0 = ymd(new Date(x0)), f1 = ymd(new Date(x1)); if (x0 === x1) { x0 -= 3 * 864e5; x1 += 3 * 864e5; }
  const X = f => L + (fechaDe(f) - x0) / (x1 - x0) * (W - L - R), Y = v => T + (y1 - v) / (y1 - y0) * (H - T - B);
  let h = ''; for (let i = 0; i < 4; i++) { const v = y0 + (y1 - y0) * i / 3; h += `<line class="grid" x1="${L}" x2="${W - R}" y1="${Y(v)}" y2="${Y(v)}"/><text x="${L - 6}" y="${Y(v) + 4}" text-anchor="end">${n1(v)}</text>`; }
  if (o.banda) h += `<rect class="band" x="${L}" width="${W - L - R}" y="${Y(o.banda[1])}" height="${Y(o.banda[0]) - Y(o.banda[1])}"/>`;
  h += f0 === f1 ? `<text x="${X(f0)}" y="${H - 6}" text-anchor="middle">${fmt(f0)}</text>` : `<text x="${L}" y="${H - 6}">${fmt(f0)}</text><text x="${W - R}" y="${H - 6}" text-anchor="end">${fmt(f1)}</text>`;
  for (const s of series) if (s.pts.length) { const P = s.pts.map(p => [X(p.x), Y(p.y)]);
    if (P.length > 1) h += `<polyline class="${s.c}" points="${P.map(p => p.join()).join(' ')}"/>`;
    if (s.d) h += P.map(p => `<circle class="${s.d}" cx="${p[0]}" cy="${p[1]}" r="${s.r || 3.5}"/>`).join('');
    if (s.lab) { const p = P.at(-1); h += `<text class="lab" x="${p[0] + 4 > W - R - 30 ? W - R : p[0]}" y="${p[1] - 9}" text-anchor="${p[0] + 4 > W - R - 30 ? 'end' : 'middle'}">${esc(s.lab(s.pts.at(-1).y))}</text>`; } }
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.innerHTML = h;
}
function vProgreso() {
  const en = entrenos(), lu = lunes(hoy), mes = hoy.slice(0, 7), sem = new Set(en.map(s => lunes(s.fecha)));
  let r = 0, w = sem.has(lu) ? lu : mas(lu, -7); while (sem.has(w)) { r++; w = mas(w, -7); }
  const T = todos(), pw = Object.keys(S.pesos).sort(), u = pw.at(-1), av = semanasPeso(), b = S.cfg.peso;
  const conDatos = [...T.values()].filter(e => Object.keys(S.ses).some(f => okSets(f, e.id).length)); if (!T.has(exSel)) exSel = conDatos[0]?.id || [...T.keys()][0];
  let sub = 'Sin pesadas todavía. Pésate en ayunas.'; if (u) { sub = fmt(u); if (av.length > 1) { const d = av.at(-1).y - av.at(-2).y; sub += ` · media semanal ${d > 0 ? '+' : ''}${n1(d)} kg`; } }
  const rec = conDatos.map(e => { let m = null, mf; for (const f of Object.keys(S.ses).sort()) for (const q of okSets(f, e.id)) if (!m || (mejorSet([m, q], e.u) === q && (q.kg ?? 0) + (q.reps ?? 0) / 1e3 !== (m.kg ?? 0) + (m.reps ?? 0) / 1e3)) { m = q; mf = f; } return {e, m, mf}; });
  $('v').innerHTML = `<h2>Progreso</h2><div class="kpis">${[[en.filter(s => s.fecha >= lu).length, 'entrenos esta semana'], [r, r === 1 ? 'semana seguida' : 'semanas seguidas'], [en.filter(s => s.fecha.startsWith(mes)).length, 'entrenos este mes'], [n1(toneladas(en.filter(s => s.fecha.startsWith(mes))) / 1000) + ' t', 'movidas este mes']].map(([v, l]) => `<div><b>${v}</b><span>${l}</span></div>`).join('')}</div>
  <div class="bloque"><h3>Peso corporal</h3>${u ? `<div class="hero"><b>${n1(S.pesos[u])} kg</b><span class="mut">${sub}</span></div>` : `<p class="mut">${sub}</p>`}${formPeso()}<svg class="chart" id="gPeso" role="img" aria-label="Gráfica de peso corporal"></svg>${u ? `<div class="key"><span><i class="g"></i>Cada pesada</span><span><i></i>Media semanal</span>${b ? `<span><i class="z"></i>Rango ${n1(b.min)}-${n1(b.max)}</span>` : ''}</div><details><summary>Ver todas las pesadas</summary><div class="list">${pw.slice().reverse().map(f => `<div><span><b>${n2(S.pesos[f])} kg</b><small>${fmt(f)} ${f.slice(0, 4)}</small></span><button data-a="pesoNo" data-v="${f}">Borrar</button></div>`).join('')}</div></details>` : ''}</div>
  <div class="bloque"><h3>Por ejercicio</h3><select id="exSel" aria-label="Ejercicio">${[...T.values()].map(e => `<option value="${esc(e.id)}"${e.id === exSel ? ' selected' : ''}>${esc(e.n)}</option>`).join('')}</select><svg class="chart" id="gEj" role="img" aria-label="Gráfica del ejercicio"></svg><div id="ejDet"></div></div>
  <div class="bloque"><h3>Récords</h3><div class="list">${rec.length ? rec.map(({e, m, mf}) => `<div><span>${esc(e.n)}<small>${fmt(mf)}${mf >= lu ? ' · nuevo' : ''}</small></span><b class="prb">${e.u ? `${kgTxt(e, m.kg ?? 0)} × ${m.reps ?? '-'}` : `${m.reps ?? 0} ${e.rep === 'seg' ? 'seg' : 'reps'}`}</b></div>`).join('') : '<p class="mut">Saldrán aquí cuando marques series.</p>'}</div></div>
  <div class="bloque"><h3>Últimas sesiones</h3><div class="list">${en.length ? en.slice(0, 20).map(s => { const n = Object.values(s.ej).reduce((a, z) => a + z.sets.filter(q => q.ok).length, 0); return `<button data-a="verDia" data-v="${s.fecha}"><b>${esc(nomDia(s))}</b><span class="der">${fmt(s.fecha)} · ${n ? n + (n === 1 ? ' serie' : ' series') : 'hecho'}</span></button>`; }).join('') : '<p class="mut">Todavía no has apuntado ninguna.</p>'}</div></div>`;
  graficas();
}
function graficas() {
  if (tab !== 'progreso' || !S || !$('gEj')) return;
  const pw = Object.keys(S.pesos).sort().slice(-60), b = S.cfg.peso;
  grafica($('gPeso'), [{pts: pw.map(f => ({x: f, y: S.pesos[f]})), c: 'l1', d: 'd1', r: 2.5}, {pts: semanasPeso().filter(a => pw.length && a.x >= lunes(pw[0])), c: 'l2', d: 'd2', lab: n1}], {banda: b && [b.min, b.max], pad: .5});
  const e = defDe(exSel), P = Object.keys(S.ses).sort().filter(f => okSets(f, exSel).length).map(f => { const st = okSets(f, exSel); return {f, st, m: mejorSet(st, e.u), e: Math.max(...st.map(q => e1(q.kg, q.reps)))}; });
  const s = [{pts: P.map(p => ({x: p.f, y: e.u ? p.m.kg ?? 0 : p.m.reps ?? 0})), c: 'l2', d: 'd2', lab: v => (e.u === '+kg' ? '+' : '') + n2(v)}];
  if (e.u === 'kg') s.push({pts: P.map(p => ({x: p.f, y: p.e})), c: 'l3', d: 'd3', r: 2.5});
  grafica($('gEj'), s, {pad: e.u ? 2.5 : 1});
  $('ejDet').innerHTML = P.length ? `<div class="key"><span><i></i>${e.u ? 'Peso de tu mejor serie' : 'Mejor serie'}</span>${e.u === 'kg' ? '<span><i class="b"></i>Máximo estimado a 1 repetición</span>' : ''}</div><div class="list">${P.slice(-8).reverse().map(p => `<div><b>${fmt(p.f)}</b><span class="der">${p.st.map(q => setTxt(e, q)).join(' · ')}</span></div>`).join('')}</div>` : '<p class="mut">Aún no hay series marcadas de este ejercicio.</p>';
}

function vAjustes() {
  const b = S.cfg.peso || {};
  $('v').innerHTML = `<h2>Ajustes</h2>
  <div class="bloque"><h3>Resumen para una IA</h3><p>Entrenos, récords, peso, dieta y notas en un texto. Pégalo en Claude, Gemini o la que uses.</p><div class="row ig"><button class="pri" data-a="informe" data-v="30">Último mes</button><button data-a="informe" data-v="90">Últimos 3 meses</button></div></div>
  <div class="bloque"><h3>Importar cambios de rutina</h3><p>El resumen ya le explica a la IA cómo responder. Pega aquí lo que te devuelva y revisa los cambios antes de aceptarlos.</p><button data-a="importar">Pegar cambios</button></div>
  <div class="bloque"><h3>Copia de seguridad</h3><p>${S.cfg.copia ? `Última copia: ${fmt(ymd(new Date(S.cfg.copia)))}.` : 'Todavía no has hecho ninguna.'} Guárdala fuera del móvil, por ejemplo en Drive o en tu correo.</p><div class="row ig"><button class="pri" data-a="copia">Hacer copia</button><button data-a="restaurar">Restaurar copia</button></div></div>
  <div class="bloque"><h3>Mis gyms</h3><div class="list">${S.gyms.map(g => { const n = Object.values(S.plan).flatMap(p => p.ej || []).filter(e => e.sub?.[g.id]).length; return `<button data-a="gym" data-v="${esc(g.id)}"><span>${esc(g.n)}<small>${n ? `${n} ${n === 1 ? 'ejercicio cambiado' : 'ejercicios cambiados'}` : 'Rutina normal'}</small></span><span class="der">Editar</span></button>`; }).join('')}</div><button data-a="gym" data-v="">+ Añadir gym</button></div>
  <div class="bloque"><h3>Técnica de los ejercicios</h3><p>Lo que sale al tocar «?» en cada ejercicio. Puedes cambiarlo o escribir el tuyo.</p><button data-a="tecLista">Ver y editar consejos</button></div>
  <div class="bloque"><h3>Rango de peso</h3><p>Si tu media semanal se sale, la pestaña Dieta te avisa.</p><div class="g2"><input id="pMin" inputmode="decimal" placeholder="Mínimo (kg)" aria-label="Peso mínimo" value="${b.min == null ? '' : n2(b.min)}"><input id="pMax" inputmode="decimal" placeholder="Máximo (kg)" aria-label="Peso máximo" value="${b.max == null ? '' : n2(b.max)}"></div></div>
  <div class="bloque"><h3>Objetivos y reglas</h3><p>Se incluye en el resumen para que la IA te conozca.</p><textarea id="perfil" rows="8" aria-label="Objetivos y reglas">${esc(S.cfg.perfil)}</textarea></div>
  <p class="mut peq" style="margin-top:24px">Tus datos están solo en este móvil. ${MOVIL ? 'Si desinstalas la app, se pierden' : 'Si borras los datos del navegador o desinstalas la app, se pierden'}.</p>`;
}

/* ---------- ventanas ---------- */
let alCerrar = null, hoja = {};
function abre(tit, html, cerrar = null) {
  cierraToast(); alCerrar = null; if ($('dlg').open) $('dlg').close(); alCerrar = cerrar;
  $('dlg').innerHTML = `<div class="sh"><h2 id="dlgT">${esc(tit)}</h2><button data-a="cerrar">${cerrar ? 'Listo' : 'Cerrar'}</button></div><div class="sb" id="sb">${html}</div>`;
  $('dlg').setAttribute('aria-labelledby', 'dlgT'); $('dlg').showModal(); $('dlg').scrollTop = 0;
}
$('dlg').addEventListener('close', () => { video?.para(); const f = alCerrar; alCerrar = null; f?.(); });
$('dlg').addEventListener('click', e => { if (e.target === $('dlg')) $('dlg').close(); });
/* Ventana de edición: guarda sobre la marcha y al cerrar permite deshacer todo. */
function edita(tit, html, msg = 'Cambios guardados') { const antes = JSON.stringify(S); abre(tit, html, () => { pinta(); if (JSON.stringify(S) !== antes) toast(msg, antes); }); }

function hCambiar(i) { hoja = {t: 'cambiar', i, siempre: false}; abre('', ''); cambiarPinta(); }
function cambiarPinta() {
  const o = ejsDe(sel)[hoja.i], p = S.plan[diaDe(sel)], us = ejsDe(sel).map(q => q.x.id).concat(p.ej.map(e => e.id)), g = nomGym(gymDe(sel));
  hoja.alts = alternativas(o.e, us.filter(id => id !== o.e.id)).filter(a => a.id !== o.x.id);
  $('dlgT').textContent = 'Cambiar ' + o.x.n;
  $('sb').innerHTML = (p.casa ? '' : `<div class="seg"><button data-a="alcance" data-v="" aria-pressed="${!hoja.siempre}">Solo este día</button><button data-a="alcance" data-v="1" aria-pressed="${hoja.siempre}">Siempre en ${esc(g)}</button></div><p class="peq mut">${hoja.siempre ? `Saldrá el sustituto siempre que elijas ${esc(g)}.` : 'Tu rutina no cambia.'}</p>`) +
    `<div class="ops">${o.tipo ? `<button class="pri" data-a="pon" data-v="base">Volver a ${esc(o.e.n)}</button>` : ''}${hoja.alts.map((a, j) => `<button data-a="pon" data-v="${j}">${esc(a.n)}</button>`).join('')}</div>
    <label>Otro ejercicio<input id="otro" autocomplete="off" placeholder="Escribe el nombre"></label><button data-a="pon" data-v="otro">Usar este</button><p class="err" id="err" hidden></p>`;
}
function hEditar(i) {
  const {x, tipo} = ejsDe(sel)[i], t = x.u || (x.rep === 'seg' ? 'seg' : 'no'); hoja = {t: 'editar', i};
  edita('Editar ejercicio', `<label>Nombre<input id="e-n" data-ed="n" value="${esc(x.n)}"></label>
  <div class="g2"><label>Series<input id="e-s" data-ed="s" inputmode="numeric" value="${x.s}"></label><label>Repeticiones<input id="e-r" data-ed="r" value="${esc(x.r)}"></label>
  <label>Peso de partida (kg)<input id="e-kg" data-ed="kg" inputmode="decimal" value="${x.kg == null ? '' : n2(x.kg)}"></label><label>Subir de (kg)<input id="e-inc" data-ed="inc" inputmode="decimal" value="${x.inc ? n2(x.inc) : ''}" placeholder="${n2(subida(x))}"></label></div>
  <label>Se mide en<select id="e-u" data-ed="u">${[['kg', 'Kilos'], ['+kg', 'Kilos de lastre'], ['no', 'Repeticiones, sin peso'], ['seg', 'Segundos']].map(([v, l]) => `<option value="${v}"${v === t ? ' selected' : ''}>${l}</option>`).join('')}</select></label>
  <label>Descanso<input id="e-d" data-ed="d" autocomplete="off" maxlength="40" value="${esc(x.d)}" placeholder="Por ejemplo, 2-3 min"></label>
  <label>Nota<input id="e-nota" data-ed="nota" value="${esc(x.nota)}"></label>
  <label class="chk"><input type="checkbox" id="e-ap" data-ed="ap"${x.ap ? ' checked' : ''}> Serie de calentamiento</label>
  <div class="g2" id="calw"${x.ap ? '' : ' hidden'}><label>Peso (kg)<input id="e-apKg" data-ed="apKg" inputmode="decimal" value="${x.apKg == null ? '' : n2(x.apKg)}"></label><label>Repeticiones<input id="e-apR" data-ed="apR" inputmode="numeric" value="${x.apR ?? ''}"></label></div>
  <div class="row ig"><button data-a="mover" data-v="-1">Subir en la lista</button><button data-a="mover" data-v="1">Bajar en la lista</button></div>
  ${tipo ? '' : '<button data-a="quitar">Quitar de la rutina</button>'}`);
}
function hSemana() {
  const l = lunes(sel);
  $('sb').innerHTML = `<p class="mut">Solo cambia esta semana. Las flechas intercambian dos días.</p>` + Array.from({length: 7}, (_, i) => { const f = mas(l, i), k = diaDe(f), no = hayTrabajo(S.ses[f]);
    return `<div class="dia"><b>${DN[fechaDe(f).getDay()]}</b><select id="sd-${i}" data-sem="${f}" aria-label="${DIAS[fechaDe(f).getDay()]}"${no ? ' disabled' : ''}>${Object.entries(S.plan).map(([q, p]) => `<option value="${q}"${q === k ? ' selected' : ''}>${esc(p.n)}${no && q === k ? ' (ya apuntado)' : ''}</option>`).join('')}</select>${[-1, 1].map(d => { const g = mas(l, i + d), x = no || i + d < 0 || i + d > 6 || hayTrabajo(S.ses[g]); return `<button data-a="inter" data-v="${f}" data-g="${g}" aria-label="${d < 0 ? 'Subir' : 'Bajar'} ${DIAS[fechaDe(f).getDay()]}"${x ? ' disabled' : ''}>${d < 0 ? '↑' : '↓'}</button>`; }).join('')}</div>`; }).join('') +
    `<div class="row ig"><button data-a="semNormal">Volver a mi semana normal</button><button data-a="semFija">Usar siempre esta semana</button></div>`;
}
const ponDia = (f, k) => { S.dias[f] = k; if (S.ses[f]) { S.ses[f].dia = k; S.ses[f].diaN = S.plan[k].n; } };
function hDieta() {
  $('sb').innerHTML = S.dieta.comidas.map((c, i) => `<div class="bloque" style="margin-top:6px"><input id="dm-${i}" data-dm="${i}" aria-label="Nombre de la comida" value="${esc(c.n)}" style="font-weight:700">${c.items.map((x, j) => `<div class="fitem"><input id="dn-${i}-${j}" data-di="${i},${j},n" aria-label="Alimento" value="${esc(x.n)}"><input id="dg-${i}-${j}" data-di="${i},${j},g" inputmode="decimal" aria-label="Cantidad" value="${x.g == null ? '' : n2(x.g) + (x.max != null ? '-' + n2(x.max) : '')}"><input id="du-${i}-${j}" data-di="${i},${j},u" aria-label="Unidad" placeholder="g" value="${esc(x.u)}">
    <div class="sub"><select id="dc-${i}-${j}" data-di="${i},${j},c" aria-label="Cuándo">${[['siempre', 'Todos los días'], ['entreno', 'Días de entreno'], ['descanso', 'Días de descanso']].map(([v, l]) => `<option value="${v}"${v === x.c ? ' selected' : ''}>${l}</option>`).join('')}</select><button data-a="itemNo" data-v="${i},${j}" aria-label="Quitar ${esc(x.n)}">Quitar</button></div></div>`).join('')}<button class="add" data-a="itemMas" data-v="${i}">+ Añadir alimento</button></div>`).join('') + '<button data-a="comidaMas">+ Añadir comida</button><p class="mut peq">Para borrar una comida, quita todos sus alimentos.</p>';
}
function hGym(id) {
  const g = S.gyms.find(q => q.id === id); hoja = {t: 'gym', id};
  const subs = Object.values(S.plan).flatMap(p => (p.ej || []).filter(e => e.sub?.[id]).map(e => ({e, x: e.sub[id]})));
  if (!g) { abre('Nuevo gym', '<label>Nombre<input id="gN" autocomplete="off"></label><button class="pri" data-a="gymMas">Añadir</button>'); $('gN').focus(); return; }
  edita('Editar gym', `<label>Nombre<input id="gN" value="${esc(g.n)}"></label><label>Colores de la app<select id="gT">${Object.entries(TEMAS).map(([k, [n]]) => `<option value="${k}"${k === (g.tema || 'rojo') ? ' selected' : ''}>${n}</option>`).join('')}</select></label>${subs.length ? `<b>Ejercicios que cambian aquí</b><div class="list">${subs.map(({e, x}) => `<div><span>${esc(x.n)}<small>${x.id === e.id ? 'con sus propios ajustes' : `en vez de ${esc(e.n)}`}</small></span><button data-a="subNo" data-v="${esc(e.id)}">Quitar</button></div>`).join('')}</div>` : `<p class="mut">Para poner un sustituto, elige este gym y toca «Cambiar» en el ejercicio.</p>`}${S.gyms.length > 1 ? '<button data-a="gymNo">Borrar este gym</button>' : ''}`);
}

const conPlan = () => { const m = new Map(); for (const p of Object.values(S.plan)) for (const e of p.ej || []) for (const x of [e, ...Object.values(e.sub || {})]) if (!m.has(x.id)) m.set(x.id, x); for (const [id, x] of todos()) if (!m.has(id)) m.set(id, x); return [...m.values()]; };
let video = null;
function hTec(id) {
  const x = defDe(id), t = tecDe(x), clave = tecFila(x)?.[2], v = window.ANIM?.EJ[clave], mio = S.tec[id] != null;
  abre(x.n, `${v ? `<div class="vid"><canvas id="vid" role="img" aria-label="Animación de ${esc(x.n)}"></canvas>
    <div class="seg" id="vPartes">${['Todo', 'Postura', 'Hacerlo', 'Exprimir', 'Evita'].map((n, i) => `<button data-a="vParte" data-v="${i ? i - 1 : ''}">${n}</button>`).join('')}</div>
    <div class="row ig"><button data-a="vPausa" id="vPausa">Pausa</button><button data-a="vLento" id="vLento" aria-pressed="false">Más lento</button></div></div>` : ''}
    <div class="tec" id="tecTxt">${t ? tecHtml(t) : '<p>Este ejercicio aún no tiene consejo. Escribe el tuyo.</p>'}</div><button data-a="tecEd" data-v="${esc(id)}">${t ? 'Cambiar este consejo' : 'Escribir consejo'}</button>`);
  if (!v) return;
  const marca = p => { if (!mio) [...$('tecTxt').children].forEach((e, i) => e.classList.toggle('act', i === p)); [...$('vPartes').children].forEach((b, i) => b.setAttribute('aria-pressed', video?.fija ? i === p + 1 : i === 0)); };
  video = null; video = window.ANIM.reproductor($('vid'), clave, marca); marca(0);
  if (matchMedia('(prefers-reduced-motion:reduce)').matches) $('vPausa').textContent = 'Reproducir'; else video.sigue();
}
function hTecEd(id) {
  const x = defDe(id), b = tecBase(x);
  edita(x.n, `<label>Consejo<textarea id="tecT" data-tec="${esc(id)}" rows="12" placeholder="Por ejemplo: pies a 15º, bajar en 3 segundos…">${esc(tecDe(x))}</textarea></label><p class="mut peq">Una idea por línea. Si empiezas con «Evita:» o «Colocación:», sale en negrita.</p>${b ? `<button data-a="tecOrig" data-v="${esc(id)}">Volver al consejo original</button>` : ''}`, 'Consejo guardado');
}
function hTecLista() { abre('Técnica', `<div class="list">${conPlan().map(x => `<button data-a="tecEd" data-v="${esc(x.id)}"><span>${esc(x.n)}<small>${S.tec[x.id] != null ? 'Escrito por ti' : tecBase(x) ? 'Consejo de la app' : 'Sin consejo'}</small></span><span class="der">Editar</span></button>`).join('')}</div>`); }

/* ---------- resumen para IA, importar y copias ---------- */
const FORMATO = `{"formato":"fitness-cambios-1","rutina":{"CLAVE_DEL_DIA":{"ejercicios":[{"id":"id existente, o quítalo si es nuevo","nombre":"Sentadilla","series":3,"reps":"6-8","kg":100,"medida":"kg","descanso":"2-3 min","nota":""}]}}}`;
const medida = e => e.u || (e.rep === 'seg' ? 'segundos' : 'repeticiones');
function informe(dias) {
  const de = mas(hoy, -dias + 1), T = todos(), en = entrenos().filter(s => s.fecha >= de && s.fecha <= hoy).reverse(), L = [];
  const linea = x => `${x.n}: ${x.s}×${x.r}${x.kg != null ? `, ${kgTxt(x, x.kg)} de partida` : ''}${x.d ? `, descanso ${x.d}` : ''}${x.nota ? ` (${x.nota})` : ''}`;
  L.push('# Resumen de entreno y dieta', `Del ${de} al ${hoy}. Eres mi entrenador: analiza esto en español claro, dime qué va bien, qué frenarías y qué cambiarías. Respeta mis objetivos, reglas y molestias. Si faltan datos, dilo.`);
  if (S.cfg.perfil) L.push('\n## Objetivos y reglas', S.cfg.perfil);
  L.push('\n## Semana normal', [1, 2, 3, 4, 5, 6, 0].map(d => `${DN[d]}: ${S.plan[S.semana[d]].n}`).join(' · '), '\n## Rutina actual');
  for (const [k, p] of Object.entries(S.plan)) if (p.ej) { L.push(`### ${p.n} (clave: ${k})${p.bike ? ' + air bike' : ''}`); for (const e of p.ej) { L.push(`- [${e.id}] ${linea(e)}`); for (const [g, x] of Object.entries(e.sub || {})) L.push(`  - En ${nomGym(g)}: ${linea(x)}`); } }
  L.push(`\n## Entrenos hechos: ${en.length}`);
  for (const s of en) { L.push(`### ${s.fecha} · ${nomDia(s)}${s.gym && !S.plan[s.dia]?.casa && Object.keys(s.ej).length ? ` · ${nomGym(s.gym)}` : ''}`); for (const id in s.ej) { const st = okSets(s.fecha, id), e = T.get(id); if (st.length) L.push(`- ${e.n}: ${st.map(q => setTxt(e, q) + (e.rep === 'seg' ? ' s' : '')).join(', ')}`); } if (s.bike) L.push(`- ${cardioDe(s.gym)}: ${s.bike} min`); if (s.nota) L.push(`- Notas: ${s.nota}`); }
  const notas = Object.values(S.ses).filter(s => s.nota && s.fecha >= de && s.fecha <= hoy && !en.includes(s)); if (notas.length) L.push('\n## Notas de otros días', ...notas.map(s => `- ${s.fecha}: ${s.nota}`));
  const rec = [...T.values()].map(e => { const st = Object.keys(S.ses).flatMap(f => okSets(f, e.id)); return st.length ? `- ${e.n}: ${setTxt(e, mejorSet(st, e.u))}` : ''; }).filter(Boolean); if (rec.length) L.push('\n## Récords (desde el principio)', ...rec);
  L.push('\n## Peso corporal', S.cfg.peso ? `Rango buscado: ${n1(S.cfg.peso.min)}-${n1(S.cfg.peso.max)} kg` : ''); const ps = semanasPeso().filter(x => mas(x.x, 6) >= de); L.push(...(ps.length ? ps.map(x => `- Semana del ${x.x}: media ${n2(x.y)} kg (${x.n} ${x.n === 1 ? 'pesada' : 'pesadas'})`) : ['Sin pesadas en este periodo.']));
  if (S.dieta.comidas.length) { L.push('\n## Dieta (pesos en crudo)'); for (const c of S.dieta.comidas) L.push(`- ${c.n}: ${c.items.map(i => `${i.n}${i.g != null ? ' ' + cant(i) : ''}${i.c !== 'siempre' ? ` (solo ${i.c})` : ''}`).join(', ')}`);
    if (S.dieta.finde) L.push('- Fin de semana: no sigo la dieta, solo mantengo lo básico.'); const df = Object.keys(S.comido).filter(f => f >= de && f <= hoy && Object.keys(S.comido[f]).length); if (df.length) { const pc = media(df.map(f => { const i = comidasDe(f).flatMap(c => c.items); return i.length ? i.filter(q => S.comido[f][q.id]).length / i.length : 1; })); L.push(`- Días apuntados: ${df.length}. Cumplimiento medio: ${Math.round(pc * 100)} %`); }
    const cb = S.cambiosDieta.filter(x => x.f >= de); if (cb.length) L.push(...cb.map(x => `- Cambio ${x.f}: ${x.t}`)); }
  L.push('\n## Si propones cambios de rutina', 'Primero explícalos. Después añade un único bloque de código JSON con este formato, para que pueda importarlo:', '```json', FORMATO, '```', 'Incluye solo los días que cambian, pero con su lista completa de ejercicios. Usa las claves y los id de arriba. En "medida" vale: kg, +kg, repeticiones o segundos.');
  return L.filter(x => x !== '').join('\n');
}
function sacaJSON(t) {
  t = String(t).trim(); const b = [...t.matchAll(/```(?:json)?\s*([\s\S]*?)```/gi)].map(m => m[1]).reverse(); const a = t.indexOf('{'), z = t.lastIndexOf('}'); if (a >= 0 && z > a) b.push(t.slice(a, z + 1));
  for (const x of b) { try { return JSON.parse(x); } catch (e) {} }
  throw new Error('No encuentro el bloque de cambios. Copia la respuesta entera de la IA.');
}
/* Crea o cambia gyms y los sustitutos de cada uno: [{id, nombre, tema, cardio, cambios: {ID_BASE: {nombre, series, reps, kg, medida, nota}}}]. Devuelve qué ha cambiado. */
function meteGyms(o, lista) {
  const dif = [];
  for (const q0 of ARR(lista)) {
    const q = OBJ(q0), n = TXT(q.nombre, 40).trim(); let g = o.gyms.find(x => x.id === q.id) || o.gyms.find(x => n && norm(x.n) === norm(n)); const ds = [];
    if (!g) { if (!n) throw new Error('Hay un gym sin nombre.'); g = {id: q.id && ID(q.id) ? q.id : slug(n), n}; o.gyms.push(g); ds.push('Gym nuevo'); }
    else if (n && g.n !== n) { ds.push(`${g.n} pasa a llamarse ${n}`); g.n = n; }
    if (TEMAS[q.tema]) g.tema = q.tema; if (q.cardio) g.cardio = TXT(q.cardio, 40);
    for (const [id, c0] of Object.entries(OBJ(q.cambios))) {
      const c = OBJ(c0), base = Object.values(o.plan).flatMap(p => p.ej || []).find(e => e.id === id), m = TXT(c.nombre, 120); if (!base || !m) continue;
      const u = c.medida ?? 'kg', x = limpiaEj({id: c.id && ID(c.id) ? c.id : norm(m) === norm(base.n) ? base.id : slug(m), n: m, s: c.series ?? base.s, r: c.reps ?? base.r, kg: c.kg, u, rep: u === 'segundos' ? 'seg' : null, d: base.d, nota: c.nota}, false);
      if (JSON.stringify(base.sub?.[g.id]) === JSON.stringify(x)) continue;
      (base.sub ||= {})[g.id] = x; ds.push(x.id === base.id ? `${x.n}: ajustes propios` : `${x.n}, en vez de ${base.n}`);
    }
    if (ds.length) dif.push({n: g.n, ds});
  }
  return dif;
}
function leeCambios(t) {
  const o = OBJ(sacaJSON(t)); if (o.formato !== 'fitness-cambios-1') throw new Error('Ese texto no tiene el formato de cambios de rutina.');
  if (o.gyms) { const nuevo = clon(S), dif = meteGyms(nuevo, o.gyms); if (!dif.length) throw new Error('No hay ningún cambio respecto a lo que ya tienes.'); return {nuevo, dif}; }
  const T = todos(), out = {}, dif = [];
  for (const [k, d] of Object.entries(OBJ(o.rutina))) {
    const p = S.plan[k]; if (!p?.ej) throw new Error(`No existe el día «${k}» en tu rutina.`);
    const l = ARR(d?.ejercicios); if (!l.length) throw new Error(`El día «${p.n}» viene sin ejercicios.`);
    const vistos = new Set();
    out[k] = l.map(q => { q = OBJ(q); const n = TXT(q.nombre, 120); if (!n) throw new Error('Hay un ejercicio sin nombre.');
      if (!(num(q.series) >= 1) || q.reps == null) throw new Error(`A «${n}» le faltan series o repeticiones.`);
      const v = (ID(q.id) && T.get(q.id)) || [...T.values()].find(e => norm(e.n) === norm(n)), v0 = p.ej.find(e => e.id === v?.id) || v || {};
      const m = q.medida ?? (v ? medida(v) : 'kg');
      const e = limpiaEj({...v0, id: v?.id || slug(n), n, s: q.series, r: q.reps, kg: q.kg === undefined ? v0.kg : q.kg, u: m, rep: m === 'segundos' ? 'seg' : null, d: q.descanso === undefined ? v0.d : descanso(TXT(q.descanso, 40)), nota: q.nota === undefined ? v0.nota : q.nota});
      if (vistos.has(e.id)) throw new Error(`«${n}» está repetido en ${p.n}.`); vistos.add(e.id); return e; });
    const ds = [], des = e => `${e.s}×${e.r}${e.kg != null ? ', ' + kgTxt(e, e.kg) : ''}${e.d ? ', descanso: ' + e.d : ''}${e.nota ? ', nota: ' + e.nota : ''}`;
    for (const e of out[k]) { const a = p.ej.find(x => x.id === e.id); if (!a) ds.push(`Nuevo: ${e.n} (${des(e)})`); else { if (a.n !== e.n) ds.push(`${a.n} pasa a llamarse ${e.n}`); if (des(a) !== des(e) || medida(a) !== medida(e)) ds.push(`${e.n}: de ${des(a)} a ${des(e)}`); } }
    for (const a of p.ej) if (!vistos.has(a.id)) ds.push(`Fuera: ${a.n}`);
    if (!ds.length && p.ej.some((a, i) => a.id !== out[k][i].id)) ds.push('Cambia el orden');
    if (ds.length) dif.push({n: p.n, ds}); else delete out[k];
  }
  if (!dif.length) throw new Error('No hay ningún cambio respecto a tu rutina.');
  return {out, dif};
}
async function copiar(t, id) {
  if (MOVIL) { MOVIL.copia(t); return true; }
  try { await navigator.clipboard.writeText(t); return true; } catch (e) { const a = $(id); if (a) { a.focus(); a.select(); try { return document.execCommand('copy'); } catch (e2) {} } return false; }
}
function bajar(nombre, txt, tipo = 'application/json') { if (MOVIL) { MOVIL.guarda(nombre, tipo, txt); return; } const u = URL.createObjectURL(new Blob([txt], {type: tipo})), a = document.createElement('a'); a.href = u; a.download = nombre; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 6e4); }
let guardado = null; window.alGuardar = ok => { guardado?.(ok); guardado = null; };
async function entregar(nombre, txt, tipo) {
  if (MOVIL) { guardado?.(false); return new Promise(f => { guardado = f; MOVIL.guarda(nombre, tipo, txt); }); }
  const f = new File([txt], nombre, {type: tipo});
  if (matchMedia('(pointer:coarse)').matches && navigator.canShare?.({files: [f]})) { try { await navigator.share({files: [f]}); return true; } catch (e) { if (e.name === 'AbortError') return false; } }
  bajar(nombre, txt, tipo); return true;
}
function textoCopia() { return JSON.stringify({...S, cfg: {...S.cfg, copia: Date.now()}}); }
function copiaHecha() { S.cfg.copia = Date.now(); guardar(); pinta(); }
function hCopia() { abre('Copia de seguridad', `<p>Es un archivo con todo: rutina, dieta, entrenos y pesos.</p>${PREVIA ? '<p class="mut">En la vista previa solo se puede copiar como texto.</p>' : '<button class="pri" data-a="copiaArch">Guardar archivo</button>'}<button data-a="copiaTxt">Copiar como texto</button><textarea id="cTxt" readonly aria-label="Copia en texto">${esc(textoCopia())}</textarea><p id="err" class="mut" hidden></p>`); }
function hRestaurar() { hoja = {t: 'rest'}; abre('Cargar datos', `<p>Elige el archivo de tu copia o pega su texto. ${S ? 'Sustituirá todo lo que hay ahora.' : ''}</p><label>Archivo<input type="file" id="rArch" accept=".json,application/json,text/plain" style="padding:8px"></label><label>O pega el texto<textarea id="rTxt"></textarea></label><button data-a="rLeer">Revisar texto</button><p class="err" id="err" hidden></p><div id="rVer"></div>`); }
function verCopia(t) {
  const er = $('err'); er.hidden = true; $('rVer').innerHTML = '';
  try { let o; try { o = JSON.parse(t); } catch (e) { throw new Error('No puedo leerlo: el archivo está incompleto o no es una copia.'); } hoja.n = limpia(o);
    const n = hoja.n, k = Object.keys(n.ses).sort(); $('rVer').innerHTML = `<div class="aviso"><span><b>Copia correcta.</b> ${Object.values(n.plan).filter(p => p.ej).length} días de rutina, ${n.dieta.comidas.length} comidas, ${Object.values(n.ses).filter(hayTrabajo).length} días con entreno${k.length ? ` (hasta el ${fmt(k.at(-1))})` : ''} y ${Object.keys(n.pesos).length} pesadas.</span><button class="pri" data-a="rSi">${S ? 'Sustituir mis datos' : 'Cargar'}</button></div>`; $('rVer').scrollIntoView({block: 'nearest'});
  } catch (e) { er.textContent = e.message; er.hidden = false; }
}

/* Cambios que trae la APK de cada persona (window.AJUSTE). Se aplican una sola vez sobre sus datos. */
function conAjuste(n) { const a = window.AJUSTE; if (!a || n.cfg.ajuste >= a.v) return n; const o = clon(n); a.haz(o, meteGyms); o.cfg.ajuste = a.v; return limpia(o); }

/* ---------- air bike ---------- */
let bici = null, biciN = 8, ac = null;
function pita(f, ms) { try { ac ||= new (window.AudioContext || window.webkitAudioContext)(); const o = ac.createOscillator(), g = ac.createGain(); o.frequency.value = f; o.connect(g); g.connect(ac.destination); g.gain.value = .2; o.start(); o.stop(ac.currentTime + ms / 1000); } catch (e) {} try { navigator.vibrate?.(200); } catch (e) {} }
function biciPinta() {
  const B = $('bike'); if (!B) return; const s = bici ? Math.floor((Date.now() - bici.t0) / 1000) : 0, r = s % 60, fu = r < 20, q = fu ? 20 - r : 60 - r;
  B.classList.toggle('fuerte', !!bici && fu); $('bT').textContent = '0:' + String(q).padStart(2, '0'); $('bF').textContent = bici ? (fu ? 'Fuerte' : 'Suave') : 'Listo'; $('bR').textContent = bici ? `Ronda ${Math.floor(s / 60) + 1} de ${bici.n}` : '';
}
function biciTic() {
  const s = Math.floor((Date.now() - bici.t0) / 1000);
  if (s >= bici.n * 60) { const {f, n} = bici; biciPara(); sesion(f).bike = n; guardar(); pita(660, 600); pinta(); return; }
  const fase = Math.floor(s / 60) * 2 + (s % 60 >= 20); if (fase !== bici.fase) { bici.fase = fase; pita(fase % 2 ? 520 : 990, 250); } biciPinta();
}
function biciPara() { clearInterval(bici.id); try { MOVIL?.despierta(false); } catch (e) {} bici.wl?.release().catch(() => {}); bici = null; }
async function pantalla() { if (MOVIL) { MOVIL.despierta(!!bici); return; } try { const w = await navigator.wakeLock?.request('screen'); if (bici) bici.wl = w; else w?.release(); } catch (e) {} }

/* ---------- acciones ---------- */
function ponSet(id, i, k, v) {
  const s = sesion(sel), x = ejsDe(sel).find(o => o.x.id === id)?.x || defDe(id), z = s.ej[id] ||= {sets: []};
  z.n = x.n; z.u = x.u; if (x.rep) z.rep = x.rep; else delete z.rep;
  if (i === 'c') { (z.cal ||= {ok: false})[k] = v; return; }
  while (z.sets.length <= i) z.sets.push({ok: false}); z.sets[i][k] = v;
}
const idx = b => b.dataset.i === 'c' ? 'c' : +b.dataset.i;
const error = t => { const e = $('err'); e.textContent = t; e.hidden = false; };
const A = {
  deshacer() { if (!deshacer) return; S = limpia(JSON.parse(deshacer)); cierraToast(); guardar(); pinta(); },
  tab(b) { tab = b.dataset.v; if (tab === 'entreno' || tab === 'dieta') { if (sel < lunes(hoy)) sel = hoy; } pinta(); scrollTo(0, 0); },
  dia(b) { sel = b.dataset.v; dietaTodo = false; pinta(); scrollTo(0, 0); },
  verDia(b) { sel = b.dataset.v; tab = 'entreno'; pinta(); scrollTo(0, 0); },
  cerrar() { $('dlg').close(); },
  ok(b) {
    const {e} = b.dataset, i = idx(b), on = b.getAttribute('aria-pressed') !== 'true';
    if (on) for (const k of ['kg', 'reps']) { const q = $(`${k[0]}-${e}-${i}`); if (q) { const v = num(q.value) ?? num(q.placeholder); if (v != null) ponSet(e, i, k, v); } }
    ponSet(e, i, 'ok', on); guardar(); pinta();
  },
  mm(b) {
    const {e} = b.dataset, i = idx(b), q = $(`k-${e}-${i}`), x = ejsDe(sel).find(o => o.x.id === e).x, v0 = num(q.value) ?? num(q.placeholder);
    const v = Math.max(0, Math.round(((v0 ?? 0) + +b.dataset.v * subida(x)) * 100) / 100); ponSet(e, i, 'kg', v); q.value = n2(v); siguientes(e); guardar();
  },
  serie(b) { ponSet(b.dataset.v, +b.dataset.n, 'ok', false); guardar(); pinta(); },
  sugSi(b) { const s = sesion(sel); (s.sug ||= {})[b.dataset.v] = {kg: +b.dataset.kg, reps: +b.dataset.r}; guardar(); pinta(); },
  sugNo(b) { delete S.ses[sel].sug[b.dataset.v]; guardar(); pinta(); },
  cambiar(b) { hCambiar(+b.dataset.v); }, editar(b) { hEditar(+b.dataset.v); },
  tec(b) { hTec(b.dataset.v); },
  vParte(b) { video.ve(b.dataset.v === '' ? null : +b.dataset.v); }, vPausa(b) { if (video.on) video.para(); else video.sigue(); b.textContent = video.on ? 'Pausa' : 'Reproducir'; },
  vLento(b) { const v = b.getAttribute('aria-pressed') !== 'true'; video.lento(v ? .5 : 1); b.setAttribute('aria-pressed', v); },
  tecEd(b) { hTecEd(b.dataset.v); }, tecLista() { hTecLista(); },
  tecOrig(b) { const id = b.dataset.v; delete S.tec[id]; guardar(); $('tecT').value = tecBase(defDe(id)); },
  alcance(b) { hoja.siempre = !!b.dataset.v; cambiarPinta(); },
  pon(b) {
    const o = ejsDe(sel)[hoja.i], e = o.e, g = gymDe(sel); let a = null;
    if (b.dataset.v === 'otro') { const n = $('otro').value.trim(); if (!n) return error('Escribe el nombre del ejercicio.'); a = creaAlt(n, e); if (ejsDe(sel).some(q => q !== o && q.x.id === a.id)) return error('Ese ejercicio ya está en este día.'); if (a.id === e.id) a = null; }
    else if (b.dataset.v !== 'base') a = hoja.alts[+b.dataset.v];
    const {siempre} = hoja; $('dlg').close();
    accion(a ? `${a.n}, ${siempre ? 'siempre en ' + nomGym(g) : 'solo este día'}` : `Vuelve ${e.n}`, () => {
      const base = S.plan[diaDe(sel)].ej.find(q => q.id === e.id), s = S.ses[sel];
      if (siempre) { if (s?.swap) delete s.swap[e.id]; if (a) (base.sub ||= {})[g] = a; else if (base.sub) delete base.sub[g]; }
      else if (a) (sesion(sel).swap ||= {})[e.id] = a;
      else if (base.sub?.[g]) { const c = clon(base); delete c.sub; (sesion(sel).swap ||= {})[e.id] = c; }
      else if (s?.swap) delete s.swap[e.id];
    });
  },
  nuevo() { hoja = {}; abre('Añadir ejercicio', `<label>Nombre<input id="nN" autocomplete="off"></label><p class="mut peq">Se añade a ${esc(S.plan[diaDe(sel)].n)} para siempre. Luego puedes ajustar series y peso con «Editar».</p><button class="pri" data-a="nuevoSi">Añadir</button><p class="err" id="err" hidden></p>`); $('nN').focus(); },
  nuevoSi() {
    const n = $('nN').value.trim(), k = diaDe(sel); if (!n) return error('Escribe el nombre del ejercicio.');
    const a = creaAlt(n, {s: 3, r: '8-10', u: 'kg'}); if (ejsDe(sel).some(q => q.x.id === a.id) || S.plan[k].ej.some(q => q.id === a.id)) return error('Ese ejercicio ya está en este día.');
    $('dlg').close(); accion(`${n} añadido`, () => S.plan[k].ej.push(a));
  },
  mover(b) { const L = S.plan[diaDe(sel)].ej, i = hoja.i, j = i + +b.dataset.v; if (j < 0 || j >= L.length) return; [L[i], L[j]] = [L[j], L[i]]; hoja.i = j; guardar(); pinta(); b.textContent = `Ahora es el ${j + 1}.º`; },
  quitar() { const L = S.plan[diaDe(sel)].ej, i = hoja.i, n = L[i].n; alCerrar = null; $('dlg').close(); accion(`${n} fuera de la rutina`, () => L.splice(i, 1)); },
  semana() { edita('Mover días', '', 'Semana cambiada'); hSemana(); },
  inter(b) { const f = b.dataset.v, g = b.dataset.g, a = diaDe(f), c = diaDe(g); ponDia(f, c); ponDia(g, a); guardar(); hSemana(); },
  semNormal() { for (let i = 0; i < 7; i++) { const f = mas(lunes(sel), i); if (!hayTrabajo(S.ses[f])) { delete S.dias[f]; if (S.ses[f]) S.ses[f].dia = S.semana[fechaDe(f).getDay()]; } } guardar(); hSemana(); },
  semFija() { for (let i = 0; i < 7; i++) { const f = mas(lunes(sel), i); S.semana[fechaDe(f).getDay()] = diaDe(f); } guardar(); $('dlg').close(); },
  bici() { if (bici) { biciPara(); pinta(); return; } biciN = +$('bN').value; bici = {t0: Date.now(), n: biciN, f: sel, fase: 0}; bici.id = setInterval(biciTic, 250); pita(990, 250); pantalla(); pinta(); },
  comida(b) { const c = comidasDe(sel, dietaTodo).find(q => q.id === b.dataset.v), m = S.comido[sel] ||= {}, t = c.items.every(i => m[i.id]); for (const i of c.items) if (t) delete m[i.id]; else m[i.id] = 1; guardar(); pinta(); },
  dietaTodo() { dietaTodo = !dietaTodo; pinta(); },
  dietaEd() { edita('Editar dieta', '', 'Dieta cambiada'); hDieta(); },
  itemNo(b) { const [i, j] = b.dataset.v.split(',').map(Number), c = S.dieta.comidas; c[i].items.splice(j, 1); if (!c[i].items.length) c.splice(i, 1); guardar(); hDieta(); },
  itemMas(b) { const i = +b.dataset.v, L = S.dieta.comidas[i].items; L.push({id: nuevoId(), n: 'Alimento', g: null, u: 'g', c: 'siempre'}); guardar(); hDieta(); const q = $(`dn-${i}-${L.length - 1}`); q.focus(); q.select(); },
  comidaMas() { S.dieta.comidas.push({id: nuevoId(), n: 'Comida', items: [{id: nuevoId(), n: 'Alimento', g: null, u: 'g', c: 'siempre'}]}); guardar(); hDieta(); const q = $(`dm-${S.dieta.comidas.length - 1}`); q.focus(); q.select(); },
  arroz(b) { const [c, a] = b.dataset.v.split(',').map(Number), e = S.dieta.escalera; accion('Dieta actualizada', () => { const x = itemDe(e.cena), y = itemDe(e.comida); S.cambiosDieta.push({f: hoy, t: [x.g !== c && `arroz de la cena, de ${x.g} a ${c} g`, y.g !== a && `arroz de la comida, de ${y.g} a ${a} g`].filter(Boolean).join('; ')}); x.g = c; y.g = a; S.cfg.arrozAt = hoy; }); },
  pesoNo(b) { accion('Pesada borrada', () => delete S.pesos[b.dataset.v]); },
  gym(b) { hGym(b.dataset.v); },
  gymMas() { const n = $('gN').value.trim(); if (!n) return; let id = slug(n); while (S.gyms.some(g => g.id === id)) id += '-2'; $('dlg').close(); accion(`${n} añadido`, () => S.gyms.push({id, n})); },
  gymNo() { const {id} = hoja, n = nomGym(id); alCerrar = null; $('dlg').close(); accion(`${n} borrado`, () => { S.gyms = S.gyms.filter(g => g.id !== id); if (S.cfg.gym === id) S.cfg.gym = S.gyms[0].id; for (const p of Object.values(S.plan)) for (const e of p.ej || []) if (e.sub) delete e.sub[id]; }); },
  subNo(b) { for (const p of Object.values(S.plan)) for (const e of p.ej || []) if (e.id === b.dataset.v && e.sub) delete e.sub[hoja.id]; guardar(); b.closest('div').remove(); },
  informe(b) { const t = informe(+b.dataset.v); hoja = {txt: t}; abre('Resumen para una IA', `<button class="pri" data-a="infCopia">Copiar texto</button>${PREVIA ? '' : '<button data-a="infArch">Guardar o enviar archivo</button>'}<textarea id="iTxt" readonly rows="14" aria-label="Resumen">${esc(t)}</textarea><p class="mut peq">Lleva tu peso y tus notas: compártelo solo donde quieras que se lean.</p>`); },
  async infCopia(b) { b.textContent = await copiar(hoja.txt, 'iTxt') ? 'Copiado' : 'No se pudo: selecciona el texto y cópialo'; },
  infArch() { entregar(`resumen-${hoy}.txt`, hoja.txt, 'text/plain'); },
  importar() { hoja = {}; abre('Importar cambios', '<label>Pega aquí la respuesta de la IA<textarea id="mTxt" rows="8"></textarea></label><button class="pri" data-a="mLeer">Ver qué cambia</button><p class="err" id="err" hidden></p><div id="mVer"></div>'); },
  mLeer() { $('err').hidden = true; $('mVer').innerHTML = ''; try { hoja = leeCambios($('mTxt').value); $('mVer').innerHTML = hoja.dif.map(d => `<b>${esc(d.n)}</b><ul style="margin:4px 0 12px">${d.ds.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`).join('') + '<button class="pri" data-a="mSi">Aceptar cambios</button>'; $('mVer').scrollIntoView({block: 'nearest'}); } catch (e) { error(e.message); } },
  mSi() { const {out, nuevo} = hoja; $('dlg').close(); accion(nuevo ? 'Gyms actualizados' : 'Rutina actualizada', () => { if (nuevo) { S = limpia(nuevo); return; } for (const k in out) S.plan[k].ej = out[k]; }); },
  copia() { hCopia(); },
  async copiaArch() { if (await entregar(`copia-fitness-${hoy}.json`, textoCopia(), 'application/json')) { $('dlg').close(); copiaHecha(); toast('Copia creada. Comprueba que se ha guardado.'); } },
  async copiaTxt(b) { const v = await copiar($('cTxt').value, 'cTxt'); b.textContent = v ? 'Copiado' : 'No se pudo: selecciona el texto y cópialo'; if (v) copiaHecha(); },
  restaurar() { hRestaurar(); }, rLeer() { verCopia($('rTxt').value); },
  inicial() { S = conAjuste(limpia(window.INICIAL)); dañado = null; guardar(); pinta(); },
  rSi() { const n = conAjuste(hoja.n); $('dlg').close(); tab = 'entreno'; sel = hoy; if (S) accion('Datos restaurados', () => { S = n; }); else { S = n; dañado = null; guardar(); pinta(); } },
  ejemplo() { S = limpia(EJEMPLO()); guardar(); pinta(); },
  bajaDañado() { bajar('datos-dañados.txt', dañado, 'text/plain'); }
};
/* Si cambias el peso de una serie, las siguientes sin rellenar lo proponen. */
function siguientes(id) { const x = ejsDe(sel).find(o => o.x.id === id)?.x; if (!x) return; for (let i = 0; $(`k-${id}-${i}`); i++) { const v = valores(x, i).kg; $(`k-${id}-${i}`).placeholder = v == null ? '' : n2(v); } }

document.addEventListener('click', ev => { const b = ev.target.closest('[data-a]'); if (b && !b.disabled) A[b.dataset.a]?.(b); });
document.addEventListener('submit', ev => {
  ev.preventDefault(); if (ev.target.id !== 'pwForm') return;
  const k = num($('pwKg').value), f = $('pwF').value || hoy; if (!(k >= 30 && k <= 250)) { $('pwKg').focus(); toast('Escribe un peso en kilos, por ejemplo 75,2'); return; }
  accion(`${n2(k)} kg apuntados el ${fmt(f)}`, () => { S.pesos[f] = k; });
});
document.addEventListener('input', ev => {
  const t = ev.target, d = t.dataset;
  if (d.k) { ponSet(d.e, idx(t), d.k, num(t.value)); if (d.k === 'kg') siguientes(d.e); guardar(); return; }
  if (t.id === 'nota') { sesion(sel).nota = t.value; guardar(); return; }
  if (t.id === 'cocido') { cocido = t.value; reparto(); return; }
  if (t.id === 'perfil') { S.cfg.perfil = t.value; guardar(); return; }
  if (t.id === 'pMin' || t.id === 'pMax') { const a = num($('pMin').value), b = num($('pMax').value); if (a > 0 && b > a) S.cfg.peso = {min: a, max: b}; else if (a == null && b == null) delete S.cfg.peso; guardar(); return; }
  if (d.tec) { if (t.value.trim() === tecBase(defDe(d.tec)).trim()) delete S.tec[d.tec]; else S.tec[d.tec] = t.value; guardar(); return; }
  if (t.id === 'gN' && hoja.id) { const g = S.gyms.find(q => q.id === hoja.id); if (g && t.value.trim()) g.n = t.value.trim(); guardar(); return; }
  if (d.desc) { ejsDe(sel)[+d.desc].x.d = t.value; guardar(); return; }
  if (d.ed) {
    const x = ejsDe(sel)[hoja.i].x, k = d.ed, v = t.value;
    if (k === 'n') { if (v.trim()) x.n = v; } else if (k === 's') x.s = Math.min(20, Math.max(1, parseInt(v) || 1)); else if (k === 'ap') { x.ap = t.checked; $('calw').hidden = !t.checked; }
    else if (k === 'u') { x.u = UN(v); if (v === 'seg') x.rep = 'seg'; else delete x.rep; } else if (['kg', 'inc', 'apKg', 'apR'].includes(k)) x[k] = num(v); else x[k] = v;
    guardar(); return;
  }
  if (d.dm) { S.dieta.comidas[+d.dm].n = t.value; guardar(); return; }
  if (d.di) { const [i, j, k] = d.di.split(','), x = S.dieta.comidas[i].items[j]; if (k === 'g') { const p = t.value.split('-'); x.g = num(p[0]); if (num(p[1]) != null) x.max = num(p[1]); else delete x.max; } else x[k] = t.value; guardar(); }
});
document.addEventListener('change', ev => {
  const t = ev.target;
  if (t.dataset.desc || t.dataset.ed === 'd') { const x = ejsDe(sel)[+(t.dataset.desc ?? hoja.i)].x; t.value = x.d = descanso(t.value); if (!x.d) delete x.d; guardar(); }
  else if (t.id === 'hecho') { sesion(sel).hecho = t.checked; guardar(); pinta(); }
  else if (t.id === 'gymSel') { const hecho = tab === 'entreno' && hayTrabajo(S.ses[sel]); if (hecho) S.ses[sel].gym = t.value; if (!hecho || sel >= hoy) S.cfg.gym = t.value; guardar(); pinta(); }
  else if (t.id === 'gT') { const g = S.gyms.find(q => q.id === hoja.id); if (g) { g.tema = t.value; guardar(); cabecera(); } }
  else if (t.id === 'exSel') { exSel = t.value; graficas(); }
  else if (t.dataset.food) { const m = S.comido[sel] ||= {}; if (t.checked) m[t.dataset.food] = 1; else delete m[t.dataset.food]; guardar(); pinta(); }
  else if (t.dataset.sem) { ponDia(t.dataset.sem, t.value); guardar(); hSemana(); }
  else if (t.id === 'rArch' && t.files[0]) { const f = t.files[0]; if (f.size > 2e7) return error('Ese archivo es demasiado grande.'); f.text().then(verCopia, () => error('No he podido abrir el archivo.')); }
});
document.addEventListener('visibilitychange', () => {
  if (document.hidden) return; if (bici) pantalla();
  const n = ymd(new Date()); if (n !== hoy) { if (sel === hoy) sel = n; hoy = n; if (!$('dlg').open) pinta(); }
});
/* Otra pestaña abierta ha guardado: coger lo más nuevo. */
addEventListener('storage', ev => { if (ev.key === CLAVE && ev.newValue) { try { S = limpia(JSON.parse(ev.newValue)); if (!$('dlg').open) pinta(); } catch (e) {} } });
let ancho = innerWidth; addEventListener('resize', () => { if (innerWidth !== ancho) { ancho = innerWidth; graficas(); } });

/* Botón Atrás de Android: cierra la ventana abierta o vuelve a Entreno. Devuelve false si toca salir. */
window.atras = () => { if ($('dlg').open) { $('dlg').close(); return true; } if (S && tab !== 'entreno') { tab = 'entreno'; pinta(); scrollTo(0, 0); return true; } return false; };

if (S && window.AJUSTE) { const n = conAjuste(S); if (n !== S) { S = n; guardar(); } }
pinta();
if (!PREVIA && !MOVIL && 'serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
}
