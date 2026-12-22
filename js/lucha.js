/* La Ronda · el combate. Motor de dibujo sin dependencias: cada fotograma sale solo del instante t, así que se puede pausar, repetir o exportar.
   window.Lucha = {cartel, combate, foto}. La app le pasa los luchadores y lo que ha bebido cada uno; aquí solo se dibuja. */
(() => {
const TINTA = '#120B14', HUESO = '#FFF4E2', ORO = '#FFD21F', LADO = [{c:'#FF2F43', o:'#B50D2C', l:'#FF7A5C'}, {c:'#1C86FF', o:'#0A3FB0', l:'#5CC8FF'}];
const GOTA = {cerveza:'#FFC531', copa:'#8FE0FF', chupito:'#FF5FA8', tinto:'#F0384F', vino:'#A31B4E', otros:'#6BDB74', agua:'#6CCBF5'};
const GOLPE = {cerveza:['jarra', '¡JARRAZO!'], copa:['lanza', '¡COPAZO!'], chupito:['rafaga', '¡RÁFAGA!'], tinto:['gancho', '¡TINTAZO!'], vino:['lanza', '¡DESCORCHE!'], otros:['lanza', '¡GOLPE RARO!'], agua:['agua', 'AGUA. SABIO.']};
const cl = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x, mix = (a, b, k) => a + (b - a) * k, tr = (t, a, b) => cl((t - a) / (b - a));
const out = k => 1 - (1 - k) ** 3, in3 = k => k ** 3, io = k => k < .5 ? 4 * k ** 3 : 1 - (-2 * k + 2) ** 3 / 2, back = (k, s = 1.9) => 1 + (s + 1) * (k - 1) ** 3 + s * (k - 1) ** 2;
const rnd = n => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }, PI = Math.PI;
const imgs = {}, img = src => { if (!src) return null; if (!imgs[src]){ const i = new Image(); i.src = src; imgs[src] = i; } return imgs[src]; }, ok = i => i && i.complete && i.naturalWidth;
const espera = l => Promise.race([Promise.all(l.filter(Boolean).map(i => i.complete ? 0 : new Promise(r => { i.onload = i.onerror = r; }))), new Promise(r => setTimeout(r, 2500))]);
const fuente = () => document.fonts ? Promise.race([document.fonts.load('900 italic 40px Lucha', 'KO¡ÁÑ'), new Promise(r => setTimeout(r, 2000))]) : Promise.resolve();
const bebImg = k => img(k === 'agua' ? 'iconos/agua.webp' : `bebidas/${k}.webp`), bebS = {};
const bebida = k => { if (bebS[k]) return bebS[k]; const i = bebImg(k); if (!ok(i)) return null; const q = document.createElement('canvas'); q.width = q.height = 176; q.getContext('2d').drawImage(i, 0, 0, 176, 176); q.complete = true; q.naturalWidth = 176; return bebS[k] = q; };
const pts = n => (Math.round(n * 10) / 10).toString().replace('.', ',');

/* ---------- letras ---------- */
// cada rótulo se pinta una vez en su propio lienzo y luego solo se mueve: es lo que más cuesta de todo
const rot = new Map(), regla = document.createElement('canvas').getContext('2d');
function rotulo(s, h, d, b, f, cf, cb){
  const id = [s, h, d, b, f, cf, cb].join('|'); let r = rot.get(id); if (r) return r; const F = `900 italic ${h}px Lucha, Anton, sans-serif`, E = h > 200 ? 1 : 2; regla.font = F; const w = regla.measureText(s).width, m = b + 4 + h * .2, k = document.createElement('canvas'); k.width = Math.ceil((w + m * 2 + d) * E); k.height = Math.ceil((h * 1.35 + m + d) * E);
  const c = k.getContext('2d'); c.scale(E, E); c.font = F; c.lineJoin = 'round'; c.translate(m, h * 1.05 + b); if (d){ c.fillStyle = c.strokeStyle = cf; c.lineWidth = b * 2; for (let i = d; i > 0; i -= Math.max(1.5, d / 5)){ if (b) c.strokeText(s, i * .55, i); c.fillText(s, i * .55, i); } }
  if (b){ c.strokeStyle = cb; c.lineWidth = b * 2; c.strokeText(s, 0, 0); } c.fillStyle = f; c.fillText(s, 0, 0); r = {k, w, x:m, y:h * 1.05 + b, W:k.width / E, H:k.height / E}; if (document.fonts && !document.fonts.check('900 italic 40px Lucha')) return r; if (rot.size > 140) rot.clear(); rot.set(id, r); return r;
}
function letras(c, s, x, y, h, o = {}){
  const r = rotulo(s, Math.round(h), Math.round(o.fondo || 0), Math.round(o.borde || 0), o.f || HUESO, o.cf || TINTA, o.cb || TINTA), z = (o.z || 1) * (o.max && r.w > o.max ? o.max / r.w : 1);
  c.save(); c.translate(x, y); if (o.rot) c.rotate(o.rot); c.scale(z, z); if (o.a != null) c.globalAlpha *= o.a; c.drawImage(r.k, -r.x - (o.al === 'left' ? 0 : o.al === 'right' ? r.w : r.w / 2), -r.y, r.W, r.H); c.restore(); return r.w * z;
}
const placa = (c, x, y, w, h, f, sk = .28) => { c.fillStyle = f; c.beginPath(); c.moveTo(x + h * sk, y); c.lineTo(x + w + h * sk, y); c.lineTo(x + w - h * sk, y + h); c.lineTo(x - h * sk, y + h); c.closePath(); c.fill(); };

/* ---------- el muñeco ---------- */
const GUARDIA = {x:0, y:0, rot:0, sx:1, sy:1, hr:0, hx:0, hy:0, g1:[46, -94], g2:[24, -78], pie:0, lleva:null, lr:0, blanco:0};
const linea = (c, w, s) => { c.lineWidth = w; c.strokeStyle = s; c.stroke(); };
const caras = new Map();
function cara(f){ // la cara recortada y con sus aros, una vez
  const lista = ok(f.img), id = (f.img ? f.img.src : f.emo) + lista; let k = caras.get(id); if (k) return k; k = document.createElement('canvas'); k.width = k.height = 424; const c = k.getContext('2d'), r = 46; c.scale(4, 4); c.translate(53, 53); const o = (q, s) => { c.beginPath(); c.arc(0, 0, q, 0, 7); c.fillStyle = s; c.fill(); }; o(r + 7, TINTA); o(r + 3.5, HUESO); c.beginPath(); c.arc(0, 0, r, 0, 7); c.clip();
  if (lista){ const i = f.img, m = Math.min(i.naturalWidth, i.naturalHeight); c.drawImage(i, (i.naturalWidth - m) / 2, (i.naturalHeight - m) / 2, m, m, -r, -r, r * 2, r * 2); } else { c.fillStyle = '#3A2350'; c.fillRect(-r, -r, r * 2, r * 2); c.font = `${r * 1.2}px sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(f.emo || '🍺', 0, r * .08); } if (caras.size > 40) caras.clear(); caras.set(id, k); return k;
}
function cabeza(c, f, r, blanco){ const e = r / 46 * 53; c.drawImage(cara(f), -e, -e, e * 2, e * 2); if (blanco){ c.beginPath(); c.arc(0, 0, r, 0, 7); c.fillStyle = '#fff'; c.fill(); } }
function muneco(c, f, lado, p, sinSombra){
  const L = LADO[lado], d = lado ? -1 : 1, brazo = (sx, sy, g, col) => { c.beginPath(); c.moveTo(sx, sy); const mx = (sx + g[0]) / 2 - 6, my = (sy + g[1]) / 2 + 13; c.quadraticCurveTo(mx, my, g[0], g[1]); c.lineCap = 'round'; linea(c, 21, TINTA); linea(c, 12, col); },
    guante = (g, r) => { c.save(); c.translate(g[0], g[1]); c.beginPath(); c.arc(0, 0, r, 0, 7); c.fillStyle = L.c; c.fill(); linea(c, 5, TINTA); c.beginPath(); c.arc(-r * .15, -r * .2, r * .62, 3.6, 5.2); linea(c, 4.5, L.l); c.beginPath(); c.arc(r * .5, r * .35, r * .3, 0, 7); c.fillStyle = L.c; c.fill(); linea(c, 3.5, TINTA); c.restore(); };
  c.save(); c.translate(p.x, 0);
  if (!sinSombra){ const k = cl(1 - p.y / 190, .25); c.fillStyle = 'rgba(18,11,20,.34)'; c.beginPath(); c.ellipse(0, 3, 50 * k, 11 * k, 0, 0, 7); c.fill(); }
  c.translate(0, -p.y); c.scale(d, 1); c.translate(0, -70); c.rotate(p.rot); c.translate(0, 70); c.scale(p.sx, p.sy); c.lineJoin = 'round';
  brazo(-6, -84, p.g2, L.o); guante(p.g2, 19);
  for (const s of [-1, 1]){ const a = s * p.pie; c.beginPath(); c.moveTo(s * 13, -34); c.lineTo(s * 17 + a, -8 - Math.max(0, a * s) * .3); c.lineCap = 'round'; linea(c, 23, TINTA); linea(c, 13, L.o); c.beginPath(); c.ellipse(s * 17 + a + 6, -6 - Math.max(0, a * s) * .3, 17, 9.5, 0, 0, 7); c.fillStyle = HUESO; c.fill(); linea(c, 5, TINTA); }
  c.beginPath(); c.moveTo(-28, -92); c.quadraticCurveTo(0, -104, 28, -92); c.lineTo(31, -46); c.lineTo(-31, -46); c.closePath(); c.fillStyle = L.c; c.fill(); linea(c, 6, TINTA); c.fillStyle = L.o; c.beginPath(); c.moveTo(-28, -90); c.lineTo(-10, -96); c.lineTo(-13, -47); c.lineTo(-30, -47); c.fill();
  c.beginPath(); c.moveTo(-32, -52); c.lineTo(32, -52); c.lineTo(36, -24); c.lineTo(4, -24); c.lineTo(0, -32); c.lineTo(-4, -24); c.lineTo(-36, -24); c.closePath(); c.fillStyle = HUESO; c.fill(); linea(c, 5, TINTA); c.fillStyle = ORO; c.fillRect(-32, -54, 64, 8);
  const alto = p.g1[1] < -150; if (alto) brazo(10, -84, p.g1, L.c);
  c.save(); c.translate(p.hx, -140 + p.hy); c.rotate(p.hr); c.scale(d, 1); cabeza(c, f, 46, p.blanco); c.restore();
  if (!alto) brazo(10, -82, p.g1, L.c);
  if (p.lleva && ok(bebida(p.lleva))){ c.save(); c.translate(p.g1[0], p.g1[1]); c.rotate(p.lr); c.drawImage(bebida(p.lleva), -31, -56, 66, 66); c.restore(); }
  guante(p.g1, 22); c.restore();
}

/* ---------- el cartel: dos planchas y un rayo ---------- */
let trama = null; const puntos = c => { if (!trama){ const k = document.createElement('canvas'); k.width = 260; k.height = 520; const x = k.getContext('2d'); x.fillStyle = '#000'; for (let i = 0; i < 26; i++) for (let j = 0; j < 52; j++){ const r = 5.2 * (1 - i / 24) - .4; if (r > .3){ x.beginPath(); x.arc(i * 10 + (j % 2) * 5, j * 10, r, 0, 7); x.fill(); } } trama = k; } return trama; };
// k: 0 = cartel pequeño de la página, 1 = pantalla completa
function cartel(c, w, h, s){
  const k = s.k || 0, t = s.t || 0, inc = mix(.13, .24, k) * w, m = w / 2, ea = s.a == null ? 1 : s.a, eb = s.b == null ? 1 : s.b, sep = s.sep || 0;
  const plancha = (lado, e, f) => {
    if (!f) return; const L = LADO[lado], sg = lado ? 1 : -1, dx = sg * ((1 - e) * w * .75 + sep * w * .8), dy = -sg * sep * h * .12; c.save(); c.translate(dx, dy);
    c.beginPath(); if (lado){ c.moveTo(m + inc, -2); c.lineTo(w * 1.8, -2); c.lineTo(w * 1.8, h + 2); c.lineTo(m - inc, h + 2); } else { c.moveTo(-w * .8, -2); c.lineTo(m + inc, -2); c.lineTo(m - inc, h + 2); c.lineTo(-w * .8, h + 2); } c.closePath();
    c.save(); c.clip(); c.fillStyle = L.c; c.fillRect(-w, -2, w * 3, h + 4);
    c.fillStyle = L.o; for (let i = 0; i < 9; i++){ const x = ((i * .23 + t * .035 * (lado ? -1 : 1)) % 1 + 1) % 1 * w * 1.9 - w * .45, g = 5 + rnd(i + lado * 9) * 16; c.globalAlpha = .55; c.beginPath(); c.moveTo(x + h * .28, -2); c.lineTo(x + h * .28 + g, -2); c.lineTo(x - h * .28 + g, h + 2); c.lineTo(x - h * .28, h + 2); c.fill(); }
    c.globalAlpha = .3; c.save(); if (lado){ c.translate(w, 0); c.scale(-1, 1); } c.drawImage(puntos(), 0, 0, w * .5, h); c.restore(); c.globalAlpha = 1;
    // nombre gigante detrás
    letras(c, f.n.toUpperCase(), lado ? w - 8 : 8, h * (lado ? .3 : .3) + (lado ? h * .02 : 0), h * mix(.32, .15, k), {al:lado ? 'right' : 'left', f:L.o, a:.75, max:w * 1.1});
    const z = mix(h / 176, w / 176, k), px = mix(lado ? w * .755 : w * .245, lado ? w * .7 : w * .3, k), py = mix(h * 1.1, lado ? h * .6 : h * .93, k), r = Math.sin(t * 3 + lado * 1.7), burla = s.burla || 0;
    c.save(); c.translate(px, py); c.scale(z, z); muneco(c, f, lado, {...GUARDIA, sy:1 + r * .012, sx:1 - r * .01, hr:r * .03 + burla * (lado ? -.1 : .1), hy:r * 1.5, g1:[46 + burla * 16, -92 + r * 3 - burla * 12], g2:[22 - burla * 4, -78 - r * 3 - burla * 20]}, true); c.restore(); c.restore();
    c.beginPath(); c.moveTo(m + inc, -2); c.lineTo(m - inc, h + 2); linea(c, 13, TINTA); linea(c, 6, HUESO); c.restore();
  };
  plancha(1, eb, s.fb); plancha(0, ea, s.fa);
  if (sep > .02) return;
  [s.fa, s.fb].forEach((f, lado) => { if (!f) return; const e = lado ? eb : ea, H = mix(38, 58, k), W = mix(w * .43, w * .6, k), x = lado ? w - W - 6 : 6, y = mix(h - H - 32, lado ? h * .6 : h * .9 - H, k), dx = (lado ? 1 : -1) * (1 - e) * w; placa(c, x + dx, y, W, H, TINTA); letras(c, f.n.toUpperCase(), x + dx + W / 2, y + H * .81, H * .92, {max:W * .86}); const pw = mix(74, 104, k), ph = mix(21, 30, k), qx = lado ? x + W - pw - 2 : x + 2; placa(c, qx + dx, y - ph * .62, pw, ph, ORO); letras(c, `${pts(f.pts)} PTS`, qx + dx + pw / 2, y - ph * .62 + ph * .82, ph * .92, {f:TINTA}); });
  const v = s.vs == null ? 1 : s.vs; if (v > 0) letras(c, 'VS', m, h * mix(.47, .43, k) + mix(16, 34, k), mix(66, 132, k), {f:ORO, borde:mix(5, 9, k), fondo:mix(8, 15, k), z:v, rot:-.07});
}

/* ---------- guion del combate ---------- */
function guion(A, B){
  const g = Math.abs(A.pts - B.pts) < .01 ? -1 : A.pts > B.pts ? 0 : 1, F = [A, B], W = g < 0 ? 0 : g, lista = l => F[l].bebe.slice().sort((a, b) => a.pts - b.pts).map(m => ({...m, l}));
  const mw = lista(W), ml = lista(1 - W), agua = mw.findIndex(m => m.t === 'agua'); if (agua >= 0) mw.unshift(mw.splice(agua, 1)[0]);
  const fin = mw.pop(), seq = [...mw.map((m, i) => [(i + .55) / (mw.length + .01), m]), ...ml.map((m, i) => [(i + .5) / ml.length, m])].sort((a, b) => a[0] - b[0]).map(x => x[1]); if (fin) seq.push(fin);
  const hp = [100, 100], cura = l => F[l].bebe.some(m => m.t === 'agua') ? 8 : 0, max = Math.max(A.pts, B.pts, .1); let t = 3.05;
  seq.forEach((m, i) => { const otro = 1 - m.l, ult = i === seq.length - 1; m.tipo = GOLPE[m.t][0]; m.rot = GOLPE[m.t][1]; m.t0 = t; m.imp = m.tipo === 'rafaga' ? .46 : m.tipo === 'agua' ? .42 : m.tipo === 'lanza' ? .44 : .4; m.stop = ult ? .3 : .075; m.dur = ult ? 9 : m.tipo === 'agua' ? .98 : 1.06; m.ult = ult; m.v = ult || m.t === 'agua' ? 1 : 1 + Math.min(.5, i * .085); m.I = m.imp; m.imp /= m.v; m.dur /= m.v; m.antes = hp.slice();
    if (m.t === 'agua') hp[m.l] = Math.min(100, hp[m.l] + 8); else { const d = otro === 1 - W ? m.pts / max * (100 + cura(otro)) : m.pts / max * 88; hp[otro] = Math.max(ult ? 0 : 4, hp[otro] - d); if (ult) hp[otro] = 0; } if (ult && g < 0) hp[0] = hp[1] = 0;
    m.luego = hp.slice(); m.slot = seq.slice(0, i).filter(x => x.l === m.l).length; t += m.dur; });
  const u = seq[seq.length - 1], ko = u ? u.t0 + u.imp : 3; return {seq, g, ko, res:ko + 2.95, fin:ko + 5.3};
}

/* ---------- la escena ---------- */
function escena(o){
  const G = guion(o.a, o.b), F = [o.a, o.b], gana = G.g < 0 ? 0 : G.g, pierde = 1 - gana, gritos = [];
  const pub = (o.publico || []).slice(0, 7);
  function poses(t){ // pose de los dos y golpe en curso
    const P = [0, 1].map(l => { const r = Math.sin(t * 5.2 + l * 2), b = Math.abs(Math.sin(t * 5.2 + l)); return {...GUARDIA, x:l ? 74 : -74, y:b * 3, sy:1 + r * .015, sx:1 - r * .012, hr:r * .035, hy:r * 1.5, g1:[46 + r * 3, -94 + r * 4], g2:[24 - r * 3, -78 - r * 4], pie:r * 2}; }), fx = [];
    let act = null, u = 0;
    for (const m of G.seq){ if (t < m.t0) break; let q = t - m.t0; if (q > m.imp) q = q < m.imp + m.stop ? m.imp : q - m.stop; if (m.ult && q > m.imp) q = m.imp + (q - m.imp < .9 ? (q - m.imp) * .42 : (q - m.imp) - .522); act = m; u = q * m.v; if (t < m.t0 + m.dur) break; }
    if (act && act.t !== 'agua'){
      const m = act, a = P[m.l], b = P[1 - m.l], s = m.l ? -1 : 1, I = m.I, h = u - I;
      if (m.tipo === 'jarra'){ const c1 = out(tr(u, 0, .2)), c2 = in3(tr(u, .22, I)), v = io(tr(u, I + .12, I + .5)); a.x += s * (mix(-14 * c1, 74, c2) * (1 - v)); a.y += Math.sin(PI * tr(u, .14, I + .1)) * 62; a.rot = (mix(-.24 * c1, .3, c2)) * (1 - v); a.lleva = u < I + .02 ? m.t : null; a.g1 = [mix(mix(46, -26, c1), 62, c2) * (1 - v) + 46 * v, mix(mix(-94, -188, c1), -112, c2) * (1 - v) - 94 * v]; a.lr = mix(-.9 * c1, 1.5, c2); }
      else if (m.tipo === 'lanza'){ const c1 = out(tr(u, 0, .2)), c2 = out(tr(u, .22, .32)), v = io(tr(u, .5, .8)); a.x += s * mix(-16 * c1, 16, c2) * (1 - v); a.rot = mix(-.2 * c1, .22, c2) * (1 - v); a.lleva = u < .25 ? m.t : null; a.g1 = [mix(mix(46, -40, c1), 88, c2) * (1 - v) + 46 * v, mix(mix(-94, -150, c1), -120, c2) * (1 - v) - 94 * v]; a.lr = -1 * c1; a.sy *= 1 - .08 * c1 * (1 - c2); if (u >= .25 && u < I){ const k = tr(u, .25, I); fx.push(['vuela', m.t, mix(a.x + s * 82, b.x - s * 20, k), mix(-150, -142, k) - Math.sin(PI * k) * 26, s * k * 13]); } }
      else if (m.tipo === 'rafaga'){ const c1 = out(tr(u, 0, .16)), v = io(tr(u, I + .14, I + .5)); a.x += s * mix(mix(0, -8, c1), 40, out(tr(u, .16, .24))) * (1 - v); const jab = [.24, .35, I].map(q => Math.exp(-(((u - q) / .042) ** 2))), z = Math.max(jab[0], jab[2]); a.g1 = [46 + z * 44, -94 - z * 30]; a.g2 = [24 + jab[1] * 66, -78 - jab[1] * 46]; a.lleva = u < I ? m.t : null; a.lr = .5; a.rot = .12 * (1 - v) * c1; b.x += s * (jab[0] + jab[1]) * 9; b.hr += (jab[0] - jab[1]) * .3; }
      else { const c1 = out(tr(u, 0, .22)), c2 = out(tr(u, .26, I + .04)), v = io(tr(u, I + .2, I + .55)); a.x += s * 56 * out(tr(u, .1, .3)) * (1 - v); a.sy *= 1 - .24 * c1 * (1 - c2); a.sx *= 1 + .14 * c1 * (1 - c2); a.y += Math.sin(PI * tr(u, .28, I + .4)) * 46; a.rot = mix(.2 * c1, -.26, c2) * (1 - v); a.lleva = u < I ? m.t : null; a.g1 = [mix(mix(46, 34, c1), 52, c2), mix(mix(-94, -40, c1), -196, c2) * (1 - v) - 94 * v]; a.lr = .3; }
      if (h >= 0 && !m.ult){ const e = Math.exp(-h * 5.5), k = Math.sin(Math.min(h * 9, PI)); b.x += s * (30 * out(tr(h, 0, .12)) * (1 - io(tr(h, .25, .6)))); b.hr += s * -1 * (m.l ? 1 : -1) * .5 * e * Math.cos(h * 20) * -s; b.hx = -14 * e; b.rot = -.22 * k * e * 2; b.y += m.tipo === 'gancho' ? Math.sin(PI * tr(h, 0, .42)) * 58 : 0; b.sy *= 1 - .2 * Math.exp(-h * 16); b.sx *= 1 + .16 * Math.exp(-h * 16); b.blanco = h < .05 ? 1 : 0; b.g1 = [40 - 20 * e, -94 + 46 * e]; b.g2 = [18 - 26 * e, -78 + 40 * e]; }
      if (h >= 0 && m.ult){ [1 - m.l, ...(G.g < 0 ? [m.l] : [])].forEach(l => { const q = P[l], z = l ? 1 : -1, k = h; q.x = (l ? 74 : -74) + z * k * 95; q.y = Math.max(0, 430 * k - 520 * k * k) + 20 * Math.exp(-k * 9); q.rot = -k * 7.5; q.blanco = h < .03 ? 1 : 0; q.g1 = [70, -130]; q.g2 = [-54, -120]; q.pie = 22; q.hr = -k * 2; }); }
      if (h >= 0) fx.push(['zas', m, h, b.x, m.tipo === 'jarra' ? -178 : m.tipo === 'gancho' ? -118 : -140]);
      if (m.tipo === 'rafaga') [.24, .35].forEach((q, i) => { if (u > q && u < q + .16) fx.push(['chispa', u - q, b.x - s * 26, -128 - i * 26]); });
    } else if (act){ const m = act, a = P[m.l], k = out(tr(u, 0, .22)) * (1 - io(tr(u, .7, .95))); a.g1 = [mix(46, 34, k), mix(-94, -150, k)]; a.lleva = u < .82 ? 'agua' : null; a.lr = -1.3 * k; a.hr -= .3 * k; a.rot = -.1 * k; fx.push(['cura', m, u, a.x]); }
    if (G.g >= 0 && t > G.ko + 1.1){ const k = back(tr(t, G.ko + 1.1, G.ko + 1.45)), q = P[gana], r = Math.sin(t * 8); q.g1 = [mix(46, 48, k), mix(-94, -204, k) + r * 5]; q.g2 = [mix(24, -46, k), mix(-78, -200, k) - r * 5]; q.y = Math.abs(Math.sin(t * 6)) * 16; q.rot = 0; q.lleva = null; q.x = mix(q.x, 0, tr(t, G.ko + 1.1, G.ko + 1.9)); }
    return {P, fx, act, u};
  }
  const golpeado = t => { let s = 0; for (const m of G.seq){ const q = t - m.t0 - m.imp; if (q > 0 && q < .5 && m.t !== 'agua') s = Math.max(s, (m.ult ? 2.2 : 1) * Math.exp(-q * 9)); } return s; };
  let fd = null, foc = null;
  function fondo(c, W, H, t){
    if (!fd || fd._w !== W || fd._h !== H){ fd = document.createElement('canvas'); fd._w = W; fd._h = H; fd.width = W * 1.5; fd.height = H * 1.5; const k = fd.getContext('2d'), m = W / 2, inc = W * .24, y0 = H * .6; k.scale(1.5, 1.5); [0, 1].forEach(l => { k.beginPath(); if (l){ k.moveTo(m + inc, 0); k.lineTo(W, 0); k.lineTo(W, H); k.lineTo(m - inc, H); } else { k.moveTo(0, 0); k.lineTo(m + inc, 0); k.lineTo(m - inc, H); k.lineTo(0, H); } k.fillStyle = LADO[l].o; k.fill(); }); k.fillStyle = 'rgba(18,11,20,.36)'; k.fillRect(0, 0, W, H); k.globalAlpha = .22; k.drawImage(puntos(), 0, 0, W * .6, y0); k.translate(W, 0); k.scale(-1, 1); k.drawImage(puntos(), 0, 0, W * .6, y0);
      foc = document.createElement('canvas'); foc.width = 160; foc.height = 240; const q = foc.getContext('2d'), g = q.createLinearGradient(0, 0, 0, 240); g.addColorStop(0, 'rgba(255,236,190,.4)'); g.addColorStop(1, 'rgba(255,236,190,0)'); q.fillStyle = g; q.beginPath(); q.moveTo(76, 0); q.lineTo(84, 0); q.lineTo(160, 240); q.lineTo(0, 240); q.fill(); }
    c.drawImage(fd, 0, 0, W, H); [-1, 1].forEach(s => { c.save(); c.translate(W / 2 + s * W * .34, -20); c.rotate(-s * .34 + Math.sin(t * .9 + s) * .14); c.drawImage(foc, -W * .2, 0, W * .4, H * .7); c.restore(); });
  }
  function publico(c, W, y, t, amp){ // la cuadrilla, detrás de las cuerdas
    c.fillStyle = TINTA; for (let i = 0; i < 15; i++){ const x = (i - 7) * 31, s = Math.abs(Math.sin(t * (3.5 + rnd(i) * 2) + i)) * (4 + amp * 16); c.beginPath(); c.arc(x, y - 6 - rnd(i + 3) * 12 - s, 17, 0, 7); c.fill(); c.fillRect(x - 21, y - s - 2, 42, 60); }
    pub.forEach((f, i) => { const x = (i - (pub.length - 1) / 2) * Math.min(56, 330 / pub.length), s = Math.abs(Math.sin(t * (4 + rnd(i + 8) * 2) + i * 2)) * (5 + amp * 22); c.save(); c.translate(x, y - 24 - s); c.rotate(Math.sin(t * 4 + i) * .1); c.scale(.46, .46); cabeza(c, f, 46, 0); c.restore(); });
  }
  function ring(c, t){ // lona y cuerdas, en unidades de mundo (suelo en y = 0)
    c.fillStyle = TINTA; c.beginPath(); c.moveTo(-190, -34); c.lineTo(190, -34); c.lineTo(290, 66); c.lineTo(-290, 66); c.fill(); c.fillStyle = '#F2E4CC'; c.beginPath(); c.moveTo(-184, -29); c.lineTo(184, -29); c.lineTo(272, 58); c.lineTo(-272, 58); c.fill();
    c.save(); c.scale(1, .3); c.beginPath(); c.arc(0, 44, 88, 0, 7); linea(c, 9, '#E3CFAE'); c.restore(); c.fillStyle = '#C9152F'; c.fillRect(-300, 62, 600, 20); c.fillStyle = TINTA; c.fillRect(-300, 80, 600, 120);
  }
  const cuerdas = (c, v) => [-128, -98, -68].forEach((y, i) => { c.beginPath(); c.moveTo(-186, y); c.quadraticCurveTo(v, y + 5, 186, y); linea(c, 9, TINTA); linea(c, 4.5, i === 1 ? HUESO : i ? LADO[1].c : LADO[0].c); });
  function zas(c, m, h, x, y){
    const s = m.l ? -1 : 1, col = GOTA[m.t], S = m.t0 * 37 | 0, G1 = m.ult ? 1.7 : 1; c.save(); c.translate(x - s * 14, y);
    if (h < .13){ const k = out(tr(h, 0, .06)); c.save(); c.rotate(rnd(S)); for (const [r, f] of [[92 * G1, TINTA], [78 * G1, col], [50 * G1, '#fff']]){ c.beginPath(); for (let i = 0; i < 22; i++){ const q = r * k * (i % 2 ? .52 : .8 + rnd(S + i) * .45), a = i / 22 * 2 * PI; c.lineTo(Math.cos(a) * q, Math.sin(a) * q); } c.fillStyle = f; c.fill(); } c.restore(); }
    for (let i = 0; i < 22 * G1; i++){ const a = -PI / 2 + (rnd(S + i) - .5) * 3.2 + s * .5, v = 130 + rnd(S + i + 50) * 260 * G1, px = Math.cos(a) * v * h, py = Math.sin(a) * v * h + 460 * h * h, r = (4 + rnd(S + i + 90) * 8) * (1 - tr(h, .35, .8)); if (r < .4 || py > 150) continue;
      if (i % 5 === 4){ c.save(); c.translate(px, py); c.rotate(h * 14 + i); c.fillStyle = '#fff'; c.beginPath(); c.moveTo(-r, r); c.lineTo(r * 1.2, 0); c.lineTo(-r * .4, -r); c.fill(); c.restore(); } else { c.beginPath(); c.arc(px, py, r + 2, 0, 7); c.fillStyle = TINTA; c.fill(); c.beginPath(); c.arc(px, py, r, 0, 7); c.fillStyle = col; c.fill(); } } c.restore();
  }
  // marcador: barras de vida y, debajo, lo que ya se ha lanzado
  const hueco = (l, i, W, y) => l ? W - 30 - i * 27 : 30 + i * 27, bien = (l, i) => i;
  function marcador(c, W, y, t, e){
    const w = W / 2 - 42;
    [0, 1].forEach(l => { let v = 100, r = 100; for (const m of G.seq){ const q = t - m.t0 - m.imp; if (q < 0) break; v = mix(m.antes[l], m.luego[l], out(tr(q, 0, .09))); r = mix(m.antes[l], m.luego[l], io(tr(q, .28, .75))); if (m.luego[l] > m.antes[l]) r = v; }
      const x = l ? W / 2 + 28 : 14, dx = (l ? 1 : -1) * (1 - e) * W * .7, baja = v < 28; c.save(); c.translate(dx, 0); placa(c, x - 3, y - 4, w + 6, 30, TINTA, .2); placa(c, x, y, w, 22, '#4A3650', .2);
      const barra = (k, f) => { if (k <= 0) return; const q = w * k / 100; placa(c, l ? x : x + w - q, y, q, 22, f, .2); }; barra(r, '#fff'); barra(v, baja ? (Math.sin(t * 18) > 0 ? '#FF3B30' : '#FFB4A8') : ORO); if (v > 0) { const q = w * v / 100; c.globalAlpha = .45; placa(c, l ? x : x + w - q, y + 2, q, 5, '#fff', .2); c.globalAlpha = 1; }
      letras(c, F[l].n.toUpperCase(), l ? W - 16 : 16, y - 9, 23, {al:l ? 'right' : 'left', borde:3, max:w}); c.restore(); });
    c.save(); c.translate(W / 2, y + 10); c.scale(e, e); c.rotate(PI / 4); c.fillStyle = TINTA; c.fillRect(-20, -20, 40, 40); c.fillStyle = LADO[0].c; c.fillRect(-15, -15, 30, 30); c.restore(); if (e > .6) letras(c, 'VS', W / 2 - 1, y + 17, 20);
  }
  // cada bebida viaja: golpe → marcador → recuento final
  function filas(W, H){ const a = Math.min(64, H * .078), y = H - (o.pie == null ? 142 : o.pie) - 2 * (a + 9) - 4; return [0, 1].map(k => { const l = k ? pierde : gana; return {l, y:y + k * (a + 9), h:a}; }); }
  function viajeras(c, W, H, y, t, Z){
    const fl = filas(W, H); G.seq.forEach(m => { const q = t - m.t0 - m.imp - .2; if (q < 0) return; const im = bebida(m.t); if (!ok(im)) return; const k = io(tr(q, 0, .42)), mx = Math.max(3, F[m.l].bebe.length), x1 = hueco(m.l, m.slot, W), y1 = y + 48, p0 = Z(m.l ? -46 : 46, -130); let x = mix(p0[0], x1, k), Y = mix(p0[1], y1, k) - Math.sin(PI * k) * 40, s = mix(70, 28, k), a = tr(q, 0, .08);
      const r = io(tr(t, G.res + .15 + m.slot * .07, G.res + .72 + m.slot * .07)); if (r > 0){ const f = fl.find(z => z.l === m.l), paso = Math.min(46, (W - 196) / mx), x2 = 106 + m.slot * paso; x = mix(x, x2, r); Y = mix(Y, f.y + f.h * .5, r) + Math.sin(PI * r) * 46 * (m.l ? -1 : 1); s = mix(s, Math.min(48, paso + 8), r); }
      c.save(); c.globalAlpha = a; c.translate(x, Y); c.rotate((1 - k) * 5 + Math.sin(PI * r) * 1.5); c.drawImage(im, -s / 2, -s / 2, s, s); c.restore(); if (m.n > 1 && (k === 1)){ letras(c, '×' + m.n, x + s * .34, Y + s * .5, mix(15, 22, r), {f:ORO, borde:3}); } });
  }
  function resultado(c, W, H, t){
    const yF = filas(W, H)[0].y - 15, hn = Math.min(96, H * .105), yN = yF - 31, yG = yN - hn * .84, u = t - G.res, L = LADO[gana], e = q => back(tr(u, q, q + .34)); if (G.g < 0){ c.fillStyle = '#E0A800'; } else c.fillStyle = L.c; c.fillRect(0, 0, W, H);
    c.save(); c.translate(W / 2, yG * .55); c.rotate(u * .12); c.fillStyle = G.g < 0 ? ORO : L.o; c.globalAlpha = .6; for (let i = 0; i < 12; i++){ c.rotate(PI / 6); c.beginPath(); c.moveTo(0, 0); c.lineTo(-H * .13, -H); c.lineTo(H * .13, -H); c.fill(); } c.restore(); c.globalAlpha = .26; c.drawImage(puntos(), 0, 0, W * .55, H * .7); c.globalAlpha = 1;
    c.fillStyle = TINTA; c.beginPath(); c.moveTo(0, yG + H * .022); c.lineTo(W, yG - H * .023); c.lineTo(W, H); c.lineTo(0, H); c.fill();
    const z = Math.min(W / 215, (yG - (o.pie == null ? 76 : 34)) / 222), r = Math.sin(t * 8), b = Math.abs(Math.sin(t * 6)), top = yG - 17;
    if (G.g < 0){ [0, 1].forEach(l => { c.save(); c.translate(W * (l ? .72 : .28), top); c.scale(z * .74, z * .74); muneco(c, F[l], l, {...GUARDIA, y:b * 6, hr:(l ? -1 : 1) * .2 + r * .04, g1:[40, -70], g2:[10, -62]}); c.restore(); }); }
    else { c.save(); c.translate(W / 2, top); c.scale(z, z); muneco(c, F[gana], gana, {...GUARDIA, y:b * 14, hr:r * .06, g1:[52, -200 + r * 6], g2:[-48, -196 - r * 6], sy:1 + (1 - b) * -.05}); c.restore(); }
    const n = G.g < 0 ? 'EMPATE' : F[gana].n.toUpperCase(); letras(c, (G.g < 0 ? 'DOBLE K.O.' : 'GANA') + (o.cuando ? ' ' + o.cuando.toUpperCase() : ''), 20 - (1 - e(.2)) * W, yG + 4, 28, {al:'left', f:ORO, borde:5}); letras(c, n, W / 2 + (1 - e(.28)) * W, yN, hn, {borde:7, fondo:8, cf:G.g < 0 ? '#8A5A00' : L.o, max:W - 40});
    if (o.frase) letras(c, o.frase, W / 2, yF, 21, {a:tr(u, .55, .8), max:W - 36, f:HUESO});
    filas(W, H).forEach((f, k) => { const q = e(.05 + k * .08), x = 14 + (k ? 1 : -1) * (1 - q) * W, P = LADO[f.l]; placa(c, x + 8, f.y, W - 44, f.h, k && G.g >= 0 ? '#33243A' : P.c, .16); const sum = F[f.l].pts * out(tr(u, .5, 1.3)); letras(c, pts(sum), x + W - 46, f.y + f.h * .75, f.h * .74, {al:'right', borde:4, f:k && G.g >= 0 ? '#C9B8CE' : HUESO});
      let hx = x + 34, hy = f.y + f.h / 2, hr = 0, hs = f.h / 100; if (k && G.g >= 0){ const j = tr(u, .1, .95); hx = mix(W * 1.15, x + 34, j); hr = (1 - j) * 11; hy -= Math.abs(Math.sin(j * PI * 2.5)) * (1 - j) * 150; } c.save(); c.translate(hx, hy); c.rotate(hr - (k && G.g >= 0 ? .3 : 0)); c.scale(hs, hs); cabeza(c, F[f.l], 46, 0); if (k && G.g >= 0){ c.rotate(.5); c.fillStyle = TINTA; c.fillRect(-31, -34, 62, 24); c.fillStyle = '#F2B98A'; c.fillRect(-28, -31, 56, 18); c.fillStyle = '#FFE3C4'; c.fillRect(-9, -31, 18, 18); } c.restore(); });
  }
  function pinta(c, W, H, t, alto = 0){
    const arr = o.de ? out(tr(t, 0, .46)) : 1, y = alto + 40; c.save(); c.clearRect(0, 0, W, H);
    if (t < 2.15){ // cartel: crece desde la página hasta llenar la pantalla
      if (t >= 1.55) arena(c, W, H, t, y); const d = o.de, x0 = d ? mix(d.x, 0, arr) : 0, y0 = d ? mix(d.y, 0, arr) : 0, w = d ? mix(d.w, W, arr) : W, h = d ? mix(d.h, H, arr) : H; const s = Math.exp(-tr(t, .5, 1) * 7) * (t > .5 ? 1 : 0) * 9, sep = in3(tr(t, 1.55, 2.05));
      c.save(); c.translate(x0 + Math.sin(t * 90) * s, y0 + Math.cos(t * 70) * s); if (arr < 1){ c.beginPath(); c.roundRect ? c.roundRect(0, 0, w, h, 22 * (1 - arr)) : c.rect(0, 0, w, h); c.clip(); }
      cartel(c, w, h, {fa:F[0], fb:F[1], k:arr, t:t * 1.5, sep, burla:Math.sin(PI * tr(t, .8, 1.35)), vs:t < .3 ? 1 - tr(t, 0, .16) : t < .5 ? mix(3.4, 1, in3(tr(t, .3, .5))) : 1}); c.restore(); c.restore(); return; }
    const kt = t - G.ko;
    if (kt > 0 && kt < .3){ // fotograma de impacto: tinta sobre color
      const im = kt < .1 || kt > .2; c.fillStyle = im ? ORO : TINTA; c.fillRect(0, 0, W, H); c.save(); c.translate(W / 2, H * .5); c.fillStyle = im ? TINTA : HUESO; for (let i = 0; i < 46; i++){ const a = i / 46 * 2 * PI + rnd(i) * .1, r = W * (.42 + rnd(i + 5) * .4); c.beginPath(); c.moveTo(Math.cos(a) * r, Math.sin(a) * r); c.lineTo(Math.cos(a - .035) * H, Math.sin(a - .035) * H); c.lineTo(Math.cos(a + .035) * H, Math.sin(a + .035) * H); c.fill(); } c.restore(); arena(c, W, H, t, y, true); c.restore(); return; }
    // el agujero de la O se abre y deja ver el resultado
    const ab = tr(t, G.res - .5, G.res + .12); if (ab < 1) arena(c, W, H, t, y); const ko = kt - 1.22;
    if (ko > 0 || ab > 0){ const R = H * .125, k1 = in3(tr(ko, 0, .16)), k2 = in3(tr(ko, .2, .36)), z = 1 + in3(ab) * 16, cxo = W * .7, cyo = H * .4, sh = (Math.exp(-Math.max(0, ko - .16) * 12) * (ko > .16 ? 1 : 0) + Math.exp(-Math.max(0, ko - .36) * 12) * (ko > .36 ? 1 : 0)) * 10;
      if (ab < 1){ c.fillStyle = `rgba(18,11,20,${.5 * tr(ko, 0, .2) * (1 - ab)})`; c.fillRect(0, 0, W, H); }
      c.save(); c.translate(Math.sin(t * 80) * sh, Math.cos(t * 95) * sh); const fx = mix(cxo, W / 2, ab), fy = mix(cyo, H / 2, ab); c.translate(fx, fy); c.scale(z, z); c.translate(-cxo, -cyo);
      if (ko > 0 && ab < .8) letras(c, 'K', W * .27, cyo + R * 1.04, R * 2.9, {f:ORO, borde:10, fondo:18, z:mix(4, 1, k1), a:tr(ko, 0, .05)});
      if (ko > .2){ const q = mix(4, 1, k2); c.save(); c.translate(cxo, cyo); c.scale(q, q); c.transform(1, 0, -.16, 1, 0, 0); c.globalAlpha = tr(ko, .2, .25); 
        const o1 = () => { c.beginPath(); c.ellipse(0, 0, R * .62, R * .88, 0, 0, 7); }; if (ab < 1){ c.save(); c.translate(9, 17); o1(); linea(c, R * .46 + 20, TINTA); c.restore(); o1(); linea(c, R * .46 + 20, TINTA); o1(); linea(c, R * .46, ORO); } c.restore(); }
      c.restore();
      if (ab > 0){ c.save(); if (ab < 1){ c.beginPath(); c.save(); c.translate(fx, fy); c.scale(z, z); c.transform(1, 0, -.16, 1, 0, 0); c.ellipse(0, 0, R * .38, R * .64, 0, 0, 7); c.restore(); c.clip(); } resultado(c, W, H, t); viajeras(c, W, H, y, t, () => [W / 2, H / 2]); c.restore(); } }
    c.restore();
  }
  function arena(c, W, H, t, y, seco){
    const {P, fx, act, u} = poses(t), z0 = Math.min(W / 276, H / 560), gy = H * .63, g = golpeado(t), kt = t - G.ko, amp = cl(g + (gritos.length ? Math.exp(-(t - gritos[gritos.length - 1]) * 3) : 0) + (kt > 0 ? 1 : 0)), ent = tr(t, 1.55, 2.3);
    const sigue = kt > 0 && G.g >= 0 ? (pierde ? 1 : -1) * 62 * out(tr(kt, .1, .7)) * (1 - io(tr(kt, 1.1, 1.5))) : 0, foco = sigue || (act ? (act.l ? 1 : -1) * 16 * (1 - tr(u, act.I - .1, act.I)) : 0), zoom = 1 + g * .07 + (kt > 0 ? .16 * out(tr(kt, 0, .3)) * (1 - io(tr(kt, .5, 1))) : 0) + (1 - out(ent)) * .5, sh = g * 9;
    if (!seco) fondo(c, W, H, t);
    const Z = (x, Y) => [W / 2 + (x - foco) * z0 * zoom, gy + Y * z0 * zoom]; c.save(); c.translate(W / 2 + Math.sin(t * 97) * sh, gy + Math.cos(t * 83) * sh); c.scale(z0 * zoom, z0 * zoom); c.translate(-foco, 0);
    if (!seco){ publico(c, W, -104, t, amp); cuerdas(c, Math.sin(t * 30) * g * 16); ring(c, t); }
    const cae = tr(t, 1.7, 2.25), ord = act && act.l === 1 ? [0, 1] : [1, 0]; ord.forEach(l => { const p = P[l]; if (cae < 1){ p.y += (1 - out(cae)) * 230; } const q = t - 2.25; if (q > 0 && q < .3){ p.sy *= 1 - .22 * Math.exp(-q * 14); p.sx *= 1 + .18 * Math.exp(-q * 14); } if (kt > 0 && l !== (G.g < 0 ? -1 : gana) && kt > 1.9) return; if (seco) p.blanco = 0; muneco(c, F[l], l, p, seco); });
    fx.forEach(f => { if (f[0] === 'vuela'){ const im = bebida(f[1]); if (ok(im)) for (let i = 2; i >= 0; i--){ c.save(); c.globalAlpha = i ? .22 : 1; c.translate(f[2] - (act.l ? -1 : 1) * i * 17, f[3]); c.rotate(f[4] - i * .5); c.drawImage(im, -36, -36, 72, 72); c.restore(); } }
      else if (f[0] === 'zas') zas(c, f[1], f[2], f[3], f[4]); else if (f[0] === 'chispa'){ c.save(); c.translate(f[2], f[3]); c.rotate(f[1] * 9); const r = 34 * (1 - f[1] / .16) + 8; for (const [q, w] of [[r + 5, TINTA], [r, '#fff']]){ c.beginPath(); for (let i = 0; i < 10; i++){ const a = i / 10 * 2 * PI, v = i % 2 ? q * .4 : q; c.lineTo(Math.cos(a) * v, Math.sin(a) * v); } c.fillStyle = w; c.fill(); } c.restore(); }
      else if (f[0] === 'cura'){ const k = f[2]; for (let i = 0; i < 12; i++){ const q = (k * 1.3 + rnd(i)) % 1; if (k < .2 || k > .95) break; c.globalAlpha = 1 - q; letras(c, '+', f[3] + (rnd(i + 7) - .5) * 100, -20 - q * 170, 30, {f:'#8DF0FF', borde:3}); } c.globalAlpha = 1; } });
    c.restore(); if (seco) return;
    // líneas de velocidad en cada impacto
    if (g > .25){ c.save(); c.translate(W / 2, gy - 120 * z0); c.fillStyle = `rgba(255,244,226,${cl(g * .8)})`; for (let i = 0; i < 26; i++){ const a = i / 26 * 2 * PI + rnd(i + (t * 24 | 0)) * .2, r = W * (.62 + rnd(i + 9) * .3); c.beginPath(); c.moveTo(Math.cos(a) * r, Math.sin(a) * r); c.lineTo(Math.cos(a - .018) * H, Math.sin(a - .018) * H); c.lineTo(Math.cos(a + .018) * H, Math.sin(a + .018) * H); c.fill(); } c.restore(); }
    gritos.forEach(q => { const h = t - q; if (h < 0 || h > 1.2) return; for (let i = 0; i < 16; i++){ const s = q * 91 + i, x = W * rnd(s) + Math.sin(h * 6 + i) * 10, Y = H * .98 - (420 + rnd(s + 4) * 420) * h + 620 * h * h; c.save(); c.translate(x, Y); c.rotate(h * 8 + i); c.fillStyle = [ORO, HUESO, LADO[0].l, LADO[1].l][i % 4]; c.fillRect(-4, -7, 8, 14); c.restore(); } });
    // primera fila, de espaldas
    c.fillStyle = TINTA; c.fillRect(0, H * .86, W, H); c.fillStyle = '#33203F'; c.fillRect(0, H * .955, W, H); for (let i = 0; i < 7; i++){ const x = W * (i + .5) / 7, s = Math.abs(Math.sin(t * (3 + rnd(i + 20) * 2.5) + i * 1.7)) * (5 + amp * 26); c.beginPath(); c.arc(x, H * .945 - s, 25, 0, 7); c.fill(); if (i % 3 === 1){ c.beginPath(); c.moveTo(x + 22, H); c.lineTo(x + 30, H * .9 - s * 1.6); c.lineCap = 'round'; linea(c, 13, '#33203F'); const im = bebida('cerveza'); if (ok(im)) c.drawImage(im, x + 11, H * .9 - s * 1.6 - 34, 40, 40); } }
    marcador(c, W, y, t, back(tr(t, 2.15, 2.55))); viajeras(c, W, H, y, t, Z);
    if (t > 2.35 && t < 3.15){ const a = back(tr(t, 2.35, 2.55)), b = in3(tr(t, 2.95, 3.1)); letras(c, '¡A BEBER!', W / 2 + (1 - a) * -W + b * W * 1.2, H * .4, 92, {f:ORO, borde:8, fondo:13, rot:-.08, max:W - 40}); }
    if (act && !act.ult || act && kt < 0){ const m = act, q = t - m.t0, L = LADO[m.l], s = m.l ? 1 : -1, e = back(tr(q, .02, .2)), f = in3(tr(q, m.dur - .16, m.dur)), dx = s * ((1 - e) + f) * W * 1.1, Y = H * .8; if (!m.ult || q < m.imp + .1){ placa(c, 14 + dx, Y - 50, W - 28, 62, TINTA, .2); placa(c, 18 + dx, Y - 46, W - 36, 54, L.c, .2); letras(c, m.rot, W / 2 + dx, Y - 1, 54, {borde:5, fondo:5, max:W - 60}); letras(c, m.t === 'agua' ? 'recupera vida' : `${m.n} ${m.nombre} · -${Math.max(1, Math.round(m.antes[1 - m.l] - m.luego[1 - m.l]))}`, W / 2 - dx * .6, Y + 36, 24, {f:ORO, borde:4}); } }
  }
  return {G, pinta, grita:t => { gritos.push(t); if (gritos.length > 5) gritos.shift(); }};
}

/* ---------- lo que usa la app ---------- */
const lienzo = (cv, w, h, D = Math.min(2, devicePixelRatio || 1)) => { cv.width = Math.round(w * D); cv.height = Math.round(h * D); const c = cv.getContext('2d'); c.setTransform(D, 0, 0, D, 0, 0); return c; };
const cargas = o => [...Object.keys(GOLPE).map(bebImg), o.a && o.a.img, o.b && o.b.img, ...(o.publico || []).map(f => f.img)];
// el cartel de la página: entra, y cada pocos segundos se pican. Entre medias no gasta nada
function ponCartel(cv, quieto){
  let fa = null, fb = null, ta = -9, tb = -9, raf = 0, timer = 0, bur = -9, veces = 0; const now = () => performance.now() / 1000;
  const dib = () => { raf = 0; if (!cv.isConnected){ clearTimeout(timer); return; } const w = cv.clientWidth, h = cv.clientHeight; if (!w) return; if (cv._w !== w || cv._h !== h){ cv._c = lienzo(cv, w, h); cv._w = w; cv._h = h; } const t = now(), c = cv._c, u = Math.max(ta, tb), q = t - bur; c.clearRect(0, 0, w, h); c.fillStyle = '#1B1020'; c.fillRect(0, 0, w, h);
    cartel(c, w, h, {fa, fb, t:quieto ? 0 : t % 60, a:quieto ? 1 : back(tr(t, ta, ta + .42), 1.3), b:quieto ? 1 : back(tr(t, tb, tb + .42), 1.3), vs:!fa || !fb ? 0 : quieto ? 1 : t - u < .3 ? 0 : mix(2.6, 1, in3(tr(t, u + .3, u + .46))), burla:quieto ? 0 : Math.sin(PI * tr(q, 0, .8))}); if (!quieto && (t - u < .75 || q < .85)) raf = requestAnimationFrame(dib); };
  const ya = () => { if (!raf) raf = requestAnimationFrame(dib); }, pica = () => { clearTimeout(timer); if (quieto || veces > 2) return; timer = setTimeout(() => { if (!cv.isConnected) return; const r = cv.getBoundingClientRect(); if (!document.hidden && r.bottom > 0 && r.top < innerHeight){ bur = now(); veces++; ya(); } pica(); }, 3600 + veces * 4000); };
  return {pon(a, b, sin){ const t = now(); if (!sin){ if (!fa || !a || fa.id !== a.id) ta = t; if (!fb || !b || fb.id !== b.id) tb = t + (ta === t ? .08 : 0); } fa = a; fb = b; veces = 0; Promise.all([fuente(), espera(cargas({a, b}))]).then(ya); pica(); }};
}
// pantalla completa. o: {a, b, frase, publico, de:rect del cartel, quieto, botones(host, api), cierra}
function combate(o){
  const host = document.createElement('div'); host.className = 'lc'; host.setAttribute('role', 'dialog'); host.setAttribute('aria-modal', 'true'); host.setAttribute('aria-label', `Combate: ${o.a.n} contra ${o.b.n}`); host.tabIndex = -1;
  host.innerHTML = '<canvas aria-hidden="true"></canvas><button class="lc-salta" type="button">Saltar</button><div class="lc-fin" hidden></div>'; document.body.appendChild(host); const cv = host.firstChild, fin = host.lastChild, salta = host.children[1];
  const E = escena(o), W = host.clientWidth, H = host.clientHeight, alto = parseFloat(getComputedStyle(salta).getPropertyValue('scroll-margin-top')) || 0; let c = lienzo(cv, W, H), D = Math.min(2, devicePixelRatio || 1), lento = 0, t = 0, l = 0, raf = 0, vivo = true, listo = false, ti = 0, dados = new Set();
  const final = () => { if (listo) return; listo = true; salta.hidden = true; fin.hidden = false; o.botones(fin, api); host.setAttribute('aria-label', o.resumen || ''); };
  const paso = n => { if (!vivo) return; const dt = n - l; t += Math.min(.05, dt / 1000) * (t < 3 ? 1.25 : 1); l = n; if (dt > 26) lento++; else lento = Math.max(0, lento - .5); if (lento > 7 && D > .9){ D = D > 1.4 ? 1.35 : .85; lento = -8; c = lienzo(cv, W, H, D); } // si el móvil sufre, menos resolución antes que tirones
     E.pinta(c, W, H, t, alto); E.G.seq.forEach((m, i) => { if (!dados.has(i) && t >= m.t0 + m.imp){ dados.add(i); if (m.t !== 'agua') o.vib && o.vib(m.ult ? [60, 40, 120] : 18); } }); if (t > E.G.res + 1) final(); if (t < E.G.res + 14) raf = requestAnimationFrame(paso); };
  const api = {host, para(){ vivo = false; cancelAnimationFrame(raf); removeEventListener('keydown', tecla); }, cierra(){ if (!vivo) return; vivo = false; cancelAnimationFrame(raf); removeEventListener('keydown', tecla); const f = () => { host.remove(); o.cierra && o.cierra(); }; host.animate && !o.quieto ? host.animate([{transform:'none'}, {transform:'translateY(100%)'}], {duration:300, easing:'cubic-bezier(.5,0,.9,.4)', fill:'forwards'}).onfinish = f : f(); }};
  const tecla = e => { if (e.key === 'Escape') api.cierra(); }; addEventListener('keydown', tecla); host.focus({preventScroll:true});
  salta.onclick = e => { e.stopPropagation(); t = Math.max(t, E.G.res - .45); }; cv.onpointerdown = () => { if (t > 2.3 && t < E.G.ko && performance.now() - ti > 160){ ti = performance.now(); E.grita(t); o.vib && o.vib(5); } };
  Promise.all([fuente(), espera(cargas(o))]).then(() => { if (!vivo) return; l = performance.now(); if (o.quieto){ t = E.G.fin; E.pinta(c, W, H, t, alto); final(); } else raf = requestAnimationFrame(paso); });
  return api;
}
// el resultado como imagen vertical, para mandarlo al grupo
async function foto(o){ await Promise.all([fuente(), espera(cargas(o))]); const cv = document.createElement('canvas'); cv.width = 1080; cv.height = 1620; const c = cv.getContext('2d'), W = 400, H = 600; c.scale(2.7, 2.7); const E = escena({...o, de:null, pie:34}); E.pinta(c, W, H, E.G.fin + .1, 0); letras(c, 'LA RONDA', W / 2, H - 14, 24, {f:ORO}); return cv; }
window.Lucha = {cartel:ponCartel, combate, foto, escena, img};
})();
