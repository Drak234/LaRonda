// Crea el sobre de la semana para cada grupo a partir de cartas/pendientes.json.
// Entran los restaurantes (llevan foto real, nunca imagen generada) y los bares/discotecas que ya tienen su imagen en cartas/img/.
// Los que aún no tienen imagen se quedan para el sobre siguiente.
// Uso: node scripts/cartas-sobre.mjs ["Etiqueta del sobre"]
import fs from 'node:fs';

const pend = JSON.parse(fs.readFileSync('cartas/pendientes.json', 'utf8'));
const manPath = 'cartas/manifest.json';
const man = fs.existsSync(manPath) ? JSON.parse(fs.readFileSync(manPath, 'utf8')) : {version: 1, packs: []};
const now = new Date();
const day = now.toLocaleDateString('sv-SE', {timeZone: 'Europe/Madrid'}); // AAAA-MM-DD
const fecha = now.toLocaleDateString('es-ES', {timeZone: 'Europe/Madrid', day: 'numeric', month: 'long'});
const label = process.argv[2] || `Sobre del ${fecha}`;
const inMan = new Set(man.packs.flatMap(p => p.cards.map(c => `${p.g}|${c.t}|${c.k}`)));

let made = 0, held = 0;
for (const [g, grp] of Object.entries(pend.groups || {})) {
  const ready = [], wait = [];
  for (const c of grp.cards) {
    if (inMan.has(`${g}|${c.t}|${c.k}`)) continue;
    if (c.t === 'resto') ready.push({t: c.t, k: c.k, name: c.name, img: null});
    else if (c.img && fs.existsSync(c.img)) ready.push({t: c.t, k: c.k, name: c.name, img: c.img});
    else wait.push(c.name);
  }
  held += wait.length;
  if (!ready.length) { console.log(`${grp.name || g}: sin sobre esta semana${wait.length ? ` (${wait.length} esperando imagen)` : ''}`); continue; }
  let id = `${g}-${day}`, n = 2;
  while (man.packs.some(p => p.id === id)) id = `${g}-${day}-${n++}`;
  man.packs.push({id, g, ts: now.getTime(), label, cards: ready});
  made++;
  console.log(`${grp.name || g}: sobre con ${ready.length} cromos${wait.length ? `; esperan imagen: ${wait.join(', ')}` : ''}`);
}
fs.writeFileSync(manPath, JSON.stringify(man, null, 1) + '\n');
console.log(`Sobres nuevos: ${made}. Cartas esperando imagen: ${held}.`);
