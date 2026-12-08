// Saca de Firestore los sitios de cada grupo que todavía no están en ningún sobre del Álbum
// y lo deja en cartas/pendientes.json. Lo lanza la tarea de GitHub "Cartas: sitios pendientes".
import fs from 'node:fs';
const KEY = 'AIzaSyDtUo343lgyE5ImwWKKhX4njAuFvrBkdrU', PROJECT = 'la-ronda-40ef9', MIB = 'mib';
const BASE = `https://firestore.googleapis.com/v1/projects/${PROJECT}/databases/(default)/documents`;
const val = v => v == null ? null : 'stringValue' in v ? v.stringValue : 'integerValue' in v ? Number(v.integerValue) : 'doubleValue' in v ? v.doubleValue
  : 'booleanValue' in v ? v.booleanValue : 'nullValue' in v ? null : 'arrayValue' in v ? (v.arrayValue.values || []).map(val)
  : 'mapValue' in v ? obj(v.mapValue.fields || {}) : 'timestampValue' in v ? v.timestampValue : null;
const obj = f => Object.fromEntries(Object.entries(f).map(([k, v]) => [k, val(v)]));
async function all(coll){
  const out = []; let tok = '';
  do {
    const r = await fetch(`${BASE}/${coll}?pageSize=300&key=${KEY}${tok ? '&pageToken=' + encodeURIComponent(tok) : ''}`);
    if (!r.ok) throw new Error(`${coll}: HTTP ${r.status}`);
    const j = await r.json();
    (j.documents || []).forEach(d => out.push({id: d.name.split('/').pop(), ...obj(d.fields || {})}));
    tok = j.nextPageToken || '';
  } while (tok);
  return out;
}
// igual que placeKey() de la app
export const placeKey = n => String(n || '').trim().toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/\s+/g, ' ');
export const slugOf = (t, k) => `${t}-${k.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60) || 'sitio'}`;
const KINDS = ['bar', 'disco', 'resto'];

const [people, fich, poker] = await Promise.all([all('people'), all('fichajes'), all('poker')]);
const pmap = Object.fromEntries(people.map(p => [p.id, p]));
const gname = {mib: 'MIB'}; poker.filter(d => d.id.startsWith('grp_')).forEach(d => { gname[d.id.slice(4)] = d.name || d.id.slice(4); });
const groupsOf = pid => { const p = pmap[pid]; return p ? (Array.isArray(p.groups) ? p.groups : [MIB]) : []; };

const places = {}; // gid -> key -> {t,k,name,last,first,visits}
for (const d of fich){
  const pid = d.pid || d.id.split('__')[0];
  for (const it of (d.items || [])){
    if (!it || !KINDS.includes(it.t) || !it.place) continue;
    const k = placeKey(it.place); if (!k) continue;
    for (const g of groupsOf(pid)){
      const m = (places[g] ||= {}), id = `${it.t}|${k}`;
      const p = (m[id] ||= {t: it.t, k, name: it.place, first: it.ts || 0, last: 0, visits: 0, tipos: {}});
      p.visits++; if ((it.ts || 0) >= p.last){ p.last = it.ts || 0; p.name = it.place; }
      if ((it.ts || 0) < p.first) p.first = it.ts;
      if (it.tipo) p.tipos[it.tipo] = (p.tipos[it.tipo] || 0) + 1;
    }
  }
}
const manPath = 'cartas/manifest.json';
const man = fs.existsSync(manPath) ? JSON.parse(fs.readFileSync(manPath, 'utf8')) : {version: 1, packs: []};
const done = new Set(man.packs.flatMap(p => p.cards.map(c => `${p.g}|${c.t}|${c.k}`)));
const out = {generated: new Date().toISOString(), groups: {}};
for (const [g, m] of Object.entries(places)){
  const cards = Object.values(m).filter(p => !done.has(`${g}|${p.t}|${p.k}`)).sort((a, b) => a.first - b.first).map(p => {
    const slug = slugOf(p.t, p.k), img = `cartas/img/${slug}.webp`;
    const tipo = Object.entries(p.tipos).sort((a, b) => b[1] - a[1])[0]?.[0] || null;
    return {t: p.t, k: p.k, name: p.name, slug, tipo, visits: p.visits, img: p.t === 'resto' ? null : img, hasImg: p.t === 'resto' ? true : fs.existsSync(img)};
  });
  if (cards.length) out.groups[g] = {name: gname[g] || g, cards};
}
fs.writeFileSync('cartas/pendientes.json', JSON.stringify(out, null, 1) + '\n');
const n = Object.values(out.groups).reduce((a, g) => a + g.cards.length, 0);
console.log(`Pendientes: ${n} cartas en ${Object.keys(out.groups).length} grupos; sin imagen: ${Object.values(out.groups).flatMap(g => g.cards).filter(c => !c.hasImg).length}`);
