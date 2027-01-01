(() => {
/* ================= CONFIG ================= */
const PASS = 'chinchin';            // contraseña de la barra
const NIGHT_CUTOFF_H = 17;           // cada noche va de 17:00 a 17:00 del día siguiente
const GLASS_MAX = 30;                // puntos para llenar la caña
const ICONS = {
  share:'<path d="M12 3v12"/><path d="M7.5 7.5L12 3l4.5 4.5"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/>',
  search:'<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/>',
  groups:'<circle cx="9" cy="8" r="3.2"/><path d="M3 20a6 6 0 0 1 12 0"/><circle cx="17" cy="9" r="2.6"/><path d="M15.5 14.2A5 5 0 0 1 21 19"/>',
  cerveza:'<path d="M5 8h10v11a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2z"/><path d="M15 10h2a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2h-2"/><path d="M5 8a2.5 2.5 0 0 1 2.5-3 2.5 2.5 0 0 1 5 0A2.5 2.5 0 0 1 15 8"/><path d="M8.5 11.5v6M11.5 11.5v6"/>',
  copa:'<path d="M6 5h12l-1.5 15a1 1 0 0 1-1 1h-7a1 1 0 0 1-1-1z"/><path d="M6.5 10h11"/><path d="M15 2l-1.5 8"/>',
  chupito:'<path d="M6.5 6h11l-1.8 13.2a1 1 0 0 1-1 .8H9.3a1 1 0 0 1-1-.8z"/><path d="M7.4 11h9.2"/>',
  tinto:'<path d="M5 6h12l-1.5 14a1 1 0 0 1-1 1h-7a1 1 0 0 1-1-1z"/><rect x="8" y="11" width="3" height="3" rx=".6"/><rect x="11.5" y="14.5" width="3" height="3" rx=".6"/><circle cx="18" cy="6" r="3"/><path d="M18 3v6M15 6h6"/>',
  vino:'<path d="M8 3h8l.4 5a4.4 4.4 0 0 1-8.8 0z"/><path d="M12 12.5V21M8.5 21h7"/><path d="M7.8 7h8.4"/>',
  otros:'<path d="M10 2h4v4l2 3v11a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2V9l2-3z"/><path d="M8 13h8M8 17h8"/>',
  refresco:'<path d="M8 4h8l1.500 3v11L16 21H8l-1.500-3V7z"/><path d="M6.500 7h11M6.500 18h11M11 4l1-1.500h2"/>',
  agua:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/><path d="M9 14.5a3 3 0 0 0 3 3"/>',
  lio:'<path d="M2 12c2.2-3.4 5-5.2 7-4.4 1.2.5 2 .9 3 .9s1.8-.4 3-.9c2-.8 4.8 1 7 4.4-2.2 3.6-5.6 6-10 6s-7.8-2.4-10-6z"/><path d="M2 12c3 .8 6.5 1.2 10 1.2S19 12.8 22 12"/>',
  koito:'<path d="M12 22c4 0 7-2.9 7-7 0-4.2-3-6.3-4.2-10.5C12.6 6.4 11.6 8.6 11.8 11c-1.1-.8-2-2.1-2.1-3.8C7 9.2 5 12 5 15c0 4.1 3 7 7 7z"/><path d="M12 22c-1.7 0-3-1.4-3-3.2 0-1.9 1.6-3 3-5 1.4 2 3 3.1 3 5 0 1.8-1.3 3.2-3 3.2z"/>',
  asist:'<path d="M12 19s-6.5-4-6.5-8.6A3.4 3.4 0 0 1 12 8.6a3.4 3.4 0 0 1 6.5 1.8C18.5 15 12 19 12 19z"/><path d="M2 4l7 5M22 20l-5-3.5"/><path d="M2 4h3.5M2 4v3.5"/>',
  crown:'<path d="M3 8l4 4 5-7 5 7 4-4-2 11H5z"/>',
  moon:'<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  cal:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  bar:'<path d="M3 9l1.5-5h15L21 9"/><path d="M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0"/><path d="M5 12v8h14v-8"/><path d="M10 20v-5h4v5"/>',
  disco:'<path d="M12 2v4"/><circle cx="12" cy="13" r="7"/><path d="M5 13h14M6.5 9.5h11M6.5 16.5h11M12 6c-2.4 2-3.4 4.4-3.4 7s1 5 3.4 7M12 6c2.4 2 3.4 4.4 3.4 7s-1 5-3.4 7"/>',
  resto:'<path d="M5 3v5a2.5 2.5 0 0 0 5 0V3M7.5 3v18"/><path d="M18 21V3c-2.4 1.3-3.8 3.9-3.8 7v4.2H18"/>',
  login:'<path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><path d="M10 17l5-5-5-5M15 12H3"/>',
  logout:'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="M16 17l5-5-5-5M21 12H9"/>'
};
// iconos grandes: imagen de iconos/ o de bebidas/. Los diminutos siguen siendo de línea (svgI), que ahí se leen mejor
const IG = {agua:'iconos/vaso', bar:'iconos/bar', disco:'iconos/disco', resto:'iconos/resto', casa:'iconos/casa', crown:'iconos/corona', moon:'iconos/luna', clock:'iconos/reloj', cerveza:'bebidas/cerveza', copa:'bebidas/copa', chupito:'bebidas/chupito', tinto:'bebidas/tinto', vino:'bebidas/vino', otros:'bebidas/otros', refresco:'bebidas/refresco'};
const icoG = k => IG[k] ? `<img class="ig" src="${IG[k]}.webp" alt="" draggable="false">` : svgI(k);
const svgI = (k, sw=2) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[k]}</svg>`;
const DRINKS = [
  {k:'cerveza', n:'Cerveza',  sub:'caña, tercio, jarra',      pts:1,   c:'#BE8418', hi:'#F2B33D', art:'una cerveza'},
  {k:'copa',    n:'Copa',     sub:'cubata, gin-tonic',        pts:3,   c:'#3D9BD1', hi:'#7CC4EE', art:'una copa'},
  {k:'chupito', n:'Chupito',  sub:'arriba, abajo, al centro', pts:2,   c:'#C2407F', hi:'#EE7DB3', art:'un chupito'},
  {k:'tinto',   n:'Tinto',    sub:'de verano, con limón',     pts:1,   c:'#E45A3B', hi:'#FF8C6E', art:'un tinto de verano'},
  {k:'vino',    n:'Vino',     sub:'tinto, blanco, rosado',    pts:1.5, c:'#9B72EA', hi:'#C4A8FF', art:'un vino'},
  {k:'refresco', n:'Refresco', sub:'para el que conduce',     pts:.1,  c:'#5E9E1C', hi:'#A6E845', art:'un refresco'},
  {k:'otros',   n:'Otros',    sub:'sidra, vermut, lo que sea', pts:1.5, c:'#4FA85C', hi:'#86D48F', art:'algo raro'},
];
const LIQ = {cerveza:['#FFC94A','#EE9A16'], copa:['#8ADDFB','#2F97DA'], chupito:['#FF86C2','#DB2C84'], tinto:['#FF7276','#C2203A'], vino:['#B8559A','#701F58'], otros:['#97E596','#3C9C55'], refresco:['#DDFF7A','#92CF22'], agua:['#E6F8FF','#A9DCF5']}; // [arriba, abajo] de cada capa del vaso
const WATER = {k:'agua', n:'Agua', pts:0, c:'#7CC4EE', hi:'#7CC4EE', art:'un vaso de agua'};
const DMAP = Object.fromEntries([...DRINKS, WATER].map(d => [d.k, d]));
const SIN = {agua:1, refresco:1}; // sin alcohol: no cuentan para la resaca
const VOL = t => SIN[t] ? 1.5 : DMAP[t]?.pts || 0, volDe = l => l.reduce((a, d) => a + VOL(d.t), 0); // lo que ocupa cada una en el vaso, sume o no puntos
const LEVELS = [
  [0,'Sobrio como un juez'],[0.5,'Calentando motores'],[3,'Alegrillo'],[6,'Contentillo'],
  [10,'Piripi'],[15,'Pedo'],[21,'Pedo histórico'],[28,'Leyenda del bar']
];
/* Bebidas ilustradas (dibujadas a mano, mismas líneas que los personajes de la barra) */
const DART = (() => {
  const O = '#160B26', L = `stroke="${O}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`;
  const w = b => `<svg viewBox="0 0 64 64" aria-hidden="true">${b}</svg>`;
  return {
    cerveza:w(`<path d="M44 27h5.5a5.5 5.5 0 0 1 5.5 5.5v9a5.5 5.5 0 0 1-5.5 5.5H44" fill="none" stroke="${O}" stroke-width="8"/><path d="M44 27h5.5a5.5 5.5 0 0 1 5.5 5.5v9a5.5 5.5 0 0 1-5.5 5.5H44" fill="none" stroke="#FFD98A" stroke-width="3"/><rect x="13" y="20" width="31" height="38" rx="5" fill="#F7AE24" ${L}/><path d="M20 30v20M28.5 30v20M37 30v20" stroke="#FFD76B" stroke-width="3.4" stroke-linecap="round"/><path d="M12 25c-4-5 0-12 6-10 1-7 11-9 14-3 5-5 14-1 12 5 5 2 4 9-1 9-2 5-8 4-9 0-2 4-8 4-10 0-2 4-9 4-12-1z" fill="#FFF9EA" ${L}/>`),
    copa:w(`<path d="M42 6l-7 20" stroke="#FF4FA3" stroke-width="3.4" stroke-linecap="round"/><path d="M12 18h38c1 13-5 23-19 23S11 31 12 18z" fill="#E9F8FF" ${L}/><path d="M13.5 25h35c-1.5 9-7 14.5-17.5 14.5S15 34 13.5 25z" fill="#5CC6F2"/><rect x="20" y="22" width="9" height="9" rx="2" transform="rotate(-14 24 26)" fill="#F2FCFF" stroke="${O}" stroke-width="2"/><rect x="31" y="25" width="9" height="9" rx="2" transform="rotate(12 35 29)" fill="#D8F3FF" stroke="${O}" stroke-width="2"/><path d="M31 41v15M21 57h20" stroke="${O}" stroke-width="8" stroke-linecap="round"/><path d="M31 41v15M21 57h20" stroke="#E9F8FF" stroke-width="3" stroke-linecap="round"/><circle cx="50" cy="16" r="8" fill="#FFE45E" ${L}/><path d="M50 10.5v11M44.5 16h11" stroke="#fff" stroke-width="1.8"/>`),
    chupito:w(`<path d="M15 16h34l-5 38a4 4 0 0 1-4 3.5H24a4 4 0 0 1-4-3.5z" fill="#FFE3F2" ${L}/><path d="M18.6 27h26.8L42.5 48h-21z" fill="#F0459A"/><path d="M18.6 27h26.8l-.6 4.5H19.2z" fill="#FF8EC6"/><path d="M23 34l1.4 11" stroke="#FFC2E0" stroke-width="3" stroke-linecap="round"/><path d="M32 4v6M22 6l2 5M42 6l-2 5" stroke="#FFE45E" stroke-width="3.2" stroke-linecap="round"/>`),
    tinto:w(`<path d="M44 4L36 24" stroke="#fff" stroke-width="3.4" stroke-linecap="round"/><path d="M14 14h36l-3.5 41a3.5 3.5 0 0 1-3.5 3H21a3.5 3.5 0 0 1-3.5-3z" fill="#FFE8E0" ${L}/><path d="M16.5 23h31l-2.7 31.5H19.2z" fill="#C9263C"/><path d="M16.5 23h31l-.4 5H16.9z" fill="#F0586B"/><rect x="21" y="26" width="10" height="10" rx="2" transform="rotate(-10 26 31)" fill="#FFB9C0" stroke="${O}" stroke-width="2"/><rect x="33" y="33" width="10" height="10" rx="2" transform="rotate(14 38 38)" fill="#FF9BA8" stroke="${O}" stroke-width="2"/><path d="M50 20a9 9 0 1 1-1-12z" fill="#FFE45E" ${L}/>`),
    vino:w(`<path d="M18 6h28c3 15 0 28-14 28S15 21 18 6z" fill="#F4ECFF" ${L}/><path d="M17.5 17h29c0 9-4 15.5-14.5 15.5S17.5 26 17.5 17z" fill="#8E2A5E"/><path d="M17.5 17h29v3.5h-29z" fill="#C04A84"/><path d="M23 9v6" stroke="#fff" stroke-width="3" stroke-linecap="round"/><path d="M32 34v22M22 57h20" stroke="${O}" stroke-width="8" stroke-linecap="round"/><path d="M32 34v22M22 57h20" stroke="#F4ECFF" stroke-width="3" stroke-linecap="round"/>`),
    otros:w(`<path d="M27 4h10v11l6 9v30a4 4 0 0 1-4 4H25a4 4 0 0 1-4-4V24l6-9z" fill="#4DB563" ${L}/><path d="M26 28v24" stroke="#A6E8AE" stroke-width="3" stroke-linecap="round"/><rect x="21" y="32" width="22" height="16" fill="#FFF6E0" ${L}/><path d="M28.5 37.5a3.5 3.5 0 1 1 5 3.2c-1 .6-1.5 1-1.5 2" fill="none" stroke="#E0533B" stroke-width="2.6" stroke-linecap="round"/><circle cx="32" cy="45.3" r="1.4" fill="#E0533B"/><rect x="26" y="3" width="12" height="6" rx="2" fill="#F2B33D" ${L}/>`),
    refresco:w(`<path d="M20 7h24l5 8v36l-4 7H19l-4-7V15z" fill="#5DB52E" ${L}/><path d="M20 7h24l3 5H17zM17 53h30l-3 5H20z" fill="#DCE4EA"/><circle cx="32" cy="33" r="9" fill="#FFE45E" ${L}/><path d="M32 27v12M26 33h12" stroke="#fff" stroke-width="2"/>`),
    agua:w(`<path d="M32 5s18 19 18 33a18 18 0 0 1-36 0C14 24 32 5 32 5z" fill="#6CCBF5" ${L}/><path d="M22 38a10 10 0 0 0 8 10" fill="none" stroke="#E6F8FF" stroke-width="3.4" stroke-linecap="round"/><circle cx="27" cy="33" r="2.3" fill="${O}"/><circle cx="38" cy="33" r="2.3" fill="${O}"/><path d="M29 39q3.5 3.5 7 0" fill="none" stroke="${O}" stroke-width="2.6" stroke-linecap="round"/>`)
  };
})();
const BURDEL = {
  lio:   {k:'lio',   n:'Me he liado', one:'lío',        pts:20, nc:'#FF3CAC', sub:'Con alguien de la fiesta. Solo solteros.'},
  koito: {k:'koito', n:'Koito',       one:'koito',      pts:10, nc:'#FFE45E', sub:'El extra de la noche. Necesita un lío antes.'},
  asist: {k:'asist', n:'He asistido', one:'asistencia', pts:25, nc:'#2DE2E6', sub:'Has hecho de celestino. Solo en pareja.'}
};
const PLACES = {
  bar:   {k:'bar',   n:'Bar',         en:'en un bar',         de:'del bar',          c:'#BE8418', hi:'#F2B33D',
    f:'Fichar en bar', sub:'Arranca el reloj de barra', ask:'¿En qué bar estás?', ph:'Por ejemplo: La Bodeguita', err:'Dinos en qué bar estás.', st:'Dentro', still:'en el bar', mv:'un bar', kick:'Ahora mismo en', rate:'Taberna'},
  disco: {k:'disco', n:'Discoteca',   en:'en la discoteca',   de:'de la discoteca',  c:'#9B72EA', hi:'#C4A8FF',
    f:'Fichar en discoteca', sub:'Arranca el reloj de pista', ask:'¿En qué discoteca estás?', ph:'Por ejemplo: Kapital', err:'Dinos en qué discoteca estás.', st:'A la pista', still:'en la discoteca', mv:'la disco', kick:'Ahora en la pista de', rate:'Mazmorra'},
  resto: {k:'resto', n:'Restaurante', en:'en un restaurante', de:'del restaurante',  c:'#D2482F', hi:'#FF8A66',
    f:'Fichar en restaurante', sub:'Comida o cena, y también se bebe', ask:'¿En qué restaurante estás?', ph:'Por ejemplo: Casa Lucio', err:'Dinos en qué restaurante estás.', st:'A la mesa', still:'en el restaurante', mv:'un restaurante', kick:'Ahora comiendo en', rate:'Comilona'}
};
const B_LEVELS = [[0,'Monje de clausura'],[20,'Seductor de barrio'],[45,'Peligro público'],[80,'Casanova'],[140,'Leyenda del burdel']];
const CHEERS = ['¡Salud!','¡Chin chin!','¡Arriba, abajo, al centro y pa dentro!','¡Otra ronda!','¡Esa es!','¡Vamos que nos vamos!','¡A tu salud!','¡Que no decaiga!','¡Fondo, fondo!'];
const WATER_CHEERS = ['Hidratación nivel experto','Mañana tu hígado te lo agradece','Aquaman aprueba esto','Agüita entre ronda y ronda, así sí','El camarero no se lo cree','Tu yo de mañana te ha mandado un beso','Medio litro más y eres un géiser','Gratis y sin resaca. Partidazo','Más listo que toda la mesa junta'];
const SODA_CHEERS = ['¡Hoy conduces tú!','Burbujas sí, resaca no.','El único que se acordará de todo.','Con hielo y sin remordimientos.','Sin plomo, pero con gas.'];
const WATER_TIT = ['¡Glu, glu!', '-1 resaca', '¡Salvado!', '+1 de vida', '¡Qué finura!', '¡A flote!', '¡Bien ahí!'], WATER_SUB = ['No suma puntos, resta resaca.', 'Va uno. Mañana te lo agradeces.', 'Van dos. Ya casi pareces responsable.', 'Van tres. El hígado aplaude.', 'Van cuatro. ¿Dónde está el baño?'];
let waterI = Math.floor(Math.random() * WATER_TIT.length);
const B_CHEERS = {lio:['¡Fiera!','¡Máquina!','¡Esa es mi gente!','El burdel se pone en pie'], koito:['¡Premio gordo!','Eso sí que es rematar','¡Noche redonda!'], asist:['¡Celestino del año!','Wingman de oro','Sin ti no habría pasado']};
const EMOJIS = ['🍺','🍻','🥂','🍷','🍸','🍹','🥃','🍾','🧉','🍶','🥴','🤪','😵‍💫','🫠','🥳','😎','🤠','🤡','😈','👻','💀','🤑','🫡','🙃','🦊','🐸','🐙','🦄','🐻','🐯','🦁','🐼','🐷','🐵','🙈','🦖','🐧','🦩','🐢','🐳','🦦','🦥','🐔','🦆','🐐','🦀','🐝','🦋','🌶️','🍋','🍕','🌮','🍟','🥨','🎸','🎤','👑','🔥','💃','🕺','🪩','🎉','⚡','🌚','🍆','🍑'];
const ART = {
  jarras:   {n:'El Jarras', fb:'🍺'},
  chupitin: {n:'Chupitín', fb:'🥃'},
  tinta:    {n:'Doña Tinta', fb:'🍷'},
  cubata:   {n:'Don Cubata', fb:'🍹'},
  resaca:   {n:'Señor Resaca', fb:'🤢'},
  limon:    {n:'Limón Ácido', fb:'🍋'},
  pulpo:    {n:'Pulpo Barra', fb:'🐙'},
  cubito:   {n:'Cubito', fb:'🧊'},
  botellin: {n:'Botellín', fb:'🍾'},
  muerto:   {n:'El Muerto de la Fiesta', fb:'💀'},
  domingo:  {n:'Sol del Domingo', fb:'🌞'},
  tintin:   {n:'Tintín de Verano', fb:'🥤'}
};
// el careto va en caretos/<clave>.webp, ya con su fondo; se envuelve en un svg para que encaje en cualquier tamaño
Object.entries(ART).forEach(([k, a]) => { a.src = `caretos/${k}.webp`; a.svg = `<svg viewBox="0 0 64 64" aria-hidden="true"><image href="${a.src}" width="64" height="64" clip-path="circle(32px at 32px 32px)"/></svg>`; });
function av(p){
  const e = (p && p.emoji) || '🍺';
  if (e.startsWith('art:')){ const a = ART[e.slice(4)]; return a ? `<span class="avx" role="img" aria-label="${esc(a.n)}">${a.svg}</span>` : '🍺'; }
  if (e.startsWith('img:')){ const src = e.slice(4); return /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(src) ? `<img class="avx" src="${src}" alt="">` : '🍺'; }
  return esc(e);
}
function emoTxt(p){ const e = (p && p.emoji) || '🍺'; if (e.startsWith('art:')) return ART[e.slice(4)]?.fb || '🍺'; if (e.startsWith('img:')) return '📸'; return e; }
const RETOS = ['Pon la cara de tu tercer chupito','Cara de cuando llega la cuenta','Imita a alguien diciendo "solo una y nos vamos"','Morritos de 2014, sin vergüenza','Cara de "mañana no bebo"','Pon cara de portero de discoteca','Haz como que acabas de ligar','Cara de domingo a las cuatro de la tarde','Imita a tu cuñado en una boda','Cara de cuando suena tu canción'];
let retoI = Math.floor(Math.random() * RETOS.length);
function pickerHtml(cur){
  const hasImg = cur.startsWith('img:');
  return `<div class="pick-sec selfie">
      <div class="selfie-head"><span class="selfie-cam">${hasImg ? av({emoji:cur}) : '📸'}</span>
        <div><b>Sácate una foto haciendo el tonto</b><div class="reto">Reto: <span id="retoTxt">${esc(RETOS[retoI])}</span></div></div></div>
      <div class="row">
        <label class="btn sm upl">Hacer foto<input type="file" accept="image/*" capture="user" hidden data-photo></label>
        <label class="btn sm ghost upl">Subir de la galería<input type="file" accept="image/*" hidden data-photo></label>
        <button type="button" class="seg" data-reto>Otro reto</button>
      </div>
      ${hasImg ? '<div class="hint">Tu foto está elegida. Si no te convence, hazte otra.</div>' : ''}
      <div class="err upl-err" role="alert"></div></div>
    <div class="pick-sec"><span class="lbl">O elige un personaje de la barra</span><div class="emojis arts">${Object.entries(ART).map(([k,a]) => `<button type="button" class="artb" aria-pressed="${cur === 'art:' + k}" data-e="art:${k}" title="${esc(a.n)}" aria-label="${esc(a.n)}">${a.svg}</button>`).join('')}</div></div>
    <div class="pick-sec"><span class="lbl">O un emoji</span><div class="emojis">${EMOJIS.map(e => `<button type="button" aria-pressed="${e === cur}" data-e="${e}">${e}</button>`).join('')}</div></div>`;
}
function bindPicker(box, cur, onPick){
  box.innerHTML = pickerHtml(cur);
  box.querySelectorAll('[data-e]').forEach(b => b.onclick = () => { onPick(b.dataset.e); bindPicker(box, b.dataset.e, onPick); });
  box.querySelector('[data-reto]').onclick = () => { retoI = (retoI + 1 + Math.floor(Math.random() * (RETOS.length - 1))) % RETOS.length; const t = box.querySelector('#retoTxt'); t.textContent = RETOS[retoI]; t.classList.remove('pop'); void t.offsetWidth; t.classList.add('pop'); };
  box.querySelectorAll('input[data-photo]').forEach(inp => inp.onchange = async () => {
    const f = inp.files && inp.files[0]; inp.value = ''; if (!f) return;
    try { const img = await loadImage(f); const url = await openCropper(img); if (!url) return; const v = 'img:' + url; bindPicker(box, v, onPick); onPick(v, true); }
    catch(err){ box.querySelector('.upl-err').textContent = err.message; }
  });
}
function loadImage(file){
  return new Promise((resolve, reject) => {
    if (!file || !/^image\//.test(file.type)) return reject(new Error('Eso no parece una imagen.'));
    const fr = new FileReader();
    fr.onerror = () => reject(new Error('No se ha podido leer la imagen. Prueba con otra.'));
    fr.onload = () => { const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error('No se ha podido abrir la imagen. Prueba con otra.'));
      img.src = fr.result; };
    fr.readAsDataURL(file);
  });
}
function openCropper(img){
  return new Promise(resolve => {
    const box = $('#cropModal'); box.hidden = false;
    box.innerHTML = `<div class="tcard crop-card">
      <div class="ttop"><span class="tstep">Encuadra tu careto</span><button class="tskip" data-x>Cancelar</button></div>
      <div class="crop-stage"><canvas id="cropCv" width="560" height="560" aria-label="Vista previa de la foto recortada en círculo"></canvas></div>
      <div class="tbody" style="padding-top:12px">
        <div class="hint">Arrastra la foto para colocarla y usa la barra para acercarla.</div>
        <div class="crop-zoom"><span aria-hidden="true">−</span><input type="range" id="cropZoom" min="1" max="3" step="0.01" value="1" aria-label="Zoom"><span aria-hidden="true">+</span></div>
      </div>
      <div class="tfoot"><span class="hint">${esc(rand(['Esa cara vale oro.','Esto va directo al grupo.','Material de chantaje asegurado.']))}</span><button class="btn sm" data-ok>Usar esta foto</button></div></div>`;
    const cv = $('#cropCv'), ctx = cv.getContext('2d'), D = cv.width, R = D * 0.42;
    const base = Math.max(2*R / img.width, 2*R / img.height);
    let zoom = 1, ox = 0, oy = 0;
    const clamp = () => { const w = img.width * base * zoom, h = img.height * base * zoom; const mx = Math.max(0, (w - 2*R)/2), my = Math.max(0, (h - 2*R)/2); ox = Math.max(-mx, Math.min(mx, ox)); oy = Math.max(-my, Math.min(my, oy)); };
    const drawTo = (c, size, rad, withMask) => {
      const k = size / D, x = c.getContext('2d'); const w = img.width * base * zoom * k, h = img.height * base * zoom * k;
      x.fillStyle = '#101915'; x.fillRect(0, 0, size, size);
      x.drawImage(img, size/2 - w/2 + ox*k, size/2 - h/2 + oy*k, w, h);
      if (withMask){
        x.save(); x.fillStyle = 'rgba(8,12,10,.72)'; x.beginPath(); x.rect(0, 0, size, size); x.arc(size/2, size/2, rad, 0, Math.PI*2, true); x.fill('evenodd'); x.restore();
        x.save(); x.strokeStyle = '#F2B33D'; x.lineWidth = 6; x.setLineDash([18, 12]); x.beginPath(); x.arc(size/2, size/2, rad, 0, Math.PI*2); x.stroke(); x.restore();
      }
    };
    const draw = () => { clamp(); drawTo(cv, D, R, true); };
    draw();
    let drag = null;
    cv.onpointerdown = e => { cv.setPointerCapture(e.pointerId); const r = cv.getBoundingClientRect(); drag = {x:e.clientX, y:e.clientY, ox, oy, k:D / r.width}; };
    cv.onpointermove = e => { if (!drag) return; ox = drag.ox + (e.clientX - drag.x) * drag.k; oy = drag.oy + (e.clientY - drag.y) * drag.k; draw(); };
    cv.onpointerup = cv.onpointercancel = () => { drag = null; };
    cv.onwheel = e => { e.preventDefault(); zoom = Math.max(1, Math.min(3, zoom - e.deltaY * 0.002)); $('#cropZoom').value = zoom; draw(); };
    $('#cropZoom').oninput = e => { zoom = Number(e.target.value); draw(); };
    const done = val => { shut(box); resolve(val); };
    box.querySelector('[data-x]').onclick = () => done(null);
    box.onclick = e => { if (e.target === box) done(null); };
    box.querySelector('[data-ok]').onclick = () => {
      const S = 200, out = document.createElement('canvas'); out.width = out.height = S;
      const k = S / (2*R), x = out.getContext('2d'); const w = img.width * base * zoom * k, h = img.height * base * zoom * k;
      x.fillStyle = '#101915'; x.fillRect(0, 0, S, S);
      x.drawImage(img, S/2 - w/2 + ox*k, S/2 - h/2 + oy*k, w, h);
      try {
        let q = .86, url = out.toDataURL('image/jpeg', q); while (url.length > 60000 && q > .4){ q -= .1; url = out.toDataURL('image/jpeg', q); }
        done(url);
      } catch(e){ box.querySelector('.tfoot .hint').textContent = 'No se ha podido recortar esta foto. Prueba con otra.'; }
    };
  });
}


/* ================= HELPERS ================= */
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const store = {
  get(k){ try { return localStorage.getItem(k); } catch(e){ return null; } },
  set(k,v){ try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k,v); } catch(e){} }
};
const pad = n => String(n).padStart(2,'0');
function nightKey(ts){ const d = new Date(ts - NIGHT_CUTOFF_H*3600e3); return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`; }
const MONTHS = ['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'];
const DAYS = ['dom','lun','mar','mié','jue','vie','sáb'];
const keyDate = k => { const [y,m,d] = k.split('-').map(Number); return new Date(y,m-1,d); };
function fmtNight(k){ const dt = keyDate(k); return `${DAYS[dt.getDay()]} ${dt.getDate()} ${MONTHS[dt.getMonth()]}`; }
function fmtNightLong(k){ const dt = keyDate(k); return `${DAYS[dt.getDay()]} ${dt.getDate()} ${MONTHS[dt.getMonth()]} ${dt.getFullYear()}`; }
function fmtTime(ts){ const d = new Date(ts); return `${pad(d.getHours())}:${pad(d.getMinutes())}`; }
function fmtDur(ms){ const m = Math.round(ms/60000); const h = Math.floor(m/60); return h ? `${h} h ${pad(m%60)} min` : `${m} min`; }
const fmtPts = p => (Math.round(p*10)/10).toLocaleString('es-ES', {maximumFractionDigits:1});
function levelFor(p, L=LEVELS){ let i = 0; L.forEach((l,j) => { if (p >= l[0]) i = j; }); return i; }
const rand = a => a[Math.floor(Math.random()*a.length)];
const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;
function mixColor(items){
  let r=0,g=0,b=0,w=0;
  items.forEach(it => { const d = DMAP[it.t]; if (!d || !d.pts) return; const x = d.pts;
    r += parseInt(d.c.slice(1,3),16)*x; g += parseInt(d.c.slice(3,5),16)*x; b += parseInt(d.c.slice(5,7),16)*x; w += x; });
  return w ? `rgb(${Math.round(r/w)},${Math.round(g/w)},${Math.round(b/w)})` : '#F2B33D';
}

/* ================= HOJAS Y VENTANAS =================
   sheet(): hoja que sube desde abajo. Todas las ventanas de la app se cierran con animación y se pueden arrastrar hacia abajo. */
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const vib = p => { try { navigator.vibrate && navigator.vibrate(p); } catch(e){} };
function sheet(html, o = {}){
  const w = document.createElement('div'); w.className = 'sheet-w'; w.innerHTML = `<div class="sheet" role="dialog" aria-modal="true" aria-label="${esc(o.label || '')}" tabindex="-1"><i class="grip"></i>${html}</div>`;
  // si otra hoja se está yendo, se relevan: el fondo oscuro no parpadea y la nueva espera a que baje la vieja
  const prev = document.querySelector('.yendo'); if (prev){ prev.classList.add('cede'); w.classList.add('relevo'); }
  const back = document.activeElement; document.body.appendChild(w); const c = w.firstElementChild; let shutd = false; const ac = new AbortController();
  const close = v => { if (shutd) return; shutd = true; ac.abort(); document.removeEventListener('keydown', key); leave(w, c, typeof v === 'number' ? v : 0); if (back && back.focus) back.focus({preventScroll:true}); };
  const key = e => { if (e.key === 'Escape') close(); };
  document.addEventListener('keydown', key); w.addEventListener('click', e => { if (e.target === w) close(); });
  c.style.touchAction = c.scrollHeight > c.clientHeight + 2 ? 'pan-y' : 'none'; dragClose(c, close, ac.signal); pullDown(w, () => c, close); c.focus({preventScroll:true});
  return {el:w, close};
}
// la tarjeta baja siempre opaca y a la velocidad que traía el dedo (v, en px/ms); solo se funde el fondo oscuro
function leave(w, card, v = 0){
  w.style.pointerEvents = 'none';
  if (RM || !w.animate){ w.remove(); return; }
  w.classList.add('yendo');
  const y = card ? new DOMMatrix(getComputedStyle(card).transform).m42 : 0, wide = innerWidth > 600;
  const to = card ? Math.max(card.offsetHeight, 200) + 40 : 0, ms = v > .3 ? Math.max(140, Math.min(280, (to - y) / Math.max(v, 1.2))) : 260;
  if (card) card.animate([{transform:`translateY(${y}px)`, opacity:1}, {transform:`translateY(${to}px)`, opacity:wide && !w.classList.contains('sheet-w') ? 0 : 1}], {duration:ms, easing:v > .3 ? 'cubic-bezier(.3,.5,.7,1)' : 'cubic-bezier(.4,0,.9,.5)', fill:'forwards'});
  w.animate([{opacity:1}, {opacity:0}], {duration:ms, easing:'ease-in', fill:'forwards', pseudoElement:'::before'}).onfinish = () => w.remove();
  setTimeout(() => w.remove(), ms + 200);
}
// cierra una de las ventanas fijas (#rateModal, #fotoModal…) dejando que su tarjeta baje antes de desaparecer
let shutV = 0;
function shut(box){
  if (box.hidden) return; const card = box.querySelector('.tcard');
  if (card){ const g = document.createElement('div'); g.className = 'gst'; g.append(...box.childNodes); document.body.appendChild(g); leave(g, card, shutV); }
  box.hidden = true; box.innerHTML = '';
}
const SPRING_BACK = 'transform .35s cubic-bezier(.2,1.3,.4,1)', NODRAG = 'input,textarea,select,canvas,[data-nodrag]';
// suelta la tarjeta: o se cierra, o vuelve a su sitio
function dropCard(card, dy, v, close){
  if (dy > 120 || (dy > 40 && v > .6)) return close(v);
  card.style.transition = SPRING_BACK; card.style.transform = ''; setTimeout(() => { card.style.transition = ''; }, 360);
}
// con ratón se baja desde cualquier punto de la hoja; con el dedo lo lleva pullDown
function dragClose(card, close, sig){
  let y0 = null, dy = 0, t0 = 0;
  card.addEventListener('pointerdown', e => { if (e.pointerType === 'touch' || e.button || card.scrollTop > 2 || e.target.closest(NODRAG)) return; y0 = e.clientY; dy = 0; t0 = performance.now(); });
  addEventListener('pointermove', e => { if (y0 == null) return; dy = Math.max(0, e.clientY - y0); if (dy > 8){ card.style.transition = 'none'; card.style.transform = `translateY(${dy - 8}px)`; } }, {passive:true, signal:sig});
  const up = () => { if (y0 == null) return; y0 = null; if (dy > 8) dropCard(card, dy, dy / Math.max(1, performance.now() - t0), close); };
  addEventListener('pointerup', up, {signal:sig}); addEventListener('pointercancel', up, {signal:sig});
}
// tirar de una ventana hacia abajo con el dedo, desde cualquier punto, si su contenido está arriba del todo
function pullDown(host, cardOf, close){
  let x0 = 0, y0 = null, dy = 0, on = false, card = null, last = [0, 0], v = 0;
  host.addEventListener('touchstart', e => {
    y0 = null; card = cardOf(); if (!card || e.touches.length > 1 || !card.contains(e.target) || e.target.closest(NODRAG)) return;
    for (let n = e.target; n && n !== card.parentElement; n = n.parentElement) if (n.scrollTop > 1) return;
    x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; dy = 0; on = false; v = 0; last = [y0, performance.now()];
  }, {passive:true});
  host.addEventListener('touchmove', e => {
    if (y0 == null) return; const t = e.touches[0], ddy = t.clientY - y0, ddx = Math.abs(t.clientX - x0);
    if (!on){ if (Math.abs(ddy) < 6 && ddx < 6) return; if (ddy <= ddx || !e.cancelable){ y0 = null; return; } on = true; card.style.transition = 'none'; }
    if (e.cancelable) e.preventDefault();
    dy = Math.max(0, ddy); card.style.transform = `translateY(${dy}px)`;
    const now = performance.now(); if (now > last[1] + 8){ v = v * .4 + (t.clientY - last[0]) / (now - last[1]) * .6; last = [t.clientY, now]; }
  }, {passive:false});
  const end = () => { if (y0 != null && on) dropCard(card, dy, performance.now() - last[1] > 90 ? 0 : v, close); y0 = null; on = false; };
  host.addEventListener('touchend', end); host.addEventListener('touchcancel', end);
}
// las ventanas fijas: tirar equivale a tocar su botón de cerrar
['tuto','avModal','cropModal','fotoModal','rateModal'].forEach(id => {
  const box = document.getElementById(id), btn = () => box.querySelector('.ttop .tskip:last-of-type');
  pullDown(box, () => btn() && box.querySelector('.tcard'), v => { const b = btn(); if (!b) return; shutV = v; try { b.click(); } finally { shutV = 0; } if (!box.hidden) box.querySelector('.tcard')?.style.removeProperty('transform'); });
});
// iOS, con la app en la pantalla de inicio, a veces da una pantalla más corta (le quita lo que mide la barra de la hora) y no pinta nada
// por debajo: el menú sale cortado y queda una franja vacía (WebKit 301108). Solo pasa si la página es más corta que la pantalla, así que
// app.css la hace siempre igual de alta. Si aun así se queda corta, por ejemplo al cerrar el teclado, aquí se le obliga a medir otra vez.
let revisaAlto = () => {};
if (navigator.standalone){
  const R = document.documentElement, pr = document.createElement('i'); pr.style.cssText = 'position:fixed;inset:0;visibility:hidden;pointer-events:none;padding:env(safe-area-inset-top,0px) 0 env(safe-area-inset-bottom,0px)'; R.appendChild(pr); let n = 0, q = 0;
  const alto = () => Math.max(screen.height, screen.width), falta = () => { const c = getComputedStyle(pr), d = Math.round(alto() - pr.getBoundingClientRect().height); return parseFloat(c.paddingTop) > 0 && parseFloat(c.paddingBottom) > 0 && d > 4 && d < 130 ? d : 0; };
  const cura = () => { q = 0; if (!matchMedia('(orientation:portrait)').matches){ R.style.minHeight = ''; return; } if (document.hidden || !falta() || document.activeElement?.matches('input,textarea,select')) return;
    R.style.minHeight = alto() + 'px'; const y = scrollY, a = document.getElementById('app'); if (++n > 1 && a && !a.hidden){ a.style.display = 'none'; void a.offsetHeight; a.style.display = ''; } scrollTo(0, y + 1); scrollTo(0, y); if (n < 4) q = setTimeout(cura, 220 * n); };
  revisaAlto = () => { n = 0; clearTimeout(q); q = setTimeout(cura, 120); }; revisaAlto(); setTimeout(revisaAlto, 1500); ['resize', 'orientationchange', 'pageshow', 'focusout'].forEach(e => addEventListener(e, revisaAlto)); document.addEventListener('visibilitychange', revisaAlto);
}
// el teclado del móvil tapa lo que hay debajo: --kb es su altura y las hojas suben ese tanto
if (window.visualViewport){
  const vv = visualViewport; let kb = 0;
  const upd = () => { const h = vv.scale > 1.05 ? 0 : Math.round(innerHeight - vv.height - vv.offsetTop), n = h > 80 ? h : 0; if (n !== kb){ if (!n) setTimeout(() => { scrollBy(0, 1); scrollBy(0, -1); }, 60); kb = n; document.documentElement.style.setProperty('--kb', n + 'px'); } }; // al cerrarse, un empujón para que lo fijo vuelva a su sitio
  vv.addEventListener('resize', upd); vv.addEventListener('scroll', upd);
}

/* ================= PIEZAS DE MOVIMIENTO ================= */
const EASE = 'cubic-bezier(.2,.8,.2,1)';
// mientras se ve una animación tuya, lo que llega de los demás espera
let holdUntil = 0; const holdAnim = ms => { if (!RM) holdUntil = Math.max(holdUntil, performance.now() + ms); };
// todo lo que hay debajo de un elemento se desliza a su sitio nuevo (dy = lo que se ha movido) sin recalcular la página
function slideBelow(node, dy, ms = 300){
  if (RM || !dy || !node.animate) return;
  for (let n = node; n && n.id !== 'view' && n !== document.body; n = n.parentElement)
    for (let s = n.nextElementSibling; s; s = s.nextElementSibling){
      if (s.getBoundingClientRect().top > innerHeight + Math.abs(dy)) break;
      s.animate([{transform:`translateY(${dy}px)`}, {transform:'none'}], {duration:ms, easing:EASE, composite:'add'});
    }
}
// repinta con fn y lleva con suavidad la tarjeta «sel» de su tamaño anterior al nuevo; la promesa se cumple al terminar
function morph(sel, fn){
  const a = document.querySelector(sel);
  if (RM || !a || !a.animate){ fn(); return Promise.resolve(); }
  const r = a.getBoundingClientRect(), old = a.cloneNode(true);
  fn();
  const b = document.querySelector(sel); if (!b) return Promise.resolve();
  const q = b.getBoundingClientRect(), dy = r.height - q.height; holdAnim(380);
  if (r.bottom > 0 && r.top < innerHeight){
    old.removeAttribute('id'); old.querySelectorAll('[id]').forEach(e => e.removeAttribute('id'));
    old.setAttribute('aria-hidden', 'true'); old.inert = true; old.classList.add('morph-old');
    Object.assign(old.style, {left:r.left + 'px', top:r.top + 'px', width:r.width + 'px', height:r.height + 'px'});
    document.body.appendChild(old); old.animate([{opacity:1}, {opacity:0}], {duration:190, easing:'ease-out', fill:'forwards'}).onfinish = () => old.remove(); setTimeout(() => old.remove(), 400);
  }
  slideBelow(b, dy, 340);
  if (dy < 0) b.animate([{clipPath:`inset(0 0 ${-dy}px 0 round 18px)`}, {clipPath:'inset(0 0 0 0 round 18px)'}], {duration:340, easing:EASE});
  const kids = [...b.children].map((k, i) => k.animate([{opacity:0, transform:'translateY(8px)'}, {opacity:1, transform:'none'}], {duration:240, delay:60 + Math.min(i, 5) * 25, easing:EASE, fill:'backwards'}));
  return Promise.all(kids.map(k => k.finished.catch(() => {}))).then(() => {});
}
// un bloque que cambia de contenido (juego, colección…) entra con un fundido corto
const enter = el => { if (el && el.animate && !RM) el.animate([{opacity:0, transform:'translateY(12px)'}, {opacity:1, transform:'none'}], {duration:240, easing:EASE}); };

/* ================= STATE ================= */
let db = null, dbState = 'connecting'; // connecting | ok | off
let people = [];                         // miembros del grupo actual {id,name,emoji,status,groups}
let knownMembers = null;
const data = {nights:{}, burdel:{}, fichajes:{}};     // id -> {pid,night,items}
const pending = {nights:{}, burdel:{}, fichajes:{}};  // id -> items (optimista)
const chains = {};
const first = {nights:true, burdel:true, fichajes:true};
const seenTs = {nights:{}, burdel:{}, fichajes:{}};
let me = store.get('ronda_me');
let view = 'mine', burdelRange = 'month', statsPid = null;

function docsOf(coll){
  const out = {...data[coll]};
  Object.entries(pending[coll]).forEach(([id, items]) => { const [pid, night] = id.split('__'); out[id] = {pid, night, items}; });
  return Object.values(out);
}
let dataV = 0; const flatMemo = {};
const bump = () => { dataV++; };
function flat(coll){
  const m = flatMemo[coll]; if (m && m.v === dataV) return m.a.slice();
  const arr = [];
  docsOf(coll).forEach(n => { if (!memberIds.has(n.pid)) return; (n.items||[]).forEach(it => arr.push({...it, pid:n.pid, doc:n.night, night:nightKey(it.ts)})); });
  arr.sort((a,b) => a.ts - b.ts); flatMemo[coll] = {v:dataV, a:arr};
  return arr.slice();
}
const allDrinks = () => flat('nights');
const allBurdel = () => flat('burdel');
const allFich = () => flat('fichajes').filter(s => PLACES[s.t]);
/* ---- ciudades: cada fichaje lleva una etiqueta (campo ciu) y cada etiqueta es una isla de Tabernia. Sin etiqueta, Madrid ---- */
const CIU0 = 'Madrid';
// David pidió pasar a Bilbao los sitios del 24 y 25-12-2026: se aplica a los de Odrifamily que aún no llevaban etiqueta
const BIO_A = 1798088400000, BIO_B = 1798261200000, fam = {};
const esFam = pid => { if (fam.p !== allPeople || fam.g !== groups){ const g = Object.keys(groups).filter(k => /famil/.test(placeKey(groups[k]?.name))); fam.p = allPeople; fam.g = groups; fam.s = new Set(allPeople.filter(p => g.some(k => isMember(p, k))).map(p => p.id)); } return fam.s.has(pid); };
const ciuDe = s => s.ciu || (s.ts >= BIO_A && s.ts < BIO_B && esFam(s.pid) ? 'Bilbao' : CIU0), ciuK = s => placeKey(ciuDe(s));
function ciudades(){ // Madrid primero y las demás por orden de llegada
  const m = {[placeKey(CIU0)]:{k:placeKey(CIU0), n:CIU0, ts:0, l:new Set()}};
  allFich().filter(s => s.place).forEach(s => { const k = ciuK(s), e = m[k] = m[k] || {k, n:ciuDe(s), ts:s.ts, l:new Set()}; if (e.ts) e.ts = Math.min(e.ts, s.ts); e.l.add(s.t + '|' + placeKey(s.place)); });
  return Object.values(m).sort((a, b) => a.ts - b.ts).map(e => ({k:e.k, n:e.n, num:e.l.size}));
}
// de dónde es cada uno: de la ciudad donde más ha fichado. Quien solo ha fichado en Bilbao es de Bilbao y nunca sale en Madrid, y al revés
const visitasDe = pid => { const m = {}; allFich().forEach(s => { if (s.pid === pid){ const c = ciuDe(s), e = m[c] = m[c] || {c, n:0, ts:0}; e.n++; e.ts = Math.max(e.ts, s.ts); } }); return Object.values(m).sort((a, b) => b.n - a.n || b.ts - a.ts); };
function casaDe(pid){
  const v = visitasDe(pid); if (v.length) return v[0].c;
  // aún no ha fichado nunca: es de donde sean los que están en los mismos grupos que él
  const gs = p => (p.groups || ['mib']).slice().sort().join(), yo = allPeople.find(p => p.id === pid), m = {}; if (yo) people.forEach(p => { if (p.id !== pid && gs(p) === gs(yo)){ const w = visitasDe(p.id)[0]; if (w) m[w.c] = (m[w.c] || 0) + 1; } });
  return Object.entries(m).sort((a, b) => b[1] - a[1])[0]?.[0] || (yo && esFam(pid) && !isMember(yo, 'mib') ? 'Bilbao' : CIU0);
}
// dónde anda ahora: donde está fichado, o donde fichó hace poco (h horas); si no, en su ciudad. Siempre en una sola
const ciudadHoy = (pid, h = 20) => { const s = openSession(pid) || allFich().filter(x => x.pid === pid && Date.now() - x.ts < h * 3600e3).sort((a, b) => b.ts - a.ts)[0]; return s ? ciuDe(s) : casaDe(pid); };
// la fila de etiquetas: tocas una o añades otra
const ciuHtml = sel => { const L = ciudades(), k = placeKey(sel); if (!L.some(c => c.k === k)) L.push({k, n:sel}); return `<div class="ciu" role="group" aria-label="Ciudad"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21.500s7-6.300 7-12a7 7 0 1 0-14 0c0 5.700 7 12 7 12z"/><circle cx="12" cy="9.500" r="2.500"/></svg>${L.map(c => `<button type="button" data-ciu="${esc(c.n)}" aria-pressed="${c.k === k}">${esc(c.n)}</button>`).join('')}<button type="button" class="mas" data-ciumas aria-label="Añadir ciudad">+ Otra</button></div>`; };
function ciuActiva(box, cual, onPick){
  const va = n => { box.innerHTML = ciuHtml(n).replace(/^<div[^>]*>|<\/div>$/g, ''); pon(); onPick(n); const b = box.querySelector('[aria-pressed=true]'); if (b){ box.scrollTo({left:b.offsetLeft - box.clientWidth / 2 + b.offsetWidth / 2, behavior:RM ? 'auto' : 'smooth'}); if (!RM) b.animate([{transform:'scale(.8)'}, {transform:'scale(1.12)'}, {transform:'none'}], {duration:320, easing:EASE}); } vib(8); };
  const pon = () => { box.querySelectorAll('[data-ciu]').forEach(b => b.onclick = () => { cual = b.dataset.ciu; va(cual); });
    box.querySelector('[data-ciumas]').onclick = e => { const i = document.createElement('input'); i.className = 'ciu-in'; i.maxLength = 24; i.placeholder = '¿Qué ciudad?'; i.setAttribute('aria-label', 'Nombre de la ciudad'); i.autocomplete = 'off'; i.enterKeyHint = 'done'; e.currentTarget.replaceWith(i); i.focus({preventScroll:true}); box.scrollLeft = box.scrollWidth; let ya = false;
      const fin = () => { if (ya) return; ya = true; const t = i.value.trim().replace(/\s+/g, ' '), y = t && ciudades().find(c => c.k === placeKey(t)); if (placeKey(t)) cual = y ? y.n : t.replace(/(^|\s)(\p{Ll})/gu, (m, a, b) => a + b.toUpperCase()).replace(/ (De|Del|La|Las|Los|El|Y) /g, m => m.toLowerCase()); va(cual); };
      i.onblur = fin; i.onkeydown = ev => { if (ev.key === 'Enter'){ ev.preventDefault(); ev.stopPropagation(); fin(); } }; }; };
  pon();
}
// desfichaje automático, en dos plazos:
// · a las 2 h la app pregunta si sigues; si no contestas, a las 3 h te desficha y cuentan esas 3 h.
// · si contestas que sí (campo ok), aguanta hasta las 12 h; ahí se cierra solo y cuenta 5 h.
// Los fichajes de antes del 24-12-2026 a mediodía siguen con la regla vieja (12 h, cuentan 5) para no cambiar horas ya contadas.
const HORA = 3600e3, REGLA_3H = 1798110000000, AUTO_PREG = 2 * HORA, AUTO_CORTO = 3 * HORA, AUTO_AFTER = 12 * HORA, AUTO_LEN = 5 * HORA, AUTO_ASK = 4 * HORA;
const sessBase = s => s.ok || s.ts;
function cierre(s){ // cuándo se cierra solo (at) y a qué hora cuenta la salida (out)
  if (s.ts >= REGLA_3H && !s.ok) return {at:s.ts + AUTO_CORTO, out:s.ts + AUTO_CORTO, corto:true};
  if (s.ts >= REGLA_3H && s.ok - s.ts < AUTO_AFTER) return {at:s.ts + AUTO_AFTER, out:Math.max(s.ts + AUTO_LEN, s.ok)};
  return {at:sessBase(s) + AUTO_AFTER, out:sessBase(s) + AUTO_LEN};
}
const autoDue = s => !s.out && Date.now() >= cierre(s).at;
// está abierto, ya han pasado 2 h y aún no ha dicho si sigue
const porConfirmar = s => !!s && !s.out && !s.ok && s.ts >= REGLA_3H && Date.now() - s.ts >= AUTO_PREG && !autoDue(s);
// si alguien desficha cuando ya han pasado más de 12 h (se le olvidó y lo hizo al día siguiente), también cuentan 5 h,
// salvo que lo haya corregido a mano en «Corregir mi último fichaje» (edited)
const sessEnd = s => s.out ? (!s.edited && s.out - sessBase(s) > AUTO_AFTER ? sessBase(s) + AUTO_LEN : s.out) : (autoDue(s) ? cierre(s).out : Date.now());
const sessDur = s => Math.max(0, sessEnd(s) - s.ts);
const openSession = pid => allFich().filter(s => s.pid === pid && !s.out && !autoDue(s)).sort((a,b) => b.ts - a.ts)[0];
const fmtH = ms => fmtPts(ms / 3600e3) + ' h';
function clock(ms){ const s = Math.floor(ms/1000); return `${pad(Math.floor(s/3600))}:${pad(Math.floor(s/60)%60)}:${pad(s%60)}`; }
function shortDur(ms){ const m = Math.floor(ms/60000); return m >= 60 ? `${Math.floor(m/60)} h ${pad(m%60)}` : `${m} min`; }
const itemsOf = (coll, id) => pending[coll][id] || data[coll][id]?.items || [];
const person = id => people.find(p => p.id === id);
const ptsOf = list => Math.round(list.reduce((s,d) => s + (DMAP[d.t]?.pts || 0), 0) * 10) / 10;
const bptsOf = list => list.reduce((s,d) => s + (BURDEL[d.t]?.pts || 0), 0);
const tonightKey = () => nightKey(Date.now());
const mineTonight = coll => flat(coll).filter(x => x.pid === me && x.night === tonightKey());
function nightBounds(k){ const st = keyDate(k); st.setHours(NIGHT_CUTOFF_H, 0, 0, 0); const en = new Date(st); en.setDate(en.getDate() + 1); return [st, en]; }
function nightRangeTxt(k){ const [st, en] = nightBounds(k); return `de ${DAYS[st.getDay()]} ${pad(NIGHT_CUTOFF_H)}:00 a ${DAYS[en.getDay()]} ${pad(NIGHT_CUTOFF_H)}:00`; }
function nightChip(k){ const en = nightBounds(k)[1].getTime(); const left = en - Date.now();
  return `<span class="night-chip" title="Cada noche de La Ronda va de ${pad(NIGHT_CUTOFF_H)}:00 a ${pad(NIGHT_CUTOFF_H)}:00 del día siguiente">${svgI('moon')}<span>Noche del ${fmtNight(k)} · ${nightRangeTxt(k)}</span>${left > 0 && k === tonightKey() ? `<em>cierra en <b data-close="${en}">${shortDur(left)}</b></em>` : ''}</span>`; }

/* ================= GRUPOS =================
   El perfil y todo lo que apuntas es tuyo y vale en todos tus grupos.
   Dentro de un grupo solo se ve a sus miembros: estadísticas, top, burdel, fotos y casino.
   - Membresía: people/<id>.groups = ['mib', …]. Quien no tiene el campo es de los de siempre → grupo MIB.
   - Grupos: docs "grp_<id>" en la colección del casino ({name, hash, emoji, createdBy, createdAt}).
   - Contraseña: se guarda solo su huella (SHA-256). El enlace de invitación lleva un trozo de esa huella.
   - Casino: las mesas de cada grupo llevan delante "<grupo>~". MIB conserva las de siempre. */
const MIB = 'mib';
let allPeople = [], groups = {}, groupsLoaded = false, memberIds = new Set();
let curG = store.get('ronda_grp') || null;
const isMember = (p, g) => !!p && (Array.isArray(p.groups) ? p.groups.includes(g) : g === MIB);
const grpOf = p => p ? (Array.isArray(p.groups) ? p.groups : [MIB]) : [];
const myGroups = () => grpOf(allPeople.find(x => x.id === me)).filter(g => grp(g));
const grp = g => groups[g] || (g === MIB ? {id:MIB, name:'MIB', emoji:'🍻', builtin:true} : null);
const grpName = g => grp(g)?.name || 'tu grupo';
const gk = name => curG && curG !== MIB ? `${curG}~${name}` : name;
const normTxt = s => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').trim();
async function sha(txt){
  const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(txt));
  return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
}
const passHash = (g, pass) => sha(`laronda:${g}:${normTxt(pass)}`);
async function groupHash(g){ const G = grp(g); if (!G) return null; if (G.hash) return G.hash; return g === MIB ? passHash(MIB, PASS) : null; }
const inviteToken = h => (h || '').slice(0, 20);
async function inviteUrl(g){ const h = await groupHash(g); return `${APP_URL}?g=${encodeURIComponent(g)}&k=${inviteToken(h)}`; }
function applyGroup(){
  people = curG ? allPeople.filter(p => isMember(p, curG)) : [];
  memberIds = new Set(people.map(p => p.id)); bump();
  const n = $('#grpName'); if (n){ n.hidden = !curG; n.innerHTML = curG ? `<i>${esc(grp(curG)?.emoji || '🍻')}</i><b>${esc(grpName(curG))}</b>` : ''; }
}
async function savePeopleGroups(pid, next){
  const p = allPeople.find(x => x.id === pid), antes = p && p.groups; if (p) p.groups = next;
  try { await conPrisa(db.collection('people').doc(pid).update({groups:next})); } catch(e){ if (p) p.groups = antes; throw e; }
}
async function joinGroup(g){
  const p = allPeople.find(x => x.id === me); if (!p) return;
  if (Array.isArray(p.groups) && p.groups.includes(g)) return;
  await savePeopleGroups(me, [...new Set([...grpOf(p), g])]);
}
async function leaveGroup(g){
  const p = allPeople.find(x => x.id === me); if (!p) return;
  await savePeopleGroups(me, grpOf(p).filter(x => x !== g));
}
function enterGroup(g, opts = {}){
  curG = g; store.set('ronda_grp', g);
  applyGroup(); pkReset(); casMounted = false;
  knownMembers = {g, ids:new Set(people.map(p => p.id))};
  Object.keys(seenAt).forEach(k => delete seenAt[k]); show('app'); setView(opts.view || 'mine', {arriba:true});
  if (opts.toast !== false) toast(`${rand(['Dentro de', 'Bienvenido a', 'Pasa, que estás en'])} ${grpName(g)}`);
}
function goGroups(){ if (puNuevo()){ curG = null; applyGroup(); return entra(); } grState.q = ''; grState.open = null; grState.create = false; show('groups'); renderGroups(); }
async function shareGroup(g){
  try {
    const url = await inviteUrl(g), G = grp(g);
    const text = `Únete a ${G.name} en La Ronda, el contador de lo que bebemos. Entra con este enlace:`;
    if (navigator.share){ await navigator.share({title:`${G.name} · La Ronda`, text, url}); return; }
    await navigator.clipboard.writeText(`${text} ${url}`);
    toast('Enlace de invitación copiado. Pégalo en el grupo de WhatsApp.');
  } catch(e){ if (e && e.name === 'AbortError') return; toast('No se ha podido compartir. Prueba otra vez.'); }
}
async function createGroup(name, pass, emoji){
  const base = normTxt(name).replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 20) || 'grupo';
  const id = `${base}-${Math.random().toString(36).slice(2, 6)}`;
  const doc = {name, emoji, hash:await passHash(id, pass), createdBy:me || null, createdAt:Date.now()};
  groups[id] = {id, ...doc};
  try { await conPrisa(db.collection('poker').doc('grp_' + id).set(doc)); } catch(e){ delete groups[id]; throw e; }
  return id;
}

/* invitaciones por enlace: ?g=<grupo>&k=<código> */
(() => {
  try {
    const qs = new URLSearchParams(location.search);
    if (qs.get('g') && qs.get('k')){
      store.set('ronda_inv', JSON.stringify({g:qs.get('g'), k:qs.get('k')}));
      history.replaceState(null, '', location.pathname + location.hash);
    }
  } catch(e){}
})();
let inviteBusy = false;
async function handleInvite(){
  let inv = null; try { inv = JSON.parse(store.get('ronda_inv') || 'null'); } catch(e){}
  if (!inv || inviteBusy || dbState !== 'ok' || !groupsLoaded || (isFB() && !serverSeen)) return;
  inviteBusy = true;
  try {
    const G = grp(inv.g);
    if (!G){ store.set('ronda_inv', null); toast('Ese grupo ya no existe. Pide un enlace nuevo.'); return; }
    if (inviteToken(await groupHash(inv.g)) !== inv.k){ store.set('ronda_inv', null); toast('Ese enlace de invitación no es válido. Pide uno nuevo.'); return; }
    store.set('ronda_inv', null);
    if (me && allPeople.some(p => p.id === me)){
      if (!readOnly) await joinGroup(inv.g);
      enterGroup(inv.g, {toast:false}); toast(`🎉 Te has unido a ${G.name}`);
    } else { curG = inv.g; applyGroup(); grState.invited = inv.g; grState.link = inv.g; entra('puerta'); }
  } catch(e){ toast(writeErrMsg(e)); }
  finally { inviteBusy = false; if (pu.p === 'carga' && !$('#who').hidden) renderWho(); }
}
// tras cargar perfiles y grupos: comprueba que sigues siendo de tu grupo
let genteOk = false; // hasta que no llega la lista de gente no se puede decir que no estás
function checkPlace(){
  if (dbState !== 'ok' || !genteOk) return;
  handleInvite();
  if (!$('#app').hidden && me && (serverSeen || !isFB())){
    if (!allPeople.some(p => p.id === me)){ me = null; store.set('ronda_me', null); goGroups(); return; }
    if (!curG || !isMember(allPeople.find(p => p.id === me), curG)){ curG = null; store.set('ronda_grp', null); applyGroup(); goGroups(); }
  }
  if (grIdle()) renderGroups();
}

/* pantalla de grupos */
const grState = {q:'', open:null, create:false, invited:null, leave:null, emoji:'🍻'};
const GR_EMOJIS = ['🍻', '🍷', '🥃', '🍸', '🎉', '🔥', '🦁', '🐺', '👑', '💀', '🌙', '⚽'];
const GR_COLORS = ['#F2B33D', '#E0566B', '#5BC0EB', '#9BE564', '#C77DFF', '#FF8C42'];
const grColor = g => GR_COLORS[[...g].reduce((a, c) => a + c.charCodeAt(0), 0) % GR_COLORS.length];
function grCard(g, mine){
  const G = grp(g), mem = allPeople.filter(p => isMember(p, g));
  const faces = mem.slice(0, 5).map(p => `<span class="gr-face">${av(p)}</span>`).join('');
  const open = grState.open === g;
  return `<div class="gr-card ${mine ? 'mine' : ''} ${g === curG ? 'cur' : ''}" style="--gc:${grColor(g)}">
    <button class="gr-main" data-enter="${esc(g)}" aria-label="${mine ? 'Entrar en' : 'Unirme a'} ${esc(G.name)}">
      <span class="gr-badge">${esc(G.emoji || '🍻')}</span>
      <span class="gr-txt"><b>${esc(G.name)}</b><small>${plural(mem.length, 'miembro', 'miembros')}${g === curG ? ' · estás aquí' : ''}</small></span>
      <span class="gr-faces">${faces}</span>
      <span class="gr-go">${mine ? 'Entrar' : 'Unirme'}</span>
    </button>
    ${mine ? `<div class="gr-tools"><button data-share="${esc(g)}">${svgI('share')}Invitar</button><button data-leave="${esc(g)}" class="${grState.leave === g ? 'warn' : ''}">${grState.leave === g ? '¿Seguro? Toca otra vez' : 'Salir del grupo'}</button></div>` : ''}
    ${open ? `<form class="gr-pass" data-pass="${esc(g)}" autocomplete="off"><input class="txt" type="password" placeholder="Contraseña de ${esc(G.name)}" aria-label="Contraseña de ${esc(G.name)}" autocomplete="off"><button class="btn sm" type="submit">Entrar</button><div class="err" role="alert"></div></form>` : ''}
  </div>`;
}
/* David ve la lista de todos los grupos. Solo mira: para entrar en uno sigue haciendo falta la contraseña */
const soyJefe = () => { const p = allPeople.find(x => x.id === me); return !!p && isMember(p, MIB) && /^david ?odri/.test(placeKey(p.name)); };
function abreTodos(){
  const ult = {}; ['nights', 'fichajes'].forEach(c => docsOf(c).forEach(d => (d.items || []).forEach(it => { if (it.ts > (ult[d.pid] || 0)) ult[d.pid] = it.ts; }))); // lo último que apuntó cada uno
  const f = t => { const d = new Date(t); return d.toLocaleDateString('es-ES', {day:'numeric', month:'short', ...(d.getFullYear() !== new Date().getFullYear() ? {year:'numeric'} : {})}); };
  const L = [...new Set([MIB, ...Object.keys(groups)])].filter(g => grp(g)).map(g => { const m = allPeople.filter(p => isMember(p, g)).sort((a, b) => (ult[b.id] || 0) - (ult[a.id] || 0)); return {g, G:grp(g), m, u:Math.max(0, ...m.map(p => ult[p.id] || 0))}; }).sort((a, b) => b.u - a.u || b.m.length - a.m.length);
  const s = sheet(`<div class="tg"><h2>Todos los grupos</h2><p class="tg-n"><b>${L.length}</b> ${L.length === 1 ? 'grupo' : 'grupos'} y <b>${allPeople.length}</b> ${allPeople.length === 1 ? 'persona' : 'personas'}</p>
    ${L.map(({g, G, m, u}) => { const c = allPeople.find(p => p.id === G.createdBy); return `<details style="--gc:${grColor(g)}"><summary><span class="gr-badge">${esc(G.emoji || '🍻')}</span><span class="tg-t"><b>${esc(G.name)}</b><small>${plural(m.length, 'persona', 'personas')} · ${u ? `último uso, ${f(u)}` : 'sin estrenar'}</small></span><i aria-hidden="true"></i></summary><div class="tg-m">${G.createdAt ? `<p>Lo creó ${c ? esc(c.name) : 'alguien'} el ${f(G.createdAt)}</p>` : ''}${m.length ? m.map(p => `<span><i>${av(p)}</i>${esc(p.name)}</span>`).join('') : '<p>No queda nadie dentro.</p>'}</div></details>`; }).join('')}</div>`, {label:'Todos los grupos'});
  return s;
}
function renderGroups(){
  const box = $('#grBody'); if (!box) return;
  const meP = allPeople.find(p => p.id === me);
  const mine = me ? myGroups() : [];
  const q = normTxt(grState.q);
  const all = [...new Set([MIB, ...Object.keys(groups)])].filter(g => grp(g));
  const found = q ? all.filter(g => !mine.includes(g) && normTxt(grp(g).name).includes(q)) : [];
  const loading = dbState === 'connecting' || !groupsLoaded;
  box.innerHTML = `${dbBannerHtml()}
    ${meP ? `<p class="gr-hi">Hola, <b>${esc(meP.name)}</b>. ${mine.length ? 'Elige con qué cuadrilla sales hoy.' : 'Aún no estás en ningún grupo: busca el tuyo o crea uno.'}</p>` : `<p class="gr-hi">Cada grupo es una cuadrilla con su propia barra, sus rankings y su casino. Busca el tuyo o crea uno nuevo.</p>`}
    ${mine.length ? `<div class="gr-sec"><span class="lbl">Tus grupos</span>${mine.map(g => grCard(g, true)).join('')}</div>` : ''}
    <div class="gr-sec"><span class="lbl">Buscar grupo</span>
      <label class="gr-search">${svgI('search')}<input id="grQ" type="search" placeholder="Escribe el nombre, por ejemplo: Los Chavales" value="${esc(grState.q)}" autocomplete="off" enterkeyhint="search"></label>
      <div id="grRes">${loading ? '<p class="empty">Buscando grupos…</p>' : q ? (found.length ? found.map(g => grCard(g, false)).join('') : `<p class="empty">No hay ningún grupo que se llame así. ¿Lo creas tú?</p>`) : ''}</div>
    </div>
    <div class="gr-sec">
      ${grState.create ? `<form class="gr-new" id="grNew" autocomplete="off">
        <b class="gr-new-t">Crear un grupo</b>
        <label class="lbl" for="grNName">Nombre del grupo</label><input class="txt" id="grNName" maxlength="24" placeholder="Los Chavales">
        <span class="lbl">Icono</span><div class="gr-emos">${GR_EMOJIS.map(e => `<button type="button" data-ge="${e}" aria-pressed="${grState.emoji === e}">${e}</button>`).join('')}</div>
        <label class="lbl" for="grNPass">Contraseña para entrar</label><input class="txt" id="grNPass" type="text" maxlength="30" placeholder="La que le daréis a la cuadrilla" autocomplete="off">
        <div class="err" id="grNErr" role="alert"></div>
        <div class="row"><button class="btn" type="submit">Crear y entrar</button><button class="btn ghost" type="button" id="grNCancel">Cancelar</button></div>
      </form>` : `<button class="gr-create" id="grCreate"><span>+</span>Crear un grupo nuevo</button>`}
    </div>
    ${!loading && soyJefe() ? `<button class="gr-create tg-b" id="grTodos">Ver todos los grupos (${all.length})</button>` : ''}
    ${meP ? `<p class="gr-foot">¿No eres ${esc(meP.name)}? <button id="grNotMe">Cambiar de perfil</button></p>` : ''}`;
  const td = $('#grTodos'); if (td) td.onclick = () => abreTodos();
  const qi = $('#grQ');
  qi.oninput = () => { grState.q = qi.value; grState.open = null; const pos = qi.selectionStart; renderGroups(); const n = $('#grQ'); n.focus(); try { n.setSelectionRange(pos, pos); } catch(e){} };
  box.querySelectorAll('[data-enter]').forEach(b => b.onclick = () => {
    const g = b.dataset.enter;
    if (mine.includes(g)){ if (!me) return; enterGroup(g); return; }
    grState.open = grState.open === g ? null : g; renderGroups();
    setTimeout(() => box.querySelector(`[data-pass="${CSS.escape(g)}"] input`)?.focus(), 30);
  });
  box.querySelectorAll('[data-pass]').forEach(f => f.onsubmit = async e => {
    e.preventDefault();
    const g = f.dataset.pass, inp = f.querySelector('input'), err = f.querySelector('.err');
    if (!inp.value.trim()){ err.textContent = 'Pon la contraseña del grupo.'; return; }
    if (await passHash(g, inp.value) !== await groupHash(g)){ err.textContent = rand(['Esa no es. Pregunta a la cuadrilla.', 'Contraseña incorrecta.', 'Nanai. Prueba otra vez.']); f.classList.remove('shake'); void f.offsetWidth; f.classList.add('shake'); return; }
    if (me && allPeople.some(p => p.id === me)){
      if (!canWrite(true)) return;
      const btn = f.querySelector('[type=submit]'); if (btn.disabled) return; btn.disabled = true;
      try { await joinGroup(g); } catch(x){ err.textContent = writeErrMsg(x); btn.disabled = false; return; }
      enterGroup(g, {toast:false}); toast(`🎉 Te has unido a ${grpName(g)}`);
    } else { curG = g; applyGroup(); grState.invited = g; entra('puerta'); }
  });
  box.querySelectorAll('[data-share]').forEach(b => b.onclick = () => shareGroup(b.dataset.share));
  box.querySelectorAll('[data-leave]').forEach(b => b.onclick = async () => {
    const g = b.dataset.leave;
    if (grState.leave !== g){ grState.leave = g; renderGroups(); setTimeout(() => { if (grState.leave === g){ grState.leave = null; if (!$('#groups').hidden) renderGroups(); } }, 3500); return; }
    grState.leave = null; if (!canWrite(true)) return;
    try { await leaveGroup(g); if (curG === g){ curG = null; store.set('ronda_grp', null); applyGroup(); } toast(`Has salido de ${grpName(g)}. Tus datos siguen siendo tuyos.`); renderGroups(); }
    catch(x){ toast(writeErrMsg(x)); }
  });
  const cb = $('#grCreate'); if (cb) cb.onclick = () => { grState.create = true; renderGroups(); setTimeout(() => $('#grNName')?.focus(), 30); };
  const nf = $('#grNew');
  if (nf){
    nf.querySelectorAll('[data-ge]').forEach(b => b.onclick = () => { grState.emoji = b.dataset.ge; nf.querySelectorAll('[data-ge]').forEach(x => x.setAttribute('aria-pressed', x === b)); });
    $('#grNCancel').onclick = () => { grState.create = false; renderGroups(); };
    nf.onsubmit = async e => {
      e.preventDefault();
      const name = $('#grNName').value.trim().replace(/\s+/g, ' '), pass = $('#grNPass').value.trim(), err = $('#grNErr');
      if (name.length < 2){ err.textContent = 'Ponle un nombre al grupo.'; return; }
      if (all.some(g => normTxt(grp(g).name) === normTxt(name))){ err.textContent = 'Ya hay un grupo con ese nombre. Búscalo o elige otro.'; return; }
      if (pass.length < 3){ err.textContent = 'La contraseña tiene que tener al menos 3 letras.'; return; }
      if (!canWrite(true)) return;
      const btn = nf.querySelector('[type=submit]'); if (btn.disabled) return; btn.disabled = true; btn.textContent = 'Montando la barra…';
      try {
        const g = await createGroup(name, pass, grState.emoji);
        grState.create = false;
        if (me && allPeople.some(p => p.id === me)){ await joinGroup(g); enterGroup(g, {toast:false}); toast(`🎉 Grupo ${name} creado. Invita a la cuadrilla desde El grupo.`); }
        else { curG = g; applyGroup(); grState.invited = g; entra('puerta'); }
      } catch(x){ err.textContent = writeErrMsg(x); btn.disabled = false; btn.textContent = 'Crear y entrar'; }
    };
  }
  const nm = $('#grNotMe'); if (nm) nm.onclick = () => {
    const g = (curG && grp(curG) && curG) || mine[0];
    if (g){ curG = g; applyGroup(); entra('quien'); return; } // ya eras del grupo: eliges otro posavasos sin volver a pedir la contraseña
    me = null; store.set('ronda_me', null); goGroups();
  };
}

/* ================= GATE ================= */
(function drawCap(){
  const n = 21, R = 74, r = 64, cx = 80, cy = 80; let d = '';
  for (let i = 0; i < n*2; i++){ const a = Math.PI*2*i/(n*2) - Math.PI/2; const rr = i%2 ? r : R;
    d += (i ? 'L' : 'M') + (cx + rr*Math.cos(a)).toFixed(1) + ' ' + (cy + rr*Math.sin(a)).toFixed(1); }
  $('#cap').innerHTML = `<defs><radialGradient id="cg" cx="40%" cy="35%"><stop offset="0" stop-color="#FFD978"/><stop offset=".6" stop-color="#F2B33D"/><stop offset="1" stop-color="#9A6608"/></radialGradient></defs>
    <path d="${d}Z" fill="url(#cg)" stroke="#7A5005" stroke-width="2" stroke-linejoin="round"/>
    <circle cx="80" cy="80" r="52" fill="none" stroke="#7A5005" stroke-width="2" opacity=".5"/>
    <text x="80" y="76" text-anchor="middle" font-family="Bagel Fat One, Arial Black, sans-serif" font-size="25" fill="#3A2603">LA</text>
    <text x="80" y="103" text-anchor="middle" font-family="Bagel Fat One, Arial Black, sans-serif" font-size="25" fill="#3A2603">RONDA</text>`;
})();
function show(id){
  ['gate','who','app','groups'].forEach(s => { $('#'+s).hidden = s !== id; });
  $('#tabs').hidden = id !== 'app';
  applyTheme(id === 'app' ? view : null); if (id === 'app') paintNav();
  casinoForce = true;
  window.scrollTo(0,0);
}
function pourTo(next){ const p = $('#pour'); p.classList.remove('go'); void p.offsetWidth; p.classList.add('go'); setTimeout(next, 560); }
$('#gateForm').addEventListener('submit', e => {
  e.preventDefault();
  const cap = $('#cap');
  if ($('#pass').value.trim().toLowerCase() !== PASS){
    $('#gateErr').textContent = rand(['Esa no es. ¿Ya vas pedo?','Contraseña incorrecta. Prueba otra vez.','Nanai. Pregunta a la cuadrilla.']);
    cap.classList.remove('shake'); void cap.offsetWidth; cap.classList.add('shake'); return;
  }
  $('#gateErr').textContent = ''; store.set('ronda_ok','1'); cap.classList.add('pop');
  setTimeout(() => pourTo(() => { if (me && (dbState !== 'ok' || person(me))) { show('app'); render(); } else entra(); }), 350);
});

/* ================= LA PUERTA =================
   La primera vez es una escena seguida: la puerta de un bar de noche, un portero que pregunta y un neón que se enciende con tu nombre.
   Una pregunta por pantalla. La cámara viaja de una a otra sin cortes y al final la puerta se abre y entras. */
let newEmoji = null, newStatus = null, newName = '';
const pu = {p:null, n:0, gname:'', gemo:'🍻', gsel:null, pos:0, fijo:0};
const PU_PASOS = ['nombre', 'careto', 'amor'];
const PU_ATRAS = {busca:'calle', clave:'busca', local:'calle', llave:'local', nombre:'puerta', quien:'puerta', careto:'nombre', amor:'careto'};
const PU_VASO = '<svg viewBox="0 0 22 24" aria-hidden="true"><path class="l" d="M4 6h14l-1.6 14a2 2 0 0 1-2 1.8H7.6a2 2 0 0 1-2-1.8z"/><path class="v" d="M2.4 2h17.2l-2.2 18.4A2.4 2.4 0 0 1 15 22.6H7a2.4 2.4 0 0 1-2.400-2.200z"/></svg>';
const PU_GAFAS = '<svg class="pu-ga" viewBox="0 0 100 40" aria-hidden="true"><path d="M4 9c14-6 30-6 42 0q4-2 8 0c12-6 28-6 42 0l-2 7c-1 16-9 20-19 20-12 0-19-7-21-18q-4-3-8 0C44 29 37 36 25 36 15 36 7 32 6 16z" fill="#0B0613"/><path d="M12 13c8-3 16-3 22-1L20 30c-6-3-8-9-8-17zM60 14c5-3 12-4 18-3L66 29c-4-4-6-9-6-15z" fill="#fff" opacity=".24"/></svg>';
const PU_COR = 'M50 88C20 64 9 47 9 31a21 21 0 0 1 41-7 21 21 0 0 1 41 7c0 16-11 33-41 57z';
const PU_AMOR = {
  soltero:{n:'Soltero/a', s:'Puntúas ligando', c:'#FF4F8B', svg:`<path d="${PU_COR}"/><path d="M20 14C12 9 11 2 14-5c4 7 10 8 15 12M80 14C88 9 89 2 86-5c-4 7-10 8-15 12"/><path d="M80 62c14 6 20 16 12 26-4 5-2 8 4 8m-6-5 7 5-5 7"/>`},
  pareja:{n:'En pareja', s:'Puntúas ayudando', c:'#4FD8FF', svg:'<g transform="translate(-3 14) scale(.68)"><path d="M50 88C20 64 9 47 9 31a21 21 0 0 1 41-7 21 21 0 0 1 41 7c0 16-11 33-41 57z"/></g><g transform="translate(36 32) scale(.68)"><path d="M50 88C20 64 9 47 9 31a21 21 0 0 1 41-7 21 21 0 0 1 41 7c0 16-11 33-41 57z"/></g><ellipse cx="50" cy="4" rx="21" ry="6.500"/>'}};
const PU_PUERTA = (() => { let r = '', b = ''; for (let i = -1; i < 7; i++) for (let j = 0; j < 9; j++){ const x = i * 36 + (j % 2) * 18 + 10, y = j * 30 + 8; r += `M${x} ${y}l18 30M${x + 36} ${y}l-18 30`; b += `<circle cx="${x + 18}" cy="${y + 30}" r="2.600"/>`; }
  return `<svg viewBox="0 0 200 320" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="puL" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#A3205C"/><stop offset=".5" stop-color="#6D1246"/><stop offset="1" stop-color="#3A0A33"/></linearGradient><linearGradient id="puB" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFE9A8"/><stop offset=".45" stop-color="#D79A35"/><stop offset="1" stop-color="#7A4A12"/></linearGradient><clipPath id="puC1"><rect width="200" height="276"/></clipPath></defs><rect width="200" height="320" fill="url(#puL)"/><g clip-path="url(#puC1)"><path d="${r}" fill="none" stroke="#2C0626" stroke-width="2.200" opacity=".6"/><g fill="url(#puB)">${b}</g></g><rect y="276" width="200" height="44" fill="url(#puB)"/><path d="M0 282h200M0 314h200" stroke="#7A4A12" stroke-width="1.500" opacity=".6"/><rect x="172" y="166" width="11" height="78" rx="5.500" fill="url(#puB)" stroke="#5A340B"/><circle cx="100" cy="96" r="52" fill="url(#puB)"/><circle cx="100" cy="96" r="42" fill="#12061F"/>${[...Array(8)].map((_, i) => `<circle cx="${(100 + 47 * Math.cos(i * .785 + .39)).toFixed(1)}" cy="${(96 + 47 * Math.sin(i * .785 + .39)).toFixed(1)}" r="2.200" fill="#6A3F0D"/>`).join('')}</svg>`; })();
const puE = s => document.querySelector('#who ' + s);
const puNuevo = () => !me || !allPeople.some(p => p.id === me);
// el texto del neón ocupa siempre el ancho del cartel: se mide con la propia letra
const puMide = (() => { let x = null; return t => { x = x || document.createElement('canvas').getContext('2d'); x.font = '100px "Tilt Neon"'; return x.measureText(t).width || 1; }; })();
function puNeon(txt, o = {}){
  const box = puE('.pu-tx'), sp = puE('.pu-le'), inp = puE('#newName'), ph = !txt && o.ph ? o.ph : '', t = txt || ph;
  if ('small' in o) puE('.pu-ne small').textContent = o.small;
  const fs = Math.max(20, Math.min(o.max || 74, puE('.pu-ne').clientHeight * .56, (puE('.pu-ne').clientWidth - 44) * 94 / puMide(t || 'La Ronda')));
  box.style.fontSize = fs.toFixed(1) + 'px'; puE('.pu-ne').classList.toggle('off', !!ph);
  const old = o.todo || sp.dataset.ph ? [] : [...sp.children]; let k = 0;
  if (!old.length) sp.textContent = ''; sp.dataset.ph = ph;
  [...t].forEach((c, i) => { const e = old[i]; if (e && e.dataset.c === c) return; const s = e || sp.appendChild(document.createElement('span')); s.dataset.c = c; s.textContent = c === ' ' ? '\u00a0' : c; if (!ph){ s.className = ''; void s.offsetWidth; s.className = 'on'; s.style.animationDelay = (o.todo ? k++ * 55 : 0) + 'ms'; } });
  while (sp.children.length > [...t].length) sp.lastChild.remove();
  if (inp.value !== txt) inp.value = txt;
}
const puColor = (c, g) => { const s = $('#who').style; s.setProperty('--pn', c || '#FFB3DC'); s.setProperty('--pg', g || c || '#FF2E93'); };
function puDice(t, no){
  const b = puE('.pu-bo'); if (b.dataset.t === t && !no) return; b.dataset.t = t;
  b.innerHTML = t.split(' ').map((w, i) => `<span style="--i:${i}">${esc(w)}</span>`).join(' '); b.classList.remove('va'); void b.offsetWidth; b.classList.add('va');
  if (no) puGesto('no');
}
function puGesto(g){
  if (RM) return; const el = puE(pu.p === 'clave' ? '.pu-ojo' : '.pu-po i'); if (!el || !el.animate) return;
  if (g === 'no'){ vib([30, 40, 30]); el.animate([0, -9, 8, -6, 5, 0].map(x => ({transform:`translateX(${x}px) rotate(${x * .5}deg)`})), {duration:420}); }
  else el.animate([{transform:'none'}, {transform:'translateY(3px) scale(1.07,.9)', offset:.2}, {transform:'translateY(-20px) scale(.95,1.06)', offset:.5}, {transform:'scale(1.05,.94)', offset:.82}, {transform:'none'}], {duration:560, easing:'ease-out'});
}
// la cámara: lleva el ojo de buey de la puerta al punto (x, y) de la pantalla con zoom z
function puCam(x, y, z){
  const w = puE('.pu-w'), d = puE('.pu-d'); if (x == null){ w.style.transform = ''; return; }
  w.style.transform = `translate(${(x - z * d.offsetLeft).toFixed(1)}px,${(y - z * (d.offsetTop + d.offsetHeight * .3)).toFixed(1)}px) scale(${z.toFixed(3)})`;
}
function puEncuadra(){
  const R = $('#who').getBoundingClientRect(), W = R.width, H = R.height, p = pu.p, d = puE('.pu-d'); if (!W) return;
  if (['calle', 'puerta', 'carga'].includes(p)) return puCam();
  if (p === 'dentro') return puCam(W / 2, d.offsetTop + d.offsetHeight * .3 + 6, 1.06);
  if (p === 'amor') return puCam(-W * .62, H * .5, 1.16);
  if (p === 'busca' || p === 'quien') return puCam(W * 1.5, H * .52, 1.16);
  if (p === 'clave' || p === 'careto'){ const c = puE('.pu-aro'); if (!c) return; let x = c.offsetWidth / 2, y = c.offsetHeight / 2; for (let e = c; e && e !== $('#who'); e = e.offsetParent){ x += e.offsetLeft; y += e.offsetTop; } puCam(x, y, c.offsetWidth / (d.offsetWidth * .52)); return; } // medido sin contar lo que se esté moviendo
  puCam(W / 2, H * 1.02, 1.3);
}
function puCaras(){
  clearInterval(pu.car); const o = puE('.pu-ojo'); if (!o) return;
  if (pu.p === 'clave'){ o.innerHTML = '<b class="pu-mira"></b>'; return; }
  const L = pu.p === 'puerta' || pu.p === 'quien' ? [...people].sort(() => Math.random() - .5).slice(0, 12).map(av) : []; if (!L.length) L.push(`<img src="niveles/3.webp" alt="">`);
  let i = 0; const pon = () => { const s = document.createElement('span'); s.innerHTML = L[i++ % L.length]; o.appendChild(s); [...o.children].slice(0, -1).forEach(x => { x.className = 'fu'; setTimeout(() => x.remove(), 420); }); };
  o.textContent = ''; pon(); if (L.length > 1 && !RM) pu.car = setInterval(() => document.hidden || pon(), 1500);
}
const puBtn = (id, t, c = '') => `<button type="button" class="pu-b ${c}" id="${id}">${t}</button>`;
function puMonta(){
  const w = $('#who'); if (puE('.pu-w')) return;
  w.innerHTML = `<div class="pu-w" aria-hidden="true"><i class="pu-pa"></i><i class="pu-su"></i><div class="pu-d"><div class="pu-in"><i></i><div class="pu-ge"></div></div><div class="pu-ho">${PU_PUERTA}<div class="pu-ojo"></div></div><i class="pu-ma"></i></div></div><i class="pu-lz" aria-hidden="true"></i><i class="pu-ve" aria-hidden="true"></i>
  <form class="pu-ui" autocomplete="off" novalidate><header class="pu-h"><button type="button" id="whoBack" aria-label="Volver"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button><div class="pu-ch" role="img">${PU_PASOS.map(() => PU_VASO).join('')}</div></header>
    <div id="dbBannerWho"></div>
    <div class="pu-ne"><small></small><div class="pu-tx"><span class="pu-le" aria-hidden="true"></span><input id="newName" autocapitalize="words" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="next" tabindex="-1"></div></div>
    <div class="pu-ha"><div class="pu-po" aria-hidden="true"><i><img src="niveles/2.webp" alt="">${PU_GAFAS}</i></div><p class="pu-bo" role="status"></p></div>
    <div class="pu-c"></div><div class="pu-ft"></div><button type="submit" hidden></button></form>`;
  puE('#whoBack').onclick = puAtras;
  puE('.pu-ui').onsubmit = e => { e.preventDefault(); (pu.p === 'nombre' ? puE('#puOk') : pu.p === 'busca' ? puE('.pu-li button') : puE('.pu-ft .pu-b'))?.click(); };
  if (window.ResizeObserver) new ResizeObserver(() => { cancelAnimationFrame(pu.ro); pu.ro = requestAnimationFrame(() => { if (!$('#who').hidden && ['clave', 'careto'].includes(pu.p)) puEncuadra(); }); }).observe(puE('.pu-c'));
  if (pu.oye) return; pu.oye = 1;
  addEventListener('resize', () => { if ($('#who').hidden || !puE('.pu-w')) return; clearTimeout(pu.rs); pu.rs = setTimeout(() => { const i = puE('#newName'); if (pu.p !== 'dentro') puRotulo(); if (i && pu.p === 'careto') puRueda(); puEncuadra(); }, 120); });
  document.fonts?.load?.('40px "Tilt Neon"').then(() => { if (!$('#who').hidden) puRotulo(); }).catch(() => {});
}
// qué pone el cartel en cada momento
function puRotulo(todo){
  const p = pu.p, G = curG ? grpName(curG) : 'La Ronda', max = {nombre:78, local:70, careto:46, amor:46, busca:46, quien:46, clave:52, llave:56}[p] || 74;
  if (p === 'nombre') return puNeon(newName, {small:'Esta noche entra', ph:'Tu nombre', max, todo});
  if (p === 'careto' || p === 'amor' || p === 'dentro') return puNeon(newName || person(me)?.name || '', {small:'Esta noche entra', max, todo});
  if (p === 'local') return puNeon(pu.gname, {small:'Nuevo local', ph:'Los Chavales', max, todo});
  if (p === 'llave') return puNeon(pu.gname, {small:'Nuevo local', max, todo});
  if (p === 'clave') return puNeon(grpName(pu.gsel), {small:'Solo con contraseña', max, todo});
  puNeon(curG && p !== 'busca' && p !== 'calle' ? G : 'La Ronda', {small:p === 'puerta' ? (grState.link === curG ? 'Te esperan en' : 'Esta noche en') : p === 'quien' ? 'Grupo' : 'Abierto hasta el amanecer', max, todo});
}
// de una pantalla a otra: el portero y el cartel viajan, lo demás sale y entra en orden
function puPaso(p, o = {}){
  puMonta(); const ui = puE('.pu-ui'), mue = [puE('.pu-po'), puE('.pu-ne')], a = mue.map(e => e.getBoundingClientRect()), ojo = puE('.pu-ojo').getBoundingClientRect(), antes = pu.p, n = ++pu.n, lejos = x => ['calle', 'puerta', 'carga', 'dentro', 'clave'].includes(x);
  clearTimeout(pu.t); clearTimeout(pu.q); clearTimeout(pu.gt); cancelAnimationFrame(pu.raf); pu.fijo = 0;
  if (!['calle', 'local', 'nombre'].includes(p) || antes !== p) document.activeElement?.blur?.();
  pu.p = p; puE('.pu-bo').style.setProperty('--bd', antes && antes !== p && (lejos(p) || lejos(antes)) ? '.4s' : '.06s'); $('#who').dataset.p = p; ui.classList.toggle('vuelve', !!o.atras);
  const inp = puE('#newName'), esc_ = p === 'nombre' || p === 'local'; inp.tabIndex = esc_ ? 0 : -1; inp.readOnly = !esc_; inp.maxLength = p === 'local' ? 24 : 20; inp.setAttribute('aria-label', p === 'local' ? 'Nombre del grupo' : 'Tu nombre o mote'); inp.setAttribute('aria-hidden', String(!esc_));
  const k = PU_PASOS.indexOf(p), ch = puE('.pu-ch'), nk = p === 'dentro' ? 3 : k; ch.hidden = nk < 0; ch.setAttribute('aria-label', k < 0 ? '' : `Paso ${k + 1} de 3`); [...ch.children].forEach((x, i) => x.setAttribute('class', i < nk ? 'ok' : i === nk ? 'ya' : ''));
  puE('#whoBack').hidden = p === 'calle' || p === 'carga' || p === 'dentro';
  $('#dbBannerWho').innerHTML = ['calle', 'puerta', 'carga'].includes(p) ? dbBannerHtml() : '';
  puE('.pu-c').innerHTML = ''; puE('.pu-ft').innerHTML = ''; if (!['careto', 'amor', 'dentro'].includes(p)) puColor();
  PU[p](o); puRotulo(antes !== p && !(['nombre', 'careto', 'amor', 'dentro'].includes(p) && ['nombre', 'careto', 'amor'].includes(antes)) && !(p === 'llave' && antes === 'local') && !(p === 'local' && antes === 'llave'));
  if (antes && antes !== p && !RM) mue.forEach((e, i) => { const b = e.getBoundingClientRect(), v = a[i]; if (!b.width || !v.width) return; const s = i ? 1 : v.width / b.width; e.animate([{transform:`translate(${v.left - b.left}px,${v.top - b.top}px) scale(${s})`}, {transform:'none'}], {duration:720, easing:'cubic-bezier(.5,.02,.12,1)'}); });
  // la rueda de caretos sale del propio ojo de buey y viaja pegada a la cámara
  const ru = p === 'careto' && antes && antes !== p && !RM && puE('.pu-ru');
  if (ru && ojo.width){ const q = ru.querySelector('.pu-aro').getBoundingClientRect(), R = ru.getBoundingClientRect(), d = ojo.width * 52 / 38; ru.style.transformOrigin = `50% ${q.top - R.top + q.height / 2}px`;
    ru.animate([{transform:`translate(${ojo.left + ojo.width / 2 - q.left - q.width / 2}px,${ojo.top + ojo.height / 2 - q.top - q.height / 2}px) scale(${d / q.width})`}, {transform:'none'}], {duration:1000, easing:'cubic-bezier(.5,.02,.12,1)', fill:'backwards'}); ru.classList.add('sale'); }
  puCaras(); puEncuadra();
}
function puAtras(){
  if (pu.fijo) return; const p = pu.p;
  if (p === 'quien' && !puNuevo()) return isMember(allPeople.find(x => x.id === me), curG) && store.get('ronda_grp') === curG ? (show('app'), render()) : goGroups();
  if (p === 'puerta'){ curG = null; grState.link = null; applyGroup(); if (!puNuevo()) return goGroups(); return puPaso('calle', {atras:1}); }
  puPaso(PU_ATRAS[p] || 'calle', {atras:1});
}
const puListo = () => dbState === 'ok' && groupsLoaded && genteOk;
function entra(p){ puMonta(); show('who'); puPaso(!puListo() ? 'carga' : p || (curG ? 'puerta' : 'calle')); }
// llegan datos nuevos mientras estás en la puerta
function renderWho(){
  const p = pu.p; if (!p || !puE('.pu-w')) return entra();
  if (p === 'carga'){ if (dbState === 'off') return PU.carga(); if (!puListo() || inviteBusy || store.get('ronda_inv')) return; if (puNuevo()) puPaso(curG ? 'puerta' : 'calle'); else if (curG && isMember(allPeople.find(x => x.id === me), curG)) enterGroup(curG, {toast:false}); else goGroups(); return; }
  const l = p === 'puerta' ? people.map(x => x.id).join() : p === 'quien' ? allPeople.map(x => x.id + x.name).join() : ''; if (l === pu.gente) return; pu.gente = l;
  if (p === 'puerta'){ PU.puerta(); puCaras(); } else if (p === 'quien') puQuien(true);
}
const puFalta = m => puDice(m, true);
const puRed = () => { if (readOnly){ puFalta(RO_MSG); return false; } if (!db || navigator.onLine === false){ puFalta('Sin cobertura no puedo apuntarte. Prueba en cuanto vuelva.'); return false; } return true; };
const PU = {
  carga(){ const off = dbState === 'off'; puDice(off ? 'Sin conexión no puedo mirar la lista.' : 'Un segundo, que miro la lista…'); puE('.pu-ft').innerHTML = off ? puBtn('puRe', 'Probar otra vez') : ''; if (off) puE('#puRe').onclick = () => location.reload(); },
  calle(){
    puDice(rand(['¿Con quién vienes?', 'Buenas noches. ¿Con quién vienes?']));
    puE('.pu-ft').innerHTML = puBtn('puBusca', 'Mi grupo ya está dentro') + puBtn('puMonta', 'Montar un grupo nuevo', 'b2');
    puE('#puBusca').onclick = () => { puPaso('busca'); puE('#puQ').focus({preventScroll:true}); };
    puE('#puMonta').onclick = () => { puPaso('local'); puE('#newName').focus({preventScroll:true}); };
  },
  busca(){
    puDice('¿Cómo se llama el grupo?');
    puE('.pu-c').innerHTML = `<label class="pu-in1">${svgI('search')}<input id="puQ" type="search" placeholder="Nombre del grupo" aria-label="Nombre del grupo" autocomplete="off" enterkeyhint="search"></label><div class="pu-li"></div>`;
    const q = puE('#puQ'), li = puE('.pu-li'); q.value = pu.q || '';
    const pinta = () => { const t = normTxt(q.value.trim()); pu.q = q.value; if (!t){ li.innerHTML = ''; return; }
      const L = [...new Set([MIB, ...Object.keys(groups)])].filter(g => grp(g) && normTxt(grp(g).name).includes(t)).slice(0, 20);
      li.innerHTML = L.length ? L.map((g, i) => { const m = allPeople.filter(p => isMember(p, g)); return `<button type="button" class="pu-gr" data-g="${esc(g)}" style="--i:${i};--gc:${grColor(g)}"><span class="e">${esc(grp(g).emoji || '🍻')}</span><span class="t"><b>${esc(grp(g).name)}</b><small>${plural(m.length, 'persona', 'personas')} dentro</small></span><span class="f">${m.slice(0, 3).map(p => `<i>${av(p)}</i>`).join('')}</span></button>`; }).join('') : `<p class="pu-na">No me suena ningún «${esc(q.value.trim())}».</p>${puBtn('puCrea', 'Montarlo yo', 'b2')}`;
      li.querySelectorAll('[data-g]').forEach(b => b.onclick = () => { pu.gsel = b.dataset.g; puPaso('clave'); puE('#puPw').focus({preventScroll:true}); });
      const c = puE('#puCrea'); if (c) c.onclick = () => { pu.gname = q.value.trim().slice(0, 24); puPaso('local'); puE('#newName').focus({preventScroll:true}); }; };
    q.oninput = pinta; pinta();
  },
  clave(){
    const g = pu.gsel; puDice('¿Contraseña?');
    puE('.pu-c').innerHTML = '<i class="pu-aro"></i>';
    puE('.pu-ft').innerHTML = `<label class="pu-in1"><input id="puPw" type="password" placeholder="Dila bajito" aria-label="Contraseña de ${esc(grpName(g))}" autocomplete="off" enterkeyhint="go"></label>${puBtn('puOk', 'Decirla')}`;
    puE('#puOk').onclick = async () => {
      const i = puE('#puPw'), v = i.value; if (!v.trim()){ puFalta('No te he oído. ¿Contraseña?'); return; }
      const ok = await passHash(g, v) === await groupHash(g); if (pu.p !== 'clave') return;
      if (!ok){ puFalta(rand(['Esa no es. Pregunta a los tuyos.', 'Nanai. Prueba otra.', 'Con esa no entra ni el dueño.'])); i.select(); return; }
      puE('.pu-mira').classList.add('si'); puDice('Eso es. Adelante.'); vib(20); i.blur(); pu.fijo = 1;
      if (!puNuevo()){ if (!canWrite(true)){ pu.fijo = 0; return; } try { await joinGroup(g); enterGroup(g, {toast:false}); } catch(x){ pu.fijo = 0; puFalta(writeErrMsg(x)); } return; }
      pu.t = setTimeout(() => { curG = g; applyGroup(); grState.invited = g; puPaso('puerta'); }, RM ? 300 : 950);
    };
  },
  local(){
    puDice('¿Cómo se llama tu grupo?'); const i = puE('#newName');
    puE('.pu-c').innerHTML = `<div class="pu-em" role="group" aria-label="Icono del grupo">${GR_EMOJIS.map((e, k) => `<button type="button" data-ge="${e}" style="--i:${k}" aria-pressed="${pu.gemo === e}">${e}</button>`).join('')}</div>`;
    puE('.pu-ft').innerHTML = puBtn('puOk', 'Siguiente');
    puE('.pu-c').querySelectorAll('[data-ge]').forEach(b => b.onclick = () => { pu.gemo = b.dataset.ge; puE('.pu-c').querySelectorAll('[data-ge]').forEach(x => x.setAttribute('aria-pressed', String(x === b))); });
    i.value = pu.gname; i.oninput = () => { pu.gname = i.value; puRotulo(); };
    puE('#puOk').onclick = () => { const n = i.value.trim().replace(/\s+/g, ' ');
      if (n.length < 2){ puFalta('Ponle un nombre al grupo.'); i.focus({preventScroll:true}); return; }
      if ([MIB, ...Object.keys(groups)].some(g => grp(g) && normTxt(grp(g).name) === normTxt(n))){ puFalta('Ese ya existe. Búscalo o ponle otro nombre.'); return; }
      pu.gname = n; puPaso('llave'); puE('#puPw').focus({preventScroll:true}); };
  },
  llave(){
    puDice('Elige una contraseña. Es la que diréis en la puerta.');
    puE('.pu-ft').innerHTML = `<label class="pu-in1"><input id="puPw" type="text" maxlength="30" placeholder="Contraseña" aria-label="Contraseña del grupo" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" enterkeyhint="done"></label>${puBtn('puOk', 'Abrir el local')}`;
    puE('#puOk').onclick = async e => { const b = e.currentTarget, v = puE('#puPw').value.trim(); if (b.disabled) return;
      if (v.length < 3){ puFalta('Más larga: tres letras como poco.'); return; } if (!puRed()) return;
      b.disabled = true; b.textContent = 'Levantando la persiana…'; pu.fijo = 1;
      try { const g = await createGroup(pu.gname, v, pu.gemo); pu.fijo = 0; pu.gname = ''; if (!puNuevo()){ await joinGroup(g); enterGroup(g, {toast:false}); return; } curG = g; applyGroup(); grState.invited = g; pu.estreno = 1; puPaso('puerta'); party(1); }
      catch(x){ pu.fijo = 0; puFalta(writeErrMsg(x)); b.disabled = false; b.textContent = 'Abrir el local'; } };
  },
  puerta(){
    const n = people.length, hay = allPeople.length > 0; pu.gente = people.map(x => x.id).join();
    puDice(pu.estreno ? 'Local abierto. ¿Entras?' : !n ? 'Aún no hay nadie. ¿Entras?' : `Ya hay ${n} dentro. ¿Es tu primera vez?`); pu.estreno = 0;
    puE('.pu-ft').innerHTML = puBtn('newBtn', 'Es mi primera vez') + (hay ? puBtn('puYa', 'Ya tengo posavasos', 'b2') : '');
    puE('#newBtn').onclick = puAlta; const y = puE('#puYa'); if (y) y.onclick = () => puPaso('quien');
  },
  quien(){ puDice('¿Cuál es el tuyo?'); puE('.pu-c').innerHTML = '<div class="pu-lc"></div>'; puE('.pu-ft').innerHTML = puBtn('newBtn', 'No tengo, soy nuevo', 'b2'); puE('#newBtn').onclick = puAlta; puQuien(); },
  nombre(){
    puDice('¿Cómo te llaman?'); const i = puE('#newName'), ft = puE('.pu-ft');
    const soyYo = () => allPeople.find(p => p.name.toLowerCase() === i.value.trim().toLowerCase());
    const pie = () => { const y = soyYo(); if (ft.dataset.y === String(!!y) && ft.children.length) return; ft.dataset.y = String(!!y); ft.innerHTML = y ? puBtn('puSoy', 'Sí, soy yo') + puBtn('puOk', 'No, pongo otro', 'b2') : puBtn('puOk', 'Siguiente'); puE('#puOk').onclick = sig; const s = puE('#puSoy'); if (s) s.onclick = () => { const p = soyYo(); if (p) puElige(p.id); }; };
    const sig = () => { const n = i.value.trim().replace(/\s+/g, ' ');
      if (!n){ puFalta('Dime algo, aunque sea un mote.'); i.focus({preventScroll:true}); return; }
      if (soyYo()){ puFalta('Ese ya está pillado. Ponte otro.'); i.focus({preventScroll:true}); i.select(); return; }
      newName = n; vib(15); puPaso('careto'); };
    i.value = newName; ft.dataset.y = ''; pie();
    i.oninput = () => { newName = i.value; puRotulo(); pie(); clearTimeout(pu.q); pu.q = setTimeout(() => { if (pu.p !== 'nombre') return; puDice(soyYo() ? 'Ese ya tiene posavasos. ¿Eres tú?' : !newName.trim() ? '¿Cómo te llaman?' : rand(['Suena a peligro.', 'Con ese nombre invitas tú.', 'Ese nombre me lo apunto.', 'Ya te veo cerrando el bar.'])); }, 650); };
  },
  careto(){
    pu.L = [...(newEmoji && newEmoji.startsWith('img:') ? [newEmoji] : pu.foto ? [pu.foto] : []), ...Object.keys(ART).map(k => 'art:' + k)];
    puDice(`¿Y esa cara? Foto: ${RETOS[retoI].replace(/^./, c => c.toLowerCase())}.`);
    puE('.pu-c').innerHTML = `<div class="pu-ru" role="group" aria-label="Tu careto"><i class="pu-aro"></i>${pu.L.map((e, i) => `<button type="button" class="pu-it" data-i="${i}" aria-label="${e.startsWith('img:') ? 'Tu foto' : esc(ART[e.slice(4)].n)}">${av({emoji:e})}</button>`).join('')}</div><b class="pu-nm"></b>
      <div class="pu-fo"><label class="pu-b b3"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h3.500l1.500-2.500h6L16.500 8H20v11H4z"/><circle cx="12" cy="13" r="3.500"/></svg>Hacer foto<input type="file" accept="image/*" capture="user" data-photo></label><label class="pu-b b3">Galería<input type="file" accept="image/*" data-photo></label><button type="button" class="pu-b b3" id="puDado" aria-label="Al azar"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.500" y="3.500" width="17" height="17" rx="4.500"/><g fill="currentColor" stroke="none"><circle cx="8.500" cy="8.500" r="1.600"/><circle cx="15.500" cy="8.500" r="1.600"/><circle cx="12" cy="12" r="1.600"/><circle cx="8.500" cy="15.500" r="1.600"/><circle cx="15.500" cy="15.500" r="1.600"/></g></svg></button></div>`;
    puE('.pu-ft').innerHTML = puBtn('puOk', 'Con esta cara entro');
    const ru = puE('.pu-ru'), N = pu.L.length, ve = (i, ms = 420) => puGira(Math.round(i), ms), im = pu.L.indexOf(newEmoji);
    puE('.pu-bo').onclick = () => { if (pu.p !== 'careto') return; retoI = (retoI + 1) % RETOS.length; puDice(`Otra: ${RETOS[retoI].replace(/^./, c => c.toLowerCase())}.`); };
    if (im >= 0){ pu.pos = im; puRueda(); puFijaCara(); } else { pu.pos = Math.floor(Math.random() * N); puRueda(); pu.t = setTimeout(() => puGira(Math.round(pu.pos) + N + Math.floor(Math.random() * 5), 1500), RM ? 0 : 820); newEmoji = pu.L[Math.round(pu.pos) % N]; }
    let x0 = null, p0 = 0, mv = 0, v = 0, lx = 0, lt = 0;
    ru.onpointerdown = e => { cancelAnimationFrame(pu.raf); clearTimeout(pu.t); x0 = lx = e.clientX; lt = e.timeStamp; p0 = pu.pos; mv = v = 0; };
    ru.onpointermove = e => { if (x0 == null) return; const dx = e.clientX - x0; if (Math.abs(dx) > 6 && !mv){ mv = 1; try { ru.setPointerCapture(e.pointerId); } catch(x){} } if (e.timeStamp > lt) v = (e.clientX - lx) / (e.timeStamp - lt); lx = e.clientX; lt = e.timeStamp; if (mv){ pu.pos = p0 - dx / (pu.D * .74); puRueda(); } };
    ru.onpointerup = ru.onpointercancel = e => { if (x0 == null) return; x0 = null; if (mv){ ve(pu.pos - Math.max(-2, Math.min(2, v * 1.3)), 520); return; } const b = e.type === 'pointerup' && e.target.closest('[data-i]'); if (b){ let d = (+b.dataset.i - pu.pos) % N; if (d > N / 2) d -= N; if (d < -N / 2) d += N; ve(pu.pos + d); } else ve(pu.pos); };
    ru.onkeydown = e => { const d = {ArrowRight:1, ArrowLeft:-1}[e.key]; if (d){ e.preventDefault(); ve(Math.round(pu.pos) + d); } };
    puE('#puDado').onclick = () => { vib(12); puGira(Math.round(pu.pos) + N + 2 + Math.floor(Math.random() * (N - 3)), 1700); };
    puE('.pu-c').querySelectorAll('[data-photo]').forEach(inp => inp.onchange = async () => { const f = inp.files && inp.files[0]; inp.value = ''; if (!f) return;
      try { const url = await openCropper(await loadImage(f)); if (!url || pu.p !== 'careto') return; pu.foto = newEmoji = 'img:' + url; PU.careto(); const fl = document.createElement('i'); fl.className = 'pu-fl'; $('#who').appendChild(fl); setTimeout(() => fl.remove(), 700); vib([20, 40, 60]); puGesto('si'); puDice(rand(['Material de chantaje. Me la quedo.', 'Con esa cara te dejo pasar siempre.', 'Esa va a la pared.'])); }
      catch(x){ puFalta(x.message); } });
    puE('#puOk').onclick = () => { cancelAnimationFrame(pu.raf); clearTimeout(pu.t); newEmoji = pu.L[puIdx()]; vib(15); puPaso('amor'); };
  },
  amor(){
    puDice('Última: ¿cómo estás de amores?'); puTono();
    puE('.pu-c').innerHTML = `<div class="pu-am" id="newStatus" role="group" aria-label="¿Cómo estás de amores?">${Object.entries(PU_AMOR).map(([k, a], i) => `<button type="button" data-s="${k}" aria-pressed="${newStatus === k}" style="--ac:${a.c};--i:${i}"><svg viewBox="-8 -12 116 122" aria-hidden="true">${a.svg}</svg><b>${a.n}</b><small>${a.s}</small></button>`).join('')}</div>`;
    puE('.pu-c').querySelectorAll('[data-s]').forEach(b => b.onclick = () => { if (pu.fijo) return; newStatus = b.dataset.s; vib(20); puE('.pu-c').querySelectorAll('[data-s]').forEach(x => x.setAttribute('aria-pressed', String(x === b))); puGesto('si');
      puDice(newStatus === 'soltero' ? rand(['Suerte ahí dentro.', 'Uy, que se prepare el bar.']) : rand(['Pues hoy haces de celestino.', 'Entonces ayudas a los demás.'])); puE('.pu-ft').innerHTML = ''; clearTimeout(pu.t); pu.t = setTimeout(puCrea, RM ? 200 : 1150); });
  },
  dentro(){ puDice(pu.nuevo ? 'Estás en la lista.' : rand(['¡Hombre, tú otra vez!', 'Pasa, que hay sitio.'])); }
};
function puAlta(){ puPaso('nombre'); puE('#newName').focus({preventScroll:true}); }
function puQuien(q){
  const box = puE('.pu-lc'); if (!box) return; const ab = !!box.querySelector('details[open]'), y = box.scrollTop, az = (a, b) => a.name.localeCompare(b.name, 'es');
  const ca = (p, i) => `<button type="button" class="pu-co" data-id="${esc(p.id)}" style="--i:${Math.min(i, 14)}"><span>${av(p)}</span><b>${esc(p.name)}</b></button>`, L = [...people].sort(az), O = allPeople.filter(p => !isMember(p, curG)).sort(az);
  pu.gente = allPeople.map(x => x.id + x.name).join(); box.classList.toggle('quieto', !!q);
  box.innerHTML = `${L.length ? `<div class="pu-gd">${L.map(ca).join('')}</div>` : '<p class="pu-na">Aquí todavía no hay nadie.</p>'}${O.length ? `<details ${ab || !L.length ? 'open' : ''}><summary>Tengo perfil en otro grupo</summary><div class="pu-gd">${O.map(ca).join('')}</div></details>` : ''}`; box.scrollTop = y;
  box.querySelectorAll('[data-id]').forEach(b => b.onclick = () => puElige(b.dataset.id));
}
// alguien que ya tiene perfil: si es de otro grupo, se une a este
async function puElige(id){
  if (pu.fijo) return; const p = allPeople.find(x => x.id === id); if (!p) return;
  if (!isMember(p, curG)){ if (!canWrite()) return; const a = me; pu.fijo = 1; me = id; try { await joinGroup(curG); } catch(e){ me = a; pu.fijo = 0; puFalta(writeErrMsg(e)); return; } applyGroup(); }
  puDentro(id, false);
}
const puIdx = () => { const N = pu.L.length; return ((Math.round(pu.pos) % N) + N) % N; };
function puTono(){ if (newEmoji && newEmoji.startsWith('art:')){ const c = yoPal({emoji:newEmoji}); puColor(c.p); } else puColor('#FFE27A', '#FF8A1E'); }
function puFijaCara(){ newEmoji = pu.L[puIdx()]; const n = puE('.pu-nm'), t = newEmoji.startsWith('img:') ? 'Tú, en persona' : ART[newEmoji.slice(4)].n; if (n && n.textContent !== t){ n.textContent = t; n.classList.remove('va'); void n.offsetWidth; n.classList.add('va'); } puTono(); }
function puRueda(){
  const ru = puE('.pu-ru'); if (!ru) return; const aro = puE('.pu-ru .pu-aro'), D = pu.D = aro.offsetWidth, N = pu.L.length;
  ru.querySelectorAll('.pu-it').forEach((b, i) => { let d = (i - pu.pos) % N; if (d > N / 2) d -= N; if (d < -N / 2) d += N; const a = Math.abs(d), v = a < 2.6; b.style.visibility = v ? '' : 'hidden'; if (!v) return; const s = a < 1 ? .8 - a * .34 : .46 - (a - 1) * .1, x = Math.sign(d) * (a < 1 ? a * .82 : .82 + (a - 1) * .52) * D; b.style.transform = `translate(${x.toFixed(1)}px,${(a * a * D * .05).toFixed(1)}px) scale(${s.toFixed(3)}) rotate(${(d * 9).toFixed(1)}deg)`; b.style.zIndex = String(20 - Math.round(a * 5)); b.style.opacity = a > 1.9 ? Math.max(0, 1 - (a - 1.9) * 1.5).toFixed(2) : ''; b.tabIndex = a < .5 ? 0 : -1; });
  const k = puIdx(); if (k !== pu.ult){ pu.ult = k; vib(4); }
}
function puGira(a, ms){
  cancelAnimationFrame(pu.raf); const p0 = pu.pos, t0 = performance.now(), nm = puE('.pu-nm'); if (Math.abs(a - p0) > 2 && nm){ nm.textContent = ''; }
  const go = t => { const k = RM ? 1 : Math.max(0, Math.min(1, (t - t0) / ms)); pu.pos = p0 + (a - p0) * (1 - Math.pow(1 - k, 3.2)); if (k >= 1) pu.pos = ((a % pu.L.length) + pu.L.length) % pu.L.length; puRueda(); if (k < 1) pu.raf = requestAnimationFrame(go); else { puFijaCara(); puE('.pu-aro')?.animate?.([{scale:1}, {scale:1.07}, {scale:1}], {duration:300}); } };
  go(t0);
}
async function puCrea(){
  if (pu.p !== 'amor' || pu.fijo) return;
  const n = newName.trim(), otra = m => { puFalta(m); puE('.pu-ft').innerHTML = puBtn('puOk', 'Probar otra vez'); puE('#puOk').onclick = puCrea; };
  if (allPeople.some(p => p.name.toLowerCase() === n.toLowerCase())){ puPaso('nombre', {atras:1}); puFalta('Alguien acaba de pillar ese nombre. Ponte otro.'); return; }
  if (readOnly) return otra(RO_MSG); if (!db || navigator.onLine === false) return otra('Sin cobertura no puedo apuntarte. Prueba en cuanto vuelva.');
  pu.fijo = 1; puE('.pu-ft').innerHTML = ''; const p = {name:n, emoji:newEmoji, status:newStatus, groups:curG ? [curG] : [MIB], createdAt:Date.now()}; let id = null;
  try { const ref = db.collection('people').doc(); id = ref.id; if (!allPeople.some(x => x.id === id)) allPeople.push({id, ...p}); await conPrisa(ref.set(p)); applyGroup(); puDentro(id, true); }
  catch(x){ allPeople = allPeople.filter(q => q.id !== id); applyGroup(); pu.fijo = 0; otra(writeErrMsg(x)); }
}
// el final: posavasos sellado, gafas fuera, puerta abierta y para dentro
function puDentro(id, nuevo){
  const p = allPeople.find(x => x.id === id); newName = p.name; pu.nuevo = nuevo; newEmoji = p.emoji; puPaso('dentro'); pu.fijo = 1; puTono(); const w = $('#who'), n = pu.n, c = yoPal(p);
  const G = people.filter(x => x.id !== id).slice(0, 7).map(av); while (G.length < 3) G.push(`<img src="niveles/${[3, 4, 7][G.length]}.webp" alt="">`);
  puE('.pu-ge').innerHTML = G.map((h, i) => `<span style="--i:${i};--x:${G.length < 2 ? 50 : 19 + 62 * i / (G.length - 1)}%;--y:${i % 2 ? 42 : 20}%">${h}</span>`).join('');
  const ca = document.createElement('div'); ca.className = 'pu-se'; ca.style.setProperty('--sc', c.b); ca.innerHTML = `<span>${av(p)}</span>${nuevo ? '<b>Dentro</b>' : ''}`; w.appendChild(ca); const fx = RM ? null : sbFx(w), T = [], en = (ms, f) => T.push(setTimeout(() => n === pu.n && f(), ms)), h = nuevo ? 0 : 900;
  let ya = false; const fin = () => { if (ya) return; ya = true; T.forEach(clearTimeout); w.onclick = null; w.classList.add('cruza'); const d = puE('.pu-d'), W = w.clientWidth, H = w.clientHeight; w.classList.add('abre'); puCam(W / 2, H * .3, 3.6);
    setTimeout(() => { newName = ''; newStatus = null; newEmoji = null; pu.foto = null; pickMe(id, nuevo); setTimeout(() => { fx?.stop(); w.classList.remove('abre', 'cruza', 'sella'); pu.p = null; w.innerHTML = ''; pu.fijo = 0; }, 1300); }, RM ? 0 : 420); };
  if (RM){ w.classList.add('sella', 'abre'); setTimeout(fin, 1200); return; }
  if (nuevo) en(720, () => { w.classList.add('sella'); vib([40, 30, 90]); fx.burst(w.clientWidth / 2, w.clientHeight * .5, 46, [c.p, c.b, '#fff'], {kind:'s', speed:10, g:.12, life:36, size:3}); });
  en(1650 - h, () => { puGesto('si'); w.classList.add('abre'); if (nuevo) puDice(rand(['Pasa, pasa. Y pide algo.', '¡A la barra!', 'Toda la casa es tuya.'])); vib([20, 30, 20]); });
  en(2000 - h, () => { const C = [c.p, '#FF4FA3', '#3DF2F5', '#FFD25E', '#8CF5A8', '#fff'], H = w.clientHeight, W = w.clientWidth; fx.burst(W / 2, H * .5, nuevo ? 110 : 50, C, {speed:15, spread:2.6}); if (nuevo){ fx.burst(0, H * .7, 40, C, {dir:-1.05, spread:.9, speed:17}); fx.burst(W, H * .7, 40, C, {dir:-2.09, spread:.9, speed:17}); } });
  en((nuevo ? 3900 : 2900) - h, fin); setTimeout(() => { if (!ya) w.onclick = fin; }, 900);
}
function pickMe(id, isNew){
  me = id; store.set('ronda_me', id); statsPid = null; grState.link = null;
  if (curG){ store.set('ronda_grp', curG); applyGroup(); pkReset(); casMounted = false; }
  pourTo(() => {
    Object.keys(seenAt).forEach(k => delete seenAt[k]); show('app'); setView('mine', {arriba:true});
  });
}
$('#helpBtn').onclick = () => { const z = guZona(); if (GU_P[z] && !guVivo) guia(z); };
$('#meChip').onclick = () => openProfile();
$('#grpBtn').onclick = () => goGroups();

/* ================= DB ================= */
// Base de datos: Firebase en la web publicada (GitHub Pages); la de Claude dentro del artifact.
async function connectDb(){
  const cfg = window.RONDA_FIREBASE;
  if (cfg && window.firebase){
    try {
      if (!firebase.apps.length) firebase.initializeApp(cfg);
      const fs = firebase.firestore();
      fs.enablePersistence({synchronizeTabs:true}).catch(() => {}); // si el móvil no deja guardar, sigue como siempre
      return fs;
    } catch(e){ return null; }
  }
  try { return await window.claude?.use?.('db'); } catch(e){ return null; }
}
const isFB = () => !!(window.RONDA_FIREBASE && window.firebase);
// lo que llega de la memoria del móvil y está vacío no cuenta: aún no se ha hablado con el servidor
const emptyCache = snap => !!(snap.metadata && snap.metadata.fromCache && snap.empty);
// Firebase avisa también cuando el servidor confirma lo que había en el móvil; la base de datos de pruebas no lo necesita
const watch = (coll, ok, ko) => { const c = db.collection(coll); return isFB() ? c.onSnapshot({includeMetadataChanges:true}, ok, ko) : c.onSnapshot(ok, ko); };
let serverSeen = false; // ya ha contestado el servidor (no solo la memoria del móvil)
let readOnly = false;
const RO_MSG = 'Solo tienes permiso para ver La Ronda. Pide a quien te pasó el enlace que te dé permiso para participar.';
async function checkWrite(){
  try { const u = await window.claude?.use?.('user'); const w = u ? await u.can('data.write') : null; if (w === false){ readOnly = true; refresh(); } } catch(e){}
}
function writeErrMsg(err){
  const c = err && err.code;
  if (c === 'invalid_argument' && window.claude && !window.RONDA_FIREBASE){ readOnly = true; setTimeout(refresh, 0); return RO_MSG; }
  if (['permission_denied','permission-denied','not_granted','unauthenticated'].includes(c)) return 'La barra no deja apuntar ahora mismo. Avisa a quien montó La Ronda.';
  if (['quota_exceeded','resource-exhausted'].includes(c)) return 'La barra está llena: se ha alcanzado el límite de datos.';
  return 'No se ha podido guardar. Revisa la conexión y vuelve a intentarlo.';
}
const APP_URL = 'https://drak234.github.io/LaRonda/';
function dbBannerHtml(){
  if (!window.RONDA_FIREBASE) return `<div class="banner test-banner"><b>Versión de pruebas.</b> Aquí no ves a la cuadrilla. La app de verdad es <a href="${APP_URL}" target="_blank" rel="noopener">drak234.github.io/LaRonda</a></div>`;
  if (readOnly) return `<div class="banner">${RO_MSG}</div>`;
  return dbState === 'off' ? `<div class="banner">No se puede conectar con la barra compartida. Revisa tu conexión a internet y recarga la página.</div>` : '';
}
function liveMsg(coll, pid, it){
  const p = person(pid); if (!p) return null;
  const who = `${emoTxt(p)} ${p.name}`;
  if (coll === 'nights') return DMAP[it.t] ? `${who} se ha pedido ${DMAP[it.t].art}` : null;
  if (it.t === 'voy') return `${who} va de camino a casa`;
  if (it.t === 'casa') return `${who} ya está en casa, y de una pieza`;
  if (it.t === 'frase') return enG(it) ? `${who} ha guardado una frase bajo llave` : null;
  if (coll === 'fichajes' && it.manual && it.t === 'resto') return it.con === me ? `${who} también estuvo contigo en ${it.place}` : `${who} ha apuntado ${it.place}. ¿Estuviste? Míralo en Comilonas`;
  if (coll === 'fichajes') return PLACES[it.t] && !it.out ? `${who} ha fichado ${PLACES[it.t].en}${it.place ? ' (' + it.place + ')' : ''}` : null;
  if (it.t === 'lio') return `${who} se ha liado con alguien. +20 en El Burdel`;
  if (it.t === 'koito') return `${who} ha practicado el koito. +10 en El Burdel`;
  if (it.t === 'asist'){ const f = person(it.for); return `${who} ha hecho de celestino${f ? ' para ' + f.name : ''}. +25 en El Burdel`; }
  return null;
}
function subscribe(coll){
  db.collection(coll).onSnapshot(snap => {
    if (emptyCache(snap)) return;
    const before = JSON.stringify(docsOf(coll));
    const next = {};
    snap.docs.forEach(d => { const v = d.data(); if (v && v.pid) next[d.id] = {pid:v.pid, night:v.night, items:Array.isArray(v.items) ? v.items : []}; });
    if (!first[coll]){
      snap.docChanges().forEach(ch => {
        if (ch.type === 'removed') return;
        const v = ch.doc.data(); if (!v || v.pid === me || !Array.isArray(v.items)) return;
        const last = v.items[v.items.length-1];
        if (last && last.ts > (seenTs[coll][ch.doc.id] || 0) && Date.now() - last.ts < 180000){ const m = liveMsg(coll, v.pid, last); if (m) toast(m, null, {amigo:v.pid}); }
      });
    }
    Object.entries(next).forEach(([id,v]) => { const l = v.items[v.items.length-1]; seenTs[coll][id] = l ? l.ts : 0; });
    first[coll] = false; data[coll] = next; bump();
    // si nada ha cambiado (por ejemplo, el eco de lo que acabas de apuntar) no se repinta la pantalla
    if (dbState === 'ok' && before === JSON.stringify(docsOf(coll))) return;
    dbState = 'ok'; refresh();
  }, () => { dbState = 'off'; refresh(); });
}
(async () => {
  db = await connectDb();
  if (!db){ dbState = 'off'; refresh(); return; }
  watch('people', snap => {
    if (emptyCache(snap)) return;
    const live = !snap.metadata || !snap.metadata.fromCache, firstLive = live && !serverSeen;
    if (live) serverSeen = true;
    if (!firstLive && allPeople.length && !snap.docChanges().length) return;
    allPeople = snap.docs.map(d => ({id:d.id, ...d.data()})).filter(p => p.name);
    genteOk = true; applyGroup();
    // aviso cuando alguien nuevo entra en tu grupo
    if (knownMembers && knownMembers.g === curG && me) people.filter(p => !knownMembers.ids.has(p.id) && p.id !== me)
      .forEach(p => setTimeout(() => toast(`🎉 ${emoTxt(p)} ${p.name} se ha unido a ${grpName(curG)}`), 400));
    if (curG && serverSeen) knownMembers = {g:curG, ids:new Set(people.map(p => p.id))};
    dbState = 'ok'; refresh(); checkPlace();
  }, () => { dbState = 'off'; refresh(); });
  subscribe('nights'); subscribe('burdel'); subscribe('fichajes'); subscribeFotos(); pkSubscribe();
  if (!window.RONDA_FIREBASE) checkWrite();
  setTimeout(() => { if (dbState === 'connecting'){ dbState = 'off'; refresh(); } }, 12000);
})();
function writeArr(coll, id, items, added){
  pending[coll][id] = items; bump();
  const [pid, night] = id.split('__');
  const ref = db.collection(coll).doc(id), body = {pid, night, updatedAt: Date.now()};
  let p;
  if (isFB()){
    // Firebase guarda la cola en el móvil: si no hay cobertura, se sube solo cuando vuelva.
    // Al añadir se manda solo lo nuevo, para no pisar lo apuntado desde otro móvil.
    p = added ? ref.set({...body, items:firebase.firestore.FieldValue.arrayUnion(added)}, {merge:true}) : ref.set({...body, items});
  } else {
    const key = coll + '/' + id;
    p = (chains[key] || Promise.resolve()).then(() => ref.set({...body, items}));
    chains[key] = p.catch(() => {});
  }
  const done = () => { if (pending[coll][id] === items){ delete pending[coll][id]; bump(); } };
  p.then(done).catch(err => { done(); toast(writeErrMsg(err)); refresh(); });
}
// espera al servidor un rato; si va lento devuelve 'cola' y se sigue: Firebase lo guarda en el móvil y lo sube solo
function conPrisa(p, ms = 4000){
  let tarde = false; p.catch(e => { if (tarde){ toast(writeErrMsg(e)); refresh(); } });
  return Promise.race([p, new Promise(r => setTimeout(() => { tarde = true; r('cola'); }, ms))]);
}
// net: acciones que no pueden esperar en la cola (grupos, perfil, fotos, partidas en directo)
const canWrite = net => {
  if (readOnly){ toast(RO_MSG); return false; }
  if (!db || dbState !== 'ok'){ toast('Sin conexión con la barra compartida: no se ha apuntado.'); return false; }
  if (net && navigator.onLine === false){ toast('Para esto hace falta cobertura. Las bebidas y los fichajes sí los puedes apuntar.'); return false; }
  return true;
};

/* ================= ACTIONS ================= */
function addItem(coll, t, extra={}){
  const now = Date.now(); const id = `${me}__${nightKey(now)}`;
  const item = {t, ts:now, ...extra};
  const antes = ecoGana(me); writeArr(coll, id, [...itemsOf(coll, id), item], item); if (pk.raw) moGana(ecoGana(me) - antes);
  return {id, item};
}
function removeLast(coll, t){
  if (!canWrite()) return;
  const last = mineTonight(coll).filter(x => x.t === t).pop();
  if (!last) return;
  const id = `${me}__${last.doc}`; const cur = itemsOf(coll, id);
  const removed = cur.find(it => it.ts === last.ts); if (!removed) return;
  writeArr(coll, id, cur.filter(it => it !== removed));
  repaint(); bumpVal(t);
  const name = coll === 'nights' ? DMAP[t].n.toLowerCase() : BURDEL[t].one;
  toast(`Quitado: 1 ${name}`, {label:'Deshacer', fn:() => restore(coll, id, removed)});
}
function removeItem(coll, doc, ts){
  if (!canWrite()) return;
  const id = `${me}__${doc}`; const cur = itemsOf(coll, id);
  const removed = cur.find(it => it.ts === ts); if (!removed) return;
  writeArr(coll, id, cur.filter(it => it.ts !== ts)); render();
  toast('Quitado del historial', {label:'Deshacer', fn:() => restore(coll, id, removed)});
}
function restore(coll, id, item){
  const cur = itemsOf(coll, id);
  if (cur.some(it => it.ts === item.ts)) return;
  writeArr(coll, id, [...cur, item].sort((a,b) => a.ts - b.ts)); repaint();
}
function undoAdd(coll, id, ts){
  const cur = itemsOf(coll, id); const items = cur.filter(it => it.ts !== ts);
  if (items.length === cur.length) return;
  writeArr(coll, id, items); repaint(); toast('Deshecho. Aquí no ha pasado nada.');
}
function addDrink(t, from){
  if (!canWrite()) return;
  const before = ptsOf(mineTonight('nights')); const lvBefore = levelFor(before);
  const {id, item} = addItem('nights', t);
  try { navigator.vibrate && navigator.vibrate(t === 'chupito' ? [20,40,20] : 25); } catch(e){}
  if (from) flyFrom(from, t);
  const after = before + DMAP[t].pts; const lvAfter = levelFor(after);
  const up = lvAfter > lvBefore && after > 0.5, scene = up && !RM && view === 'mine' && heroSeen();
  if (scene) levelUp = {from:lvBefore, to:lvAfter};
  repaint(); bumpVal(t);
  if (up && !scene) setTimeout(() => nivelUp(lvAfter), 600);
  toast(t === 'agua' ? rand(WATER_CHEERS) : pk.raw && t !== 'refresco' && !eco.ult ? 'Apuntado. Beber ya no da más monedas hoy' : `${rand(t === 'refresco' ? SODA_CHEERS : CHEERS)} +${fmtPts(DMAP[t].pts)} pts`, {label:'Deshacer', fn:() => undoAdd('nights', id, item.ts)});
}
function addBurdel(t, extra={}){
  if (!canWrite()) return;
  const {id, item} = addItem('burdel', t, extra);
  try { navigator.vibrate && navigator.vibrate([30,50,30,50,60]); } catch(e){}
  repaint(); bumpVal(t);
  stamp(`+${BURDEL[t].pts}`, rand(B_CHEERS[t]), true);
  toast(`${BURDEL[t].n} · +${BURDEL[t].pts} pts`, {label:'Deshacer', fn:() => undoAdd('burdel', id, item.ts)});
}
function setOut(s, out){
  const id = `${s.pid}__${s.doc || s.night}`;
  writeArr('fichajes', id, itemsOf('fichajes', id).map(it => {
    if (it.ts !== s.ts) return it;
    const n = {...it}; if (out) n.out = out; else delete n.out; return n;
  }));
}
// sitios de la cuadrilla: primero los tres últimos míos, luego los más visitados
function sitios(){
  const m = {};
  allFich().filter(x => x.place).forEach(x => { const k = x.t + '|' + placeKey(x.place) + '|' + ciuK(x), e = m[k] = m[k] || {t:x.t, key:placeKey(x.place), ck:ciuK(x), ciu:ciuDe(x), names:{}, n:0, mio:0, nota:null};
    e.names[x.place] = (e.names[x.place] || 0) + 1; e.n++; if (x.pid === me){ e.mio = Math.max(e.mio, x.ts); if (x.nota) e.nota = x.nota; } });
  const all = Object.values(m).map(e => ({...e, name:Object.entries(e.names).sort((a, b) => b[1] - a[1])[0][0]}));
  const mios = all.filter(e => e.mio).sort((a, b) => b.mio - a.mio).slice(0, 3);
  return [...mios, ...all.filter(e => !mios.includes(e)).sort((a, b) => b.n - a.n)];
}
/* ---- La calle: bar, discoteca y restaurante sobre un trozo de acera, y un pin con tu careto que vuela al que eliges.
   Se toca un sitio o se arrastra el pin. En la portada abre la hoja al clavarse; dentro de la hoja solo cambia el tipo. ---- */
const PZ_G = {
  jarra:'M5 8h10v11a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2zM15 11h2.5a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H15M5 8a3 3 0 0 1 3-4 3.4 3.4 0 0 1 5 0 3 3 0 0 1 2 4M8.5 12v5M11.5 12v5',
  copa:'M4 5h16l-8 8zM12 13v7M8 20h8M15 5l3-3', dado:'M5 5h14v14H5zM9 9h.01M15 15h.01M12 12h.01M9 15h.01M15 9h.01',
  nota:'M9 18V5l10-2v13M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0M19 16a3 3 0 1 1-6 0 3 3 0 0 1 6 0', rayo:'M13 2L5 14h6l-1 8 8-12h-6z',
  estrella:'M12 3l2.6 6 6.4.5-4.9 4.2 1.5 6.300L12 16.6 6.4 20l1.5-6.300L3 9.5 9.4 9z',
  tenedor:'M7 3v7a2.5 2.5 0 0 0 5 0V3M9.5 3v18M17 3c-2 2-2.5 5-2.5 9H17M17 3v18', vino:'M7 3h10c.5 5-1 9-5 9s-5.5-4-5-9zM12 12v8M8 20h8',
  pizza:'M3 6c6-3 12-3 18 0l-9 15zM10 10h.01M14 11h.01M12 15h.01'};
const PZ_DE = {bar:['jarra', 'dado', 'copa'], disco:['nota', 'estrella', 'rayo'], resto:['tenedor', 'vino', 'pizza']}, PZ_K = ['bar', 'disco', 'resto'], PZ_AIRE = 44; // PZ_AIRE: lo que sube el lienzo por encima, para la estela
let pzP = null;
const plazaHtml = t => `<div class="plz${t ? ' mini elegido' : ''}" id="${t ? 'plzHoja' : 'plz'}"${t ? ` data-de="${t}"` : ''}><canvas class="plz-cv" aria-hidden="true"></canvas>
  <div class="plz-base" role="group" aria-label="Tipo de sitio"><svg class="plz-suelo" viewBox="0 0 360 70" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="pzA" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#33206A"/><stop offset="1" stop-color="#6A40B4"/></linearGradient><linearGradient id="pzB" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#4B2A8C"/><stop offset="1" stop-color="#24124C"/></linearGradient></defs>
    <path d="M26 0H334L360 26H0Z" fill="url(#pzA)"/><path d="M14 13H346" stroke="#FFD35A" stroke-width="2.5" stroke-dasharray="16 13" opacity=".55"/><path d="M0 26H360V54Q360 70 344 70H16Q0 70 0 54Z" fill="url(#pzB)"/><path d="M0 26.500H360" stroke="#FF4FA3" stroke-width="2"/></svg>
    ${PZ_K.map(k => { const P = PLACES[k]; return `<button type="button" class="plz-s" data-t="${k}" style="--fc:${P.hi}" aria-label="${t ? P.n : P.f}"${t ? ` aria-pressed="${t === k}"` : ''}><span class="plz-g">${icoG(k)}</span><b>${P.n}</b></button>`; }).join('')}</div>
  <div class="plz-pin" data-nodrag aria-hidden="true"><div class="plz-gota"><svg viewBox="0 0 56 70"><path d="M28 70C24 58 3 47 3 27a25 25 0 0 1 50 0C53 47 32 58 28 70Z"/></svg><span>${av(person(me))}</span></div></div></div>`;
function plaza(el, o){
  if (!el) return;
  const mini = el.classList.contains('mini'), base = el.querySelector('.plz-base'), bs = [...el.querySelectorAll('.plz-s')], pin = el.querySelector('.plz-pin'), cv = el.querySelector('.plz-cv'), cx = cv.getContext('2d');
  pzP = pzP || Object.fromEntries(Object.entries(PZ_G).map(([k, d]) => [k, new Path2D(d)]));
  const calle = el.classList.contains('cielo'), TECHO = calle ? {bar:.03, disco:.02, resto:.05} : {bar:.1, disco:.1, resto:.17};
  let W = 0, H = 0, pw = 0, ph = 0, pts = [], ox = 0, oy = 0, st = mini ? 'clavado' : 'aire', i = mini ? PZ_K.indexOf(el.dataset.de) : -1, cerca = -1, raf = 0, last = 0, fl = null, wave = null, cola = [], g = null, tm = 0, x = 0, y = 0, lean = 0;
  const S = {ang:[0, 0], yb:[0, 0], q:[0, 0], h:[[0, 0], [0, 0], [0, 0]], e:[[0, 0], [0, 0], [0, 0]]}; // muelles: [valor, velocidad]
  const mide = () => {
    W = el.clientWidth; H = el.clientHeight; pw = pin.offsetWidth; ph = pin.offsetHeight; ox = W / 2; oy = base.offsetTop + base.offsetHeight * .8;
    pts = bs.map((b, n) => { const im = b.firstElementChild; return {x:base.offsetLeft + b.offsetLeft + b.offsetWidth / 2, y:base.offsetTop + b.offsetTop + im.offsetTop + im.offsetHeight * TECHO[PZ_K[n]]}; });
  };
  const reposo = () => ({x:W / 2, y:pts[1].y - (calle ? 6 : 14)});
  const sobre = n => { if (calle) return {x:pts[n].x, y:pts[n].y + S.h[n][0]}; const a = S.ang[0] * Math.PI / 180, dx = pts[n].x - ox, dy = pts[n].y + S.h[n][0] - oy; return {x:ox + dx * Math.cos(a) - dy * Math.sin(a), y:oy + dx * Math.sin(a) + dy * Math.cos(a) + S.yb[0]}; };
  const muelle = (s, to, k, c, dt) => { s[1] += (-(s[0] - to) * k - s[1] * c) * dt; s[0] += s[1] * dt; };
  const color = n => pin.style.setProperty('--pc', n < 0 ? '#FF4FA3' : PLACES[PZ_K[n]].hi);
  const marca = n => bs.forEach((b, m) => { b.classList.toggle('on', m === n); if (mini) b.setAttribute('aria-pressed', String(m === n)); });
  function pinta(now){
    const q = S.q[0];
    base.style.transform = calle ? '' : `translateY(${S.yb[0].toFixed(2)}px) rotate(${S.ang[0].toFixed(3)}deg)`; // en la portada la calle es el suelo de la escena: no se mueve
    bs.forEach((b, n) => { b.firstElementChild.style.transform = `translateY(${S.h[n][0].toFixed(2)}px) scale(${(1 - S.e[n][0] * .6).toFixed(3)},${(1 + S.e[n][0]).toFixed(3)})`; });
    pin.style.transform = `translate(${(x - pw / 2).toFixed(2)}px,${(y - ph).toFixed(2)}px) rotate(${lean.toFixed(2)}deg) scale(${Math.pow(1 + q, -.7).toFixed(3)},${(1 + q).toFixed(3)})`;
    // fondo: iconos apagados, y la onda que los enciende
    cx.clearRect(0, -PZ_AIRE, W, H + PZ_AIRE); cx.lineWidth = 1.8; cx.lineCap = cx.lineJoin = 'round';
    const C = 34, nx = Math.ceil(W / C), x0 = (W - nx * C) / 2, r = wave ? (now - wave.t) * .42 : 0, kind = wave ? PZ_DE[wave.k] : null;
    for (let f = 0; f * C < H + PZ_AIRE; f++) for (let c = 0; c < nx; c++){
      const px = x0 + (c + .5) * C, py = (f + .5) * C - PZ_AIRE, sd = (f * 5 + c * 7) % 9; let a = calle ? 0 : .055, gl = PZ_DE[PZ_K[sd % 3]][(sd / 3) | 0], z = .6;
      if (wave){ const d = r - Math.hypot(px - wave.x, py - wave.y); if (d > 0){ const v = Math.exp(-d / 95); gl = kind[sd % 3]; a = (calle ? 0 : .055) + .95 * v; z = .6 + .22 * Math.exp(-d / 34); } }
      if (a < .01) continue; cx.globalAlpha = a; cx.strokeStyle = a > .06 ? PLACES[wave.k].hi : '#fff'; cx.save(); cx.translate(px, py); cx.scale(z, z); cx.translate(-12, -12); cx.stroke(pzP[gl]); cx.restore();
    }
    if (cola.length > 1){ cx.fillStyle = pin.style.getPropertyValue('--pc'); cola.forEach((p, n) => { const u = (n + 1) / cola.length; cx.globalAlpha = .5 * u; cx.beginPath(); cx.arc(p.x, p.y, pw * .4 * u * u + 1, 0, 7); cx.fill(); }); }
    cx.globalAlpha = 1;
  }
  function paso(now){
    raf = 0; if (!el.isConnected) return;
    const dt = Math.min(.034, (now - last) / 1000 || .016); last = now;
    if (fl){
      const p = Math.min(1, (now - fl.t) / fl.d), B = .42; if (now < fl.t){ S.q[0] = -.22 * Math.sin(Math.PI / 2 * (1 - (fl.t - now) / fl.pre)); }
      else {
        const e = .5 - Math.cos(Math.PI * p) / 2, px = x; x = fl.x0 + (fl.x1 - fl.x0) * e;
        if (p < B){ const u = 1 - p / B; y = fl.top + (fl.y0 - fl.top) * u * u; S.q[0] = .3 * u; } else { const u = (p - B) / (1 - B); y = fl.top + (fl.y1 - fl.top) * Math.pow(u, 2.3); S.q[0] = .4 * u * u; }
        S.q[1] = 0; lean += (Math.max(-26, Math.min(26, (x - px) / dt * .05)) * (p > .8 ? 0 : 1) - lean) * .4;
        cola.push({x, y:y - ph * .62}); if (cola.length > 9) cola.shift();
        if (p === 1){ const f = fl; fl = null; f.fin(); }
      }
    } else if (cola.length) cola.shift();
    if (g){ const nx = x + (g.tx - x) * Math.min(1, dt * 26); lean += (Math.max(-32, Math.min(32, (nx - x) / dt * .055)) - lean) * .25; x = nx; y += (g.ty - y) * Math.min(1, dt * 26); }
    else if (!fl) lean += (0 - lean) * .2;
    const peso = st === 'clavado' ? (i - 1) * 1.7 : g ? (x - W / 2) / W * 3 : 0;
    muelle(S.ang, peso, 190, 10, dt); muelle(S.yb, st === 'clavado' ? 2 : 0, 260, 13, dt); if (!fl) muelle(S.q, 0, 430, 15, dt);
    S.h.forEach((s, n) => muelle(s, n === cerca ? -7 : 0, 300, 15, dt)); S.e.forEach(s => muelle(s, 0, 420, 14, dt));
    if (st === 'clavado' && !fl && !g){ const p = sobre(i); x = p.x; y = p.y; }
    if (wave && now - wave.t > 1500) wave = null;
    const todos = [S.ang, S.yb, S.q, ...S.h, ...S.e], quieto = !fl && !g && !wave && !cola.length && Math.abs(lean) < .1 && todos.every(s => Math.abs(s[1]) < .02 + Math.abs(s[0]) * .02) && Math.abs(S.ang[0] - peso) < .03;
    pinta(now); if (!quieto) go();
  }
  const go = () => { if (!raf) raf = requestAnimationFrame(paso); };
  const arranca = () => { last = performance.now(); go(); };
  function vuela(to, y1, fin, pre = 0){
    pin.classList.remove('flota'); const alto = Math.min(y, y1) - (mini ? 26 : 46);
    fl = {x0:x, y0:y, x1:to, y1, top:Math.max(ph - (mini ? 34 : 40), alto), t:performance.now() + pre, pre:pre || 1, d:RM ? 1 : 400 + Math.min(110, Math.abs(to - x) * .4), fin}; arranca();
  }
  function clava(n){ // se clava: la calle se vence hacia ese lado, los vecinos dan un bote y se enciende la onda
    st = 'clavado'; i = n; cerca = -1; vib([14, 30, 8]); const p = pts[n];
    S.ang[1] += (n - 1) * 46; S.yb[1] += n === 1 ? 190 : 120; S.q[0] = .1; S.q[1] = -8.5; S.e[n][1] = -3.4;
    bs.forEach((_, m) => { if (m !== n) S.h[m][1] = -120 / Math.abs(m - n); });
    wave = {k:PZ_K[n], x:p.x, y:p.y + 26, t:performance.now()}; marca(n); el.classList.add('elegido'); arranca();
  }
  const aCasa = () => { if (!el.isConnected) return; clearTimeout(tm); st = 'aire'; i = -1; cerca = -1; marca(-1); el.classList.remove('elegido'); color(-1); const r = reposo(); vuela(r.x, r.y, () => pin.classList.add('flota')); };
  function elige(n, desde){
    const k = PZ_K[n];
    if (mini){ if (n === i && st === 'clavado' && !desde) return; o.onPick(k); if (RM){ i = n; marca(n); color(n); const p = pts[n]; x = p.x; y = p.y; pinta(0); return; } }
    else { if (RM) return o.onPick(k); if (tm && n === i){ abre(); return; } holdAnim(1500); }
    clearTimeout(tm); tm = 0; const pre = st === 'clavado' && !desde ? 80 : 0; st = 'vuelo'; i = n; cerca = -1; color(n); marca(-1);
    vuela(pts[n].x, pts[n].y, () => { clava(n); if (!mini) tm = setTimeout(abre, 430); }, pre);
  }
  const abre = () => { clearTimeout(tm); tm = 0; o.onPick(PZ_K[i]); setTimeout(aCasa, 420); };
  bs.forEach((b, n) => { b.onclick = () => { if (!mini && st === 'vuelo' && n === i){ fl = null; return abre(); } vib(6); mide(); elige(n); }; });
  pin.onpointerdown = e => {
    if (RM || e.button || st === 'vuelo' || tm) return; e.preventDefault(); e.stopPropagation(); mide(); pin.classList.remove('flota'); pin.classList.add('cogido'); try { pin.setPointerCapture(e.pointerId); } catch(z){}
    g = {sx:e.clientX, sy:e.clientY, x0:x, y0:y, tx:x, ty:y - 8, m:0, de:st === 'clavado' ? i : -1}; st = 'mano'; marca(-1); vib(8); holdAnim(4000); arranca();
  };
  pin.onpointermove = e => {
    if (!g) return; const dx = e.clientX - g.sx, dy = e.clientY - g.sy; g.m = Math.max(g.m, Math.hypot(dx, dy));
    g.tx = Math.max(10, Math.min(W - 10, g.x0 + dx)); g.ty = Math.max(0, Math.min(base.offsetTop + base.offsetHeight * .8, g.y0 - 8 + dy));
    let n = 0; pts.forEach((p, m) => { if (Math.abs(p.x - g.tx) < Math.abs(pts[n].x - g.tx)) n = m; }); n = g.m > 8 && g.ty > pts[n].y - ph * .65 ? n : -1;
    if (n !== cerca){ cerca = n; color(n); bs.forEach((b, m) => b.classList.toggle('near', m === n)); if (n >= 0) vib(5); } holdAnim(3000);
  };
  const suelta = e => {
    if (!g) return; const c = cerca, de = g.de, toque = g.m < 8; g = null; pin.classList.remove('cogido'); bs.forEach(b => b.classList.remove('near')); holdAnim(0);
    if (e.type === 'pointerup' && c >= 0) return elige(c, true);
    if (de >= 0){ st = 'vuelo'; i = de; cerca = -1; color(de); return vuela(pts[de].x, pts[de].y, () => clava(de)); }
    aCasa(); if (toque) vib(4);
  };
  pin.onpointerup = pin.onpointercancel = suelta;
  const pon = () => {
    if (!el.clientWidth) return; mide(); const D = Math.min(2, devicePixelRatio || 1); cv.width = W * D; cv.height = (H + PZ_AIRE) * D; cx.setTransform(D, 0, 0, D, 0, PZ_AIRE * D);
    if (st === 'clavado'){ S.ang[0] = (i - 1) * 1.7; S.yb[0] = 2; const p = sobre(i); x = p.x; y = p.y; color(i); marca(i); } else if (st === 'aire'){ const r = reposo(); x = r.x; y = r.y; pin.classList.add('flota'); }
    pinta(performance.now());
  };
  pon(); let w0 = el.clientWidth; new ResizeObserver(() => { if (el.clientWidth !== w0 && !fl && !g){ w0 = el.clientWidth; pon(); } }).observe(el);
}
/* ---- «¿Dónde estás?»: la hoja de fichar. Se abre desde el rótulo de la portada, la tarjeta de fichar y donde haga falta. ----
   Tocar un sitio conocido ficha al momento; si ya estabas en otro, sales de aquel. */
// en la lista de sitios, cada bar con el dibujo de su cromo (si ya lo has abierto) y cada restaurante con su foto
let dnSt = null;
const dnImg = e => { const k = `${e.t}|${e.key}`, im = e.t !== 'resto' && (!dnSt || dnSt.got.has(k)) && cartaImgs()[k], f = e.t === 'resto' && restoFotos(e.key)[0]; return im ? `<img class="dn-cr" src="${esc(im)}" alt="" loading="lazy">` : f && isImg(imgCache[f.id]) ? `<img class="dn-cr" src="${imgCache[f.id]}" alt="">` : icoG(e.t); };
const askPlace = (t, join) => openDonde({t, join}); // al fichar siempre se dice el sitio
function openDonde(o = {}){
  if (!canWrite()) return;
  dnSt = cartaState();
  const s = openSession(me), join = o.join, todos = sitios().filter(e => !s || e.t !== s.t || e.key !== placeKey(s.place) || e.ck !== ciuK(s)); let ciu = ciudadHoy(join ? join.pid : me);
  let t = o.t || (s ? s.t : 'bar');
  const h = sheet(`<div class="bar-sh donde"><div class="bar-h"><h2>${s && !o.t ? '¿Cambias de sitio?' : '¿Dónde estás?'}</h2></div>
    ${s ? `<div class="dn-now" style="--fc:${PLACES[s.t].hi}"><span class="dn-ic">${icoG(s.t)}</span><span><small>Ahora estás en</small><b>${esc(s.place || PLACES[s.t].n)}</b><em data-since="${s.ts}">${clock(Date.now() - s.ts)}</em></span><button class="btn sm out" data-out>${svgI('logout')} Desfichar</button></div>${vueltaHtml()}` : ''}
    ${join ? '' : withHtml()}
    <form id="placeForm" autocomplete="off">
      ${plazaHtml(t)}
      ${ciuHtml(ciu)}
      <input class="txt" id="placeIn" maxlength="40" aria-label="Nombre del sitio" enterkeyhint="go">
      <div class="err" id="placeErr" role="alert"></div>
      <button class="btn" type="submit" hidden></button>
      <div class="dn-list" id="dnList"></div>
    </form></div>`, {label:'¿Dónde estás?'});
  const q = h.el.querySelector('#placeIn'), list = h.el.querySelector('#dnList'), ok = h.el.querySelector('#placeForm .btn');
  h.el.firstElementChild.style.touchAction = 'pan-y'; // la lista cambia de largo al escribir
  const fichar = (tt, name, c = ciu) => { h.close(); checkIn(tt, join, name, c); };
  const paint = () => {
    const txt = q.value.trim(), k = placeKey(txt), P = PLACES[t], ck = placeKey(ciu);
    q.placeholder = P.ph;
    const hits = (k ? todos.filter(e => e.key.includes(k)).sort((a, b) => (b.ck === ck) - (a.ck === ck) || b.key.startsWith(k) - a.key.startsWith(k) || (b.t === t) - (a.t === t)) : todos.filter(e => e.t === t && e.ck === ck)).slice(0, 6);
    ok.hidden = !txt || hits.some(e => e.key === k && e.t === t && e.ck === ck); ok.classList.toggle('flojo', !!hits.length); ok.innerHTML = txt ? `${svgI(t)} Fichar en «${esc(txt)}»` : '';
    list.innerHTML = hits.length ? `<span class="lbl">${k ? '¿Es alguno de estos?' : 'Un toque y estás dentro'}</span>${hits.map(e => `<button type="button" class="dn-it" data-name="${esc(e.name)}" data-nt="${e.t}" data-nc="${esc(e.ciu)}" style="--fc:${PLACES[e.t].hi}"><span class="dn-ic">${dnImg(e)}</span><span><b>${esc(e.name)}</b><small>${e.ck !== ck ? `${esc(e.ciu)} · ` : ''}${e.mio ? `Tu última vez, el ${fmtNight(nightKey(e.mio))}${e.nota ? ` · le diste un ${e.nota}` : ''}` : `Aún no has ido · ${plural(e.n, 'visita', 'visitas')} de la cuadrilla`}</small></span></button>`).join('')}`
      : k ? '' : `<p class="hint">Aún no hay ${t === 'bar' ? 'bares' : t === 'disco' ? 'discotecas' : 'restaurantes'} en ${esc(ciu)}. Escribe el nombre y lo estrenas tú.</p>`;
  };
  paint(); q.oninput = () => { h.el.querySelector('#placeErr').textContent = ''; paint(); };
  plaza(h.el.querySelector('.plz'), {onPick:k => {
    const d = PZ_K.indexOf(k) - PZ_K.indexOf(t); t = k; paint();
    if (d && !RM) [...list.children].forEach((e, n) => e.animate([{opacity:0, transform:`translateX(${d > 0 ? 26 : -26}px)`}, {opacity:1, transform:'none'}], {duration:300, delay:n * 28, easing:EASE, fill:'backwards'}));
  }});
  list.onclick = e => { const b = e.target.closest('[data-name]'); if (b) fichar(b.dataset.nt, b.dataset.name, b.dataset.nc); };
  ciuActiva(h.el.querySelector('.ciu'), ciu, c => { ciu = c; paint(); if (!RM) [...list.children].forEach((e, n) => e.animate([{opacity:0, transform:'translateY(14px)'}, {opacity:1, transform:'none'}], {duration:280, delay:n * 28, easing:EASE, fill:'backwards'})); });
  h.el.querySelector('#placeForm').onsubmit = e => {
    e.preventDefault();
    const name = q.value.trim().replace(/\s+/g, ' ').slice(0, 40);
    if (!name){ h.el.querySelector('#placeErr').textContent = PLACES[t].err; q.focus(); return; }
    fichar(t, todos.find(x => x.t === t && x.key === placeKey(name) && x.ck === placeKey(ciu))?.name || name); // si ya existe, con su nombre de siempre
  };
  h.el.querySelectorAll('[data-with]').forEach(b => b.onclick = () => { h.close(); joinFriend(b.dataset.with); });
  const td = h.el.querySelector('[data-todos]'); if (td) td.onclick = () => { h.close(); openTodos(); };
  const out = h.el.querySelector('[data-out]'); if (out) out.onclick = () => { h.close(); checkOut(Date.now()); };
  h.el.addEventListener('click', e => { if (e.target.closest('[data-casa]')) h.close(); });
}
function joinFriend(pid){
  const s = openSession(pid); if (!s){ toast('Ya no está fichado.'); render(); return; }
  const join = {pid, place:s.place || ''};
  if (join.place) checkIn(s.t, join, '', ciuDe(s)); else askPlace(s.t, join);
}
let rateOf = 0; // de qué visita es la ventana de nota abierta
function checkIn(t, join, placeName, ciudad){
  if (!canWrite()) return;
  const place = (placeName || (join && join.place) || '').trim().slice(0, 40);
  const open = openSession(me), ciu = ciudad || (allFich().filter(x => x.t === t && placeKey(x.place) === placeKey(place)).pop() || {}).ciu || ciudadHoy(me);
  if (open && open.t === t && placeKey(open.place) === placeKey(place) && ciuK(open) === placeKey(ciu)){ toast(`Ya estabas en ${place}. Sigue, sigue.`); return; }
  if (open) setOut(open, Math.max(open.ts + 1000, Date.now()));
  const {id, item} = addItem('fichajes', t, {...(place ? {place} : {}), ciu, ...(join ? {con:join.pid} : {})});
  vib([40, 60, 40]);
  morph('.bh-fi', render);
  stamp(PLACES[t].st, join ? `Con ${person(join.pid)?.name || 'la cuadrilla'}` : open ? `Sales ${PLACES[open.t].de} y fichas` : 'Fichado', t === 'disco');
  // la nota del sitio del que sales no salta ahora: queda en faltaPuntuar()
  toast(`Fichado en ${place}${placeKey(ciu) === placeKey(CIU0) ? '' : `, ${ciu}`}`, {label:'Deshacer', fn:() => {
    writeArr('fichajes', id, itemsOf('fichajes', id).filter(it => it.ts !== item.ts)); if (open) setOut(open, null);
    render(); toast(open ? `Vale, sigues ${PLACES[open.t].en}${open.place ? ' (' + open.place + ')' : ''}.` : 'Deshecho. Aquí no ha pasado nada.');
  }});
}
/* ---- Irse todos: uno desficha a los demás que siguen fichados ----
   Sale si estás dentro con gente, o si ya has salido tú y ellos siguen en el mismo sitio. */
const mismoSitio = (a, b) => a.t === b.t && placeKey(a.place) === placeKey(b.place) && ciuK(a) === ciuK(b);
function quedan(){
  const mio = openSession(me) || allFich().filter(x => x.pid === me && x.out && Date.now() - x.out < 14 * 3600e3).pop(); if (!mio) return null;
  const ps = people.filter(p => { const o = p.id !== me && openSession(p.id); return o && mismoSitio(o, mio); });
  return ps.length ? {ps, s:mio, yo:!mio.out} : null;
}
function quedanHtml(){
  const m = openSession(me); if (porConfirmar(m)) return `<div class="td-b sg-b" style="--fc:${PLACES[m.t].hi}"><button class="sg-q" data-sigues aria-label="¿Sigues aquí? Más opciones"><span class="sg-i" aria-hidden="true"><img src="niveles/2.webp" alt="">${PU_GAFAS}</span><span class="td-t"><b>¿Sigues aquí?</b><small>Si no, fuera a las ${fmtTime(cierre(m).at)}</small></span></button><button class="btn sm" data-sigo aria-label="Sí, sigo aquí">Sí</button></div>`;
  const q = quedan(); if (!q) return ''; const n = q.ps.length, si = q.s.place || PLACES[q.s.t].n;
  return `<div class="td-b" style="--fc:${PLACES[q.s.t].hi}"><span class="td-av" aria-hidden="true">${q.ps.slice(0, 3).map(p => `<i>${av(p)}</i>`).join('')}</span><span class="td-t"><b>${n === 1 ? `${esc(q.ps[0].name)} ${q.yo ? 'está contigo' : 'sigue dentro'}` : `${n} ${q.yo ? 'contigo' : 'siguen dentro'}`}</b><small>${esc(si)}</small></span><button class="btn sm" data-todos>${q.yo ? 'Nos vamos' : 'Desfichar'}</button></div>`;
}
// cierra (o reabre) el fichaje de otro leyendo antes lo último que tiene guardado, para no pisar lo que apunte desde su móvil
async function cambiaFich(id, cambia){
  const ref = db.collection('fichajes').doc(id);
  if (!isFB() || !db.runTransaction){ const [pid, night] = id.split('__'); await ref.set({pid, night, updatedAt:Date.now(), items:cambia(itemsOf('fichajes', id))}); return; }
  await db.runTransaction(async tx => { const d = await tx.get(ref); if (d.exists) tx.update(ref, {items:cambia(d.data().items || []), updatedAt:Date.now()}); });
}
const salidaDe = (s, out) => cambiaFich(`${s.pid}__${s.doc || s.night}`, L => L.map(it => { if (it.ts !== s.ts || (out ? it.out : it.outPor !== me)) return it; const n = {...it}; if (out){ n.out = out; n.outPor = me; } else { delete n.out; delete n.outPor; } return n; }));
// pasa un sitio entero, con todas sus visitas, a otra ciudad
function mueveSitio(t, k, de, fin){
  if (!canWrite(true)) return; const V = allFich().filter(x => x.t === t && placeKey(x.place) === k && ciuK(x) === de); if (!V.length) return; const nm = V[V.length - 1].place;
  const h = sheet(`<div class="bar-sh"><div class="bar-h"><h2>¿En qué ciudad está?</h2></div><p class="hint" style="margin:0">${esc(nm)}, con ${plural(V.length, 'su visita', 'sus ' + V.length + ' visitas').replace(/^\d+ /, '')}</p>${ciuHtml(ciuDe(V[0]))}</div>`, {label:'Cambiar de ciudad'});
  ciuActiva(h.el.querySelector('.ciu'), ciuDe(V[0]), async c => { if (placeKey(c) === de) return; h.close(); if (!canWrite(true)) return; const antes = ciuDe(V[0]);
    const pon = async n => { const D = {}; V.forEach(x => { const id = `${x.pid}__${x.doc || x.night}`; (D[id] = D[id] || new Set()).add(x.ts); }); const q = await Promise.allSettled(Object.entries(D).map(([id, ts]) => conPrisa(cambiaFich(id, L => L.map(it => ts.has(it.ts) ? {...it, ciu:n} : it)), 9000))); return !q.some(x => x.status === 'rejected' || x.value === 'cola'); };
    if (await pon(c)){ fin && fin(placeKey(c)); toast(`${nm} se muda a ${c}.`, {label:'Deshacer', fn:async () => { toast(await pon(antes) ? `Vale, vuelve a ${antes}.` : 'No se ha podido deshacer.'); }}); } else toast('No se ha podido mover del todo. Prueba otra vez.'); });
}
function openTodos(o = {}){ // solo: desde «ya me fui», sin los que están en otro sitio
  if (!canWrite(true)) return;
  const q = quedan(), con = new Set((q?.ps || []).map(p => p.id)), yo = openSession(me); if (yo) con.add(me);
  const L = people.filter(p => openSession(p.id) && (!o.solo || con.has(p.id))).sort((a, b) => con.has(b.id) - con.has(a.id) || (b.id === me) - (a.id === me) || a.name.localeCompare(b.name, 'es')); if (!L.length) return;
  let hace = 0; const T = [[0, 'Ahora'], [15, '15 min'], [30, '30 min'], [60, '1 h'], [120, '2 h']];
  const h = sheet(`<div class="bar-sh td"><div class="bar-h"><h2>¿Quién se va?</h2></div>
    <div class="td-g">${L.map((p, i) => { const s = openSession(p.id); return `<button type="button" data-p="${esc(p.id)}" aria-pressed="${con.has(p.id)}" style="--i:${i}"><span>${av(p)}</span><b>${p.id === me ? 'Tú' : esc(p.name)}</b><small>${esc(s.place || PLACES[s.t].n)}</small></button>`; }).join('')}</div>
    <span class="lbl">${L.length === 1 && L[0].id === me ? '¿Cuándo te fuiste?' : '¿Cuándo os fuisteis?'}</span><div class="td-h" role="group" aria-label="Cuándo">${T.map(([m, t]) => `<button type="button" data-m="${m}" aria-pressed="${!m}"${m ? ` aria-label="Hace ${t}"` : ''}>${m ? `<small>Hace</small>${t}` : t}</button>`).join('')}</div>
    <button class="btn" data-ya></button></div>`, {label:'Desfichar a varios'});
  const b = h.el.querySelector('[data-ya]'), pie = () => { b.disabled = !con.size; b.textContent = !con.size ? 'Elige a alguien' : con.size === 1 ? (con.has(me) ? 'Desficharme' : `Desfichar a ${person([...con][0]).name}`) : `Desfichar a los ${con.size}`; }; pie();
  h.el.querySelectorAll('[data-p]').forEach(x => x.onclick = () => { const id = x.dataset.p; con.has(id) ? con.delete(id) : con.add(id); x.setAttribute('aria-pressed', String(con.has(id))); vib(10); pie(); });
  h.el.querySelectorAll('[data-m]').forEach(x => x.onclick = () => { hace = +x.dataset.m; h.el.querySelectorAll('[data-m]').forEach(y => y.setAttribute('aria-pressed', String(y === x))); });
  b.onclick = async () => {
    if (!canWrite(true)) return; b.disabled = true; b.textContent = 'Pagando la cuenta…';
    const at = Date.now() - hace * 60e3, ss = [...con].filter(id => id !== me).map(id => openSession(id)).filter(Boolean), res = await Promise.allSettled(ss.map(s => conPrisa(salidaDe(s, Math.max(s.ts + 60000, at)), 9000)));
    const bien = ss.filter((_, i) => res[i].status === 'fulfilled' && res[i].value !== 'cola'), mal = ss.length - bien.length, mio = con.has(me) && openSession(me);
    h.close(); if (mio) checkOut(at, {aviso:false}); else softRender(); vib([30, 40, 60]);
    if (mal){ toast(`${plural(mal, 'fichaje no se ha', 'fichajes no se han')} podido cerrar. Prueba otra vez.`); return; }
    const n = bien.length + (mio ? 1 : 0); stamp('Fuera', n === 1 ? '1 desfichado' : `${n} desfichados`);
    toast(n === 1 && bien[0] ? `${person(bien[0].pid)?.name} ya está fuera.` : `Hecho: ${n} fuera del bar.`.replace('del bar', mio || bien[0] ? PLACES[(mio || bien[0]).t].de : ''), {label:'Deshacer', fn:async () => { if (mio){ if (rateOf === mio.ts) shut($('#rateModal')); setOut(mio, null); } const u = await Promise.allSettled(bien.map(s => salidaDe(s, null))); render(); toast(u.some(x => x.status === 'rejected') ? 'No se han podido deshacer todos.' : 'Vale, siguen dentro.'); }});
  };
}
// amigos fichados ahora mismo en otro sitio distinto al mío
function friendsInside(){
  const mine = openSession(me);
  return people.filter(p => p.id !== me).map(p => [p, openSession(p.id)]).filter(([, s]) => s)
    .filter(([, s]) => !mine || mine.t !== s.t || placeKey(mine.place) !== placeKey(s.place))
    .sort((a, b) => b[1].ts - a[1].ts);
}
function withHtml(){
  const fr = friendsInside(); if (!fr.length) return '';
  const by = {}; fr.forEach(([p, s]) => { const k = s.place ? s.t + '|' + placeKey(s.place) : p.id; (by[k] = by[k] || []).push([p, s]); });
  return `<div class="withs"><span class="lbl">${openSession(me) ? '¿Te mueves con alguien?' : '¿Estás con alguien?'}</span>
    <div class="with-list">${Object.values(by).map(l => { const s = l[0][1]; return `<button class="with-btn" data-with="${esc(l[0][0].id)}" style="--fc:${PLACES[s.t].hi}">
      <span class="with-av">${av(l[0][0])}</span><span class="with-t"><b>Estoy con ${esc(nombres(l.map(x => x[0])))}</b><span>${svgI(s.t)} ${s.place ? esc(s.place) : PLACES[s.t].n} · desde las ${fmtTime(l[l.length - 1][1].ts)}</span></span></button>`; }).join('')}</div><button type="button" class="td-ya" data-todos>¿Ya se han ido? Desfichar a otros</button></div>`;
}
// «Okal», «Okal y Marta», «Okal, Marta y 2 más»
const nombres = ps => { const n = ps.map(p => p.name); return n.length < 3 ? n.join(' y ') : n.length === 3 ? `${n[0]}, ${n[1]} y ${n[2]}` : `${n[0]}, ${n[1]} y ${n.length - 2} más`; };
function checkOut(at, o = {}){ // o.nota:false no pregunta la nota; o.aviso:false no enseña el aviso
  if (!canWrite()) return;
  const s = openSession(me); if (!s) return;
  let out = Math.max(s.ts + 60000, Math.min(at, Date.now()));
  const c = cierre(s); if (out > c.at){
    setFields(s, {out:c.out, auto:c.corto ? 3 : true, autoAt:c.at, asked:true}); render();
    toast(`Se te pasó la hora de desfichar: te contamos ${fmtDur(c.out - s.ts).replace(' 00 min', '')}. Si no cuadra, corrígelo abajo.`); return;
  }
  setOut(s, out);
  let vuelto = false; const listo = morph('.bh-fi', render);
  if (o.aviso !== false) toast(`Desfichado: ${fmtDur(out - s.ts)} ${PLACES[s.t].en}`, {label:'Deshacer', fn:() => {
    vuelto = true; if (rateOf === s.ts) shut($('#rateModal'));
    setOut(s, null); render(); toast('Vale, sigues dentro. El reloj no ha parado.'); }});
  if (o.nota !== false) listo.then(() => setTimeout(() => { if (!vuelto && !openSession(me)) maybeRate({...s, out}); }, 350));
}
function checkOutAt(hhmm){
  const s = openSession(me); if (!s || !/^\d{1,2}:\d{2}$/.test(hhmm)) { toast('Pon una hora válida, por ejemplo 04:30.'); return; }
  const [h, m] = hhmm.split(':').map(Number);
  const d = new Date(s.ts); d.setHours(h, m, 0, 0);
  if (d.getTime() <= s.ts) d.setDate(d.getDate() + 1);
  if (d.getTime() > Date.now()){ toast('Esa hora todavía no ha llegado.'); return; }
  checkOut(d.getTime());
}
function bumpVal(t){ const v = document.querySelector(`[data-val="${t}"]`) || document.querySelector(`.stepper[data-k="${t}"] .val`); if (v){ v.classList.remove('pulse'); void v.offsetWidth; v.classList.add('pulse'); } }
// desde la rueda: coge impulso, sube en parábola girando y cae en el vaso; al salir salpica
function vueloRueda(r, g, t){
  const x = g.right - Math.min(142, g.width * .38) / 2 - 24, y = Math.max(20, g.top + 70), dx = x - r.left - r.width / 2, dy = y - r.top - r.height / 2, c = DMAP[t].hi;
  const el = document.createElement('div'); el.className = 'rw-fly'; el.style.cssText = `left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px`; el.innerHTML = `<span><span>${rwArt(t)}</span></span>`; document.body.appendChild(el);
  const o = {duration:640, fill:'forwards'}, [a, b] = [el.firstChild, el.firstChild.firstChild];
  el.animate([{transform:'translateX(0)'}, {transform:'translateX(0)', offset:.16, easing:'cubic-bezier(.4,.1,.7,.9)'}, {transform:`translateX(${dx}px)`}], o);
  a.animate([{transform:'translateY(0)', easing:'ease-out'}, {transform:'translateY(9px)', offset:.16, easing:'cubic-bezier(.15,.7,.45,1)'}, {transform:`translateY(${dy - 74}px)`, offset:.72, easing:'cubic-bezier(.6,0,.9,.6)'}, {transform:`translateY(${dy}px)`}], o);
  b.animate([{transform:'none', opacity:1}, {transform:'scale(1.12,.84)', offset:.16}, {transform:'scale(.9,1.1) rotate(16deg)', offset:.34}, {transform:'scale(.42) rotate(150deg)', opacity:1, offset:.84}, {transform:'scale(.2) rotate(205deg)', opacity:0}], o).onfinish = () => el.remove(); setTimeout(() => el.remove(), 900);
  for (let i = 0; i < 12; i++){ const p = document.createElement('i'), s = 5 + Math.random() * 9, vx = (Math.random() - .5) * 190, vy = -60 - Math.random() * 120; p.className = 'rw-gota'; p.style.cssText = `left:${r.left + r.width * (.3 + Math.random() * .4)}px;top:${r.top + r.height * .3}px;width:${s}px;height:${s}px;background:${i % 4 ? c : '#fff'}`; document.body.appendChild(p);
    p.animate(Array.from({length:7}, (_, j) => { const q = j / 6; return {transform:`translate(${vx * q}px,${vy * q * 1.9 + 210 * q * q}px) scale(${1 - q * .7})`, opacity:q < .7 ? 1 : (1 - q) / .3}; }), {duration:560 + Math.random() * 260, delay:90, fill:'both'}).onfinish = () => p.remove(); }
}
// la bebida sale volando del botón al vaso (o a la barra de abajo si estás en otra pantalla)
function flyFrom(btn, t){
  const glass = $('#glass'), on = glass && glass.getBoundingClientRect().bottom > 90; if (on) GL.add(t);
  if (RM) return;
  const r = (btn.querySelector('.dk-art') || btn).getBoundingClientRect(); let x, y;
  if (on && btn.classList.contains('rw-f')){ vueloRueda(r, glass.getBoundingClientRect(), t); return; }
  if (on){ const g = glass.getBoundingClientRect(); x = g.right - Math.min(142, g.width * .38) / 2 - 24; y = g.top + 60; }
  else { x = r.left + r.width / 2; y = r.top - 130; }
  const el = document.createElement('div'); el.className = 'fly'; el.innerHTML = rwArt(t); el.style.left = r.left + r.width / 2 - 26 + 'px'; el.style.top = r.top + r.height / 2 - 26 + 'px'; document.body.appendChild(el);
  const dx = x - r.left - r.width / 2, dy = y - r.top - r.height / 2;
  el.animate(on ? [{transform:'none', opacity:1}, {transform:`translate(${dx*.5}px,${dy*.62 - 60}px) scale(1.35) rotate(-22deg)`, opacity:1, offset:.55}, {transform:`translate(${dx}px,${dy}px) scale(.6) rotate(64deg)`, opacity:0}]
    : [{transform:'scale(.4)', opacity:0}, {transform:`translateY(${dy*.7}px) scale(1.5) rotate(-10deg)`, opacity:1, offset:.45}, {transform:`translateY(${dy}px) scale(1.7) rotate(6deg)`, opacity:0}], {duration:on ? 520 : 900, easing:'cubic-bezier(.3,.7,.4,1)'}).onfinish = () => el.remove();
}

// los desplegables se abren y se cierran llevando consigo lo de abajo
document.addEventListener('click', e => {
  const sm = e.target.closest?.('#view summary'), d = sm?.parentElement; if (!d || d.tagName !== 'DETAILS' || RM || !d.animate) return;
  const h0 = d.offsetHeight, was = d.open;
  requestAnimationFrame(() => {
    const dy = h0 - d.offsetHeight; if (d.open === was || !dy) return; holdAnim(320); slideBelow(d, dy, 280);
    if (dy < 0){ d.animate([{clipPath:`inset(0 0 ${-dy}px 0 round 14px)`}, {clipPath:'inset(0 0 0 0 round 14px)'}], {duration:280, easing:EASE});
      [...d.children].filter(k => k !== sm).forEach(k => k.animate([{opacity:0, transform:'translateY(-10px)'}, {opacity:1, transform:'none'}], {duration:260, easing:EASE})); }
  });
});

/* ================= TOAST / STAMP ================= */
// Tres huecos que no se pisan: lo tuyo con botón («Deshacer»), lo que hace la cuadrilla (agrupado) y lo demás.
// Se quitan deslizándolos hacia arriba. o.amigo = id de quien lo provoca.
const pals = {el:null, ids:[], n:0};
function toast(msg, action, o = {}){
  const box = $('#toasts'), kind = o.amigo ? 'pal' : action ? (action.ms ? 'act fijo' : 'act') : 'txt';
  if (kind === 'pal' && pals.el?.isConnected && !pals.el.classList.contains('out')){
    if (!pals.ids.includes(o.amigo)) pals.ids.push(o.amigo);
    const nm = pals.ids.map(i => person(i)?.name).filter(Boolean), sp = pals.el.firstChild;
    sp.textContent = nm.length > 1 ? `${nm.length > 3 ? `${nm.slice(0, 2).join(', ')} y ${nm.length - 2} más` : nm.slice(0, -1).join(', ') + ' y ' + nm[nm.length - 1]} andan liándola` : msg;
    if (sp.animate && !RM) sp.animate([{opacity:.2, transform:'translateY(6px)'}, {opacity:1, transform:'none'}], {duration:200, easing:EASE});
    pals.el.rearm(); return;
  }
  // un aviso nuevo solo sustituye al de su mismo hueco
  box.querySelectorAll('.' + (kind === 'act fijo' ? 'fijo' : kind) + (kind === 'act' ? ':not(.fijo)' : '')).forEach(x => x.remove());
  const t = document.createElement('div'); t.className = 'toast ' + kind;
  const s = document.createElement('span'); s.textContent = msg; t.appendChild(s);
  let tm = 0, y0 = null, dy = 0, t0 = 0; const life = action ? action.ms || 5000 : 3200;
  const bye = () => { const l = [...box.children].map(e => [e, e.getBoundingClientRect().top]); t.remove(); if (!RM) l.forEach(([e, y]) => { if (e !== t && e.animate){ const d = y - e.getBoundingClientRect().top; if (d) e.animate([{transform:`translateY(${d}px)`}, {transform:'none'}], {duration:220, easing:EASE}); } }); };
  const kill = () => { clearTimeout(tm); if (t.classList.contains('out')) return; t.classList.add('out'); setTimeout(bye, RM ? 0 : 220); };
  t.rearm = () => { clearTimeout(tm); tm = setTimeout(kill, life); };
  if (action){ const b = document.createElement('button'); b.textContent = action.label; b.onclick = () => { action.fn(); kill(); }; t.appendChild(b); }
  t.onpointerdown = e => { if (e.target.closest('button')) return; y0 = e.clientY; dy = 0; t0 = performance.now(); clearTimeout(tm); try { t.setPointerCapture(e.pointerId); } catch(x){} t.style.transition = 'none'; };
  t.onpointermove = e => { if (y0 == null) return; dy = e.clientY - y0; t.style.transform = `translateY(${dy < 0 ? dy : dy * .18}px)`; };
  t.onpointerup = t.onpointercancel = () => { if (y0 == null) return; y0 = null; const v = -dy / Math.max(1, performance.now() - t0);
    if (dy < -28 || (dy < -8 && v > .4)){ t.style.setProperty('--from', dy + 'px'); kill(); } else { t.style.transition = SPRING_BACK; t.style.transform = ''; t.rearm(); } };
  box.appendChild(t); if (kind === 'pal') Object.assign(pals, {el:t, ids:[o.amigo]});
  t.rearm();
}
function party(lv){
  if (RM) return; const w = document.createElement('div'); w.className = 'party-fx'; document.body.appendChild(w); const fx = sbFx(w), c = ['#FFD25E','#FF8A3D','#FF4FA3','#3DF2F5','#8CF5A8','#FFFFFF'];
  const W = innerWidth, H = innerHeight; fx.burst(0, H * .62, 40 + lv * 8, c, {dir:-1.05, spread:.9, speed:17}); fx.burst(W, H * .62, 40 + lv * 8, c, {dir:-2.09, spread:.9, speed:17}); vib([30, 40, 60]); GL.kick(6);
  setTimeout(() => { fx.stop(); w.remove(); }, 3200);
}
// el cartel espera a que se vaya la hoja que lo provocó: no se pisan
function stamp(txt, small, neon){
  clearTimeout(stamp._t); clearTimeout(stamp._w); const s = $('#stamp');
  const go = () => { s.hidden = false; s.innerHTML = `<div class="${neon ? 'neonst' : ''}"><small>${esc(small)}</small>${esc(txt)}</div>`; stamp._t = setTimeout(() => { s.hidden = true; }, 1550); };
  if (!RM && document.querySelector('.yendo')) stamp._w = setTimeout(go, 230); else go();
}

/* ================= ROUTER ================= */
const grIdle = () => !$('#groups').hidden && !document.querySelector('#groups input:focus') && ![...document.querySelectorAll('#groups input')].some(i => i.id !== 'grQ' && i.value);
// varios avisos seguidos de la base de datos = un solo repintado
let refT = 0;
function refresh(){ if (refT) return; refT = setTimeout(() => { refT = 0; if (!$('#who').hidden) renderWho(); if (!$('#app').hidden) softRender(); if (grIdle()) renderGroups(); fichAutoCheck(); endSplash(); }, 40); }
// repinta sin repetir las animaciones de entrada ni perder lo que tenías abierto o desplazado
const SCROLLERS = '.who-pick,.sb-row,.tbl-wrap,.gd-pages,.parts';
function softRender(){
  const left = holdUntil - performance.now();
  if (holdRender() || left > 0){ clearTimeout(softRender.t); softRender.t = setTimeout(softRender, left > 0 ? Math.min(left + 20, 1600) : 400); return; }
  quiet(true);
}
// tras una acción tuya: la portada tiene su propia escena; las demás pantallas no repiten su entrada
const repaint = () => view === 'mine' ? render() : quiet();
let quietly = false; // las gráficas no vuelven a crecer desde cero
function quiet(fromOthers){
  const v = $('#view'), key = e => e.textContent.replace(/\s+/g, ' ');
  const sc = [...v.querySelectorAll(SCROLLERS)].map(e => e.scrollLeft), op = [...v.querySelectorAll('details')].map(e => e.open), evs = new Set([...v.querySelectorAll('.ev')].map(key));
  quietly = true; try { render(); } finally { quietly = false; }
  v.querySelectorAll(SCROLLERS).forEach((e, i) => { if (sc[i]) e.scrollLeft = sc[i]; });
  v.querySelectorAll('details').forEach((e, i) => { if (op[i]) e.open = true; });
  if (v.getAnimations) v.getAnimations({subtree:true}).forEach(a => { const t = a.effect && a.effect.getComputedTiming(); if (t && Number.isFinite(t.endTime)) try { a.finish(); } catch(e){} });
  // lo recién llegado a la crónica sí se nota
  if (evs.size) [...v.querySelectorAll('.ev')].filter(e => !evs.has(key(e))).slice(0, 4).forEach(e => e.classList.add('entra'));
}
// no se repinta mientras tienes el dedo puesto en la pantalla
let pressing = false; const holdRender = () => pressing;
addEventListener('pointerdown', () => { pressing = true; clearTimeout(holdRender.t); holdRender.t = setTimeout(() => { pressing = false; }, 3000); }, true);
['pointerup','pointercancel'].forEach(n => addEventListener(n, () => { setTimeout(() => { pressing = false; }, 60); }, true));
let splashOn = true;
function endSplash(force){ if (!splashOn || (dbState === 'connecting' && !force)) return; splashOn = false; const s = document.getElementById('splash'); if (s){ s.classList.add('bye'); setTimeout(() => s.remove(), 700); } }
setTimeout(() => endSplash(true), 6000);
/* ================= NAVEGACIÓN =================
   Cuatro zonas abajo + el botón de pedir en el centro. Cada zona recuerda la última pantalla que miraste. */
const VIEWS = {
  mine:{n:'Mi barra', hub:'barra', theme:'gta', i:'<path d="M5 8h10v11a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2z"/><path d="M15 10h2a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2h-2"/><path d="M5 8a2.5 2.5 0 0 1 2.5-3 2.5 2.5 0 0 1 5 0A2.5 2.5 0 0 1 15 8"/>'},
  stats:{n:'Mis stats', hub:'barra', theme:'yot', i:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>'},
  group:{n:'El grupo', hub:'cuadrilla', theme:'mesa', i:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>'},
  top:{n:'El top', hub:'cuadrilla', theme:'mesa', i:'<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4"/>'},
  fotos:{n:'Snapmatic', hub:'snap', theme:'snap', i:'<path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13.5" r="3.5"/>'},
  tabernia:{n:'Tabernia', hub:'album', theme:'urbe', i:'<path d="M4 21V9l2-1V4h2v2h2V4h4v2h2V4h2v4l2 1v12z"/><path d="M10 21v-4a2 2 0 0 1 4 0v4"/>'},
  album:{n:'Álbum', hub:'album', theme:'album', i:'<rect x="3" y="5" width="11" height="15" rx="2"/><path d="M14 7.5l4.6 1.4a1.6 1.6 0 0 1 1.1 2l-3 9.6a1.6 1.6 0 0 1-2 1.1L11 20.6"/><path d="M6.5 15.5h4"/>'},
  comer:{n:'Comilonas', hub:'album', theme:'gastro', i:'<path d="M5 3v5a2.5 2.5 0 0 0 5 0V3M7.5 3v18"/><path d="M18 21V3c-2.4 1.3-3.8 3.9-3.8 7v4.2H18"/>'},
  casino:{n:'Casino', hub:'vicio', theme:'casino', i:'<rect x="3" y="3" width="13" height="13" rx="3"/><path d="M16 8h2a3 3 0 0 1 3 3v7a3 3 0 0 1-3 3h-7a3 3 0 0 1-3-3v-2"/><circle cx="7.5" cy="7.5" r=".9" fill="currentColor"/><circle cx="11.5" cy="11.5" r=".9" fill="currentColor"/>'},
  burdel:{n:'El Burdel', hub:'vicio', theme:'neon', i:'<path d="M12 20s-7.5-4.6-7.5-10A4 4 0 0 1 12 7.6 4 4 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z"/>'},
  banco:{n:'El Banco', hub:'vicio', theme:'bank', i:'<path d="M3 10l9-6 9 6"/><path d="M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 21h18M4 18h16"/>'}
};
const PIN_P = '<path d="M12 21s-7-6.2-7-11.4A7 7 0 0 1 19 9.6c0 5.2-7 11.4-7 11.4z"/><circle cx="12" cy="9.6" r="2.5"/>';
const VORDER = Object.keys(VIEWS), THEMES = [...new Set(Object.values(VIEWS).map(v => v.theme).filter(Boolean))];
const HUBS = {
  barra:{n:'La barra', i:VIEWS.mine.i},
  cuadrilla:{n:'Cuadrilla', i:'<circle cx="9" cy="8" r="3.2"/><path d="M3 20a6 6 0 0 1 12 0"/><circle cx="17" cy="9" r="2.6"/><path d="M15.5 14.2A5 5 0 0 1 21 19"/>'},
  snap:{n:'Snapmatic', i:VIEWS.fotos.i},
  album:{n:'Tabernia', i:VIEWS.tabernia.i}, // la zona de Tabernia: dentro van también el Álbum y Comilonas
  vicio:{n:'Vicio', i:'<path d="M12 21.5c3.900 0 6.700-2.800 6.700-6.700 0-4.100-2.900-6.100-4.100-10.300-2 1.900-3 4.100-2.800 6.500-1.100-.8-2-2.100-2.100-3.800C7 9.200 5.300 11.900 5.300 14.800c0 3.900 2.800 6.700 6.700 6.700z"/><path d="M12 21.5c-1.600 0-2.800-1.300-2.800-3 0-1.800 1.500-2.900 2.800-4.700 1.300 1.800 2.800 2.900 2.800 4.700 0 1.700-1.200 3-2.800 3z"/>'}
};
// el botón de Tabernia: una isla con su bar y la jarra en la azotea
const ISLA = `<svg class="hub-is" viewBox="0 0 48 46" aria-hidden="true"><ellipse cx="24" cy="37" rx="23" ry="8.500" fill="#2D9FE3"/><path d="M5 38.500c3-2 6-2 9 0M34 40c3-2 6-2 9 0" fill="none" stroke="#BDEBFF" stroke-width="1.500" stroke-linecap="round"/><ellipse cx="24" cy="35.500" rx="18.500" ry="6.500" fill="#FCE2A0"/><ellipse cx="24" cy="34" rx="16" ry="5.200" fill="#79D266"/><path d="M11 18l13 5.500V38L11 32.500z" fill="#FF9A4D"/><path d="M37 18l-13 5.500V38l13-5.500z" fill="#E0663A"/><path d="M11 18l13-5.500L37 18l-13 5.500z" fill="#FFF3DC"/><path d="M27.500 28.700l6-2.500v7.700l-6 2.500z" fill="#5A2A4A"/><path d="M9.500 25l14.500 6v-4l-13-5.500z" fill="#fff"/><path d="M9.500 25l3.600 1.500.9-3.800-3-1.200zM16.800 28l3.600 1.500.4-4-3.300-1.300z" fill="#E8384F"/><g class="hub-ja"><path d="M30 7.500h3.200a2 2 0 0 1 2 2V13a2 2 0 0 1-2 2H30" fill="none" stroke="#FFE7A8" stroke-width="2.200"/><path d="M17 5.500h13.500V17c0 3-13.500 3-13.500 0z" fill="#FFB21E"/><path d="M20 9v7.500M23.700 9.500V17M27.400 9v7.500" stroke="#FFDD7A" stroke-width="1.600" stroke-linecap="round"/><path d="M15.800 6.500a3 3 0 0 1 2.600-4.300A4 4 0 0 1 25 1.300a3.400 3.400 0 0 1 5.300 1.600 2.700 2.700 0 0 1 .7 4.300c-1 1-2.300.6-3 0-.6 1.400-2.600 1.600-3.600.4-1 1.800-3.400 1.800-4 0-1.200 1-3.700.9-4.600-1.100z" fill="#fff"/></g></svg>`;
const hubViews = h => VORDER.filter(v => VIEWS[v].hub === h);
const hubLast = {barra:'mine', cuadrilla:'group', snap:'fotos', album:'tabernia', vicio:'casino'};
const icoV = (d, sw = 2) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
function applyTheme(v){ const t = v && VIEWS[v]?.theme; THEMES.forEach(x => document.body.classList.toggle(x, x === t)); document.body.dataset.v = v || ''; }
function paintNav(){
  const hub = VIEWS[view].hub, nav = $('#tabs'), sub = $('#subnav');
  if (!nav.dataset.ok){
    nav.dataset.ok = 1;
    const b = h => `<button class="hub" data-hub="${h}">${icoV(HUBS[h].i)}<span>${HUBS[h].n}</span></button>`;
    nav.innerHTML = `<div class="hubs">${b('barra')}${b('cuadrilla')}<button class="fab" id="fab" aria-label="Snapmatic"><span class="fab-in"><img src="snap/logo.webp" alt=""><img src="snap/logo.webp" alt=""></span></button><button class="hub hub-tab" data-hub="album">${ISLA}<span>Tabernia</span></button>${b('vicio')}</div>`;
    nav.querySelectorAll('.hub').forEach(x => x.onclick = () => { const h = x.dataset.hub;
      // este botón lleva siempre a la ciudad, aunque estés en el Álbum o en Comilonas
      if (h === 'album' && view !== 'tabernia'){ vib(8); setView('tabernia', {arriba:true}); return; }
      if (VIEWS[view].hub === h) { scrollTo({top:0, behavior:RM ? 'auto' : 'smooth'}); return; } vib(8); setView(hubLast[h]); });
    nav.querySelector('.hub-tab').addEventListener('pointerdown', () => cargaCiudad().catch(() => {}), {once:true, passive:true}); // la ciudad empieza a bajar en cuanto tocas
    $('#fab').onclick = irSnap;
  }
  nav.querySelectorAll('.hub').forEach(x => { const on = x.dataset.hub === hub; x.classList.toggle('on', on); on ? x.setAttribute('aria-current', 'page') : x.removeAttribute('aria-current'); });
  { const f = $('#fab'), on = hub === 'snap'; f.classList.toggle('on', on); on ? f.setAttribute('aria-current', 'page') : f.removeAttribute('aria-current'); }
  const vs = hubViews(hub);
  if (sub.dataset.hub !== hub){
    sub.dataset.hub = hub;
    sub.innerHTML = `<i class="sub-ink" aria-hidden="true"></i>${vs.map(v => `<button class="tab" role="tab" data-v="${v}">${icoV(VIEWS[v].i)}<span>${VIEWS[v].n}</span></button>`).join('')}`;
    sub.querySelectorAll('.tab').forEach(t => t.onclick = () => { if (t.dataset.v === view){ scrollTo({top:0, behavior:RM ? 'auto' : 'smooth'}); return; } vib(6); setView(t.dataset.v); });
  }
  sub.style.setProperty('--n', vs.length); sub.style.setProperty('--at', vs.indexOf(view));
  sub.querySelectorAll('.tab').forEach(t => t.setAttribute('aria-selected', t.dataset.v === view));
  paintBadges();
}
// aviso de sobres sin abrir
function paintBadges(){
  const n = me ? (cartaState()?.todo.length || 0) : 0;
  document.querySelectorAll('.hub[data-hub="album"],.tab[data-v="album"]').forEach(e => n ? e.dataset.badge = n : delete e.dataset.badge);
}
const seenAt = {}; // por dónde ibas leyendo en cada pantalla (se olvida a los 10 minutos)
function setView(v, o = {}){ // o.arriba: entra por el principio aunque recordemos dónde estabas
  if (!VIEWS[v]) v = 'mine';
  const dir = Math.sign(VORDER.indexOf(v) - VORDER.indexOf(view)), same = v === view, elV = $('#view');
  if (!same){ seenAt[view] = [window.scrollY, Date.now()]; if (view === 'stats') statsPid = null; }
  const mem = seenAt[v], y = o.arriba || same || v === 'mine' || (v === 'stats' && statsPid) || !mem || Date.now() - mem[1] > 6e5 ? 0 : mem[0];
  const go = () => {
    const top0 = elV.getBoundingClientRect().top;
    view = v; hubLast[VIEWS[v].hub] = v;
    applyTheme(v); casinoForce = true; paintNav(); render(); window.scrollTo(0, y); guMira(); revisaAlto();
    // la pantalla que se va se queda donde la estabas mirando, en vez de saltar a su principio
    document.documentElement.style.setProperty('--vy', Math.round(top0 - elV.getBoundingClientRect().top) + 'px');
  };
  const root = document.documentElement;
  if (!same && !RM && document.startViewTransition && !$('#app').hidden && !document.hidden && splashOn === false){
    root.dataset.vt = dir < 0 ? 'back' : 'fwd';
    const t = document.startViewTransition(go);
    t.finished.finally(() => { if (setView.t === t) delete root.dataset.vt; }); setView.t = t; t.ready.catch(() => {});
    return t.finished.catch(() => {});
  }
  go(); elV.classList.remove('view'); void elV.offsetWidth; elV.classList.add('view'); return Promise.resolve();
}
function render(){
  const p = person(me);
  $('#meEmo').innerHTML = av(p);
  $('#meName').textContent = p?.name || 'Elige quién eres';
  $('#dbBanner').innerHTML = dbBannerHtml();
  const keep = {}; ['placeName','outTime'].forEach(id => { const e = document.getElementById(id); if (e && e.value) keep[id] = e.value; });
  const focused = document.activeElement && document.activeElement.id;
  ({mine:renderMine, stats:renderStats, group:renderGroup, top:renderTop, fotos:renderFotos, banco:renderBank, casino:() => renderCasino(casinoForce), tabernia:renderTabernia, comer:renderComer, album:renderAlbum, burdel:renderBurdel})[view]();
  casinoForce = false;
  Object.entries(keep).forEach(([id, v]) => { const e = document.getElementById(id); if (e) e.value = v; });
  if (focused && (focused === 'placeName' || focused === 'outTime')) document.getElementById(focused)?.focus({preventScroll:true});
  ecoPinta();
}
setInterval(() => {
  document.querySelectorAll('[data-since]').forEach(e => { e.textContent = clock(Date.now() - Number(e.dataset.since)); });
  document.querySelectorAll('[data-since-short]').forEach(e => { e.textContent = shortDur(Date.now() - Number(e.dataset.sinceShort)); });
  document.querySelectorAll('[data-close]').forEach(e => { const l = Number(e.dataset.close) - Date.now(); if (l <= 0 && !e.dataset.done){ e.dataset.done = 1; render(); } else e.textContent = shortDur(Math.max(0, l)); });
}, 1000);
const stepperHtml = (k, n, label, lockPlus) => `<div class="stepper" data-k="${k}">
  <button class="minus" data-k="${k}" aria-label="Quitar ${esc(label)}" ${n ? '' : 'disabled'}>−</button>
  <span class="val" aria-label="${n} esta noche">${n}</span>
  <button class="plus" data-k="${k}" aria-label="Añadir ${esc(label)}" ${lockPlus ? 'disabled' : ''}>+</button></div>`;

/* ================= LA CAÑA (líquido con física) =================
   Un solo lienzo sobre la portada. Cada bebida es una capa de su color; la superficie es una fila de muelles
   que se mueve al pedir, al arrastrar el dedo y al inclinar el móvil. Solo trabaja cuando se ve. */
const GL = (() => {
  const N = 26, h = new Float32Array(N), vel = new Float32Array(N);
  let cv = null, ctx = null, W = 0, H = 0, G = null, raf = 0, seen = true, io = null, frame = 0;
  let slope = 0, sv = 0, tilt = 0, drag = 0, shown = 0, sVel = 0, target = 0, layers = [], total = 0;
  let pour = null, drops = [], bubs = [], first = true, tip = null, ice = {}, esp = 1;
  const rnd = Math.random, clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const shape = () => { // vaso de caña, a la derecha de la portada
    const gh = Math.min(214, H - 104), top = H - gh - 43, w1 = Math.min(132, W * .335), w2 = w1 * .7, cx = W - w1 / 2 - 24;
    return {top, bot:top + gh, cx, w1, w2, gh, half:y => (w2 + (w1 - w2) * (1 - (y - top) / gh)) / 2};
  };
  const path = (c, g, k = 0) => { c.beginPath(); c.moveTo(g.cx - g.w1/2 + k, g.top); c.lineTo(g.cx + g.w1/2 - k, g.top); c.lineTo(g.cx + g.w2/2 - k, g.bot - 10); c.quadraticCurveTo(g.cx + g.w2/2 - k, g.bot - k, g.cx + g.w2/2 - 12, g.bot - k); c.lineTo(g.cx - g.w2/2 + 12, g.bot - k); c.quadraticCurveTo(g.cx - g.w2/2 + k, g.bot - k, g.cx - g.w2/2 + k, g.bot - 10); c.closePath(); };
  function setData(items, pts){
    layers = []; total = 0;
    items.forEach(it => { const d = DMAP[it.t]; if (!d) return; const v = VOL(it.t), l = layers[layers.length - 1]; if (l && l.t === it.t) l.p += v; else layers.push({t:it.t, p:v, c:LIQ[it.t]}); total += v; });
    target = Math.min(1.02, total / GLASS_MAX);
    if (first && dbState !== 'connecting'){ first = false; if (RM || !total) shown = target; else { shown = 0; kick(3); } }
  }
  function splash(at, power){ const i = Math.round(at * (N - 1)); for (let k = -2; k <= 2; k++) if (h[i + k] !== undefined) vel[i + k] += power * (1 - Math.abs(k) * .3); wake(); }
  function kick(p){ sv += (rnd() - .5) * .05 * p; for (let i = 0; i < N; i++) vel[i] += (rnd() - .5) * p; wake(); }
  function add(t){ const d = DMAP[t]; if (!d) return; pour = {c:t === 'agua' ? '#C4EDFF' : (LIQ[t] || [d.hi])[0], t:0, t2:t}; tip = {txt:d.pts ? '+' + fmtPts(d.pts) : WATER_TIT[waterI++ % WATER_TIT.length], t:0, c:d.hi, n:d.pts ? 60 : 96}; wake(); }
  function step(){
    const goal = clamp(tilt + drag, -.5, .5); sv += (goal - slope) * .035; sv *= .955; slope += sv; drag *= .86;
    sVel += (target - shown) * .012; sVel *= .86; if (!pour || pour.t > 9) shown += sVel;
    for (let i = 0; i < N; i++){ const l = h[i ? i - 1 : 0], r = h[i < N - 1 ? i + 1 : i]; vel[i] += (l + r - 2 * h[i]) * .22 - h[i] * .018; vel[i] *= .972; }
    for (let i = 0; i < N; i++) h[i] = clamp(h[i] + vel[i], -26, 26);
    if (pour && ++pour.t > 34) pour = null; else if (pour && pour.t > 7 && pour.t < 30) { splash(.42 + rnd() * .16, 1.5 + rnd() * 1.4); if (pour.t % 3 === 0 && G){ const y = surf(.5); drops.push({x:G.cx + (rnd() - .5) * 18, y, vx:(rnd() - .5) * 4.5, vy:-2.5 - rnd() * 4, r:1.4 + rnd() * 2.4, c:pour.c}); } }
    drops = drops.filter(d => (d.vy += .3, d.x += d.vx, d.y += d.vy, d.y < H + 10));
    if (shown > .03 && bubs.length < 22 && rnd() < .16) bubs.push({x:(rnd() - .5) * .82, y:1, r:.8 + rnd() * 2, s:.003 + rnd() * .005, w:rnd() * 6});
    bubs = bubs.filter(b => (b.y -= b.s / Math.max(.25, shown), b.y > 0));
    if (tip && ++tip.t > tip.n) tip = null;
    esp += (espuma() - esp) * .09; if (G) hielos(false);
  }
  const HIELO = {copa:1, agua:1}, espuma = () => { const l = layers[layers.length - 1]; return l && (HIELO[l.t] || l.t === 'refresco') ? 0 : 1; };
  // hielos: cada capa de copa o de agua lleva los suyos; los nuevos caen con el chorro y los de arriba asoman
  function hielos(pinta){
    const n = Math.max(total, .01), y0 = levelY(), vivos = {}; let acc = 0;
    layers.forEach((l, k) => { const a = acc / n, b = (acc + l.p) / n; acc += l.p; if (!HIELO[l.t]) return;
      const yb = g2y(a, y0), yt = g2y(b, y0), alto = yb - yt, top = k === layers.length - 1; if (alto < 5) return; const f = Math.max(1, Math.round(alto / 25)), z = clamp(alto / f * .92, 14, 23);
      for (let r = 0; r < f; r++) for (let c = 0, m = (l.t === 'agua' ? 2 : 3) + (f - 1 - r + k) % 2; c < m; c++){
        const id = k + '_' + r + '_' + c, q = Math.sin((k * 7 + r * 13 + c * 29 + 3) * 12.98) * 43758.5, s = q - Math.floor(q); let e = ice[id]; vivos[id] = 1; const u = (c + .5) / m + (s - .5) * .1, arriba = top && r === f - 1;
        const ty = arriba ? surf(clamp(u, 0, 1)) - z * (.02 + s * .2) : yb - alto * (r + .5) / f + (s - .5) * 5;
        if (!e) e = ice[id] = {o:pour && HIELO[pour.t2] && !RM ? -(ty - G.top + 40 + c * 17 + s * 26) : 0, v:0, g:(s - .5) * 1.5, w:0};
        if (!pinta){ if (e.o < 0){ e.v += .62; e.o += e.v; e.w = e.v * .012 * (s > .5 ? 1 : -1); if (e.o >= 0){ if (e.v > 2.4){ const p = Math.round(u * (N - 1)); vel[clamp(p, 0, N - 1)] += e.v * .45; } e.o = 0; e.v = 0; } } e.g += e.w; e.w *= .93; continue; }
        const y = ty + e.o, hw = G.half(clamp(y, G.top, G.bot)) - z * .56, x = G.cx + clamp((u - .5) * 2 * hw * 1.06, -hw, hw) + Math.sin(frame * .03 + s * 9) * 1.1, tam = z * (.88 + s * .2);
        cubo(x, y + Math.sin(frame * .04 + s * 20) * .9, tam, e.g + Math.sin(frame * .025 + s * 7) * .07 - slope * .7);
      } });
    if (!pinta) for (const id in ice) if (!vivos[id]) delete ice[id];
  }
  const g2y = (a, y0) => G.bot + (y0 - 4 - G.bot) * a, cayendo = () => Object.values(ice).some(e => e.o < 0);
  function cubo(x, y, z, a){
    const r = z / 2, R = z * .24; ctx.save(); ctx.translate(x, y); ctx.rotate(a);
    ctx.beginPath(); ctx.roundRect(-r, -r, z, z, R); const g = ctx.createLinearGradient(-r, -r, r, r); g.addColorStop(0, 'rgba(255,255,255,.94)'); g.addColorStop(.45, 'rgba(214,241,255,.62)'); g.addColorStop(1, 'rgba(150,209,246,.5)'); ctx.fillStyle = g; ctx.fill();
    ctx.lineWidth = 1.5; ctx.strokeStyle = 'rgba(255,255,255,.96)'; ctx.stroke();
    ctx.beginPath(); ctx.roundRect(-r * .5, -r * .5, z * .5, z * .5, R * .6); ctx.fillStyle = 'rgba(255,255,255,.34)'; ctx.fill();
    ctx.lineCap = 'round'; ctx.lineWidth = 2; ctx.strokeStyle = '#fff'; ctx.beginPath(); ctx.moveTo(-r * .62, r * .1); ctx.lineTo(-r * .62, -r * .62); ctx.lineTo(r * .05, -r * .62); ctx.stroke(); ctx.restore();
  }
  const levelY = () => G.bot - 5 - clamp(shown, 0, 1) * (G.gh - 26);
  const surf = u => { const f = u * (N - 1), i = Math.floor(f), a = h[i], b = h[Math.min(N - 1, i + 1)]; return levelY() + a + (b - a) * (f - i) - slope * (u - .5) * G.w1 * (shown > .02 ? 1 : 0); };
  function draw(){
    ctx.clearRect(0, 0, W, H); const g = G, on = shown > .004;
    path(ctx, g); ctx.fillStyle = 'rgba(14,6,34,.42)'; ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.05)'; ctx.fill();
    ctx.save(); path(ctx, g, 3); ctx.clip();
    if (on){
      const y0 = levelY(), x0 = g.cx - g.w1/2, amb = i => Math.sin(frame * .045 + i * .7) * .9;
      ctx.beginPath(); for (let i = 0; i < N; i++){ const u = i / (N - 1); ctx.lineTo(x0 + u * g.w1, surf(u) + amb(i)); } ctx.lineTo(x0 + g.w1, g.bot + 4); ctx.lineTo(x0, g.bot + 4); ctx.closePath();
      const gr = ctx.createLinearGradient(g.cx, g.bot, g.cx + slope * 46, y0 - 4); let acc = 0; const n = Math.max(total, .01);
      layers.forEach(l => { const a = acc / n, b = (acc + l.p) / n, m = Math.min(.03, (b - a) / 3); gr.addColorStop(clamp(a + m, 0, 1), l.c[1]); gr.addColorStop(clamp(b - m, 0, 1), l.c[0]); acc += l.p; });
      ctx.fillStyle = gr; ctx.shadowColor = layers.length ? layers[layers.length - 1].c[0] : 'transparent'; ctx.shadowBlur = 0; ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,.55)'; bubs.forEach(b => { const y = y0 + (g.bot - y0) * b.y, x = g.cx + b.x * g.half(y) * 1.7 * .55 + Math.sin(frame * .06 + b.w) * 2; ctx.globalAlpha = Math.min(1, (1 - b.y) * 4) * .7; ctx.beginPath(); ctx.arc(x, y, b.r, 0, 7); ctx.fill(); }); ctx.globalAlpha = 1;
      // espuma
      const th = (7 + 8 * Math.min(1, shown * 3)) * esp; if (esp > .97) hielos(true);
      if (esp > .04){ ctx.fillStyle = '#FFF6E0';
      ctx.beginPath(); for (let i = 0; i < N; i++){ const u = i / (N - 1); ctx.lineTo(x0 + u * g.w1, surf(u) + amb(i) + (3 + Math.sin(i * 1.9) * 2) * esp); } for (let i = N - 1; i >= 0; i--){ const u = i / (N - 1); ctx.lineTo(x0 + u * g.w1, surf(u) + amb(i) - th); } ctx.closePath(); ctx.fill();
      for (let i = 0; i <= 13; i++){ const u = i / 13, r = (5 + (i * 37 % 5)) * esp; ctx.beginPath(); ctx.arc(x0 + u * g.w1, surf(u) + amb(i) - th + 2, r, 0, 7); ctx.fill(); }
      ctx.fillStyle = 'rgba(214,170,96,.28)'; for (let i = 0; i < 9; i++){ const u = (i * .137 + .06) % 1; ctx.beginPath(); ctx.arc(x0 + u * g.w1, surf(u) - th * .4 + (i % 3) * 3, 1.2 + i % 3 * .6, 0, 7); ctx.fill(); } }
      if (esp <= .97){ ctx.beginPath(); for (let i = 0; i < N; i++){ const u = i / (N - 1); ctx.lineTo(x0 + u * g.w1, surf(u) + amb(i)); } ctx.lineWidth = 2.5; ctx.strokeStyle = `rgba(255,255,255,${.75 * (1 - esp)})`; ctx.stroke(); hielos(true); }
    }
    ctx.restore();
    // brillos y borde del cristal
    ctx.lineJoin = 'round'; path(ctx, g); ctx.strokeStyle = 'rgba(255,255,255,.78)'; ctx.lineWidth = 3; ctx.stroke();
    ctx.lineCap = 'round'; ctx.strokeStyle = 'rgba(255,255,255,.42)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(g.cx - g.w1/2 + 15, g.top + 22); ctx.lineTo(g.cx - g.w2/2 + 13, g.bot - 34); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,.16)'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(g.cx + g.w1/2 - 17, g.top + 16); ctx.lineTo(g.cx + g.w2/2 - 14, g.bot - 26); ctx.stroke();
    if (total >= GLASS_MAX && esp > .5){ ctx.fillStyle = '#FFF6E0'; [[-.5,26],[-.44,12],[.5,34],[.42,16]].forEach(([u, l], i) => { const x = g.cx + u * g.w1, y = g.top - 4, len = l + Math.sin(frame * .03 + i) * 3; ctx.beginPath(); ctx.roundRect(x - 6, y, 12, len, 6); ctx.fill(); });
      for (let i = 0; i <= 9; i++){ ctx.beginPath(); ctx.arc(g.cx - g.w1/2 + g.w1 * i / 9, g.top - 3 + Math.sin(frame * .05 + i) * 1.2, 8 + i * 7 % 5, 0, 7); ctx.fill(); } }
    if (pour){ const y1 = on ? surf(.5) : g.bot - 6, a = Math.min(1, pour.t / 7), z = Math.max(0, (pour.t - 24) / 10); ctx.fillStyle = pour.c; ctx.beginPath(); const yT = z * y1, yB = y1 * a; if (yB > yT) ctx.roundRect(g.cx - 5 + Math.sin(frame * .5) * .8, yT, 10 - z * 4, yB - yT, 5); ctx.fill(); }
    drops.forEach(d => { ctx.fillStyle = d.c; ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, 7); ctx.fill(); });
    if (tip){ const k = tip.t / tip.n, y = Math.max(34, g.top - 8 - 34 * (1 - Math.pow(1 - k, 3))); ctx.globalAlpha = k > .7 ? (1 - k) / .3 : Math.min(1, k * 8); ctx.font = `400 ${30 + 6 * Math.sin(Math.min(1, k * 6) * Math.PI)}px Anton, Impact, sans-serif`; ctx.textAlign = 'center'; ctx.lineWidth = 6; ctx.strokeStyle = '#05020F'; ctx.lineJoin = 'round'; ctx.strokeText(tip.txt, g.cx, y); ctx.fillStyle = '#FFE36B'; ctx.fillText(tip.txt, g.cx, y); ctx.globalAlpha = 1; }
  }
  const calm = () => !pour && !cayendo() && !tip && !drops.length && Math.abs(sv) < .0006 && Math.abs(target - shown) < .001 && vel.every(v => Math.abs(v) < .05);
  function loop(){ raf = 0; if (!cv || !cv.isConnected || !seen || document.hidden) return; 
    frame++; step(); if (!calm()) lively = performance.now(); draw();
    // en reposo va a 16 imágenes por segundo y a los 12 s se para del todo, para no gastar batería
    const q = performance.now() - lively; if (q < 400) raf = requestAnimationFrame(loop); else if (q < 12e3) raf = -setTimeout(loop, 60); }
  let lively = 0;
  const halt = () => { raf < 0 ? clearTimeout(-raf) : cancelAnimationFrame(raf); raf = 0; };
  function wake(){ if (RM){ shown = target; esp = espuma(); if (cv && ctx) draw(); return; } lively = performance.now(); if (raf < 0) halt(); if (!raf && cv) raf = requestAnimationFrame(loop); }
  function mount(c){
    cv = c; const b = cv.parentElement.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1);
    W = b.width; H = b.height; cv.width = W * d; cv.height = H * d; ctx = cv.getContext('2d'); ctx.setTransform(d, 0, 0, d, 0, 0); G = shape();
    if (io) io.disconnect(); io = new IntersectionObserver(e => { seen = e[0].isIntersecting; if (seen) wake(); }); io.observe(cv);
    draw(); halt(); wake();
    const host = cv.parentElement; let px = null;
    host.onpointerdown = e => { if (e.target.closest('button')) return; px = e.clientX; const r = cv.getBoundingClientRect(), x = e.clientX - r.left; if (Math.abs(x - G.cx) < G.w1 * .7) splash(clamp((x - G.cx) / G.w1 + .5, .08, .92), 9); askMotion(); };
    host.onpointermove = e => { if (px == null) return; drag = clamp(drag + (e.clientX - px) * -.02, -.8, .8); px = e.clientX; wake(); };
    host.onpointerup = host.onpointercancel = host.onpointerleave = () => { px = null; };
  }
  let motion = false;
  const onOri = e => { if (e.gamma == null) return; const u = (e.beta || 0) > 100 || (e.beta || 0) < -20 ? 0 : Math.tan(clamp(e.gamma, -28, 28) * Math.PI / 180); if (Math.abs(u - tilt) > .02){ tilt = u; wake(); } };
  function askMotion(){ if (motion || RM) return; motion = true; const D = window.DeviceOrientationEvent; if (!D) return; if (D.requestPermission) D.requestPermission().then(r => r === 'granted' && addEventListener('deviceorientation', onOri)).catch(() => {}); else addEventListener('deviceorientation', onOri); }
  if (!RM && window.DeviceOrientationEvent && !DeviceOrientationEvent.requestPermission){ motion = true; addEventListener('deviceorientation', onOri); }
  document.addEventListener('visibilitychange', () => { if (!document.hidden) wake(); });
  addEventListener('resize', () => { if (cv && cv.isConnected) mount(cv); });
  return {mount, setData, add, kick, wake};
})();

/* Cabecera de Mi barra al estilo pantalla de carga de Vice City: escena dibujada aquí, nada de logos oficiales */
const VC_SCENE = (() => {
  const palm = (x, y, h, lean, sc) => {
    const tx = x + lean, ty = y - h;
    const fr = [-172,-146,-118,-92,-64,-36,-8].map((a, i) => {
      const r = a * Math.PI / 180, len = (38 + (i % 3) * 7) * sc, droop = (Math.abs(Math.cos(r)) * 20 + 4) * sc;
      const ex = tx + Math.cos(r) * len, ey = ty + Math.sin(r) * len * .55 + droop;
      const mx = (tx + ex) / 2, my = (ty + ey) / 2 - 9 * sc, nx = -(ey - ty) / len, ny = (ex - tx) / len, w = 5.5 * sc;
      return `<path d="M${tx} ${ty} Q${mx + nx*w} ${my + ny*w} ${ex} ${ey} Q${mx - nx*w} ${my - ny*w} ${tx} ${ty}Z"/>`;
    }).join('');
    return `<path d="M${x} ${y} C${x + lean*.15} ${y - h*.45} ${x + lean*.6} ${y - h*.8} ${tx} ${ty}" fill="none" stroke="#090319" stroke-width="${6*sc}" stroke-linecap="round"/>${fr}<circle cx="${tx}" cy="${ty + 3*sc}" r="${4*sc}"/>`;
  };
  const blds = [[0,22,26],[24,14,40],[40,18,30],[60,10,52],[72,20,34],[95,12,24],[300,14,30],[316,10,58],[328,22,40],[352,12,48],[366,18,28],[386,14,36]];
  const sky = blds.map(([x,w,h]) => `<rect x="${x}" y="${152-h}" width="${w}" height="${h + 2}"/>`).join('');
  const lit = blds.flatMap(([x,w,h], i) => Array.from({length:Math.floor(h/9)}, (_, j) => (i + j) % 3 ? `<rect x="${x + 3 + (j % 2) * (w/2 - 1)}" y="${152 - h + 5 + j*8}" width="2.4" height="3"/>` : '')).join('');
  const starsSky = Array.from({length:26}, (_, i) => `<circle cx="${((i*137.5 + (i*i*31) % 57) % 400).toFixed(1)}" cy="${((i*i*17 + i*29) % 72 + 4)}" r="${i % 4 ? .7 : 1.2}"/>`).join('');
  const refl = [0,1,2,3,4,5].map(i => `<rect x="${262 - 50 + i*8}" y="${156 + i*8}" width="${100 - i*16}" height="${2.4 - i*.25}" rx="1.2"/>`).join('');
  return `<svg class="scene" viewBox="0 0 400 302" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs>
      <linearGradient id="vcSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0D0A3A"/><stop offset=".3" stop-color="#36198A"/><stop offset=".52" stop-color="#B01F8F"/><stop offset=".63" stop-color="#FF4F7E"/><stop offset=".72" stop-color="#FF9A3D"/></linearGradient>
      <linearGradient id="vcSun" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFEF85"/><stop offset=".55" stop-color="#FF9A3D"/><stop offset="1" stop-color="#FF3D8B"/></linearGradient>
      <linearGradient id="vcSea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8C2A8E"/><stop offset=".3" stop-color="#4E1E80"/><stop offset=".72" stop-color="#26105A"/></linearGradient>
      <mask id="vcCut"><rect width="400" height="215" fill="#fff"/><g fill="#000">${[[112,1.6],[121,2.4],[129,3.2],[136,4],[143,4.8]].map(([y,h]) => `<rect x="0" y="${y}" width="400" height="${h}"/>`).join('')}</g></mask>
    </defs>
    <rect width="400" height="215" fill="url(#vcSky)"/>
    <g fill="#fff" opacity=".75">${starsSky}</g>
    <circle cx="262" cy="112" r="56" fill="url(#vcSun)" mask="url(#vcCut)"/>
    <g fill="#1A0A3E">${sky}</g><g fill="#FFC27A" opacity=".75">${lit}</g>
    <rect y="151" width="400" height="151" fill="url(#vcSea)"/>
    <rect y="150.5" width="400" height="1.2" fill="#FF9AC8" opacity=".7"/>
    <g fill="#FF9A5A" opacity=".55">${refl}</g>
    <g fill="#090319">${palm(14, 156, 92, -4, .8)}${palm(388, 156, 104, -18, .95)}</g>
  </svg>`;
})();
/* ================= MI BARRA ================= */
const VC_STAR = '<svg viewBox="0 0 24 24"><path d="M12 2.4l2.9 6.2 6.7.7-5 4.6 1.4 6.6L12 17.2l-6 3.3 1.4-6.6-5-4.6 6.7-.7z" stroke-width="1.7" stroke-linejoin="round"/></svg>';
const VC_WANTED = [0,1,1,2,3,4,5,5]; // estrellas de búsqueda por nivel de pedo
let logAll = false, lastPts = null;
const dryStreak = list => { let n = 0; for (let i = list.length - 1; i >= 0 && list[i].t !== 'agua'; i--) if (!SIN[list[i].t]) n++; return n; };
const WATER_NAG = n => [`${n} seguidas sin agua. Tu yo de mañana te está mirando mal.`, `${n} sin una gota de agua. El hígado ha puesto una queja.`, `Llevas ${n} del tirón. Un agüita y vuelves más fuerte.`][n % 3];
// cifra que sube o baja hasta su valor, en vez de saltar
function countTo(el, from, to, ms = 700){
  if (!el || RM || from == null || from === to){ if (el) el.textContent = fmtPts(to); return; }
  const t0 = performance.now(); (function f(t){ const k = Math.min(1, (t - t0) / ms), e = 1 - Math.pow(1 - k, 3); el.textContent = fmtPts(k === 1 ? to : Math.round((from + (to - from) * e) * 2) / 2); if (k < 1 && el.isConnected) requestAnimationFrame(f); })(t0);
}
const CHEV = '<svg class="chv" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>';
/* ================= SUBIR DE NIVEL =================
   La Jarra entra en escena según lo que lleve encima, el nombre cae letra a letra y al acabar se va a su sitio en la portada.
   niveles/<n>.webp, uno por cada LEVELS. Un toque la cierra. */
const NV_C = ['#9FB3C8', '#FFB547', '#FFD25E', '#FF8A3D', '#FF4FA3', '#B57BFF', '#42E8FF', '#FFD65A'];
const NV_L = ['', 'La noche es joven. Tú, menos.', 'Ya te ríes de cosas que no tienen gracia.', 'Empiezas a querer a todo el mundo.', 'Vas a contar lo de tu ex. Otra vez.', 'Pide agua. Ahora. Y suelta la farola.', 'Mañana habrá testigos. Bebe agua.', 'Tienes placa en la barra. Y un vaso de agua esperando.'];
const nvImg = lv => `<img src="niveles/${lv}.webp" alt="" draggable="false">`;
// cómo entra cada una y el gesto que se le queda
const NV_IN = {
  def:[{transform:'translateY(115%) scale(.8,1.15)', opacity:1}, {transform:'translateY(-17%) scale(.95,1.07)', offset:.48, easing:'cubic-bezier(.5,0,.9,.5)'}, {transform:'translateY(0) scale(1.16,.82)', offset:.72, easing:'ease-out'}, {transform:'translateY(-4%) scale(.97,1.04)', offset:.86}, {transform:'none', opacity:1}],
  5:[{transform:'translateX(-120%) rotate(-24deg)'}, {transform:'translateX(-52%) rotate(17deg)', offset:.34, easing:'ease-in-out'}, {transform:'translateX(13%) rotate(-19deg)', offset:.66, easing:'ease-in-out'}, {transform:'translateX(-4%) rotate(8deg)', offset:.85, easing:'ease-in-out'}, {transform:'none'}],
  6:[{transform:'translate(6%,-34%) rotate(88deg)', opacity:0}, {transform:'translate(5%,-30%) rotate(82deg)', opacity:1, offset:.14, easing:'ease-in-out'}, {transform:'translate(4%,-28%) rotate(96deg)', offset:.36, easing:'cubic-bezier(.7,0,1,.6)'}, {transform:'translateY(0) rotate(-7deg) scale(1.08,.9)', offset:.68, easing:'ease-out'}, {transform:'translateY(-5%) rotate(3deg)', offset:.83}, {transform:'none', opacity:1}],
  7:[{transform:'translateY(-150%) scale(.9)'}, {transform:'translateY(0) scale(1.12,.86)', offset:.55, easing:'ease-out'}, {transform:'translateY(-5%) scale(.97,1.04)', offset:.75}, {transform:'none'}]
};
const NV_LOOP = {1:[0, -7, 0, 7, 0], 2:[0, -10, 0, 10, 0], 3:[0, -5, 0, 5, 0], 4:[0, 11, -4, 9, 0], 5:[0, 8, -3, 6, 0], 6:[0, 1.5, 0, -1, 0], 7:[0, -2, 0, 2, 0]};
function nivelUp(lv){
  document.querySelector('.nv')?.remove();
  if (document.querySelector('.yendo') && !RM){ setTimeout(() => nivelUp(lv), 230); return; }
  const c = NV_C[lv], words = LEVELS[lv][1].toUpperCase().split(' '), max = Math.max(...words.map(w => w.length), 6), n = VC_WANTED[lv] ?? 5, w = document.createElement('div'); w.className = 'nv nv-' + lv; w.style.setProperty('--c', c); w.setAttribute('role', 'status');
  w.innerHTML = `<i class="nv-bg"></i><div class="nv-in"><div class="nv-m"><i class="nv-ray"></i><i class="nv-on"></i><i class="nv-sh"></i><span class="nv-a"><span class="nv-b">${nvImg(lv)}</span></span></div>
    <small>Nuevo nivel</small><div class="nv-t" style="--n:${max}" aria-label="${esc(LEVELS[lv][1])}">${words.map(x => `<span aria-hidden="true">${[...x].map(l => `<b>${esc(l)}</b>`).join('')}</span>`).join('')}</div>
    <div class="nv-s" aria-hidden="true">${Array.from({length:5}, (_, i) => `<i class="${i < n ? 'on' : ''}">${VC_STAR}</i>`).join('')}</div><p>${NV_L[lv]}</p></div>`;
  document.body.appendChild(w); let done = false; const q = s => w.querySelector(s), T = [], later = (f, ms) => T.push(setTimeout(() => { if (!done) f(); }, ms));
  const bye = () => { if (done) return; done = true; T.forEach(clearTimeout); w.style.pointerEvents = 'none'; if (RM){ w.remove(); return; }
    const m = q('.nv-b'), h = document.querySelector('.bh-mas'), r = m.getBoundingClientRect(), z = h && h.getBoundingClientRect(), va = z && z.top > 40 && z.bottom < innerHeight;
    [...w.querySelectorAll('.nv-bg,.nv-ray,.nv-sh,.nv-on,small,.nv-t,.nv-s,p')].forEach(e => e.animate([{opacity:getComputedStyle(e).opacity}, {opacity:0}], {duration:230, easing:'ease-in', fill:'forwards'}));
    q('.nv-a').getAnimations().forEach(a => a.cancel()); if (va) h.style.opacity = 0;
    const a = m.animate(va ? [{transform:'none', easing:'cubic-bezier(.5,0,.6,1)'}, {transform:`translate(${(z.left + z.width / 2 - r.left - r.width / 2).toFixed(1)}px,${(z.top + z.height / 2 - r.top - r.height / 2).toFixed(1)}px) scale(${(z.width / r.width).toFixed(3)})`}] : [{transform:'none', opacity:1}, {transform:'translateY(-30%) scale(.5)', opacity:0}], {duration:va ? 460 : 280, fill:'forwards'});
    const fin = () => { w.remove(); if (va){ h.style.opacity = ''; h.animate([{transform:'scale(1.16,.86)'}, {transform:'scale(.95,1.06)', offset:.5}, {transform:'none'}], {duration:300, easing:'ease-out'}); } }; a.onfinish = fin; setTimeout(fin, 700); };
  w.onclick = bye; if (RM){ later(bye, 2200); return; }
  holdAnim(1200); const an = (s, k, o) => (typeof s === 'string' ? [...w.querySelectorAll(s)] : [s]).map((e, i) => e.animate(k, {fill:'backwards', easing:EASE, ...o, delay:(o.delay || 0) + i * (o.st || 0)}));
  const din = {5:1050, 6:1000, 7:620}[lv] || 680, hit = Math.round(din * ({5:.66, 6:.68, 7:.55}[lv] || .72)), big = lv >= 6;
  an('.nv-bg', [{opacity:0}, {opacity:1}], {duration:220}); an('.nv-ray', [{opacity:0, transform:'scale(.2) rotate(-40deg)'}, {opacity:1, transform:'none'}], {duration:620, delay:hit - 60});
  an('.nv-a', NV_IN[lv] || NV_IN.def, {duration:din, easing:lv === 7 ? 'cubic-bezier(.6,0,.9,.7)' : 'cubic-bezier(.2,.7,.4,1)'}); an('.nv-sh', [{transform:'scale(.2)', opacity:0}, {transform:'none', opacity:1}], {duration:240, delay:hit - 120});
  later(() => { // golpe contra el suelo: onda, temblor y confeti
    an('.nv-on', [{transform:'scale(.15)', opacity:1}, {transform:'scale(1)', opacity:0}], {duration:640, easing:'cubic-bezier(.15,.7,.3,1)', fill:'none'}); const d = big ? 9 : 4;
    q('.nv-in').animate([0, 1, -.7, .5, -.3, 0].map((k, i) => ({transform:`translate(${(i % 2 ? 1 : -1) * k * d * .5}px,${k * d}px)`})), {duration:big ? 420 : 280, easing:'linear'}); party(lv); vib(big ? [40, 30, 70] : [25, 20, 30]); }, hit);
  const L = [...w.querySelectorAll('.nv-t b')], t0 = hit - 60, st = Math.min(46, 460 / L.length);
  an('small', [{transform:'translateY(14px)', opacity:0, letterSpacing:'.7em'}, {transform:'none', opacity:1}], {duration:380, delay:t0 - 60});
  L.forEach((b, i) => b.animate([{transform:`translateY(-170%) rotate(${i % 2 ? 24 : -24}deg)`, opacity:0}, {transform:'translateY(9%) scale(1.1,.84)', opacity:1, offset:.6, easing:'ease-out'}, {transform:'translateY(-7%) scale(.97,1.05)', offset:.8}, {transform:'none', opacity:1}], {duration:470, delay:t0 + i * st, easing:'cubic-bezier(.5,0,.9,.6)', fill:'backwards'}));
  const t1 = t0 + L.length * st + 240; an('.nv-s i', [{transform:'scale(2.8) rotate(-60deg)', opacity:0}, {transform:'scale(.82) rotate(8deg)', opacity:1, offset:.62}, {transform:'none', opacity:1}], {duration:340, delay:t1, st:70}); an('p', [{transform:'translateY(12px)', opacity:0}, {transform:'none', opacity:1}], {duration:360, delay:t1 + 300});
  // gesto propio mientras se lee
  later(() => { const g = NV_LOOP[lv] || NV_LOOP[2], hop = lv === 3 || lv === 1 || lv === 2; q('.nv-b').animate(g.map((a, i) => ({transform:`rotate(${a}deg)${hop && i % 2 ? ' translateY(-5%)' : ''}`, easing:'ease-in-out'})), {duration:lv >= 5 ? 2100 : 1050, iterations:Infinity}); }, din);
  later(bye, t1 + (big ? 2300 : 1900));
}
// la barra de nivel sale siempre de donde estaba. Al subir de nivel hay escena: se llena, cae la estrella y entonces se anuncia
let levelUp = null, lastBar = null;
const heroSeen = () => { const g = $('#glass'); return !!g && g.getBoundingClientRect().bottom > 160; };
// La Jarra anda por la barra de progreso, dando saltitos
const anda = (a, b, ms, o = {}) => { const m = $('.bh-mas'); if (!m || !m.animate) return; const X = p => { m.style.setProperty('--p', p); return m.offsetLeft; }, x1 = X(b), x0 = X(a) - x1; X(b); if (Math.abs(x0) < 1) return; const n = 2 * Math.max(1, Math.round(ms / 230)); m.animate(Array.from({length:n + 1}, (_, i) => ({transform:`translate(${(x0 * (1 - i / n)).toFixed(1)}px,${i % 2 ? -9 : 0}px) rotate(${i % 2 ? (i % 4 === 1 ? 7 : -7) : 0}deg)`, easing:i % 2 ? 'ease-in' : 'ease-out'})), {duration:ms, fill:'backwards', ...o}); };
const barRun = (el, a, b, ms, o = {}) => el.animate([{transform:`scaleX(${a})`}, {transform:`scaleX(${b})`}], {duration:ms, easing:EASE, fill:'backwards', ...o});
function playBar(lv, progress){
  const was = lastBar, L = levelUp; levelUp = null; lastBar = {lv, progress, me, night:tonightKey()};
  const bar = $('.bh-prog .prog i'); if (!bar || RM || !bar.animate || !was || was.me !== me || was.night !== lastBar.night) return;
  if (!L){ const de = was.lv > lv ? 1 : was.progress; if (was.lv >= lv && de !== progress){ barRun(bar, de, progress, 620); anda(de, progress, 620); } return; }
  const nm = $('.bh-lv'), stars = [...document.querySelectorAll('.bh .vc-stars > span')], n0 = VC_WANTED[L.from] ?? 5, fresh = stars.slice(n0, VC_WANTED[L.to] ?? 5);
  const name = nm.textContent; nm.textContent = LEVELS[L.from][1]; fresh.forEach(e => { e.className = 'off'; });
  const goal = $('.bh-goal'), goalHtml = goal.innerHTML; goal.innerHTML = `Pasas a <b>${esc(LEVELS[L.to][1])}</b>`;
  const mas = $('.bh-mas'); if (mas) mas.innerHTML = nvImg(L.from); // la nueva no se enseña hasta la escena
  holdAnim(1500);
  const live = () => bar.isConnected, wait = ms => new Promise(ok => setTimeout(ok, ms));
  (async () => {
    barRun(bar, was.progress, 1, 420, {delay:260, fill:'both', easing:'cubic-bezier(.5,0,.3,1)'}); anda(was.progress, 1, 420, {delay:260, fill:'both'}); if (mas) mas.style.setProperty('--p', 1); await wait(680);
    if (live()){
      bar.parentElement.animate([{transform:'none', opacity:1}, {transform:'scale(1.04,2.1)', opacity:1, offset:.3}, {transform:'none', opacity:1}], {duration:300, easing:'ease-out'});
      fresh.forEach((e, i) => { e.className = 'on'; e.animate([{transform:'scale(3.2) rotate(-50deg)', opacity:0}, {transform:'scale(.8) rotate(6deg)', opacity:1, offset:.65}, {transform:'none', opacity:1}], {duration:380, delay:i * 90, easing:'cubic-bezier(.3,.7,.4,1)', fill:'backwards'}); });
      vib([10, 30, 20]);
    }
    await wait(fresh.length ? 300 : 120);
    if (live()){ nm.textContent = name; nm.animate([{transform:'skewX(-6deg) translateY(12px) scale(1.25)', opacity:0}, {transform:'skewX(-6deg)', opacity:1}], {duration:320, easing:'cubic-bezier(.2,1.4,.4,1)'}); }
    nivelUp(L.to); if (mas) setTimeout(() => { mas.innerHTML = nvImg(L.to); }, 400);
    if (live()){ bar.getAnimations().forEach(a => a.cancel()); goal.innerHTML = goalHtml; barRun(bar, 0, progress, 600, {delay:120}); if (mas){ mas.getAnimations().forEach(a => a.cancel()); mas.style.setProperty('--p', progress.toFixed(3)); } }
  })();
}
/* Las tres fachadas de la portada: el paseo marítimo de noche. Cada una es el botón de fichar en ese tipo de sitio */
const FACHA = (() => {
  const ne = (d, c, w = 2) => `<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${d}" stroke="${c}" stroke-width="${w * 3}" opacity=".28"/><path d="${d}" stroke="${c}" stroke-width="${w}"/><path d="${d}" stroke="#fff" stroke-width="${w * .38}" opacity=".9"/></g>`;
  const gr = (id, a, b) => `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`, luz = gr('fcL', '#FFF0B8', '#FF9A45');
  const toldo = (x, y, w, n, c) => Array.from({length:n}, (_, i) => { const a = w / n, X = x + i * a; return `<path d="M${X} ${y}h${a}v8a${a / 2} ${a / 2} 0 0 1-${a} 0z" fill="${i % 2 ? '#FFF6E6' : c}"/>`; }).join('');
  const svg = (d, b) => `<svg class="fa" viewBox="0 0 90 118" preserveAspectRatio="xMidYMax meet" aria-hidden="true"><defs>${luz}${d}</defs>${b}</svg>`;
  return {
    bar:svg(gr('fcB', '#FF7F8C', '#8E2C78') + gr('fcB2', '#FFB59A', '#E2597E'), `<path d="M20 45V37h9v-5h32v5h9v8z" fill="url(#fcB2)"/><rect x="5" y="44" width="80" height="74" fill="url(#fcB)"/><rect x="1" y="42" width="88" height="6" rx="1.5" fill="#FFC9A8"/>
      ${ne('M36 12h15v15a3 3 0 0 1-3 3h-9a3 3 0 0 1-3-3zM51 15h4a3 3 0 0 1 3 3v4a3 3 0 0 1-3 3h-4M36 12a4 4 0 0 1 2-6 5 5 0 0 1 9 0 4 4 0 0 1 4 6M41 17v8M46 17v8', '#FFC23D', 1.9)}
      <rect x="11" y="84" width="42" height="25" rx="1.5" fill="url(#fcL)"/><path d="M11 100h42" stroke="#7A3A2A" stroke-width="2.4"/><g fill="#7A3A2A"><path d="M16 99v-7l1.500-2v-3h2v3l1.500 2v7zM25 99v-5h5v5zM34 99v-8l1.300-2v-2h2v2l1.300 2v8zM43 99v-5h5v5z"/></g><path d="M32 84v25" stroke="#FFE3C2" stroke-width="1.6"/><rect x="59" y="83" width="19" height="35" rx="1.500" fill="#4B1548"/><rect x="62" y="87" width="13" height="16" rx="1" fill="url(#fcL)"/><circle cx="74" cy="108" r="1.300" fill="#FFD25E"/>
      ${toldo(4, 70, 82, 9, '#E8384F')}`),
    disco:svg(gr('fcD', '#8E6BFF', '#33207E') + gr('fcD2', '#B79CFF', '#4F2FA8') + gr('fcD3', '#FF8AE2', '#8A22B4'), `<g opacity=".2"><path d="M45 14L6-6h20z" fill="#3DF2F5"/><path d="M45 14L64-6h20z" fill="#FF4FA3"/></g><path d="M9 118V46a9 9 0 0 1 9-9h54a9 9 0 0 1 9 9v72z" fill="url(#fcD)"/><path d="M29 118V34a6 6 0 0 1 6-6h20a6 6 0 0 1 6 6v84z" fill="url(#fcD2)"/>
      <circle cx="45" cy="15" r="11.500" fill="#DCE4FF"/><path d="M45 3.500a11.500 11.500 0 0 1 0 23z" fill="#9AA6E8"/><g fill="none" stroke="#6D74C4" stroke-width=".9"><path d="M34 11h22M33.500 15h23M34 19h22M45 3.500v23M39 5c-3 6-3 14 0 20M51 5c3 6 3 14 0 20"/></g><circle cx="41" cy="10" r="2.200" fill="#fff"/><path d="M58 4l1 2.500 2.500 1-2.500 1-1 2.500-1-2.500-2.500-1 2.500-1zM30 18l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z" fill="#fff"/>
      ${ne('M16 76v36M23 76v36M67 76v36M74 76v36', '#3DF2F5', 1.8)}<path d="M33 118V92a12 12 0 0 1 24 0v26z" fill="url(#fcD3)"/>${ne('M33 117V92a12 12 0 0 1 24 0v25', '#FF4FA3', 1.8)}<path d="M41 118V97a4 4 0 0 1 8 0v21z" fill="#2A0D52"/><path d="M36 118l2-3h14l2 3z" fill="#E8384F"/>`),
    resto:svg(gr('fcR', '#43D6C6', '#17607F') + gr('fcR2', '#8DF0DC', '#2FA7AE'), `<path d="M18 45a27 13 0 0 1 54 0z" fill="url(#fcR2)"/><rect x="5" y="44" width="80" height="74" fill="url(#fcR)"/><rect x="1" y="42" width="88" height="6" rx="1.500" fill="#D5FFF0"/>
      ${ne('M29 27h32M32 25a13 13 0 0 1 26 0M45 12V9M20 8v7a3 3 0 0 0 6 0V8M23 8v20M70 28V8c-4 3-4.500 8-4 13h4', '#FF8A66', 1.9)}
      <g fill="url(#fcL)"><path d="M10 111V93a9 9 0 0 1 18 0v18zM62 111V93a9 9 0 0 1 18 0v18z"/></g><g fill="#1B4A5E"><path d="M13 103h12v1.800h-5V111h-2v-6.200h-5zM65 103h12v1.800h-5V111h-2v-6.200h-5z"/></g><path d="M34 118V94a11 11 0 0 1 22 0v24z" fill="#0E3A50"/><path d="M38 118V95a7 7 0 0 1 14 0v23z" fill="url(#fcL)"/><path d="M45 88v30" stroke="#0E3A50" stroke-width="1.800"/>${toldo(4, 70, 82, 9, '#FF6F59')}
      <path d="M5 118c-3-6-1-10 2-11 3 1 5 5 2 11zM81 118c-3-6-1-10 2-11 3 1 5 5 2 11z" fill="#4FBF6B"/>`)
  };
})();
const rotulo = k => ({bar:'Bar', disco:'Disco', resto:'Restaurante'})[k];
const calleHtml = am => `<div class="plz cielo" id="plz"><canvas class="plz-cv" aria-hidden="true"></canvas><div class="plz-base" role="group" aria-label="¿Dónde estás? Toca para fichar">${PZ_K.map((k, n) => `<button type="button" class="plz-s" data-t="${k}" style="--fc:${PLACES[k].hi};--i:${n}" aria-label="${PLACES[k].f}"><span class="plz-g">${FACHA[k]}<b>${rotulo(k)}</b>${am[k] ? `<span class="plz-am" aria-hidden="true">${am[k].slice(0, 3).map(p => `<i>${av(p)}</i>`).join('')}</span>` : ''}</span></button>`).join('')}</div>
  <div class="plz-pin" data-nodrag aria-hidden="true"><div class="plz-gota"><svg viewBox="0 0 56 70"><path d="M28 70C24 58 3 47 3 27a25 25 0 0 1 50 0C53 47 32 58 28 70Z"/></svg><span>${av(person(me))}</span><em>Fichar</em></div></div></div>`;
// la portada: arriba se ficha (o se ve dónde estás), abajo La Jarra y la barra, y a la derecha el vaso
function heroHtml(pts, lv, next, progress){
  const s = openSession(me), title = s ? (s.place || PLACES[s.t]?.n || 'De fiesta') : '¿Dónde estás?', fr = friendsInside(), am = {}; fr.forEach(([p, x]) => (am[x.t] = am[x.t] || []).push(p));
  const con = s ? people.filter(p => { const o = p.id !== me && openSession(p.id); return o && o.t === s.t && placeKey(o.place) === placeKey(s.place); }) : [];
  return `<section class="bh" aria-label="Tu noche">${VC_SCENE}<div class="bh-fade"></div>
    <canvas class="bh-cv" id="glass" role="img" aria-label="Tu vaso, lleno al ${Math.round(Math.min(1, volDe(mineTonight('nights')) / GLASS_MAX) * 100)}%. ${fmtPts(pts)} puntos"></canvas>
    <button class="bh-ti" id="whereBtn" style="--n:${Math.max(12, title.length)}" aria-label="${s ? `Estás en ${esc(title)}. Cambiar de sitio` : '¿Dónde estás? Fichar en un sitio'}"><b>${esc(title)}</b>${s ? '<span>Cambiar</span>' : ''}</button>
    <div class="bh-fi${s ? ' en' : ''}"${s ? ` style="--fc:${PLACES[s.t].hi}"` : ''}>${s ? `
      <button class="bh-ed" data-donde aria-label="Cambiar de sitio">${FACHA[s.t]}<b>${rotulo(s.t)}</b><span class="plz-gota" aria-hidden="true"><svg viewBox="0 0 56 70"><path d="M28 70C24 58 3 47 3 27a25 25 0 0 1 50 0C53 47 32 58 28 70Z"/></svg><span>${av(person(me))}</span></span>${con.length ? `<span class="plz-am" aria-label="Con ${esc(nombres(con))}">${con.slice(0, 3).map(p => `<i>${av(p)}</i>`).join('')}</span>` : ''}</button>
      <div class="bh-cl"><small><i class="pulse-dot"></i>Desde las ${fmtTime(s.ts)}</small><b data-since="${s.ts}">${clock(Date.now() - s.ts)}</b><button class="bh-out" id="fOut">Desfichar</button></div>` : calleHtml(am)}</div>
    <span class="bh-mas" aria-hidden="true" style="--p:${progress.toFixed(3)}">${nvImg(lv)}</span>
    <div class="bh-prog"><div class="prog" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(progress * 100)}"><i style="transform:scaleX(${progress.toFixed(3)})"></i></div>
      <div class="bh-pie"><b class="bh-lv">${esc(LEVELS[lv][1])}</b><span class="bh-goal">${next ? `<b>${fmtPts(next[0] - pts)}</b> ${next[0] - pts === 1 ? 'pt' : 'pts'} para <b>${esc(next[1])}</b>` : 'Nivel máximo. No hay más.'}</span></div></div></section>`;
}
/* ================= LA RUEDA DE BEBIDAS =================
   Las bebidas van de pie sobre el canto de una rueda. Arrastras, gira con inercia y la del centro manda.
   rw.pos es la posición (0 = cerveza, 1 = copa…), sin fin en los dos sentidos.
   RW_IMG: imágenes de bebidas/*.webp; la que falte usa el dibujo de siempre. */
const RW_IMG = Object.fromEntries([...DRINKS.map(d => d.k), 'agua'].map(k => [k, `bebidas/${k}.webp`]));
const RW_TXT = {cerveza:['Una cerveza', 'Otra cerveza'], copa:['Una copa', 'Otra copa'], chupito:['Un chupito', 'Otro chupito'], tinto:['Un tinto', 'Otro tinto'], vino:['Un vino', 'Otro vino'], otros:['Algo raro', 'Otra cosa rara'], refresco:['Un refresco', 'Otro refresco']};
const rw = {pos:null, v:0, tgt:0, raf:0, i:-1, el:null};
const rwArt = k => RW_IMG[k] ? `<img src="${RW_IMG[k]}" alt="" draggable="false" decoding="sync">` : DART[k];
const rwMod = i => ((Math.round(i) % DRINKS.length) + DRINKS.length) % DRINKS.length;
// solo se dibuja el trozo de rueda que se ve: radio 380 en una franja de 400 de ancho, con una marca cada 4,5° (la gorda, una por bebida)
const rwTicks = big => Array.from({length:27}, (_, i) => i - 13).filter(i => (i % 5 === 0) === big).map(i => { const t = i * 4.5 * Math.PI / 180, p = r => `${(200 + Math.sin(t) * r).toFixed(1)} ${(383 - Math.cos(t) * r).toFixed(1)}`; return `M${p(big ? 358 : 366)}L${p(375)}`; }).join('');
function ruedaHtml(cnt){
  if (rw.pos == null){ const l = allDrinks().filter(d => d.pid === me && d.t !== 'agua').pop(); rw.pos = rw.tgt = Math.max(0, DRINKS.findIndex(d => d.k === l?.t)); }
  return `<div class="rw" id="rw" tabindex="0" role="group" aria-label="Rueda de bebidas. Flechas izquierda y derecha para girarla">
    <div class="rw-st"><div class="rw-gl" aria-hidden="true">${DRINKS.map(d => `<i style="--c:${d.hi}"></i>`).join('')}</div>
      <div class="rw-w" aria-hidden="true"></div>
      <div class="rw-disc" aria-hidden="true"><svg viewBox="0 0 400 48"><circle class="r" cx="200" cy="383" r="380"/><g><path d="${rwTicks(false)}"/><path class="b" d="${rwTicks(true)}"/></g></svg></div>
      ${DRINKS.map((d, i) => `<button class="rw-i" data-rwi="${i}" tabindex="-1" style="--c:${d.hi}" aria-label="${esc(d.n)}, ${fmtPts(d.pts)} puntos"><i class="rw-sh"></i><span class="rw-a"><span class="rw-f">${rwArt(d.k)}</span></span></button>`).join('')}</div>
    <div class="rw-c"><button class="rw-less dk-less" aria-label="Quitar"><span>−</span></button><button class="rw-go dk-add"><span class="rw-gt"></span><em></em></button><span class="rw-n"><b data-val></b><small>hoy</small></span></div>
    <span class="rw-cnt" hidden>${DRINKS.map(d => cnt(d.k)).join()}</span></div>`;
}
function bindRueda(el){
  const R = el.querySelector('#rw'); if (!R) return; cancelAnimationFrame(rw.raf); rw.raf = 0; rw.el = R; rw.i = -1;
  const st = R.querySelector('.rw-st'), I = [...R.querySelectorAll('.rw-i')], A = I.map(b => b.querySelector('.rw-a')), G = [...R.querySelectorAll('.rw-gl i')], disc = R.querySelector('.rw-disc g'), word = R.querySelector('.rw-w'), go = R.querySelector('.rw-go'), less = R.querySelector('.rw-less'), nb = R.querySelector('.rw-n'), N = DRINKS.length, cnt = R.querySelector('.rw-cnt').textContent.split(',').map(Number);
  let W = st.clientWidth, lean = 0, drag = null, last = 0;
  // cada letra entra por su cuenta, por el lado hacia el que gira la rueda
  const say = (i, dir) => {
    const d = DRINKS[i], n = cnt[i]; R.style.setProperty('--c', d.hi);
    const old = word.lastElementChild, nw = document.createElement('span'); nw.className = 'rw-ww'; nw.style.setProperty('--n', d.n.length); nw.innerHTML = [...d.n.toUpperCase()].map(c => `<b>${c}</b>`).join('');
    [...word.children].slice(0, -1).forEach(x => x.remove()); word.appendChild(nw);
    if (dir && !RM){
      if (old){ [...old.children].forEach((b, j, l) => { b.getAnimations().forEach(a => a.finish()); b.animate([{transform:'none', opacity:1}, {transform:`translate(${-dir * 26}px,-46%) rotate(${-dir * 9}deg)`, opacity:0}], {duration:170, delay:(dir > 0 ? j : l.length - 1 - j) * 12, easing:'cubic-bezier(.5,0,.9,.5)', fill:'both'}); }); setTimeout(() => old.remove(), 300); }
      [...nw.children].forEach((b, j, l) => b.animate([{transform:`translate(${dir * 44}px,64%) rotate(${dir * 16}deg)`, opacity:0}, {opacity:1, offset:.45}, {transform:'none', opacity:1}], {duration:480, delay:50 + (dir > 0 ? j : l.length - 1 - j) * 26, easing:'cubic-bezier(.2,1.45,.35,1)', fill:'backwards'}));
    } else if (old) old.remove();
    go.dataset.k = less.dataset.k = d.k; go.querySelector('.rw-gt').textContent = RW_TXT[d.k][n ? 1 : 0]; const em = go.querySelector('em'); em.textContent = '+' + fmtPts(d.pts);
    if (dir && !RM) [go.querySelector('.rw-gt'), em].forEach((x, j) => x.animate([{transform:'translateY(70%)', opacity:0}, {transform:'none', opacity:1}], {duration:260, delay:j * 40, easing:EASE, fill:'backwards'}));
    go.setAttribute('aria-label', `Añadir ${d.n}, ${fmtPts(d.pts)} puntos. Llevas ${n}`); less.setAttribute('aria-label', `Quitar ${d.n}`);
    R.classList.toggle('con', n > 0); const b = nb.querySelector('b'); b.textContent = n; b.dataset.val = d.k; I.forEach((x, j) => x.setAttribute('aria-current', j === i));
  };
  const lay = () => {
    const step = 22.5, rad = W * .95; // los pies siguen el canto de la rueda
    I.forEach((b, i) => { let d = ((i - rw.pos) % N + N) % N; if (d > N / 2) d -= N; const a = Math.abs(d), t = d * step * Math.PI / 180, s = a < 1 ? 1 - .5 * (1 - Math.pow(1 - a, 1.6)) : Math.max(.3, .5 - (a - 1) * .16);
      b.style.transform = `translate3d(${(Math.sin(t) * rad).toFixed(1)}px,${((1 - Math.cos(t)) * rad).toFixed(1)}px,0) rotate(${(d * 20).toFixed(2)}deg) scale(${s.toFixed(3)})`; b.style.opacity = a > 1.55 ? Math.max(0, 1 - (a - 1.55) * 3).toFixed(2) : 1; b.style.zIndex = 20 - Math.round(a * 6); b.style.visibility = a > 1.95 ? 'hidden' : 'visible';
      A[i].style.transform = `rotate(${(lean * (1 - a * .35)).toFixed(2)}deg)`; G[i].style.opacity = Math.max(0, 1 - a).toFixed(3); G[i].style.visibility = a < 1 ? 'visible' : 'hidden'; });
    disc.setAttribute('transform', `rotate(${(-(rw.pos - Math.round(rw.pos)) * step).toFixed(2)} 200 383)`);
    const i = rwMod(rw.pos); if (i !== rw.i){ const p = rw.i; rw.i = i; if (p >= 0) vib(5); say(i, p < 0 ? 0 : (rw.v || rw.tgt - rw.pos) >= 0 ? 1 : -1); }
  };
  const run = now => { rw.raf = 0; if (!R.isConnected) return; const dt = Math.min(.032, (now - last) / 1000 || .016); last = now; const p0 = rw.pos;
    if (drag?.on){ rw.pos += (rw.tgt - rw.pos) * Math.min(1, dt * 26); rw.v = (rw.pos - p0) / dt; }
    else { rw.v += ((rw.tgt - rw.pos) * 120 - rw.v * 15.5) * dt; rw.pos += rw.v * dt; }
    const want = Math.max(-24, Math.min(24, rw.v * -4.2)); lean += (want - lean) * Math.min(1, dt * 11); // la bebida se inclina con el tirón y luego se asienta
    if (!drag?.on && Math.abs(rw.tgt - rw.pos) < .0015 && Math.abs(rw.v) < .02 && Math.abs(lean) < .08){ rw.pos = rw.tgt = rwMod(rw.tgt); rw.v = 0; lean = 0; lay(); return; }
    lay(); rw.raf = requestAnimationFrame(run); };
  const kick = () => { holdAnim(500); if (RM){ rw.pos = rw.tgt = rwMod(rw.tgt); rw.v = 0; lay(); return; } if (!rw.raf){ last = performance.now(); rw.raf = requestAnimationFrame(run); } };
  const to = d => { rw.tgt = Math.round(rw.tgt) + d; kick(); };
  if (Math.abs(rw.tgt - rw.pos) > .01) kick(); lay();
  st.onpointerdown = e => { if (e.button) return; W = st.clientWidth; drag = {x:e.clientX, y:e.clientY, p:rw.pos, on:false, lx:e.clientX, lt:performance.now(), v:0}; };
  st.onpointermove = e => { if (!drag) return; const dx = e.clientX - drag.x, now = performance.now(); if (!drag.on){ if (Math.abs(e.clientY - drag.y) > 12 && Math.abs(dx) < 12){ drag = null; return; } if (Math.abs(dx) < 7) return; drag.on = true; try { st.setPointerCapture(e.pointerId); } catch(x){} }
    drag.v = drag.v * .6 + (e.clientX - drag.lx) / Math.max(1, now - drag.lt) * .4; drag.lx = e.clientX; drag.lt = now; rw.tgt = drag.p - dx / (W * .42); kick(); };
  const up = () => { const g = drag; drag = null; if (!g?.on) return; st.dataset.moved = 1; setTimeout(() => delete st.dataset.moved, 60); const v = performance.now() - g.lt > 90 ? 0 : g.v, fl = -v * 1.05; rw.tgt = Math.round(rw.tgt + Math.max(-3, Math.min(3, fl))); if (rw.tgt === Math.round(g.p) && Math.abs(v) > .3) rw.tgt -= Math.sign(v); rw.v = -v * 1000 / (W * .42) * .6; kick(); };
  st.onpointerup = st.onpointercancel = up;
  const pon = () => { if (Math.abs(rw.tgt - rw.pos) > .4) return; const i = rwMod(rw.tgt), k = DRINKS[i].k; addDrink(k, I[i].querySelector('.rw-f')); ruedaPon(k); };
  I.forEach((b, i) => b.onclick = () => { if (st.dataset.moved) return; let d = ((i - Math.round(rw.tgt)) % N + N) % N; if (d > N / 2) d -= N; d ? to(d) : pon(); });
  go.onclick = pon; less.onclick = () => removeLast('nights', less.dataset.k);
  R.onkeydown = e => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft'){ e.preventDefault(); to(e.key === 'ArrowRight' ? 1 : -1); } };
}
// la que se ha ido al vaso deja hueco: onda de color por la rueda y otra igual que sube de un salto
function ruedaPon(k){
  const R = document.getElementById('rw'); if (!R || RM) return; const i = DRINKS.findIndex(d => d.k === k), b = R.querySelector(`[data-rwi="${i}"]`), st = R.querySelector('.rw-st'); holdAnim(900);
  b.querySelector('.rw-f').animate([{transform:'translateY(38%) scale(.2)', opacity:0}, {transform:'translateY(-13%) scale(.96,1.1)', opacity:1, offset:.5}, {transform:'translateY(3%) scale(1.07,.92)', offset:.72}, {transform:'translateY(-1%) scale(.985,1.02)', offset:.87}, {transform:'none', opacity:1}], {duration:620, delay:170, easing:'cubic-bezier(.3,.7,.4,1)', fill:'backwards'});
  b.querySelector('.rw-sh').animate([{transform:'scale(.2)', opacity:0}, {transform:'none', opacity:1}], {duration:380, delay:230, easing:EASE, fill:'backwards'});
  const o = document.createElement('i'); o.className = 'rw-onda'; st.appendChild(o); o.animate([{transform:'scale(.2)', opacity:.9}, {transform:'scale(1)', opacity:0}], {duration:720, easing:'cubic-bezier(.15,.7,.3,1)'}).onfinish = () => o.remove();
  R.querySelector('.rw-disc').animate([{transform:'translateY(0)'}, {transform:'translateY(7px)', offset:.2}, {transform:'translateY(-2px)', offset:.55}, {transform:'none'}], {duration:480, delay:330, easing:'ease-out'});
  const n = R.querySelector('.rw-n b'); n.animate([{transform:'translateY(90%)', opacity:0}, {transform:'translateY(-18%)', opacity:1, offset:.6}, {transform:'none'}], {duration:360, easing:'ease-out'});
}
/* ---- El hueco del momento: UNA sola tarjeta en la portada, la que toque ahora (dueño: ideas) ---- */
function momentoHtml(){ return momentoCard(); }
function bindMomento(el){ bindMomentoCard(el); }
/* ---- Piezas compartidas (cada una con su dueño; de momento, versión mínima) ---- */
const vueltaHtml = () => vueltaBtn(); // ideas: botón «Me voy a casa» / «Ya estoy en casa» (data-casa, enlazado por delegación)
const casaHtml = () => casaLineas(); // ideas: línea de quién va de camino, quién ha llegado y de quién no hay noticias
// ux: mi última visita cerrada (7 días) a un sitio sin nota mía, o null
const noNota = () => { try { return JSON.parse(store.get('ronda_nonota_' + me) || '[]'); } catch(e){ return []; } };
const faltaPuntuar = () => { const no = noNota(); return allFich().filter(s => s.pid === me && s.out && s.place && Date.now() - s.ts < 7 * 86400e3 && !no.includes(s.ts) && !myNota(s.t, s.place)).pop() || null; };
// ux: «Ahora no»: esa visita no vuelve a salir
function noPuntuar(s){ if (s) store.set('ronda_nonota_' + me, JSON.stringify([...noNota(), s.ts].slice(-40))); }
function abrirSobre(pack){ setView('album', {arriba:true}).then(() => { if (pack && view === 'album' && !document.querySelector('.al-view:not(.al-bye)')) sbOpen(pack); }); } // motion: va al Álbum y, al llegar, abre
function renderMine(){
  const el = $('#view');
  if (!person(me) && dbState === 'ok'){ el.innerHTML = `<div class="sec card"><p>No encontramos tu posavasos.</p><button class="btn" id="goWho">Elegir quién soy</button></div>`; $('#goWho').onclick = () => entra('quien'); return; }
  const key = tonightKey(), tonight = mineTonight('nights'), pts = ptsOf(tonight), lv = levelFor(pts), next = LEVELS[lv+1], prev = LEVELS[lv][0];
  const progress = next ? (pts - prev) / (next[0] - prev) : 1, cnt = k => tonight.filter(i => i.t === k).length;
  const recent = allDrinks().filter(d => d.pid === me).reverse().slice(0, logAll ? 25 : 4), more = allDrinks().filter(d => d.pid === me).length > 4;
  const dry = dryStreak(tonight), thirsty = dry >= 3 && pts >= 5, nAgua = cnt('agua');
  document.body.dataset.pedo = lv >= 7 ? 3 : lv >= 6 ? 2 : lv >= 5 ? 1 : 0;
  el.innerHTML = heroHtml(pts, lv, next, progress) + `${quedanHtml()}
    <div class="sec sec-dk"><div class="sec-h"><h2>¿Qué va a ser?</h2></div>
      ${ruedaHtml(cnt)}
      <div class="wt ${thirsty ? 'nag' : ''}"><span class="wt-art">${icoG('agua')}</span><div><b>${thirsty ? 'Toca agua' : 'Vaso de agua'}</b><span>${thirsty ? WATER_NAG(dry) : lv >= 6 ? 'Hoy no conduces tú. Ni el coche ni el patinete.' : WATER_SUB[nAgua] || `Van ${nAgua}. Esto ya es un balneario.`}</span></div>
        <span class="wt-b">${nAgua ? `<button class="dk-less" data-k="agua" aria-label="Quitar agua">−</button><b data-val="agua">${nAgua}</b>` : ''}<button class="wt-add" data-k="agua" aria-label="Añadir un vaso de agua">+</button></span></div>
    </div>
    ${momentoHtml()}
    ${fichHtml(key)}
    <div class="sec">
      <div class="sec-h"><h2>Tus últimas</h2><button class="seg" id="toStats">Mis stats</button></div>
      <div class="card" style="padding:4px 14px"><div class="log">
          ${recent.length ? recent.map(d => { const x = DMAP[d.t]; return `<div class="log-item"><span class="lg-art">${rwArt(d.t)}</span>
            <div><div style="font-weight:700">${esc(x.n)}</div><div class="when">${d.night === key ? 'Esta noche' : fmtNight(d.night)} · ${fmtTime(d.ts)}</div></div>
            <span class="p">${x.pts ? '+' + fmtPts(x.pts) : 'agua'}</span>
            <button class="del" data-n="${d.doc}" data-ts="${d.ts}" aria-label="Quitar ${esc(x.n)} de las ${fmtTime(d.ts)}">Quitar</button></div>`; }).join('')
          : '<p class="empty">La barra está seca. Pide algo, que para eso has venido.</p>'}</div></div>
      ${more ? `<button class="seg" id="logMore" style="justify-self:center">${logAll ? 'Ver menos' : 'Ver más'}</button>` : ''}
      <p class="night-note">${nightChip(key)}</p>
    </div>`;
  GL.setData(tonight, pts); GL.mount($('#glass'));
  if (lastPts !== pts) holdAnim(720); lastPts = pts; playBar(lv, progress);
  bindRueda(el);
  el.querySelectorAll('.wt-add').forEach(b => b.onclick = () => addDrink(b.dataset.k, el.querySelector('.wt-art') || b));
  el.querySelectorAll('.wt .dk-less').forEach(b => b.onclick = () => removeLast('nights', b.dataset.k));
  bindFich(el);
  bindMomento(el);
  const lm = $('#logMore'); if (lm) lm.onclick = () => { logAll = !logAll; softRender(); };
  $('#toStats').onclick = () => { statsPid = null; setView('stats', {arriba:true}); };
}
function bindFich(el){
  el.querySelectorAll('.del[data-n]').forEach(b => b.onclick = () => removeItem('nights', b.dataset.n, Number(b.dataset.ts)));
  el.querySelectorAll('[data-fts]').forEach(b => b.onclick = () => removeItem('fichajes', b.dataset.fn, Number(b.dataset.fts)));
  plaza(el.querySelector('#plz'), {onPick:k => askPlace(k)});
  el.querySelectorAll('[data-with]').forEach(b => b.onclick = () => joinFriend(b.dataset.with));
  el.querySelectorAll('#whereBtn,#fMove,[data-donde]').forEach(b => b.onclick = () => openDonde());
  el.querySelectorAll('[data-rate]').forEach(b => b.onclick = () => askRating(allFich().find(x => x.pid === me && x.ts === Number(b.dataset.rate))));
  const td = el.querySelector('[data-todos]'); if (td) td.onclick = () => openTodos();
  const sg = el.querySelector('[data-sigues]'); if (sg){ sg.onclick = () => sigues(openSession(me)); el.querySelector('[data-sigo]').onclick = () => { const x = openSession(me); if (!x || !canWrite()) return; sigoDentro(x); vib([20, 40, 30]); render(); toast('Oído. Aguantas hasta las 12 horas.'); }; }
  const fo = $('#fOut'); if (fo) fo.onclick = () => checkOut(Date.now());
  const fe = $('#fEdit'); if (fe) fe.onclick = openEditFich;
}
/* ---- El botón del centro: directo a Snapmatic; si ya estás, vuelve a la primera foto ---- */
function irSnap(){ vib(10); if (view !== 'fotos'){ SN.modo = 'feed'; SN.f = {t:'todo'}; SN.id = null; setView('fotos', {arriba:true}); return; } if (SN.modo === 'perfil') snCambia('feed'); else if (snM) snVe(0); }
function fichHtml(key){
  const s = openSession(me);
  const mineF = allFich().filter(x => x.pid === me && x.night === key);
  const done = mineF.filter(x => x.out).reverse();
  const tot = {bar:0, disco:0, resto:0}; mineF.forEach(x => tot[x.t] += sessDur(x));
  const body = s ? `${Date.now() - sessBase(s) > 8*3600e3 ? `<div class="warn">Llevas más de 8 horas fichado. Si se te olvidó desfichar, hazlo ya: a las 12 horas la app te desficha sola y te cuenta 5 horas.</div>` : ''}${vueltaHtml()}` : '';
  const list = done.length ? `<div class="card" style="padding:2px 16px">${done.map(x => `<div class="sess"><span class="dot" style="background:${PLACES[x.t].hi}">${svgI(x.t)}</span>
    <div><div style="font-weight:600">${PLACES[x.t].n}${x.place ? ' · ' + esc(x.place) : ''}</div><div class="when">${fmtTime(x.ts)} → ${fmtTime(x.out)}</div></div>
    <span class="d">${shortDur(sessDur(x))}</span>${(nn => nn ? `<button class="nota-chip" style="--nc:${notaColor(nn)}" data-rate="${x.ts}" aria-label="Nota ${nn}, cambiar">${nn}</button>` : `<button class="seg" data-rate="${x.ts}">Puntuar</button>`)(x.nota || myNota(x.t, x.place)?.nota)}<button class="cr-x" data-fn="${x.doc}" data-fts="${x.ts}" aria-label="Quitar ${esc(x.place || PLACES[x.t].n)}">×</button></div>`).join('')}</div>` : '';
  const totTxt = [tot.bar && `bar ${shortDur(tot.bar)}`, tot.disco && `disco ${shortDur(tot.disco)}`, tot.resto && `restaurante ${shortDur(tot.resto)}`].filter(Boolean).join(' · ');
  const last = lastSession();
  const edit = last ? `<button class="fix-fich" id="fEdit"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/></svg><span>${last.out ? `Corregir ${last.place ? esc(last.place) : 'mi último fichaje'} · ${fmtNight(last.night)}, ${shortDur(sessDur(last))}` : '¿Mal el nombre o la hora? Corrígelo'}</span></button>` : '';
  if (!body && !list && !edit) return '';
  return `<div class="sec"><div class="sec-h"><h2>${list ? 'Por dónde has pasado' : 'Tu fichaje'}</h2>${totTxt ? `<span class="eyebrow">Hoy: ${totTxt}</span>` : ''}</div>${body}${list}${edit}</div>`;
}
const lastSession = () => allFich().filter(x => x.pid === me && Date.now() - x.ts < 14 * 86400e3).sort((a, b) => b.ts - a.ts)[0];
function openEditFich(){
  const s = lastSession(); if (!s || !canWrite()) return;
  const P = PLACES[s.t]; const box = $('#rateModal'); box.hidden = false;
  const hm = t => { const d = new Date(t); return `${pad(d.getHours())}:${pad(d.getMinutes())}`; };
  const outGuess = s.out || Math.min(Date.now(), s.ts + 3 * 3600e3);
  box.innerHTML = `<div class="tcard rate-card edit-card">
    <div class="ttop"><span class="tstep">Modificar fichaje</span><button class="tskip" data-x>Cancelar</button></div>
    <div class="tbody">
      <div class="rate-ico" style="--fc:${P.hi}">${icoG(s.t)}</div>
      <h2>${esc(s.place || P.n)}</h2>
      <label class="ef-f ef-name"><span>Nombre del sitio</span><input class="txt" id="efName" maxlength="40" value="${esc(s.place || '')}" placeholder="¿Cómo se llama?"></label>
      ${ciuHtml(ciuDe(s))}
      ${s.out ? '<div class="hint">Ajusta las horas a lo que estuviste de verdad.</div>' : `<div class="dn-tipos ef-stay" role="group" aria-label="¿Sigues dentro?"><button type="button" data-stay="1" style="--fc:${P.hi}">Sigo dentro</button><button type="button" data-stay="0" style="--fc:${P.hi}">Ya me fui</button></div>`}
      <div class="ef-grid">
        <label class="ef-f"><span>Entré a las</span><input type="time" id="efIn" value="${hm(s.ts)}"></label>
        <label class="ef-f" data-salida><span>Salí a las</span><input type="time" id="efOut" value="${hm(outGuess)}"></label>
      </div>
      <div class="ef-quick" data-salida role="group" aria-label="Duración rápida"><span class="lbl">O dime cuánto estuviste</span>
        <div class="row" style="justify-content:center;gap:6px">${[1,2,3,4,5,6].map(h => `<button type="button" class="seg" data-h="${h}">${h} h</button>`).join('')}</div></div>
      <div class="ef-total" id="efTot"></div>
      <div class="err" id="efErr" role="alert"></div>
      <div class="row" style="justify-content:center"><button class="btn sm" id="efSave">Guardar</button>${s.out ? '<button class="btn sm ghost" id="efOpen">Sigo dentro</button>' : ''}</div>
    </div></div>`;
  const close = () => { shut(box); };
  let stay = !s.out, ciu = ciuDe(s); ciuActiva(box.querySelector('.ciu'), ciu, c => { ciu = c; });
  const calc = () => {
    const [ih, im] = $('#efIn').value.split(':').map(Number), [oh, om] = $('#efOut').value.split(':').map(Number);
    if ([ih, im].some(isNaN) || (!stay && [oh, om].some(isNaN))) return null;
    const a = new Date(s.ts); if ($('#efIn').value !== hm(s.ts)) a.setHours(ih, im, 0, 0); // si no la tocas, se queda con sus segundos
    if (a.getTime() - s.ts > 12 * 3600e3) a.setDate(a.getDate() - 1);
    if (s.ts - a.getTime() > 12 * 3600e3) a.setDate(a.getDate() + 1);
    if (stay) return [a.getTime(), null];
    const b = new Date(a); b.setHours(oh, om, 0, 0); if (b <= a) b.setDate(b.getDate() + 1);
    return [a.getTime(), b.getTime()];
  };
  const paint = () => { const r = calc(); const t = $('#efTot'); const e = $('#efErr'); e.textContent = '';
    box.querySelectorAll('[data-salida]').forEach(x => { x.hidden = stay; });
    box.querySelectorAll('[data-stay]').forEach(x => x.setAttribute('aria-pressed', String((x.dataset.stay === '1') === stay)));
    box.querySelector('.ef-grid').classList.toggle('una', stay);
    if (!r) { t.textContent = ''; return; }
    if (stay){ const l = Date.now() - r[0]; t.innerHTML = l >= 0 ? `Llevas <b>${fmtDur(l)}</b> dentro` : ''; if (l < 0) e.textContent = 'Esa hora aún no ha llegado.'; return; }
    t.innerHTML = `Total: <b>${fmtDur(r[1] - r[0])}</b> · de ${fmtTime(r[0])} a ${fmtTime(r[1])}`;
    if (r[1] > Date.now() + 60000) e.textContent = 'La hora de salida aún no ha llegado.'; };
  $('#efIn').oninput = $('#efOut').oninput = paint;
  box.querySelectorAll('[data-stay]').forEach(b => b.onclick = () => { stay = b.dataset.stay === '1'; if (!stay && !$('#efOut').dataset.ya){ $('#efOut').dataset.ya = 1; $('#efOut').value = hm(Date.now()); } paint(); });
  box.querySelectorAll('[data-h]').forEach(b => b.onclick = () => { const r = calc(); if (!r) return; $('#efOut').value = hm(Math.min(Date.now(), r[0] + Number(b.dataset.h) * 3600e3)); paint(); });
  box.querySelector('[data-x]').onclick = close;
  box.onclick = e => { if (e.target === box) close(); };
  $('#efSave').onclick = () => {
    const r = calc(); if (!r){ $('#efErr').textContent = 'Falta poner la hora.'; return; }
    const nm = $('#efName').value.trim().replace(/\s+/g, ' ').slice(0, 40);
    if (stay){
      if (r[0] > Date.now()){ $('#efErr').textContent = 'Esa hora aún no ha llegado.'; return; }
      if (!canWrite()) return;
      setFields(s, {ts:r[0], ...(Date.now() - r[0] > AUTO_PREG ? {ok:Date.now()} : {}), ciu, ...(nm ? {place:nm} : {})}); close(); render(); toast('Corregido. Sigues dentro.'); return;
    }
    if (r[1] > Date.now() + 60000){ $('#efErr').textContent = 'La hora de salida aún no ha llegado.'; return; }
    if (r[1] - r[0] < 60000){ $('#efErr').textContent = 'Tienes que haber estado al menos un minuto.'; return; }
    if (r[1] - r[0] > 20 * 3600e3){ $('#efErr').textContent = 'Más de 20 horas seguidas no cuela. Revisa las horas.'; return; }
    if (!canWrite()) return;
    setFields(s, {ts:r[0], out:r[1], edited:true, ciu, ...(nm ? {place:nm} : {})}); close(); render();
    toast(`Fichaje corregido: ${fmtDur(r[1] - r[0])} ${P.en}`);
  };
  const op = $('#efOpen'); if (op) op.onclick = () => { if (!canWrite()) return; sigoDentro(s); close(); render(); toast('Vale, sigues dentro. El reloj vuelve a correr.'); };
  paint();
}

/* ================= MIS STATS ================= */
function nightSummary(list){
  const alc = list.filter(d => d.t !== 'agua');
  const ts = alc.map(d => d.ts);
  return {pts:ptsOf(alc), n:alc.length, agua:list.length - alc.length, first:Math.min(...ts), last:Math.max(...ts),
    counts:Object.fromEntries(DRINKS.map(d => [d.k, alc.filter(x => x.t === d.k).length]))};
}
/* ================= MIS STATS: LA FICHA =================
   Una ficha de metal y esmalte en 3D lleva toda la historia: llega sellada, se desbloquea y va pasando por cada escena. No hay cortes: el color de la siguiente sale siempre de la ficha.
   Cada persona tiene su color, el de su careto, y su metal, que depende del nivel más alto al que ha llegado. */
const YO_P = {jarras:'#00785F #04302A #FFC53D #E2F6EA', botellin:'#BF530A #3B1504 #FFD84A #FFF0DC', chupitin:'#6A2BD9 #220A55 #FF8DB8 #F0E8FF', cubata:'#CF353B #4A0B1C #8DE6F7 #FFE9E4', cubito:'#2A4BDB #0B1653 #9BE8FF #E6EEFF', domingo:'#0E68C4 #062A5C #FFD02E #E3F1FF', limon:'#B0206F #41062A #FFE23D #FFE8F2', muerto:'#7B2FB5 #2A0B45 #FFCB45 #F4E9FC', pulpo:'#0A769D #04303F #FF9A90 #E0F4FA', resaca:'#4653C7 #151A52 #FFC4A0 #E9ECFF', tinta:'#B5337F #45103A #FFBE6B #FCE9F5', tintin:'#0A7A75 #053733 #FF8E84 #DFF6F3'};
const YO_M = [['Grafito', .34, .36, .42], ['Bronce', 1, .62, .4], ['Plata', .9, .93, 1], ['Oro', 1, .78, .36], ['Tornasol', 1, 1, 1]], yoMetal = lv => lv < 2 ? 0 : lv < 4 ? 1 : lv < 6 ? 2 : lv < 7 ? 3 : 4;
const yoPal = p => { const e = (p && p.emoji) || '', k = Object.keys(YO_P), [b, d, q, l] = (YO_P[e.slice(4)] || YO_P[k[hashStr((p && p.id) || '') % k.length]]).split(' '); return {b, d, p:q, l}; };
const yoRgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255), yoMix = (a, b, k) => { const x = yoRgb(a), y = yoRgb(b); return '#' + x.map((v, i) => Math.round((v + (y[i] - v) * k) * 255).toString(16).padStart(2, '0')).join(''); };
const Y = {pid:null, visto:false, pos:0};

/* ---- los números ---- */
function yoDatos(pid){
  const p = person(pid), all = allDrinks(), mine = all.filter(d => d.pid === pid), alc = mine.filter(d => d.t !== 'agua'), by = {}, gn = {}, fich = allFich().filter(s => s.pid === pid), bur = allBurdel().filter(d => d.pid === pid), isMe = pid === me;
  mine.forEach(d => (by[d.night] = by[d.night] || []).push(d)); all.filter(d => d.t !== 'agua').forEach(d => { const g = gn[d.night] = gn[d.night] || {}; g[d.pid] = (g[d.pid] || 0) + DMAP[d.t].pts; });
  const N = Object.entries(by).map(([k, l]) => ({k, ...nightSummary(l)})).filter(n => n.n > 0).sort((a, b) => a.k.localeCompare(b.k));
  N.forEach(n => { const g = Object.entries(gn[n.k] || {}).sort((a, b) => b[1] - a[1]); n.pos = g.findIndex(x => x[0] === pid) + 1; n.of = g.length; n.med = g.reduce((a, x) => a + x[1], 0) / (g.length || 1); n.lv = levelFor(n.pts); n.sit = [...new Set(fich.filter(s => s.night === n.k && s.place).map(s => s.place))]; n.bur = bur.filter(b => b.night === n.k).length; });
  const D = {pid, p, isMe, N, pts:ptsOf(alc), n:alc.length, pal:yoPal(p)}, max = f => N.reduce((a, n) => f(n) > (a ? f(a) : 0) ? n : a, null), PN = Object.values(gn).reduce((a, g) => a + Object.keys(g).length, 0) || 1; const best = max(n => n.pts); D.best = best ? N.indexOf(best) : 0; D.lv = best ? best.lv : 0;
  D.beb = DRINKS.map(d => ({k:d.k, n:alc.filter(x => x.t === d.k).length, g:all.filter(x => x.t === d.k).length / PN})).filter(d => d.n).sort((a, b) => b.n - a.n); D.agua = mine.length - alc.length; D.ra = resacaAgua(pid);
  // ritmo: bebidas entre horas de fiesta; cada noche dura lo que haya entre la primera y la última o lo fichado, y como mínimo una hora
  const PA = N.filter(n => n.n > 1), h = PA.reduce((a, n) => a + Math.max(1, (n.last - n.first) / 36e5, fich.filter(s => s.night === n.k).reduce((t, s) => t + sessDur(s), 0) / 36e5), 0); D.ritmo = h ? PA.reduce((a, n) => a + n.n, 0) / h : 0;
  D.hor = Array(24).fill(0); alc.forEach(d => { const t = new Date(d.ts); D.hor[((t.getHours() % 12) * 2 + (t.getMinutes() >= 30 ? 1 : 0)) % 24]++; }); D.punta = D.hor.indexOf(Math.max(...D.hor)); const noct = i => alc.filter(d => { const t = new Date(d.ts); return ((t.getHours() % 12) * 2 + (t.getMinutes() >= 30 ? 1 : 0)) % 24 === i; }); D.am = D.hor.map((_, i) => { const l = noct(i); return l.length ? l.filter(d => new Date(d.ts).getHours() < 12).length * 2 >= l.length : i < 12; });
  const lar = max(n => n.last - n.first), tar = alc.map(d => { const t = new Date(d.ts); return [d, ((t.getHours() - NIGHT_CUTOFF_H + 24) % 24) * 60 + t.getMinutes()]; }).sort((a, b) => b[1] - a[1])[0], di = fich.filter(s => s.t === 'disco').map(s => { const t = new Date(s.ts); return ((t.getHours() + 6) % 24) * 60 + t.getMinutes(); }); D.lar = lar && lar.last > lar.first ? lar : null; D.tar = tar && tar[0];
  D.disco = di.length ? (m => `${pad(Math.floor(m / 60) % 24)}:${pad(m % 60)}`)(Math.round(di.reduce((a, b) => a + b, 0) / di.length) + 1080) : null;
  D.sit = ['bar', 'disco', 'resto'].map(t => { const l = fich.filter(s => s.t === t), m = {}; l.filter(s => s.place).forEach(s => { const o = m[placeKey(s.place)] = m[placeKey(s.place)] || {n:s.place, h:0, v:0}; o.h += sessDur(s); o.v++; if (s.nota) o.nota = s.nota; }); return {t, v:l.length, h:l.reduce((a, s) => a + sessDur(s), 0), top:Object.values(m).sort((a, b) => b.h - a.h)}; }); D.hf = D.sit.reduce((a, s) => a + s.h, 0);
  const wins = N.filter(n => n.pos === 1 && n.of > 1).length, ses = [...fich].sort((a, b) => sessDur(b) - sessDur(a))[0], R = (k, img, ok, b, s, no) => ({k, img, ok:!!ok, b:ok ? b() : no, s:ok ? s() : 'Medalla sin desbloquear'}), mx = (k, a, z) => { const t = max(n => n.counts[k]); return R(k, `bebidas/${k}.webp`, t, () => `${plural(t.counts[k], a, z)} en una noche`, () => fmtNightLong(t.k), `Ni un solo ${k === 'chupito' ? 'chupito' : a}`); };
  const cb = k => bur.filter(d => d.t === k).length, bt = [cb('lio') && plural(cb('lio'), 'lío', 'líos'), cb('koito') && plural(cb('koito'), 'koito', 'koitos'), cb('asist') && plural(cb('asist'), 'asistencia', 'asistencias')].filter(Boolean).join(', ');
  D.rec = [R('gana', 'iconos/corona.webp', wins, () => `${isMe ? 'Has ganado' : 'Ha ganado'} ${plural(wins, 'noche', 'noches')}`, () => 'Primero del grupo en puntos', 'Todavía sin ganar una noche'), mx('cerveza', 'cerveza', 'cervezas'), R('larga', 'iconos/reloj.webp', D.lar, () => `${shortDur(lar.last - lar.first)} sin parar`, () => `${fmtNightLong(lar.k)}, de ${fmtTime(lar.first)} a ${fmtTime(lar.last)}`, 'Ninguna noche larga'), mx('copa', 'copa', 'copas'), R('tarde', 'iconos/luna.webp', D.tar, () => `La última, a las ${fmtTime(D.tar.ts)}`, () => `${DMAP[D.tar.t].n}, ${fmtNightLong(D.tar.night)}`, 'Sin última copa'), mx('chupito', 'chupito', 'chupitos'), R('sesion', `iconos/${ses ? ses.t : 'disco'}.webp`, ses, () => `${shortDur(sessDur(ses))} en ${ses.place || PLACES[ses.t].n.toLowerCase()}`, () => `Su fichaje más largo, ${fmtNightLong(ses.night)}`.replace('Su', isMe ? 'Tu' : 'Su'), 'Sin fichar en ningún sitio'), R('burdel', 'v', bur.length, () => `${bptsOf(bur)} puntos en El Burdel`, () => bt, 'Nada que contar en El Burdel')];
  D.sc = [0, ...(N.length ? [1, 2, 3] : []), ...(D.hf > 0 ? [4] : []), ...(N.length ? [5] : [])]; return D;
}

/* ---- la ficha: WebGL a pelo, un solo torno para la ficha, las fichas pequeñas y las medallas ---- */
const FG = (() => {
  let cv = null, gl = null, pr, U, buf = {}, T = new Map(), W = 1, H = 1, D = 1, roto = false;
  const VS = 'attribute vec3 p,n;attribute float k;uniform mat3 R;uniform vec3 T,O;uniform float S;uniform vec2 V;varying vec3 N,L;varying float K;void main(){vec3 q=R*p*S+T;float w=1.-(q.z-O.z)/1150.;vec2 s=O.xy+(q.xy-O.xy)/w;N=R*n;L=p;K=k;gl_Position=vec4(s.x*2./V.x-1.,1.-s.y*2./V.y,-q.z/3000.,1.);}';
  const FS = `precision highp float;varying vec3 N,L;varying float K;uniform vec3 M,E,F,B;uniform sampler2D A,Z;uniform float o,a,h,g,ir,tk;
  vec3 en(vec3 d){float y=-d.y;vec3 c=mix(B*.22,B*.75+.16,smoothstep(-.7,.8,y));c*=1.-.6*exp(-pow((y+.12)*4.5,2.));float k=dot(d,normalize(vec3(-.55,-.72,.42)));c+=smoothstep(.78,.9,k)*2.3;c+=smoothstep(.5,.62,d.x)*(1.-smoothstep(.74,.86,d.x))*smoothstep(-.7,-.2,y)*(1.-smoothstep(.35,.8,y))*1.15;c+=smoothstep(.86,.95,dot(d,normalize(vec3(.35,.9,.25))))*.7*(B+.25);return c;}
  vec3 iri(float t){return .62+.38*cos(6.283*(t+vec3(0.,.33,.67)));}
  void main(){vec3 n=normalize(N),v=vec3(0.,0.,1.);float an=atan(L.y,L.x),r=length(L.xy);vec3 c;
    if(K>.5&&K<2.5){vec2 u=K<1.5?L.xy/.86:vec2(-L.x,L.y)/.86;vec4 t=K<1.5?texture2D(A,u*.5+.5):texture2D(Z,u*.5+.5);vec3 b=normalize(n+vec3(L.xy*.2,0.)*(K<1.5?1.:-1.));vec3 f=reflect(-v,b);float fr=.05+.6*pow(1.-abs(b.z),3.);c=t.rgb*(.62+.46*max(0.,dot(b,normalize(vec3(-.4,-.6,.75)))));c+=en(f)*fr;float sw=u.x*.8+u.y*.6-g*4.+2.;c+=smoothstep(.34,0.,abs(sw))*.34+smoothstep(.06,0.,abs(sw-.5))*.3;c*=1.-.35*smoothstep(.94,1.,r/.86);
      if(o<.999){float m=-9.,j=0.;for(int i=0;i<7;i++){float q=float(i)*.8976+o*1.5;float e=dot(L.xy,vec2(cos(q),sin(q)));if(e>m){m=e;j=float(i);}}float q=j*.8976+o*1.5,z=dot(L.xy,vec2(-sin(q),cos(q))),ab=o*.98;if(m>ab||o<.001){float s=.5+.5*sin(j*1.9+z*3.2);vec3 bl=mix(E*.35,M*.5+E*.2,.25+.5*s);vec3 f2=reflect(-v,normalize(n+vec3(cos(q),sin(q),0.)*.22+vec3(L.xy*.12,0.)));c=bl*(.45+.5*en(f2))+smoothstep(.022,0.,m-ab)*.55*step(.001,o);c*=.72+.28*smoothstep(0.,.05,abs(z)*(m+.2));c+=F*smoothstep(.16,0.,r)*(1.-o)*.0;}}}
    else{vec3 b=n;float ed=0.;if(K>2.5&&K<3.5){float w=sin(an*72.);b=normalize(n+vec3(-sin(an),cos(an),0.)*w*.0);ed=smoothstep(-.06,.06,sin(an*8.)-.1);}
      vec3 f=reflect(-v,b);vec3 m=M;if(ir>.5)m=iri(an*.32+b.z*.5+L.z)*1.12;float br=pow(abs(cos(an-.9-n.x*2.2)),10.)*.5+pow(abs(cos(an+.7+n.y*2.)),24.)*.35;c=en(f)*m*.92+m*.16;if(abs(n.z)>.8)c+=m*br*.8;if(K>2.5&&K<3.5){vec3 q=mix(E,F,ed);c=q*(.5+.5*max(0.,dot(b,normalize(vec3(-.3,-.75,.5)))))+en(f)*.2;}
      if(K>3.5){float t=smoothstep(.6,.95,cos(an*48.))*step(.3,abs(n.z));float t2=smoothstep(.88,.94,cos(an*12.));c=mix(c,E*.4,t*.6*tk);c=mix(c,F*(.75+.35*abs(n.z)),t2*tk);}}
    c+=h*(F*.5+.5);c=c/(1.+max(c-.85,0.)*.55);gl_FragColor=vec4(min(c,1.)*a,a);}`;
  const torno = (S, n) => { // cada tramo: r, z, normal al principio y al final, y de qué material es
    const o = []; for (const [r0, z0, a0, b0, r1, z1, a1, b1, k] of S) for (let i = 0; i < n; i++){ const t = i / n * 6.28318, u = (i + 1) / n * 6.28318, V = (r, z, a, b, w) => [Math.cos(w) * r, Math.sin(w) * r, z, Math.cos(w) * a, Math.sin(w) * a, b, k], A = V(r0, z0, a0, b0, t), B = V(r1, z1, a1, b1, t), C = V(r1, z1, a1, b1, u), E = V(r0, z0, a0, b0, u); o.push(...A, ...B, ...C, ...A, ...C, ...E); } return new Float32Array(o);
  };
  const cara = s => { const q = .7071; return [[0, .07 * s, 0, s, .86, .07 * s, 0, s, s > 0 ? 1 : 2], [.86, .07 * s, -.6, .8 * s, .89, .11 * s, -.6, .8 * s, 0], [.89, .11 * s, 0, s, .94, .11 * s, 0, s, 0], [.94, .11 * s, 0, s, .985, .085 * s, q, q * s, 0], [.985, .085 * s, q, q * s, 1, .06 * s, 1, 0, 0]]; };
  const FICHA = [...cara(1), [1, .06, 1, 0, 1, -.06, 1, 0, 3], ...cara(-1)], ARO = [[.965, .03, 0, 1, 1, .03, 0, 1, 4], [1, .03, .3, .95, 1.018, .012, 1, 0, 4], [1.018, .012, 1, 0, 1.018, -.012, 1, 0, 4], [1.018, -.012, 1, 0, 1, -.03, .3, -.95, 4], [1, -.03, 0, -1, .965, -.03, 0, -1, 4], [.965, -.03, -1, 0, .965, .03, -1, 0, 4]];
  function monta(){
    if (roto) return false; if (gl && !gl.isContextLost()) return true; cv = document.createElement('canvas'); cv.className = 'yo-gl'; cv.setAttribute('aria-hidden', 'true'); gl = cv.getContext('webgl', {alpha:true, antialias:true, premultipliedAlpha:true}); T = new Map(); buf = {}; if (!gl){ roto = true; return false; }
    const s = (t, c) => { const x = gl.createShader(t); gl.shaderSource(x, c); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(x)); return x; }; pr = gl.createProgram(); gl.attachShader(pr, s(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, s(gl.FRAGMENT_SHADER, FS)); ['p', 'n', 'k'].forEach((q, i) => gl.bindAttribLocation(pr, i, q)); gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)){ roto = true; gl = null; return false; }
    gl.useProgram(pr); U = {}; ['R', 'T', 'O', 'S', 'V', 'M', 'E', 'F', 'B', 'A', 'Z', 'o', 'a', 'h', 'g', 'ir', 'tk'].forEach(q => { U[q] = gl.getUniformLocation(pr, q); }); gl.uniform1i(U.A, 0); gl.uniform1i(U.Z, 1); gl.enable(gl.DEPTH_TEST); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.clearColor(0, 0, 0, 0);
    const b = (q, a) => { const x = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, x); gl.bufferData(gl.ARRAY_BUFFER, a, gl.STATIC_DRAW); buf[q] = [x, a.length / 7]; }; b('ficha', torno(FICHA, 96)); b('mini', torno(FICHA, 44)); b('aro', torno(ARO, 128)); return true;
  }
  function textura(k, c){ if (!gl) return; const v = T.get(k); if (v) gl.deleteTexture(v); const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, c); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); const e = gl.getExtension('EXT_texture_filter_anisotropic'); if (e) gl.texParameterf(gl.TEXTURE_2D, e.TEXTURE_MAX_ANISOTROPY_EXT, 8); T.set(k, t); }
  const mat = (rx, ry, rz) => { const q = Math.PI / 180, a = Math.cos(rx * q), b = Math.sin(rx * q), c = Math.cos(ry * q), d = Math.sin(ry * q), e = Math.cos(rz * q), f = Math.sin(rz * q); // Rx·Ry·Rz, por columnas
    const m = [c * e, -c * f, d, a * f + b * d * e, a * e - b * d * f, -b * c, b * f - a * d * e, b * e + a * d * f, a * c]; return [m[0], m[3], m[6], m[1], m[4], m[7], m[2], m[5], m[8]]; };
  let ult = '';
  function empieza(w, h, B){ if (gl.isContextLost()) return false; D = Math.min(2, devicePixelRatio || 1); if (w !== W || h !== H || cv.width !== Math.round(w * D)){ W = w; H = h; cv.width = Math.round(w * D); cv.height = Math.round(h * D); } gl.viewport(0, 0, cv.width, cv.height); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.uniform2f(U.V, W, H); gl.uniform3fv(U.B, B); ult = ''; return true; }
  function pinta(q){ // {m, x, y, z, s, rx, ry, rz, M, E, F, A, Z, o, a, h, g, O}
    const a = q.a ?? 1; if (a < .01 || q.s < .5) return; const [b, n] = buf[q.m || 'ficha']; if (ult !== q.m){ ult = q.m; gl.bindBuffer(gl.ARRAY_BUFFER, b); [[0, 3, 0], [1, 3, 12], [2, 1, 24]].forEach(([i, c, o]) => { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, c, gl.FLOAT, false, 28, o); }); }
    gl.uniformMatrix3fv(U.R, false, mat(q.rx || 0, q.ry || 0, q.rz || 0)); gl.uniform3f(U.T, q.x, q.y, q.z || 0); gl.uniform3f(U.O, q.O ? q.O[0] : q.x, q.O ? q.O[1] : q.y, q.O ? 0 : q.z || 0); gl.uniform1f(U.S, q.s); gl.uniform3fv(U.M, q.M); gl.uniform3fv(U.E, q.E); gl.uniform3fv(U.F, q.F); gl.uniform1f(U.o, q.o ?? 1); gl.uniform1f(U.a, a); gl.uniform1f(U.h, q.h || 0); gl.uniform1f(U.g, q.g ?? -1); gl.uniform1f(U.ir, q.ir ? 1 : 0); gl.uniform1f(U.tk, q.tk ?? 1);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, T.get(q.A) || null); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, T.get(q.Z || q.A) || null); gl.depthMask(a > .98); gl.drawArrays(gl.TRIANGLES, 0, n); gl.depthMask(true);
  }
  return {monta, textura, empieza, pinta, tiene:k => T.has(k), get cv(){ return cv; }, get va(){ return !!gl && !roto; }};
})();
const yoLienzo = (n, f) => { const c = document.createElement('canvas'); c.width = c.height = n; const x = c.getContext('2d'); f(x, n / 2); return c; };
function yoCorro(x, R, t, col, px, h = 0){ // texto en círculo, letra a letra
  x.save(); x.font = `800 ${px}px Anybody`; x.fillStyle = col; x.textAlign = 'center'; x.textBaseline = 'middle'; const w = [...t].map(c => x.measureText(c).width), tot = w.reduce((a, b) => a + b, 0), k = 6.28318 * R / tot; let s = 0; [...t].forEach((c, i) => { const a = (s + w[i] / 2) / tot * 6.28318 - Math.PI / 2 + h; s += w[i]; x.save(); x.translate(Math.cos(a) * R, Math.sin(a) * R); x.rotate(a + Math.PI / 2); x.scale(Math.min(1.5, k), 1); x.fillText(c, 0, 0); x.restore(); }); x.restore();
}
async function yoCaras(D){ // las dos caras de la ficha
  const {p, pal} = D, e = (p && p.emoji) || '🍺', src = e.startsWith('art:') ? ART[e.slice(4)]?.src : e.startsWith('img:') ? e.slice(4) : '', im = src ? await loadSrc(src).catch(() => null) : null, nom = ((p && p.name) || '').toUpperCase(), sep = '  •  ', ti = LEVELS[D.lv][1].toUpperCase(); let vuelta = `${nom}${sep}${ti}${sep}`; if (vuelta.length < 26) vuelta += vuelta;
  const base = (x, R) => { x.translate(R, R); x.fillStyle = pal.d; x.fillRect(-R, -R, R * 2, R * 2); x.strokeStyle = pal.p; x.lineWidth = R * .014; x.beginPath(); x.arc(0, 0, R * .955, 0, 7); x.stroke(); };
  FG.textura('yoA', yoLienzo(1024, (x, R) => { base(x, R); yoCorro(x, R * .852, vuelta, pal.l, R * .108); x.save(); x.beginPath(); x.arc(0, 0, R * .745, 0, 7); x.clip(); x.fillStyle = pal.b; x.fillRect(-R, -R, R * 2, R * 2); if (im){ const q = R * 1.5, k = Math.max(q / im.naturalWidth, q / im.naturalHeight); x.drawImage(im, -im.naturalWidth * k / 2, -im.naturalHeight * k / 2, im.naturalWidth * k, im.naturalHeight * k); } else { x.fillStyle = pal.p; x.fillRect(-R, -R, R * 2, R * 2); x.font = `${R * .95}px sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#000'; x.fillText(emoTxt(p), 0, R * .06); } x.restore(); x.strokeStyle = pal.p; x.lineWidth = R * .02; x.beginPath(); x.arc(0, 0, R * .745, 0, 7); x.stroke(); }));
  FG.textura('yoZ', yoLienzo(1024, (x, R) => { base(x, R); yoCorro(x, R * .852, 'LA RONDA  •  PUNTOS DE PEDO  •  ', pal.l, R * .1); x.fillStyle = pal.p; x.beginPath(); x.arc(0, 0, R * .745, 0, 7); x.fill(); const t = fmtPts(D.pts); x.fillStyle = pal.d; x.textAlign = 'center'; x.textBaseline = 'middle'; let q = R * .72; x.font = `900 ${q}px Anybody`; q *= Math.min(1, R * 1.25 / x.measureText(t).width); x.font = `900 ${q}px Anybody`; x.fillText(t, 0, 0); x.font = `700 ${R * .13}px Anybody`; x.fillText('puntos', 0, R * .43); }));
}
async function yoSellos(D){ // las fichas de los sitios y las medallas
  const {pal} = D, una = async (k, img, f, c) => { const im = img === 'v' ? await svgImg(svgCol(VIEWS.burdel.i, c), 200) : await loadSrc(img).catch(() => null); FG.textura(k, yoLienzo(256, (x, R) => { x.translate(R, R); x.fillStyle = f; x.fillRect(-R, -R, R * 2, R * 2); x.strokeStyle = c; x.globalAlpha = .55; x.lineWidth = 5; x.beginPath(); x.arc(0, 0, R * .9, 0, 7); x.stroke(); x.globalAlpha = 1; if (im){ const q = R * 1.36, z = Math.min(q / im.naturalWidth, q / im.naturalHeight); x.drawImage(im, -im.naturalWidth * z / 2, -im.naturalHeight * z / 2, im.naturalWidth * z, im.naturalHeight * z); } })); };
  await Promise.all([...D.sit.map((s, i) => una('s' + i, `iconos/${s.t}.webp`, [pal.p, pal.d, pal.l][i], [pal.d, pal.p, pal.b][i])), ...D.rec.map((r, i) => una('m' + i, r.img, [pal.b, pal.l, pal.p][i % 3], [pal.l, pal.b, pal.d][i % 3]))]);
}
const svgCol = (d, c) => `<svg viewBox="0 0 24 24" fill="${c}" stroke="${c}" stroke-width="1.6" stroke-linejoin="round">${d}</svg>`;

/* ---- escenas: dónde está la ficha en cada una ---- */
const YS = {bg:['b', 'l', 'd', 'p', 'b', 'd'], R1:() => Math.min(Y.W * .36, Y.H * .25), R3:() => Math.min(Y.W * .41, Y.H * .265), R5:() => Math.min(Y.W * .335, Y.H * .21), col:() => Math.min(52, Y.W * .125)};
const yoAlto = i => { const n = Y.D.N[i]; return n ? Y.H * .07 + Y.H * .29 * n.pts / Math.max(...Y.D.N.map(x => x.pts)) : 0; };
const yoPila = i => { const m = Math.max(...Y.D.sit.map(s => s.h)); return Y.D.sit[i].h ? Math.max(1, Math.round(Y.D.sit[i].h / m * 13)) : 0; };
function yoPose(id){
  const {W, H, D} = Y; if (id === 0) return {x:W / 2, y:H * .428, s:Math.min(W * .355, H * .195), rx:0, ry:Y.gi, rz:0, r:1.2, rr:0, ra:.9}; if (id === 1) return {x:W / 2, y:H * .465, s:Math.min(W * .185, H * .115), rx:0, ry:0, rz:0, r:YS.R1() / Math.min(W * .185, H * .115), rr:61, ra:1};
  if (id === 2){ const n = Math.max(0, Math.min(D.N.length - 1, Y.n)), a = Math.floor(n), f = n - a, s = Math.min(W * .1, H * .065), y = yoAlto(a) + (yoAlto(Math.min(a + 1, D.N.length - 1)) - yoAlto(a)) * snS(f); return {x:W / 2, y:H - y * (Y.g[2] ?? 0) - s - 4 - f * (1 - f) * 4 * 46, s, rx:0, ry:0, rz:Y.n * 360, r:1.3, rr:0, ra:0}; }
  if (id === 3){ const s = Math.min(W * .152, H * .1); return {x:W / 2, y:H * .475, s, rx:0, ry:0, rz:0, r:YS.R3() * .44 / s, rr:0, ra:1}; }
  if (id === 4){ const j = Y.sit, s = Math.min(W * .135, H * .088), k = (yoPila(j) * (Y.g[4] ?? 0)) * .19; return {x:W * (.2 + .3 * j), y:H * .645 - (k + .02) * s * .883 - Math.abs(Math.sin(Math.min(1, Y.sal) * Math.PI)) * H * .12, z:k * s * .47, s, rx:62, ry:0, rz:0, r:3, rr:62, ra:0}; }
  const R = YS.R5(); return {x:W / 2, y:H * .455, s:R * .5, rx:0, ry:0, rz:0, r:2, rr:0, ra:.9};
}
const yoLerp = (a, b, k) => { const o = {}; for (const q in a) o[q] = (a[q] || 0) + ((b[q] || 0) - (a[q] || 0)) * k; return o; };
function yoAhora(){ // la postura de la ficha para la posición actual, con una vuelta entera entre escena y escena
  const n = Y.D.sc.length - 1, p = Math.max(0, Math.min(n, Y.pos)), a = Math.floor(p), f = p - a, k = snS(f), A = yoPose(Y.D.sc[a]); if (!f){ A.y -= (Y.pos - p) * Y.H * .3; return A; } const B = yoPose(Y.D.sc[a + 1]); if (Y.D.sc[a] === 0) A.ry = ((A.ry + 180) % 360 + 360) % 360 - 180; [A, B].forEach(q => { q.rz = ((q.rz + 180) % 360 + 360) % 360 - 180; }); const o = yoLerp(A, B, k); o.ry += 360 * k; o.s *= 1 + Math.sin(f * Math.PI) * .22; o.x += Math.sin(f * Math.PI) * Y.W * .1 * (a % 2 ? -1 : 1); return o;
}

/* ---- pintar ---- */
const yoO = (k, a, z) => Math.max(0, Math.min(1, (k - a) / (z - a))), yoMuelle = k => k <= 0 ? 0 : k >= 1 ? 1 : 1 - Math.exp(-6.5 * k) * Math.cos(k * 11), yoFin = k => 1 - (1 - k) ** 4;
function yoPinta(t){
  const {W, H, D, fx:c} = Y, pal = D.pal, I = Y.in, n = D.sc.length - 1, p = Math.max(0, Math.min(n, Y.pos)), a = Math.floor(p), f = p - a, C = yoAhora(), R = Math.hypot(W, H), ci = (r, col) => { c.fillStyle = col; c.beginPath(); c.arc(C.x, C.y, Math.max(0, r), 0, 7); c.fill(); };
  let abre = Y.o, dest = 0, aros = null, bg = pal[YS.bg[D.sc[a]]];
  // entrada: la ficha sube sellada, los tres aros frenan hasta encajar y todo se abre
  if (I){ const u = I.u, sub = yoFin(yoO(u, 0, .85)), car = yoO(u, 1.72, 1.98), ab = yoO(u, 1.98, 2.5), gi = yoFin(yoO(u, 1.98, 3.1)); C.y += (1 - sub) * H * .75; C.s *= (.35 + .5 * sub) * (1 - .1 * Math.sin(car * Math.PI / 2)) + (yoMuelle(yoO(u, 1.98, 3))) * (1 - (.85 * .9)); if (u < 1.98) C.s = Math.min(C.s, Math.min(W * .355, H * .195)); C.ry += u < 1.98 ? (1 - yoFin(yoO(u, 0, 1.7))) * -900 - 24 * Math.sin(car * Math.PI / 2) : -24 + (720 + 24) * gi; C.rx += (1 - sub) * 50; abre = E_IO(ab); dest = Math.sin(yoO(u, 1.9, 2.25) * Math.PI) * .8; bg = pal.d;
    aros = [0, 1, 2].map(i => { const fi = 1.05 + i * .3, k = yoFin(yoO(u, .1 + i * .08, fi)), v = 1 - k, s = yoO(u, 2 + i * .05, 2.75 + i * .05); return {r:(1.2 + i * .23) * (yoMuelle(yoO(u, .15 + i * .1, .95 + i * .1))) * (1 + (i || s > 0 ? 1 : 0) * E_IO(s) * (i ? 2.6 : 0)), rx:v * [520, -640, 430][i], ry:v * [-610, 380, 700][i], rz:v * 200 + s * 120, a:i ? 1 - yoO(s, .35, 1) : 1, h:Math.max(0, 1 - Math.abs(u - fi) * 7) * .7}; }); }
  if (Y.sa){ const q = snS(Y.sa.k), ry = C.ry; Object.assign(C, yoLerp(Y.sa.de, C, q)); C.ry = ry - 720 * (1 - yoFin(Y.sa.k)); bg = Y.sa.bg; }
  c.globalAlpha = 1; c.fillStyle = bg; c.fillRect(0, 0, W, H);
  const inunda = (k, col, x1, x2) => { if (k <= 0) return; ci(R * E_IO(yoO(k, 0, .82)), x1); ci(R * E_IO(yoO(k, .07, .91)), x2); ci(R * E_IO(yoO(k, .16, 1)), col); };
  if (I) inunda(yoO(I.u, 1.98, 2.85), pal.b, pal.p, pal.l); else if (Y.ca || Y.sa) inunda((Y.ca || Y.sa).k, pal.b, pal.p, pal.l); else if (f > 0){ const A = YS.bg[D.sc[a]], B = YS.bg[D.sc[a + 1]], o = ['p', 'l', 'b', 'd'].filter(q => q !== A && q !== B); inunda(f, pal[B], pal[o[0]], pal[o[1] || A]); }
  const cerca = id => { const i = D.sc.indexOf(id); return i < 0 ? 0 : yoO(1 - Math.abs(i - p) * 2.4, 0, 1); };
  // portada: ondas del mismo tono que respiran con el giro
  const k0 = I ? yoO(I.u, 2.4, 3.1) : Y.sa ? yoO(Y.sa.k, .5, 1) : cerca(0); if (k0 > 0){ c.strokeStyle = '#fff'; for (let i = 0; i < 4; i++){ c.globalAlpha = (.13 - i * .026) * k0; c.lineWidth = C.s * (.34 - i * .05); c.beginPath(); c.arc(C.x, C.y, C.s * (1.62 + i * .62) * (.8 + .2 * k0) + Math.sin(t / 900 + i) * 3 * Y.amp, 0, 7); c.stroke(); } c.globalAlpha = 1; }
  const k2 = cerca(2); if (k2 > 0) yoPilares(c, k2); const k3 = cerca(3); if (k3 > 0) yoReloj(c, k3, C); if (cerca(1) > 0){ c.globalAlpha = .1 * cerca(1); c.fillStyle = pal.d; c.beginPath(); c.ellipse(W / 2, H * .465 + YS.R1() * .3, YS.R1() * 1.05, YS.R1() * .5, 0, 0, 7); c.fill(); c.globalAlpha = 1; }
  Y.raf_.forEach(r => yoRafaga(c, r, (t - r.t) / r.d)); Y.raf_ = Y.raf_.filter(r => t - r.t < r.d);
  // la ficha y su corte
  const M = yoMetal(D.lv), met = YO_M[M].slice(1), ir = M === 4, bl = f > .5 ? pal[YS.bg[D.sc[a + 1]]] : I && I.u < 2.2 ? pal.d : pal[YS.bg[D.sc[a]]], sw = Y.amp * Math.sin(t / 1050) * 9, sx = Y.amp * Math.cos(t / 1400) * 6, col = {M:met, ir, E:Y.rgb.d, F:Y.rgb.p};
  if (FG.va && FG.empieza(W, H, yoRgb(bl).map(v => .25 + v * .75))){
    const lay = f ? 1 : C.rx > 40 ? 0 : 1;
    FG.pinta({m:'ficha', ...C, O:C.z ? [C.x, H * .645] : null, ry:C.ry + sw * lay, rx:C.rx + sx * lay, ...col, A:'yoA', Z:'yoZ', o:abre, h:dest + (Y.fl || 0), g:Y.gl});
    if (aros) aros.forEach(q => FG.pinta({m:'aro', x:C.x, y:C.y, s:C.s * q.r, rx:q.rx, ry:q.ry, rz:q.rz, a:q.a, h:q.h, ...col})); else if (C.ra > .01) FG.pinta({m:'aro', x:C.x, y:C.y, s:C.s * C.r, rx:C.rr + sx * .4, ry:sw * .4 * (C.rr < 10 ? 1 : 0), rz:t / 160 * Y.amp * 0 + p * 90 + Y.gi * .3, a:Math.min(1, C.ra), tk:1, ...col});
    const k4 = cerca(4); if (k4 > 0) D.sit.forEach((s, i) => { const N = yoPila(i), g = Y.g[4] ?? 0, r = Math.min(W * .135, H * .088), x = W * (.2 + .3 * i), y = H * .645; for (let j = 0; j < N; j++){ const q = yoO(g * (N + 5) - j, 0, 5), ca = 1 - E_IN(yoO(q, 0, .62)), va = E_IN(1 - k4) * H * (.55 + j * .03); if (q <= 0) break; const h = j * .19 * r + ca * H * .75; FG.pinta({m:'mini', x:x + rndN(i * 20 + j) * 3 - 1.5, y:y - h * .883 + va, z:h * .47, O:[x, y], s:r * .97, rx:62, ry:0, rz:rndN(i * 7 + j) * 360, M:met, E:[Y.rgb.p, Y.rgb.d, Y.rgb.l][i], F:[Y.rgb.d, Y.rgb.p, Y.rgb.b][i], A:'s' + i, ir}); } });
    const k5 = cerca(5); if (k5 > 0){ const R5 = YS.R5(); D.rec.forEach((r, i) => { const g = yoO((Y.g[5] ?? 0) * 1.9 - i * .11, 0, 1) * (f ? k5 : 1), an = i / 8 * 6.28318 - Math.PI / 2 + (1 - yoFin(g)) * 1.6, q = R5 * (.2 + .8 * yoMuelle(g)), se = i === Y.med ? 1 : 0; Y.ms[i] = (Y.ms[i] ?? 0) + (se - (Y.ms[i] ?? 0)) * .16; FG.pinta({m:'mini', x:C.x + Math.cos(an) * q, y:C.y + Math.sin(an) * q, s:R5 * .32 * Math.min(1, g * 2) * (1 + .2 * Y.ms[i]), rx:sx * .8, ry:(1 - yoFin(g)) * 540 + (Y.mg[i] || 0) + sw * 1.2, rz:0, M:met, ir, E:[Y.rgb.b, Y.rgb.l, Y.rgb.p][i % 3].map(v => r.ok ? v : v * .4), F:r.ok ? Y.rgb.p : Y.rgb.d, A:'m' + i, o:r.ok ? yoO(g, .55, .98) : 0, h:.12 * Y.ms[i]}); }); }
  } else if (Y.fb){ Y.fb.style.transform = `translate(${C.x}px,${C.y}px) translate(-50%,-50%) scale(${C.s / 100}) rotateX(${C.rx}deg) rotateY(${C.ry}deg)`; }
  yoOrbita(cerca(1), C); D.sc.forEach((id, i) => { const e = Y.es[id], d = i - Y.pos, q = Math.min(1, Math.abs(d)); e.style.opacity = I && id === 0 && I.u < 2.35 ? 0 : (1 - Math.min(1, q * 2.8)).toFixed(3); e.style.visibility = q > .36 ? 'hidden' : 'visible'; e.style.setProperty('--d', d.toFixed(4)); if (q > .5 && e.classList.contains('viva')){ e.classList.remove('viva'); Y.g[id] = 0; } });
  const os = YS.bg[D.sc[Math.round(p)]], cl = os === 'l' || os === 'p'; Y.el.dataset.tono = cl ? 'claro' : 'oscuro'; Y.el.style.setProperty('--at', p.toFixed(3));
}
function yoRafaga(c, r, k){ // trazos que salen disparados de la ficha y un aro que se afina
  if (k < 0 || k >= 1) return; const e = 1 - (1 - k) ** 3, {x, y, s} = r; c.lineCap = 'round'; for (let i = 0; i < r.n; i++){ const a = i / r.n * 6.28318 + r.f, l = .6 + rndN(i + r.f) * .8, u = s * (1.05 + e * 1.5 * l), v = s * (1.05 + Math.max(0, e - .28 * (1 - k)) * 1.5 * l); c.strokeStyle = r.c[i % r.c.length]; c.lineWidth = Math.max(.1, s * .055 * (1 - k)); c.beginPath(); c.moveTo(x + Math.cos(a) * u, y + Math.sin(a) * u); c.lineTo(x + Math.cos(a) * v, y + Math.sin(a) * v); c.stroke(); }
  for (let i = 0; i < 3; i++){ const a = i * 2.094 + r.f + e * 2.2, R = s * (1.2 + e * (1.1 + i * .35)); c.strokeStyle = r.c[(i + 1) % r.c.length]; c.lineWidth = Math.max(.1, s * .16 * (1 - k) ** 1.5); c.beginPath(); c.arc(x, y, R, a, a + 1.2 * (1 - k * .5)); c.stroke(); }
}
const yoLanza = (o = {}) => { const C = yoAhora(), q = Y.D.pal; Y.raf_.push({x:C.x, y:C.y, s:C.s, t:performance.now(), d:1000, n:28, f:Math.random() * 6, c:[q.p, '#ffffff', q.l], ...o}); yoYa(); };
function yoPilares(c, k){ // cada noche es un pilar y la ficha va saltando de uno a otro
  const {W, H, D} = Y, w = YS.col(), g = Math.max(6, w * .17), pal = D.pal, top = Math.max(...D.N.map(x => x.pts)), gr = Y.g[2] ?? 0; c.textAlign = 'center'; D.N.forEach((n, i) => { const x = W / 2 + (i - Y.n) * (w + g); if (x < -w || x > W + w) return; const e = yoMuelle(yoO(gr * 1.6 - Math.min(8, Math.abs(i - Y.n)) * .07, 0, 1)) * k, h = yoAlto(i) * e, s = Math.max(0, 1 - Math.abs(i - Y.n) * 1.6); if (h < 1) return; c.fillStyle = s > 0 ? yoMix(pal.b, pal.p, s) : pal.b; c.beginPath(); if (c.roundRect) c.roundRect(x - w / 2, H - h, w, h + 20, [w * .32, w * .32, 0, 0]); else c.rect(x - w / 2, H - h, w, h + 20); c.fill();
    const m = (Y.H * .07 + Y.H * .29 * Math.min(1.05, n.med / top)) * e; c.globalAlpha = .55; c.fillStyle = s > .5 ? pal.d : '#fff'; c.fillRect(x - w * .24, H - Math.min(m, h - 8), w * .48, 3); c.globalAlpha = 1; if (n.pos === 1 && n.of > 1 && Y.cor){ const z = w * .46; c.drawImage(Y.cor, x - z / 2, H - h + w * .16, z, z * Y.cor.naturalHeight / Y.cor.naturalWidth); } });
}
function yoReloj(c, k, C){ // esfera de 12 horas: cada pétalo es lo que cae en esa media hora
  const {W, H, D} = Y, R = YS.R3(), r0 = R * .5, mx = Math.max(...D.hor) || 1, pal = D.pal, gr = Y.g[3] ?? 0, x = W / 2, y = H * .475; c.save(); c.translate(x, y); for (let i = 0; i < 24; i++){ const a = (i + .5) / 24 * 6.28318 - Math.PI / 2, or = (i + 12) % 24, e = yoMuelle(yoO(gr * 2 - or * .04, 0, 1)) * k, v = D.hor[i], s = i === Y.h, l = R * .05 + (R * .45) * v / mx; c.strokeStyle = s ? pal.b : pal.d; c.globalAlpha = v ? 1 : .22; c.lineCap = 'round'; c.lineWidth = R * (s ? .115 : .092); c.beginPath(); c.moveTo(Math.cos(a) * r0, Math.sin(a) * r0); c.lineTo(Math.cos(a) * (r0 + l * e), Math.sin(a) * (r0 + l * e)); c.stroke(); }
  c.globalAlpha = k; c.fillStyle = pal.d; c.font = `700 ${Math.max(12, R * .085)}px Anybody`; c.textAlign = 'center'; c.textBaseline = 'middle'; [['00', 0], ['03', 6], ['06', 12], ['21', 18]].forEach(([q, i]) => { const a = i / 24 * 6.28318 - Math.PI / 2; c.fillText(q, Math.cos(a) * R * 1.07, Math.sin(a) * R * 1.07); });
  const am = (Y.ha / 24) * 6.28318 - Math.PI / 2; c.fillStyle = pal.b; c.beginPath(); c.arc(Math.cos(am) * R * .44, Math.sin(am) * R * .44, R * .042, 0, 7); c.fill(); c.restore();
}
function yoOrbita(k, C){ // las bebidas dan vueltas a la ficha; la de delante es la que habla
  const L = Y.dr; if (!L.length) return; const {W, H} = Y, R = YS.R1() * (.25 + .75 * k), n = L.length, g = Y.g[1] ?? 0; L.forEach((d, j) => { const a = (j / n) * 6.28318 - Y.or * 6.28318 / n + (1 - yoFin(yoO(g, 0, 1))) * 3, z = Math.cos(a), x = C.x + Math.sin(a) * R, y = C.y + z * R * .485, e = yoMuelle(yoO(g * 1.8 - j * .1, 0, 1)), s = Y.dz * (.5 + .5 * d.f) * (.8 + .32 * z) * e * k * (z > .9 ? 1 + (z - .9) * 2.2 : 1); d.el.style.transform = `translate3d(${x.toFixed(1)}px,${(y - d.w * s * .16).toFixed(1)}px,0) translate(-50%,-50%) scale(${Math.max(0, s).toFixed(3)}) rotate(${(Math.sin(a) * 9).toFixed(1)}deg)`; d.el.style.zIndex = z > 0 ? 3 : 1; d.el.style.opacity = k > .02 ? 1 : 0; });
}

/* ---- el motor: solo gira cuando hay algo que mover ---- */
const yoYa = () => { if (Y.el && !Y.raf){ Y.raf = requestAnimationFrame(yoPaso); } };
const yoToca = () => { Y.toq = performance.now(); yoYa(); };
function yoPaso(t){
  Y.raf = 0; if (!Y.el || !Y.el.isConnected) return; const dt = Math.min(.034, (t - (Y.t || t)) / 1000 || .016); Y.t = t; let v = false; const mu = (q, qv, to, k, d) => { const x = Y[q] - to; Y[qv] = (Y[qv] || 0) + (-x * k - (Y[qv] || 0) * d) * dt; Y[q] += Y[qv] * dt; if (Math.abs(x) < .002 && Math.abs(Y[qv]) < .02){ Y[q] = to; Y[qv] = 0; return false; } return true; };
  if (Y.in){ yoGuion(dt); v = true; } if (Y.ca || Y.sa) v = true;
  if (Y.dg && Y.dg.e === 'y'){ Y.pos += (Y.dg.to - Y.pos) * Math.min(1, dt * 30); v = true; } else if (Y.meta != null){ if (!mu('pos', 'pv', Y.meta, 120, 19)){ Y.meta = null; yoLlega(); } else { if (Math.abs(Y.pos - Y.meta) < .12) yoLlega(); v = true; } }
  const gx = Y.dg && Y.dg.e === 'x'; if (!gx){ if (Y.gm != null){ if (mu('gi', 'gv', Y.gm, 42, 7.5)) v = true; else Y.gm = null; } if (Y.om != null){ if (mu('or', 'ov', Y.om, 90, 15)) v = true; else Y.om = null; } if (Y.nm != null){ const a = Math.round(Y.n); if (mu('n', 'nv', Y.nm, Y.nk || 60, Y.nd || 13)) v = true; else { Y.nm = null; Y.nk = Y.nd = 0; } if (Math.round(Y.n) !== a) yoNoche(); } } else v = true;
  { let d = Y.h + .5 - Y.ha; if (Math.abs(d) > .01){ Y.ha += d * Math.min(1, dt * 11); v = true; } } if (Y.sal < 1){ Y.sal = Math.min(1, Y.sal + dt * 2.4); v = true; }
  for (const id in Y.g) if (Y.viva === +id && Y.g[id] < 1){ Y.g[id] = Math.min(1, Y.g[id] + dt / (id === '4' ? 1.5 : 1.25)); v = true; } for (const i in Y.mg) if (Y.mg[i] > .3){ Y.mg[i] *= Math.exp(-dt * 5); v = true; } else delete Y.mg[i]; if (Y.ms.some((q, i) => Math.abs(q - (i === Y.med ? 1 : 0)) > .01)) v = true;
  if (Y.gl > -1){ Y.gl += dt * .9; if (Y.gl > 1.3) Y.gl = -1; v = true; } if (Y.fl > .01){ Y.fl *= Math.exp(-dt * 7); v = true; } if (Y.raf_.length) v = true;
  // se mece un rato y se queda quieta: no gasta batería mientras lees
  const am = t - Y.toq < 9000 ? 1 : 0; Y.amp += (am - Y.amp) * Math.min(1, dt * 1.6); if (Y.amp > .01) v = true; else Y.amp = 0;
  yoPinta(t); if (v) yoYa(); else Y.t = 0;
}
function yoGuion(dt){ // la entrada, paso a paso
  const I = Y.in, a = I.u; I.u += dt * (I.corta ? 3 : 1); const pasa = q => a < q && I.u >= q; [1.05, 1.35, 1.65].forEach((q, i) => { if (pasa(q)){ vib(8); const C = yoAhora(); yoLanza({s:C.s * (1.05 + i * .2), n:0, d:520, c:[Y.D.pal.p, Y.D.pal.b]}); } }); const k = yoO(I.u, .2, 1.9); if (I.e){ I.e.style.fontStretch = (50 + 100 * E_IO(k)).toFixed(0) + '%'; I.e.style.opacity = Math.min(yoO(I.u, .15, .5), 1 - yoO(I.u, 1.92, 2.02)); }
  if (pasa(1.98)){ vib([14, 40, 30]); yoLanza({n:40, d:1250}); yoLanza({n:0, d:900, f:2}); } if (a < 2.4 && I.u >= 2.4) yoLlega(true); if (I.u >= 3.15){ Y.in = null; Y.o = 1; Y.gi = 0; if (I.e) I.e.remove(); yoToca(); Y.gl = -1 + .01; }
}
function yoLlega(ya){
  const id = Y.D.sc[Math.round(Y.meta ?? Y.pos)], e = Y.es[id]; if (e.classList.contains('viva')) return; Object.values(Y.es).forEach(x => { x.inert = x !== e; }); Y.viva = id; Y.g[id] = RM ? 1 : 0; e.classList.add('viva'); e.querySelectorAll('[data-n]').forEach(yoCuenta); if (id === 5) Y.mg = {}; if (id === 4) Y.sal = 0; if (id === 2 && !Y.vis){ Y.vis = true; if (Y.D.N.length > 2 && !RM){ Y.n = Math.max(0, Y.D.best - Math.min(6, Y.D.N.length)); if (Y.n === Y.D.best) Y.n = Math.min(Y.D.N.length - 1, Y.D.best + 5); Y.nm = Y.D.best; Y.nk = 7; Y.nd = 5; } yoNoche(); } if (!ya) Y.gl = -.99; yoToca();
  const b = Y.el.querySelector('.yo-sg'), i = Y.D.sc.indexOf(id); b.classList.toggle('fin', i === Y.D.sc.length - 1); b.setAttribute('aria-label', i === Y.D.sc.length - 1 ? 'Volver al principio' : 'Siguiente');
}
function yoCuenta(e){ const n = +e.dataset.n, f = e.dataset.f === 'h' ? v => fmtPts(v) : Number.isInteger(n) ? v => String(Math.round(v)) : v => fmtPts(v); if (RM){ e.textContent = f(n); return; } tween(1000, k => { if (e.isConnected) e.textContent = f(n * k); }, E_OUT); }
async function yoVuelta(){ // del final al principio de un salto: un solo color, no todos los del camino
  const p = Math.round(Y.pos); vib(12); holdAnim(1400); Y.sa = {de:yoAhora(), bg:Y.D.pal[YS.bg[Y.D.sc[p]]], k:0}; Object.values(Y.es).forEach(e => e.classList.remove('viva')); Y.g = {}; Y.pos = 0; Y.meta = null; Y.gi = 0; yoLanza({n:30, x:Y.sa.de.x, y:Y.sa.de.y}); setTimeout(() => yoLlega(true), 380); await tween(900, k => { if (Y.sa) Y.sa.k = k; }); Y.sa = null; yoToca();
}
function yoVe(i){ const n = Y.D.sc.length - 1; i = Math.max(0, Math.min(n, i)); if (!RM && Math.abs(i - Y.pos) > 1.5) return yoVuelta(); vib(7); if (RM){ Y.pos = i; yoLlega(); yoPinta(performance.now()); return; } holdAnim(1200); Y.meta = i; yoToca(); }

/* ---- lo que dice cada escena ---- */
const YO_L = {cerveza:['la cerveza', 'cervezas', 'cerveza'], copa:['la copa', 'copas', 'copa'], chupito:['el chupito', 'chupitos', 'chupito'], tinto:['el tinto', 'tintos de verano', 'tinto de verano'], vino:['el vino', 'vinos', 'vino'], otros:['lo raro', 'cosas raras', 'cosa rara'], refresco:['el refresco', 'refrescos', 'refresco'], agua:['el agua', 'vasos de agua', 'vaso de agua']};
const yoW = t => snPal(t);
function yoBebida(ani = true){
  const D = Y.D, e = Y.es[1], q = Y.dr[((Math.round(Y.or) % Y.dr.length) + Y.dr.length) % Y.dr.length]; if (!e || !q || Y.bk === q.k) return; Y.bk = q.k; const b = D.beb.find(x => x.k === q.k), n = q.n, m = n / D.N.length; let s; if (q.k === 'agua') s = D.ra ? `Así ${D.isMe ? 'te levantas' : 'se levanta'} en ${fmtPts(D.ra.avg)} de 5 de resaca.` : 'De vez en cuando, por si acaso.'; else { const r = b.g ? m / b.g : 1; s = `${fmtPts(m)} por noche. ${r > 1.15 ? 'Más que' : r < .85 ? 'Menos que' : 'Igual que'} el grupo, que va a ${fmtPts(b.g)}.`; }
  const c = e.querySelector('.yo-be'); c.innerHTML = `<b class="yo-n" data-n="${n}">${n}</b><div><h3>${yoW(YO_L[q.k][n === 1 ? 2 : 1])}</h3><p>${s}</p></div>`; if (ani){ yoCuenta(c.querySelector('[data-n]')); vib(5); } }
function yoNoche(){
  const D = Y.D, i = Math.max(0, Math.min(D.N.length - 1, Math.round(Y.n))), e = Y.es[2]; if (!e || Y.nk_ === i) return; Y.nk_ = i; const n = D.N[i], c = e.querySelector('.yo-no'); if (Y.dg) vib(4); const sit = n.sit.slice(0, 2).join(' y ');
  c.innerHTML = `<b class="yo-g">${fmtPts(n.pts)}</b><h3>${esc(LEVELS[n.lv][1])}</h3><p>${fmtNightLong(n.k)}${n.last > n.first ? `, de ${fmtTime(n.first)} a ${fmtTime(n.last)}` : ''}</p><p>${n.of > 1 ? `<b>${n.pos === 1 ? 'Ganó la noche' : `${n.pos}.º de ${n.of}`}</b>`.replace('Ganó', D.isMe ? 'Ganaste' : 'Ganó') : ''}${n.of > 1 && sit ? ' · ' : ''}${esc(sit)}</p><div class="yo-mi">${DRINKS.filter(d => n.counts[d.k]).map(d => `<span><img src="bebidas/${d.k}.webp" alt="${esc(d.n)}">${n.counts[d.k]}</span>`).join('')}${n.agua ? `<span><img src="bebidas/agua.webp" alt="Agua">${n.agua}</span>` : ''}</div>`; if (!RM && Y.nm == null) c.querySelector('.yo-g').animate([{fontStretch:'70%', opacity:.4}, {fontStretch:'150%'}], {duration:260, easing:'cubic-bezier(.2,1.4,.4,1)'}); }
const yoHora = i => { const am = Y.D.am[i], h = Math.floor(i / 2) + (am ? 0 : 12); return `${pad(h)}:${i % 2 ? '30' : '00'}`; };
function yoPonHora(i, v){ if (i === Y.h && Y.hv) return; Y.hv = true; Y.h = i; const e = Y.es[3]; if (!e) return; const n = Y.D.hor[i]; e.querySelector('.yo-ho').innerHTML = `<b class="yo-g">${yoHora(i)}</b><p>${i === Y.D.punta ? `${Y.D.isMe ? 'Tu' : 'Su'} hora punta. ` : ''}${n ? `${plural(n, 'bebida', 'bebidas')} a esa hora.` : 'A esa hora, nada de nada.'}</p>`; if (v) vib(4); }
function yoSitio(i, v){ const D = Y.D, s = D.sit[i], e = Y.es[4]; if (!e || !s.h) return; Y.sit = i; if (v){ Y.sal = 0; vib(10); yoToca(); } e.querySelectorAll('.yo-pi button').forEach((b, j) => b.setAttribute('aria-pressed', String(j === i))); const t = s.top; e.querySelector('.yo-si').innerHTML = t.length ? t.slice(0, 3).map((q, j) => `<li style="--k:${j}"><b>${esc(q.n)}</b><span>${fmtH(q.h)}${q.nota ? ` · un ${q.nota}` : ''}</span></li>`).join('') : '<li><b>Sin nombre</b><span>pon el sitio al fichar</span></li>'; }
function yoMedalla(i, v){ const r = Y.D.rec[i], e = Y.es[5]; if (!e) return; Y.med = i; if (v){ Y.mg[i] = 720; vib(r.ok ? 12 : 5); yoToca(); } e.querySelector('.yo-me').innerHTML = `<h3>${yoW(r.b)}</h3><p>${esc(r.s)}</p>`; }

/* ---- montaje ---- */
function yoHtml(){
  const D = Y.D, {p, isMe, N} = D, tu = isMe ? 'Tu' : 'Su', ok = D.rec.filter(r => r.ok).length, S = (id, h, lbl) => D.sc.includes(id) ? `<section class="yo-s s${id}" data-c="${YS.bg[id]}" aria-label="${lbl}">${h}</section>` : '';
  const gente = [...people].sort((a, b) => (a.id === me ? -1 : b.id === me ? 1 : a.name.localeCompare(b.name, 'es'))), st = [[N.length, N.length === 1 ? 'noche' : 'noches'], [D.n, D.n === 1 ? 'bebida' : 'bebidas'], [Math.round(D.pts / (N.length || 1) * 10) / 10, 'puntos por noche']];
  return S(0, `<h2 class="yo-nm" aria-label="${esc(p.name)}">${[...p.name].map((c, i) => `<span aria-hidden="true" style="--k:${i}">${c === ' ' ? '&nbsp;' : esc(c)}</span>`).join('')}</h2><button class="yo-co" aria-label="Darle la vuelta a la ficha"></button>${isMe ? `<button class="yo-ed" aria-label="Editar mi perfil">${icoV(snI.rot)}</button>` : ''}
      <div class="yo-lv"><h3>${yoW(N.length ? LEVELS[D.lv][1] : 'Ficha por estrenar')}</h3><p>${N.length ? `${tu} mejor noche da ficha de ${YO_M[yoMetal(D.lv)][0].toLowerCase()}` : isMe ? 'Pide la primera en La barra. Aquí empieza todo.' : 'Aún no ha apuntado nada.'}</p></div>${N.length ? `<div class="yo-tr">${st.map(([n, t], i) => `<span style="--k:${i}"><b data-n="${n}">0</b>${t}</span>`).join('')}</div>` : ''}
      <div class="yo-ge" role="group" aria-label="Ver la ficha de">${gente.map((o, i) => `<button data-p="${esc(o.id)}" aria-pressed="${o.id === D.pid}" aria-label="${o.id === me ? 'Yo' : esc(o.name)}" style="--k:${i};--c:${yoPal(o).p}">${av(o)}</button>`).join('')}</div>`, 'Perfil')
    + S(1, `<h2>${yoW(isMe ? 'Lo tuyo es' : 'Lo suyo es')} <b>${yoW(YO_L[D.beb[0]?.k || 'agua'][0])}</b></h2><div class="yo-be" aria-live="polite"></div>`, 'Lo que bebe') + S(2, `<div class="yo-no" aria-live="polite"></div>`, 'Noches')
    + S(3, `<div class="yo-ho" aria-live="polite"></div><dl class="yo-dl">${[D.lar && ['Noche<br>más larga', shortDur(D.lar.last - D.lar.first)], D.disco && ['Entrada<br>a la disco', D.disco], D.ritmo && ['Bebidas<br>por hora', fmtPts(D.ritmo)]].filter(Boolean).map(([a, b], i) => `<div style="--k:${i}"><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>`, 'Horas')
    + S(4, `<h2><b class="yo-g"><span data-n="${Math.round(D.hf / 36e4) / 10}" data-f="h">0</span> h</b>${yoW(isMe ? 'llevas fichadas por ahí' : 'lleva fichadas por ahí')}</h2><div class="yo-pi">${D.sit.map((s, i) => `<button aria-pressed="false" data-s="${i}" ${s.h ? '' : 'disabled'} style="--k:${i}"><b>${['Bares', 'Discos', 'Mesas'][i]}</b><span>${s.h ? `${fmtH(s.h)}, ${plural(s.v, 'visita', 'visitas')}` : 'ni una'}</span></button>`).join('')}</div><ul class="yo-si"></ul>`, 'Sitios')
    + S(5, `<h2><b>${yoW('Vitrina')}</b><span>${ok} de 8 medallas</span></h2>${D.rec.map((r, i) => `<button class="yo-mb" data-m="${i}" aria-label="${esc(r.b)}">${FG.va || r.img === 'v' ? '' : `<img src="${r.img}" alt="">`}</button>`).join('')}<div class="yo-me" aria-live="polite"></div>`, 'Récords');
}
function yoMide(){
  const S = Y.el, W = Y.W = S.clientWidth, H = Y.H = S.clientHeight, D = Math.min(2, devicePixelRatio || 1), u = Math.max(.62, Math.min(1.12, H / 728)); Y.dz = Math.min(1.1, W / 380, H / 640); S.dataset.baja = H < 500 ? 1 : 0; S.style.setProperty('--u', Math.min(u, Math.max(.8, W / 380)).toFixed(3)); const cv = S.querySelector('.yo-fx'); cv.width = W * D; cv.height = H * D; Y.fx = cv.getContext('2d'); Y.fx.setTransform(D, 0, 0, D, 0, 0);
  // el nombre ocupa siempre todo el ancho: se estira o se estrecha la letra
  const nm = S.querySelector('.yo-nm'); if (nm){ let fs = 150, px = 0; const w = W - 36; for (; fs >= 70; fs -= 10){ nm.style.cssText = `font-size:100px;font-stretch:${fs}%;width:max-content`; px = w / nm.offsetWidth * 100; if (px >= H * .092) break; } nm.style.cssText = `font-size:${Math.min(px, H * .15).toFixed(1)}px;font-stretch:${Math.max(70, fs)}%`; }
  const P = yoPose(0), co = S.querySelector('.yo-co'), ed = S.querySelector('.yo-ed'); if (co) co.style.cssText = `left:${P.x - P.s}px;top:${P.y - P.s}px;width:${P.s * 2}px;height:${P.s * 2}px`; if (ed) ed.style.cssText = `left:${P.x + P.s * .78}px;top:${P.y + P.s * .72}px`; const R = YS.R5(); S.querySelectorAll('.yo-mb').forEach((b, i) => { const a = i / 8 * 6.28318 - Math.PI / 2, z = Math.max(44, R * .6); b.style.cssText = `left:${W / 2 + Math.cos(a) * R - z / 2}px;top:${H * .455 + Math.sin(a) * R - z / 2}px;width:${z}px;height:${z}px`; });
}
function yoMonta(){ // las escenas y las bebidas de esta persona
  const S = Y.el, D = Y.D, q = D.pal; Y.rgb = {b:yoRgb(q.b), d:yoRgb(q.d), p:yoRgb(q.p), l:yoRgb(q.l)}; const r = document.documentElement.style; r.setProperty('--yb', q.b); r.setProperty('--yd', q.d); r.setProperty('--yp', q.p); r.setProperty('--yl', q.l); r.setProperty('--yn', yoMix(q.d, '#000000', .3)); S.querySelector('.yo-es').innerHTML = yoHtml(); Y.es = {}; D.sc.forEach(id => { Y.es[id] = S.querySelector('.s' + id); }); S.querySelector('.yo-pt').innerHTML = D.sc.map(() => '<i></i>').join(''); S.dataset.sola = D.sc.length < 2 ? 1 : 0;
  S.querySelectorAll('.yo-dr').forEach(e => e.remove()); const L = [...D.beb.map(b => ({k:b.k, n:b.n})), ...(D.agua ? [{k:'agua', n:D.agua}] : [])], mx = Math.max(1, ...L.map(b => b.n)); Y.dr = D.N.length ? L.map(b => { const e = document.createElement('img'); e.className = 'yo-dr'; e.alt = ''; e.draggable = false; e.src = `bebidas/${b.k}.webp`; S.insertBefore(e, S.querySelector('.yo-es')); return {...b, el:e, f:Math.sqrt(b.n / mx), w:130}; }) : [];
  Y.g = {}; Y.n = D.best; Y.nm = null; Y.nk_ = null; Y.vis = false; Y.or = 0; Y.om = null; Y.bk = null; Y.h = D.punta; Y.ha = D.punta + .5; Y.hv = false; Y.med = Math.max(0, D.rec.findIndex(r => r.ok)); Y.ms = []; Y.mg = {}; Y.sit = D.sit.reduce((a, s, i) => s.h > D.sit[a].h ? i : a, 0); Y.sal = 1; yoMide(); if (D.N.length){ yoBebida(false); yoNoche(); yoPonHora(D.punta); yoMedalla(Y.med); } if (D.sc.includes(4)) yoSitio(Y.sit); Y.dr.forEach(d => { d.w = d.el.offsetWidth || 130; }); yoOye();
}
function yoOye(){
  const S = Y.el, q = (s, f) => S.querySelectorAll(s).forEach(b => { b.onclick = () => { if (!S.dataset.mov) f(b); }; }); q('.yo-co', () => { Y.gm = (Math.round(Y.gi / 180) + 1) * 180; vib(10); yoLanza({n:18, d:700}); yoToca(); }); q('.yo-ed', openProfile); q('[data-p]', b => yoCambia(b.dataset.p)); q('[data-s]', b => yoSitio(+b.dataset.s, true)); q('.yo-mb', b => yoMedalla(+b.dataset.m, true));
}
async function yoCambia(pid){ // otra persona: la ficha se cierra, gira y se abre con su cara y su color
  if (pid === Y.pid || Y.ca || Y.in) return; statsPid = pid === me ? null : pid; Y.pid = pid; Y.sg = null; holdAnim(1600); vib(12); const D = yoDatos(pid), S = Y.el; S.querySelectorAll('[data-p]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.p === pid))); const pos = S.querySelector('.yo-ge').scrollLeft; if (RM){ Y.D = D; await yoCaras(D); await yoSellos(D); yoMonta(); yoLlega(); yoPinta(performance.now()); return; }
  Y.ca = {k:0}; Y.amp = 1; Y.gm = null; const g0 = Y.gi; Y.es[0].style.transition = 'opacity .2s'; Y.es[0].classList.add('sale'); yoYa(); await tween(340, k => { Y.o = 1 - k; Y.gi = g0 + 180 * k * k; }, E_IO); Y.D = D; await yoCaras(D); if (!Y.el) return; const viejo = S.style.background; yoMonta(); S.querySelector('.yo-ge').scrollLeft = pos; Y.es[0].classList.remove('viva'); vib([10, 30, 20]); yoLanza({n:34, d:1100}); setTimeout(() => yoLlega(true), 260); await tween(900, k => { Y.o = Math.min(1, k * 1.7); Y.gi = -540 * (1 - yoFin(k)); if (Y.ca) Y.ca.k = Math.min(1, k * 1.25); }); Y.gi = 0; Y.o = 1; Y.ca = null; yoToca(); yoSellos(D).then(yoYa);
}
function yoGestos(S){
  S.onpointerdown = e => { if (e.button || Y.dg || Y.sa || Y.ca) return; if (Y.in){ Y.in.corta = true; return; } Y.dg = {id:e.pointerId, x:e.clientX, y:e.clientY, e:null, l:e.timeStamp, lx:e.clientX, ly:e.clientY, v:0, fila:!!e.target.closest('.yo-ge')}; yoToca(); };
  S.onpointermove = e => { const g = Y.dg; if (!g || g.id !== e.pointerId) return; const dx = e.clientX - g.x, dy = e.clientY - g.y, id = Y.D.sc[Math.round(Y.pos)]; if (!g.e){ if (Math.hypot(dx, dy) < 8) return; g.e = Math.abs(dy) > Math.abs(dx) * .9 ? 'y' : g.fila ? 'n' : 'x'; g.x = e.clientX; g.y = e.clientY; g.p = Y.pos; g.to = Y.pos; if (g.e === 'n') return; S.dataset.mov = 1; if (g.e === 'y'){ Y.meta = null; Y.pv = 0; } g.b = {0:Y.gi, 1:Y.or, 2:Y.n, 3:0}[id] ?? 0; Y.gm = Y.om = Y.nm = null; Y.gv = Y.ov = Y.nv = 0; Y.nk = Y.nd = 0; try { S.setPointerCapture(e.pointerId); } catch(z){} yoToca(); return; }
    const dt = Math.max(1, e.timeStamp - g.l), m = g.e === 'y' ? e.clientY - g.ly : e.clientX - g.lx; g.v = g.v * .6 + m / dt * .4; g.l = e.timeStamp; g.lx = e.clientX; g.ly = e.clientY; Y.toq = performance.now(); holdAnim(500);
    if (g.e === 'y'){ const n = Y.D.sc.length - 1; let to = g.p - dy / (Y.H * .55); if (to < 0) to *= .18; if (to > n) to = n + (to - n) * .18; g.to = Math.max(Math.round(g.p) - 1, Math.min(Math.round(g.p) + 1, to)); } else if (id === 0) Y.gi = g.b + dx * .75; else if (id === 1 && Y.dr.length > 1){ Y.or = g.b - dx / (Y.W * .32); yoBebida(); } else if (id === 2){ Y.n = Math.max(-.3, Math.min(Y.D.N.length - .7, g.b - dx / (YS.col() * 1.17))); yoNoche(); } else if (id === 3) yoAngulo(e); };
  const fin = e => { const g = Y.dg; if (!g || g.id !== e.pointerId) return; Y.dg = null; if (g.e) setTimeout(() => delete S.dataset.mov, 60); const id = Y.D.sc[Math.round(Y.pos)]; yoToca(); if (g.e === 'y'){ const b = Math.round(g.p), d = g.to - b; Y.pv = Math.max(-6, Math.min(6, -g.v * 1000 / (Y.H * .55))); yoVe(b + (e.type === 'pointercancel' ? 0 : Math.abs(d) > .3 || Math.abs(g.v) > .3 && Math.sign(-g.v) === Math.sign(d) ? Math.sign(d) : 0)); } else if (g.e === 'x'){ const v = g.v * 1000; if (id === 0){ Y.gv = v * .75; Y.gm = Math.round((Y.gi + v * .3) / 180) * 180; if (Math.abs(v) > 900) yoLanza({n:22, d:800}); } if (id === 1){ Y.om = Math.round(Y.or - v / (Y.W * .32) * .12); Y.ov = -v / (Y.W * .32) * .5; const f = Y.om, w = Y.or; Y.or = f; yoBebida(); Y.or = w; } if (id === 2){ Y.nm = Math.max(0, Math.min(Y.D.N.length - 1, Math.round(Y.n - v / YS.col() * .22))); } } else if (e.type === 'pointerup' && !e.target.closest('button')){ if (id === 2){ const i = Math.round(Y.n + (e.clientX - S.getBoundingClientRect().left - Y.W / 2) / (YS.col() * 1.17)); if (Y.D.N[i] && e.clientY - S.getBoundingClientRect().top > Y.H * .5){ Y.nm = i; vib(6); } } if (id === 3) yoAngulo(e); if (id === 1 && Y.dr.length > 1 && Math.abs(e.clientX - Y.W / 2) > 40){ Y.om = Math.round(Y.or) + (e.clientX > Y.W / 2 ? 1 : -1); const w = Y.or; Y.or = Y.om; yoBebida(); Y.or = w; } yoYa(); } }; S.onpointerup = S.onpointercancel = fin; S.onwheel = e => { e.preventDefault(); if (Y.meta == null && !Y.in && Math.abs(e.deltaY) > 8) yoVe(Math.round(Y.pos) + Math.sign(e.deltaY)); };
}
function yoAngulo(e){ const r = Y.el.getBoundingClientRect(), x = e.clientX - r.left - Y.W / 2, y = e.clientY - r.top - Y.H * .475; if (Math.hypot(x, y) > YS.R3() * 1.3 || Math.hypot(x, y) < 20) return; const i = Math.floor((Math.atan2(y, x) / 6.28318 + .25 + 1) % 1 * 24) % 24; if (i - Y.ha > 12) Y.ha += 24; else if (Y.ha - i > 12) Y.ha -= 24; yoPonHora(i, true); yoYa(); }
document.addEventListener('keydown', e => { if (view !== 'stats' || !Y.el || Y.in || document.querySelector('.sheet-w')) return; if (e.key === 'ArrowDown' || e.key === 'ArrowUp'){ e.preventDefault(); yoVe(Math.round(Y.pos) + (e.key === 'ArrowDown' ? 1 : -1)); } });
async function renderStats(){
  const el = $('#view'), pid = statsPid && person(statsPid) ? statsPid : me, D = yoDatos(pid); if (!D.p){ el.innerHTML = ''; return; } const firma = JSON.stringify([D.p.name, D.p.emoji, D.n, D.pts, D.agua, D.hf | 0, D.rec.map(r => r.b), people.length]);
  if (Y.el && Y.el.isConnected && Y.pid === pid){ if (firma === Y.sg || Y.in || Y.ca || Y.sa || Y.dg) return; Y.sg = firma; const cara = Y.D.p.emoji + Y.D.p.name + Y.D.lv + Y.D.pts !== D.p.emoji + D.p.name + D.lv + D.pts; Y.D = D; Y.pos = Math.min(Math.round(Y.pos), D.sc.length - 1); Y.meta = null; if (cara) await yoCaras(D); await yoSellos(D); if (!Y.el.isConnected) return; yoMonta(); yoLlega(); yoYa(); return; }
  cancelAnimationFrame(Y.raf); const lisa = RM || quietly; el.innerHTML = `<div class="yo" id="yo"><canvas class="yo-fx" aria-hidden="true"></canvas><div class="yo-es"></div><div class="yo-pt" aria-hidden="true"></div>${pid === me && wrapAno() && wrapVale(wrapAno().y) ? `<button class="yo-wr">Tu Wrap ${wrapAno().y}</button>` : ''}<button class="yo-sg" aria-label="Siguiente">${icoV('<path d="M5 9l7 7 7-7"/>', 2.6)}</button></div>`; const S = el.firstElementChild;
  Object.assign(Y, {el:S, pid, D, sg:firma, pos:0, meta:null, pv:0, gi:0, gm:null, gv:0, o:1, in:null, ca:null, sa:null, dg:null, raf:0, t:0, toq:performance.now(), amp:lisa ? 0 : 1, gl:-1, fl:0, raf_:[], viva:null}); if (FG.monta()) S.insertBefore(FG.cv, S.querySelector('.yo-es')); else { Y.fb = document.createElement('div'); Y.fb.className = 'yo-fb'; Y.fb.innerHTML = av(D.p); S.insertBefore(Y.fb, S.querySelector('.yo-es')); }
  { const w = S.querySelector('.yo-wr'); if (w) w.onclick = e => { e.stopPropagation(); abreWrap(); }; } yoGestos(S); S.querySelector('.yo-sg').onclick = () => { if (!Y.in && !Y.ca && !Y.sa) yoVe(Math.round(Y.pos) === Y.D.sc.length - 1 ? 0 : Math.round(Y.pos) + 1); }; yoMonta(); if (!lisa){ Y.in = {u:-1}; } S.style.background = `var(${lisa ? '--yb' : '--yd'})`;
  await Promise.race([Promise.all([document.fonts.load('900 40px Anybody'), loadSrc('iconos/corona.webp').then(i => { Y.cor = i; }).catch(() => {})]), new Promise(r => setTimeout(r, 900))]); if (Y.el !== S || !S.isConnected) return; yoMide(); if (FG.va){ await yoCaras(D); if (Y.el !== S) return; }
  if (lisa){ yoLlega(true); yoPinta(performance.now()); if (!RM) yoYa(); } else { const e = document.createElement('p'); e.className = 'yo-ti'; e.textContent = D.isMe ? 'Desbloqueando' : 'Desbloqueando a ' + D.p.name; e.setAttribute('aria-hidden', 'true'); S.appendChild(e); Y.in = {u:Y.visto ? 1 : 0, e}; Y.visto = true; holdAnim(3600); yoYa(); }
  if (FG.va) yoSellos(D).then(yoYa); let w = Y.W, h = Y.H; new ResizeObserver(() => { if (Y.el !== S || !S.clientHeight || (Math.abs(S.clientHeight - h) < 2 && S.clientWidth === w) || document.querySelector('.sheet-w')) return; w = S.clientWidth; h = S.clientHeight; yoMide(); yoYa(); }).observe(S);
}
document.addEventListener('visibilitychange', () => { if (!document.hidden && view === 'stats' && Y.el){ if (FG.va && FG.cv && FG.cv.getContext('webgl').isContextLost()){ Y.el = null; render(); } else yoToca(); } });

/* ================= GRUPO ================= */
function cssVar(n){ return getComputedStyle(document.body).getPropertyValue(n).trim(); }
function inRange(nightK, range){
  if (range === 'all') return true;
  const diff = (keyDate(tonightKey()) - keyDate(nightK)) / 864e5;
  return diff < Number(range) && diff >= 0;
}
/* ================= PRUEBAS DEL DELITO ================= */
let fotos = {}, likes = {}, fotosFirst = true;
const imgCache = {}; let imgQueue = [], imgActive = 0;
const likeCount = id => Object.values(likes).filter(l => l.photo === id).length;
const iLiked = id => !!likes[`${id}__${me}`];
function fotoList(){ return Object.values(fotos).filter(f => person(f.pid) && !f.k && (f.g || MIB) === curG).sort((a,b) => a.ts - b.ts).map((f, i) => ({...f, n:i+1})); }
function subscribeFotos(){
  db.collection('fotos').onSnapshot(snap => {
    const next = {}; snap.docs.forEach(d => { const v = d.data(); if (v && v.pid) next[d.id] = {id:d.id, ...v}; });
    if (!fotosFirst) snap.docChanges().forEach(ch => { if (ch.type !== 'added') return; const v = ch.doc.data(); if (!v || v.pid === me || (v.g || MIB) !== curG || Date.now() - v.ts > 180000) return; const p = person(v.pid); if (p) toast(v.k ? `📸 ${emoTxt(p)} ${p.name} ha subido una foto de ${v.place || 'un sitio'}` : `📸 ${emoTxt(p)} ${p.name} ha publicado en Snapmatic`); });
    fotosFirst = false; fotos = next; if (view === 'comer') render(); else if (view === 'album' || view === 'fotos') softRender();
  }, () => {});
  db.collection('likes').onSnapshot(snap => {
    const next = {}; snap.docs.forEach(d => { const v = d.data(); if (v && v.photo) next[d.id] = v; });
    likes = next; if (view === 'fotos') softRender();
  }, () => {});
}
function needImg(id){
  if (imgCache[id]) return;
  imgCache[id] = 'loading'; imgQueue.push(id); pumpImgs();
}
const getImgDoc = id => { const ref = db.collection('fotoimg').doc(id); return isFB() ? ref.get({source:'cache'}).then(s => s.exists ? s : ref.get()).catch(() => ref.get()) : ref.get(); };
function pumpImgs(){
  while (imgActive < 4 && imgQueue.length){
    const id = imgQueue.shift(); imgActive++;
    getImgDoc(id).then(s => { const v = s.exists ? s.data() : null; imgCache[id] = v && v.img ? v.img : 'error'; })
      .catch(() => { imgCache[id] = 'error'; })
      .finally(() => { imgActive--; paintImg(id); pumpImgs(); });
  }
}
function paintImg(id){
  const v = imgCache[id];
  document.querySelectorAll(`img[data-foto="${id}"]`).forEach(i => { i.classList.remove('loading'); if (v && v !== 'error' && v !== 'loading') i.src = v; else if (v === 'error') i.alt = 'Esta prueba ha desaparecido misteriosamente'; });
}
const isImg = v => typeof v === 'string' && /^data:image\/(jpeg|png|webp);base64,/.test(v);
const THUMB = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 10v11H4a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1z"/><path d="M7 10l4-7a2.5 2.5 0 0 1 2.5 3L13 10h6a2 2 0 0 1 2 2.3l-1.3 7A2 2 0 0 1 17.7 21H7"/></svg>';
const likeBtn = f => `<button class="like" data-like="${f.id}" aria-pressed="${iLiked(f.id)}" aria-label="Pulgar arriba, ${likeCount(f.id)}">${THUMB}<span>${likeCount(f.id)}</span></button>`;
function compressPhoto(img){
  let side = 900, q = .82, url = '';
  for (let tries = 0; tries < 8; tries++){
    const k = Math.min(1, side / Math.max(img.width, img.height));
    const c = document.createElement('canvas'); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
    c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
    url = c.toDataURL('image/jpeg', q);
    if (url.length < 190000) return url;
    if (q > .55) q -= .1; else side = Math.round(side * .8);
  }
  return url;
}
// guarda imagen y ficha a la vez: con Firebase las dos quedan en la cola del móvil aunque se cierre la app
async function guardaFoto(url, meta){
  const ref = db.collection('fotos').doc(), id = ref.id, img = () => db.collection('fotoimg').doc(id).set({img:url}), ficha = () => ref.set(meta);
  imgCache[id] = url; fotos[id] = {id, ...meta};
  const p = isFB() ? Promise.all([img(), ficha()]) : img().then(ficha);
  p.catch(() => { delete fotos[id]; });
  return conPrisa(p, 3000);
}
const EN_COLA = 'Hay poca cobertura: la foto se subirá sola en cuanto pueda.';
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('#fotoModal').hidden){ shut($('#fotoModal')); } });

/* ================= LAS CRÓNICAS DE TABERNIA ================= */
const RANKS = [[9,'Legendaria','#D9A21B','#8A5E00'],[7.5,'Épica','#8E5BD8','#5B2E9E'],[6,'Rara','#2F86C4','#1D5A86'],[4.5,'Común','#8C8470','#5A5446'],[0,'Maldita','#B5382A','#8A2418']];
const rankFor = avg => RANKS.find(r => avg >= r[0]) || RANKS[RANKS.length - 1];
const notaColor = n => `hsl(${Math.round((n - 1) * 13)},72%,52%)`;
const placeKey = n => String(n || '').trim().toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/\s+/g, ' ');
const QUIPS = n => n >= 9 ? 'Nivel leyenda.' : n >= 7 ? 'Buen sitio, sí señor.' : n >= 5 ? 'Ni fu ni fa.' : n >= 3 ? 'Mejorable…' : 'Que lo cierren.';
function knownPlaces(t){
  const m = {};
  allFich().filter(x => (!t || x.t === t) && x.place).forEach(x => { const k = placeKey(x.place); (m[k] = m[k] || {name:x.place, n:0}).n++; });
  return Object.values(m).sort((a,b) => b.n - a.n).map(x => x.name);
}
// a las 2 h pregunta si sigo; cierra mis fichajes olvidados y, si aún puede ser que siga dentro, lo pregunta también
const plazoVuelta = x => x.auto === 3 ? x.ts + AUTO_AFTER : x.autoAt + AUTO_ASK;
const autoDone = new Set();
function fichAutoCheck(){
  if (!me || dbState !== 'ok' || readOnly || $('#app').hidden) return;
  allFich().filter(s => s.pid === me && autoDue(s) && !autoDone.has(s.ts)).forEach(s => {
    autoDone.add(s.ts);
    const c = cierre(s); setFields(s, {out:c.out, auto:c.corto ? 3 : true, autoAt:c.at, asked:false});
  });
  const box = $('#rateModal'); if (!box.hidden || document.querySelector('.sheet-w,.gu') || view === 'casino') return; // en mitad de una partida no se interrumpe
  const now = Date.now();
  const s = allFich().filter(x => x.pid === me && x.auto && !x.asked && x.autoAt && now >= x.autoAt && now < plazoVuelta(x) && !openSession(me)).sort((a, b) => b.ts - a.ts)[0];
  if (s){ sigues(s); return; }
  const ab = openSession(me); if (porConfirmar(ab) && !yaVisto('sigues', String(ab.ts))){ sigues(ab); return; }
  // ya no puede seguir allí: solo avisamos de lo que se le ha contado
  const late = allFich().filter(x => x.pid === me && x.auto && !x.asked && x.autoAt && now >= plazoVuelta(x)).sort((a, b) => b.ts - a.ts)[0];
  if (late) tellAuto(late);
}
function tellAuto(s){
  const P = PLACES[s.t]; const box = $('#rateModal'); box.hidden = false;
  // se marcan todos los cierres automáticos pendientes de avisar, para no avisar de uno en uno
  allFich().filter(x => x.pid === me && x.auto && !x.asked && x.ts !== s.ts).forEach(x => setFields(x, {asked:true}));
  setFields(s, {asked:true});
  box.innerHTML = `<div class="tcard rate-card auto-card">
    <div class="ttop"><span class="tstep">Fichaje cerrado solo</span></div>
    <div class="tbody">
      <div class="rate-ico" style="--fc:${P.hi}">${icoG(s.t)}</div>
      <h2>Tu último fichaje no se cerró</h2>
      <p class="auto-txt">Fichaste ${P.en}${s.place ? ' (' + esc(s.place) + ')' : ''} el ${esc(fmtNightLong(s.night))} y no desfichaste, así que te hemos contado</p>
      <div class="auto-big"><b>${fmtPts(Math.round((s.out - s.ts) / 360e3) / 10)}</b><span>horas</span></div>
      <div class="hint">Si estuviste más o menos, ajústalo en «Corregir mi último fichaje».</div>
      <button class="btn" data-ok>Entendido</button>
    </div></div>`;
  const close = () => { shut(box); render(); };
  box.querySelector('[data-ok]').onclick = close;
  box.onclick = e => { if (e.target === box) close(); };
}
// vuelve a poner en marcha un fichaje (o confirma el que sigue abierto)
function sigoDentro(s){
  const id = `${s.pid}__${s.doc || s.night}`;
  writeArr('fichajes', id, itemsOf('fichajes', id).map(it => { if (it.ts !== s.ts) return it; const n = {...it, ok:Date.now(), asked:true}; ['out', 'outPor', 'auto', 'autoAt', 'edited'].forEach(k => delete n[k]); return n; }));
  autoDone.delete(s.ts);
}
// el portero pregunta: ¿sigues aquí? (abierto: antes de las 3 h; cerrado: ya te ha desfichado y puedes volver)
function sigues(s){
  const ab = !s.out, P = PLACES[s.t], horas = ab ? '' : fmtDur(s.out - s.ts).replace(' 00 min', ''), c = cierre({ts:s.ts}), si = esc(s.place || P.n), k = ab ? Math.max(0, Math.min(1, (c.at - Date.now()) / HORA)) : 0; if (ab) marcaVisto('sigues', String(s.ts)); else setFields(s, {asked:true});
  const h = sheet(`<div class="bar-sh sg" style="--fc:${P.hi}"><div class="sg-p"><div class="sg-m" aria-hidden="true"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="54"/><circle class="v" cx="60" cy="60" r="54" pathLength="100" style="--q:${(100 - k * 100).toFixed(1)}"/></svg><i><img src="niveles/2.webp" alt="">${PU_GAFAS}</i></div>
      <h2 class="pu-bo va">${`¿Sigues en ${si}?`.split(' ').map((w, i) => `<span style="--i:${i}">${w}</span>`).join(' ')}</h2></div>
    <p>${ab ? `Si no me dices nada, te desficho a las <b>${fmtTime(c.at)}</b>.` : s.auto === 3 ? `No me dijiste nada y te desfiché a las <b>${fmtTime(s.out)}</b>. Te cuento ${horas}.` : `Llegaste a las 12 horas y te he desfichado. Te cuento ${horas}.`}</p>
    <button class="btn" data-si>Sigo aquí</button><button class="btn ghost" data-no>Ya me fui</button></div>`, {label:'¿Sigues aquí?'});
  h.el.querySelector('[data-si]').onclick = () => { if (!canWrite()) return; sigoDentro(s); vib([20, 40, 30]); h.close(); render(); toast(ab ? 'Oído. Aguantas hasta las 12 horas.' : `Vuelves a estar dentro${s.place ? ' de ' + s.place : ''}. El reloj no ha parado.`); };
  h.el.querySelector('[data-no]').onclick = () => { h.close(); if (ab){ if (navigator.onLine === false) checkOut(Date.now()); else setTimeout(() => openTodos({solo:true}), RM ? 0 : 260); return; } render(); toast(`Hecho. Te quedan contadas ${horas}.`, {label:'Corregir', fn:openEditFich}); };
}
// cada minuto: preguntar, cerrar y, si alguien ha pasado de «dentro» a «fuera» por la hora, repintar la portada
let dentroK = ''; setInterval(() => { fichAutoCheck(); if (view !== 'mine' || !me || $('#app').hidden || document.hidden) return; const k = people.filter(p => openSession(p.id)).map(p => p.id).join() + porConfirmar(openSession(me)); if (dentroK && dentroK !== k && !document.querySelector('.sheet-w')) softRender(); dentroK = k; }, 60000);
function setFields(s, fields){
  const id = `${s.pid}__${s.doc || s.night}`;
  writeArr('fichajes', id, itemsOf('fichajes', id).map(it => it.ts === s.ts ? {...it, ...fields} : it));
}
// mi última nota a un sitio (la nota se pone una vez por sitio; vale la última)
const myNota = (t, place, pid = me) => place ? allFich().filter(x => x.pid === pid && x.t === t && x.nota && placeKey(x.place) === placeKey(place)).sort((a, b) => b.ts - a.ts)[0] : null;
// al desfichar solo se pregunta la nota si aún no has puntuado ese sitio
function maybeRate(s){ if ((s && s.place && myNota(s.t, s.place)) || !$('#rateModal').hidden || document.querySelector('.sheet-w')) return; askRating(s); }
function askRating(s){
  if (!s || !PLACES[s.t]) return;
  if (s.t === 'resto') return askRestoRating(s);
  rateOf = s.ts;
  const P = PLACES[s.t]; const box = $('#rateModal'); box.hidden = false;
  const sugg = knownPlaces(s.t).slice(0, 8), antes = myNota(s.t, s.place)?.nota;
  box.innerHTML = `<div class="tcard rate-card">
    <div class="ttop"><span class="tstep">${P.rate} visitada</span><button class="tskip" data-x>Ahora no</button></div>
    <div class="tbody">
      <div class="rate-ico" style="--fc:${P.hi}">${icoG(s.t)}</div>
      <h2>¿Qué nota le das ${s.place ? 'a ' + esc(s.place) : 'al sitio'}?</h2>
      ${s.place ? '' : `<input class="txt" id="rateName" maxlength="40" placeholder="¿Cómo se llama el sitio?" aria-label="Nombre del sitio">
        ${sugg.length ? `<div class="rate-sugg">${sugg.map(n => `<button type="button" class="seg" data-name="${esc(n)}">${esc(n)}</button>`).join('')}</div>` : ''}`}
      <div class="rate-grid">${Array.from({length:10}, (_, i) => `<button type="button" data-n="${i+1}" aria-pressed="${antes === i + 1}" style="--nc:${notaColor(i+1)}" aria-label="Nota ${i+1}">${i+1}</button>`).join('')}</div>
      <div class="err" id="rateErr" role="alert"></div>
      <div class="hint">${antes ? `Ahora tiene un ${antes} tuyo. ` : s.out ? fmtDur(Math.max(0, sessEnd(s) - s.ts)) + ' ' + P.en + '. ' : ''}Un toque y listo.</div>
    </div></div>`;
  const close = () => { shut(box); };
  box.querySelector('[data-x]').onclick = close;
  box.onclick = e => { if (e.target === box) close(); };
  box.querySelectorAll('[data-name]').forEach(b => b.onclick = () => { $('#rateName').value = b.dataset.name; });
  box.querySelectorAll('[data-n]').forEach(b => b.onclick = () => {
    const n = Number(b.dataset.n);
    const name = (s.place || ($('#rateName')?.value || '')).trim().slice(0, 40);
    if (!name){ $('#rateErr').textContent = 'Dinos cómo se llama, que si no no cuenta.'; $('#rateName').focus(); return; }
    if (!canWrite()) return;
    setFields(s, {nota:n, place:name}); close(); render();
    toast(`${n}/10 para ${name}. ${QUIPS(n)}`);
    if (s.t === 'disco' && !discoFotos(placeKey(name)).length) toast(`¿Hay foto heavy de ${name}? Va detrás del cromo.`, {label:'Subirla', ms:10000, fn:() => openDiscoFoto(placeKey(name))});
  });
  setTimeout(() => { const i = $('#rateName'); if (i) i.focus({preventScroll:true}); }, 60);
}
function realm(t, c){ // c: solo los de esa ciudad
  const m = {};
  allFich().filter(s => s.t === t && s.place && (!c || ciuK(s) === c)).forEach(s => {
    const k = placeKey(s.place); const e = m[k] = m[k] || {names:{}, visits:[], notas:[]};
    e.names[s.place] = (e.names[s.place] || 0) + 1; e.visits.push(s); if (s.nota) e.notas.push(s);
  });
  return Object.values(m).map(e => ({
    name: Object.entries(e.names).sort((a,b) => b[1] - a[1])[0][0],
    // una nota por persona: la última que puso
    visits: e.visits, notas: (ns => ns.filter((s, i) => ns.findIndex(o => o.pid === s.pid) === i))(e.notas.sort((a,b) => b.ts - a.ts)),
    avg: null,
    last: Math.max(...e.visits.map(v => v.ts)),
    who: [...new Set(e.visits.map(v => v.pid))].filter(person)
  })).map(p => ({...p, avg: p.notas.length ? p.notas.reduce((a, s) => a + s.nota, 0) / p.notas.length : null})).sort((a,b) => (b.avg ?? -1) - (a.avg ?? -1) || b.visits.length - a.visits.length);
}
/* La ciudad vive en js/ciudad.js y solo se descarga al entrar en Tabernia */
let ciudad = null, ciudadReq = null;
function cargaCiudad(){
  return ciudadReq = ciudadReq || new Promise((ok, no) => { const e = document.createElement('script'), v = (document.querySelector('script[src*="js/app.js"]')?.src.split('?v=')[1]) || ''; e.src = 'js/ciudad.js' + (v ? '?v=' + v : ''); e.onload = ok; e.onerror = () => { ciudadReq = null; no(new Error('sin red')); }; document.head.appendChild(e); }).then(() => {
    ciudad = window.LRCiudad({RM, vib, esc, plural, fmtPts, hashStr, store, sheet, toast, av, ART, loadSrc, emoTxt, yoPal, person, realm, restos, placeKey, rankFor, notaColor, TMAP, allFich, openSession, askRating, checkIn, openDiscoFoto, setView, fmtNight, nightKey, holdAnim, render, ciudades, ciuK, ciudadHoy:(id, h) => placeKey(ciudadHoy(id, h)), mueveSitio, mon:{COSAS, saldo, cuesta, tengo, compra, ponte, miCasa, casasDe, misCiudades, puesto:id => ecoDoc(id).puesto || {}, cosas:id => ecoDoc(id).cosas || [], pinta:ecoPinta, abre:abreMonedas, I:MON_I}, me:() => me, people:() => people, grupo:() => curG || MIB, frases:() => frases().filter(f => abiertas(f.night)).map(f => f.txt)});
  });
}
async function renderTabernia(){
  const el = $('#view'), S0 = $('#ci'); if (S0 && ciudad && ciudad.el === S0){ ciudad.datos(); return; } if (S0) return; const qt = quietly;
  el.innerHTML = `<div class="ci" id="ci"><p class="ci-cg"><i></i><i></i><i></i></p></div>`; const S = el.firstElementChild;
  try { await cargaCiudad(); if (!S.isConnected) return; if (await ciudad.monta(S, {quieto:qt})) return; } catch(e){ console.error(e); if (!S.isConnected) return; }
  // sin 3D: la lista de siempre
  S.className = 'ci-pl'; S.innerHTML = `<h1>Tabernia</h1>${[['bar', 'Bares'], ['disco', 'Discotecas']].map(([t, n]) => { const l = realm(t); return l.length ? `<div class="ci-li"><h3>${n}</h3>${l.map(p => `<button data-t="${t}" data-k="${esc(p.name)}"><b style="--rk:${p.avg != null ? rankFor(p.avg)[2] : '#8D86A0'}">${p.avg != null ? fmtPts(p.avg) : '?'}</b><span>${esc(p.name)}<small>${plural(p.visits.length, 'visita', 'visitas')}. Toca para fichar.</small></span></button>`).join('')}</div>` : ''; }).join('') || '<p>Todavía no hay sitios. Ficha en un bar y aparecerá aquí.</p>'}`; S.querySelectorAll('[data-k]').forEach(b => b.onclick = () => checkIn(b.dataset.t, null, b.dataset.k));
}

/* ================= COMILONAS (restaurantes) ================= */
const PRECIOS = [[1,'menos de 15 €'],[2,'15 a 25 €'],[3,'25 a 40 €'],[4,'más de 40 €']];
const C_RANKS = [[9,'Para chuparse los dedos','#E0182D'],[7.5,'Muy rico','#FF2E88'],[6,'Se deja comer','#B08A3E'],[4.5,'Comestible','#6E6A72'],[0,'Ni el perro se lo come','#3A3A40']];
const cRank = avg => C_RANKS.find(r => avg >= r[0]) || C_RANKS[C_RANKS.length - 1];
const C_QUIPS = n => n >= 9 ? 'Para chuparse los dedos.' : n >= 7 ? 'Se repite fijo.' : n >= 5 ? 'Ni fu ni fa.' : n >= 3 ? 'Mejor en casa.' : 'Que le den la estrella Michelin al revés.';
const eurHtml = v => `<span class="cr-eur" aria-label="${PRECIOS[Math.round(v) - 1]?.[1] || ''} por cabeza">${[1,2,3,4].map(i => `<i class="${i <= Math.round(v) ? 'on' : ''}">€</i>`).join('')}</span>`;
let restoList = null, crSort = 'nota', crTipo = 'all';
let crMode = (() => { try { return localStorage.getItem('ronda_crmode') || 'lista'; } catch(e){ return 'lista'; } })();
const TIPOS = [['italiano','Italiano','#3BAA5C'],['japones','Japonés','#F06292'],['chino','Chino','#E53935'],['asiatico','Asiático','#FB8C00'],['mexicano','Mexicano','#7CB342'],
  ['espanol','Español','#FFC83A'],['tapas','Tapas','#FFB74D'],['asador','Asador','#A1887F'],['marisco','Marisco','#29B6F6'],['burger','Hamburguesas','#C68B59'],
  ['indio','Indio','#FF7043'],['peruano','Peruano','#AB47BC'],['arabe','Árabe','#D4A15A'],['veggie','Vegetariano','#66BB6A'],['brunch','Brunch','#FFD54F'],['otro','Otro','#B0BEC5']];
const TMAP = Object.fromEntries(TIPOS.map(t => [t[0], t]));
const tipoChip = k => TMAP[k] ? `<span class="cr-tipo" style="--tc:${TMAP[k][2]}">${TMAP[k][1]}</span>` : '';
// a la vista, las seis cocinas que más se repiten en la cuadrilla (y la elegida); el resto, tras «Más»
function tipoChips(sel){
  const n = {}; allFich().forEach(x => { if (x.t === 'resto' && x.tipo) n[x.tipo] = (n[x.tipo] || 0) + 1; });
  const l = [...TIPOS].sort((a, b) => (n[b[0]] || 0) - (n[a[0]] || 0));
  return `<div class="cr-q">¿Qué tipo de cocina?</div><div class="cr-chips cr-tipos corto">${l.map(([k, t], i) => `<button type="button" class="seg ${i > 5 ? 'resto' : ''}" data-tipo="${k}" aria-pressed="${sel === k}">${t}</button>`).join('')}<button type="button" class="seg mas" onclick="this.parentNode.classList.remove('corto')">Más…</button></div>`;
}
// el tipo de un restaurante es el que más ha puesto la cuadrilla (a igualdad, el más reciente)
// tipos que David dijo a mano para los restaurantes de antes de las etiquetas (si alguien elige otro, manda el suyo)
const TIPO_SEED = {'florentine':'italiano', 'florentine madrid':'italiano', 'sushi mochi':'japones'};
const restoTipo = name => { const k = placeKey(name), c = {}; allFich().filter(x => x.t === 'resto' && x.tipo && TMAP[x.tipo] && placeKey(x.place) === k).forEach(x => { c[x.tipo] = (c[x.tipo] || 0) + 1 + x.ts / 1e16; }); return Object.entries(c).sort((a, b) => b[1] - a[1])[0]?.[0] || TIPO_SEED[k] || null; };
const starsHtml = avg => `<span class="gd-stars" role="img" aria-label="${fmtPts(Math.round(avg) / 2)} de 5 estrellas"><span class="bg" aria-hidden="true">★★★★★</span><span class="fg" aria-hidden="true" style="width:${Math.max(0, Math.min(100, avg * 10)).toFixed(1)}%">★★★★★</span></span>`;
const comentIn = (id, v) => `<div class="cr-q">Un comentario para la guía <small>(opcional)</small></div><input class="txt" id="${id}" maxlength="120" placeholder="Por ejemplo: la mejor carbonara de Madrid" value="${esc(v || '')}" aria-label="Comentario para la guía">`;
const notaGrid = nota => `<div class="cr-q">Nota</div><div class="rate-grid">${Array.from({length:10}, (_, i) => `<button type="button" data-n="${i+1}" aria-pressed="${nota === i+1}" style="--nc:${notaColor(i+1)}" aria-label="Nota ${i+1}">${i+1}</button>`).join('')}</div>`;
const restoExtra = (p, ids, foto = '') => `<details class="cr-mas" ${p.precio || p.plato || p.coment || p.repe != null ? 'open' : ''}><summary><b>${p.nota ? 'Detalles' : 'Añadir detalles'}</b><small>precio, plato${foto ? ', foto' : ''}…</small></summary>
      <div class="cr-q">¿Cuánto por cabeza?</div>
      <div class="cr-chips">${PRECIOS.map(([v, l]) => `<button type="button" class="seg" data-p="${v}" aria-pressed="${p.precio === v}">${'€'.repeat(v)}<small>${l}</small></button>`).join('')}</div>
      <div class="cr-q">El plato que hay que pedir</div>
      <input class="txt" id="${ids[0]}" maxlength="40" placeholder="Por ejemplo: las croquetas" value="${esc(p.plato || '')}" aria-label="Plato recomendado">
      ${comentIn(ids[1], p.coment)}
      <div class="cr-q">¿Repetirías?</div>
      <div class="cr-chips"><button type="button" class="seg" data-r="1" aria-pressed="${p.repe === true}">Sí, volvería</button><button type="button" class="seg" data-r="0" aria-pressed="${p.repe === false}">Una y no más</button></div>${foto}</details>`;
// dice qué falta y te lleva hasta ello
function crFalta(errId, msg, sel){ const box = $('#rateModal'); $(errId).textContent = msg; let e = box.querySelector(sel); if (!e) return; if (e.tagName === 'INPUT') e.focus({preventScroll:true}); else e = e.closest('.cr-chips,.rate-grid')?.previousElementSibling || e; e.scrollIntoView({behavior:RM ? 'auto' : 'smooth', block:'center'}); }
function askRestoRating(s){
  if (!canWrite()) return; rateOf = s.ts;
  const box = $('#rateModal'); box.hidden = false;
  const prev = (s.nota ? s : (s.place ? myNota('resto', s.place) : null)) || {};
  const sugg = knownPlaces('resto').slice(0, 8);
  let nota = prev.nota || 0, precio = prev.precio || 0, repe = prev.repe ?? null, tipo = prev.tipo || (s.place ? restoTipo(s.place) : null);
  box.innerHTML = `<form class="tcard rate-card" id="crRateF" autocomplete="off">
    <div class="ttop"><span class="tstep">Comilona ${s.out ? 'terminada' : 'en marcha'}</span><button class="tskip" type="button" data-x>Ahora no</button></div>
    <div class="tbody">
      <div class="rate-ico" style="--fc:${PLACES.resto.hi}">${icoG('resto')}</div>
      <h2>¿Qué tal ${s.place ? esc(s.place) : 'el restaurante'}?</h2>
      ${s.place ? '' : `<input class="txt" id="rateName" maxlength="40" placeholder="¿Cómo se llama el restaurante?" aria-label="Nombre del restaurante">
        ${sugg.length ? `<div class="rate-sugg">${sugg.map(n => `<button type="button" class="seg" data-name="${esc(n)}">${esc(n)}</button>`).join('')}</div>` : ''}`}
      ${notaGrid(nota)}
      ${tipoChips(tipo)}
      ${restoExtra(prev, ['rPlato', 'rComent'])}
    </div>
    <div class="cr-ft"><div class="err" id="rateErr" role="alert"></div><button class="btn" type="submit">Guardar nota</button></div></form>`;
  const close = () => { shut(box); };
  const press = (sel, val, attr) => box.querySelectorAll(sel).forEach(b => b.setAttribute('aria-pressed', String(b.dataset[attr] === String(val))));
  box.querySelector('[data-x]').onclick = close;
  box.onclick = e => { if (e.target === box) close(); };
  box.querySelectorAll('[data-name]').forEach(b => b.onclick = () => { $('#rateName').value = b.dataset.name; const t = restoTipo(b.dataset.name); if (t){ tipo = t; press('[data-tipo]', tipo, 'tipo'); } });
  box.querySelectorAll('[data-tipo]').forEach(b => b.onclick = () => { tipo = b.dataset.tipo; press('[data-tipo]', tipo, 'tipo'); $('#rateErr').textContent = ''; });
  box.querySelectorAll('[data-n]').forEach(b => b.onclick = () => { nota = Number(b.dataset.n); press('[data-n]', nota, 'n'); $('#rateErr').textContent = ''; });
  box.querySelectorAll('[data-p]').forEach(b => b.onclick = () => { const v = Number(b.dataset.p); precio = precio === v ? 0 : v; press('[data-p]', precio, 'p'); });
  box.querySelectorAll('[data-r]').forEach(b => b.onclick = () => { const v = b.dataset.r === '1'; repe = repe === v ? null : v; press('[data-r]', repe == null ? 'x' : repe ? 1 : 0, 'r'); });
  $('#crRateF').onsubmit = e => {
    e.preventDefault();
    const name = (s.place || ($('#rateName')?.value || '')).trim().replace(/\s+/g, ' ').slice(0, 40);
    if (!name){ crFalta('#rateErr', 'Dinos cómo se llama, que si no no cuenta.', '#rateName'); return; }
    if (!nota){ crFalta('#rateErr', 'Falta la nota: toca un número del 1 al 10.', '[data-n]'); return; }
    if (!tipo){ crFalta('#rateErr', 'Falta el tipo de cocina, para los filtros de la guía.', '[data-tipo]'); return; }
    if (!canWrite()) return;
    const plato = $('#rPlato').value.trim().replace(/\s+/g, ' ').slice(0, 40), coment = $('#rComent').value.trim().replace(/\s+/g, ' ').slice(0, 120);
    setFields(s, {nota, place:name, precio: precio || null, plato, repe, tipo, coment});
    close(); render();
    toast(`${nota}/10 para ${name}. ${C_QUIPS(nota)}`);
  };
  setTimeout(() => { const i = $('#rateName'); if (i) i.focus({preventScroll:true}); }, 60);
}

const CAM_I = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13.5" r="3.5"/></svg>';
const GAL_I = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9.5" r="1.6"/><path d="M21 16l-5-5-9 9"/></svg>';
const PEN_I = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/></svg>';
const restoNuestras = k => Object.values(fotos).filter(f => f.k === 'resto' && f.pk === k && (f.g || MIB) === curG && person(f.pid)).sort((a, b) => b.ts - a.ts);
// las fotos de un restaurante valen para todos los grupos: primero las vuestras y luego las de los demás (sin decir de quién son)
const restoFotos = k => { const m = restoNuestras(k), ya = new Set(m.map(f => f.id)); return [...m, ...Object.values(fotos).filter(f => f.k === 'resto' && f.pk === k && !ya.has(f.id) && allPeople.some(p => p.id === f.pid)).sort((a, b) => b.ts - a.ts)]; };
const deOtro = f => (f.g || MIB) !== curG;
const crImg = (f, cls = '') => `<img class="${cls} loading" data-foto="${esc(f.id)}" ${isImg(imgCache[f.id]) ? `src="${imgCache[f.id]}"` : ''} alt="${esc(!deOtro(f) && f.caption || 'Foto del restaurante')}" loading="lazy">`;
function crLoadImgs(){ document.querySelectorAll('#crRoot img[data-foto]').forEach(i => { const id = i.dataset.foto; if (isImg(imgCache[id])) i.classList.remove('loading'); else needImg(id); }); }
async function restoUpload(file, name){
  if (!canWrite(!isFB()) || !file) return;
  let img; try { img = await loadImage(file); } catch(e){ toast(e.message); return; }
  let url; try { url = compressPhoto(img); } catch(e){ toast('No se ha podido preparar esta foto. Prueba con otra.'); return; }
  const box = $('#fotoModal'); box.hidden = false;
  box.innerHTML = `<div class="tcard rate-card"><div class="ttop"><button class="tskip" data-x>← Volver</button><span class="tstep">Foto del restaurante</span><span></span></div>
    <div class="tbody cr-up"><h2>${esc(name)}</h2><img src="${url}" alt="Vista previa">
      <input class="txt" id="cuCap" maxlength="50" placeholder="¿Qué se ve? Por ejemplo: la terraza" aria-label="Pie de foto">
      <div class="err" id="cuErr" role="alert"></div>
      <button class="btn" data-ok>${CAM_I} Subir foto</button>
      <div class="hint">La verá toda la cuadrilla en la ficha del restaurante.</div></div></div>`;
  const close = () => { shut(box); };
  box.querySelector('[data-x]').onclick = close;
  box.onclick = e => { if (e.target === box) close(); };
  box.querySelector('[data-ok]').onclick = async () => {
    const btn = box.querySelector('[data-ok]'); btn.disabled = true; btn.textContent = 'Subiendo…';
    try {
      const r = await guardaFoto(url, {pid:me, g:curG || MIB, ts:Date.now(), night:tonightKey(), k:'resto', place:name, pk:placeKey(name), frame:'polaroid', caption:$('#cuCap').value.trim().slice(0, 50)});
      close(); render(); toast(r === 'cola' ? EN_COLA : `Foto subida a ${name}. ¡Qué buena pinta!`);
    } catch(e){ btn.disabled = false; btn.textContent = 'Subir foto'; $('#cuErr').textContent = writeErrMsg(e); }
  };
}
function openRestoFoto(id){
  const f = fotos[id]; if (!f) return; const p = person(f.pid);
  const box = $('#fotoModal'); box.hidden = false; let armed = false;
  const close = () => { shut(box); };
  const draw = () => {
    box.innerHTML = `<div class="tcard cr-lb"><div class="ttop"><span class="tstep">${esc(f.place || 'Restaurante')}</span><button class="tskip" data-x>Cerrar</button></div>
      <img data-foto="${esc(f.id)}" class="loading" ${isImg(imgCache[f.id]) ? `src="${imgCache[f.id]}"` : ''} alt="${esc(f.caption || 'Foto del restaurante')}">
      <div class="tbody">${f.caption && !deOtro(f) ? `<b>${esc(f.caption)}</b>` : ''}<span class="hint">${deOtro(f) ? 'Foto de otra cuadrilla' : `${av(p)} ${esc(p?.name || '¿?')} · ${fmtNightLong(f.night)}`}</span></div>
      ${f.pid === me ? `<div class="tfoot"><span class="hint">La subiste tú.</span><button class="del ${armed ? 'arm' : ''}" data-del>${armed ? '¿Seguro? Toca otra vez' : 'Quitar foto'}</button></div>` : ''}</div>`;
    box.querySelector('[data-x]').onclick = close;
    const d = box.querySelector('[data-del]'); if (d) d.onclick = async () => {
      if (!armed){ armed = true; draw(); return; }
      if (!canWrite()) return;
      try { await db.collection('fotos').doc(f.id).delete(); db.collection('fotoimg').doc(f.id).delete().catch(() => {}); delete fotos[f.id]; close(); render(); toast('Foto quitada.'); }
      catch(e){ toast(writeErrMsg(e)); }
    };
    paintImg(f.id); needImg(f.id);
  };
  box.onclick = e => { if (e.target === box) close(); };
  draw();
}

// apuntar un restaurante sin haber fichado: crea la visita en ese día y pide la nota en el mismo paso
const mealOf = ts => { const h = new Date(ts).getHours(); return h >= 6 && h < 18 ? 'comida' : 'cena'; };
// visitas de otros a ese restaurante a las que me puedo sumar (si no tengo ya una ese día)
const crJoinable = p => { const seen = new Set(); return p.visits.filter(v => v.pid !== me && person(v.pid))
  .filter(v => !itemsOf('fichajes', `${me}__${v.night}`).some(it => it.t === 'resto' && placeKey(it.place) === p.key))
  .sort((a, b) => b.ts - a.ts).filter(v => { const k = v.night + mealOf(v.ts); if (seen.has(k)) return false; seen.add(k); return true; }).slice(0, 4); };
function addRestoManual(pre = {}){
  if (!canWrite()) return;
  const fixed = typeof pre.name === 'string' ? pre.name : '', joins = pre.joins || []; let join = joins.length ? 0 : -1;
  const box = $('#rateModal'); box.hidden = false;
  const sugg = knownPlaces('resto').slice(0, 8);
  const dayStr = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const today = new Date(), yest = new Date(Date.now() - 86400e3);
  let day = 'hoy', meal = new Date().getHours() < 18 ? 'comida' : 'cena', nota = 0, precio = 0, repe = null, file = null, tipo = fixed ? restoTipo(fixed) : null, tipoTouched = false;
  box.innerHTML = `<form class="tcard rate-card" id="crAddF" autocomplete="off">
    <div class="ttop"><span class="tstep">${fixed ? 'Yo también estuve' : 'Añadir restaurante'}</span><button class="tskip" type="button" data-x>Cancelar</button></div>
    <div class="tbody">
      <div class="rate-ico" style="--fc:${PLACES.resto.hi}">${icoG('resto')}</div>
      <h2>${fixed ? `¿Estuviste en ${esc(fixed)}?` : '¿Dónde comisteis?'}</h2>
      <input class="txt" id="caName" maxlength="40" placeholder="Nombre del restaurante" aria-label="Nombre del restaurante" value="${esc(fixed)}" ${fixed ? 'hidden' : ''}>
      ${!fixed && sugg.length ? `<div class="rate-sugg">${sugg.map(n => `<button type="button" class="seg" data-name="${esc(n)}">${esc(n)}</button>`).join('')}</div>` : ''}
      ${joins.length ? `<div class="cr-q">¿Con quién fuiste?</div>
        <div class="cr-chips">${joins.map((v, i) => `<button type="button" class="seg" data-join="${i}" aria-pressed="${i === join}">Con ${esc(person(v.pid)?.name || '¿?')} · ${fmtNight(nightKey(v.ts))} · ${mealOf(v.ts)}</button>`).join('')}<button type="button" class="seg" data-join="-1" aria-pressed="false">Otro día</button></div>` : ''}
      <div class="cr-when" id="caWhen" ${join >= 0 ? 'hidden' : ''}><div class="cr-q">¿Cuándo?</div>
        <div class="cr-chips">${[['hoy','Hoy'],['ayer','Ayer'],['otro','Otro día']].map(([k, l]) => `<button type="button" class="seg" data-day="${k}" aria-pressed="${day === k}">${l}</button>`).join('')}</div>
        <input type="date" id="caDate" value="${dayStr(yest)}" max="${dayStr(today)}" hidden aria-label="Día">
        <div class="cr-chips">${[['comida','Comida'],['cena','Cena']].map(([k, l]) => `<button type="button" class="seg" data-meal="${k}" aria-pressed="${meal === k}">${l}</button>`).join('')}</div></div>
      ${notaGrid(0)}
      ${tipoChips(tipo)}
      ${restoExtra({}, ['caPlato', 'caComent'], `<label class="seg cr-file">${CAM_I} <span id="caFileL">Añadir una foto</span><input type="file" accept="image/*" hidden id="caFile"></label>`)}
    </div>
    <div class="cr-ft"><div class="err" id="caErr" role="alert"></div><button class="btn" type="submit">Guardar restaurante</button></div></form>`;
  const close = () => { shut(box); };
  const press = (sel, val, attr) => box.querySelectorAll(sel).forEach(b => b.setAttribute('aria-pressed', String(b.dataset[attr] === String(val))));
  box.querySelector('[data-x]').onclick = close;
  box.onclick = e => { if (e.target === box) close(); };
  const autoTipo = () => { if (tipoTouched) return; tipo = restoTipo($('#caName').value); press('[data-tipo]', tipo || 'x', 'tipo'); };
  box.querySelectorAll('[data-name]').forEach(b => b.onclick = () => { $('#caName').value = b.dataset.name; $('#caErr').textContent = ''; autoTipo(); });
  $('#caName').addEventListener('input', autoTipo);
  box.querySelectorAll('[data-tipo]').forEach(b => b.onclick = () => { tipo = b.dataset.tipo; tipoTouched = true; press('[data-tipo]', tipo, 'tipo'); $('#caErr').textContent = ''; });
  box.querySelectorAll('[data-join]').forEach(b => b.onclick = () => { join = Number(b.dataset.join); press('[data-join]', join, 'join'); $('#caWhen').hidden = join >= 0; });
  box.querySelectorAll('[data-day]').forEach(b => b.onclick = () => { day = b.dataset.day; press('[data-day]', day, 'day'); $('#caDate').hidden = day !== 'otro'; });
  box.querySelectorAll('[data-meal]').forEach(b => b.onclick = () => { meal = b.dataset.meal; press('[data-meal]', meal, 'meal'); });
  box.querySelectorAll('[data-n]').forEach(b => b.onclick = () => { nota = Number(b.dataset.n); press('[data-n]', nota, 'n'); $('#caErr').textContent = ''; });
  box.querySelectorAll('[data-p]').forEach(b => b.onclick = () => { const v = Number(b.dataset.p); precio = precio === v ? 0 : v; press('[data-p]', precio, 'p'); });
  box.querySelectorAll('[data-r]').forEach(b => b.onclick = () => { const v = b.dataset.r === '1'; repe = repe === v ? null : v; press('[data-r]', repe == null ? 'x' : repe ? 1 : 0, 'r'); });
  $('#caFile').onchange = e => { file = e.target.files && e.target.files[0] || null; $('#caFileL').textContent = file ? 'Foto lista' : 'Añadir una foto'; };
  $('#crAddF').onsubmit = e => {
    e.preventDefault();
    const name = $('#caName').value.trim().replace(/\s+/g, ' ').slice(0, 40);
    if (!name){ crFalta('#caErr', 'Dinos cómo se llama el restaurante.', '#caName'); return; }
    if (!nota){ crFalta('#caErr', 'Falta la nota: toca un número del 1 al 10.', '[data-n]'); return; }
    if (!tipo){ crFalta('#caErr', 'Falta el tipo de cocina, para los filtros de la guía.', '[data-tipo]'); return; }
    const jv = join >= 0 ? joins[join] : null;
    const base = jv ? new Date(jv.ts) : day === 'hoy' ? new Date() : day === 'ayer' ? new Date(Date.now() - 86400e3) : new Date(($('#caDate').value || dayStr(yest)) + 'T12:00:00');
    if (isNaN(base)){ $('#caErr').textContent = 'Elige un día válido.'; return; }
    if (!jv) base.setHours(meal === 'comida' ? 14 : 21, 30, 0, 0);
    let ts = base.getTime(), out = jv ? (jv.out ? sessEnd(jv) : ts + 2 * 3600e3) : ts + 2 * 3600e3;
    if (out > Date.now()){ out = Date.now(); ts = Math.min(ts, out - 3600e3); }
    if (Date.now() - ts > 400 * 86400e3){ $('#caErr').textContent = 'Eso fue hace demasiado. Elige una fecha de este año.'; return; }
    const nk = nightKey(ts), id = `${me}__${nk}`;
    if (itemsOf('fichajes', id).some(it => it.t === 'resto' && placeKey(it.place) === placeKey(name))){ $('#caErr').textContent = 'Ya tienes ese restaurante apuntado ese día.'; return; }
    if (!canWrite()) return;
    const plato = $('#caPlato').value.trim().replace(/\s+/g, ' ').slice(0, 40), coment = $('#caComent').value.trim().replace(/\s+/g, ' ').slice(0, 120);
    const kn = jv || allFich().filter(x => x.t === 'resto' && placeKey(x.place) === placeKey(name)).pop(); // en la ciudad donde ya estaba
    writeArr('fichajes', id, [...itemsOf('fichajes', id), {t:'resto', ts, out, place:name, nota, precio: precio || null, plato, repe, tipo, coment, edited:true, manual:true, ...(kn ? {ciu:ciuDe(kn)} : {}), ...(jv ? {con:jv.pid} : {})}]);
    close(); render();
    toast(jv ? `Apuntado: estuviste en ${name} con ${person(jv.pid)?.name || 'la cuadrilla'}. ${C_QUIPS(nota)}` : `${name} apuntado con un ${nota}. ${C_QUIPS(nota)}`);
    if (file) setTimeout(() => restoUpload(file, name), 350);
  };
}
// cambia el nombre de un restaurante para toda la cuadrilla: fichajes y fotos
function renameResto(p){
  if (!canWrite()) return;
  const box = $('#rateModal'); box.hidden = false;
  box.innerHTML = `<form class="tcard rate-card" id="crRenF" autocomplete="off"><div class="ttop"><span class="tstep">Nombre y tipo</span><button class="tskip" type="button" data-x>Cancelar</button></div>
    <div class="tbody"><div class="rate-ico" style="--fc:${PLACES.resto.hi}">${PEN_I}</div><h2>¿Cómo se llama de verdad?</h2>
      <input class="txt" id="crRen" maxlength="40" value="${esc(p.name)}" aria-label="Nombre del restaurante">
      ${tipoChips(p.tipo)}
      <div class="err" id="crRenErr" role="alert"></div>
      <button class="btn" type="submit">Guardar</button>
      <div class="hint">Se cambia para toda la cuadrilla: visitas, notas, fotos y su sitio en la guía. Si pones el nombre de otro restaurante que ya está en la lista, se juntan en uno.</div></div></form>`;
  const close = () => { shut(box); };
  let tipo = p.tipo;
  box.querySelectorAll('[data-tipo]').forEach(b => b.onclick = () => { tipo = b.dataset.tipo; box.querySelectorAll('[data-tipo]').forEach(x => x.setAttribute('aria-pressed', String(x === b))); });
  box.querySelector('[data-x]').onclick = close;
  box.onclick = e => { if (e.target === box) close(); };
  $('#crRenF').onsubmit = e => {
    e.preventDefault();
    const name = $('#crRen').value.trim().replace(/\s+/g, ' ').slice(0, 40);
    if (!name){ $('#crRenErr').textContent = 'Escribe el nombre.'; return; }
    if (name === p.name && tipo === p.tipo){ close(); return; }
    if (!canWrite()) return;
    const old = p.key, docs = new Set(p.visits.map(v => `${v.pid}__${v.doc || v.night}`));
    docs.forEach(id => writeArr('fichajes', id, itemsOf('fichajes', id).map(it => it.t === 'resto' && placeKey(it.place) === old ? {...it, place:name, ...(tipo ? {tipo} : {})} : it)));
    restoNuestras(old).forEach(f => { const up = {place:name, pk:placeKey(name)}; fotos[f.id] = {...f, ...up}; db.collection('fotos').doc(f.id).update(up).catch(() => {}); });
    close(); render(); toast(name !== p.name ? `Ahora se llama ${name}. Cambiado para toda la cuadrilla.` : `Guardado: ${name} es ${TMAP[tipo]?.[1].toLowerCase() || 'otro'}.`);
  };
  setTimeout(() => { const i = $('#crRen'); if (i){ i.focus({preventScroll:true}); i.select(); } }, 60);
}
function restos(c){
  return realm('resto', c).map(p => {
    const pr = p.notas.filter(s => s.precio);
    const dishes = {}; p.visits.filter(s => s.plato).forEach(s => { const k = placeKey(s.plato); const d = dishes[k] = dishes[k] || {n:s.plato, c:0}; d.c++; });
    const rp = p.notas.filter(s => s.repe === true || s.repe === false);
    return {...p, key:placeKey(p.name), precio: pr.length ? pr.reduce((a, s) => a + s.precio, 0) / pr.length : null,
      dishes: Object.values(dishes).sort((a, b) => b.c - a.c), repeYes: rp.filter(s => s.repe).length, repeN: rp.length,
      tipo: restoTipo(p.name), comments: p.notas.filter(s => s.coment)};
  });
}
const CR_SUN = `<svg class="curtain" viewBox="0 0 400 300" preserveAspectRatio="none" aria-hidden="true"><defs>
  <linearGradient id="xoFold" x1="0" x2="1"><stop offset="0" stop-color="#5E0712"/><stop offset=".18" stop-color="#C3142A"/><stop offset=".32" stop-color="#7A0A18"/><stop offset=".5" stop-color="#D51A31"/><stop offset=".68" stop-color="#6A0814"/><stop offset=".84" stop-color="#B8132A"/><stop offset="1" stop-color="#4A050E"/></linearGradient>
  <radialGradient id="xoSpot" cx=".5" cy="0" r=".9"><stop offset="0" stop-color="#FFF3DF" stop-opacity=".22"/><stop offset="1" stop-color="#FFF3DF" stop-opacity="0"/></radialGradient></defs>
  <path d="M120 0H280L330 300H70Z" fill="url(#xoSpot)"/>
  <path d="M0 0H74C70 60 58 120 52 170C46 220 40 262 30 300H0Z" fill="url(#xoFold)"/>
  <path d="M400 0H326C330 60 342 120 348 170C354 220 360 262 370 300H400Z" fill="url(#xoFold)"/>
  <path d="M0 0H400V16C380 30 360 30 340 16C320 30 300 30 280 16C260 30 240 30 220 16C200 30 180 30 160 16C140 30 120 30 100 16C80 30 60 30 40 16C20 30 8 26 0 18Z" fill="url(#xoFold)"/>
  <path d="M0 18C8 26 20 30 40 16C60 30 80 30 100 16C120 30 140 30 160 16C180 30 200 30 220 16C240 30 260 30 280 16C300 30 320 30 340 16C360 30 380 30 400 16" fill="none" stroke="#C9A45C" stroke-width="1.5" opacity=".8"/></svg>`;
const XO_FLY = (x, y, s, r, c1, c2) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M0 0C-14-18-30-14-26 0C-24 10-10 10 0 2Z" fill="${c1}"/><path d="M0 0C14-18 30-14 26 0C24 10 10 10 0 2Z" fill="${c1}"/><path d="M0 2C-10 8-18 18-10 22C-4 24 0 12 0 4Z" fill="${c2}"/><path d="M0 2C10 8 18 18 10 22C4 24 0 12 0 4Z" fill="${c2}"/><rect x="-1.4" y="-6" width="2.8" height="26" rx="1.4" fill="#141416"/></g>`;
const CR_BOWL = `<svg class="bowl" viewBox="0 0 200 200" aria-hidden="true"><defs><radialGradient id="xoPlate" cx=".38" cy=".32" r=".8"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".7" stop-color="#F3EFE7"/><stop offset="1" stop-color="#D9D3C8"/></radialGradient></defs>
  <circle cx="100" cy="100" r="94" fill="url(#xoPlate)"/><circle cx="100" cy="100" r="66" fill="none" stroke="rgba(20,20,22,.07)" stroke-width="2"/>
  <path d="M58 150A68 68 0 0 1 44 76" fill="none" stroke="#E0182D" stroke-width="16" stroke-linecap="round"/>
  <path d="M50 64A68 68 0 0 1 66 46" fill="none" stroke="#E0182D" stroke-width="7" stroke-linecap="round"/>
  <path d="M124 156C140 148 152 134 158 114" fill="none" stroke="#FF2E88" stroke-width="5" stroke-linecap="round"/>
  <circle cx="160" cy="102" r="3" fill="#FF2E88"/><circle cx="161" cy="92" r="1.8" fill="#FF2E88"/>
  <circle cx="104" cy="104" r="12" fill="#C9A45C"/><circle cx="124" cy="94" r="7" fill="#C9A45C"/><circle cx="92" cy="122" r="5.5" fill="#B5882F"/>
  <path d="M106 86c8-16 26-18 32-8-9 3-20 9-32 8Z" fill="#3E8E5A"/>
  <circle cx="118" cy="122" r="2" fill="#141416"/><circle cx="84" cy="98" r="2" fill="#141416"/><circle cx="128" cy="112" r="1.6" fill="#141416"/>
  ${XO_FLY(146, 58, .9, 18, '#FF2E88', '#E0182D')}</svg>`;
const CR_DEFS = '';
const crRot = i => [-1.2, .9, -.6, 1.3, -1, .5][i % 6];
function crCard(p, i){
  const r = p.avg != null ? cRank(p.avg) : null; const ph = restoFotos(p.key);
  return `<details class="cr-card cr-box" data-k="${esc(p.key)}" style="--rot:${crRot(i)}deg;--d:${Math.min(i, 8) * 60}ms;--rc:${r ? r[2] : '#8A7560'}">
    <summary>
      <span class="cr-stk lg ${r ? '' : 'none'}" style="--sc:${r ? `color-mix(in srgb,${r[2]} 100%,#000)` : ''};--rot:${crRot(i + 2) * 5}deg">${p.avg != null ? fmtPts(p.avg) : '?'}</span>
      <span><span class="nm">${esc(p.name)}</span>
        <span class="rk">${r ? esc(r[1]) : 'Sin nota todavía'}</span>${tipoChip(p.tipo)}
        <span class="facts">${p.precio ? eurHtml(p.precio) : ''}${p.repeN ? `<span>Repetirían ${p.repeYes} de ${p.repeN}</span>` : ''}</span>
        <span class="meta">${plural(p.notas.length, 'nota', 'notas')} · ${plural(p.visits.length, 'visita', 'visitas')} · última: ${fmtNight(nightKey(p.last))}</span>
        ${p.dishes.length ? `<span class="cr-dishes">${p.dishes.slice(0, 4).map(d => `<span>${esc(d.n)}${d.c > 1 ? ` <b>×${d.c}</b>` : ''}</span>`).join('')}</span>` : ''}
        <span class="cr-who">${p.who.slice(0, 8).map(pid => av(person(pid))).join('')}</span>
        ${!p.who.includes(me) ? `<span style="display:block;margin-top:10px"><button type="button" class="cr-btn sm" data-crjoin="${esc(p.key)}">Yo también estuve</button></span>` : ''}
        ${ph.length ? `<span class="cr-strip">${ph.slice(0, 3).map((f, j) => crImg(f, 'ph').replace('<img ', `<img style="--r:${[-4, 3, -2][j]}deg" `)).join('')}${ph.length > 3 ? `<span class="more">+${ph.length - 3}</span>` : ''}</span>` : ''}</span>
      <span class="cr-chev" aria-hidden="true"></span>
    </summary>
    <div class="cr-votes">${p.notas.length ? p.notas.map(s => `<div class="cr-vote"><span class="va">${av(person(s.pid))}</span><span>${esc(person(s.pid)?.name || '¿?')} <small>· ${fmtNight(s.night)}${s.precio ? ' · ' + '€'.repeat(s.precio) : ''}${s.repe === true ? ' · volvería' : s.repe === false ? ' · no vuelve' : ''}</small>${s.plato ? `<br><small>Pidió: ${esc(s.plato)}</small>` : ''}</span><span class="n" style="--vc:${cRank(s.nota)[2]}">${s.nota}</span></div>`).join('')
      : '<div class="cr-vote"><span></span><span><small>Nadie le ha puesto nota todavía.</small></span><span></span></div>'}</div>
    ${ph.length ? `<div class="cr-gal">${ph.map((f, j) => `<button type="button" data-cfoto="${esc(f.id)}" style="--r:${[-2, 1.5, -1, 2][j % 4]}deg">${crImg(f)}<small>${esc(deOtro(f) ? 'De otra cuadrilla' : f.caption || person(f.pid)?.name || '')}</small></button>`).join('')}</div>` : ''}
    <div class="cr-acts"><button type="button" class="cr-btn sm" data-crjoin="${esc(p.key)}">Yo también estuve</button><label class="cr-btn sm">${CAM_I} Añadir foto<input type="file" accept="image/*" hidden data-cup="${esc(p.key)}"></label>
      <button type="button" class="cr-btn sm" data-cren="${esc(p.key)}">${PEN_I} Nombre y tipo</button></div>
  </details>`;
}
function crPendHtml(list){
  const done = new Set(list.map(p => p.key));
  const items = (restoList?.items || []).map(it => ({...it, done: done.has(placeKey(it.name))})).sort((a, b) => a.done - b.done || (b.votes || []).length - (a.votes || []).length || b.ts - a.ts);
  return `<form class="cr-add" id="crAdd" autocomplete="off"><input id="crNew" maxlength="40" placeholder="¿Dónde queréis ir a comer?" aria-label="Restaurante pendiente" enterkeyhint="done"><button class="cr-btn sm" type="submit">Apuntar</button></form>
    ${items.length ? items.map(it => { const v = it.votes || [], mineV = v.includes(me);
      return `<div class="cr-item ${it.done ? 'done' : ''}"><span class="box" aria-label="${it.done ? 'Ya habéis ido' : 'Pendiente'}"></span>
        <span class="t"><b>${esc(it.name)}</b><small>${it.done ? '¡Conquistado!' : `Lo apuntó ${esc(person(it.by)?.name || 'alguien')}`}${v.length ? ` · ${plural(v.length, 'se apunta', 'se apuntan')}` : ''}</small></span>
        <span class="acts">${it.done ? '' : `<button class="cr-btn sm" data-vote="${esc(it.id)}" aria-pressed="${mineV}">${mineV ? 'Me apunto ✓' : 'Me apunto'}</button>`}
          ${it.by === me || it.done ? `<button class="cr-x" data-del="${esc(it.id)}" aria-label="Quitar ${esc(it.name)}">×</button>` : ''}</span></div>`; }).join('')
      : '<p style="margin:4px 0 6px;color:var(--muted)">La lista está vacía. Apunta ese sitio del que todo el mundo habla.</p>'}`;
}
function crBindPend(){
  const f = $('#crAdd'); if (!f) return;
  f.onsubmit = e => { e.preventDefault();
    const name = $('#crNew').value.trim().replace(/\s+/g, ' ').slice(0, 40); if (!name || !canWrite()) return;
    const items = [...(restoList?.items || [])];
    if (items.some(it => placeKey(it.name) === placeKey(name))){ toast('Ese ya está en la lista.'); return; }
    items.push({id: Date.now().toString(36) + Math.random().toString(36).slice(2, 5), name, by: me, ts: Date.now(), votes: [me]});
    crSavePend(items); $('#crNew').value = ''; toast(`${name} apuntado. A ver quién se apunta.`); };
  document.querySelectorAll('[data-vote]').forEach(b => b.onclick = () => { if (!canWrite()) return;
    crSavePend((restoList?.items || []).map(it => it.id !== b.dataset.vote ? it : {...it, votes: (it.votes || []).includes(me) ? it.votes.filter(x => x !== me) : [...(it.votes || []), me]})); });
  document.querySelectorAll('[data-del]').forEach(b => b.onclick = () => { if (!canWrite()) return; crSavePend((restoList?.items || []).filter(it => it.id !== b.dataset.del)); });
}
function crSavePend(items){
  restoList = {items, ts: Date.now()}; crPaintPend();
  db.collection('poker').doc(gk('restos')).set(JSON.parse(JSON.stringify(restoList))).catch(() => toast('No se ha podido guardar la lista. Prueba otra vez.'));
}
function crPaintPend(){
  const box = document.getElementById('crPend'); if (!box) return;
  const val = $('#crNew')?.value || '', foc = document.activeElement?.id === 'crNew';
  box.innerHTML = crPendHtml(restos()); crBindPend();
  const i = $('#crNew'); if (i){ i.value = val; if (foc) i.focus({preventScroll:true}); }
}

function crSwitchHtml(){ return `<div class="cr-mode" role="tablist" aria-label="Cómo ver los restaurantes">${[['lista','Nuestra lista'],['guia','La Guía']].map(([k, l]) => `<button role="tab" data-crmode="${k}" aria-selected="${crMode === k}">${l}</button>`).join('')}</div>`; }
function gdPage(p, i){
  const ph = restoFotos(p.key), r = p.avg != null ? cRank(p.avg) : null;
  return `<article class="gd-page" id="gdp-${i}">
    <div class="gd-head"><span>Nº ${i + 1}${p.tipo ? ' · ' + TMAP[p.tipo][1] : ''}</span><span>La Guía Comilonas</span></div>
    <div class="gd-top"><div><h3>${esc(p.name)}</h3><div class="gd-tags">${tipoChip(p.tipo)}${p.precio ? eurHtml(p.precio) : ''}</div></div>
      <div class="gd-score">${r ? `${starsHtml(p.avg)}<b>${fmtPts(p.avg)}</b><small>${esc(r[1])}</small>` : '<small>Sin nota todavía</small>'}</div></div>
    ${ph.length ? `<figure class="gd-photo"><button type="button" data-cfoto="${esc(ph[0].id)}" aria-label="Ver foto">${crImg(ph[0])}</button>${ph[0].caption && !deOtro(ph[0]) ? `<figcaption>${esc(ph[0].caption)}</figcaption>` : ''}</figure>
      ${ph.length > 1 ? `<div class="gd-thumbs">${ph.slice(1, 5).map(f => `<button type="button" data-cfoto="${esc(f.id)}" aria-label="Ver foto">${crImg(f)}</button>`).join('')}</div>` : ''}`
      : `<div class="gd-nophoto">${CR_BOWL}<span>Todavía no hay fotos de este sitio.</span><label class="cr-btn sm">${CAM_I} Subir la primera<input type="file" accept="image/*" hidden data-cup="${esc(p.key)}"></label></div>`}
    <div class="gd-cols">
      <section><h4>Qué pedir</h4>${p.dishes.length ? `<ul class="gd-dish">${p.dishes.slice(0, 5).map(d => `<li>${esc(d.n)}${d.c > 1 ? ` <small>(lo dicen ${d.c})</small>` : ''}</li>`).join('')}</ul>` : '<p class="gd-muted">Nadie ha dicho todavía qué pedir.</p>'}</section>
      <section><h4>La cuadrilla dice</h4>${p.comments.length ? p.comments.slice(0, 3).map(s => `<blockquote>«${esc(s.coment)}»<cite>${esc(person(s.pid)?.name || '¿?')} · le da un ${s.nota}</cite></blockquote>`).join('')
        : p.notas.length ? `<p class="gd-votes">${p.notas.map(s => `${esc(person(s.pid)?.name || '¿?')} <b>${s.nota}</b>`).join(' · ')}</p>` : '<p class="gd-muted">Sin opiniones todavía.</p>'}</section>
    </div>
    <div class="gd-foot"><span>${p.repeN ? `Repetirían ${p.repeYes} de ${p.repeN} · ` : ''}${plural(p.visits.length, 'visita', 'visitas')} · última: ${fmtNight(nightKey(p.last))}</span><span class="gd-who">${p.who.slice(0, 6).map(pid => av(person(pid))).join('')}</span></div>
    <div class="gd-acts">${!p.who.includes(me) ? `<button type="button" class="cr-btn sm" data-crjoin="${esc(p.key)}">Yo también estuve</button>` : ''}${ph.length ? `<label class="cr-btn sm">${CAM_I} Añadir foto<input type="file" accept="image/*" hidden data-cup="${esc(p.key)}"></label>` : ''}</div>
    <div class="gd-pn">— ${i + 1} —</div>
  </article>`;
}
function crGuideHtml(list){
  const counts = {}; list.forEach(p => { const k = p.tipo || 'none'; counts[k] = (counts[k] || 0) + 1; });
  if (crTipo !== 'all' && !counts[crTipo]) crTipo = 'all';
  const sel = list.filter(p => crTipo === 'all' || (p.tipo || 'none') === crTipo)
    .sort((a, b) => (b.avg ?? -1) - (a.avg ?? -1) || b.notas.length - a.notas.length || b.visits.length - a.visits.length);
  const rated = list.filter(p => p.avg != null).length, g = grp(curG);
  const tl = crTipo === 'all' ? 'Todas las cocinas' : crTipo === 'none' ? 'Sin etiqueta' : TMAP[crTipo][1];
  return `<div class="gd">
    <div class="gd-page gd-cover">${CR_SUN}<small>Edición ${new Date().getFullYear()}${g ? ' · ' + esc(g.name) : ''}</small>
      ${CR_BOWL}<h2>La Guía Comilonas<em>según la cuadrilla</em></h2>
      <p>Dónde comer según la cuadrilla: estrellas, nota, qué pedir y fotos de cada sitio.</p>
      <span class="gd-cv-n"><b>${list.length}</b> ${list.length === 1 ? 'restaurante' : 'restaurantes'} · <b>${rated}</b> con nota</span></div>
    ${list.length ? `<div class="gd-filt" role="group" aria-label="Filtrar por tipo de cocina"><button data-ctipo="all" aria-pressed="${crTipo === 'all'}">Todos<b>${list.length}</b></button>${TIPOS.filter(t => counts[t[0]]).map(([k, l]) => `<button data-ctipo="${k}" aria-pressed="${crTipo === k}">${l}<b>${counts[k]}</b></button>`).join('')}${counts.none ? `<button data-ctipo="none" aria-pressed="${crTipo === 'none'}">Sin etiqueta<b>${counts.none}</b></button>` : ''}</div>
    <nav class="gd-page gd-index" aria-label="Índice"><div class="gd-head"><span>Índice</span><span>${tl}</span></div>
      <ol>${sel.map((p, i) => `<li><button type="button" data-gojump="${i}"><span class="n">${i + 1}</span><span class="nm">${esc(p.name)}</span><span class="dots"></span>${p.avg != null ? `${starsHtml(p.avg)}<b>${fmtPts(p.avg)}</b>` : '<small>sin nota</small>'}<span class="pg">pág. ${i + 1}</span></button></li>`).join('')}</ol>
      <p class="gd-muted" style="margin-top:8px;font-size:15px">Ordenado por la nota media de la cuadrilla. Las estrellas son la nota sobre 5.</p></nav>
    ${sel.map(gdPage).join('')}`
    : `<div class="gd-page" style="text-align:center"><p>La guía se escribe sola cuando apuntáis restaurantes. Ficha en uno o añádelo a mano.</p><button class="cr-btn" data-cradd>+ Añadir restaurante</button></div>`}
  </div>`;
}
function renderComer(){
  const el = $('#view');
  const keep = {val: $('#crNew')?.value || '', foc: document.activeElement?.id === 'crNew', open: [...document.querySelectorAll('.cr-card[open]')].map(d => d.dataset.k)};
  const list = restos();
  const rated = list.filter(p => p.avg != null);
  const nNotas = list.reduce((a, p) => a + p.notas.length, 0);
  const pr = list.filter(p => p.precio);
  const prAvg = pr.length ? pr.reduce((a, p) => a + p.precio, 0) / pr.length : null;
  const now = openSession(me), eating = now && now.t === 'resto' ? now : null;
  const sorted = [...list].sort({
    nota: () => 0,
    visitas: (a, b) => b.visits.length - a.visits.length || (b.avg ?? -1) - (a.avg ?? -1),
    precio: (a, b) => (a.precio ?? 9) - (b.precio ?? 9) || (b.avg ?? -1) - (a.avg ?? -1),
    ultimo: (a, b) => b.last - a.last
  }[crSort]);
  const mine = list.map(p => ({p, s: myNota('resto', p.name)})).filter(x => x.s).sort((a, b) => b.s.nota - a.s.nota || b.s.ts - a.s.ts);
  const top3 = rated.slice(0, 3);
  const podCol = [['p2', top3[1], 2, '#BFD3F5'], ['p1', top3[0], 1, '#FFC83A'], ['p3', top3[2], 3, '#FFB38A']];
  el.innerHTML = `<div class="cr" id="crRoot">${CR_DEFS}${crSwitchHtml()}${crMode === 'guia' ? crGuideHtml(list) : `
    <div class="sec" style="margin-top:0"><div class="cr-hero">${CR_SUN}${CR_BOWL}
      <h2>Comilonas<em>¡a comer!</em></h2>
      <p>Los restaurantes de la cuadrilla: la nota de cada uno, lo que hay que pedir y lo que cuesta.</p>
      <div class="cr-tally">
        <span><b>${list.length}</b>${list.length === 1 ? 'sitio' : 'sitios'}</span>
        <span><b>${nNotas}</b>${nNotas === 1 ? 'nota' : 'notas'}</span>
        <span><b class="eur">${prAvg ? '€'.repeat(Math.round(prAvg)) : '¿€?'}</b>por cabeza</span>
      </div>
      <button class="cr-btn cr-addbtn" data-cradd><b>+</b> Añadir restaurante</button>
    </div></div>
    ${eating ? `<div class="cr-now"><span class="pin"></span><span><b>Estás comiendo en ${esc(eating.place || 'un restaurante')}</b><br>Desde las ${fmtTime(eating.ts)}. Las copas que apuntes cuentan igual. Al salir, desficha y ponle nota.</span>${eating.place ? `<label class="cr-btn sm">${CAM_I} Subir una foto de aquí<input type="file" accept="image/*" hidden id="crNowUp"></label>` : ''}</div>` : ''}
    ${!list.length ? `<div class="cr-empty cr-box">${CR_BOWL}<b>Todavía no habéis ido a ningún restaurante</b><span>Ficha en uno desde Mi barra o, si ya fuisteis, añádelo a mano con su nota. Aquí aparecerá con su plato estrella y lo que cuesta.</span><span style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center"><button class="cr-btn" data-cradd>¿Ya fuisteis? Añádelo</button><button class="cr-btn" id="crGo">Ir a fichar</button></span></div>` : ''}
    ${top3.length ? `<div class="sec"><div class="sec-h"><h2><u style="--hl:#FFC83A">El podio</u></h2><span class="eyebrow">la media de la cuadrilla</span></div>
      <div class="cr-podium">${podCol.map(([c, p, n, bg]) => `<div class="cr-pod ${c}">${p ? `<span class="cr-stk" style="--sc:color-mix(in srgb,${cRank(p.avg)[2]} 100%,#000);--rot:${n === 1 ? -8 : 6}deg">${fmtPts(p.avg)}</span><span class="nm">${esc(p.name)}</span>` : '<span class="nm" style="color:var(--muted)">¿?</span>'}<div class="blk">${n}</div></div>`).join('')}</div>
      <div class="cr-podbase"></div></div>` : ''}
    ${list.length ? `<div class="sec"><div class="sec-h"><h2><u style="--hl:#BFD3F5">Todos los sitios</u></h2><span class="eyebrow">${plural(list.length, 'restaurante', 'restaurantes')}</span></div>
      <div class="cr-sort" role="group" aria-label="Ordenar">${[['nota','Mejor nota'],['visitas','Más visitados'],['precio','Más baratos'],['ultimo','Lo último']].map(([k, l]) => `<button data-sort="${k}" aria-pressed="${crSort === k}">${l}</button>`).join('')}</div>
      <div class="cr-list">${sorted.map(crCard).join('')}</div>
      <p style="color:var(--muted);margin:12px 4px 0;font-size:15.5px">Toca un sitio para ver qué nota le puso cada uno y qué pidió.</p></div>` : ''}
    ${mine.length ? `<div class="sec"><div class="sec-h"><h2><u style="--hl:#FFD0E1">Tus notas</u></h2><span class="eyebrow">${plural(mine.length, 'sitio', 'sitios')}</span></div>
      <div class="cr-mine cr-box">${mine.map(({p, s}) => `<div><span class="cr-stk" style="--sc:color-mix(in srgb,${cRank(s.nota)[2]} 100%,#000);--rot:-5deg">${s.nota}</span>
        <span><b>${esc(p.name)}</b><small>${fmtNight(s.night)}${s.precio ? ' · ' + '€'.repeat(s.precio) : ''}${s.plato ? ' · ' + esc(s.plato) : ''}</small></span>
        <button class="cr-btn sm" data-myrate="${s.ts}">Cambiar</button></div>`).join('')}</div></div>` : ''}
    <div class="sec"><div class="sec-h"><h2><u style="--hl:#B9E8C2">Pendientes</u></h2><span class="eyebrow">la lista de la cuadrilla</span></div>
      <div class="cr-pend cr-box" id="crPend">${crPendHtml(list)}</div></div>
    <div class="sec cr-box" style="padding:14px 16px"><h3 style="font-size:22px">Cómo va la nota</h3>
      <div class="cr-scale">${C_RANKS.map(r => `<span style="--rc:${r[2]}"><i></i>${r[1]} · ${r[0] ? fmtPts(r[0]) + '+' : 'menos de 4,5'}</span>`).join('')}</div>
      <p style="color:var(--muted);margin:8px 0 0;font-size:15.5px">Cada uno puntúa un sitio una vez (si lo cambias, vale la última). La nota es la media de la cuadrilla y el precio, lo que dijo cada uno.</p></div>`}
  </div>`;
  keep.open.forEach(k => { const d = el.querySelector(`.cr-card[data-k="${CSS.escape(k)}"]`); if (d) d.open = true; });
  const g = $('#crGo'); if (g) g.onclick = () => setView('mine');
  el.querySelectorAll('[data-sort]').forEach(b => b.onclick = () => { crSort = b.dataset.sort; renderComer(); });
  el.querySelectorAll('[data-cradd]').forEach(b => b.onclick = () => addRestoManual());
  el.querySelectorAll('[data-crmode]').forEach(b => b.onclick = () => { crMode = b.dataset.crmode; try { localStorage.setItem('ronda_crmode', crMode); } catch(e){} renderComer(); });
  el.querySelectorAll('[data-ctipo]').forEach(b => b.onclick = () => { crTipo = b.dataset.ctipo; renderComer(); });
  el.querySelectorAll('[data-gojump]').forEach(b => b.onclick = () => document.getElementById('gdp-' + b.dataset.gojump)?.scrollIntoView({behavior:'smooth', block:'start'}));
  el.querySelectorAll('[data-crjoin]').forEach(b => b.onclick = e => { e.preventDefault(); e.stopPropagation(); const p = list.find(x => x.key === b.dataset.crjoin); if (p) addRestoManual({name:p.name, joins:crJoinable(p)}); });
  el.querySelectorAll('[data-cup]').forEach(inp => inp.onchange = () => { const f = inp.files && inp.files[0]; inp.value = ''; const p = list.find(x => x.key === inp.dataset.cup); if (f && p) restoUpload(f, p.name); });
  el.querySelectorAll('[data-cren]').forEach(b => b.onclick = () => { const p = list.find(x => x.key === b.dataset.cren); if (p) renameResto(p); });
  el.querySelectorAll('[data-cfoto]').forEach(b => b.onclick = () => openRestoFoto(b.dataset.cfoto));
  const nu = $('#crNowUp'); if (nu) nu.onchange = () => { const f = nu.files && nu.files[0]; nu.value = ''; if (f && eating) restoUpload(f, eating.place || 'Restaurante'); };
  crLoadImgs();
  el.querySelectorAll('[data-myrate]').forEach(b => b.onclick = () => { const s = allFich().find(x => x.pid === me && String(x.ts) === b.dataset.myrate); if (s) askRestoRating(s); });
  crBindPend();
  const i = $('#crNew'); if (i){ i.value = keep.val; if (keep.foc) i.focus({preventScroll:true}); }
}

/* ================= EL ÁLBUM (cromos de bares, discotecas y restaurantes) ================= */
const AL = {
  bar:   {n:'Bares',        c:'#F2B33D', c2:'#2DD4BF', bind:'#3A0F3C', empty:'Ficha en un bar nuevo y aquí irá su carta'},
  disco: {n:'Discotecas',   c:'#B57BFF', c2:'#FF4FA3', bind:'#1E0F33', empty:'Ficha en una disco nueva y aquí irá su carta'},
  resto: {n:'Restaurantes', c:'#FF5468', c2:'#FFC857', bind:'#3B0F2E', empty:'Apunta un restaurante nuevo y aquí irá su carta'}
};
// rareza por nota, de común a hiper rara (oro)
const TIERS = [
  {k:'hiper',    min:9.5, n:'Hiper rara',            sym:'★★★', c:'gold',   full:true},
  {k:'especial', min:9,   n:'Ilustración especial',  sym:'★★',  c:'gold',   full:true},
  {k:'ilus',     min:8.5, n:'Ilustración rara',      sym:'★',   c:'gold',   full:true},
  {k:'ultra',    min:8,   n:'Ultra rara',            sym:'★★',  c:'silver', full:true},
  {k:'doble',    min:7,   n:'Doble rara',            sym:'★★',  c:'black'},
  {k:'rara',     min:6,   n:'Rara',                  sym:'★',   c:'black'},
  {k:'poco',     min:5,   n:'Poco común',            sym:'◆',   c:'black'},
  {k:'comun',    min:0,   n:'Común',                 sym:'●',   c:'black'}];
const TMAP_T = Object.fromEntries(TIERS.map(t => [t.k, t]));
const tierOf = avg => avg == null ? TIERS[TIERS.length - 1] : TIERS.find(t => avg >= t.min - 1e-9);
const AL_ONE = {bar:'Bar', disco:'Discoteca', resto:'Restaurante'};
let alKind = (() => { try { return localStorage.getItem('ronda_alkind') || 'bar'; } catch(e){ return 'bar'; } })();
const hueOf = str => [...String(str)].reduce((a, ch) => (a * 31 + ch.charCodeAt(0)) % 360, 17);
/* ---- Sobres semanales: cartas/manifest.json lo escribe la tarea de los domingos (primera hora) ----
   Sin sobres para el grupo, todo sale desbloqueado como antes. */
let CARTAS = (() => { try { return JSON.parse(localStorage.getItem('ronda_cartas') || 'null'); } catch(e){ return null; } })();
let cartasAt = 0;
function loadCartas(){
  if (Date.now() - cartasAt < 5 * 60e3) return; cartasAt = Date.now();
  fetch('cartas/manifest.json', {cache:'no-cache'}).then(r => r.ok ? r.json() : null).then(m => {
    if (!m || !Array.isArray(m.packs)) return;
    const changed = JSON.stringify(m) !== JSON.stringify(CARTAS);
    CARTAS = m; try { localStorage.setItem('ronda_cartas', JSON.stringify(m)); } catch(e){}
    sbSync();
    if (changed){ paintBadges(); if ((view === 'album' || view === 'mine') && !$('#app').hidden && !document.querySelector('.al-view')) softRender(); }
  }).catch(() => {});
}
// sobres que ya has abierto: los de este móvil MÁS los guardados en la base (nunca se resta, así un móvil nuevo no los vuelve a cerrar)
const sbCloudId = () => gk('sobres_' + me);
const sbCloud = () => { const l = (pk.raw || []).find(d => d.id === sbCloudId())?.v?.ids; return Array.isArray(l) ? l.filter(x => typeof x === 'string') : []; };
const sbLocal = () => { try { const l = JSON.parse(localStorage.getItem('ronda_sobres_' + me) || '[]'); return Array.isArray(l) ? l : []; } catch(e){ return []; } };
const sbOpened = () => new Set([...sbLocal(), ...sbCloud()]);
function sbSave(ids){
  if (!db || !me || readOnly || !ids.length) return;
  const ref = db.collection('poker').doc(sbCloudId()), base = {pid:me, k:'sobres', updatedAt:Date.now()};
  const p = isFB() ? ref.set({...base, ids:firebase.firestore.FieldValue.arrayUnion(...ids)}, {merge:true}) : ref.set({...base, ids:[...new Set([...sbCloud(), ...ids])]});
  Promise.resolve(p).catch(() => {}); // sin permiso o sin red sigue valiendo lo de este móvil
}
// lo que abriste antes de que esto existiera se sube una vez, y solo tras leer lo que hay en el servidor
let sbSynced = '', sbLast = '';
function sbSync(){
  const id = sbCloudId(), have = sbCloud(), k = id + have.join();
  if (pk.live && me && CARTAS?.packs && sbSynced !== id){
    sbSynced = id; const mine = new Set(CARTAS.packs.filter(p => p.g === (curG || MIB)).map(p => p.id));
    sbSave(sbLocal().filter(x => mine.has(x) && !have.includes(x)));
  }
  if (k !== sbLast){ sbLast = k; if (have.length && !$('#app').hidden){ paintBadges(); refresh(); } }
}
// la imagen de un bar o una discoteca es del sitio, no del grupo: vale para cualquiera que tenga ese cromo
let cImg = {}, cImgDe = null;
const cartaImgs = () => { if (cImgDe !== CARTAS){ cImgDe = CARTAS; cImg = {}; const now = Date.now(); (CARTAS?.packs || []).forEach(p => { if ((p.ts || 0) <= now && Array.isArray(p.cards)) p.cards.forEach(c => { if (c.img) cImg[`${c.t}|${c.k}`] = c.img; }); }); } return cImg; };
function cartaState(){
  const now = Date.now(), g = curG || MIB;
  const packs = (CARTAS?.packs || []).filter(p => p.g === g && (p.ts || 0) <= now && Array.isArray(p.cards));
  if (!packs.length) return null;
  const op = sbOpened(), got = new Set(), sealed = new Set();
  packs.forEach(p => p.cards.forEach(c => { const k = `${c.t}|${c.k}`; (op.has(p.id) ? got : sealed).add(k); }));
  return {got, sealed, todo: packs.filter(p => !op.has(p.id))};
}
function alCards(t, st){
  const list = (t === 'resto' ? restos() : realm(t)).slice().sort((a, b) => (b.avg ?? -1) - (a.avg ?? -1) || b.visits.length - a.visits.length || b.last - a.last);
  return list.map((p, i) => {
    const tier = tierOf(p.avg), hours = p.visits.reduce((a, v) => a + sessDur(v), 0), k = `${t}|${p.key || placeKey(p.name)}`;
    const lock = !st || st.got.has(k) ? null : st.sealed.has(k) ? 'sealed' : 'sunday';
    return {...p, t, tier, r: tier.k, num: i + 1, total: list.length, hours, first: Math.min(...p.visits.map(v => v.ts)), hue: hueOf(p.name), ck: k, lock,
      img: t !== 'resto' ? cartaImgs()[k] || null : null,
      photo: t === 'resto' ? restoFotos(p.key || placeKey(p.name))[0] || null : null};
  });
}
// REGLA: los restaurantes llevan siempre foto real (la última que sube la cuadrilla en Comilonas), nunca dibujos ni imágenes generadas.
// Bares y discotecas usan esta ilustración hasta que haya imágenes generadas.
// ilustración del cromo cuando no hay foto: atardecer con su icono (cada sitio con su color)
function alArt(c){
  const icon = c.t === 'bar'
    ? `<path d="M40 40h22l-3 40H43z" fill="#F2B33D" stroke="#120E1A" stroke-width="2"/><path d="M38 34q12-9 26 0v7H38z" fill="#FFF6E2" stroke="#120E1A" stroke-width="2"/><path d="M62 47h5a5 5 0 0 1 0 14h-6" fill="none" stroke="#120E1A" stroke-width="3"/>`
    : c.t === 'disco'
    ? `<path d="M50 0V18" stroke="#120E1A" stroke-width="1.5"/><path d="M50 40L8 92H30ZM50 40L92 92H70Z" fill="rgba(255,255,255,.16)"/><circle cx="50" cy="38" r="20" fill="#C9CFDA" stroke="#120E1A" stroke-width="2"/>
       <path d="M30 38h40M33 28h34M33 48h34M50 18v40M40 20c-6 12-6 24 0 36M60 20c6 12 6 24 0 36" stroke="rgba(18,14,26,.35)" stroke-width="1.2" fill="none"/><path d="M42 30l4-2 1 4z" fill="#fff"/>
       <path d="M18 22l2-5 2 5 5 2-5 2-2 5-2-5-5-2zM80 56l1.5-3.5 1.5 3.5 3.5 1.5-3.5 1.5-1.5 3.5-1.5-3.5-3.5-1.5z" fill="#fff"/>`
    : `<ellipse cx="50" cy="64" rx="30" ry="11" fill="#F7F4EE" stroke="#120E1A" stroke-width="2"/><ellipse cx="50" cy="62" rx="18" ry="6" fill="none" stroke="rgba(18,14,26,.15)" stroke-width="1.5"/>
       <path d="M47 58c3-8 12-9 15-3-4 2-9 4-15 3z" fill="#3E8E5A"/><circle cx="44" cy="61" r="4" fill="#E0182D"/><circle cx="56" cy="62" r="3" fill="#C9A45C"/>
       <path d="M14 40v24M11 40v8a3 3 0 0 0 6 0v-8M86 64V40c-3 2-5 6-5 11v6h5" fill="none" stroke="#120E1A" stroke-width="2.5" stroke-linecap="round"/>`;
  return `<svg viewBox="0 0 100 90" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <circle cx="74" cy="56" r="17" fill="rgba(255,226,140,.85)"/><path d="M57 58h34M58 62h32M60 66h28" stroke="rgba(0,0,0,.18)" stroke-width="1.6"/>
    <path d="M0 74h100v16H0z" fill="rgba(10,6,20,.55)"/><path d="M0 74h8v-10h6v6h7v-14h5v18h9v-8h6v8h59v16H0z" fill="rgba(10,6,20,.6)"/>${icon}</svg>`;
}
const alBg = h => `linear-gradient(180deg,hsl(${h} 65% 16%),hsl(${(h + 35) % 360} 80% 38%) 55%,hsl(${(h + 70) % 360} 95% 62%))`;
function alFront(c){
  const A = AL[c.t], T = c.tier, nn = String(c.num).padStart(3, '0'), tt = String(c.total).padStart(3, '0');
  const dots = n => `<span class="cc-cost">${'<i></i>'.repeat(Math.max(1, Math.min(3, n)))}</span>`;
  const q = c.comments?.[0], fan = c.notas.slice().sort((a, b) => b.nota - a.nota || b.ts - a.ts)[0];
  const flav = q ? `«${q.coment}» · ${person(q.pid)?.name || ''}` : fan ? `Su fan nº 1 es ${person(fan.pid)?.name || '¿?'}, que le da un ${fan.nota}.` : 'Nadie le ha puesto nota todavía. ¿Quién se anima?';
  const mv2 = c.t === 'resto' && c.precio ? ['Precio por cabeza', '€'.repeat(Math.round(c.precio)), Math.round(c.precio)] : ['Horas dentro', fmtH(c.hours), Math.ceil(c.hours / 3 / 3600e3)];
  return `<div class="cc t-${T.k} ${T.full ? 'full' : ''}" style="--tc:${A.c}"><div class="cc-in">
    <div class="cc-top"><span class="cc-stage">${AL_ONE[c.t]}</span><b class="cc-name">${esc(c.name)}</b><span class="cc-hp ${c.avg == null ? 'none' : ''}"><small>NOTA</small>${c.avg != null ? fmtPts(c.avg) : '–'}</span><span class="cc-type">${svgI(c.t)}</span></div>
    <div class="cc-art" style="background:${c.t === 'resto' ? '#2A2A30' : alBg(c.hue)}">${c.photo ? crImg(c.photo) : c.t === 'resto' ? `<div class="cc-nophoto">${CAM_I}<span>Sin foto todavía</span></div>` : alArt(c) + (c.img ? `<img src="${esc(c.img)}" alt="" loading="lazy" onerror="this.remove()">` : '')}<i class="cc-holo"></i>${c.t === 'disco' && discoFotos(c.ck.split('|')[1]).length ? `<span class="cc-cam" title="Tiene foto detrás">${CAM_I}</span>` : ''}</div>
    <div class="cc-strip">Nº ${nn} · ${AL_ONE[c.t]}${c.t === 'resto' && TMAP[c.tipo] ? ' ' + TMAP[c.tipo][1].toLowerCase() : ''} · última vez ${fmtNight(nightKey(c.last))}</div>
    <div class="cc-moves">
      <div class="cc-mv">${dots(Math.ceil(c.visits.length / 3))}<b>Visitas</b><em>${c.visits.length}</em></div>
      <div class="cc-mv">${dots(mv2[2])}<b>${mv2[0]}</b><em>${esc(mv2[1])}</em></div>
      <p class="cc-flav">${esc(flav)}</p>
    </div>
    <div class="cc-foot"><span>Ilus. La Ronda · ${A.n}</span><span>${nn}/${tt} <span class="cc-sym ${T.c}" aria-label="${T.n}">${T.sym}</span></span></div>
  </div><i class="cc-foil"></i></div>`;
}
function alBack(c){
  if (c.t === 'disco') return discoBack(c, discoFotos(c.ck.split('|')[1])[0]);
  const A = AL[c.t], T = c.tier;
  const rows = [
    ['Nota de la cuadrilla', c.avg != null ? `${fmtPts(c.avg)} (${plural(c.notas.length, 'nota', 'notas')})` : 'Sin nota todavía'],
    ['Rareza', T.n],
    ['Visitas', String(c.visits.length)],
    ['Horas dentro', fmtH(c.hours)],
    ['Primera vez', fmtNight(nightKey(c.first))],
    ['Última vez', fmtNight(nightKey(c.last))],
    c.t === 'resto' && c.tipo ? ['Cocina', TMAP[c.tipo][1]] : null,
    c.t === 'resto' && c.precio ? ['Precio por cabeza', '€'.repeat(Math.round(c.precio))] : null,
    c.t === 'resto' && c.dishes?.[0] ? ['Plato estrella', c.dishes[0].n] : null,
    c.repeN ? ['Repetirían', `${c.repeYes} de ${c.repeN}`] : null
  ].filter(Boolean).slice(0, 9);
  const q = c.comments?.[0], fan = c.notas.slice().sort((a, b) => b.nota - a.nota || b.ts - a.ts)[0];
  return `<div class="cc cc-back t-${T.k}" style="--tc:${A.c}"><div class="cc-in">
    <div class="cb-h"><b>${esc(c.name)}</b><span>Nº ${String(c.num).padStart(3, '0')}</span></div>
    <div class="cb-rows">${rows.map(([k, v]) => `<div><span>${k}</span><b>${esc(v)}</b></div>`).join('')}</div>
    ${q ? `<p class="cb-q">«${esc(q.coment)}» · ${esc(person(q.pid)?.name || '')}</p>` : fan ? `<p class="cb-q">Fan nº 1: ${esc(person(fan.pid)?.name || '¿?')}, que le da un ${fan.nota}.</p>` : ''}
    <div class="cb-who">${c.who.slice(0, 12).map(pid => av(person(pid))).join('')}</div>
    <div class="cb-f"><span>${A.n} · ${String(c.num).padStart(3, '0')}/${String(c.total).padStart(3, '0')}</span><span class="cc-sym ${T.c}">${T.sym}</span></div>
  </div><i class="cc-foil"></i></div>`;
}
/* ================= CROMOS DE DISCOTECA: por delante el local, por detrás la foto de la noche =================
   La foto sale de una subida para el cromo (k:'disco') o de una de las Pruebas (dk = clave de la discoteca).
   Si hay varias, en la carta manda la que más pulgares tenga. */
const discoFotos = k => Object.values(fotos).filter(f => (f.k === 'disco' ? f.pk === k : f.dk === k) && (f.g || MIB) === curG && person(f.pid)).sort((a, b) => likeCount(b.id) - likeCount(a.id) || (b.dkTs || b.ts) - (a.dkTs || a.ts));
const ncPos = f => /^\d{1,3}% \d{1,3}%$/.test(f?.pos || '') ? f.pos : '50% 35%';
const ncImg = (f, src) => `<img class="nc-ph ${src || isImg(imgCache[f.id]) ? '' : 'loading'}" ${f.id ? `data-foto="${esc(f.id)}"` : ''} ${src || isImg(imgCache[f.id]) ? `src="${src || imgCache[f.id]}"` : ''} style="object-position:${ncPos(f)}" alt="${esc(f.caption || 'Foto de la noche')}" draggable="false">`;
function discoBack(c, f, src){
  const nn = String(c.num).padStart(3, '0'), d = f && f.night ? f.night.slice(2).split('-').reverse().join('.') : '', p = f && person(f.pid);
  const st = [c.avg != null ? `Nota ${fmtPts(c.avg)}` : 'Sin nota', plural(c.visits.length, 'visita', 'visitas'), `${fmtH(c.hours)} dentro`];
  return `<div class="cc cc-back cc-noche ${f ? '' : 'sin'}" style="--tc:${AL.disco.c}"><div class="cc-in">${f ? ncImg(f, src) + '<i class="nc-sh"></i>' : ''}
    <div class="nc-top"><b>${esc(c.name)}</b><span>Nº ${nn}</span></div>
    ${f ? `<span class="nc-date">${d}</span>` : `<div class="nc-no">${CAM_I}<b>Falta la foto</b><span>Subid lo más heavy que os haya pasado aquí dentro.</span></div>`}
    <div class="nc-bot">${f ? `<p class="nc-cap" ${f.caption ? '' : 'hidden'}>${esc(f.caption || '')}</p><span class="nc-by">${av(p)} ${esc(p?.name || '¿?')}</span>` : ''}<span class="nc-st">${st.map(x => `<i>${x}</i>`).join('')}</span></div>
  </div><i class="cc-foil"></i></div>`;
}
const discoDe = k => { const p = realm('disco').find(x => placeKey(x.name) === k); return p && {...p, num:1, hours:p.visits.reduce((a, v) => a + sessDur(v), 0)}; };
// elegir foto: cámara, galería o una que ya esté en las Pruebas (primero las de las noches que estuvisteis allí)
function openDiscoFoto(k){
  const c = discoDe(k); if (!c || !canWrite()) return;
  const nights = new Set(c.visits.map(v => v.night || nightKey(v.ts))), l = fotoList().filter(f => !f.dk).sort((a, b) => nights.has(b.night) - nights.has(a.night) || b.ts - a.ts).slice(0, 12), hay = l.some(f => nights.has(f.night));
  const s = sheet(`<div class="nc-sheet"><h2>La foto de ${esc(c.name)}</h2><p>Va en la parte de atrás del cromo y la ve toda la cuadrilla.</p>
    <div class="nc-up"><label class="btn">${CAM_I} Hacer foto<input type="file" accept="image/*" capture="environment" hidden></label><label class="btn ghost">${GAL_I} De la galería<input type="file" accept="image/*" hidden></label></div>
    ${l.length ? `<h3>${hay ? 'O una de Snapmatic de aquella noche' : 'O una de Snapmatic'}</h3><div class="nc-grid">${l.map(f => `<button data-ncf="${esc(f.id)}" aria-label="Usar esta foto: ${esc(f.caption || 'sin pie')}">${ncImg({...f, pos:''})}${nights.has(f.night) ? '<i>Esa noche</i>' : ''}</button>`).join('')}</div>` : ''}</div>`, {label:'Foto del cromo'});
  l.forEach(f => needImg(f.id));
  s.el.querySelectorAll('input[type=file]').forEach(i => i.onchange = async () => { const file = i.files && i.files[0]; if (!file) return; let url; try { url = compressPhoto(await loadImage(file)); } catch(e){ toast(e.message || 'No se ha podido preparar esta foto. Prueba con otra.'); return; }
    s.close(); discoPrev(c, k, {pid:me, night:nightKey(c.last), caption:''}, url); });
  s.el.querySelectorAll('[data-ncf]').forEach(b => b.onclick = () => { const f = fotos[b.dataset.ncf]; if (!f || !isImg(imgCache[f.id])) return; s.close(); discoPrev(c, k, f, imgCache[f.id]); });
}
// se ve tal como quedará en la carta; la foto se recoloca arrastrándola
function discoPrev(c, k, f, src){
  const box = $('#fotoModal'), nueva = !f.id; let px = 50, py = 35; box.hidden = false;
  box.innerHTML = `<div class="tcard rate-card"><div class="ttop"><button class="tskip" data-x>← Volver</button><span class="tstep">La foto del cromo</span><span></span></div>
    <div class="tbody nc-pv"><div class="nc-prev" aria-label="Arrastra la foto para encuadrarla">${discoBack(c, {...f, id:f.id || '', pos:''}, src)}</div><div class="hint">Arrastra la foto para encuadrarla</div>
      ${nueva ? '<input class="txt" id="ncCap" maxlength="60" placeholder="¿Qué estaba pasando aquí?" aria-label="Pie de foto">' : ''}<div class="err" id="ncErr" role="alert"></div>
      <button class="btn" data-ok>Ponerla en el cromo</button></div></div>`;
  const close = () => shut(box), pv = box.querySelector('.nc-prev'), im = pv.querySelector('.nc-ph'), cap = $('#ncCap'), el = pv.querySelector('.nc-cap'); let g = null;
  if (cap) cap.oninput = () => { el.textContent = cap.value; el.hidden = !cap.value.trim(); };
  ['touchstart', 'touchmove'].forEach(n => pv.addEventListener(n, e => e.stopPropagation(), {passive:true}));
  pv.onpointerdown = e => { e.stopPropagation(); g = {x:e.clientX, y:e.clientY, px, py}; try { pv.setPointerCapture(e.pointerId); } catch(x){} };
  pv.onpointermove = e => { if (!g) return; e.stopPropagation(); const w = im.clientWidth, h = im.clientHeight, s = Math.max(w / im.naturalWidth, h / im.naturalHeight), ox = im.naturalWidth * s - w, oy = im.naturalHeight * s - h, cl = v => Math.max(0, Math.min(100, Math.round(v)));
    if (ox > 1) px = cl(g.px - (e.clientX - g.x) / ox * 100); if (oy > 1) py = cl(g.py - (e.clientY - g.y) / oy * 100); im.style.objectPosition = `${px}% ${py}%`; };
  pv.onpointerup = pv.onpointercancel = e => { e.stopPropagation(); g = null; };
  box.querySelector('[data-x]').onclick = close; box.onclick = e => { if (e.target === box) close(); };
  box.querySelector('[data-ok]').onclick = async () => {
    if (!canWrite(nueva && !isFB())) return; const b = box.querySelector('[data-ok]'), pos = `${px}% ${py}%`; b.disabled = true; b.textContent = 'Subiendo…'; let r;
    try {
      if (nueva) r = await guardaFoto(src, {pid:me, g:curG || MIB, ts:Date.now(), night:f.night, k:'disco', place:c.name, pk:k, frame:'neon', caption:cap.value.trim().slice(0, 60), pos, dkBy:me});
      else { const up = {dk:k, dkTs:Date.now(), dkBy:me, pos}; r = await conPrisa(db.collection('fotos').doc(f.id).update(up), 3000); fotos[f.id] = {...fotos[f.id], ...up}; }
      close(); render(); setTimeout(() => verDisco(k), RM ? 0 : 320); if (r === 'cola') toast(EN_COLA);
    } catch(e){ b.disabled = false; b.textContent = 'Ponerla en el cromo'; $('#ncErr').textContent = writeErrMsg(e); }
  };
}
// con el álbum de discotecas abierto, la carta sale sola y se da la vuelta para enseñar la foto
function verDisco(k){
  const i = view === 'album' && ab.open === 'disco' && !ab.busy && !document.querySelector('.al-view') ? ab.cards.findIndex(c => c.ck === 'disco|' + k) : -1;
  if (i < 0){ toast('Foto puesta. La verás al darle la vuelta al cromo.'); return; }
  const pg = Math.floor((ab.cards[i].num - 1) / AB_PER); if (pg !== ab.page){ ab.page = pg; renderAlbum(); }
  takeCard(ab.cards, i, true);
}
async function quitaDisco(f){
  if (!canWrite()) return false;
  try {
    if (f.k === 'disco'){ await db.collection('fotos').doc(f.id).delete(); db.collection('fotoimg').doc(f.id).delete().catch(() => {}); delete fotos[f.id]; }
    else { await db.collection('fotos').doc(f.id).update({dk:''}); fotos[f.id] = {...fotos[f.id], dk:''}; }
    return true;
  } catch(e){ toast(writeErrMsg(e)); return false; }
}
function alLoadImgs(root){ (root || document).querySelectorAll('img[data-foto]').forEach(i => { const id = i.dataset.foto; if (isImg(imgCache[id])) { i.src = imgCache[id]; i.classList.remove('loading'); } else needImg(id); }); }
// cierra el visor: la carta se encoge y cae un poco mientras vuelve la luz
function byeView(box, sel){
  document.body.classList.remove('al-open');
  if (RM || !box.animate || !box.isConnected){ box.remove(); return; }
  box.style.pointerEvents = 'none'; box.classList.add('al-bye');
  const c = box.querySelector(sel); if (c) c.animate([{transform:'none', opacity:1}, {transform:'translateY(46px) scale(.8)', opacity:0}], {duration:210, easing:'cubic-bezier(.4,0,.9,.6)', fill:'forwards', composite:'add'});
  box.animate([{opacity:1}, {opacity:0}], {duration:240, easing:'ease-in', fill:'forwards'}).onfinish = () => box.remove(); setTimeout(() => box.remove(), 500);
}
/* ---- Sobres: diseño personalizado, corte con el dedo y revelación con efectos ---- */
const hashS = s => { let h = 2166136261; for (const ch of String(s)) { h ^= ch.codePointAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
const SB_PAL = [['#FF4FA3','#7B2FF7','#1B0B3A'], ['#2DD4BF','#2563EB','#0B1A3A'], ['#FFB347','#FF4F5E','#3A0B1A'], ['#A3E635','#0EA5E9','#06283A'], ['#F472B6','#FB923C','#3B0A2A'], ['#FDE047','#EF4444','#2A0A12'], ['#67E8F9','#A855F7','#1E0B3A']];
const SB_TAG = ['Agitar antes de beber', 'Contiene trazas de cuñado', 'Edición domingo de resaca', 'Abrir con la mano que no sujeta la caña', 'No apto para lunes',
  'Consumir antes de la siguiente ronda', '0 % arrepentimiento, 100 % cromos', 'Hecho a mano en la barra', 'Si ves doble, son dos cromos', 'Puede contener restos de tortilla', 'Recomendado por 9 de cada 10 camareros'];
const SB_MUG = '<svg viewBox="0 0 100 104" aria-hidden="true"><path d="M78 46h7a10 10 0 0 1 10 10v16a10 10 0 0 1-10 10h-7" fill="none" stroke="#15120F" stroke-width="9"/><path d="M78 46h7a10 10 0 0 1 10 10v16a10 10 0 0 1-10 10h-7" fill="none" stroke="#FFC53D" stroke-width="3.5"/>'
  + '<rect x="18" y="34" width="62" height="64" rx="9" fill="#FFB020" stroke="#15120F" stroke-width="3.5"/><rect x="24" y="40" width="9" height="50" rx="4.5" fill="#FFE08A" opacity=".7"/>'
  + '<circle cx="64" cy="84" r="2.4" fill="#FFF3C4"/><circle cx="70" cy="74" r="1.6" fill="#FFF3C4"/><circle cx="30" cy="88" r="1.8" fill="#FFF3C4"/>'
  + '<path d="M14 40c-6-8 2-18 10-14 1-10 14-14 21-7 5-8 19-7 22 2 8-4 18 2 15 11 6 3 5 12-2 13-2 7-10 6-12 1-4 6-12 5-14-1-5 5-12 4-14-2-6 3-12 1-12-4-7 3-14 1-14 1z" fill="#FFF8E7" stroke="#15120F" stroke-width="3.5" stroke-linejoin="round"/>'
  + '<path d="M62 47c0 6 1 11 4 11s4-5 4-11" fill="#FFF8E7" stroke="#15120F" stroke-width="3" stroke-linejoin="round"/>'
  + '<ellipse cx="38" cy="62" rx="4.2" ry="5.2" fill="#15120F"/><circle cx="39.5" cy="60" r="1.5" fill="#fff"/><path d="M54 62q5-6 10 0" fill="none" stroke="#15120F" stroke-width="3.2" stroke-linecap="round"/>'
  + '<circle cx="31" cy="72" r="4" fill="#FF7A8A" opacity=".7"/><circle cx="67" cy="72" r="4" fill="#FF7A8A" opacity=".7"/><path d="M40 72q9 11 18 0z" fill="#7A1F2B" stroke="#15120F" stroke-width="3" stroke-linejoin="round"/><path d="M45 77q4 3 8 0" fill="#FF7A8A"/></svg>';
const SB_SC = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M8.6 7.6 20 18M8.6 16.4 20 6"/></svg>';
function sbArt(pack, mini){
  const pal = SB_PAL[hashS(pack.id) % SB_PAL.length], name = person(me)?.name || 'ti', n = pack.cards.length;
  const ed = /bienvenida/i.test(pack.label || '') ? 'EDICIÓN BIENVENIDA' : 'EDICIÓN ' + new Date(pack.ts || Date.now()).toLocaleDateString('es-ES', {day:'numeric', month:'short'}).replace('.', '').toUpperCase();
  const heavy = pack.cards.some(pc => { const c = sbFind(pc); return c && c.tier.full; });
  const nf = name.length > 10 ? .07 : name.length > 7 ? .085 : .1;
  return `<div class="sbp ${mini ? 'mini' : 'idle'}" style="--c1:${pal[0]};--c2:${pal[1]};--c3:${pal[2]};--nf:${nf}">
    <div class="sbp-body"><i class="sbp-foil"></i><div class="sbp-mug">${SB_MUG}</div>
      ${heavy ? '<span class="sbp-heavy">¡PESA MÁS<br>DE LO NORMAL!</span>' : ''}
      <span class="sbp-grp">${esc(grpName(pack.g))}</span><span class="sbp-n"><b>${n}</b><small>${n === 1 ? 'CROMO' : 'CROMOS'}</small></span>
      <div class="sbp-logo">LA RONDA</div><div class="sbp-ed">CROMOS · ${ed}</div><div class="sbp-tag">«${esc(SB_TAG[hashS(pack.id + me) % SB_TAG.length])}»</div></div>
    <div class="sbp-cap"><i class="sbp-foil"></i><div class="sbp-for"><small>SOBRE PARA</small><b>${esc(name)}</b></div></div>
    ${mini ? '' : `<div class="sbp-cut"></div><span class="sbp-sc">${SB_SC}</span><div class="sbp-slit"></div><span class="sbp-hand"></span><div class="sbp-beam"></div>`}
  </div>`;
}
let sbJust = null;
const sbAll = () => { const st = cartaState(); return {bar: alCards('bar', st), disco: alCards('disco', st), resto: alCards('resto', st)}; };
let sbCache = null;
const sbFind = pc => (sbCache || (sbCache = sbAll()))[pc.t]?.find(c => c.ck === `${pc.t}|${pc.k}`);
// confeti y chispas en un canvas
function sbFx(host){
  const cv = document.createElement('canvas'); cv.className = 'sb-fx'; host.appendChild(cv);
  const ctx = cv.getContext('2d'); let W = 0, H = 0, parts = [], raf = 0;
  const size = () => { const d = Math.min(2, devicePixelRatio || 1); W = host.clientWidth; H = host.clientHeight; cv.width = W * d; cv.height = H * d; ctx.setTransform(d, 0, 0, d, 0, 0); };
  size(); addEventListener('resize', size);
  const loop = () => {
    ctx.clearRect(0, 0, W, H); parts = parts.filter(p => p.life > 0 && p.y < H + 40);
    for (const p of parts) {
      p.vx *= p.dr; p.vy = p.vy * p.dr + p.g; p.x += p.vx; p.y += p.vy; p.life--; p.r += p.vr;
      ctx.globalAlpha = Math.min(1, p.life / 18); ctx.fillStyle = p.c;
      if (p.k === 'c') { ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.scale(1, Math.cos(p.r * 2.3)); ctx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); ctx.restore(); }
      else { ctx.beginPath(); ctx.arc(p.x, p.y, Math.max(.4, p.s * p.life / p.m), 0, 6.3); ctx.fill(); }
    }
    ctx.globalAlpha = 1; raf = parts.length ? requestAnimationFrame(loop) : 0;
  };
  return {
    burst(x, y, n, cols, o = {}) {
      if (RM) return;
      for (let i = 0; i < n && parts.length < 500; i++) {
        const a = (o.dir ?? -Math.PI / 2) + (Math.random() - .5) * (o.spread ?? 6.3), v = (o.speed ?? 9) * (.35 + Math.random() * .85), life = (o.life ?? 80) * (.6 + Math.random() * .6);
        parts.push({x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, g: o.g ?? .22, dr: o.drag ?? .975, life, m: life, r: Math.random() * 6, vr: (Math.random() - .5) * .35, s: (o.size ?? 9) * (.5 + Math.random() * .7), c: cols[i % cols.length], k: o.kind ?? 'c'});
      }
      if (!raf) raf = requestAnimationFrame(loop);
    },
    rain(n, cols) { for (let i = 0; i < n; i++) setTimeout(() => this.burst(Math.random() * W, -10, 1, [cols[i % cols.length]], {dir: Math.PI / 2, spread: .6, speed: 3, g: .08, drag: .995, life: 260, size: 11}), i * 25); },
    stop() { cancelAnimationFrame(raf); removeEventListener('resize', size); }
  };
}
const SB_FX = {
  gold: {rc:'255,214,90', cols:['#FFE066','#FFD54A','#FFF3B0','#FFB347','#FFFFFF'], n:150},
  silver: {rc:'190,220,255', cols:['#E8F1FF','#BFD8FF','#9EC5FF','#FFFFFF','#D6E4F0'], n:110},
  rare: {rc:'181,123,255', cols:['#B57BFF','#FFFFFF','#FFE066','#2DD4BF'], n:60},
  common: {rc:'255,255,255', cols:['#FFFFFF','#FFE066'], n:22}};
const sbKind = c => c.tier.c === 'gold' ? 'gold' : c.tier.full ? 'silver' : ['doble', 'rara'].includes(c.tier.k) ? 'rare' : 'common';
function sbOpen(pack){
  document.querySelector('.al-view')?.remove();
  sbCache = null;
  const pal = SB_PAL[hashS(pack.id) % SB_PAL.length];
  const box = document.createElement('div'); box.className = 'al-view sb-view'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', pack.label || 'Sobre');
  box.style.setProperty('--pc', pal[0]);
  document.body.appendChild(box); document.body.classList.add('al-open');
  box.innerHTML = `<div class="sb-rays"></div><div class="sb-flash"></div><button class="al-x" data-x>Luego</button>
    <div class="sb-head"><small>${esc((pack.label || 'Sobre de la semana').toUpperCase())}</small><b>¡Te ha llegado un sobre!</b></div>
    <div class="sb-pkstage">${sbArt(pack)}</div>
    <p class="al-hint sb-hint" aria-live="polite">Desliza el dedo por la <b>línea de puntos</b> para cortarlo</p>
    <button class="sb-quick" data-quick>o ábrelo de un tirón</button>`;
  const fx = sbFx(box), rays = box.querySelector('.sb-rays'), flashEl = box.querySelector('.sb-flash');
  const sbp = box.querySelector('.sbp'), cap = sbp.querySelector('.sbp-cap'), slit = sbp.querySelector('.sbp-slit'), hint = box.querySelector('.sb-hint');
  const flash = (o = .9, d = 500) => flashEl.animate([{opacity: 0}, {opacity: o, offset: .2}, {opacity: 0}], {duration: d, easing: 'ease-out'});
  const shake = (el, d = 420, a = 8) => RM ? null : el.animate(Array.from({length: 8}, (_, i) => ({transform: `translate(${(Math.random() - .5) * a * (1 - i / 8)}px,${(Math.random() - .5) * a * (1 - i / 8)}px)`})).concat({transform: 'none'}), {duration: d, easing: 'linear'});
  let torn = false, done = false;
  const onOri = e => { if (torn || e.gamma == null) return; sbp.style.setProperty('--ry', `${Math.max(-14, Math.min(14, e.gamma / 3)).toFixed(1)}deg`); sbp.style.setProperty('--rx', `${Math.max(-12, Math.min(12, (e.beta - 45) / -4)).toFixed(1)}deg`);
    sbp.style.setProperty('--mx', `${50 + e.gamma}%`); sbp.style.setProperty('--my', `${50 + (e.beta - 45)}%`); sbp.classList.add('hold'); };
  addEventListener('deviceorientation', onOri);
  const onKey = e => { if (e.key === 'Escape') close(); else if (!torn && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); burst(1); } else if (torn) stepKey(e); };
  document.addEventListener('keydown', onKey);
  let stepKey = () => {};
  function close(){ fx.stop(); removeEventListener('deviceorientation', onOri); document.removeEventListener('keydown', onKey); renderAlbum(); byeView(box, '.sbp,.sr,.sr-sum'); }
  box.querySelector('[data-x]').onclick = close;
  box.querySelector('[data-quick]').onclick = () => !torn && burst(1);
  // --- el corte ---
  let cut = null, lo = Infinity, hi = -Infinity, ticks = 0;
  box.addEventListener('pointerdown', e => {
    if (torn || e.target.closest('button')) return;
    const r = sbp.getBoundingClientRect(), w = r.width, lineY = r.top + w * .24;
    const inBand = Math.abs(e.clientY - lineY) < Math.max(34, w * .2) && e.clientX > r.left - 50 && e.clientX < r.right + 50;
    if (!inBand) { hint.animate([{transform: 'scale(1)'}, {transform: 'scale(1.08)'}, {transform: 'scale(1)'}], {duration: 380}); return; }
    cut = {r, w, x0: e.clientX - r.left, lineY}; box.setPointerCapture(e.pointerId); sbp.classList.add('cutting', 'hold'); sbp.classList.remove('idle');
    move(e);
  });
  const move = e => {
    if (!cut || torn) return;
    const x = Math.max(0, Math.min(cut.w, e.clientX - cut.r.left));
    lo = Math.min(lo, x); hi = Math.max(hi, x);
    const p = (hi - lo) / cut.w, dir = x >= cut.x0 ? 1 : -1;
    slit.style.left = lo + 'px'; slit.style.width = (hi - lo) + 'px';
    cap.style.transformOrigin = dir > 0 ? '100% 100%' : '0 100%';
    cap.style.transform = `translateY(${(-p * 6).toFixed(1)}px) rotate(${(dir * p * 7).toFixed(2)}deg)`;
    fx.burst(cut.r.left + x, cut.lineY, 2, ['#FFFFFF', '#FFE9A6', '#FFD54A'], {kind: 's', speed: 4, g: .15, life: 26, size: 2.6});
    const t = Math.floor(p * 12); if (t > ticks) { ticks = t; vib(6); }
    if (p >= .8) burst(dir);
  };
  box.addEventListener('pointermove', e => {
    if (cut) return move(e);
    if (torn) return;
    const r = sbp.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    if (Math.abs(x) > .9 || Math.abs(y) > .9) return;
    sbp.classList.add('hold'); sbp.style.setProperty('--ry', `${(x * 18).toFixed(1)}deg`); sbp.style.setProperty('--rx', `${(-y * 14).toFixed(1)}deg`);
    sbp.style.setProperty('--mx', `${(50 + x * 140).toFixed(0)}%`); sbp.style.setProperty('--my', `${(50 + y * 140).toFixed(0)}%`);
  });
  const end = () => { if (cut && !torn) { cut = null; sbp.classList.remove('cutting'); if (hi > lo) hint.innerHTML = '¡Casi! Sigue cortando <b>hasta el final</b>'; } };
  box.addEventListener('pointerup', end); box.addEventListener('pointercancel', end);
  // --- se abre: rayos, luz, temblor y los cromos salen del sobre ---
  async function burst(dir){
    if (torn) return; torn = true; cut = null;
    const op = sbOpened(); op.add(pack.id); try { localStorage.setItem('ronda_sobres_' + me, JSON.stringify([...op])); } catch(e){}
    sbSave([pack.id]);
    sbCache = null;
    const all = sbAll();
    const seq = pack.cards.map(pc => (all[pc.t] || []).find(c => c.ck === `${pc.t}|${pc.k}`)).filter(Boolean)
      .sort((a, b) => TIERS.indexOf(b.tier) - TIERS.indexOf(a.tier) || (a.avg ?? -1) - (b.avg ?? -1));
    sbJust = new Set(seq.map(c => c.ck));
    box.querySelector('[data-x]').textContent = 'Cerrar';
    sbp.classList.add('torn'); sbp.classList.remove('idle', 'cutting'); hint.textContent = ''; box.querySelector('[data-quick]').remove();
    const r = sbp.getBoundingClientRect(), lineY = r.top + r.width * .24, br = box.getBoundingClientRect();
    slit.style.left = '0'; slit.style.width = '100%';
    vib([25, 40, 70]); flash(.75, 450);
    fx.burst(r.left + r.width / 2 - br.left, lineY - br.top, 70, ['#FFFFFF', '#FFE9A6', '#FFD54A', pal[0]], {kind: 's', speed: 11, spread: 3.2, g: .18, life: 60, size: 3.4});
    cap.animate([{transform: cap.style.transform || 'none'}, {transform: `translate(${dir * 150}%, -260%) rotate(${dir * 50}deg)`, opacity: 0}], {duration: RM ? 1 : 750, easing: 'cubic-bezier(.2,.7,.3,1)', fill: 'forwards'});
    rays.classList.add('on');
    const beam = sbp.querySelector('.sbp-beam');
    beam.animate([{transform: 'scaleY(0)', opacity: 0}, {transform: 'scaleY(1)', opacity: 1}], {duration: 600, delay: 150, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'forwards'});
    await new Promise(res => setTimeout(res, 200));
    if (!RM) { const sh = sbp.animate([{transform: 'scale(1)'}, {transform: 'scale(1.04) rotate(-2deg)', offset: .2}, {transform: 'scale(1.03) rotate(2.5deg)', offset: .4}, {transform: 'scale(1.06) rotate(-3deg)', offset: .6}, {transform: 'scale(1.05) rotate(3deg)', offset: .8}, {transform: 'scale(1)'}], {duration: 650, easing: 'ease-in-out'}); vib([15, 50, 15, 50, 30]); await sh.finished; }
    if (!seq.length) { close(); return; }
    revealStage(seq, r);
  }
  // --- revelación, cromo a cromo ---
  function revealStage(seq, pr){
    const sr = document.createElement('div'); sr.className = 'sr';
    sr.innerHTML = `<div class="sr-stack">${seq.map((c, i) => `<div class="sr-slot" data-i="${i}" style="z-index:${seq.length - i}"><span class="sr-tag"></span><div class="sr-tilt"><div class="sr-card"><div class="sr-f bk"><div class="sbk"><i></i><span>LA RONDA</span><em>CROMOS</em></div></div><div class="sr-f fr">${alFront(c)}</div></div></div></div>`).join('')}</div>`;
    box.appendChild(sr);
    const ui = document.createElement('div'); ui.className = 'sr-ui';
    ui.innerHTML = `<div class="sr-dots">${seq.map(() => '<i></i>').join('')}</div><button class="main" data-go>Descubrir</button><p class="al-hint" data-h>Toca el cromo para darle la vuelta</p>`;
    box.appendChild(ui); alLoadImgs(sr);
    const slots = [...sr.querySelectorAll('.sr-slot')], dots = [...ui.querySelectorAll('.sr-dots i')], go = ui.querySelector('[data-go]'), h = ui.querySelector('[data-h]');
    let i = 0, state = 'back', busy = true;
    const lay = () => slots.forEach((s, k) => { const d = k - i; if (d < 0) return; s.style.transform = d === 0 ? 'none' : `translate(${d * 3}px, ${d * 5}px) rotate(${(d % 2 ? 1 : -1) * Math.min(d, 3) * 1.6}deg) scale(${1 - Math.min(d, 4) * .015})`; s.style.visibility = d > 4 ? 'hidden' : 'visible'; });
    lay();
    // salida desde el sobre
    const sb = sr.getBoundingClientRect(), s0 = (pr.width * .86) / sb.width, dy0 = (pr.top + pr.height * .6) - (sb.top + sb.height / 2);
    const pkEl = box.querySelector('.sb-pkstage'), beam = pkEl.querySelector('.sbp-beam');
    beam?.animate([{opacity: 1}, {opacity: 0}], {duration: 350, fill: 'forwards'});
    sr.querySelector('.sr-stack').animate([
      {transform: `translateY(${dy0}px) scale(${s0})`},
      {transform: `translateY(${dy0 - pr.height * .75}px) scale(${s0 * 1.04})`, offset: .45},
      {transform: 'translateY(0) scale(1)'}], {duration: RM ? 1 : 1000, easing: 'cubic-bezier(.3,.9,.3,1)', fill: 'both'});
    pkEl.animate([{transform: 'none', opacity: 1}, {transform: 'translateY(70vh) rotate(8deg)', opacity: 0}], {duration: RM ? 1 : 700, delay: RM ? 0 : 180, easing: 'cubic-bezier(.55,0,.8,.3)', fill: 'forwards'});
    box.querySelector('.sb-head').animate([{opacity: 1}, {opacity: 0}], {duration: 300, fill: 'forwards'});
    setTimeout(() => { pkEl.remove(); rays.classList.remove('on'); rays.classList.add('soft'); ui.classList.add('on'); busy = false; paint(); }, RM ? 50 : 1080);
    const paint = () => { dots.forEach((d, k) => d.className = k < i ? 'done' : k === i ? 'on' : ''); go.textContent = state === 'back' ? 'Descubrir' : i === seq.length - 1 ? 'Ver lo que te ha tocado' : 'Siguiente'; h.textContent = state === 'back' ? `${i + 1} de ${seq.length} · Toca el cromo para darle la vuelta` : `${i + 1} de ${seq.length} · Desliza o toca para el siguiente`; };
    async function flip(){
      const c = seq[i], s = slots[i], card = s.querySelector('.sr-card'), k = sbKind(c), F = SB_FX[k];
      busy = true; s.style.setProperty('--rc', F.rc); rays.style.setProperty('--rc', F.rc);
      if (k === 'gold' || k === 'silver') {
        h.textContent = c.tier.k === 'hiper' ? '¡¿QUÉ ES ESTO?!' : 'Uy… esto brilla'; card.classList.add('charge'); rays.classList.add('on');
        vib([10, 60, 10, 60, 10]); const a = shake(s, c.tier.k === 'hiper' ? 1300 : 900, c.tier.k === 'hiper' ? 9 : 6); if (a) await a.finished; else await new Promise(r => setTimeout(r, 300));
        card.classList.remove('charge');
      }
      card.classList.add('on');
      s.animate([{transform: s.style.transform || 'none'}, {transform: 'scale(1.08)', offset: .45}, {transform: 'none'}], {duration: 700, easing: 'ease-out'});
      await new Promise(r => setTimeout(r, RM ? 30 : 400)); // que la fiesta empiece cuando ya se ve la cara, no antes
      const b = s.getBoundingClientRect(), bb = box.getBoundingClientRect(), cx = b.left + b.width / 2 - bb.left, cy = b.top + b.height / 2 - bb.top;
      const tag = s.querySelector('.sr-tag');
      tag.textContent = k === 'common' ? `NUEVA · ${c.tier.n.toUpperCase()}` : `¡${c.tier.n.toUpperCase()}!`; tag.className = `sr-tag ${k === 'common' ? '' : k} go`; tag.style.setProperty('--kc', AL[c.t].c);
      if (k === 'gold') { flash(.95, 700); fx.burst(cx, cy, F.n, F.cols, {speed: 15, size: 10}); fx.burst(cx, cy, 40, F.cols, {kind: 's', speed: 13, size: 4, life: 50}); if (c.tier.k === 'hiper') { setTimeout(() => fx.burst(cx, cy - b.height * .3, 120, F.cols, {speed: 17}), 260); setTimeout(() => fx.rain(70, F.cols), 500); } shake(box, 500, 12); vib([60, 40, 120]); rays.classList.add('on'); }
      else if (k === 'silver') { flash(.7, 600); fx.burst(cx, cy, F.n, F.cols, {speed: 13}); shake(box, 380, 7); vib([40, 30, 80]); rays.classList.add('on'); }
      else if (k === 'rare') { const cols = [AL[c.t].c, ...F.cols]; fx.burst(cx, cy, F.n, cols, {speed: 10}); vib(40); rays.style.setProperty('--rc', '255,255,255'); rays.classList.remove('on'); rays.classList.add('soft'); }
      else { fx.burst(cx, cy - b.height * .35, F.n, F.cols, {kind: 's', speed: 6, size: 3, life: 40}); vib(15); rays.classList.remove('on'); }
      state = 'front'; busy = false; paint();
    }
    async function next(dir = -1){
      const s = slots[i]; busy = true; rays.classList.remove('on'); rays.classList.add('soft');
      await s.animate([{transform: s.style.transform || 'none'}, {transform: `translate(${dir * 130}vw, -8vh) rotate(${dir * 28}deg)`, opacity: .4}], {duration: RM ? 1 : 420, easing: 'cubic-bezier(.5,0,.8,.4)', fill: 'forwards'}).finished;
      s.style.visibility = 'hidden';
      if (i === seq.length - 1) return summary(seq);
      i++; state = 'back'; lay(); paint(); busy = false;
    }
    const act = () => { if (busy) return; state === 'back' ? flip() : next(); };
    go.onclick = act;
    stepKey = e => { if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowRight') { e.preventDefault(); act(); } };
    // tocar, inclinar y deslizar el cromo de arriba
    let drag = null;
    sr.addEventListener('pointerdown', e => { if (busy) return; const s = slots[i]; drag = {x: e.clientX, y: e.clientY, t: Date.now(), dx: 0}; sr.setPointerCapture(e.pointerId); s.style.transition = 'none'; });
    sr.addEventListener('pointermove', e => {
      const s = slots[i]; if (!s) return; const b = sr.getBoundingClientRect(), x = (e.clientX - b.left) / b.width - .5, y = (e.clientY - b.top) / b.height - .5;
      const tl = s.querySelector('.sr-tilt'); tl.style.setProperty('--ry', `${(x * 22).toFixed(1)}deg`); tl.style.setProperty('--rx', `${(-y * 18).toFixed(1)}deg`);
      s.style.setProperty('--mx', `${(50 + x * 120).toFixed(0)}%`); s.style.setProperty('--my', `${(50 + y * 120).toFixed(0)}%`);
      if (drag && state === 'front') { drag.dx = e.clientX - drag.x; s.style.transform = `translate(${drag.dx}px, ${(e.clientY - drag.y) * .3}px) rotate(${drag.dx / 18}deg)`; }
    });
    const up = e => {
      if (!drag) return; const s = slots[i], d = drag; drag = null; s.style.transition = '';
      if (state === 'front' && Math.abs(d.dx) > 70) return next(Math.sign(d.dx));
      if (state === 'front') s.style.transform = 'none';
      if (Math.abs(d.dx) < 8 && Date.now() - d.t < 500) act();
    };
    sr.addEventListener('pointerup', up); sr.addEventListener('pointercancel', () => { drag = null; const s = slots[i]; if (s) { s.style.transition = ''; s.style.transform = 'none'; } });
    sr.addEventListener('pointerleave', () => { const tl = slots[i]?.querySelector('.sr-tilt'); if (tl) { tl.style.setProperty('--ry', '0deg'); tl.style.setProperty('--rx', '0deg'); } });
  }
  // --- resumen final ---
  function summary(seq){
    if (done) return; done = true;
    box.querySelector('.sr')?.remove(); box.querySelector('.sr-ui')?.remove();
    const best = seq.slice().sort((a, b) => TIERS.indexOf(a.tier) - TIERS.indexOf(b.tier));
    const counts = TIERS.map(t => [t, seq.filter(c => c.tier === t).length]).filter(x => x[1]);
    const cols = seq.length <= 4 ? Math.min(seq.length, 2) : seq.length <= 9 ? 3 : 4;
    const sum = document.createElement('div'); sum.className = 'sr-sum';
    sum.innerHTML = `<h3>¡Sobre abierto!</h3><p>${plural(seq.length, 'cromo nuevo', 'cromos nuevos')} para el álbum de ${esc(grpName(pack.g))}</p>
      <div class="sr-chips">${counts.map(([t, n]) => `<span><b class="cc-sym ${t.c}">${t.sym}</b> ${t.n} ×${n}</span>`).join('')}</div>
      <div class="sr-grid" style="--cols:${cols}">${best.map((c, k) => `<div class="sr-mini" style="animation-delay:${(k * .08).toFixed(2)}s">${alFront(c)}</div>`).join('')}</div>
      <button class="main" data-save>Guardar en el álbum</button>`;
    box.appendChild(sum); alLoadImgs(sum);
    rays.style.setProperty('--rc', '255,214,90'); rays.classList.add('on');
    fx.rain(90, SB_FX.gold.cols.concat(pal[0], pal[1])); vib([30, 50, 30]);
    sum.querySelector('[data-save]').onclick = () => { if (best[0]) { alKind = best[0].t; try { localStorage.setItem('ronda_alkind', alKind); } catch(e){} } close(); };
    sum.querySelector('[data-save]').focus({preventScroll: true});
  }
}
/* ================= LA ESTANTERÍA Y LOS ÁLBUMES =================
   Tres tomos en abanico → se abre la tapa → hojas de plástico que se doblan con el dedo → el cromo sale por arriba de su funda.
   ab.open es el álbum abierto (o null si estás en la estantería) y ab.page su hoja. */
const ab = {open:null, page:0, pos:null, out:null, busy:false};
// portadas a toda página: portadas/*.webp
const TOMO_IMG = {bar:'portadas/bar.webp', disco:'portadas/disco.webp', resto:'portadas/resto.webp'};
const tomoCount = (got, all) => `<span class="tm-q">${got === all ? plural(all, 'cromo', 'cromos') : `${got} de ${all} cromos`}</span>`;
const tomoHtml = (k, got, all, cls = '') => `<span class="tm tm-img ${cls}" style="--kc:${AL[k].c}"><img src="${TOMO_IMG[k]}" alt="" draggable="false" decoding="sync"><i class="tm-sp"></i>${tomoCount(got, all)}<i class="tm-gl"></i></span>`;
const alRev = c => { const f = c && !c.lock && c.t === 'disco' && discoFotos(c.ck.split('|')[1])[0]; return f ? `<div class="cc cc-rev cc-noche"><div class="cc-in">${ncImg(f)}</div></div>` : c && !c.lock ? `<div class="cc cc-rev t-${c.tier.k}" style="--tc:${AL[c.t].c}"><div class="cc-in"><i></i><span>LA RONDA</span></div></div>` : c ? '<div class="cc cc-rev lk"><div class="cc-in"></div></div>' : ''; };
const AB_PER = 9, abPages = n => Math.max(1, Math.ceil((n + 1) / AB_PER));
// hoja de la carpeta: por delante los cromos y por detrás sus reversos (en espejo, como en una hoja de verdad)
function abPage(cards, open, pi, pages){
  const slot = j => cards[pi * AB_PER + j], A = AL[ab.open];
  const front = Array.from({length:AB_PER}, (_, j) => { const c = slot(j), i = pi * AB_PER + j;
    if (c && c.lock) return `<div class="pk-s locked" data-lock="${c.lock}" aria-label="Carta ${c.num}: ${esc(c.name)}, bloqueada"><div class="cc cc-lock"><div class="cc-in"><span class="lk-n">Nº ${String(c.num).padStart(3, '0')}</span><span class="lk-q">?</span><b>${esc(c.name)}</b><small>${c.lock === 'sealed' ? 'En un sobre sin abrir' : 'Llega el domingo'}</small></div></div><i class="pls"></i></div>`;
    return c ? `<button class="pk-s${sbJust?.has(c.ck) ? ' just' : ''}${ab.out === c.ck ? ' out' : ''}" style="--j:${j}" data-ck="${esc(c.ck)}" data-alc="${open.indexOf(c)}" aria-label="Sacar la carta ${c.num}: ${esc(c.name)}, ${c.tier.n}${c.avg != null ? ', nota ' + fmtPts(c.avg) : ''}">${alFront(c)}<i class="pls"></i></button>`
      : `<div class="pk-s empty"><span>${i === cards.length ? A.empty : ''}</span><i class="pls"></i></div>`; }).join('');
  const back = Array.from({length:AB_PER}, (_, j) => `<div class="pk-s">${alRev(slot(Math.floor(j / 3) * 3 + 2 - j % 3))}<i class="pls"></i></div>`).join('');
  const holes = '<span class="holes"><i></i><i></i><i></i></span>';
  return `<section class="pg" data-pg="${pi}" aria-label="Hoja ${pi + 1} de ${pages}"><div class="pg-f">${holes}<div class="pg-g">${front}</div></div><div class="pg-b" aria-hidden="true">${holes}<div class="pg-g">${back}</div><i class="fs fs-b"></i></div></section>`;
}
function renderAlbum(){
  loadCartas(); sbCache = null; paintBadges();
  const el = $('#view'), st = cartaState(), K = Object.keys(AL);
  const all = {bar: alCards('bar', st), disco: alCards('disco', st), resto: alCards('resto', st)}, todo = st?.todo || [];
  if (!AL[alKind]) alKind = 'bar';
  const gotN = k => all[k].filter(c => !c.lock).length;
  // al volver de abrir un sobre: directo al álbum y a la hoja donde caen los cromos nuevos
  const fresh = sbJust && all[alKind].findIndex(c => sbJust.has(c.ck)); if (sbJust && fresh >= 0){ ab.open = alKind; ab.page = Math.floor(fresh / AB_PER); }
  if (ab.pos == null) ab.pos = K.indexOf(alKind);
  if (!ab.open){
    el.innerHTML = `<div class="al" id="alRoot"><h2 class="al-t">El Álbum</h2>
      <p class="al-sub">Cada sitio de la cuadrilla es un cromo, y su rareza depende de la nota. Los nuevos llegan en sobre el domingo a primera hora.</p>
      ${todo.length ? `<div class="sb-row">${todo.map(p => `<button class="sb-wrap" data-sobre="${esc(p.id)}"><span aria-hidden="true">${sbArt(p, true)}</span><span><b>${esc(p.label || 'Sobre de la semana')}</b><small>${plural(p.cards.length, 'cromo', 'cromos')} sin abrir</small><em>Abrir sobre</em></span></button>`).join('')}</div>` : ''}
      <div class="shelf" id="shelf" role="group" aria-label="Tus álbumes">${K.map(k => `<button class="tomo" data-alk="${k}" aria-label="Abrir el álbum de ${AL[k].n.toLowerCase()}, ${gotN(k)} de ${all[k].length} cromos">${tomoHtml(k, gotN(k), all[k].length)}</button>`).join('')}<i class="shelf-fl"></i></div>
      <p class="shelf-h">Desliza para elegir · Toca para abrirlo</p></div>`;
    el.querySelectorAll('[data-sobre]').forEach(b => b.onclick = () => { const p = todo.find(x => x.id === b.dataset.sobre); if (p) sbOpen(p); });
    bindShelf(K); return;
  }
  const kind = ab.open, A = AL[kind], cards = all[kind], open = cards.filter(c => !c.lock), pages = abPages(cards.length), cnt = k => open.filter(c => c.r === k).length;
  ab.page = Math.max(0, Math.min(pages - 1, ab.page));
  el.innerHTML = `<div class="al ab" id="alRoot" style="--kc:${A.c};--bind:${A.bind}">
    <div class="ab-bar"><button class="ab-back" data-shelf><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>Álbumes</button><h2>${A.n}</h2><span>${gotN(kind)} de ${cards.length}</span></div>
    <div class="abk bk-${kind}" id="bk"><i class="bk-bd"></i><i class="bk-ed"></i><div class="bk-pg" id="bkPg">${Array.from({length:pages}, (_, i) => abPage(cards, open, i, pages)).join('')}<span class="fs-w u"><i class="fs fs-u"></i></span><span class="fs-w e"><i class="fs fs-e"></i></span></div></div>
    <div class="ab-nav"><button data-alp="-1" aria-label="Hoja anterior"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button><span id="alPn" aria-live="polite"></span><button data-alp="1" aria-label="Hoja siguiente"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button></div>
    <details class="ab-key"><summary>Rarezas del álbum</summary><div class="al-key">${TIERS.map(t => `<span><b class="cc-sym ${t.c}">${t.sym}</b> ${t.n}${cnt(t.k) ? ` · tienes ${cnt(t.k)}` : ''}<em>${t.k === 'comun' ? 'menos de 5 o sin nota' : t.k === 'hiper' ? '9,5 o más · oro, arte completo' : fmtPts(t.min) + ' o más' + (t.full ? ' · arte completo' : '')}</em></span>`).join('')}</div></details></div>`;
  bindBook(open, pages); alLoadImgs(el);
  el.querySelector('[data-shelf]').onclick = () => closeAlbum();
  if (sbJust){ sbJust = null; holdAnim(2400); }
}
const tween = (ms, f, ease = k => k) => RM ? (f(1), Promise.resolve()) : new Promise(ok => { const t0 = performance.now(); (function go(t){ const k = Math.max(0, Math.min(1, (t - t0) / ms)); f(ease(k)); k < 1 ? requestAnimationFrame(go) : ok(); })(t0); });
const E_IO = k => k < .5 ? 4*k*k*k : 1 - Math.pow(-2*k + 2, 3) / 2, E_OUT = k => 1 - Math.pow(1 - k, 3), E_IN = k => k * k * k, mixN = (a, b, k) => a + (b - a) * k;
async function swingOpen(bk, cv){ bk.classList.add('swing'); await tween(880, k => swing(cv, -180 * k), k => k < .5 ? 2*k*k : 1 - Math.pow(-2*k + 2, 2.4) / 2); cv.remove(); bk.classList.remove('swing'); }
/* ---- estantería: abanico que sigue al dedo ---- */
function bindShelf(K){
  const sh = $('#shelf'), T = [...sh.querySelectorAll('.tomo')], n = K.length; let raf = 0, drag = null, tgt = ab.pos;
  const lay = () => T.forEach((t, i) => { let d = ((i - ab.pos) % n + n) % n; if (d > n / 2) d -= n; const a = Math.abs(d), o = a > 1.18 ? Math.max(0, 1 - (a - 1.18) / .3) : 1;
    t.style.transform = `translateX(${(d * 36).toFixed(2)}%) translateY(${(a * 5.5).toFixed(2)}%) rotate(${(d * 11).toFixed(2)}deg) scale(${(1 - a * .13).toFixed(3)})`; t.style.zIndex = 20 - Math.round(a * 10); t.style.opacity = o; t.style.setProperty('--dim', Math.min(.5, a * .42).toFixed(2)); t.style.setProperty('--gl', `${(50 - d * 90).toFixed(0)}%`); });
  const run = () => { raf = 0; if (!sh.isConnected) return; const v = tgt - ab.pos; if (Math.abs(v) < .002 && !drag){ ab.pos = ((tgt % n) + n) % n; tgt = ab.pos; lay(); return; } ab.pos += v * (drag ? .5 : .17); lay(); raf = requestAnimationFrame(run); };
  const go = p => { tgt = p; if (RM){ ab.pos = tgt; lay(); } else if (!raf) raf = requestAnimationFrame(run); };
  const near = i => { let d = ((i - tgt) % n + n) % n; if (d > n / 2) d -= n; return tgt + d; };
  const pick = i => { alKind = K[((Math.round(i) % n) + n) % n]; try { localStorage.setItem('ronda_alkind', alKind); } catch(e){} };
  lay();
  sh.onpointerdown = e => { drag = {x:e.clientX, p:tgt, t:performance.now(), m:0}; };
  sh.onpointermove = e => { if (!drag) return; const dx = e.clientX - drag.x; if (Math.abs(dx) > 6 && !drag.m){ drag.m = 1; try { sh.setPointerCapture(e.pointerId); } catch(x){} } if (drag.m){ holdAnim(500); go(drag.p - dx / (sh.clientWidth * .42)); } };
  const up = e => { if (!drag) return; const g = drag, dx = e.clientX - g.x, v = dx / Math.max(1, performance.now() - g.t); drag = null; if (!g.m) return; sh.dataset.moved = 1; setTimeout(() => delete sh.dataset.moved, 60); let p = Math.round(tgt); if (Math.abs(v) > .35 && p === Math.round(g.p)) p -= Math.sign(dx); vib(8); pick(p); go(p); };
  sh.onpointerup = sh.onpointercancel = up;
  T.forEach((t, i) => t.onclick = () => { if (sh.dataset.moved || ab.busy) return; const p = near(i), far = Math.abs(p - tgt) > .3; pick(p); go(p); vib(10); setTimeout(() => openAlbum(K[i]), far && !RM ? 260 : 0); });
}
const abRect = (r, b) => `translate(${(r.left + r.width / 2 - b.left - b.width / 2).toFixed(1)}px,${(r.top + r.height / 2 - b.top - b.height / 2).toFixed(1)}px) scale(${(r.width / b.width).toFixed(4)})`;
function coverEl(k, got, all){ const c = document.createElement('div'); c.className = 'bk-cv'; c.innerHTML = `<div class="cv-o">${tomoHtml(k, got, all, 'big')}</div><div class="cv-i"><span>Este álbum es de</span><b>${esc(grpName(curG))}</b><small>Si lo encuentras en un bar, devuélvelo en el mismo bar.</small></div>`; return c; }
const abCount = k => { const l = alCards(k, cartaState()); return [l.filter(c => !c.lock).length, l.length]; };
// la tapa gira sobre el lomo; pasado el canto se ve su interior
const swing = (cv, a) => { cv.style.transform = `rotateY(${a.toFixed(2)}deg)`; cv.classList.toggle('in', a < -90); };
// el tomo crece desde la estantería hasta su sitio y se abre la tapa
async function openAlbum(k){
  if (ab.busy) return; const t = document.querySelector(`.tomo[data-alk="${k}"] .tm`), from = t && t.getBoundingClientRect(), side = [...document.querySelectorAll(`.tomo:not([data-alk="${k}"])`)].map(e => [e.getBoundingClientRect(), e.querySelector('.tm').cloneNode(true)]);
  ab.open = k; ab.page = 0; if (RM || !from){ renderAlbum(); return; }
  ab.busy = true; holdAnim(2600); window.scrollTo(0, 0); const y0 = t.getBoundingClientRect(); renderAlbum();
  const bk = $('#bk'), root = $('#alRoot'), cv = coverEl(k, ...abCount(k)); bk.appendChild(cv); root.classList.add('opening');
  const vr = $('#view').getBoundingClientRect(), b = bk.getBoundingClientRect();
  side.forEach(([r, e]) => { const s = r.left + r.width / 2 < innerWidth / 2 ? -1 : 1; e.classList.add('tm-out'); e.style.cssText += `;left:${r.left - vr.left + r.width * .1}px;top:${r.top - vr.top + r.height * .06}px;width:${r.width * .8}px`; $('#view').appendChild(e); e.animate([{transform:`rotate(${s * 11}deg)`, opacity:1}, {transform:`translateX(${s * 90}%) rotate(${s * 34}deg)`, opacity:0}], {duration:420, easing:'cubic-bezier(.5,0,.8,.5)', fill:'forwards'}).onfinish = () => e.remove(); });
  vib(12);
  await bk.animate([{transform:abRect(y0, b)}, {transform:`${abRect(y0, b)} translateY(-5%)`, offset:.22}, {transform:'none'}], {duration:560, easing:'cubic-bezier(.45,.05,.2,1)'}).finished;
  root.classList.remove('opening'); vib([6, 40, 14]);
  await swingOpen(bk, cv); ab.busy = false;
}
async function closeAlbum(){
  if (ab.busy || !ab.open) return; const k = ab.open, bk = $('#bk'); alKind = k; ab.pos = Object.keys(AL).indexOf(k);
  if (RM || !bk){ ab.open = null; renderAlbum(); return; }
  ab.busy = true; holdAnim(2400); const cv = coverEl(k, ...abCount(k)); swing(cv, -180); bk.appendChild(cv); bk.classList.add('swing'); $('#alRoot').classList.add('opening');
  await tween(620, k => swing(cv, -180 * (1 - k)), E_IO); if (view !== 'album'){ ab.open = null; ab.busy = false; return; } vib(14);
  const b = cv.getBoundingClientRect(), flying = cv.querySelector('.tm').cloneNode(true), vr = $('#view').getBoundingClientRect(); ab.open = null; renderAlbum(); window.scrollTo(0, 0);
  const vr2 = $('#view').getBoundingClientRect(), t = document.querySelector(`.tomo[data-alk="${k}"]`), r = t.querySelector('.tm').getBoundingClientRect(); t.style.visibility = 'hidden';
  flying.classList.remove('big'); flying.classList.add('tm-out'); flying.style.cssText += `;left:${r.left - vr2.left}px;top:${r.top - vr2.top}px;width:${r.width}px;z-index:40`; $('#view').appendChild(flying);
  document.querySelectorAll(`.tomo:not([data-alk="${k}"]) .tm`).forEach((e, i) => e.animate([{transform:`translateX(${i ? 40 : -40}%)`, opacity:0}, {transform:'none', opacity:1}], {duration:460, delay:90, easing:EASE, fill:'backwards'}));
  await flying.animate([{transform:abRect(b, r)}, {transform:'none'}], {duration:480, easing:'cubic-bezier(.3,.6,.2,1)'}).finished;
  t.style.visibility = ''; flying.remove(); ab.busy = false;
}
/* ---- pasar hojas: el doblez es la mediatriz entre la esquina y el dedo; lo que queda más allá se refleja y enseña el reverso ---- */
// bx: las hojas; S: {page, busy}; pinta(): deja a la vista la hoja S.page; cierra(): tirar hacia atrás en la primera
function pasaHojas(bx, S, pages, pinta, cierra){
  const P = [...bx.querySelectorAll('.pg')], U = bx.querySelector('.fs-u'), E = bx.querySelector('.fs-e'); let W = 0, H = 0;
  const cut = (poly, m, n, s) => { const out = [], f = p => ((p[0] - m[0]) * n[0] + (p[1] - m[1]) * n[1]) * s; poly.forEach((a, i) => { const b = poly[(i + 1) % poly.length], fa = f(a), fb = f(b); if (fa <= 0) out.push(a); if ((fa < 0 && fb > 0) || (fa > 0 && fb < 0)){ const k = fa / (fa - fb); out.push([a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]); } }); return out; };
  const css = p => p.length > 2 ? `polygon(${p.map(q => `${q[0].toFixed(1)}px ${q[1].toFixed(1)}px`).join(',')})` : 'polygon(0 0,0 0,0 0)';
  const strip = (e, x, y, a, w, o) => { e.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) rotate(${a.toFixed(4)}rad) scaleX(${w.toFixed(3)})`; e.style.opacity = o.toFixed(3); };
  function fold(pg, x, y, cy){ // esquina en (W,cy) llevada a (x,y); la hoja no se estira: sigue cosida al lomo
    const lim = (ax, ay, r) => { const dx = x - ax, dy = y - ay, l = Math.hypot(dx, dy); if (l > r){ x = ax + dx / l * r; y = ay + dy / l * r; } };
    lim(0, cy, W); lim(0, H - cy, Math.hypot(W, H));
    const F = pg._f || (pg._f = pg.querySelector('.pg-f')), B = pg._b || (pg._b = pg.querySelector('.pg-b')), S = pg._s || (pg._s = pg.querySelector('.fs-b'));
    let dx = W - x, dy = cy - y; const l = Math.hypot(dx, dy); if (l < 1){ F.style.clipPath = ''; B.style.visibility = 'hidden'; U.style.opacity = E.style.opacity = 0; return; }
    const n = [dx / l, dy / l], m = [(W + x) / 2, (cy + y) / 2], box = [[0,0],[W,0],[W,H],[0,H]], keep = cut(box, m, n, 1), over = cut(box, m, n, -1), k = m[0]*n[0] + m[1]*n[1];
    F.style.clipPath = css(keep); B.style.visibility = 'visible'; B.style.clipPath = css(over.map(p => [W - p[0], p[1]]));
    const a = 1 - 2*n[0]*n[0], b = -2*n[0]*n[1], d = 1 - 2*n[1]*n[1], e = 2*k*n[0], f = 2*k*n[1];
    B.style.transform = `matrix(${-a},${-b},${b},${d},${a*W + e},${b*W + f})`;
    const an = Math.atan2(n[1], n[0]), q = Math.min(1, l / W), fade = Math.min(1, (2*W - l) / (W * .5));
    strip(U, m[0], m[1], an, .35 + q * .8, Math.min(1, q * 2.2) * Math.max(0, fade)); strip(S, W - m[0], m[1], Math.PI - an, .5 + q * .7, 1);
    B.style.opacity = Math.min(1, (2*W - l) / (W * .3)).toFixed(2); strip(E, x, y, Math.atan2(b, a), .3 + q * .6, Math.min(.9, q * 1.6) * Math.max(0, fade));
  }
  const clean = pg => { ['_f','_b'].forEach(k => { if (pg[k]){ pg[k].style.clipPath = pg[k].style.transform = pg[k].style.visibility = pg[k].style.opacity = ''; } }); pg.classList.remove('turn', 'under'); U.style.opacity = E.style.opacity = 0; };
  const size = () => { W = bx.clientWidth; H = bx.clientHeight; };
  // prepara la vuelta: qué hoja se dobla y cuál asoma debajo
  const arm = dir => { size(); const top = P[dir > 0 ? S.page : S.page - 1], und = P[dir > 0 ? S.page + 1 : S.page]; if (!top || !und) return null; P.forEach(p => p.classList.remove('on')); top.classList.add('turn'); und.classList.add('under'); return {top, und, dir}; };
  const settle = (t, done) => { if (done) S.page += t.dir; clean(t.top); clean(t.und); pinta(); };
  async function flip(dir, ms = 760){
    if (S.busy) return; const t = !RM && arm(dir); if (RM){ S.page = Math.max(0, Math.min(pages - 1, S.page + dir)); pinta(); return; } if (!t) return;
    S.busy = true; holdAnim(ms + 300); vib(6);
    await tween(ms, k => { const q = dir > 0 ? k : 1 - k; fold(t.top, W - q * 2 * W, H - Math.sin(q * Math.PI) * H * .2 - q * 1, H); }, E_IO); settle(t, true); S.busy = false;
  }
  let g = null;
  bx.onpointerdown = e => { if (S.busy || (e.pointerType === 'mouse' && e.button)) return; const r = bx.getBoundingClientRect(); g = {x:e.clientX, y:e.clientY, ry:e.clientY - r.top, id:e.pointerId, t:0, on:false}; };
  bx.onpointermove = e => { if (!g || RM) return; const dx = e.clientX - g.x, dy = e.clientY - g.y;
    if (!g.on){ if (Math.abs(dx) < 9 || Math.abs(dx) < Math.abs(dy) * 1.1){ if (Math.abs(dy) > 12) g = null; return; }
      g.on = true; g.dir = dx < 0 ? 1 : -1; g.tr = arm(g.dir); size(); g.cy = g.ry < H * .42 ? 0 : H; g.px = g.dir > 0 ? W : -W; g.py = g.cy; g.gx = g.px; g.gy = g.py; g.lx = e.clientX; g.lt = performance.now(); g.v = 0; try { bx.setPointerCapture(e.pointerId); } catch(x){} S.busy = true; if (g.tr) loop(g); }
    const now = performance.now(); g.v = g.v * .6 + (e.clientX - g.lx) / Math.max(1, now - g.lt) * .4; g.lx = e.clientX; g.lt = now; holdAnim(700);
    if (!g.tr){ g.rub = dx; bx.style.transform = `translateX(${(Math.sign(dx) * Math.pow(Math.abs(dx), .72)).toFixed(1)}px)`; return; }
    g.gx = Math.max(-W, Math.min(W, (g.dir > 0 ? W : -W) + dx * 1.85)); const q = 1 - Math.abs(g.gx) / W; g.gy = g.cy + dy * .8 * q + (g.cy ? -1 : 1) * q * H * .1; };
  // la hoja persigue al dedo con un poco de retraso: da sensación de plástico
  const loop = s => { if (s.end) return; s.px += (s.gx - s.px) * .32; s.py += (s.gy - s.py) * .32; fold(s.tr.top, s.px, s.py, s.cy); requestAnimationFrame(() => loop(s)); };
  const up = async () => { const s = g; g = null; if (!s || !s.on) return; bx.dataset.moved = 1; setTimeout(() => delete bx.dataset.moved, 80);
    if (!s.tr){ S.busy = false; const x = bx.style.transform; bx.style.transform = ''; bx.animate([{transform:x}, {transform:'none'}], {duration:320, easing:'cubic-bezier(.2,1.3,.4,1)'}); if (s.dir < 0 && s.rub > 110 && cierra) cierra(); return; }
    s.end = true; const go = s.dir > 0 ? (s.v < -.3 || (s.gx < W * .25 && s.v < .3)) : (s.v > .3 || (s.gx > -W * .25 && s.v > -.3)), x0 = s.px, y0 = s.py, x1 = go === (s.dir > 0) ? -W : W, dist = Math.abs(x1 - x0) / (2 * W); holdAnim(900); if (go) vib(8);
    await tween(160 + 420 * dist, k => fold(s.tr.top, mixN(x0, x1, k), mixN(y0, s.cy, k) , s.cy), E_OUT); settle(s.tr, go); S.busy = false; };
  bx.onpointerup = bx.onpointercancel = up;
  size(); return flip;
}
function bindBook(open, pages){
  ab.cards = open;
  const bx = $('#bkPg'), P = [...bx.querySelectorAll('.pg')], pn = $('#alPn');
  const paint = () => { P.forEach((p, i) => { p.className = 'pg' + (i === ab.page ? ' on' : ''); p.inert = i !== ab.page; }); pn.textContent = `Hoja ${ab.page + 1} de ${pages}`; $('#bk').style.setProperty('--left', pages - 1 - ab.page);
    document.querySelectorAll('[data-alp]').forEach(b => { b.disabled = Number(b.dataset.alp) < 0 ? ab.page === 0 : ab.page === pages - 1; }); };
  const flip = pasaHojas(bx, ab, pages, paint, closeAlbum);
  document.querySelectorAll('[data-alp]').forEach(b => b.onclick = () => flip(Number(b.dataset.alp)));
  bx.querySelectorAll('[data-alc]').forEach(b => b.onclick = () => { if (!bx.dataset.moved && !ab.busy) takeCard(open, Number(b.dataset.alc)); });
  bx.querySelectorAll('[data-lock]').forEach(b => b.onclick = () => { if (bx.dataset.moved) return; if (!RM) b.firstElementChild.animate([0, -5, 5, -3, 2, 0].map(x => ({transform:`translateX(${x}px)`})), {duration:340}); toast(b.dataset.lock === 'sealed' ? 'Está en un sobre que no has abierto.' : 'Este cromo llega en el sobre del domingo.'); });
  paint();
}
/* ---- sacar el cromo: sube por la abertura de la funda, sale del plástico y viene a tu mano. Se gira con el dedo y vuelve a su sitio ---- */
function takeCard(cards, idx, gira){
  document.querySelector('.al-view')?.remove();
  const box = document.createElement('div'); box.className = 'al-view cx'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true');
  box.innerHTML = `<i class="cx-bg"></i><div class="cx-st"><div class="cx-c" role="button" tabindex="0" aria-label="Cromo. Toca para darle la vuelta"><div class="cx-f fr"></div><div class="cx-f bk"></div></div></div><i class="cx-pl"></i>
    <div class="cx-ui"><div class="cx-ft"></div><div class="al-ctrl"><button data-prev aria-label="Cromo anterior"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button><button class="main" data-turn>Dar la vuelta</button><button data-next aria-label="Cromo siguiente"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button></div><div class="cx-x"><span></span><button class="al-up" data-x>Guardar en la funda</button></div><p class="al-hint">Gíralo con el dedo · Tira hacia abajo para guardarlo</p></div>`;
  document.body.appendChild(box); document.body.classList.add('al-open'); ab.busy = true; holdAnim(3e5);
  const st = box.querySelector('.cx-st'), el = box.querySelector('.cx-c'), F = el.querySelector('.fr'), B = el.querySelector('.bk'), pl = box.querySelector('.cx-pl'), bg = box.querySelector('.cx-bg'), ui = box.querySelector('.cx-ui');
  const p = {x:0, y:0, s:1, rx:0, ry:0, rz:0}, v = {x:0, y:0, s:0, rx:0, ry:0, rz:0}, t = {x:0, y:0, s:1, rx:0, ry:0, rz:0}; let cur = idx, live = false, raf = 0, last = 0, side = -1, state = 'in', sk = 0, fid = null, flash = false;
  const put = () => { el.style.transform = `translate3d(${p.x.toFixed(2)}px,${p.y.toFixed(2)}px,0) scale(${p.s.toFixed(4)}) rotateX(${p.rx.toFixed(2)}deg) rotateY(${p.ry.toFixed(2)}deg) rotateZ(${p.rz.toFixed(2)}deg)`;
    const s = Math.cos(p.ry * Math.PI / 180) >= 0 ? 0 : 1; if (s !== side){ side = s; F.style.visibility = s ? 'hidden' : 'visible'; B.style.visibility = s ? 'visible' : 'hidden'; box.classList.toggle('dorso', !!s); if (state !== 'bye') lado(s); }
    if (Math.abs(v.ry) > 240 && ++sk % 4) return; // girando deprisa el brillo se repinta menos: el giro va antes
    el.style.setProperty('--mx', `${(50 + Math.sin(p.ry * Math.PI / 180) * 90).toFixed(0)}%`); el.style.setProperty('--my', `${(50 - p.rx * 2.2).toFixed(0)}%`); };
  const run = now => { raf = 0; if (!live || !box.isConnected) return; const dt = Math.min(.032, (now - last) / 1000 || .016); last = now; let busy = false;
    for (const k in p){ const st = k === 'ry' ? 90 : 170, dm = k === 'ry' ? 14 : 20; v[k] += ((t[k] - p[k]) * st - v[k] * dm) * dt; p[k] += v[k] * dt; if (Math.abs(t[k] - p[k]) > .02 || Math.abs(v[k]) > .05) busy = true; else { p[k] = t[k]; v[k] = 0; } }
    put(); if (busy) raf = requestAnimationFrame(run); };
  const spring = o => { Object.assign(t, o); live = true; if (RM){ Object.assign(p, t); put(); return; } if (!raf){ last = performance.now(); raf = requestAnimationFrame(run); } };
  /* discotecas: al girar salta el flash y, con la foto a la vista, se vota, se pasa a otra o se quita */
  const dk = () => cards[cur].t === 'disco' ? cards[cur].ck.split('|')[1] : null, foto = () => { const l = dk() ? discoFotos(dk()) : []; return l.find(f => f.id === fid) || l[0]; };
  const lado = s => { const f = foto(); box.querySelector('[data-turn]').textContent = f ? (s ? 'Ver el local' : 'Ver la noche') : 'Dar la vuelta';
    if (s && f && !flash){ flash = true; vib(18); if (!RM){ const w = document.createElement('i'); w.className = 'nc-fl'; B.appendChild(w); w.animate([{opacity:.95}, {opacity:.7, offset:.12}, {opacity:0}], {duration:620, easing:'ease-out', fill:'forwards'}).onfinish = () => w.remove(); B.querySelector('.nc-ph')?.animate([{filter:'brightness(2.2) saturate(.3)', transform:'scale(1.08)'}, {filter:'none', transform:'none'}], {duration:760, easing:'ease-out'}); } } };
  const chips = () => { const ft = box.querySelector('.cx-ft'), f = foto(), l = f ? discoFotos(dk()) : []; if (!f){ ft.innerHTML = ''; return; } fid = f.id;
    ft.innerHTML = `${likeBtn(f)}${l.length > 1 ? `<button data-otra>Siguiente · ${l.findIndex(x => x.id === f.id) + 1} de ${l.length}</button>` : ''}${f.pid === me || f.dkBy === me ? '<button data-quita>Quitar</button>' : ''}`;
    ft.querySelector('[data-like]').onclick = () => { toggleLike(f.id); chips(); };
    const o = ft.querySelector('[data-otra]'); if (o) o.onclick = () => { fid = l[(l.findIndex(x => x.id === f.id) + 1) % l.length].id; vib(8); dorso(); };
    const q = ft.querySelector('[data-quita]'); if (q) q.onclick = async () => { if (!q.dataset.arm){ q.dataset.arm = 1; q.textContent = '¿Seguro? Toca otra vez'; return; } if (await quitaDisco(f)){ fid = null; dorso(); renderAlbum(); toast(f.k === 'disco' ? 'Foto quitada.' : 'Fuera del cromo. Sigue en las Pruebas.'); } }; };
  const dorso = () => { const f = foto(); fid = f ? f.id : null; B.innerHTML = discoBack(cards[cur], f); alLoadImgs(box); chips(); };
  const fill = () => { const c = cards[cur]; fid = null; flash = false; box.setAttribute('aria-label', `Cromo ${c.num}: ${c.name}`); F.innerHTML = alFront(c); B.innerHTML = alBack(c); chips(); alLoadImgs(box); side = -1;
    box.querySelector('[data-prev]').disabled = !cur; box.querySelector('[data-next]').disabled = cur === cards.length - 1;
    const u = box.querySelector('.cx-x span'); u.innerHTML = c.t === 'resto' ? `<label class="al-up">${CAM_I} ${c.photo ? 'Añadir foto' : 'Subir foto'}<input type="file" accept="image/*" hidden></label>` : c.t === 'disco' ? `<button class="al-up" data-nf>${CAM_I} ${foto() ? 'Añadir foto' : 'Poner foto'}</button>` : ''; const nf = u.querySelector('[data-nf]'); if (nf) nf.onclick = () => back().then(() => openDiscoFoto(c.ck.split('|')[1])); const inp = u.querySelector('input'); if (inp) inp.onchange = () => { const f = inp.files && inp.files[0]; if (f){ back().then(() => restoUpload(f, c.name)); } }; };
  const pocket = () => document.querySelector(`.pg.on .pk-s[data-ck="${CSS.escape(cards[cur].ck)}"]`);
  // dónde está la carta dentro de su funda, medido desde el centro de la pantalla
  const home = () => { const s = pocket(); if (!s) return null; const c = s.querySelector('.cc').getBoundingClientRect(), r = s.getBoundingClientRect(), z = st.getBoundingClientRect(); return {s, r, x:c.left + c.width/2 - z.left - z.width/2, y:c.top + c.height/2 - z.top - z.height/2, k:c.width / z.width, h:r.height}; };
  const cover = h => { pl.style.cssText = `left:${h.r.left}px;top:${h.r.top}px;width:${h.r.width}px;height:${h.r.height}px;visibility:visible`; };
  const hide = on => { document.querySelectorAll('.pk-s.out').forEach(e => e.classList.remove('out')); ab.out = on ? cards[cur].ck : null; if (on) pocket()?.classList.add('out'); };
  const dark = (on, ms) => bg.animate([{opacity:on ? 0 : 1}, {opacity:on ? 1 : 0}], {duration:RM ? 1 : ms, fill:'forwards', easing:'ease-out'});
  async function take(){
    const h = home(); if (!h || RM){ hide(true); dark(true, 1); put(); }
    else {
      Object.assign(p, {x:h.x, y:h.y, s:h.k}); put(); hide(true); cover(h); pl.classList.add('go'); vib(8);
      await tween(420, k => { p.y = h.y - h.h * .93 * k; p.rz = Math.sin(k * Math.PI * 2) * 1.6; p.rx = -8 * Math.sin(k * Math.PI); p.s = h.k * (1 + k * .05); put(); }, E_IO);
      pl.classList.remove('go'); pl.style.visibility = 'hidden'; vib([5, 30, 12]); dark(true, 340); v.ry = 260; v.y = -380;
      spring({x:0, y:0, s:1, rx:0, ry:0, rz:0});
      const T = cards[cur].tier; if (T.c === 'gold'){ const fx = sbFx(box); setTimeout(() => { fx.burst(innerWidth/2, st.getBoundingClientRect().top + st.clientHeight/2, T.k === 'hiper' ? 90 : 46, SB_FX.gold.cols, {kind:'s', speed:T.k === 'hiper' ? 14 : 10, size:3.4, life:48}); }, 330); setTimeout(() => fx.stop(), 2600); }
    }
    setTimeout(() => state !== 'bye' && ui.classList.add('on'), RM ? 0 : 190); state = 'out'; el.focus({preventScroll:true});
  }
  let byes = null;
  const back = () => byes || (byes = (async () => {
    state = 'bye'; ui.classList.remove('on'); document.removeEventListener('keydown', onKey);
    const pg = Math.floor((cards[cur].num - 1) / AB_PER); if (pg !== ab.page && ab.open){ ab.page = pg; ab.out = cards[cur].ck; renderAlbum(); }
    hide(true); const h = home(); live = false; cancelAnimationFrame(raf); raf = 0;
    if (h && !RM){
      const a = {...p}, ry = Math.round(a.ry / 360) * 360, up = h.y - h.h * .93; dark(false, 420);
      await tween(430, k => { p.x = mixN(a.x, h.x, k); p.y = mixN(a.y, up, k) - Math.sin(k * Math.PI) * 26; p.s = mixN(a.s, h.k * 1.05, k); p.rx = mixN(a.rx, 0, k); p.ry = mixN(a.ry, ry, k); p.rz = Math.sin(k * Math.PI) * -5; put(); }, E_IO);
      cover(h); vib(6); await tween(300, k => { p.y = mixN(up, h.y, k); p.s = mixN(h.k * 1.05, h.k, k); p.rz = Math.sin(k * Math.PI * 2) * 1.1; put(); }, k => 1 - Math.pow(1 - k, 2.4)); vib(12);
    }
    hide(false); if (h && !RM) h.s.animate([{transform:'none'}, {transform:'scale(1.035,.975)'}, {transform:'none'}], {duration:240, easing:'ease-out'});
    document.body.classList.remove('al-open'); box.remove(); ab.busy = false; holdUntil = performance.now() + 260; h?.s.focus?.({preventScroll:true});
  })());
  const turn = d => { if (state !== 'out') return; vib(8); spring({ry:Math.round(t.ry / 180) * 180 + 180 * (d || 1), rx:0, x:0, y:0}); };
  async function step(d){ const n = cur + d; if (state !== 'out' || n < 0 || n >= cards.length) return; state = 'sw'; live = false; cancelAnimationFrame(raf); raf = 0; const x0 = p.x, w = innerWidth;
    await tween(170, k => { p.x = mixN(x0, -d * w, k); p.rz = -d * 9 * k; put(); }, E_IN); cur = n; for (const k in v) v[k] = 0; Object.assign(p, {x:d * w, y:0, s:1, rx:0, ry:0, rz:d * 9}); Object.assign(t, {ry:0}); fill(); put(); hide(true); spring({x:0, y:0, s:1, rx:0, ry:0, rz:0}); state = 'out'; }
  const onKey = e => { if (e.key === 'Escape') back(); else if (e.key === 'ArrowLeft') step(-1); else if (e.key === 'ArrowRight') step(1); else if ((e.key === 'Enter' || e.key === ' ') && document.activeElement === el){ e.preventDefault(); turn(); } };
  document.addEventListener('keydown', onKey);
  let g = null;
  st.onpointerdown = e => { if (state !== 'out') return; g = {x:e.clientX, y:e.clientY, ry:t.ry, m:'', lx:e.clientX, lt:performance.now(), v:0}; try { st.setPointerCapture(e.pointerId); } catch(x){} };
  st.onpointermove = e => { if (!g){ if (state === 'out' && e.pointerType === 'mouse'){ const r = st.getBoundingClientRect(); spring({rx:-((e.clientY - r.top) / r.height - .5) * 16, rz:0}); } return; }
    const dx = e.clientX - g.x, dy = e.clientY - g.y, now = performance.now(); g.v = g.v * .6 + (e.clientX - g.lx) / Math.max(1, now - g.lt) * .4; g.lx = e.clientX; g.lt = now;
    if (!g.m && Math.hypot(dx, dy) > 7) g.m = dy > 0 && dy > Math.abs(dx) * 1.3 ? 'y' : 'r';
    if (g.m === 'r') spring({ry:g.ry + dx * .62, rx:Math.max(-30, Math.min(30, -dy * .22))}); else if (g.m === 'y') spring({y:dy, x:dx * .4, s:1 - Math.min(.28, Math.max(0, dy) / 900), rz:dx * .02}); };
  const up = e => { const s = g; g = null; if (!s || state !== 'out') return; if (!s.m){ turn(); return; } if (s.m === 'y'){ if (e.clientY - s.y > 90) back(); else spring({x:0, y:0, s:1, rz:0}); return; } spring({ry:Math.round((t.ry + s.v * 150) / 180) * 180, rx:0}); };
  st.onpointerup = up; st.onpointercancel = () => { g = null; if (state === 'out') spring({x:0, y:0, s:1, rx:0, rz:0, ry:Math.round(t.ry / 180) * 180}); };
  box.querySelector('[data-turn]').onclick = () => turn(); box.querySelector('[data-prev]').onclick = () => step(-1); box.querySelector('[data-next]').onclick = () => step(1); box.querySelector('[data-x]').onclick = () => back();
  bg.onclick = () => { if (state === 'out') back(); };
  fill(); take().then(() => { if (gira) setTimeout(() => turn(), RM ? 0 : 520); });
}

let casinoForce = true;
/* ================= MONEDAS =================
   Una sola moneda para todo. Lo ganado NO se guarda: se calcula siempre con lo que hay apuntado (bebidas y fichajes),
   así que borrar una copa quita sus monedas y nada se puede cobrar dos veces. Solo se guarda, en poker/eco_<persona>,
   lo comprado y lo ganado o perdido en el casino. Saldo = ganado + casino - compras. */
const ECO_T0 = '2026-12-25', ECO = {hola:100, antes:500, tope:100, pt:10, agua:5, aguas:4, ficha:15, fichas:3, nuevo:25, casa:20, fia:50};
const MON_I = '<svg class="mo-i" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11.500" fill="#C97A0A"/><circle cx="12" cy="11.300" r="11" fill="#FFC93C"/><circle cx="12" cy="11.300" r="8.400" fill="#FFE07A"/><path d="M7.600 8.600h6.800v6.700a1.300 1.300 0 0 1-1.300 1.300H8.900a1.300 1.300 0 0 1-1.300-1.300zM14.400 10h1.300a1.700 1.700 0 0 1 1.700 1.700v1a1.700 1.700 0 0 1-1.700 1.700h-1.300v-1.300h1.100a.6.6 0 0 0 .6-.6v-.6a.6.6 0 0 0-.6-.6h-1.100zM7.300 9a2 2 0 0 1 1.500-3.200 2.300 2.300 0 0 1 4.200-.2A2 2 0 0 1 14.700 9z" fill="#B06205"/></svg>';
const eco = {w:null, tapa:0, ap:10, memo:{v:-1}, vis:null};
const ecoRef = pid => db.collection('poker').doc('eco_' + pid);
// lo que da cada noche
function ecoNoches(pid){
  if (eco.memo.v !== dataV) eco.memo = {v:dataV, m:{}}; const M = eco.memo.m; if (M[pid]) return M[pid];
  const N = {}, n = k => N[k] = N[k] || {beber:0, aguas:0, sitios:new Set(), nuevos:0, casa:0};
  docsOf('nights').forEach(d => { if (d.pid === pid) (d.items || []).forEach(it => { const D = DMAP[it.t]; if (!D) return; const q = n(nightKey(it.ts)); if (it.t === 'agua' || it.t === 'refresco') q.aguas++; else q.beber += D.pts * ECO.pt; }); });
  const F = []; docsOf('fichajes').forEach(d => { if (d.pid === pid) (d.items || []).forEach(it => F.push({...it, pid})); });
  const ya = new Set(); F.sort((a, b) => a.ts - b.ts).forEach(it => { if (it.t === 'casa'){ n(nightKey(it.ts)).casa = 1; return; } if (!PLACES[it.t] || !it.place) return; const k = it.t + placeKey(it.place) + ciuK(it); if (it.manual){ ya.add(k); return; } const q = n(nightKey(it.ts)); q.sitios.add(k); if (!ya.has(k)){ ya.add(k); q.nuevos++; } });
  Object.values(N).forEach(q => { q.b = Math.min(ECO.tope, Math.round(q.beber)); q.a = Math.min(ECO.aguas, q.aguas) * ECO.agua; q.f = Math.min(ECO.fichas, q.sitios.size) * ECO.ficha + Math.min(ECO.fichas, q.nuevos) * ECO.nuevo; q.c = q.casa * ECO.casa; q.t = q.b + q.a + q.f + q.c; });
  return M[pid] = N;
}
const ecoGana = pid => { let a = 0, d = 0; Object.entries(ecoNoches(pid)).forEach(([k, q]) => { k < ECO_T0 ? a += q.t : d += q.t; }); return ECO.hola + Math.min(ECO.antes, a) + d; };
const ecoDoc = pid => pk.eco[pid] || {net:0, cosas:[], puesto:{}};
// las mesas de póker: lo que has metido, lo que te has llevado y, si no estás sentado, las fichas que sigan allí
function ecoMesa(pid){
  let t = 0; (pk.raw || []).forEach(({id, v}) => { if (!v || !/(^|~)mesa$/.test(id)) return; const s = pk.raw.find(d => d.id === id.replace(/mesa$/, 's_' + pid))?.v, en = s && !s.leave && Date.now() - (s.beat || s.ts || 0) < 600e3, c = v.caja?.[pid]; t += (v.sal?.[pid] || 0) - (c || 0) + (en || c == null ? 0 : v.chips?.[pid] || 0); if (en && (s.rebuySeq || 0) > (v.rebuySeen?.[pid] || 0)) t -= s.q || 0; }); return t;
}
const ecoGasto = pid => (ecoDoc(pid).cosas || []).reduce((a, c) => a + (c.p || 0), 0);
const saldo = (pid = me) => Math.max(0, Math.floor(ecoGana(pid) + (ecoDoc(pid).net || 0) - ecoGasto(pid) + ecoMesa(pid)) - (pid === me ? eco.tapa : 0)); // tapa: premio ya guardado que aún no se ha enseñado
function ecoMueve(d, mas = {}){
  if (!me || !db) return; d = Math.round(d); const v = ecoDoc(me), w = {...v, net:(v.net || 0) + d, ...mas, who:me, ts:Date.now()}; pk.eco[me] = eco.w = w;
  const p = isFB() ? ecoRef(me).set({who:me, ts:w.ts, ...mas, ...(d ? {net:firebase.firestore.FieldValue.increment(d)} : {})}, {merge:true}) : ecoRef(me).set(JSON.parse(JSON.stringify(w)));
  p.catch(e => toast(pkErrMsg(e))); ecoPinta();
}
const ecoTapa = (coste, premio) => { eco.tapa += premio; ecoMueve(premio - coste); }, ecoDestapa = (n, de) => { eco.tapa = Math.max(0, eco.tapa - n); ecoPinta(); if (n && de) moVuela(Math.min(9, 2 + Math.round(n / 25)), de); };
// si te quedas a cero, la casa te fía una vez por semana
const ecoSemana = () => { const d = new Date(Date.now() - NIGHT_CUTOFF_H * 3600e3); d.setDate(d.getDate() - (d.getDay() + 6) % 7); return nightKey(d.getTime() + NIGHT_CUTOFF_H * 3600e3); };
const ecoFia = () => saldo() < 10 && !eco.tapa && ecoDoc(me).fia !== ecoSemana();
function ecoPide(){ if (!canWrite() || !ecoFia()) return; ecoMueve(ECO.fia, {fia:ecoSemana()}); vib([10, 40, 10]); toast(`Toma ${ECO.fia}, y no se lo digas a nadie.`); }
const ecoFirma = E => Object.entries(E).map(([k, v]) => k + (v.cosas || []).length + JSON.stringify(v.puesto || {})).sort().join();
/* ---- la tienda ---- */
const COSAS = {
  choza:{n:'Choza', p:250, t:'casa', lv:1}, casa:{n:'Casa', p:900, t:'casa', lv:2}, mansion:{n:'Mansión', p:3500, t:'casa', lv:3},
  normal:{n:'Utilitario', p:500, t:'coche'}, clasico:{n:'Clásico', p:1100, t:'coche'}, deportivo:{n:'Deportivo', p:2600, t:'coche'},
  gallo:{n:'Gallo', p:150, t:'mascota'}, gato:{n:'Gato', p:220, t:'mascota'}, oveja:{n:'Oveja', p:300, t:'mascota'}, burro:{n:'Burro', p:450, t:'mascota'}, lobo:{n:'Lobo', p:650, t:'mascota'}, unicornio:{n:'Unicornio', p:1400, t:'mascota'}, dragon:{n:'Dragón', p:3000, t:'mascota'},
  gorra:{n:'Gorra', p:40, t:'sombrero'}, fiesta:{n:'Cucurucho', p:60, t:'sombrero'}, paja:{n:'De paja', p:80, t:'sombrero'}, txapela:{n:'Txapela', p:100, t:'sombrero'}, chistera:{n:'Chistera', p:220, t:'sombrero'}, vikingo:{n:'Vikingo', p:350, t:'sombrero'}, mago:{n:'De mago', p:500, t:'sombrero'}, corona:{n:'Corona', p:1800, t:'sombrero'},
  pajaro:{n:'Pajarraco', p:700, t:'aire'}, avioneta:{n:'Avioneta', p:2400, t:'aire'}, caza:{n:'Caza', p:6500, t:'aire'},
  fuegos:{n:'Fuegos artificiales', p:60, t:'capricho', gasta:1}, globo:{n:'Globo con tu cara', p:800, t:'capricho', pon:'globo'}
};
const miCasa = (pid, c) => { let m = null; (ecoDoc(pid).cosas || []).forEach(x => { if (x.c === c && COSAS[x.k]?.t === 'casa' && (!m || COSAS[x.k].lv > COSAS[m.k].lv)) m = x; }); return m; };
const tengo = (k, c) => { const C = COSAS[k]; if (C.t === 'casa'){ const m = miCasa(me, c); return !!m && COSAS[m.k].lv >= C.lv; } return !C.gasta && (ecoDoc(me).cosas || []).some(x => x.k === k); };
const cuesta = (k, c, L = ecoDoc(me).cosas || []) => { const C = COSAS[k]; if (C.t !== 'casa') return C.p; return C.p - L.filter(x => x.c === c && COSAS[x.k]?.t === 'casa').reduce((a, x) => a + x.p, 0); }; // la casa anterior se descuenta de la siguiente
const misCiudades = () => { const m = new Map(); docsOf('fichajes').forEach(d => { if (d.pid === me) (d.items || []).forEach(it => { if (PLACES[it.t] && it.place){ const s = {...it, pid:me}; m.set(ciuK(s), ciuDe(s)); } }); }); return [...m].map(([k, n]) => ({k, n})); };
const casasDe = c => people.flatMap(p => { const m = miCasa(p.id, c); return m ? [{pid:p.id, k:m.k, ts:Math.min(...ecoDoc(p.id).cosas.filter(x => x.c === c).map(x => x.ts))}] : []; }).sort((a, b) => a.ts - b.ts).slice(0, 24);
async function compra(k, c){ // con el servidor delante: ni se paga dos veces ni se gasta lo que no hay
  const C = COSAS[k]; if (!C || !canWrite(true)) return false; const casa = C.t === 'casa';
  if (tengo(k, c)) return false; if (casa && !misCiudades().some(q => q.k === c)){ toast('Primero tienes que fichar en esa ciudad.'); return false; } if (saldo() < cuesta(k, c)){ toast(`Te faltan ${cuesta(k, c) - saldo()} monedas.`); return false; }
  const it = {k, p:cuesta(k, c), ts:Date.now(), ...(casa ? {c} : {})}, q = C.pon || (C.gasta || casa ? '' : C.t), puesto = {...(ecoDoc(me).puesto || {}), ...(q ? {[q]:k} : {})};
  try {
    if (isFB()) await db.runTransaction(async tx => { const s = await tx.get(ecoRef(me)), v = (s.exists === true || typeof s.exists === 'function' && s.exists()) && s.data() || {}, L = v.cosas || [], g = L.reduce((a, x) => a + (x.p || 0), 0); it.p = cuesta(k, c, L); if (it.p <= 0 || !C.gasta && !casa && L.some(x => x.k === k)) throw {ya:1}; if (ecoGana(me) + (v.net || 0) - g + ecoMesa(me) < it.p) throw {falta:1}; tx.set(ecoRef(me), {who:me, ts:it.ts, puesto, cosas:firebase.firestore.FieldValue.arrayUnion(it)}, {merge:true}); });
    else await ecoRef(me).set(JSON.parse(JSON.stringify({...ecoDoc(me), who:me, ts:it.ts, puesto, cosas:[...(ecoDoc(me).cosas || []), it]})));
  } catch(e){ toast(e && e.ya ? 'Eso ya es tuyo.' : e && e.falta ? 'No te llegan las monedas.' : writeErrMsg(e)); return false; }
  const v = ecoDoc(me); if (!(v.cosas || []).some(x => x.ts === it.ts)) pk.eco[me] = eco.w = {...v, puesto, ts:it.ts, cosas:[...(v.cosas || []), it]}; ecoPinta(); return true;
}
const ponte = (que, k) => { if (canWrite()) ecoMueve(0, {puesto:{...(ecoDoc(me).puesto || {}), [que]:k || ''}}); };
/* ---- el contador, siempre a la vista ---- */
function ecoPinta(){
  const t = $('.top-r'); if (t && !$('#moBtn')){ const b = document.createElement('button'); b.className = 'mo'; b.id = 'moBtn'; b.innerHTML = `${MON_I}<b data-mo></b>`; b.onclick = () => abreMonedas(); t.prepend(b); }
  if (!me || !pk.raw || first.nights || first.fichajes){ $('#moBtn')?.setAttribute('hidden', ''); return; } const n = saldo(); $('#moBtn')?.removeAttribute('hidden'); $('#moBtn')?.setAttribute('aria-label', `${plural(n, 'moneda', 'monedas')}. Abrir el monedero`);
  document.querySelectorAll('[data-mo]').forEach(e => { const de = Number(e.dataset.mo || NaN), f = v => v >= 1e4 && e.closest('.mo') ? (Math.floor(v / 100) / 10).toLocaleString('es-ES') + 'k' : v.toLocaleString('es-ES', {useGrouping:'always'}); if (de === n && e.textContent) return; e.dataset.mo = n; cancelAnimationFrame(e._r || 0); if (RM || !(de >= 0) || !e.isConnected || !e.textContent){ e.textContent = f(n); return; }
    const t0 = performance.now(), s = t => { const k = Math.min(1, (t - t0) / 620), q = 1 - Math.pow(1 - k, 3); e.textContent = f(Math.round(de + (n - de) * q)); if (k < 1) e._r = requestAnimationFrame(s); }; e._r = requestAnimationFrame(s); if (n > de) (e.closest('.mo,.ci-mo,.mo-ca') || e).animate?.([{transform:'none'}, {transform:'scale(1.16)'}, {transform:'none'}], {duration:360, easing:EASE}); });
  clearTimeout(eco.nv); if (!store.get('ronda_mo_' + me)) eco.nv = setTimeout(moEstreno, 2600); clearTimeout(wrapT); if (wrapAno()) wrapT = setTimeout(wrapEstreno, 1200);
}
function moEstreno(){ // una sola vez: con cuánto empiezas y para qué sirve
  if (store.get('ronda_mo_' + me) || !person(me)) return; if (view !== 'mine' || document.hidden || $('#app').hidden || document.querySelector('.gu,.sheet-w,.al-view') || readOnly){ eco.nv = setTimeout(moEstreno, 2500); return; }
  store.set('ronda_mo_' + me, '1'); if (Object.keys(ecoNoches(me)).length) abreMonedas(true);
}
function moVuela(n, de){ // monedas que saltan de donde sea hasta el contador
  const a = [...document.querySelectorAll('.mo-t')].pop() || [...document.querySelectorAll('.mo,.ci-mo,.mo-ca')].find(e => e.offsetParent && e.getBoundingClientRect().bottom > 0), r = de && (de.getBoundingClientRect ? de.getBoundingClientRect() : de); if (!a || !r || RM) return; const q = (a.querySelector('.mo-i') || a).getBoundingClientRect(), x0 = r.left + r.width / 2, y0 = Math.min(innerHeight - 90, r.top + r.height / 2);
  for (let i = 0; i < n; i++){ const e = document.createElement('i'); e.className = 'mo-v'; e.innerHTML = MON_I; e.style.left = x0 - 13 + 'px'; e.style.top = y0 - 13 + 'px'; document.body.append(e); const w = Math.random() * 6.28, R = 34 + Math.random() * 46, x1 = Math.cos(w) * R, y1 = Math.sin(w) * R - 26, x2 = q.left + q.width / 2 - x0, y2 = q.top + q.height / 2 - y0; e.animate([{transform:'scale(.2)', opacity:0}, {transform:`translate(${x1}px,${y1}px) scale(1.15) rotateY(180deg)`, opacity:1, offset:.34, easing:'cubic-bezier(.5,0,.8,.4)'}, {transform:`translate(${x2}px,${y2}px) scale(.55) rotateY(720deg)`, opacity:1}], {duration:760 + i * 55, delay:i * 26, easing:'cubic-bezier(.2,.8,.4,1)', fill:'backwards'}).onfinish = () => e.remove(); }
}
function moGana(d, de){ // acabas de ganar
  eco.ult = d; if (d <= 0) return; setTimeout(() => { const av = [...document.querySelectorAll('#toasts > *')].pop(), sp = av && !av.querySelector('.mo-t') && av.firstElementChild; if (sp && !av.classList.contains('pal')){ const x = document.createElement('b'); x.className = 'mo-t'; x.innerHTML = `+${d}${MON_I}`; sp.append(x); } // el aviso tapa el contador: las monedas van a él
    moVuela(Math.min(7, 2 + Math.round(d / 12)), de || {left:innerWidth / 2 - 10, top:innerHeight * .62, width:20, height:20}); const b = $('#moBtn'); if (!b || RM || !b.offsetParent) return; const e = document.createElement('span'); e.className = 'mo-mas'; e.textContent = '+' + d; b.append(e); setTimeout(() => e.remove(), 1700); }, 60);
}
/* ---- el monedero ---- */
function abreMonedas(nuevo){
  const q = ecoNoches(me)[tonightKey()] || {b:0, a:0, f:0, c:0}, im = k => `<img src="bebidas/${k}.webp" alt="">`, L = [...people].map(p => [p, saldo(p.id)]).sort((a, b) => b[1] - a[1]), top = L.slice(0, 5), mx = Math.max(1, top[0]?.[1] || 1), yo = L.findIndex(x => x[0].id === me);
  const g = [[im('cerveza'), 'Caña', 10], [im('chupito'), 'Chupito', 20], [im('copa'), 'Copa', 30], [im('agua'), 'Agua o refresco', ECO.agua], ['<img src="iconos/bar.webp" alt="">', 'Fichar', ECO.ficha], ['<img src="iconos/disco.webp" alt="">', 'Sitio nuevo', '+' + ECO.nuevo], [`<svg viewBox="0 0 24 24" fill="currentColor">${msI.casa}</svg>`, 'Llegar a casa', ECO.casa]];
  const s = sheet(`<div class="mo-sh"><div class="mo-ca">${MON_I}<b data-mo></b><span>monedas</span></div>${nuevo === true ? '<p class="mo-nu">¡Estrenamos monedas! Estas son tuyas por lo que ya llevabas.</p>' : ''}
    <div class="mo-hoy"><p><b>Hoy, bebiendo</b><span>${q.b} de ${ECO.tope}</span></p><i><u style="width:${q.b / ECO.tope * 100}%"></u></i>${q.b >= ECO.tope ? '<small>Beber ya no da más hasta mañana. El agua, sí.</small>' : ''}</div>
    <div class="mo-ga">${g.map(([i, n, v]) => `<span><i>${i}</i><b>${v}</b><small>${n}</small></span>`).join('')}</div>
    <div class="mo-ir"><button data-ir="tienda"><b>La tienda</b><small>Casas, coches, aviones</small></button><button data-ir="casino"><b>El casino</b><small>Dobla o pierde</small></button></div>
    ${ecoFia() ? `<button class="btn mo-fia">Pedir ${ECO.fia} fiadas</button>` : ''}
    <div class="mo-ri"><h3>Los más ricos</h3>${top.map(([p, n], i) => `<div class="${p.id === me ? 'mio' : ''}"><i>${av(p)}</i><span><b>${esc(p.name)}</b><u style="width:${Math.max(3, n / mx * 100)}%"></u></span><em>${n.toLocaleString('es-ES', {useGrouping:'always'})}</em></div>`).join('')}${yo > 4 ? `<p>Tú vas el ${yo + 1}.º</p>` : ''}</div></div>`, {label:'Tus monedas'});
  s.el.classList.add('mo-hoja'); ecoPinta(); s.el.querySelectorAll('[data-ir]').forEach(b => b.onclick = () => { s.close(); b.dataset.ir === 'tienda' ? abreTienda() : setView('casino', {arriba:true}); }); const f = s.el.querySelector('.mo-fia'); if (f) f.onclick = () => { ecoPide(); f.remove(); };
}
function abreTienda(k){ const va = () => { if (ciudad && ciudad.el && ciudad.el.isConnected && ciudad.lista){ ciudad.tienda(k); return true; } return false; }; if (va()) return; if (view !== 'tabernia') setView('tabernia', {arriba:true}); let n = 0; const t = setInterval(() => { if (va() || ++n > 90) clearInterval(t); }, 100); }
/* ---- apostar: el mismo selector en todas las mesas. A cero se juega como siempre, a beber ---- */
const AP = [0, 5, 10, 25, 50], apV = () => { const s = saldo(); return eco.ap <= s ? eco.ap : [...AP].reverse().find(a => a <= s) || 0; };
const apHtml = id => `<div class="ap" id="${id}"></div>`;
function apPinta(id, o = {}){
  const e = document.getElementById(id); if (!e) return; const v = apV(), s = saldo(), t = typeof o.txt === 'function' ? o.txt(v) : '';
  e.innerHTML = `<div class="ap-f" role="group" aria-label="Apuesta">${AP.map(a => `<button data-ap="${a}" aria-pressed="${a === v}" ${o.fijo || a > s ? 'disabled' : ''}>${a ? `${MON_I}${a}` : 'A beber'}</button>`).join('')}</div>${t ? `<p>${t}</p>` : ''}${ecoFia() ? `<button class="ap-fia">Estás a cero. Pedir ${ECO.fia} fiadas</button>` : ''}`;
  e.querySelectorAll('[data-ap]').forEach(b => b.onclick = () => { eco.ap = Number(b.dataset.ap); vib(6); apPinta(id, o); o.al?.(); }); const f = e.querySelector('.ap-fia'); if (f) f.onclick = () => { ecoPide(); apPinta(id, o); };
}

/* ================= GRAN CASINO RESACA ================= */
let casGame = 'ruleta', casMounted = false;
const RL_ORDER = [0,32,15,19,4,21,2,25,17,34,6,27,13,36,11,30,8,23,10,5,24,16,33,1,20,14,31,9,22,18,29,7,28,12,35,3,26];
const RL_RED = new Set([1,3,5,7,9,12,14,16,18,19,21,23,25,27,30,32,34,36]);
const rlColor = n => n === 0 ? 'verde' : RL_RED.has(n) ? 'rojo' : 'negro';
const rlHex = n => n === 0 ? '#0E7A3E' : RL_RED.has(n) ? '#B3202A' : '#15120F';
const RL_BETS = {rojo:['Rojo', n => RL_RED.has(n)], negro:['Negro', n => n !== 0 && !RL_RED.has(n)], par:['Par', n => n !== 0 && n % 2 === 0], impar:['Impar', n => n % 2 === 1],
  bajo:['1 a 18', n => n >= 1 && n <= 18], alto:['19 a 36', n => n >= 19]};
const rl = {bets:[], spinning:false, W:0, B:-Math.PI/2, r:128, result:null, hist:[], verdict:null};
const SUITS = [['♠',0],['♥',1],['♦',1],['♣',0]];
const CARD_RANKS = ['A','2','3','4','5','6','7','8','9','10','J','Q','K'];
function newDeck(){ const d = []; SUITS.forEach(([s, red]) => CARD_RANKS.forEach((r, i) => d.push({r, s, red, v:i + 1}))); for (let i = d.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); [d[i], d[j]] = [d[j], d[i]]; } return d; }
function cardHtml(c, o = {}){
  return `<div class="pc ${o.hid ? 'hid' : ''} ${o.deal ? 'deal' : ''} ${o.big ? 'big' : ''}" style="${o.delay ? `animation-delay:${o.delay}ms` : ''}" ${c ? `aria-label="${o.hid ? 'Carta tapada' : c.r + ' de ' + c.s}"` : ''}>
    <div class="pc-in"><div class="pc-f ${c && c.red ? 'red' : ''}">${c ? `<span class="c1">${c.r}<small>${c.s}</small></span><span class="mid">${c.s}</span><span class="c2">${c.r}<small>${c.s}</small></span>` : ''}</div><div class="pc-b"></div></div></div>`;
}
const DIE_FACES = {1:[5],2:[1,9],3:[1,5,9],4:[1,3,7,9],5:[1,3,5,7,9],6:[1,3,4,6,7,9]};
const faceHtml = n => `<div class="f f${n} ${n === 1 ? 'one' : ''}">${Array.from({length:9}, (_, i) => DIE_FACES[n].includes(i + 1) ? '<i></i>' : '<span></span>').join('')}</div>`;
const DIE_ROT = {1:[0,0],2:[90,0],3:[0,-90],4:[0,90],5:[-90,0],6:[0,180]};
const dc = {n:7, rolling:false, rot:[[0,0],[0,0]], vals:[null,null], verdict:null};
const bj = {deck:[], p:[], d:[], phase:'idle', verdict:null, shown:0};
const hl = {deck:[], cur:null, next:null, streak:0, best:0, phase:'idle', verdict:null};
const VERDICT = (cls, big, small) => ({cls, big, small});
function verdictHtml(v, id){ return `<div class="verdict ${v ? v.cls + ' pop' : ''}" id="${id}" role="status" aria-live="polite">${v ? `<b>${esc(v.big)}</b><span>${esc(v.small)}</span>` : '<span>&nbsp;</span>'}</div>`; }
const DIE_SVG = '<svg viewBox="0 0 48 48"><rect x="3" y="3" width="42" height="42" rx="9" fill="#FBF8F1" stroke="#CFC6B0" stroke-width="2"/><circle cx="14" cy="14" r="4.2" fill="#1A1410"/><circle cx="24" cy="24" r="4.2" fill="#C4182C"/><circle cx="34" cy="34" r="4.2" fill="#1A1410"/></svg>';
const GAMES = {
  ruleta:   {n:'Ruleta', cc:'#B3202A', ico:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3.5"/><path d="M12 3v5.5M12 15.5V21M3 12h5.5M15.5 12H21"/></svg>'},
  poker:    {n:'Póker', cc:'#0E7A3E', ico:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="10" height="14" rx="2" transform="rotate(-10 8 12)"/><rect x="11" y="5" width="10" height="14" rx="2" transform="rotate(10 16 12)"/><path d="M16 10.5c.8 1 2 1.6 2 2.6a1.2 1.2 0 0 1-2 .8l.3 1.6h-1.2l.3-1.6a1.2 1.2 0 0 1-2-.8c0-1 1.2-1.6 2-2.6z" fill="currentColor"/></svg>'},
  slots:    {n:'Tragaperras', cc:'#B07A10', ico:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="6" width="15" height="13" rx="2.5"/><path d="M7 10v5M10.5 10v5M14 10v5"/><path d="M21 7v7h-3"/><circle cx="21" cy="5.5" r="1.5" fill="currentColor"/></svg>'},
  ajedrez:  {n:'Ajedrez', cc:'#5A3A22', ico:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 20c-.4-3 .5-5 2.3-6.4-1.5.2-2.7 1-3.6.4-1-.7-1-1.9-.2-2.9l3.4-4.1c.3-1.4 1.2-2.4 2.4-2.9l.5 1.4c2.7.8 4.6 3.6 4.4 7.5-.2 2.6-1.2 4.6-1.2 7z"/><rect x="5.5" y="20" width="13" height="2.2" rx="1"/></svg>'},
  blackjack:{n:'Blackjack', cc:'#15120F', ico:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3c3 4 7 6 7 10a4 4 0 0 1-6.3 3.3L14 21h-4l1.3-4.7A4 4 0 0 1 5 13c0-4 4-6 7-10z"/></svg>'},
  hilo:     {n:'Más o menos', cc:'#1F5FA8', ico:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M7 10l5-5 5 5M7 14l5 5 5-5"/></svg>'},
  verdad:   {n:'La Verdad', cc:'#C2407F', ico:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="3" width="14" height="18" rx="2.5"/><path d="M10 9.5a2 2 0 1 1 2.8 1.8c-.5.3-.8.7-.8 1.2V13"/><circle cx="12" cy="16.5" r=".6" fill="currentColor"/></svg>'},
  dados:    {n:'Dados', cc:'#6B2E9E', ico:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="4" width="16" height="16" rx="4"/><circle cx="9" cy="9" r="1.3" fill="currentColor"/><circle cx="15" cy="15" r="1.3" fill="currentColor"/><circle cx="12" cy="12" r="1.3" fill="currentColor"/></svg>'}
};
function renderCasino(force){
  const el = $('#view');
  if (!force && casMounted && document.getElementById('casRoot')) return;
  casMounted = true;
  if (casGame === 'ruleta' && !rl.spinning && paAqui().some(x => Date.now() - x.t < 18e5)) casGame = 'paco'; // hay gente tirando: directo a su mesa
  el.innerHTML = `<div id="casRoot">
    <div class="sec" style="margin-top:8px">
      <div class="cas-hero">
        <div class="bulbs t" aria-hidden="true">${'<i></i>'.repeat(16)}</div><div class="bulbs b" aria-hidden="true">${'<i></i>'.repeat(16)}</div>
        <span class="cas-deco d1" aria-hidden="true">${DIE_SVG}</span><span class="cas-deco d2" aria-hidden="true">${DIE_SVG}</span>
        <h1 class="cas-sign" aria-label="Gran Casino Resaca"><span class="g">GRAN CASINO</span><span class="r"><span>RES</span><span class="fl">A</span><span>CA</span></span></h1>
        <div class="cas-tag">La banca siempre gana. Tú, a veces bebes.</div>
      </div>
    </div>
    <div class="sec"><button class="gchip paco-b" data-g="paco" aria-pressed="${casGame === 'paco'}">${TUCAN}<span class="paco-t"><b>El Paco</b><span class="paco-q"></span></span></button><div class="game-pick" role="group" aria-label="Elige juego">${Object.entries(GAMES).map(([k, g]) => `<button class="gchip" data-g="${k}" aria-pressed="${casGame === k}"><span class="cp" style="--cc:${g.cc}">${g.ico}</span>${g.n}</button>`).join('')}</div></div>
    <div class="sec" id="casGame"></div>
    <p class="cas-foot">Las monedas son de mentira y no se compran con dinero. Juega con cabeza.</p>
  </div>`;
  el.querySelectorAll('.gchip').forEach(b => b.onclick = () => { if (rl.spinning || dc.rolling || sl.spinning || pa.busy) return; casGame = b.dataset.g; el.querySelectorAll('.gchip').forEach(x => x.setAttribute('aria-pressed', x === b)); vib(6); mountGame(); enter($('#casGame').firstElementChild); if (casGame === 'paco') $('#paRoot').scrollIntoView({behavior:RM ? 'auto' : 'smooth', block:'start'}); });
  mountGame(); pacoCartel();
}
function mountGame(){ ({ruleta:mountRuleta, poker:mountPoker, slots:mountSlots, ajedrez:mountChess, blackjack:mountBJ, hilo:mountHL, verdad:mountVerdad, dados:mountDados, paco:mountPaco})[casGame](); }

/* ---- Ruleta ---- */
function mountRuleta(){
  const box = $('#casGame');
  const top = [], mid = [], bot = [];
  for (let c = 0; c < 12; c++){ top.push(3*c + 3); mid.push(3*c + 2); bot.push(3*c + 1); }
  const cell = n => `<button data-bet="#${n}" class="${RL_RED.has(n) ? 'rd' : 'bk'}" aria-pressed="${rl.bets.includes('#' + n)}" aria-label="Número ${n}">${n}</button>`;
  box.innerHTML = `<div class="ctable">
    <h3>Ruleta europea</h3><p class="crule">Elige dónde cae la bola. Un número paga 36 veces; lo demás, el doble. O apostad a beber.</p>
    <div class="wheel-wrap"><canvas id="rlCv" width="600" height="600" aria-label="Ruleta"></canvas><div class="wheel-res" id="rlRes"></div></div>
    ${verdictHtml(rl.verdict, 'rlV')}
    <div class="rl-board"><div class="rl-grid"><button data-bet="#0" class="z" aria-pressed="${rl.bets.includes('#0')}" aria-label="Cero">0</button>${top.map(cell).join('')}${mid.map(cell).join('')}${bot.map(cell).join('')}</div>
      <div class="rl-out">${Object.entries(RL_BETS).map(([k, [lbl]]) => `<button data-bet="${k}" class="${k === 'rojo' ? 'rd' : k === 'negro' ? 'bk' : ''}" aria-pressed="${rl.bets.includes(k)}">${lbl}</button>`).join('')}</div></div>
    <div class="rl-bet" id="rlBet"></div>${apHtml('rlAp')}
    <div class="cbtns"><button class="cbtn" id="rlSpin">¡Girar la ruleta!</button></div>
    <div><div class="hand-l" style="text-align:center;margin-bottom:6px">Últimos números</div><div class="rl-hist" id="rlHist"></div></div>
  </div>`;
  const grid = box.querySelector('.rl-grid');
  [...grid.children].slice(1).forEach((b, i) => { b.style.setProperty('--r', Math.floor(i / 12) + 1); b.style.setProperty('--c', i % 12 + 2); b.style.setProperty('--n', b.textContent); });
  const syncBets = () => { box.querySelectorAll('[data-bet]').forEach(x => x.setAttribute('aria-pressed', rl.bets.includes(x.dataset.bet))); paintBet(); rlApPinta(); };
  box.querySelectorAll('[data-bet]').forEach(b => b.onclick = () => {
    if (rl.spinning) return; const k = b.dataset.bet;
    rl.bets = rl.bets.includes(k) ? rl.bets.filter(x => x !== k) : [...rl.bets, k];
    syncBets();
  });
  box.querySelector('#rlBet').onclick = e => { if (e.target.closest('#rlClear') && !rl.spinning){ rl.bets = []; syncBets(); } };
  $('#rlSpin').onclick = spinRuleta;
  paintBet(); paintHist(); drawWheel(); rlApPinta();
  if (rl.result != null && !rl.spinning) showRes(rl.result);
}
// apuestas: '#17' es un número; 'rojo', 'negro', 'par'… son apuestas de fuera
const betLabel = b => b[0] === '#' ? 'al ' + b.slice(1) : 'a ' + RL_BETS[b][0].toLowerCase();
const betWins = (b, n) => b[0] === '#' ? Number(b.slice(1)) === n : RL_BETS[b][1](n);
const betList = bs => { const l = bs.map(betLabel); return l.length > 1 ? l.slice(0, -1).join(', ') + ' y ' + l[l.length - 1] : l[0] || ''; };
function paintBet(){ const e = $('#rlBet'); if (e) e.innerHTML = rl.bets.length ? `Apuestas <b>${esc(betList(rl.bets))}</b> <button class="rl-clear" id="rlClear">Quitar todo</button>` : 'Toca uno o varios números o casillas. Sin apuesta, gira y que decida la suerte.'; }
const rlApPinta = () => apPinta('rlAp', {fijo:rl.spinning, txt:v => v && rl.bets.length > 1 ? `${rl.bets.length} apuestas: pones ${v * rl.bets.length}${v * rl.bets.length > saldo() ? '. No te llega' : ''}` : ''});
function paintHist(){ const e = $('#rlHist'); if (e) e.innerHTML = rl.hist.length ? rl.hist.map(n => `<i style="background:${rlHex(n)}">${n}</i>`).join('') : '<span class="hint" style="color:#E3F0E7">Todavía no ha girado.</span>'; }
function showRes(n){ const e = $('#rlRes'); if (e) e.innerHTML = `<span style="background:${rlHex(n)}">${n}</span>`; }
// el aro y el plato con sus 37 números se dibujan una sola vez; al girar solo se rota la imagen
let wheelArt = null;
function wheelParts(S){
  if (wheelArt && wheelArt.S === S) return wheelArt;
  const mk = fn => { const cv = document.createElement('canvas'); cv.width = cv.height = S; const x = cv.getContext('2d'), k = S / 300; x.setTransform(k, 0, 0, k, 0, 0); fn(x); return cv; };
  const C = 150, seg = Math.PI * 2 / 37;
  const rim = mk(x => {
    let g = x.createRadialGradient(C, C, 120, C, C, 150); g.addColorStop(0, '#3A2310'); g.addColorStop(.5, '#7A4A20'); g.addColorStop(1, '#2A1708');
    x.fillStyle = g; x.beginPath(); x.arc(C, C, 149, 0, Math.PI * 2); x.fill();
    x.strokeStyle = '#E7C46A'; x.lineWidth = 2; x.beginPath(); x.arc(C, C, 147, 0, Math.PI * 2); x.stroke();
    g = x.createRadialGradient(C, C, 112, C, C, 138); g.addColorStop(0, '#1A0F06'); g.addColorStop(1, '#4A2C12');
    x.fillStyle = g; x.beginPath(); x.arc(C, C, 138, 0, Math.PI * 2); x.fill();
  });
  const disc = mk(x => { let g; x.translate(C, C);
  RL_ORDER.forEach((n, i) => {
    const a0 = i * seg - seg / 2 - Math.PI / 2, a1 = a0 + seg;
    x.fillStyle = rlHex(n); x.beginPath(); x.moveTo(0, 0); x.arc(0, 0, 116, a0, a1); x.closePath(); x.fill();
    x.strokeStyle = 'rgba(231,196,106,.7)'; x.lineWidth = 1; x.beginPath(); x.moveTo(Math.cos(a0) * 70, Math.sin(a0) * 70); x.lineTo(Math.cos(a0) * 116, Math.sin(a0) * 116); x.stroke();
    x.save(); x.rotate(i * seg); x.fillStyle = '#FFF6E0'; x.font = 'bold 11px Georgia, serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(String(n), 0, -104); x.restore();
  });
  x.strokeStyle = '#E7C46A'; x.lineWidth = 2; x.beginPath(); x.arc(0, 0, 116, 0, Math.PI * 2); x.stroke();
  x.fillStyle = '#20140A'; x.beginPath(); x.arc(0, 0, 92, 0, Math.PI * 2); x.fill();
  RL_ORDER.forEach((_, i) => { const a = i * seg - seg / 2 - Math.PI / 2; x.strokeStyle = 'rgba(231,196,106,.5)'; x.beginPath(); x.moveTo(Math.cos(a) * 72, Math.sin(a) * 72); x.lineTo(Math.cos(a) * 92, Math.sin(a) * 92); x.stroke(); });
  g = x.createRadialGradient(-12, -12, 4, 0, 0, 72); g.addColorStop(0, '#E9C27A'); g.addColorStop(.55, '#8A5A24'); g.addColorStop(1, '#3A220C');
  x.fillStyle = g; x.beginPath(); x.arc(0, 0, 72, 0, Math.PI * 2); x.fill();
  x.strokeStyle = '#F2D488'; x.lineWidth = 5; x.lineCap = 'round';
  for (let q = 0; q < 4; q++){ x.save(); x.rotate(q * Math.PI / 2); x.beginPath(); x.moveTo(0, 0); x.lineTo(0, -34); x.stroke(); x.beginPath(); x.arc(0, -36, 4, 0, Math.PI * 2); x.fillStyle = '#F2D488'; x.fill(); x.restore(); }
  x.fillStyle = '#F7E3A6'; x.beginPath(); x.arc(0, 0, 9, 0, Math.PI * 2); x.fill();
  });
  return wheelArt = {S, rim, disc};
}
function drawWheel(){
  const cv = $('#rlCv'); if (!cv) return;
  const x = cv.getContext('2d'), S = cv.width, k = S / 300, C = 150, art = wheelParts(S); let g;
  x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, S, S); x.drawImage(art.rim, 0, 0);
  x.translate(S / 2, S / 2); x.rotate(rl.W); x.drawImage(art.disc, -S / 2, -S / 2); x.setTransform(k, 0, 0, k, 0, 0);
  const bx = C + Math.cos(rl.B) * rl.r, by = C + Math.sin(rl.B) * rl.r;
  x.fillStyle = 'rgba(0,0,0,.35)'; x.beginPath(); x.arc(bx + 1.5, by + 2, 6, 0, Math.PI * 2); x.fill();
  g = x.createRadialGradient(bx - 2, by - 2, 1, bx, by, 6.5); g.addColorStop(0, '#FFFFFF'); g.addColorStop(1, '#BDB6A8');
  x.fillStyle = g; x.beginPath(); x.arc(bx, by, 6, 0, Math.PI * 2); x.fill();
}
function spinRuleta(){
  if (rl.spinning) return; const ap = rl.bets.length ? apV() : 0, coste = ap * rl.bets.length;
  if (coste){ if (!canWrite()) return; if (coste > saldo()){ toast('No te llegan las monedas para tantas apuestas.'); return; } }
  rl.spinning = true; rl.verdict = null; const v = $('#rlV'); if (v){ v.className = 'verdict'; v.innerHTML = '<span>La bola está rodando…</span>'; }
  const res = $('#rlRes'); if (res) res.innerHTML = '';
  const btn = $('#rlSpin'); if (btn) btn.disabled = true;
  const idx = Math.floor(Math.random() * 37), n = RL_ORDER[idx], seg = Math.PI * 2 / 37;
  rl.ap = ap; rl.coste = coste; rl.premio = rl.bets.filter(b => betWins(b, n)).reduce((a, b) => a + ap * (b[0] === '#' ? 36 : 2), 0); if (coste) ecoTapa(coste, rl.premio); rlApPinta();
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const dur = reduce ? 1200 : 7000;
  const W0 = rl.W % (Math.PI * 2), Wt = Math.PI * 2 * (3 + Math.random()), Wend = W0 + Wt;
  const Bend = Wend + idx * seg - Math.PI / 2 + (Math.random() - .5) * seg * .4, K = Math.PI * 2 * 5;
  const easeW = t => 1 - Math.pow(1 - t, 3), easeB = t => 1 - Math.pow(1 - t, 4);
  const t0 = performance.now();
  try { navigator.vibrate && navigator.vibrate(15); } catch(e){}
  const step = now => {
    const t = Math.min(1, (now - t0) / dur);
    rl.W = W0 + Wt * easeW(t); rl.B = Bend + K * (1 - easeB(t));
    if (t < .55) rl.r = 128 + Math.sin(t * 60) * .6;
    else if (t < .8) { const u = (t - .55) / .25; rl.r = 128 - (128 - 92) * (u * u); }
    else { const u = (t - .8) / .2; rl.r = 80 + 12 * Math.abs(Math.sin(u * Math.PI * 3)) * (1 - u); }
    drawWheel();
    if (t < 1 && document.getElementById('rlCv')) requestAnimationFrame(step);
    else finishRuleta(n);
  };
  requestAnimationFrame(step);
}
function finishRuleta(n){
  rl.spinning = false; rl.result = n; rl.hist = [n, ...rl.hist].slice(0, 12);
  const col = rlColor(n);
  if (rl.bets.length){
    const hits = rl.bets.filter(b => betWins(b, n));
    const c = rl.coste, pr = rl.premio; rl.verdict = c ? VERDICT(pr > c ? 'win' : pr ? '' : 'lose', pr > c ? `+${pr - c}` : pr === c ? 'Ni ganas ni pierdes' : `${pr - c}`, `Ha caído el ${n} ${col}. ${pr ? `La banca te paga ${pr}.` : 'La casa se lo queda.'}`) : hits.length ? VERDICT('win', '¡Acertaste!', `Ha caído el ${n} ${col}. Aciertas ${betList(hits)}: te libras, reparte tú.`)
      : VERDICT('lose', 'La casa gana', `Ha caído el ${n} ${col}. Apostaste ${betList(rl.bets)}: bebes.`);
  }
  else rl.verdict = VERDICT('', `${n} ${col}`, n === 0 ? 'El cero. Chupito para todos.' : 'Que la suerte decida quién bebe.');
  try { navigator.vibrate && navigator.vibrate([30, 40, 30]); } catch(e){}
  if (rl.premio) ecoDestapa(rl.premio, document.getElementById('rlRes')); rl.premio = 0; rlApPinta();
  if (!document.getElementById('rlCv')) return;
  showRes(n); paintHist();
  const v = $('#rlV'); if (v) v.outerHTML = verdictHtml(rl.verdict, 'rlV');
  const btn = $('#rlSpin'); if (btn){ btn.disabled = false; btn.textContent = 'Otra vez'; }
}

/* ---- Blackjack ---- */
function bjVal(cards){ let t = 0, aces = 0; cards.forEach(c => { const v = c.v === 1 ? 11 : Math.min(10, c.v); t += v; if (c.v === 1) aces++; }); while (t > 21 && aces){ t -= 10; aces--; } return {t, soft:aces > 0}; }
function mountBJ(){
  const box = $('#casGame');
  box.innerHTML = `<div class="ctable">
    <h3>Blackjack</h3><p class="crule">Una mano contra la banca. Acércate a 21 sin pasarte. La banca se planta en 17 y el blackjack paga más.</p>
    <div class="hand"><span class="hand-l" id="bjDL">Banca</span><div class="cards" id="bjD"></div></div>
    ${verdictHtml(bj.verdict, 'bjV')}
    <div class="hand"><div class="cards" id="bjP"></div><span class="hand-l" id="bjPL">Tú</span></div>
    ${apHtml('bjAp')}<div class="cbtns" id="bjBtns"></div>
  </div>`;
  bj.shownP = 0; bj.shownD = 0; paintBJ(true);
}
function paintBJ(all){
  const P = $('#bjP'), D = $('#bjD'); if (!P) return;
  const hideHole = bj.phase === 'player';
  P.innerHTML = bj.p.map((c, i) => cardHtml(c, {deal: all || i >= bj.shownP, delay: all ? i * 120 : 0})).join('');
  D.innerHTML = bj.d.map((c, i) => cardHtml(c, {hid: i === 1 && hideHole, deal: all || i >= bj.shownD, delay: all ? i * 120 + 60 : 0})).join('');
  bj.shownP = bj.p.length; bj.shownD = bj.d.length;
  const pv = bjVal(bj.p), dv = hideHole ? bjVal(bj.d.slice(0, 1)) : bjVal(bj.d);
  $('#bjPL').innerHTML = `Tú${bj.p.length ? `<b>${pv.t}${pv.soft && pv.t < 21 ? ' (blanda)' : ''}</b>` : ''}`;
  $('#bjDL').innerHTML = `Banca${bj.d.length ? `<b>${dv.t}${hideHole ? ' + ?' : ''}</b>` : ''}`;
  const btns = $('#bjBtns'); apPinta('bjAp', {fijo:bj.phase === 'player' || bj.phase === 'dealer'});
  btns.innerHTML = bj.phase === 'player' ? `<button class="cbtn" id="bjHit">Pedir carta</button><button class="cbtn alt" id="bjStand">Plantarse</button>`
    : bj.phase === 'dealer' ? `<span class="hint" style="color:#E3F0E7">La banca juega…</span>` : `<button class="cbtn" id="bjDeal">${bj.phase === 'idle' ? 'Repartir' : 'Otra mano'}</button>`;
  const h = $('#bjHit'), s = $('#bjStand'), d = $('#bjDeal');
  if (h) h.onclick = bjHit; if (s) s.onclick = bjStand; if (d) d.onclick = bjDeal;
}
function bjVerdict(v){ bj.verdict = v; const e = $('#bjV'); if (e) e.outerHTML = verdictHtml(v, 'bjV'); }
function bjDeal(){
  bj.ap = apV(); if (bj.ap){ if (!canWrite()) return; ecoMueve(-bj.ap); }
  bj.deck = newDeck(); bj.p = [bj.deck.pop(), bj.deck.pop()]; bj.d = [bj.deck.pop(), bj.deck.pop()]; bj.phase = 'player';
  bj.shownP = 0; bj.shownD = 0; bjVerdict(null); paintBJ(true);
  const pv = bjVal(bj.p).t, dv = bjVal(bj.d).t;
  if (pv === 21 || dv === 21) setTimeout(() => { bj.phase = 'done'; paintBJ(false); bjResolve(); }, 900);
}
function bjHit(){
  if (bj.phase !== 'player') return;
  bj.p.push(bj.deck.pop()); paintBJ(false);
  const v = bjVal(bj.p).t;
  if (v > 21){ bj.phase = 'done'; setTimeout(() => { paintBJ(false); bjResolve(); }, 450); }
  else if (v === 21) setTimeout(bjStand, 500);
}
function bjStand(){
  if (bj.phase !== 'player') return;
  bj.phase = 'dealer'; paintBJ(false);
  const loop = () => {
    if (!document.getElementById('bjD')){ while (bjVal(bj.d).t < 17) bj.d.push(bj.deck.pop()); bj.phase = 'done'; bjResolve(); return; } // te has ido a otra pantalla: se acaba igual
    if (bjVal(bj.d).t < 17){ bj.d.push(bj.deck.pop()); paintBJ(false); setTimeout(loop, 700); }
    else { bj.phase = 'done'; paintBJ(false); bjResolve(); }
  };
  setTimeout(loop, 650);
}
function bjResolve(){
  const p = bjVal(bj.p).t, d = bjVal(bj.d).t, pBJ = p === 21 && bj.p.length === 2, dBJ = d === 21 && bj.d.length === 2;
  let v;
  if (pBJ && dBJ) v = VERDICT('', 'Doble blackjack', 'Empate de leyenda: brindis para los dos.');
  else if (pBJ) v = VERDICT('win', '¡Blackjack!', 'Te libras y repartes dos tragos.');
  else if (dBJ) v = VERDICT('lose', 'Blackjack de la banca', 'Mala suerte: bebes.');
  else if (p > 21) v = VERDICT('lose', `Te pasas (${p})`, 'La avaricia rompe el saco: bebes.');
  else if (d > 21) v = VERDICT('win', `La banca se pasa (${d})`, 'Te libras: reparte tú.');
  else if (p > d) v = VERDICT('win', `Ganas ${p} a ${d}`, 'Te libras: reparte tú.');
  else if (p < d) v = VERDICT('lose', `Pierdes ${p} a ${d}`, 'La casa gana: bebes.');
  else v = VERDICT('', `Empate a ${p}`, 'Brindis para los dos.');
  if (bj.ap){ const a = bj.ap, pr = pBJ && !dBJ ? a + Math.floor(a * 1.5) : v.cls === 'win' ? a * 2 : v.cls === 'lose' ? 0 : a; bj.ap = 0; if (pr) ecoMueve(pr); v.small = pr > a ? `Te llevas ${pr - a}.` : pr ? 'Recuperas lo tuyo.' : `La casa se queda tus ${a}.`; if (pr > a) moVuela(6, $('#bjV')); apPinta('bjAp'); }
  bjVerdict(v);
  try { navigator.vibrate && navigator.vibrate(v.cls === 'win' ? [20, 40, 20] : 60); } catch(e){}
}

/* ---- Más alta o más baja ---- */
const hlVal = c => c.v === 1 ? 14 : c.v;
function mountHL(){
  const box = $('#casGame');
  box.innerHTML = `<div class="ctable">
    <h3>¿Más alta o más baja?</h3><p class="crule">¿La siguiente carta es más alta o más baja? El As es la más alta y el empate es de la casa. Plántate cuando quieras.</p>
    <div class="streak"><span>Racha<b id="hlS">${hl.streak}</b></span><span>Récord<b id="hlB">${hl.best}</b></span></div>
    <div class="hl-row" id="hlRow"></div>
    ${verdictHtml(hl.verdict, 'hlV')}
    ${apHtml('hlAp')}<div class="cbtns" id="hlBtns"></div>
  </div>`;
  paintHL(true);
}
// lo que paga cada lado sale de las cartas que quedan en el mazo: contar cartas no sirve de nada
const HL_MAX = 2000, hlPaga = d => { const a = hlVal(hl.cur), n = hl.deck.filter(c => d === 'up' ? hlVal(c) > a : hlVal(c) < a).length; return n ? Math.min(HL_MAX, Math.max(hl.bote, Math.floor(hl.bote * .95 * hl.deck.length / n))) : 0; };
function paintHL(first){
  const row = $('#hlRow'); if (!row) return;
  row.innerHTML = hl.cur ? cardHtml(hl.cur, {big:true, deal:first}) + (hl.next ? cardHtml(hl.next, {big:true, deal:true}) : '<span class="hl-q" aria-hidden="true">?</span>') : cardHtml(null, {big:true, hid:true});
  $('#hlS').textContent = hl.streak; $('#hlB').textContent = hl.best;
  const b = $('#hlBtns'), en = hl.phase === 'guess' || hl.phase === 'reveal', bo = hl.bote; apPinta('hlAp', {fijo:en, txt:() => en && bo ? `En juego: <b>${bo}</b>` : ''});
  b.innerHTML = hl.phase === 'guess' ? `<button class="cbtn" data-hl="up">▲ Más alta${bo && hlPaga('up') ? `<small>→ ${hlPaga('up')}</small>` : ''}</button><button class="cbtn alt" data-hl="down">▼ Más baja${bo && hlPaga('down') ? `<small>→ ${hlPaga('down')}</small>` : ''}</button>${bo && hl.streak ? `<button class="cbtn hl-co" id="hlCobra">Me planto con ${bo}</button>` : ''}`
    : hl.phase === 'reveal' ? '' : `<button class="cbtn" id="hlStart">${hl.phase === 'idle' ? 'Sacar carta' : 'Empezar otra vez'}</button>`;
  b.querySelectorAll('[data-hl]').forEach(x => x.onclick = () => hlGuess(x.dataset.hl));
  const st = $('#hlStart'); if (st) st.onclick = hlStart; const co = $('#hlCobra'); if (co) co.onclick = hlCobra;
}
function hlSetV(v){ hl.verdict = v; const e = $('#hlV'); if (e) e.outerHTML = verdictHtml(v, 'hlV'); }
function hlCobra(){ if (hl.phase !== 'guess' || !hl.bote) return; const n = hl.bote; hl.bote = 0; hl.phase = 'lost'; ecoMueve(n); moVuela(7, $('#hlRow')); hlSetV(VERDICT('win', `Cobras ${n}`, `Racha de ${hl.streak}. A tiempo.`)); paintHL(false); }
function hlStart(){ const ap = apV(); if (ap){ if (!canWrite()) return; ecoMueve(-ap); } hl.bote = ap; hl.deck = newDeck(); hl.cur = hl.deck.pop(); hl.next = null; hl.streak = 0; hl.phase = 'guess'; hlSetV(null); paintHL(true); }
function hlGuess(dir){
  if (hl.phase !== 'guess') return;
  const paga = hl.bote ? hlPaga(dir) : 0; hl.next = hl.deck.pop(); hl.phase = 'reveal'; paintHL(false);
  const a = hlVal(hl.cur), b = hlVal(hl.next);
  const ok = dir === 'up' ? b > a : b < a;
  setTimeout(() => {
    if (ok){
      if (paga) hl.bote = paga; if (hl.deck.length < 8) hl.deck = newDeck();
      hl.streak++; hl.best = Math.max(hl.best, hl.streak);
      hlSetV(VERDICT('win', `¡Bien! Racha de ${hl.streak}`, hl.streak >= 5 ? 'Estás on fire. ¿Te atreves con otra?' : 'Sigue, a ver hasta dónde llegas.'));
      try { navigator.vibrate && navigator.vibrate(20); } catch(e){}
      setTimeout(() => { hl.cur = hl.next; hl.next = null; hl.phase = 'guess'; paintHL(true); }, 1000);
    } else {
      hl.phase = 'lost';
      hlSetV(VERDICT('lose', b === a ? 'Iguales: gana la casa' : 'Has fallado', hl.bote ? `La casa se queda ${hl.bote}.` : `Racha final: ${hl.streak}. Bebes.`)); hl.bote = 0;
      try { navigator.vibrate && navigator.vibrate(80); } catch(e){}
      paintHL(false);
    }
  }, 650);
}

const VERDAD = {"s": ["¿Cuál es la excusa más cutre que has puesto para no quedar con alguien?", "¿Qué es lo más vergonzoso que has hecho delante de alguien que te gustaba?", "¿Quién del grupo crees que miente mejor?", "¿Cuál ha sido tu peor cita?", "¿Qué canción te sabes entera y te da vergüenza admitirlo?", "¿Cuál es la mentira más gorda que has contado a tus padres?", "¿Qué es lo primero que te fijas en una persona?", "¿Has fingido alguna vez estar enfermo para no ir a trabajar o a clase?", "¿Qué es lo más raro que has buscado en internet?", "¿A quién del grupo llamarías si tuvieras que esconder un cadáver?", "¿Cuál es tu placer culpable más vergonzoso?", "¿Has stalkeado a un ex en redes en el último mes?", "¿Qué mote te pusieron de pequeño que odiabas?", "¿Cuál es la peor resaca que has tenido?", "¿Qué es lo más tonto por lo que has llorado?", "¿Alguna vez has roto algo en casa ajena y no lo has dicho?", "¿Quién del grupo tiene peor gusto para la ropa?", "¿Cuál es la última vez que mentiste en este grupo?", "¿Has leído alguna vez los mensajes del móvil de otra persona?", "¿Qué es lo más caro que has comprado y no has usado nunca?", "¿Cuál es tu mayor manía?", "¿Qué harías si fueras invisible un día entero?", "¿Has hecho ghosting a alguien? ¿A quién?", "¿Te han hecho ghosting? ¿Cómo lo llevaste?", "¿Quién del grupo crees que acabará casándose primero?", "¿Cuál es la cosa más infantil que sigues haciendo?", "¿Qué es lo que más te molesta de la persona de tu derecha?", "¿Cuál es el peor regalo que te han hecho?", "¿Has regalado algo que te habían regalado a ti?", "¿Cuál es tu red social más vergonzosa y por qué?", "¿Qué foto antigua tuya no querrías que viera nadie?", "¿Cuál es el peor corte de pelo que has llevado?", "¿Has cantado en la ducha creyendo que eras una estrella?", "¿Qué personaje famoso te pone nervioso solo de verlo?", "¿Cuál es la peor comida que has fingido que te gustaba?", "¿Quién del grupo es el más pesado cuando va borracho?", "¿Has llorado viendo una película de dibujos?", "¿Cuál es el mensaje más vergonzoso que has enviado por error?", "¿Has enviado un audio a la persona equivocada?", "¿Qué opinas de verdad del último ligue de alguien de este grupo?", "¿Cuál es tu mayor miedo absurdo?", "¿Has fingido saber de un tema para quedar bien?", "¿Qué serie has dicho que has visto sin haberla visto?", "¿Quién del grupo crees que tiene más secretos?", "¿Cuál es la cosa más rara que has comido?", "¿Te has quedado dormido en un sitio muy inapropiado?", "¿Has hecho una compra online borracho? ¿Qué compraste?", "¿Cuál es el peor trabajo que has tenido?", "¿Qué harías con un millón de euros mañana mismo?", "¿A quién del grupo le darías tu PIN del móvil?", "¿Has hablado mal de alguien de este grupo a sus espaldas?", "¿Qué es lo que nunca le contarías a tu madre?", "¿Cuál es el rumor más loco que has oído sobre ti?", "¿Has inventado un rumor alguna vez?", "¿Qué tres cosas te llevarías a una isla desierta?", "¿Quién del grupo sobreviviría menos en una isla desierta?", "¿Cuál es la frase que más repites?", "¿Qué es lo más ridículo que has hecho por una apuesta?", "¿Has perdido alguna vez algo muy importante de fiesta?", "¿Cuál ha sido el viaje más desastroso de tu vida?", "¿Has vomitado en un sitio que no debías?", "¿Has llegado a casa sin saber cómo?", "¿Cuál es el baile que te sale cuando vas pedo?", "¿Quién del grupo baila peor?", "¿Qué es lo más raro que llevas en el bolsillo o en el bolso ahora mismo?", "¿Has dejado a alguien en visto adrede esta semana?", "¿Cuál es tu emoji más usado y qué dice de ti?", "¿Cuál es el último vídeo que viste antes de venir?", "¿Tienes alguna app de citas instalada ahora mismo?", "¿Qué te enfada más de que te hagan en una fiesta?", "¿Has fingido no ver a alguien por la calle para no saludar?", "¿Cuál es el insulto más original que te han dicho?", "¿Qué personaje de ficción serías y por qué?", "¿Cuál es la peor mentira que has dicho en una entrevista de trabajo?", "¿Has robado algo alguna vez, aunque sea un boli?", "¿Qué es lo que más te gusta de ti y no te atreves a decir?", "¿Quién del grupo te cae mejor cuando va borracho?", "¿Qué opinas de verdad de tu jefe o profe?", "¿Has tenido un amigo imaginario?", "¿Cuál es el peor chiste que te sabes? Cuéntalo.", "¿Has llorado por un examen?", "¿Quién del grupo crees que se hará rico?", "¿Cuál es tu mayor inseguridad?", "¿Qué cambiarías de tu físico si pudieras?", "¿Has mentido sobre tu edad alguna vez?", "¿Cuál es tu película favorita que todo el mundo odia?", "¿Qué es lo más vergonzoso de tu historial de música?", "¿Has hablado solo en voz alta por la calle?", "¿Te han pillado haciendo algo que no debías?", "¿Has fingido una llamada para escapar de una conversación?", "¿Cuál es el sitio más raro donde te has quedado dormido de fiesta?", "¿Quién del grupo es el más dramático?", "¿Qué es lo que más echas de menos de tu infancia?", "¿Cuál es el secreto que más te ha costado guardar?", "¿Has contado un secreto que te pidieron que guardaras?", "¿Qué opinas del corte de pelo de la persona de tu izquierda?", "¿Cuál es el peor mensaje de buenos días que has enviado?", "¿Has puesto alguna vez una alarma y la has apagado diez veces?", "¿Qué superpoder elegirías para ligar más?", "¿Has besado a alguien y te has arrepentido al segundo?", "¿Cuál ha sido tu primera impresión de cada uno de este grupo?", "¿Quién del grupo te pareció un borde la primera vez?", "¿Qué es lo más raro que te ha pasado en un taxi?", "¿Has bailado encima de una mesa?", "¿Te has colado en un sitio sin pagar?", "¿Cuál es tu bebida de la vergüenza?", "¿Has pedido algo en un bar solo porque sonaba elegante?", "¿Has llamado a alguien borracho a las tantas?", "¿Qué mensaje borraste antes de mandarlo esta semana?", "¿Quién del grupo tiene la risa más rara?", "¿Qué tres palabras te definen según tu ex?", "¿Cuál es la mentira que más dices en el día a día?", "¿Has fingido que te gustaba un regalo de tu pareja?", "¿Qué te da más vergüenza ajena?", "¿Cuál es tu mayor red flag?", "¿Cuál es tu green flag favorita en otra persona?", "¿Qué red flag ignoras siempre?", "¿Has tenido un crush con un profesor?", "¿Has tenido un crush con un compañero de trabajo?", "¿Quién fue tu primer amor platónico famoso?", "¿Has escrito un poema o una carta de amor? ¿Qué decía?", "¿Qué es lo más cursi que has hecho por amor?", "¿Cuál ha sido la declaración de amor más torpe que has hecho?", "¿Te han rechazado de forma épica? Cuéntalo.", "¿Has rechazado a alguien de forma épica?", "¿Cuál es tu frase para ligar que nunca funciona?", "¿Qué te hace perder el interés en alguien al instante?", "¿Has quedado con alguien que conociste por internet y no se parecía en nada?", "¿Qué harías si tu ex apareciera ahora mismo por la puerta?", "¿Has vuelto con un ex? ¿Fue buena idea?", "¿Quién del grupo crees que tiene más ex?", "¿Qué opinas de la pareja de alguien de este grupo, con sinceridad?", "¿Has sentido celos de alguien de este grupo?", "¿Qué es lo más bonito que te han dicho nunca?", "¿Cuál es la persona más famosa que has conocido?", "¿Has hecho algo ilegal en una fiesta?", "¿Has dormido en un banco o en la calle alguna vez?", "¿Cuál es el plan más tonto que ha acabado siendo la mejor noche?", "¿Qué noche te gustaría repetir?", "¿Qué noche te gustaría borrar de tu memoria?", "¿Quién del grupo es el mejor compañero de fiesta?", "¿Quién del grupo te ha dejado tirado de fiesta alguna vez?", "¿Qué harías si fueras del sexo opuesto un día?", "¿Cuál es el sitio más raro donde has ido al baño de fiesta?", "¿Has perdido el móvil de fiesta? ¿Cuántas veces?", "¿Has hablado con alguien toda la noche y no recuerdas su nombre?", "¿Has dado un número de teléfono falso?", "¿Te han dado un número falso a ti?", "¿Cuál es el piropo más cutre que te han echado?", "¿Qué opinas de verdad de las fotos de perfil de los demás?", "¿Has usado una foto muy retocada en una app de citas?", "¿Quién del grupo tiene más pinta de tener Tinder?", "¿Qué te pondrías en la bio de una app de citas siendo sincero?", "¿Has hecho match con alguien conocido?", "¿Has hecho match con el ex de un amigo?", "¿Cuál es la cita más rara que has tenido?", "¿Has salido corriendo de una cita?", "¿Qué es lo más raro que te han propuesto en una cita?", "¿Te has enamorado de alguien en una sola noche?", "¿Has fingido estar ocupado para hacerte el interesante?", "¿Cuánto tardas en contestar para no parecer desesperado?", "¿Has escrito un mensaje y has esperado a que te leyeran mirando el móvil?", "¿Has mirado si alguien estaba en línea a las tantas?", "¿Qué canción te recuerda a un ex?", "¿Qué olor te recuerda a alguien?", "¿Cuál es el mensaje que más veces has releído?", "¿Quién del grupo sería el peor compañero de piso?", "¿Qué es lo más raro que has hecho estando aburrido en casa?", "¿Has fingido reírte de un chiste de alguien que te gustaba?", "¿Qué secreto de este grupo crees que nadie sabe salvo tú?"], "p": ["¿Con quién de este grupo te irías a una isla desierta y por qué?", "¿Quién de este grupo crees que besa mejor?", "¿Has tenido un sueño subido de tono con alguien de este grupo?", "¿Cuál es la parte del cuerpo que más te gusta de otra persona?", "¿Qué es lo más atrevido que has hecho en una primera cita?", "¿Has besado a alguien de este grupo?", "¿Cuál es tu tipo ideal en tres palabras?", "¿A quién de los presentes besarías si no hubiera consecuencias?", "¿Has tenido un rollo con alguien del trabajo?", "¿Cuál es el sitio más raro donde te has liado con alguien?", "¿Qué es lo que más te pone de una persona?", "¿Has mandado alguna vez un mensaje subido de tono a quien no era?", "¿Qué prenda crees que te queda más sexy?", "¿Cuál es tu fantasía más inconfesable que sí puedas confesar aquí?", "¿Has ligado con alguien solo para dar celos a otra persona?", "¿Con cuántas personas te has liado en una misma noche?", "¿Has besado a dos personas en la misma noche?", "¿Has besado a alguien sin saber su nombre?", "¿Cuál fue el beso más raro que has dado?", "¿Quién de este grupo crees que es más fogoso?", "¿Quién de este grupo crees que es más tímido en la intimidad?", "¿Te has liado con el ex de un amigo?", "¿Te has liado con alguien que tenía pareja?", "¿Has sido la otra persona en una relación?", "¿Has ligado con alguien en un sitio muy inapropiado?", "¿Cuál es el piropo más subido de tono que te han dicho?", "¿Has hecho un striptease alguna vez, aunque sea de broma?", "¿Qué canción pondrías para un momento romántico?", "¿Has dormido con alguien en la primera cita?", "¿Qué es lo más romántico y lo más guarro que te han dicho a la vez?", "¿Te gustan más los besos lentos o con prisa?", "¿Prefieres que te seduzcan o seducir?", "¿Cuál es tu punto débil para ligar contigo?", "¿Qué harías si alguien de este grupo se te declarase ahora?", "¿Quién de este grupo crees que tiene más ligues en secreto?", "¿Has tenido un rollo de una noche del que te arrepientes?", "¿Has tenido un rollo de una noche que repetirías?", "¿Te has liado con alguien en un baño de discoteca?", "¿Te has liado con alguien en un coche?", "¿Te has liado con alguien en la playa?", "¿Has tenido una relación a distancia? ¿Cómo la llevabais?", "¿Has mandado alguna foto atrevida? ¿Te arrepientes?", "¿Has recibido una foto atrevida que no esperabas?", "¿Qué es lo primero que harías si te quedaras a solas con tu crush?", "¿Cuál es el lugar con el que fantaseas para una noche loca?", "¿Has hecho algo atrevido en público?", "¿Qué opinas de los besos en la primera cita?", "¿Cuál es el gesto que te derrite?", "¿Qué te parece más sexy: inteligencia o físico?", "¿Quién de este grupo tendría más éxito en una app de citas?", "¿Con quién de los presentes tendrías una cita a ciegas?", "¿Has ligado con alguien mucho mayor que tú?", "¿Has ligado con alguien mucho más joven que tú, siendo ambos adultos?", "¿Qué te pone más nervioso cuando alguien te gusta?", "¿Cuál es la cosa más loca que has hecho por un ligue?", "¿Has hecho un viaje solo por ver a un ligue?", "¿Has dejado a alguien por mensaje?", "¿Te han dejado por mensaje?", "¿Cuál ha sido tu ruptura más dramática?", "¿Has llorado en una discoteca por amor?", "¿Has escrito a un ex borracho?", "¿Te ha escrito un ex borracho? ¿Qué te dijo?", "¿Has vuelto a liarte con un ex después de dejarlo?", "¿Cuál es el ex del que todavía te acuerdas?", "¿Qué ex de los demás te parece que estaba mejor?", "¿Has fingido que te gustaba alguien para no quedar mal?", "¿Cuál es la cosa más rara que te han pedido en la intimidad que puedas contar?", "¿Te gusta más dar o recibir masajes?", "¿Qué tipo de besos prefieres: tiernos o apasionados?", "¿Has estado enamorado de dos personas a la vez?", "¿Te has enamorado de un amigo o una amiga?", "¿Has tenido un amigo con derecho a roce?", "¿Funcionó lo de los amigos con derecho a roce?", "¿Quién de este grupo crees que ha tenido un amigo con derecho a roce?", "¿Has tenido un crush con la pareja de un amigo?", "¿Qué famoso te haría olvidar a tu pareja por una noche?", "¿Qué famoso es tu pase libre?", "¿Cuál es tu pase libre de este grupo, si tuvieras que elegir uno?", "¿Has coqueteado con un camarero para que te invitara?", "¿Has ligado con un portero para entrar en una discoteca?", "¿Has usado tus encantos para librarte de una multa?", "¿Qué es lo más sexy que puede hacer alguien en una pista de baile?", "¿Bailas pegado o separado cuando alguien te gusta?", "¿Quién de este grupo baila más sensual?", "¿Quién de este grupo crees que liga más esta noche?", "¿Con quién de este grupo no te liarías ni loco?", "¿Qué harías si te tocara pasar siete minutos en un armario con la persona de tu izquierda?", "¿Qué piensas de la persona de tu derecha a nivel físico, sinceramente?", "¿Has tenido celos de un ligue de un amigo?", "¿Has robado un ligue a un amigo?", "¿Te han robado un ligue?", "¿Has ligado con alguien solo por su coche, su casa o su dinero?", "¿Te has liado con alguien solo porque estaba muy bueno?", "¿Prefieres a alguien gracioso o a alguien guapo?", "¿Te has liado con alguien feo y lo has negado?", "¿Has negado haberte liado con alguien?", "¿Quién de este grupo crees que tiene el ligue más inesperado?", "¿Qué es lo más vergonzoso que te ha pasado en un momento íntimo?", "¿Te han pillado tus padres en un momento comprometido?", "¿Has pillado a alguien en un momento comprometido?", "¿Cuál es tu prenda de ropa interior favorita?", "¿Qué prefieres para dormir: pijama o nada?", "¿Duermes con calcetines?", "¿Cuál es tu perfume para ligar?", "¿Te has puesto ropa de otra persona después de dormir en su casa?", "¿Has salido de casa de alguien a escondidas por la mañana?", "¿Te has hecho el dormido para no hablar después de liarte con alguien?", "¿Has tenido un ligue de vacaciones?", "¿Qué pasó con tu ligue de vacaciones?", "¿Has tenido un ligue en un festival?", "¿Te has liado con alguien en un concierto?", "¿Te has liado con alguien en una boda?", "¿Te has liado con alguien en un funeral o un sitio igual de raro?", "¿Has tenido una cita doble que acabó mal?", "¿Has intercambiado pareja de baile para ligar?", "¿Quién de este grupo sería mejor celestino?", "¿Quién de este grupo sería peor celestino?", "¿Has hecho de celestino y salió fatal?", "¿Has hecho de celestino y acabaste tú con esa persona?", "¿Cuál es la mejor técnica de ligoteo que conoces?", "¿Has usado una frase de película para ligar?", "¿Qué te dirías a ti mismo para ligar contigo?", "¿Qué es lo que nunca harías en una primera cita?", "¿Cuál es el sitio más romántico donde has besado a alguien?", "¿Cuál ha sido tu mejor beso?", "¿Y el peor beso de tu vida?", "¿Quién de este grupo crees que besa peor?", "¿Te gusta que te muerdan el cuello?", "¿Qué zona de tu cuerpo te gusta que te besen?", "¿Cuál es tu postura favorita para dormir abrazado?", "¿Prefieres hacer la cucharita o que te la hagan?", "¿Has dormido con un ligue y solo habéis dormido?", "¿Te gusta que te escriban guarradas o mensajes bonitos?", "¿Qué emoji usas para ligar?", "¿Cuál es el mensaje más atrevido que has mandado?", "¿Has hecho una videollamada atrevida?", "¿Has borrado conversaciones para que no las vea tu pareja?", "¿Tienes alguna conversación que no querrías que nadie leyera?", "¿Has mirado el móvil de tu pareja a escondidas?", "¿Te han mirado el móvil a escondidas?", "¿Qué harías si descubrieras que tu pareja te ha puesto los cuernos?", "¿Has puesto los cuernos alguna vez?", "¿Te los han puesto a ti? ¿Cómo te enteraste?", "¿Perdonarías una infidelidad?", "¿Es infidelidad un beso borracho?", "¿Es infidelidad tener Tinder sin usarlo teniendo pareja?", "¿Qué cuenta como cuernos para ti?", "¿Has tenido una relación abierta o te lo plantearías?", "¿Cuál es tu mayor fantasía romántica?", "¿Qué disfraz te parece más sexy?", "¿Te disfrazarías de algo atrevido en carnaval?", "¿Te has quitado la camiseta en una discoteca?", "¿Has hecho un baile sexy a alguien?", "¿Te han hecho un baile sexy?", "¿Has ido a un club de striptease o te gustaría ir?", "¿Has ido a una despedida de soltero o soltera que se descontroló?", "¿Qué pasó en la despedida más loca en la que has estado?", "¿Has tenido un ligue con alguien famoso o casi famoso?", "¿Has ligado con alguien por Instagram?", "¿Has dado like a una foto antigua de alguien por accidente stalkeando?", "¿A quién stalkeas más en redes?", "¿A quién de este grupo has stalkeado alguna vez?", "¿Has guardado fotos de alguien que te gustaba?", "¿Qué foto tuya usarías para ligar?", "¿Cuál es tu mejor ángulo?", "¿Qué parte de tu cuerpo te gusta más?", "¿Qué es lo que te da más vergüenza en la intimidad?", "¿Prefieres luz encendida o apagada?", "¿Mañanero o nocturno?", "¿Has llegado tarde a algún sitio por estar con alguien?", "¿Has faltado al trabajo por quedarte con un ligue?", "¿Cuál es el ligue que más te ha durado en secreto?", "¿Has tenido una relación que nadie conocía?", "¿Alguien de este grupo sabe algo de ti que el resto no?", "¿Qué ligue tuyo nunca le presentarías a este grupo?", "¿Qué ligue de alguien de este grupo te pareció un error?", "¿Te gustaría que alguien de aquí te presentara a alguien?", "¿Con quién de este grupo harías una escapada romántica falsa para dar celos?", "¿Quién de este grupo crees que tiene el mejor cuerpo?", "¿Quién de este grupo tiene la sonrisa más bonita?", "¿Quién de este grupo tiene la mirada más peligrosa?", "¿Quién de aquí te parece más misterioso?", "¿Te has fijado alguna vez en el ex de alguien de aquí?", "¿Has soñado que te casabas con alguien de este grupo?", "¿Has fantaseado con alguien que no deberías?", "¿Te has puesto celoso de un desconocido que ligaba con tu pareja o tu crush?", "¿Qué es lo más celoso que has hecho?", "¿Has mandado un mensaje para saber dónde estaba tu crush?", "¿Has aparecido en un sitio porque sabías que estaría tu crush?", "¿Has cambiado de plan por un ligue?", "¿Has dejado tirados a tus amigos por un ligue?", "¿Quién de este grupo deja más tirado a los demás por ligar?", "¿Has fingido estar soltero teniendo pareja?", "¿Has fingido tener pareja para quitarte a alguien de encima?", "¿Cuál es tu táctica para quitarte a un pesado de encima?", "¿Cuál ha sido el ligue más pesado que has tenido?", "¿Qué es lo que más te gusta que te susurren al oído?", "¿Has ligado con alguien en una cola, un súper o un sitio nada romántico?", "¿Quién de este grupo crees que tiene el historial más movido?", "¿Qué es lo más atrevido que harías esta noche si te lo pidiera tu crush?"], "m": ["¿Cuál es el sitio más arriesgado donde lo has hecho?", "¿Cuál es tu fantasía más loca?", "¿Has hecho un trío o te lo plantearías?", "¿Con quién de este grupo harías un trío si fuera obligatorio?", "¿Cuántas personas han pasado por tu cama?", "¿Cuál ha sido tu mejor noche de pasión, sin dar nombres?", "¿Y la peor noche de pasión?", "¿Has usado juguetes con tu pareja?", "¿Qué es lo más atrevido que has probado en la cama?", "¿Hay algo que nunca harías en la cama?", "¿Has hecho algo en la cama solo para complacer a la otra persona?", "¿Has fingido en la cama?", "¿Te han pillado en plena faena?", "¿Has hecho ruido de más y se han quejado los vecinos?", "¿Lo has hecho en casa de tus padres con ellos dentro?", "¿Lo has hecho en un sitio público?", "¿Lo has hecho en el trabajo?", "¿Lo has hecho en un coche?", "¿Lo has hecho en la playa?", "¿Lo has hecho en un probador?", "¿Lo has hecho en un avión o un tren?", "¿Lo has hecho en un baño de discoteca?", "¿Te has acostado con alguien de este grupo?", "¿Te acostarías con alguien de este grupo si nadie se enterara nunca?", "¿Con quién de este grupo crees que sería mejor en la cama?", "¿Quién de este grupo crees que es más salvaje en la cama?", "¿Quién de este grupo crees que es más aburrido en la cama?", "¿Qué opinas del sexo en la primera cita?", "¿Te has acostado con alguien el mismo día de conocerlo?", "¿Te has acostado con alguien y no has vuelto a saber de él?", "¿Te has acostado con un ex después de cortar?", "¿Te has acostado con alguien por pena?", "¿Te has acostado con alguien por despecho?", "¿Te has acostado con alguien por aburrimiento?", "¿Te has acostado con alguien mucho mayor que tú?", "¿Te has acostado con el compañero de piso de alguien?", "¿Te has acostado con alguien del trabajo?", "¿Te has acostado con alguien famoso?", "¿Te has acostado con alguien de una app la primera vez que quedasteis?", "¿Cuál es el récord de veces en una noche?", "¿Cuánto ha durado tu sesión más larga?", "¿Prefieres rapidito o sin prisa?", "¿Prefieres dominar o que te dominen?", "¿Te gusta hablar sucio?", "¿Qué palabra te pone y cuál te corta el rollo?", "¿Has hecho un juego de rol en la cama?", "¿Qué disfraz te pondrías para un juego de rol?", "¿Has grabado algo íntimo alguna vez?", "¿Has mandado nudes?", "¿A cuánta gente has mandado nudes?", "¿Te han filtrado alguna foto que no querías?", "¿Has recibido nudes sin pedirlos? ¿Qué hiciste?", "¿Has visto porno con tu pareja?", "¿Qué categoría de porno no confesarías nunca? Confiesa una que sí.", "¿Te han pillado viendo porno?", "¿Te han pillado en un momento a solas?", "¿Has tenido sexo telefónico o por videollamada?", "¿Has tenido sexo en una casa ajena en una fiesta?", "¿Has usado la cama de un amigo sin que lo supiera?", "¿Te has liado con alguien en la casa de alguien de este grupo?", "¿Qué es lo más pervertido que has pensado hoy?", "¿Qué pensaste la primera vez que viste a la persona de tu izquierda?", "¿Te has imaginado desnudo a alguien de este grupo?", "¿A quién de este grupo has imaginado desnudo?", "¿Quién de este grupo crees que tiene el mejor culo?", "¿Quién de este grupo crees que lo tiene todo depilado?", "¿Cuál es la ropa interior más atrevida que has llevado?", "¿Llevas ropa interior a juego ahora mismo?", "¿Has ido sin ropa interior a una fiesta?", "¿Has hecho nudismo?", "¿Te bañarías desnudo ahora mismo con este grupo?", "¿Has hecho un baño nocturno desnudo?", "¿Has jugado a strip póker?", "¿Hasta dónde llegarías en un strip póker con este grupo?", "¿Has besado a alguien de tu mismo sexo?", "¿Te lo plantearías por una apuesta?", "¿Has tenido curiosidad por probar algo nuevo en la cama?", "¿Qué es lo que más te gustaría probar y aún no te has atrevido?", "¿Qué te dijo alguien en la cama que nunca olvidarás?", "¿Qué es lo más raro que te ha pedido alguien en la cama?", "¿Has dicho el nombre equivocado en un momento íntimo?", "¿Te han llamado por el nombre equivocado en la cama?", "¿Has tenido un gatillazo o te han dejado a medias?", "¿Has tenido que parar porque os daba la risa?", "¿Te has hecho daño en plena faena?", "¿Has roto algo en plena faena?", "¿Has tenido que esconder a alguien en un armario?", "¿Has tenido que salir por la ventana?", "¿Te has quedado encerrado en un sitio con un ligue?", "¿Te has acostado con alguien cuyo nombre no recuerdas?", "¿Has tenido un ligue del que no sabías ni el apellido?", "¿Cuál es la diferencia de edad más grande con alguien con quien te has acostado?", "¿Has repetido con alguien solo porque era muy bueno en la cama?", "¿Has dejado a alguien porque era malo en la cama?", "¿Te han dejado por ser malo en la cama?", "¿Has hablado de tus noches de pasión con este grupo?", "¿Quién de este grupo cuenta más detalles de sus ligues?", "¿Quién de este grupo exagera más sus ligues?", "¿Qué ligue de alguien de aquí te habría gustado para ti?", "¿Te has acostado con alguien que le gustaba a un amigo?", "¿Has tenido un rollo con dos amigos del mismo grupo?", "¿Has tenido un rollo con dos hermanos?", "¿Has tenido un rollo con el jefe o la jefa?", "¿Has tenido una cita para algo sin compromiso por una app?", "¿Has ido a un local liberal o te gustaría ir?", "¿Has hecho intercambio de parejas o te lo plantearías?", "¿Has tenido una aventura que dure más de un mes en secreto?", "¿Has hecho un trío y has acabado celoso?", "¿Te has acostado con alguien en la primera hora de conocerlo?", "¿Qué es lo más rápido que has tardado en llevarte a alguien a casa?", "¿Cuál es tu frase infalible para acabar la noche acompañado?", "¿Quién de este grupo acaba más noches acompañado?", "¿Quién de este grupo lleva más tiempo sin mojar?", "¿Cuánto tiempo llevas tú?", "¿Qué harías esta noche si supieras que nadie se va a enterar?", "¿Te has acostado con alguien en un viaje con amigos y lo habéis escondido?", "¿Alguien de este grupo te ha oído en plena faena?", "¿Has oído a alguien de este grupo en plena faena?", "¿Has compartido habitación con una pareja que no se cortó?", "¿Has tenido sexo en una tienda de campaña en un festival?", "¿Has tenido sexo en un hotel con las ventanas abiertas?", "¿Qué es lo que más te pone de ti mismo?", "¿Cuál es tu zona erógena más inesperada?", "¿Cuál es la cosa más guarra que has dicho por mensaje?", "¿Lees los mensajes guarros en voz alta? Lee uno inventado ahora.", "¿Qué es lo más inesperado que te ha excitado?", "¿Has tenido un sueño erótico con alguien que te cae fatal?", "¿Has tenido un sueño erótico con alguien famoso? ¿Con quién?", "¿Cuál es el sitio de tu casa donde más te gustaría hacerlo?", "¿Qué te quitarías primero si estuvieras jugando a strip póker ahora?"]};
/* ---- La Verdad ---- */
const VD_LV = {s:{n:'Suave', ch:1, c:'#2E7D4F'}, p:{n:'Picante', ch:2, c:'#C4182C'}, m:{n:'Muy picante', ch:3, c:'#7A1030'}};
const vd = {lv:{s:true, p:true, m:false}, deck:[], i:-1, card:null, victim:true, who:null, lastWho:null};
function vdBuild(){
  const d = [];
  Object.keys(VD_LV).forEach(k => { if (vd.lv[k]) VERDAD[k].forEach((q, j) => d.push({k, q, id:k + j})); });
  for (let i = d.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); [d[i], d[j]] = [d[j], d[i]]; }
  vd.deck = d; vd.i = -1; vd.card = null;
}
function vdPickWho(){
  const ps = people.filter(p => p.id !== vd.lastWho); if (!ps.length) return null;
  const p = ps[Math.floor(Math.random() * ps.length)]; vd.lastWho = p.id; return p.id;
}
function mountVerdad(){
  if (!vd.deck.length) vdBuild();
  const box = $('#casGame');
  box.innerHTML = `<div class="ctable">
    <h3>La Verdad</h3><p class="crule">Saca una carta y quien le toque responde. Con sinceridad, o bebe.</p>
    <div class="vd-lv" role="group" aria-label="Nivel de picante">${Object.entries(VD_LV).map(([k, v]) => `<button data-lv="${k}" aria-pressed="${vd.lv[k]}">${'🌶'.repeat(v.ch)} ${v.n}</button>`).join('')}</div>
    <div class="vd-stage" id="vdStage"><div class="vd-deck" aria-hidden="true"><i></i><i></i><i></i></div>${vd.card ? vdCardHtml(false) : ''}</div>
    <div class="vd-count" id="vdCount"></div>
    <div class="cbtns"><button class="cbtn" id="vdDraw">${vd.card ? 'Siguiente carta' : 'Sacar carta'}</button><button class="cbtn ghost" id="vdWho" aria-pressed="${vd.victim}">${vd.victim ? 'Elegir víctima: sí' : 'Elegir víctima: no'}</button></div>
  </div>`;
  box.querySelectorAll('[data-lv]').forEach(b => b.onclick = () => {
    const k = b.dataset.lv; const next = {...vd.lv, [k]:!vd.lv[k]};
    if (!Object.values(next).some(Boolean)){ toast('Elige al menos un nivel de picante.'); return; }
    vd.lv = next; vdBuild(); mountVerdad();
  });
  $('#vdDraw').onclick = vdDraw;
  $('#vdWho').onclick = () => { vd.victim = !vd.victim; mountVerdad(); };
  vdCount();
}
function vdCount(){ const e = $('#vdCount'); if (e) e.textContent = vd.i >= 0 ? `Carta ${vd.i + 1} de ${vd.deck.length}` : `${vd.deck.length} cartas en el mazo`; }
function vdCardHtml(anim){
  const c = vd.card, L = VD_LV[c.k], who = vd.who ? person(vd.who) : null;
  return `<div class="vd-card ${anim ? 'draw' : ''}" id="vdCard" style="--lvc:${L.c}">
    <div class="vd-face"><div class="vd-head"><span>VERDAD</span><span class="ch" aria-label="${L.n}">${'🌶'.repeat(L.ch)}</span></div>
      <div class="vd-q ${c.q.length > 85 ? 'long' : ''}">${esc(c.q)}</div>
      <div class="vd-foot">${who ? `<span>Responde</span><b>${av(who)} ${esc(who.name)}</b>` : `<span>${esc(L.n)}</span>`}</div></div>
    <div class="vd-back"></div></div>`;
}
function vdDraw(){
  const btn = $('#vdDraw'); if (btn.disabled) return; btn.disabled = true;
  const old = $('#vdCard');
  const go = () => {
    vd.i++;
    if (vd.i >= vd.deck.length){ vdBuild(); vd.i = 0; toast('Mazo terminado. Barajamos otra vez.'); }
    vd.card = vd.deck[vd.i]; vd.who = vd.victim ? vdPickWho() : null;
    const stage = $('#vdStage'); if (!stage) return;
    const o = $('#vdCard'); if (o) o.remove();
    stage.insertAdjacentHTML('beforeend', vdCardHtml(true));
    try { navigator.vibrate && navigator.vibrate(15); } catch(e){}
    vdCount(); btn.textContent = 'Siguiente carta';
    setTimeout(() => { btn.disabled = false; }, 700);
  };
  if (old){ old.classList.remove('draw'); old.classList.add('out'); setTimeout(go, 380); } else go();
}

/* ---- Póker (Texas Hold'em de mesa compartida) ---- */
const PK_SB = 1, PK_BB = 2, PK_MIN = 20, PK_MESA = [50, 100, 200], PK_STALE = 90e3;
const PK_RN = {11:'J', 12:'Q', 13:'K', 14:'A'};
const pkR = c => Math.floor(c / 4), pkS = c => c % 4;
const pkRank = r => PK_RN[r] || String(r);
const PK_SUIT = ['♠','♥','♦','♣'];
const PK_PLURAL = {2:'doses',3:'treses',4:'cuatros',5:'cincos',6:'seises',7:'sietes',8:'ochos',9:'nueves',10:'dieces',11:'jotas',12:'reinas',13:'reyes',14:'ases'};
let pk = {eco:{}, st:null, seats:{}, eng:null, mySeat:null, lastTurn:null, timer:null, beat:null, subscribed:false, err:null};

/* evaluación de manos */
function pkEval5(cs){
  const rs = cs.map(pkR).sort((a, b) => b - a), ss = cs.map(pkS);
  const cnt = {}; rs.forEach(r => cnt[r] = (cnt[r] || 0) + 1);
  const groups = Object.entries(cnt).map(([r, n]) => [n, +r]).sort((a, b) => b[0] - a[0] || b[1] - a[1]);
  const flush = ss.every(s => s === ss[0]);
  const uniq = [...new Set(rs)];
  let straight = 0;
  if (uniq.length === 5){ if (uniq[0] - uniq[4] === 4) straight = uniq[0]; else if (uniq.join() === '14,5,4,3,2') straight = 5; }
  if (straight && flush) return [8, straight];
  if (groups[0][0] === 4) return [7, groups[0][1], groups[1][1]];
  if (groups[0][0] === 3 && groups[1][0] === 2) return [6, groups[0][1], groups[1][1]];
  if (flush) return [5, ...rs];
  if (straight) return [4, straight];
  if (groups[0][0] === 3) return [3, groups[0][1], ...groups.slice(1).map(g => g[1])];
  if (groups[0][0] === 2 && groups[1][0] === 2) return [2, groups[0][1], groups[1][1], groups[2][1]];
  if (groups[0][0] === 2) return [1, groups[0][1], ...groups.slice(1).map(g => g[1])];
  return [0, ...rs];
}
const pkCmp = (a, b) => { for (let i = 0; i < Math.max(a.length, b.length); i++){ const d = (a[i] || 0) - (b[i] || 0); if (d) return d; } return 0; };
function pkBest(cards){
  if (cards.length < 5) return null;
  let best = null;
  const pick = (start, acc) => {
    if (acc.length === 5){ const sc = pkEval5(acc); if (!best || pkCmp(sc, best) > 0) best = sc; return; }
    for (let i = start; i <= cards.length - (5 - acc.length); i++) pick(i + 1, [...acc, cards[i]]);
  };
  pick(0, []);
  return best;
}
function pkName(sc){
  if (!sc) return '';
  const R = pkRank, P = r => PK_PLURAL[r];
  switch (sc[0]){
    case 8: return sc[1] === 14 ? 'Escalera real' : `Escalera de color al ${R(sc[1])}`;
    case 7: return `Póker de ${P(sc[1])}`;
    case 6: return `Full de ${P(sc[1])} con ${P(sc[2])}`;
    case 5: return `Color al ${R(sc[1])}`;
    case 4: return `Escalera al ${R(sc[1])}`;
    case 3: return `Trío de ${P(sc[1])}`;
    case 2: return `Doble pareja de ${P(sc[1])} y ${P(sc[2])}`;
    case 1: return `Pareja de ${P(sc[1])}`;
    default: return `Carta alta: ${R(sc[1])}`;
  }
}
// mejor mano parcial (con 2–4 cartas sobre la mesa)
function pkHint(cards){
  if (cards.length >= 5) return pkName(pkBest(cards));
  const rs = cards.map(pkR); const cnt = {}; rs.forEach(r => cnt[r] = (cnt[r] || 0) + 1);
  const g = Object.entries(cnt).map(([r, n]) => [n, +r]).sort((a, b) => b[0] - a[0] || b[1] - a[1]);
  if (g[0][0] === 2 && cards.length === 2) return `Pareja de ${PK_PLURAL[g[0][1]]} servida`;
  if (g[0][0] >= 2) return `Pareja de ${PK_PLURAL[g[0][1]]}`;
  return `Carta alta: ${pkRank(Math.max(...rs))}`;
}

/* datos compartidos */
function pkActiveSeats(){
  return Object.values(pk.seats).filter(s => s.pid && !s.leave && person(s.pid) && Date.now() - (s.beat || s.ts || 0) < PK_STALE).sort((a, b) => a.ts - b.ts);
}
// sentados "presentes": no se han levantado y han dado señales en los últimos 10 min
function pkPresentSeats(){
  return Object.values(pk.seats).filter(s => s.pid && !s.leave && person(s.pid) && Date.now() - (s.beat || s.ts || 0) < 600e3).sort((a, b) => a.ts - b.ts);
}
// mesa vacía: partida nueva desde cero. Solo se guardan las fichas de cada uno.
// (internamente el contador de manos sigue subiendo para no reaplicar jugadas viejas; se muestra desde handBase)
// caja: lo que cada uno ha metido en la mesa; sal: lo que se ha llevado. Una ficha es una moneda
function pkCobra(st, p){ st.caja = st.caja || {}; st.sal = st.sal || {}; if (st.caja[p] != null && st.chips[p] > 0) st.sal[p] = (st.sal[p] || 0) + st.chips[p]; st.chips[p] = 0; }
function pkFreshState(old, msg){
  const chips = {...(old?.chips || {})};
  // si quedó una mano a medias, cada uno recupera lo que había puesto
  if (old && old.phase && old.phase !== 'lobby' && old.phase !== 'showdown') (old.order || []).forEach(p => { chips[p] = (chips[p] || 0) + (old.contrib?.[p] || 0); });
  const caja = {...(old?.caja || {})}, sal = {...(old?.sal || {})}; Object.keys(chips).forEach(p => pkCobra({chips, caja, sal}, p)); // mesa vacía: cada uno se lleva lo suyo
  return {phase:'lobby', leader:null, chips, caja, sal, rebuys:{}, hand:old?.hand || 0, handBase:old?.hand || 0, seen:old?.seen || {}, rebuySeen:old?.rebuySeen || {}, log:[msg], msg};
}
// quien se levanta en mitad de una mano la pierde
function pkFoldLeaver(st, p){
  if (!st || st.phase === 'lobby' || st.phase === 'showdown' || !st.order?.includes(p) || st.folded?.[p]) return false;
  if (st.toAct === p){ pkApply(st, p, {t:'fold'}); return true; }
  st.folded[p] = true; st.acted[p] = true;
  pkLog(st, `${pkNm(p)} se levanta y deja la mano.`);
  pkAdvance(st, true);
  return true;
}
const pkIsLeader = () => pk.st && pk.st.leader === me && !!pk.mySeat && !pk.mySeat.leave;
function pkSubscribe(){
  if (pk.subscribed || !db) return; pk.subscribed = true;
  watch('poker', snap => {
    if (emptyCache(snap)) return;
    const live = !snap.metadata || !snap.metadata.fromCache;
    if (pk.raw && !(live && !pk.live) && !snap.docChanges().length) return;
    if (live) pk.live = true;
    pk.raw = snap.docs.map(d => ({id:d.id, v:d.data()}));
    // con la memoria del móvil solo se leen los grupos: una partida vieja no debe revivir ni pisar la mesa
    if (!pk.live) pk.raw = pk.raw.filter(d => d.id.startsWith('grp_') || /(^|~)restos$/.test(d.id) || d.id === sbCloudId() || d.id.startsWith('eco_'));
    pkIngest();
  }, e => { pk.err = e; pkPaint(); });
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && pk.mySeat && !pk.mySeat.leave && !readOnly && db && dbState === 'ok'){ pkWriteSeat({beat:Date.now()}); pkEngineTick(); pkPaint(true); } });
  clearInterval(pk.beat);
  pk.beat = setInterval(() => { if (pk.mySeat && !pk.mySeat.leave && document.visibilityState === 'visible') pkWriteSeat({beat:Date.now()}); pkEngineTick(); pkPaint(true); }, 20000);
}
// reparte los docs del casino: grupos (globales), monederos de la tragaperras (globales) y mesas del grupo actual
function pkIngest(){
    const seats = {}, slots = {}, ecos = {}, chGames = [], grs = {}, paj = {}; let pas = null, st = null, chs = null, restoListIn = null;
    (pk.raw || []).forEach(({id, v}) => { if (!v) return;
      if (id.startsWith('grp_')){ grs[id.slice(4)] = {id:id.slice(4), ...v}; return; }
      if (id.startsWith('eco_')){ if (v.who) ecos[v.who] = v; return; }
      if (id.startsWith('slot_')){ if (v.who) slots[v.who] = v; return; }
      const cut = id.indexOf('~'), g = cut >= 0 ? id.slice(0, cut) : MIB, k = cut >= 0 ? id.slice(cut + 1) : id;
      if (g !== curG) return;
      if (k === 'mesa') st = v;
      else if (k === 'chess') chs = v;
      else if (k === 'paco') pas = v;
      else if (k.startsWith('pa_') && v.pid) paj[v.pid] = v;
      else if (k === 'restos') restoListIn = v;
      else if (k.startsWith('chessg_')) chGames.push(v);
      else if (k.startsWith('s_') && v.pid) seats[v.pid] = v; });
    const firstGroups = !groupsLoaded; groups = grs; groupsLoaded = true;
    if (firstGroups || !$('#groups').hidden) checkPlace();
    applyGroup();
    ch.st = chs; ch.games = chGames;
    restoList = restoListIn; crPaintPend(); sbSync();
    if (document.getElementById('chRoot')) chPaint();
    pa.st = pas; pa.j = paj; pacoPinta();
    pk.slots = slots; if (!isFB() && eco.w && ecos[me] && eco.w.ts > (ecos[me].ts || 0)) ecos[me] = eco.w; const tie0 = ecoFirma(pk.eco); pk.eco = ecos; if (ciudad && ciudad.el && ciudad.el.isConnected && tie0 !== ecoFirma(ecos)) ciudad.datos(); ecoPinta();
    if (document.getElementById('slRoot') && !sl.spinning) slPaintSide();
    // mi asiento solo cuenta si no me levanté y he dado señales en los últimos 10 min (si no, estoy fuera)
    const mine = seats[me], fresh = mine && !mine.leave && Date.now() - (mine.beat || mine.ts || 0) < 600e3;
    pk.seats = seats; pk.mySeat = fresh ? mine : (pk.mySeat && pk.mySeat._local ? pk.mySeat : null);
    if (!pkIsLeader() || !pk.eng) pk.st = st;
    if (pk.st && pk.st.leader === me && pk.mySeat && !pk.eng) pk.eng = JSON.parse(JSON.stringify(pk.st));
    if (pk.st && pk.st.leader !== me) pk.eng = null;
    pkEngineTick();
    pkPaint();
}
// al cambiar de grupo: olvida la mesa del grupo anterior y vuelve a leer la del nuevo
function pkReset(){
  clearTimeout(pk.timer);
  Object.assign(pk, {st:null, seats:{}, eng:null, mySeat:null, lastTurn:null});
  restoList = null; pa.st = null; pa.j = {}; pa.busy = false; ch.st = null; ch.games = []; ch.sel = null; ch.promo = null; ch.seenLast = null;
  if (pk.raw) pkIngest();
}
// contadores de jugada y de recompra: nunca por debajo de lo que el croupier ya ha visto
// (si se reinician al volver a sentarte, el croupier ignora tus jugadas y te quedas atascado)
const pkSeqFloor = () => Math.max(pk.mySeat?.seq || 0, pk.seats[me]?.seq || 0, pk.st?.seen?.[me] || 0, pk.eng?.seen?.[me] || 0);
const pkRebuyFloor = () => Math.max(pk.mySeat?.rebuySeq || 0, pk.seats[me]?.rebuySeq || 0, pk.st?.rebuySeen?.[me] || 0, pk.eng?.rebuySeen?.[me] || 0);
function pkWriteSeat(patch){
  const base = pk.mySeat && pk.mySeat.pid ? pk.mySeat : {pid:me, ts:Date.now(), seq:pkSeqFloor(), act:null, rebuySeq:pkRebuyFloor(), leave:false};
  const next = JSON.parse(JSON.stringify({...base, ...patch, pid:me, beat:Date.now()}));
  delete next._local;
  pk.mySeat = {...next, _local:true}; pk.seats[me] = next;
  return db.collection('poker').doc(gk('s_' + me)).set(next).catch(e => { pk.err = e; toast(pkErrMsg(e)); pkPaint(); });
}
function pkWriteState(st){
  st.updatedAt = Date.now();
  const clean = JSON.parse(JSON.stringify(st));
  pk.eng = clean; pk.st = clean;
  return db.collection('poker').doc(gk('mesa')).set(clean).catch(e => { pk.err = e; toast(pkErrMsg(e)); });
}
function pkErrMsg(e){
  const c = e && e.code;
  if (c === 'permission-denied' || c === 'permission_denied') return 'La mesa de póker aún no está activada en la base de datos. Hay que añadir "poker" a las reglas de Firebase.';
  return writeErrMsg(e);
}

const pkPone = () => Math.min(saldo(), pk.pone || 100); // con cuánto te sientas
/* acciones del jugador */
function pkSit(){
  if (!canWrite(true)) return; const q = pkPone(); if (q < PK_MIN){ toast(`Para sentarte hacen falta ${PK_MIN} monedas.`); return; }
  pkWriteSeat({ts:Date.now(), leave:false, seq:pkSeqFloor(), rebuySeq:pkRebuyFloor() + 1, q, entra:true, act:null});
  const st = pk.st, act = pkActiveSeats().filter(s => s.pid !== me);
  const present = pkPresentSeats().filter(s => s.pid !== me);
  const leaderAlive = st && st.leader && act.some(s => s.pid === st.leader);
  if (!st || !leaderAlive){
    let base;
    if (!st) base = {chips:{}, rebuys:{}, hand:0, log:[]};
    else if (!present.length) base = pkFreshState(st, 'Mesa vacía. Partida nueva.');
    else {
      base = JSON.parse(JSON.stringify(st));
      // si había una mano a medias sin líder, se devuelve lo apostado
      if (base.phase && base.phase !== 'lobby' && base.phase !== 'showdown') (base.order || []).forEach(p => { base.chips[p] = (base.chips[p] || 0) + (base.contrib?.[p] || 0); });
    }
    Object.assign(base, {leader:me, phase:'lobby', seen:base.seen || {}, rebuySeen:base.rebuySeen || {}});
    base.chips[me] = base.chips[me] || 0;
    pkLog(base, `${person(me)?.name || 'Alguien'} se sienta y lleva la batuta.`);
    pkWriteState(base);
  }
  toast(`Te has sentado con ${q} monedas.`);
}
function pkStand(){
  if (!canWrite()) return;
  const wasLeader = pkIsLeader(), eng = pk.eng;
  const others = pkPresentSeats().filter(s => s.pid !== me);
  pkWriteSeat({leave:true, act:null});
  if (!others.length && pk.st) pkWriteState(pkFreshState(pk.st, 'Se han levantado todos. Partida nueva: el primero que se siente manda.'));
  else if (wasLeader && eng){
    const st = JSON.parse(JSON.stringify(eng));
    pkFoldLeaver(st, me); pkCobra(st, me);
    const nx = (pkActiveSeats().find(x => x.pid !== me) || others[0]).pid;
    st.leader = nx; pkLog(st, `${pkNm(me)} se levanta. Ahora manda ${pkNm(nx)}.`);
    pkWriteState(st);
  }
  pk.eng = null; clearTimeout(pk.timer);
  toast(rand(['Te levantas de la mesa. ¡Hasta la próxima!','Tus fichas vuelven a ser monedas. El croupier te echará de menos.','Fuera de la mesa. Retirada a tiempo, victoria.']));
  // sales del póker y vuelves al casino
  casGame = 'ruleta';
  document.querySelectorAll('.gchip').forEach(x => x.setAttribute('aria-pressed', x.dataset.g === casGame));
  mountGame();
  document.querySelector('.game-pick')?.scrollIntoView({behavior:'smooth', block:'center'});
}
function pkAct(t, to){
  if (!canWrite() || !pk.mySeat) return;
  pkWriteSeat({seq:pkSeqFloor() + 1, act:{t, to:to || 0, h:pk.st?.hand || 0}});
  try { navigator.vibrate && navigator.vibrate(15); } catch(e){}
  pkPaint();
}
function pkTakeOver(){
  if (!canWrite(true) || !pk.mySeat) return;
  const st = pk.st ? JSON.parse(JSON.stringify(pk.st)) : {chips:{}, rebuys:{}, hand:0, log:[], seen:{}, rebuySeen:{}};
  st.leader = me; pkLog(st, `${person(me)?.name} toma el mando de la mesa.`);
  pkWriteState(st); pkEngineTick();
}
function pkStart(){
  if (!pkIsLeader()) return;
  const st = JSON.parse(JSON.stringify(pk.eng || pk.st));
  pkNewHand(st); pkWriteState(st);
}

/* motor: solo lo ejecuta el móvil del líder */
function pkLog(st, msg){ st.log = [...(st.log || []), msg].slice(-8); st.msg = msg; }
const pkNm = pid => person(pid)?.name || '¿?';
function pkNext(st, from, ok){
  const o = st.order; let i = o.indexOf(from);
  for (let k = 0; k < o.length; k++){ i = (i + 1) % o.length; if (ok(o[i])) return o[i]; }
  return null;
}
function pkShuffle(){ const d = []; for (let r = 2; r <= 14; r++) for (let s = 0; s < 4; s++) d.push(r * 4 + s); for (let i = d.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); [d[i], d[j]] = [d[j], d[i]]; } return d; }
function pkNewHand(st){
  const seats = pkActiveSeats();
  seats.forEach(s => { st.chips[s.pid] = st.chips[s.pid] || 0; });
  const players = seats.map(s => s.pid).filter(pid => st.chips[pid] > 0);
  if (players.length < 2){ st.phase = 'lobby'; pkLog(st, 'Hacen falta al menos dos jugadores con fichas.'); return; }
  const prevD = st.dealer;
  st.order = players; st.hand = (st.hand || 0) + 1;
  st.dealer = prevD && players.includes(prevD) ? pkNext(st, prevD, () => true) : players[0];
  st.deck = pkShuffle(); st.board = []; st.hole = {}; st.bets = {}; st.contrib = {}; st.folded = {}; st.allin = {}; st.acted = {}; st.winners = null; st.reveal = null;
  players.forEach(p => { st.hole[p] = [st.deck.pop(), st.deck.pop()]; st.bets[p] = 0; st.contrib[p] = 0; });
  const heads = players.length === 2;
  const sb = heads ? st.dealer : pkNext(st, st.dealer, () => true);
  const bb = pkNext(st, sb, () => true);
  const post = (p, x) => { const a = Math.min(x, st.chips[p]); st.chips[p] -= a; st.bets[p] += a; st.contrib[p] += a; if (!st.chips[p]) st.allin[p] = true; };
  post(sb, PK_SB); post(bb, PK_BB);
  st.currentBet = Math.max(st.bets[sb], st.bets[bb]); st.minRaise = PK_BB; st.phase = 'preflop';
  st.toAct = pkNext(st, bb, p => !st.allin[p]);
  st.turnAt = Date.now();
  pkLog(st, `Mano ${st.hand - (st.handBase || 0)}. Reparto cartas. Ciegas: ${pkNm(sb)} pone ${PK_SB} y ${pkNm(bb)} pone ${PK_BB}. Habla ${pkNm(st.toAct)}.`);
  pkAdvance(st, true);
}
function pkPut(st, p, x){ const a = Math.max(0, Math.min(x, st.chips[p])); st.chips[p] -= a; st.bets[p] += a; st.contrib[p] += a; if (!st.chips[p]) st.allin[p] = true; return a; }
function pkApply(st, p, act){
  const toCall = st.currentBet - st.bets[p];
  const nm = pkNm(p);
  if (act.t === 'fold'){ st.folded[p] = true; pkLog(st, `${nm} se retira.`); }
  else if (act.t === 'check' && toCall <= 0){ pkLog(st, `${nm} pasa.`); }
  else if (act.t === 'call' || act.t === 'check'){ const a = pkPut(st, p, toCall); pkLog(st, st.allin[p] ? `${nm} va con todo (${a}).` : `${nm} iguala ${a}.`); }
  else if (act.t === 'raise' || act.t === 'allin'){
    const maxTo = st.bets[p] + st.chips[p];
    let to = act.t === 'allin' ? maxTo : Math.min(maxTo, Math.max(act.to || 0, st.currentBet + st.minRaise));
    if (to <= st.currentBet){ const a = pkPut(st, p, to - st.bets[p]); pkLog(st, `${nm} va con todo (${a}).`); }
    else {
      const inc = to - st.currentBet, open = !st.currentBet;
      pkPut(st, p, to - st.bets[p]);
      if (inc >= st.minRaise) st.minRaise = inc;
      st.currentBet = to; st.acted = {};
      pkLog(st, st.allin[p] ? `${nm} va con todo: ${to}.` : open ? `${nm} apuesta ${to}.` : `${nm} sube a ${to}.`);
    }
  }
  st.acted[p] = true;
  pkAdvance(st);
}
function pkAdvance(st, justDealt){
  const live = st.order.filter(p => !st.folded[p]);
  if (live.length === 1){ pkAward(st, live, true); return; }
  const canAct = live.filter(p => !st.allin[p]);
  const pending = canAct.filter(p => !st.acted[p] || st.bets[p] < st.currentBet);
  const onlyOneCanActMatched = canAct.length <= 1 && canAct.every(p => st.bets[p] >= st.currentBet);
  if (pending.length && !onlyOneCanActMatched){
    if (!justDealt || !pending.includes(st.toAct)) st.toAct = pkNext(st, st.toAct || st.dealer, p => pending.includes(p));
    st.turnAt = Date.now();
    if (!justDealt) st.msg = `${st.msg} Le toca a ${pkNm(st.toAct)}.`;
    return;
  }
  // fin de la ronda de apuestas
  st.order.forEach(p => st.bets[p] = 0); st.currentBet = 0; st.minRaise = PK_BB; st.acted = {};
  const deal = n => { st.deck.pop(); for (let i = 0; i < n; i++) st.board.push(st.deck.pop()); };
  const runOut = canAct.length <= 1;
  const names = {preflop:'el flop', flop:'el turn', turn:'el river'};
  if (st.phase === 'river' || (runOut && st.board.length === 5)){ pkAward(st, live, false); return; }
  if (runOut){ while (st.board.length < 5) deal(st.board.length ? 1 : 3); pkLog(st, 'Todos con todo. Saco las cartas que faltan.'); pkAward(st, live, false); return; }
  const was = st.phase;
  if (was === 'preflop'){ deal(3); st.phase = 'flop'; } else if (was === 'flop'){ deal(1); st.phase = 'turn'; } else { deal(1); st.phase = 'river'; }
  st.toAct = pkNext(st, st.dealer, p => !st.folded[p] && !st.allin[p]);
  st.turnAt = Date.now();
  pkLog(st, `Saco ${names[was]}. Habla ${pkNm(st.toAct)}.`);
}
function pkAward(st, live, byFold){
  const pot = st.order.reduce((a, p) => a + (st.contrib[p] || 0), 0);
  st.winners = [];
  if (byFold){ const w = live[0]; st.chips[w] += pot; st.winners.push({pid:w, amt:pot, hand:''}); pkLog(st, `Todos se retiran. ${pkNm(w)} se lleva ${pot} fichas.`); }
  else {
    const scores = {}; live.forEach(p => scores[p] = pkBest([...st.hole[p], ...st.board]));
    const levels = [...new Set(st.order.map(p => st.contrib[p]).filter(x => x > 0))].sort((a, b) => a - b);
    let prev = 0; const won = {};
    levels.forEach(L => {
      const slice = st.order.reduce((a, p) => a + Math.max(0, Math.min(st.contrib[p], L) - prev), 0);
      const elig = live.filter(p => st.contrib[p] >= L);
      if (slice && elig.length){
        let best = null, ws = [];
        elig.forEach(p => { const c = best ? pkCmp(scores[p], best) : 1; if (c > 0){ best = scores[p]; ws = [p]; } else if (c === 0) ws.push(p); });
        const share = Math.floor(slice / ws.length); let rest = slice - share * ws.length;
        ws.forEach(p => { won[p] = (won[p] || 0) + share + (rest > 0 ? 1 : 0); rest--; });
      } else if (slice){ const p = live[0]; won[p] = (won[p] || 0) + slice; }
      prev = L;
    });
    Object.entries(won).forEach(([p, a]) => { st.chips[p] += a; st.winners.push({pid:p, amt:a, hand:pkName(scores[p])}); });
    st.reveal = live;
    const top = [...st.winners].sort((a, b) => b.amt - a.amt)[0];
    pkLog(st, st.winners.length > 1 ? `Bote repartido. ${st.winners.map(w => `${pkNm(w.pid)} (${w.amt})`).join(', ')}.` : `${pkNm(top.pid)} gana ${top.amt} fichas con ${top.hand.toLowerCase()}.`);
  }
  st.phase = 'showdown'; st.toAct = null; st.endAt = Date.now();
}
function pkEngineTick(){
  if (!pkIsLeader() || !pk.eng) return;
  const st = pk.eng; let changed = false;
  // recompras
  Object.values(pk.seats).forEach(s => {
    if ((s.rebuySeq || 0) > (st.rebuySeen?.[s.pid] || 0)){
      const inHand = st.phase !== 'lobby' && st.phase !== 'showdown' && st.order?.includes(s.pid) && !st.folded?.[s.pid]; if (inHand || s.leave) return; // se atiende al acabar la mano
      st.rebuySeen = st.rebuySeen || {}; st.rebuySeen[s.pid] = s.rebuySeq; changed = true;
      if (s.entra || (st.chips[s.pid] || 0) <= 0){ pkCobra(st, s.pid); const q = Math.max(0, Math.min(PK_MESA[2], Math.floor(s.q || 0))); if (q){ st.chips[s.pid] = q; st.caja[s.pid] = (st.caja[s.pid] || 0) + q; if (!s.entra){ st.rebuys = st.rebuys || {}; st.rebuys[s.pid] = (st.rebuys[s.pid] || 0) + 1; pkLog(st, `${pkNm(s.pid)} mete ${q} monedas más. Ánimo, campeón.`); } } }
    }
  });
  if (st.phase === 'lobby' || st.phase === 'showdown'){
    Object.values(pk.seats).forEach(s => { if (s.leave && st.chips[s.pid] > 0){ pkCobra(st, s.pid); changed = true; } });
  }
  // quien se ha levantado deja la mano al momento
  (st.order || []).forEach(p => { if (p !== me && pk.seats[p]?.leave && pkFoldLeaver(st, p)) changed = true; });
  // acción del jugador al que le toca
  if (st.toAct && st.phase !== 'lobby' && st.phase !== 'showdown'){
    const s = pk.seats[st.toAct]; st.seen = st.seen || {};
    const stale = !s || s.leave || Date.now() - (s.beat || 0) > PK_STALE;
    if (s && (s.seq || 0) > (st.seen[st.toAct] || 0) && s.act && s.act.h === st.hand){ st.seen[st.toAct] = s.seq; pkApply(st, st.toAct, s.act); changed = true; }
    else if (stale){ pkLog(st, `${pkNm(st.toAct)} no está. Le retiro la mano.`); pkApply(st, st.toAct, {t:'fold'}); changed = true; }
    Object.values(pk.seats).forEach(x => { if ((x.seq || 0) > (st.seen[x.pid] || 0) && x.pid !== st.toAct){ st.seen[x.pid] = x.seq; changed = true; } });
  }
  if (changed) pkWriteState(st);
  // siguiente mano automática
  clearTimeout(pk.timer);
  if (st.phase === 'showdown'){
    const wait = Math.max(0, 9000 - (Date.now() - (st.endAt || 0)));
    pk.timer = setTimeout(() => { if (!pkIsLeader() || pk.eng?.phase !== 'showdown') return; const n = JSON.parse(JSON.stringify(pk.eng)); pkNewHand(n); pkWriteState(n); pkPaint(); }, wait);
  }
}

/* interfaz */
function pkChipStack(n){
  if (!n) return '';
  const den = [[25,'#2E8B57'],[10,'#1F5FA8'],[5,'#C4182C'],[1,'#F3EEE2']]; let left = n; const discs = [];
  den.forEach(([v, c]) => { let k = Math.floor(left / v); left -= k * v; while (k-- > 0 && discs.length < 7) discs.push(c); });
  return `<span class="pk-stack">${discs.reverse().map((c, i) => `<i style="--cc:${c};bottom:${i * 3}px"></i>`).join('')}<b>${n}</b></span>`;
}
const pkCard = (c, o = {}) => c == null ? `<span class="pk-c ${o.cls || ''} back"></span>` :
  `<span class="pk-c ${o.cls || ''} ${[1, 2].includes(pkS(c)) ? 'red' : ''} ${o.win ? 'win' : ''}"><b>${pkRank(pkR(c))}</b><i>${PK_SUIT[pkS(c)]}</i></span>`;
let pkSeen = {hand:0, board:0};
function mountPoker(){
  pkSubscribe();
  const box = $('#casGame');
  box.innerHTML = `<div class="ctable pk-wrap" id="pkRoot"><div class="pk-head"><h3>Póker</h3><button class="pk-help" id="pkHelp">¿Cómo va?</button></div><p class="crule">Texas Hold'em entre la cuadrilla. Siéntate, el primero que se sienta manda y reparte.</p><div id="pkBody"></div></div>`;
  $('#pkHelp').onclick = () => openTuto(PK_TUTO);
  pkPaint();
  guMira();
}
function pkPaint(soft){
  const body = document.getElementById('pkBody'); if (!body) return;
  const st = pk.st, seats = pkActiveSeats(), seated = !!(pk.mySeat && !pk.mySeat.leave);
  const emptyTable = !seats.length;   // nadie sentado: lo que hubiera de antes no se enseña
  const playing = st && st.phase !== 'lobby' && !emptyTable;
  const inHand = playing && st.order?.includes(me);
  // en la mesa solo aparecen los que siguen sentados
  const ids = seats.map(s => s.pid).filter(person);
  const meIdx = ids.indexOf(me); const ring = meIdx >= 0 ? [...ids.slice(meIdx), ...ids.slice(0, meIdx)] : ids;
  const n = Math.max(ring.length, 1), slots = Math.max(6, n);
  const leaderAlive = st && seats.some(s => s.pid === st.leader);
  const animate = st && (st.hand !== pkSeen.hand || (st.board?.length || 0) !== pkSeen.board);
  const seatHtml = ring.map((pid, i) => {
    const ang = Math.PI / 2 + (i / slots) * Math.PI * 2;  // yo abajo
    const x = 50 + Math.cos(ang) * 45, y = 50 + Math.sin(ang) * 40;
    const bx = 50 + Math.cos(ang) * 24, by = 50 + Math.sin(ang) * 22;
    const p = person(pid); const chips = st?.chips?.[pid] ?? 0;
    const folded = playing && st.folded?.[pid], allin = playing && st.allin?.[pid], turn = playing && st.toAct === pid;
    const win = st?.phase === 'showdown' && st.winners?.find(w => w.pid === pid);
    const showCards = playing && st.order?.includes(pid) && !folded;
    const reveal = st?.phase === 'showdown' && st.reveal?.includes(pid);
    const cards = showCards ? (pid === me || reveal ? st.hole[pid].map(c => pkCard(c, {cls:'sm', win:!!win})) : [null, null].map(() => pkCard(null, {cls:'sm'}))).join('') : '';
    const bet = playing && st.bets?.[pid] ? `<span class="pk-bet" style="left:${bx}%;top:${by}%">${pkChipStack(st.bets[pid])}</span>` : '';
    return `${bet}<div class="pk-seat ${turn ? 'turn' : ''} ${folded ? 'folded' : ''} ${win ? 'winner' : ''} ${pid === me ? 'me' : ''}" style="left:${x}%;top:${y}%">
      <span class="pk-chair"></span>
      <span class="pk-av">${av(p)}${st?.dealer === pid && playing ? '<em class="pk-d">D</em>' : ''}${st?.leader === pid ? '<em class="pk-crown" title="Líder">♛</em>' : ''}</span>
      <span class="pk-cards ${animate ? 'deal' : ''}">${cards}</span>
      <span class="pk-tag"><b>${esc(p?.name || '¿?')}</b><small>${folded ? 'Retirado' : allin ? 'All-in' : win ? `+${win.amt}` : chips}</small></span></div>`;
  }).join('');
  const empty = Array.from({length:slots - n}, (_, k) => { const ang = Math.PI / 2 + ((n + k) / slots) * Math.PI * 2; return `<div class="pk-seat ghost" style="left:${50 + Math.cos(ang) * 45}%;top:${50 + Math.sin(ang) * 40}%"><span class="pk-chair"></span><span class="pk-av"></span></div>`; }).join('');
  const pot = playing ? st.order.reduce((a, p) => a + (st.contrib?.[p] || 0), 0) : 0;
  const board = playing ? `<div class="pk-board">${[0, 1, 2, 3, 4].map(i => st.board[i] != null ? `<span class="${animate && i >= pkSeen.board ? 'deal' : ''}" style="animation-delay:${(i - pkSeen.board) * 120}ms">${pkCard(st.board[i], {win:false})}</span>` : '<span class="pk-slot"></span>').join('')}</div>` : '';
  const crMsg = emptyTable ? (st ? 'La mesa está vacía. Sentaos: el primero que se siente manda y empieza una partida nueva.' : '¡Bienvenidos! Sentaos a la mesa. El primero que se siente manda.') : !st ? '¡Bienvenidos! Sentaos a la mesa. El primero que se siente manda.' : st.phase === 'lobby' ? (seats.length < 2 ? `Necesito al menos dos jugadores. ${seats.length ? 'Que se siente alguien más.' : 'Sentaos.'}` : `Cuando quiera, ${pkNm(st.leader)} puede iniciar la partida.`) : st.msg;
  const felt = `<div class="pk-croupier"><span class="pk-cr-av">🤵</span><span class="pk-bubble">${esc(crMsg || '')}</span></div>
    <div class="pk-table"><div class="pk-felt">
      <div class="pk-center">${board}${playing ? `<div class="pk-pot">Bote ${pkChipStack(pot)}</div>` : '<div class="pk-logo">LA RONDA<br><small>POKER CLUB</small></div>'}</div>
      ${empty}${seatHtml}
    </div></div>`;
  // controles
  let ctrl = '';
  if (pk.err && pkErrMsg(pk.err).includes('reglas')) ctrl += `<div class="warn">${esc(pkErrMsg(pk.err))}</div>`;
  if (!seated){ ctrl += saldo() < PK_MIN ? `<p class="pk-wait">Para sentarte hacen falta ${PK_MIN} monedas.</p>${ecoFia() ? `<div class="cbtns"><button class="cbtn" id="pkFia">Pedir ${ECO.fia} fiadas</button></div>` : ''}` : `<div class="ap"><div class="ap-f" role="group" aria-label="Con cuánto te sientas">${PK_MESA.map(a => `<button data-pone="${a}" aria-pressed="${a === (pk.pone || 100)}" ${a > saldo() && a > 50 ? 'disabled' : ''}>${MON_I}${a}</button>`).join('')}</div></div><div class="cbtns"><button class="cbtn" id="pkSit">Sentarme con ${pkPone()}</button></div>`; }
  else {
    const myChips = st?.chips?.[me] ?? 0;
    if (inHand && st.phase !== 'showdown'){
      const mine = st.hole[me] || [], toCall = Math.max(0, st.currentBet - st.bets[me]);
      const myTurn = st.toAct === me && !st.folded[me] && !st.allin[me];
      const waiting = pk.mySeat && (pk.mySeat.seq || 0) > (st.seen?.[me] || 0);
      const stack = st.chips[me], maxTo = st.bets[me] + stack;
      const minTo = Math.min(maxTo, st.currentBet + st.minRaise), halfPot = Math.min(maxTo, st.currentBet + Math.max(st.minRaise, Math.ceil(pot / 2)));
      ctrl += `<div class="pk-me"><div class="pk-hand">${mine.map(c => pkCard(c, {cls:'lg'})).join('')}</div>
        <div class="pk-info"><b>${st.folded[me] ? 'Te has retirado' : esc(pkHint([...mine, ...st.board]))}</b><span>${stack} fichas${toCall && !st.folded[me] ? ` · para igualar: ${Math.min(toCall, stack)}` : ''}</span></div></div>`;
      if (myTurn && !waiting){
        ctrl += `<div class="pk-turn">Te toca</div><div class="pk-acts">
          <button class="cbtn ghost" data-pk="fold">Retirarme</button>
          ${toCall <= 0 ? `<button class="cbtn" data-pk="check">Pasar</button>` : `<button class="cbtn" data-pk="call">${toCall >= stack ? 'Igualar con todo' : `Igualar ${toCall}`}</button>`}
          ${maxTo > st.currentBet ? `${minTo < maxTo ? `<button class="cbtn alt" data-pk="raise" data-to="${minTo}">${st.currentBet ? `Subir a ${minTo}` : `Apostar ${minTo}`}</button>` : ''}
          ${halfPot > minTo && halfPot < maxTo ? `<button class="cbtn alt" data-pk="raise" data-to="${halfPot}">${st.currentBet ? `Subir a ${halfPot}` : `Apostar ${halfPot}`}</button>` : ''}
          <button class="cbtn alt" data-pk="allin">All-in (${maxTo})</button>` : ''}</div>`;
      } else if (waiting) ctrl += `<p class="pk-wait">El croupier está apuntando tu jugada…</p>`;
      else if (!st.folded[me]) ctrl += `<p class="pk-wait">Esperando a ${esc(pkNm(st.toAct))}…</p>`;
    } else if (st && st.phase === 'showdown') ctrl += `<p class="pk-wait">${pkIsLeader() ? 'La siguiente mano se reparte en unos segundos.' : 'Esperando a la siguiente mano…'}</p>`;
    if (pkIsLeader() && st.phase === 'lobby') ctrl += `<div class="cbtns"><button class="cbtn" id="pkStart" ${seats.length < 2 ? 'disabled' : ''}>Iniciar partida</button></div>`;
    else if (st?.phase === 'lobby') ctrl += `<p class="pk-wait">Esperando a que ${esc(pkNm(st.leader))} inicie la partida.</p>`;
    if (!leaderAlive || !st) ctrl += `<div class="cbtns"><button class="cbtn" id="pkTake">Tomar el mando de la mesa</button></div>`;
    if (myChips <= 0 && !(inHand && st.phase !== 'showdown')) { const pide = (pk.mySeat?.rebuySeq || 0) > (st?.rebuySeen?.[me] || 0), q = pkPone(); ctrl += pide ? '<p class="pk-wait">El croupier te está dando las fichas…</p>' : q >= PK_MIN ? `<div class="cbtns"><button class="cbtn" id="pkRebuy">Meter ${q} monedas más</button></div>` : '<p class="pk-wait">Te has quedado sin monedas. Levántate y vuelve con más.</p>'; }
    ctrl += `<div class="cbtns"><button class="seg" id="pkStand">Levantarme de la mesa</button></div>`;
  }
  const chips = st?.chips ? Object.entries(st.chips).filter(([pid]) => person(pid) && ids.includes(pid)).sort((a, b) => b[1] - a[1]) : [];
  const table = chips.length ? `<div class="pk-rank"><span class="hand-l">Fichas de la cuadrilla</span>${chips.map(([pid, c], i) => `<div><span>${i + 1}. ${av(person(pid))} ${esc(pkNm(pid))}${st.rebuys?.[pid] ? ` <small>(${st.rebuys[pid]} recompra${st.rebuys[pid] > 1 ? 's' : ''})</small>` : ''}</span><b>${c}</b></div>`).join('')}</div>` : '';
  const log = st?.log?.length && !emptyTable ? `<details class="pk-log"><summary>Lo que ha pasado</summary>${[...st.log].reverse().map(l => `<div>${esc(l)}</div>`).join('')}</details>` : '';
  body.innerHTML = felt + ctrl + table + log;
  if (st){ pkSeen = {hand:st.hand, board:st.board?.length || 0}; }
  // aviso de turno
  if (st && st.toAct === me && pk.lastTurn !== `${st.hand}-${st.phase}-${st.currentBet}`){ pk.lastTurn = `${st.hand}-${st.phase}-${st.currentBet}`; try { navigator.vibrate && navigator.vibrate([30, 40, 30]); } catch(e){} }
  const on = (id, fn) => { const e = document.getElementById(id); if (e) e.onclick = fn; };
  on('pkSit', pkSit); on('pkStand', pkStand); on('pkStart', pkStart); on('pkTake', pkTakeOver);
  on('pkRebuy', () => { if (!canWrite(true)) return; pkWriteSeat({rebuySeq:pkRebuyFloor() + 1, q:pkPone(), entra:false}); pkEngineTick(); pkPaint(); }); on('pkFia', () => { ecoPide(); pkPaint(); }); body.querySelectorAll('[data-pone]').forEach(b => b.onclick = () => { pk.pone = Number(b.dataset.pone); pkPaint(); });
  body.querySelectorAll('[data-pk]').forEach(b => b.onclick = () => pkAct(b.dataset.pk, Number(b.dataset.to || 0)));
}

/* ---- Tragaperras pirata: El Tesoro Maldito ----
   5 rodillos de 41 posiciones, 3 filas visibles y 5 líneas de pago.
   Paga con 3, 4 o 5 iguales seguidos desde la izquierda; la bandera pirata sustituye a todo menos al cofre.
   Calculado: devuelve el 95,8 % (RTP), hay premio en el 23 % de las tiradas,
   5 cofres sale 1 entre 95.355 y, de esas, un 9,5 % son de oro: 1 entre 1.000.000 y pagan el triple. */
const SL_SYM = {
  loro:    {n:'Loro', pay:[1, 4, 10]},
  ancla:   {n:'Ancla', pay:[2, 5, 12]},
  ron:     {n:'Ron',            pay:[2, 6, 15]},
  brujula: {n:'Brújula', pay:[3, 8, 25]},
  mapa:    {n:'Mapa', pay:[4, 12, 40]},
  calavera:{n:'Calavera', pay:[5, 20, 100]},
  wild:    {n:'Bandera pirata', pay:[10, 50, 500]},
  cofre:   {n:'Cofre',          pay:[20, 200, 1000]}
};
const SL_COMP = {loro:9, ancla:8, ron:7, brujula:5, mapa:4, calavera:3, wild:2, cofre:3};
const SL_ODDS5 = {loro:144, ancla:232, ron:393, brujula:1388, mapa:3017, calavera:7492, wild:724101, cofre:105410};
const SL_LINES = [[1,1,1,1,1], [0,0,0,0,0], [2,2,2,2,2], [0,1,2,1,0], [2,1,0,1,2]];
const SL_LCOL = ['#FFD54A', '#FF6B6B', '#5BC0EB', '#9BE564', '#C77DFF'];
const SL_GOLD = 0.095355, SL_BETS = [2, 5, 10, 20];
const SL_STRIPS = (() => {
  let a = 20261004;
  const rnd = () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const base = Object.entries(SL_COMP).flatMap(([k, n]) => Array(n).fill(k));
  return [0, 1, 2, 3, 4].map(() => { const s = base.slice(); for (let i = s.length - 1; i > 0; i--){ const j = Math.floor(rnd() * (i + 1)); [s[i], s[j]] = [s[j], s[i]]; } return s; });
})();
const SL_L = SL_STRIPS[0].length;
const slRand = n => { try { const u = new Uint32Array(1); crypto.getRandomValues(u); return u[0] % n; } catch(e){ return Math.floor(Math.random() * n); } };
let sl = {w:null, bet:5, spinning:false, grid:null, shown:null, tip:0};
pk.slots = {};

// slots/<símbolo>.webp y su versión movida (-m), que es la que se ve mientras gira el rodillo
const slSrc = (s, gold, mov) => `slots/${gold && s === 'cofre' ? 'cofre-oro' : s}${mov ? '-m' : ''}.webp`;
const slTile = (s, gold, mov) => `<div class="sl-t s-${s}${gold ? ' gold' : ''}"><img src="${slSrc(s, gold, mov)}" alt="" draggable="false" decoding="sync"></div>`;
// Perla, la reina del barco. Asoma por detrás de la máquina y reacciona a cada tirada
const SL_CAPTAIN = '<span class="sl-capt" aria-hidden="true"><span><img src="slots/perla.webp" alt="" draggable="false"></span><i></i></span>';
function slPerla(que){
  const e = document.querySelector('.sl-capt>span'); if (!e || RM || !e.animate) return; e.getAnimations().forEach(a => a.cancel());
  const K = {gira:[[{transform:'none'}, {transform:'rotate(-3deg) translateX(-2%)', offset:.3}, {transform:'rotate(-2deg)', offset:.75}, {transform:'none'}], 1500],
    gana:[[{transform:'none'}, {transform:'translateY(3%) scale(1.03,.96)', offset:.14}, {transform:'translateY(-8%) scale(.98,1.04) rotate(2deg)', offset:.36}, {transform:'translateY(1%) scale(1.02,.98)', offset:.56}, {transform:'translateY(-3%) rotate(-1.5deg)', offset:.74}, {transform:'none'}], 900],
    pierde:[[{transform:'none'}, {transform:'rotate(2.5deg)', offset:.25}, {transform:'rotate(-2.5deg)', offset:.5}, {transform:'rotate(1.5deg)', offset:.75}, {transform:'none'}], 720]}[que];
  e.animate(K[0], {duration:K[1], easing:'ease-in-out'});
}

/* lógica pura de la máquina */
function slLine(c){
  let best = null, n = 0;
  while (n < 5 && c[n] === 'cofre') n++;
  if (n >= 3) best = {s:'cofre', n, m:SL_SYM.cofre.pay[n - 3]};
  for (const s of Object.keys(SL_SYM)){
    if (s === 'cofre') continue;
    let k = 0; while (k < 5 && (c[k] === s || (c[k] === 'wild' && s !== 'wild'))) k++;
    if (k >= 3){ const m = SL_SYM[s].pay[k - 3]; if (!best || m > best.m) best = {s, n:k, m}; }
  }
  return best;
}
function slSpinResult(){
  const stops = [0, 1, 2, 3, 4].map(() => slRand(SL_L));
  const grid = stops.map((st, r) => [0, 1, 2].map(row => SL_STRIPS[r][(st + row) % SL_L]));
  const wins = [];
  SL_LINES.forEach((ln, i) => { const w = slLine(ln.map((row, r) => grid[r][row])); if (w) wins.push({...w, line:i}); });
  const jack = wins.some(w => w.s === 'cofre' && w.n === 5);
  const gold = jack && slRand(1e6) < SL_GOLD * 1e6;
  if (gold) wins.forEach(w => { if (w.s === 'cofre' && w.n === 5){ w.m *= 3; w.gold = true; } });
  return {grid, wins, jack, gold, mult:wins.reduce((a, w) => a + w.m, 0)};
}

/* monedero (va en la colección del casino, doc slot_<id>) */
const slDefault = () => ({who:me, spins:0, best:0, jackpots:0, golds:0, ts:0});
function slWallet(){
  const remote = pk.slots[me];
  if (sl.w && sl.w.who === me && (!remote || (remote.ts || 0) <= (sl.w.ts || 0))) return sl.w;
  return remote ? {...slDefault(), ...remote} : slDefault();
}
function slSave(w){
  w.ts = Date.now(); w.who = me; sl.w = w; pk.slots[me] = w;
  return db.collection('poker').doc('slot_' + me).set(JSON.parse(JSON.stringify(w))).catch(e => toast(pkErrMsg(e)));
}

/* interfaz */
const SL_IDLE = [
  '¡A bordo, grumete! Soy Perla. Elige apuesta y tira.',
  'La bandera pirata vale por cualquier símbolo menos por el cofre.',
  '5 cofres es el gran botín: 1000 veces lo que apuestes. Y si salen de oro, el triple. Pasa 1 vez entre un millón.',
  'Esta máquina devuelve 96 de cada 100 monedas… a la larga. A la corta, que te lo cuente la suerte.'
];
const SL_LOSE = ['Nada. El mar da y el mar quita.', 'Ni una gaviota. Otra vez.', 'Agua salada y poco más.', 'Los piratas no se rinden. Bueno, a veces sí.', 'Casi… casi… no.', 'La bandera pirata sustituye a todo menos al cofre. Recuérdalo.', 'Ni el loro se ha inmutado.'];
const slFmt = n => Number(n).toLocaleString('es-ES');
function slSay(t){ const b = document.getElementById('slMsg'); if (!b) return; b.textContent = t; b.style.animation = 'none'; void b.offsetWidth; b.style.animation = ''; }
function mountSlots(){
  Object.keys(SL_SYM).forEach(s => { new Image().src = slSrc(s, false, true); }); // las movidas, listas antes de la primera tirada
  pkSubscribe();
  const box = $('#casGame');
  if (!sl.grid) sl.grid = [0, 1, 2, 3, 4].map(r => { const st = slRand(SL_L); return [0, 1, 2].map(row => SL_STRIPS[r][(st + row) % SL_L]); });
  box.innerHTML = `<div class="ctable sl-wrap" id="slRoot">
    <h3>Tragaperras</h3><p class="crule">Tira con tus monedas. Tres o más iguales seguidos desde la izquierda en una línea, y cobras.</p>
    <div class="pk-croupier sl-capbox">${SL_CAPTAIN}<span class="pk-bubble" id="slMsg">${esc(SL_IDLE[0])}</span></div>
    <div class="sl-machine">
      <div class="sl-cab">
        <div class="sl-bulbs" aria-hidden="true">${'<i></i>'.repeat(14)}</div>
        <div class="sl-title" aria-label="El Tesoro Maldito"><span>EL TESORO</span><b>MALDITO</b></div>
        <div class="sl-win" id="slWin" aria-live="polite"><span>Elige apuesta y tira</span></div>
        <div class="sl-window">
          <div class="sl-reels" id="slReels">${sl.grid.map(col => `<div class="sl-reel"><div class="sl-strip">${col.map(s => slTile(s)).join('')}</div></div>`).join('')}</div>
          <svg class="sl-lines" id="slLines" viewBox="0 0 500 300" preserveAspectRatio="none" aria-hidden="true"></svg>
          <div class="sl-pay" aria-hidden="true"><i style="top:50%"></i></div>
        </div>
        <div class="sl-panel">
          <div class="sl-stat"><small>Monedas</small><b id="slChips">${slFmt(saldo())}</b></div>
          <div class="sl-bets" role="group" aria-label="Apuesta">${SL_BETS.map(b => `<button class="sl-bet" data-bet="${b}" aria-pressed="${sl.bet === b}">${b}</button>`).join('')}</div>
          <div class="sl-stat"><small>Apuesta</small><b id="slBetV">${sl.bet}</b></div>
        </div>
        <button class="sl-spin" id="slSpin"><span>¡TIRAR!</span></button>
      </div>
      <button class="sl-lever" id="slLever" aria-label="Tirar de la palanca"><i></i><b></b></button>
    </div>
    <div id="slExtra"></div>
    <details class="pk-log sl-table"><summary>Premios y probabilidades</summary>
      <div class="sl-pt"><div class="sl-pth"><span></span><span>×3</span><span>×4</span><span>×5</span><span>5 seguidos</span></div>
      ${Object.keys(SL_SYM).slice().reverse().map(s => `<div class="sl-ptr"><span class="sl-pti">${slTile(s)}</span>${SL_SYM[s].pay.map(m => `<b>${m}</b>`).join('')}<small>1 entre ${slFmt(SL_ODDS5[s])}</small></div>`).join('')}
      <div class="sl-ptr gold"><span class="sl-pti">${slTile('cofre', true)}</span><b style="grid-column:span 3">5 de oro: ${slFmt(SL_SYM.cofre.pay[2] * 3)}</b><small>1 entre 1.000.000</small></div></div>
      <div class="sl-note">Los premios son veces tu apuesta y se suman si ganas en varias líneas. Hay premio más o menos en 1 de cada 4 tiradas, y a la larga la máquina devuelve el 96&nbsp;% de lo apostado, como las de verdad.</div>
      <div class="sl-lmap">${SL_LINES.map((ln, i) => `<svg viewBox="0 0 50 30" aria-label="Línea ${i + 1}"><rect width="50" height="30" rx="3" fill="rgba(0,0,0,.35)"/><polyline points="${ln.map((row, r) => `${5 + r * 10},${5 + row * 10}`).join(' ')}" fill="none" stroke="${SL_LCOL[i]}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`).join('')}</div>
    </details>
  </div>`;
  box.querySelectorAll('[data-bet]').forEach(b => b.onclick = () => { if (sl.spinning) return; sl.bet = Number(b.dataset.bet); slPaintSide(); });
  $('#slSpin').onclick = slSpin; $('#slLever').onclick = slSpin;
  slPaintSide();
}
function slPaintSide(){
  if (!document.getElementById('slRoot')) return;
  const chips = saldo();
  $('#slChips').textContent = slFmt(chips);
  $('#slBetV').textContent = sl.bet;
  document.querySelectorAll('.sl-bet').forEach(b => { const v = Number(b.dataset.bet); b.setAttribute('aria-pressed', v === sl.bet); b.disabled = sl.spinning || v > chips; });
  $('#slSpin').disabled = sl.spinning || chips < sl.bet;
  const broke = !sl.spinning && ecoFia();
  const rich = people.filter(p => pk.slots[p.id]).map(p => ({...pk.slots[p.id], who:p.id, chips:saldo(p.id)})).sort((a, b) => b.chips - a.chips).slice(0, 5);
  const ex = document.getElementById('slExtra'); if (!ex) return;
  ex.innerHTML = `${broke ? `<div class="cbtns"><button class="cbtn" id="slLoan">Que me fíe la reina (+${ECO.fia})</button></div>` : ''}
    ${!sl.spinning && !broke && chips < sl.bet ? `<p class="pk-wait">No te llega para ${sl.bet}. Baja la apuesta.</p>` : ''}
    ${rich.length ? `<div class="pk-rank"><span class="hand-l">Los más ricos del barco</span>${rich.map((x, i) => `<div><span>${i + 1}. ${av(person(x.who))} ${esc(person(x.who)?.name || '¿?')}${x.golds ? ' <small>🏆 oro</small>' : x.jackpots ? ' <small>🏆 botín</small>' : ''}</span><b>${slFmt(x.chips)}</b></div>`).join('')}</div>` : ''}`;
  const loan = document.getElementById('slLoan');
  if (loan) loan.onclick = () => { ecoPide(); slSay('Toma, grumete. Una reina siempre es generosa… una vez por semana.'); slPaintSide(); };
}
function slSpin(){
  if (sl.spinning || !document.getElementById('slRoot')) return;
  if (!canWrite()) return;
  const w = slWallet(), bet = sl.bet;
  if (saldo() < bet){ toast('No te llegan las monedas para esa apuesta.'); return; }
  const res = slSpinResult(), win = res.mult * bet;
  const nw = {...w, spins:(w.spins || 0) + 1, best:Math.max(w.best || 0, win), jackpots:(w.jackpots || 0) + (res.jack ? 1 : 0), golds:(w.golds || 0) + (res.gold ? 1 : 0)};
  sl.spinning = true;
  ecoTapa(bet, win);   // se guarda ya, por si cierras la app a mitad de tirada
  if (win > (w.best || 0) || res.jack || nw.spins % 10 === 1) slSave(nw); else { nw.ts = Date.now(); sl.w = pk.slots[me] = nw; } // las marcas, de vez en cuando
  slPaintSide();
  $('#slLines').innerHTML = ''; $('#slWin').innerHTML = '<span>¡Rodando…!</span>'; $('#slReels').classList.remove('gana'); document.querySelector('.sl-big')?.remove();
  const lev = $('#slLever'); lev.classList.remove('pull'); void lev.offsetWidth; lev.classList.add('pull');
  try { navigator.vibrate && navigator.vibrate(20); } catch(e){}
  slPerla('gira'); slAnimate(res, () => slShow(res, win, nw));
}
function slTension(grid){
  // cuántos cofres seguidos desde la izquierda en la mejor línea (para alargar los últimos rodillos)
  return Math.max(...SL_LINES.map(ln => { let n = 0; while (n < 5 && grid[n][ln[n]] === 'cofre') n++; return n; }));
}
function slAnimate(res, done){
  const reels = [...document.querySelectorAll('#slReels .sl-reel')];
  const tens = slTension(res.grid); let left = reels.length, extra = 0;
  reels.forEach((reel, r) => {
    const strip = reel.querySelector('.sl-strip');
    const H = reel.clientWidth;
    const slow = tens >= 2 && r >= tens && r <= 4;
    if (slow) extra += 650;
    const dur = 1050 + r * 300 + extra, fin = slow ? 1250 : 330, seg = slow ? 8 : 2; // fin: lo que tarda en frenar; seg: cuántos símbolos pasan frenando
    const N = Math.max(8, Math.round((dur - fin) / 1000 * 21)) + seg;
    holdAnim(dur + 900); // que nada repinte (y corte el giro) hasta que paren
    const fill = Array.from({length:N}, () => SL_STRIPS[r][slRand(SL_L)]);
    strip.innerHTML = [...res.grid[r], ...fill, ...sl.grid[r]].map((s, i) => slTile(s, false, i > seg + 3 && i < N + 3)).join(''); // los últimos en pasar ya van nítidos
    strip.style.transition = 'none'; strip.style.transform = 'translateY(0)';
    // coge impulso hacia atrás, gira a tope y se clava con un rebote
    const y = k => ({transform:`translateY(${(-k * H).toFixed(1)}px)`}), a = N + 3;
    if (strip.animate && !RM) strip.animate([{...y(a), easing:'ease-out'}, {...y(a + .22), offset:90 / dur, easing:'cubic-bezier(.5,0,1,1)'}, {...y(a - 1.4), offset:210 / dur, easing:'linear'}, {...y(seg), offset:1 - fin / dur, easing:slow ? 'cubic-bezier(.12,.62,.3,1)' : 'cubic-bezier(.2,.6,.4,1)'}, {...y(-.13), offset:1 - 120 / dur, easing:'ease-in-out'}, y(0)], {duration:dur});
    reel.classList.add('spin'); reel.style.setProperty('--sd', dur + 'ms');
    if (slow) setTimeout(() => reel.classList.add('tense'), Math.max(0, dur - 1100));
    setTimeout(() => {
      if (!document.contains(strip)) { if (--left === 0) done(); return; }
      reel.classList.remove('spin', 'tense');
      strip.style.transition = 'none'; strip.style.transform = 'translateY(0)';
      strip.innerHTML = res.grid[r].map(s => slTile(s)).join('');
      reel.classList.remove('land'); void reel.offsetWidth; reel.classList.add('land');
      try { navigator.vibrate && navigator.vibrate(8); } catch(e){}
      if (--left === 0) done();
    }, dur + 20);
  });
}
function slShow(res, win, nw){
  sl.grid = res.grid; sl.spinning = false; if (win) ecoDestapa(win, document.querySelector('.sl-window'));
  if (!document.getElementById('slRoot')) return;
  const reels = [...document.querySelectorAll('#slReels .sl-reel')];
  if (res.gold){
    // los cofres de la línea ganadora se vuelven de oro
    res.wins.filter(w => w.gold).forEach(w => SL_LINES[w.line].forEach((row, r) => { const t = reels[r].querySelectorAll('.sl-t')[row]; if (t) t.outerHTML = slTile('cofre', true).replace('sl-t ', 'sl-t turn '); }));
  }
  res.wins.forEach(w => SL_LINES[w.line].forEach((row, r) => { if (r < w.n) reels[r].querySelectorAll('.sl-t')[row]?.classList.add('hit'); }));
  $('#slLines').innerHTML = res.wins.map((w, k) => `<polyline style="animation-delay:${k * 160}ms" points="${SL_LINES[w.line].map((row, r) => `${50 + r * 100},${50 + row * 100}`).join(' ')}" fill="none" stroke="${SL_LCOL[w.line]}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>`).join('');
  if (res.wins.length) $('#slReels').classList.add('gana');
  slPerla(win ? 'gana' : 'pierde');
  const winEl = $('#slWin');
  if (win){
    winEl.innerHTML = `<b class="pop">+<span id="slCount">0</span></b><small>${res.wins.length > 1 ? `${res.wins.length} líneas` : `${res.wins[0].n} × ${SL_SYM[res.wins[0].s].n}`}</small>`;
    const el = $('#slCount'), t0 = performance.now(), dur = Math.min(2200, 500 + win * 6);
    const step = t => { if (!document.contains(el)) return; const k = Math.min(1, (t - t0) / dur); el.textContent = slFmt(Math.round(win * (1 - Math.pow(1 - k, 3)))); if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  } else winEl.innerHTML = '<span>Sin premio</span>';
  const best = res.wins.slice().sort((a, b) => b.m - a.m)[0];
  if (res.gold){ slSay(`¡¡EL TESORO MALDITO!! Cinco cofres de oro. Esto pasa una vez entre un millón y te ha pasado a ti. +${slFmt(win)} monedas.`); slParty(win, true); }
  else if (res.jack){ slSay(`¡EL GRAN BOTÍN! Cinco cofres, ${slFmt(win)} monedas. Que nadie toque a este pirata.`); slParty(win, false); }
  else if (res.mult >= 20){ slSay(`¡Por mis tacones! ${slFmt(win)} monedas con ${best.n} × ${SL_SYM[best.s].n}. Eso sí es navegar.`); slCoins(18); slBig(best); }
  else if (res.mult >= 5){ slSay(rand([`¡Buena pesca! +${slFmt(win)}.`, `Eso ya es un botín decente: +${slFmt(win)}.`, `El loro aplaude: +${slFmt(win)}.`])); slCoins(8); }
  else if (win){ slSay(rand([`Algo es algo: +${slFmt(win)}.`, `Unas monedas para el ron: +${slFmt(win)}.`, win === sl.bet ? 'Recuperas lo apostado. Ni pierdes ni ganas.' : `+${slFmt(win)}. Poco a poco se llena el cofre.`])); }
  else { sl.tip = (sl.tip + 1) % 7; slSay(sl.tip % 3 === 2 ? SL_IDLE[1 + (sl.tip % SL_IDLE.length) % 3] : rand(SL_LOSE)); }
  if (res.mult >= 5 || res.jack) try { navigator.vibrate && navigator.vibrate(res.jack ? [60, 40, 60, 40, 120] : [30, 30, 30]); } catch(e){}
  slPaintSide();
}
// premio gordo: el símbolo sale de los rodillos y se planta delante
function slBig(w){
  const c = document.querySelector('.sl-window'); if (!c || RM) return;
  const o = document.createElement('div'); o.className = 'sl-big'; o.setAttribute('aria-hidden', 'true'); o.innerHTML = `<i></i><img src="${slSrc(w.s)}" alt=""><b>${w.n} × ${SL_SYM[w.s].n}</b>`; c.appendChild(o);
  const [r, im, b] = o.children, sale = 'cubic-bezier(.5,0,.9,.5)';
  o.animate([{opacity:0}, {opacity:1, offset:.1}, {opacity:1, offset:.86}, {opacity:0}], {duration:2300, fill:'forwards'}).onfinish = () => o.remove(); setTimeout(() => o.remove(), 2600);
  r.animate([{transform:'scale(.2) rotate(-50deg)'}, {transform:'scale(1) rotate(0)', offset:.25}, {transform:'scale(1.05) rotate(24deg)'}], {duration:2300, easing:'ease-out'});
  im.animate([{transform:'scale(.15) rotate(-35deg)'}, {transform:'scale(1.22) rotate(7deg)', offset:.17}, {transform:'scale(.93) rotate(-3deg)', offset:.27}, {transform:'scale(1.02)', offset:.36}, {transform:'scale(1.08) rotate(3deg)', offset:.86, easing:sale}, {transform:'scale(.4)'}], {duration:2300, easing:'ease-in-out'});
  b.animate([{transform:'translateY(60%)', opacity:0}, {transform:'none', opacity:1}], {duration:300, delay:330, easing:EASE, fill:'backwards'});
}
function slCoins(n){
  const cab = document.querySelector('.sl-cab'); if (!cab) return;
  const wrap = document.createElement('div'); wrap.className = 'sl-coins';
  wrap.innerHTML = Array.from({length:n}, () => `<i style="left:${5 + Math.random() * 90}%;animation-delay:${Math.random() * 500}ms;animation-duration:${1100 + Math.random() * 700}ms">🪙</i>`).join('');
  cab.appendChild(wrap); setTimeout(() => wrap.remove(), 2600);
}
function slParty(win, gold){
  const o = document.createElement('div'); o.className = 'sl-jack' + (gold ? ' gold' : ''); o.setAttribute('role', 'alert');
  o.innerHTML = `<div class="sl-jbox"><img src="slots/botin.webp" alt=""><b>${gold ? 'TESORO DE ORO' : '¡EL GRAN BOTÍN!'}</b><span>+${slFmt(win)} monedas</span><small>${gold ? '1 entre 1.000.000' : 'Cinco cofres'}</small></div>${Array.from({length:40}, () => `<i style="left:${Math.random() * 100}%;animation-delay:${Math.random() * 1600}ms;animation-duration:${1600 + Math.random() * 1400}ms">${gold ? rand(['🪙', '✨', '💰']) : '🪙'}</i>`).join('')}`;
  document.body.appendChild(o);
  const close = () => o.remove(); o.onclick = close; setTimeout(close, gold ? 7000 : 5000);
}

/* ---- Ajedrez: reglas completas ----
   Tablero de 64 casillas (0 = a8 … 63 = h1). Piezas: PNBRQK blancas, pnbrqk negras.
   Incluye enroque, al paso, coronación, jaque mate, ahogado, material insuficiente,
   regla de los 50 movimientos y triple repetición. */
const CH_START = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
const chFile = i => i & 7, chRank = i => 7 - (i >> 3);           // rango 0 = fila 1
const chSqName = i => 'abcdefgh'[chFile(i)] + (chRank(i) + 1);
const chSqIdx = s => (8 - Number(s[1])) * 8 + 'abcdefgh'.indexOf(s[0]);
const chIsW = p => p && p === p.toUpperCase();
const chColor = p => p ? (chIsW(p) ? 'w' : 'b') : null;
function chParse(fen){
  const [pos, turn, castle, ep, half, full] = fen.split(' ');
  const b = []; pos.split('/').forEach(row => { for (const c of row){ if (/\d/.test(c)) for (let k = 0; k < +c; k++) b.push(null); else b.push(c); } });
  return {b, turn, castle:castle === '-' ? '' : castle, ep:ep === '-' ? -1 : chSqIdx(ep), half:+half || 0, full:+full || 1};
}
function chFen(s){
  let out = '';
  for (let r = 0; r < 8; r++){
    let e = 0;
    for (let f = 0; f < 8; f++){ const p = s.b[r * 8 + f]; if (!p) e++; else { if (e){ out += e; e = 0; } out += p; } }
    if (e) out += e; if (r < 7) out += '/';
  }
  return `${out} ${s.turn} ${s.castle || '-'} ${s.ep >= 0 ? chSqName(s.ep) : '-'} ${s.half} ${s.full}`;
}
const CH_N = [[1,2],[2,1],[2,-1],[1,-2],[-1,-2],[-2,-1],[-2,1],[-1,2]];
const CH_K = [[1,0],[1,1],[0,1],[-1,1],[-1,0],[-1,-1],[0,-1],[1,-1]];
const CH_DIAG = [[1,1],[1,-1],[-1,1],[-1,-1]], CH_ORTH = [[1,0],[-1,0],[0,1],[0,-1]];
// ¿está la casilla sq atacada por el color "by"?
function chAttacked(b, sq, by){
  const f = chFile(sq), r = chRank(sq);
  const at = (ff, rr) => (ff < 0 || ff > 7 || rr < 0 || rr > 7) ? undefined : b[(7 - rr) * 8 + ff];
  const own = p => p && chColor(p) === by;
  // peones
  const pr = by === 'w' ? r - 1 : r + 1, pp = by === 'w' ? 'P' : 'p';
  if (at(f - 1, pr) === pp || at(f + 1, pr) === pp) return true;
  for (const [df, dr] of CH_N){ const p = at(f + df, r + dr); if (own(p) && p.toLowerCase() === 'n') return true; }
  for (const [df, dr] of CH_K){ const p = at(f + df, r + dr); if (own(p) && p.toLowerCase() === 'k') return true; }
  for (const [dirs, kinds] of [[CH_DIAG, 'bq'], [CH_ORTH, 'rq']]){
    for (const [df, dr] of dirs){
      let ff = f + df, rr = r + dr;
      while (ff >= 0 && ff < 8 && rr >= 0 && rr < 8){
        const p = b[(7 - rr) * 8 + ff];
        if (p){ if (own(p) && kinds.includes(p.toLowerCase())) return true; break; }
        ff += df; rr += dr;
      }
    }
  }
  return false;
}
const chKingSq = (b, c) => b.indexOf(c === 'w' ? 'K' : 'k');
const chInCheck = s => chAttacked(s.b, chKingSq(s.b, s.turn), s.turn === 'w' ? 'b' : 'w');
function chPseudo(s){
  const {b, turn} = s, moves = [], opp = turn === 'w' ? 'b' : 'w';
  const add = (from, to, extra = {}) => moves.push({from, to, piece:b[from], cap:b[to] || null, ...extra});
  for (let i = 0; i < 64; i++){
    const p = b[i]; if (!p || chColor(p) !== turn) continue;
    const f = chFile(i), r = chRank(i), t = p.toLowerCase();
    const idx = (ff, rr) => (ff < 0 || ff > 7 || rr < 0 || rr > 7) ? -1 : (7 - rr) * 8 + ff;
    if (t === 'p'){
      const dir = turn === 'w' ? 1 : -1, start = turn === 'w' ? 1 : 6, last = turn === 'w' ? 7 : 0;
      const pushP = (to, extra) => { if (chRank(to) === last) for (const pr of 'qrbn') add(i, to, {...extra, promo:turn === 'w' ? pr.toUpperCase() : pr}); else add(i, to, extra); };
      const one = idx(f, r + dir);
      if (one >= 0 && !b[one]){
        pushP(one, {});
        const two = idx(f, r + 2 * dir);
        if (r === start && !b[two]) add(i, two, {dbl:true});
      }
      for (const df of [-1, 1]){
        const to = idx(f + df, r + dir); if (to < 0) continue;
        if (b[to] && chColor(b[to]) === opp) pushP(to, {});
        else if (to === s.ep) add(i, to, {ep:true, cap:turn === 'w' ? 'p' : 'P'});
      }
    } else if (t === 'n' || t === 'k'){
      for (const [df, dr] of (t === 'n' ? CH_N : CH_K)){ const to = idx(f + df, r + dr); if (to >= 0 && (!b[to] || chColor(b[to]) === opp)) add(i, to); }
      if (t === 'k'){
        const home = turn === 'w' ? 60 : 4, cr = s.castle;
        if (i === home && !chAttacked(b, i, opp)){
          const K = turn === 'w' ? 'K' : 'k', Q = turn === 'w' ? 'Q' : 'q', R = turn === 'w' ? 'R' : 'r';
          if (cr.includes(K) && b[home + 3] === R && !b[home + 1] && !b[home + 2] && !chAttacked(b, home + 1, opp) && !chAttacked(b, home + 2, opp)) add(i, home + 2, {castle:'k'});
          if (cr.includes(Q) && b[home - 4] === R && !b[home - 1] && !b[home - 2] && !b[home - 3] && !chAttacked(b, home - 1, opp) && !chAttacked(b, home - 2, opp)) add(i, home - 2, {castle:'q'});
        }
      }
    } else {
      const dirs = t === 'b' ? CH_DIAG : t === 'r' ? CH_ORTH : [...CH_DIAG, ...CH_ORTH];
      for (const [df, dr] of dirs){
        let ff = f + df, rr = r + dr;
        while (ff >= 0 && ff < 8 && rr >= 0 && rr < 8){
          const to = (7 - rr) * 8 + ff;
          if (!b[to]) add(i, to); else { if (chColor(b[to]) === opp) add(i, to); break; }
          ff += df; rr += dr;
        }
      }
    }
  }
  return moves;
}
function chApply(s, m){
  const b = s.b.slice(), turn = s.turn, opp = turn === 'w' ? 'b' : 'w';
  b[m.to] = m.promo || b[m.from]; b[m.from] = null;
  if (m.ep) b[m.to + (turn === 'w' ? 8 : -8)] = null;
  if (m.castle === 'k'){ b[m.to - 1] = b[m.to + 1]; b[m.to + 1] = null; }
  if (m.castle === 'q'){ b[m.to + 1] = b[m.to - 2]; b[m.to - 2] = null; }
  let castle = s.castle;
  const strip = (sq, ch) => { if (m.from === sq || m.to === sq) castle = castle.replace(ch, ''); };
  if (m.piece === 'K') castle = castle.replace('K', '').replace('Q', '');
  if (m.piece === 'k') castle = castle.replace('k', '').replace('q', '');
  strip(63, 'K'); strip(56, 'Q'); strip(7, 'k'); strip(0, 'q');
  const pawn = m.piece.toLowerCase() === 'p';
  return {b, turn:opp, castle, ep:m.dbl ? (m.from + m.to) / 2 : -1, half:(pawn || m.cap) ? 0 : s.half + 1, full:s.full + (turn === 'b' ? 1 : 0)};
}
function chLegal(s){
  return chPseudo(s).filter(m => { const n = chApply(s, m); return !chAttacked(n.b, chKingSq(n.b, s.turn), n.turn); });
}
function chSan(s, m, legal){
  legal = legal || chLegal(s);
  let san;
  if (m.castle) san = m.castle === 'k' ? 'O-O' : 'O-O-O';
  else {
    const t = m.piece.toUpperCase(), to = chSqName(m.to);
    if (t === 'P') san = (m.cap ? 'abcdefgh'[chFile(m.from)] + 'x' : '') + to + (m.promo ? '=' + m.promo.toUpperCase() : '');
    else {
      const twins = legal.filter(o => o.piece === m.piece && o.to === m.to && o.from !== m.from);
      let dis = '';
      if (twins.length){
        const sameF = twins.some(o => chFile(o.from) === chFile(m.from)), sameR = twins.some(o => chRank(o.from) === chRank(m.from));
        dis = !sameF ? 'abcdefgh'[chFile(m.from)] : !sameR ? String(chRank(m.from) + 1) : chSqName(m.from);
      }
      san = t + dis + (m.cap ? 'x' : '') + to;
    }
  }
  const n = chApply(s, m);
  if (chInCheck(n)) san += chLegal(n).length ? '+' : '#';
  return san;
}
// clave de posición para la triple repetición (al paso solo cuenta si se puede capturar de verdad)
function chKey(s){
  const epOk = s.ep >= 0 && chLegal(s).some(m => m.ep);
  return chFen({...s, ep:epOk ? s.ep : -1, half:0, full:0}).split(' ').slice(0, 4).join(' ');
}
function chInsufficient(b){
  const ps = b.map((p, i) => p && p.toLowerCase() !== 'k' ? [p.toLowerCase(), i] : null).filter(Boolean);
  if (!ps.length) return true;
  if (ps.some(([t]) => 'pqr'.includes(t))) return false;
  if (ps.length === 1) return true;                          // rey + alfil o rey + caballo
  if (ps.every(([t]) => t === 'b')){                          // solo alfiles, todos del mismo color de casilla
    const col = i => (chFile(i) + chRank(i)) & 1;
    return ps.every(([, i]) => col(i) === col(ps[0][1]));
  }
  return false;
}
// estado de la partida tras el último movimiento
function chStatus(s, keys){
  const legal = chLegal(s);
  if (!legal.length) return chInCheck(s) ? {over:true, result:s.turn === 'w' ? '0-1' : '1-0', reason:'mate'} : {over:true, result:'1/2-1/2', reason:'stalemate'};
  if (chInsufficient(s.b)) return {over:true, result:'1/2-1/2', reason:'material'};
  if (s.half >= 100) return {over:true, result:'1/2-1/2', reason:'fifty'};
  if (keys && keys.length){ const k = keys[keys.length - 1]; if (keys.filter(x => x === k).length >= 3) return {over:true, result:'1/2-1/2', reason:'repetition'}; }
  return {over:false, check:chInCheck(s)};
}
/* piezas propias de estilo Staunton, dibujadas en 100×100 */
const CH_BASE = '<path d="M24 92c0-4 3-6 7-6h38c4 0 7 2 7 6z"/><path d="M29 86c0-4 3-6 6-6h30c3 0 6 2 6 6z"/>';
const CH_SHAPES = {
  p: `<circle cx="50" cy="27" r="11"/><path d="M38 42c0-3 5-5 12-5s12 2 12 5-5 4-12 4-12-1-12-4z"/><path d="M42 46c0 12-4 22-10 34h36c-6-12-10-22-10-34z"/>${CH_BASE}`,
  r: `<path d="M30 18h9v7h6v-7h10v7h6v-7h9v17c0 3-2 5-5 6H35c-3-1-5-3-5-6z"/><path d="M36 41h28l3 39H33z"/><path d="M33 46h34" class="ln"/>${CH_BASE}`,
  b: `<circle cx="50" cy="11" r="4.5"/><path d="M50 16c10 7 15 16 12 26H38c-3-10 2-19 12-26z"/><path d="M53 23l-7 11" class="ln"/><path d="M37 46c0-3 6-4 13-4s13 1 13 4-6 4-13 4-13-1-13-4z"/><path d="M41 50c0 12-3 21-9 30h36c-6-9-9-18-9-30z"/>${CH_BASE}`,
  n: `<path d="M34 80c-2-12 2-20 9-26-6 1-11 4-15 2-4-3-4-8-1-12l14-17c1-6 5-10 10-12l2 6c11 3 19 15 18 31-1 11-5 20-5 28z"/><circle cx="43" cy="32" r="2.6" class="ey"/><path d="M58 22c6 5 10 13 10 22" class="ln"/><path d="M29 47l4-1" class="ln"/>${CH_BASE}`,
  q: `<circle cx="27" cy="27" r="4"/><circle cx="38.5" cy="20" r="4"/><circle cx="50" cy="16" r="4.5"/><circle cx="61.5" cy="20" r="4"/><circle cx="73" cy="27" r="4"/><path d="M27 30l9 22 3-28 11 26 11-26 3 28 9-22-5 28H32z"/><path d="M33 59c0-2 7-3 17-3s17 1 17 3-7 4-17 4-17-2-17-4z"/><path d="M38 63c0 7-2 12-6 17h36c-4-5-6-10-6-17z"/>${CH_BASE}`,
  k: `<path d="M46 6h8v7h7v7h-7v8h-8v-8h-7v-7h7z"/><path d="M50 28c12 0 21 5 21 12 0 6-5 11-7 18H36c-2-7-7-12-7-18 0-7 9-12 21-12z"/><path d="M38 46c8-3 16-3 24 0" class="ln"/><path d="M33 61c0-2 7-4 17-4s17 2 17 4-7 4-17 4-17-2-17-4z"/><path d="M38 65c0 6-2 11-6 15h36c-4-4-6-9-6-15z"/>${CH_BASE}`
};
const chPieceSvg = p => `<svg class="ch-pc ${chIsW(p) ? 'w' : 'b'}" viewBox="0 0 100 100" aria-hidden="true">${CH_SHAPES[p.toLowerCase()]}</svg>`;
/* ---- Ajedrez: mesa compartida del salón de té ----
   Doc "chess" (colección del casino): estado de la mesa. Docs "chessg_<id>": partidas terminadas (para el ranking).
   Cada jugador escribe solo su jugada con update(), así nunca se pisan. */
let ch = {st:null, games:[], sel:null, promo:null, seenLast:null, confirm:null, lastTurnKey:null};
const CH_STALE = 600e3, CH_AFK = 180e3;
const chRef = () => db.collection('poker').doc(gk('chess'));
const chPresent = pid => !!(ch.st && pid && Date.now() - (ch.st['beat_' + pid] || 0) < CH_STALE);
const chSeated = () => !!(ch.st && (ch.st.host === me || ch.st.guest === me));
const chMyColor = () => { const st = ch.st; if (!st || st.phase === 'lobby') return null; return st.white === me ? 'w' : st.black === me ? 'b' : null; };
const chOther = () => ch.st ? (ch.st.host === me ? ch.st.guest : ch.st.guest === me ? ch.st.host : null) : null;
const chNm = pid => esc(person(pid)?.name || '¿?');
function chUpd(patch){
  ch.st = {...(ch.st || {}), ...patch}; chPaint();
  return chRef().update(patch).catch(e => { if (e && (e.code === 'not-found' || e.code === 'not_found')) return chRef().set(ch.st); toast(pkErrMsg(e)); });
}
function chSetDoc(full){ ch.st = full; chPaint(); return chRef().set(full).catch(e => toast(pkErrMsg(e))); }
function chFresh(extra){
  return {phase:'lobby', host:null, guest:null, white:null, black:null, fen:CH_START, moves:[], keys:[], last:null, result:null, reason:null, drawOffer:null, gid:null, games:0, msg:'', ...extra};
}
const CH_REASON = {
  mate:(w, l) => `¡Jaque mate! ${w} gana la partida.`,
  resign:(w, l) => `${l} se rinde. Gana ${w}.`,
  leave:(w, l) => `${l} se levanta de la mesa y pierde. Gana ${w}.`,
  abandon:(w, l) => `${l} no responde. Victoria para ${w} por abandono.`,
  stalemate:() => 'Rey ahogado: tablas.',
  repetition:() => 'La misma posición tres veces: tablas.',
  fifty:() => 'Cincuenta jugadas sin capturas ni peones: tablas.',
  material:() => 'No queda material para dar mate: tablas.',
  agreement:() => 'Tablas de mutuo acuerdo. Que se sirva más té.'
};
function chEndPatch(st, result, reason){
  const w = result === '1-0' ? st.white : result === '0-1' ? st.black : null;
  const l = result === '1-0' ? st.black : result === '0-1' ? st.white : null;
  const msg = CH_REASON[reason](w ? person(w)?.name || '¿?' : '', l ? person(l)?.name || '¿?' : '');
  return {phase:'over', result, reason, endAt:Date.now(), drawOffer:null, msg};
}
function chRecord(st, result, reason){
  if (!st.gid || !st.white || !st.black) return;
  db.collection('poker').doc(gk('chessg_' + st.gid)).set({gid:st.gid, w:st.white, b:st.black, result, reason, plies:(st.moves || []).length, ts:Date.now()}).catch(() => {});
}
function chEnd(result, reason, extra = {}){
  const st = ch.st; const patch = {...chEndPatch(st, result, reason), ...extra};
  chRecord(st, result, reason); chUpd(patch);
}

/* acciones */
function chSit(){
  if (!canWrite(true)) return;
  const st = ch.st, now = Date.now(), nm = person(me)?.name || 'Alguien';
  const hostOk = st && st.host && st.host !== me && chPresent(st.host);
  const guestOk = st && st.guest && st.guest !== me && chPresent(st.guest);
  if (!hostOk && !guestOk) return chSetDoc(chFresh({host:me, games:0, ['beat_' + me]:now, msg:`${nm} se sienta y espera rival.`}));
  if (hostOk && !guestOk) return chUpd({guest:me, ['beat_' + me]:now, msg:`${nm} acepta el reto. ${person(st.host)?.name}, cuando quieras empezáis.`});
  if (!hostOk && guestOk && st.phase !== 'play') return chUpd({host:st.guest, guest:me, ['beat_' + me]:now, msg:`${nm} se sienta frente a ${person(st.guest)?.name}.`});
  toast('La mesa está completa. Puedes mirar la partida.');
}
function chStart(swap){
  if (!canWrite()) return;
  const st = ch.st, other = chOther(); if (!other || !chPresent(other)) return;
  let white = st.host, black = st.guest;
  if (swap && st.white && st.black && [st.white, st.black].includes(me) && [st.white, st.black].includes(other)){ white = st.black; black = st.white; }
  ch.sel = null; ch.promo = null;
  chUpd({phase:'play', white, black, fen:CH_START, moves:[], keys:[chKey(chParse(CH_START))], last:null, result:null, reason:null, drawOffer:null, endAt:null,
    gid:Date.now().toString(36) + Math.random().toString(36).slice(2, 6), startAt:Date.now(), games:(st.games || 0) + 1, ['beat_' + me]:Date.now(),
    msg:`Empieza la partida. Blancas: ${person(white)?.name}. Negras: ${person(black)?.name}. Mueven las blancas.`});
}
function chMove(m){
  if (!canWrite()) return;
  const st = ch.st, s = chParse(st.fen), legal = chLegal(s);
  const mv = legal.find(x => x.from === m.from && x.to === m.to && (x.promo || null) === (m.promo || null)); if (!mv) return;
  const san = chSan(s, mv, legal), n = chApply(s, mv), keys = [...(st.keys || []), chKey(n)];
  const stat = chStatus(n, keys);
  ch.sel = null; ch.promo = null;
  const patch = {fen:chFen(n), moves:[...(st.moves || []), san], keys, last:chSqName(mv.from) + chSqName(mv.to), drawOffer:null, ['beat_' + me]:Date.now(),
    msg:`${person(me)?.name}: ${san}.${stat.check ? ' ¡Jaque!' : ''} Le toca a ${person(n.turn === 'w' ? st.white : st.black)?.name}.`};
  if (stat.over){ const after = {...st, ...patch}; Object.assign(patch, chEndPatch(after, stat.result, stat.reason)); chRecord(after, stat.result, stat.reason); }
  chUpd(patch);
  try { navigator.vibrate && navigator.vibrate(12); } catch(e){}
}
function chResign(){
  if (ch.confirm !== 'resign'){ ch.confirm = 'resign'; chPaint(); setTimeout(() => { if (ch.confirm === 'resign'){ ch.confirm = null; chPaint(); } }, 3500); return; }
  ch.confirm = null; if (!canWrite()) return;
  const c = chMyColor(); if (!c) return;
  chEnd(c === 'w' ? '0-1' : '1-0', 'resign');
}
function chStand(){
  if (!canWrite()) return;
  const st = ch.st; if (!st) return;
  const c = chMyColor();
  if (st.phase === 'play' && c && ch.confirm !== 'leave'){ ch.confirm = 'leave'; chPaint(); setTimeout(() => { if (ch.confirm === 'leave'){ ch.confirm = null; chPaint(); } }, 3500); return; }
  ch.confirm = null;
  const other = chOther(), stays = other && chPresent(other);
  let patch = {};
  if (st.phase === 'play' && c){ const result = c === 'w' ? '0-1' : '1-0'; patch = chEndPatch(st, result, 'leave'); chRecord(st, result, 'leave'); }
  if (stays) chUpd({...patch, host:other, guest:null, ...(patch.msg ? {} : {msg:`${person(me)?.name} se levanta de la mesa. ${person(other)?.name} espera rival.`})});
  else chSetDoc(chFresh({msg:'La mesa se ha quedado vacía. El primero que se siente, espera rival.'}));
  ch.sel = null;
  toast('Te levantas de la mesa del salón.');
  casGame = 'ruleta';
  document.querySelectorAll('.gchip').forEach(x => x.setAttribute('aria-pressed', x.dataset.g === casGame));
  mountGame();
  document.querySelector('.game-pick')?.scrollIntoView({behavior:'smooth', block:'center'});
}

/* interfaz */
const CH_CUP = '<svg class="ch-cup" viewBox="0 0 80 70" aria-hidden="true"><g class="ch-steam" fill="none" stroke="rgba(255,255,255,.55)" stroke-width="2.4" stroke-linecap="round"><path d="M30 20c-4-5 4-8 0-14"/><path d="M40 22c-4-6 4-9 0-16"/><path d="M50 20c-4-5 4-8 0-14"/></g><ellipse cx="40" cy="60" rx="34" ry="7" fill="#F4EFE6" stroke="#C9A24A" stroke-width="1.6"/><ellipse cx="40" cy="59" rx="22" ry="4" fill="#E2D9C8"/><path d="M18 30h44c0 16-8 28-22 28S18 46 18 30z" fill="#FBF8F2" stroke="#C9A24A" stroke-width="1.8"/><ellipse cx="40" cy="30" rx="22" ry="5" fill="#9A5B2A"/><ellipse cx="40" cy="30" rx="22" ry="5" fill="none" stroke="#C9A24A" stroke-width="1.8"/><path d="M62 36c10 0 10 13 0 13" fill="none" stroke="#FBF8F2" stroke-width="5"/><path d="M62 36c10 0 10 13 0 13" fill="none" stroke="#C9A24A" stroke-width="1.4"/><circle cx="32" cy="44" r="3" fill="#D46A7E"/><circle cx="37" cy="47" r="2" fill="#7FA36B"/><circle cx="46" cy="44" r="3" fill="#D46A7E"/></svg>';
function mountChess(){
  pkSubscribe();
  $('#casGame').innerHTML = `<div class="ctable ch-wrap" id="chRoot"><h3>Ajedrez</h3><p class="crule">Salón de té · uno contra uno. El primero que se sienta espera rival e inicia la partida.</p><div id="chBody"></div></div>`;
  chPaint();
}
function chCaptured(b){
  const init = {p:8, n:2, b:2, r:2, q:1}, val = {p:1, n:3, b:3, r:5, q:9};
  const cnt = {w:{}, b:{}}; b.forEach(p => { if (p && p.toLowerCase() !== 'k'){ const c = chColor(p); cnt[c][p.toLowerCase()] = (cnt[c][p.toLowerCase()] || 0) + 1; } });
  const out = {w:[], b:[], mat:{w:0, b:0}};
  for (const t of 'qrbnp'){
    // lo que ha capturado cada bando: piezas que le faltan al rival
    for (let k = 0; k < Math.max(0, init[t] - (cnt.b[t] || 0)); k++) out.w.push(t);
    for (let k = 0; k < Math.max(0, init[t] - (cnt.w[t] || 0)); k++) out.b.push(t.toUpperCase());
  }
  for (const c of ['w', 'b']) for (const t in cnt[c]) out.mat[c] += val[t] * cnt[c][t];
  return out;
}
function chPlate(pid, color, s, st, cap){
  const playing = st.phase === 'play';
  const turn = playing && s.turn === color;
  const mine = color ? cap[color] : [], diff = color ? cap.mat[color] - cap.mat[color === 'w' ? 'b' : 'w'] : 0;
  const away = pid && playing && !chPresent(pid);
  return `<div class="ch-plate ${turn ? 'turn' : ''}">
    <span class="ch-av">${pid ? av(person(pid)) : ''}</span>
    <span class="ch-pn"><b>${pid ? chNm(pid) : 'Silla libre'}</b><small>${color ? `<i class="ch-dot ${color}"></i>${color === 'w' ? 'Blancas' : 'Negras'}` : ''}${turn ? ' · piensa…' : ''}${away ? ' · no está' : ''}${st.drawOffer === pid && playing ? ' · ofrece tablas' : ''}</small></span>
    <span class="ch-capt">${mine.map(p => chPieceSvg(p)).join('')}${diff > 0 ? `<em>+${diff}</em>` : ''}</span></div>`;
}
function chPaint(){
  const body = document.getElementById('chBody'); if (!body) return;
  const st = ch.st || chFresh(), col = chMyColor(), seated = chSeated(), playing = st.phase === 'play';
  const s = chParse(st.fen || CH_START);
  const flip = col === 'b';
  const myTurn = playing && col === s.turn;
  const legal = myTurn ? chLegal(s) : [];
  if (ch.sel != null && !legal.some(m => m.from === ch.sel)) ch.sel = null;
  const targets = ch.sel != null ? legal.filter(m => m.from === ch.sel) : [];
  const lf = st.last ? chSqIdx(st.last.slice(0, 2)) : -1, lt = st.last ? chSqIdx(st.last.slice(2, 4)) : -1;
  const chk = (playing || st.reason === 'mate') && chInCheck(s) ? chKingSq(s.b, s.turn) : -1;
  const lastKey = `${st.gid}-${(st.moves || []).length}`;
  const animate = st.last && ch.seenLast && ch.seenLast !== lastKey;
  let cells = '';
  for (let k = 0; k < 64; k++){
    const i = flip ? 63 - k : k, light = ((i >> 3) + (i & 7)) % 2 === 0, p = s.b[i];
    const tg = targets.some(m => m.to === i);
    let pc = '';
    if (p){
      const mv = animate && i === lt && lf >= 0;
      const dx = mv ? (chFile(lf) - chFile(i)) * (flip ? -1 : 1) : 0, dy = mv ? (chRank(i) - chRank(lf)) * (flip ? -1 : 1) : 0;
      pc = `<span class="ch-pw ${mv ? 'mv' : ''}" ${mv ? `style="--dx:${dx * 100}%;--dy:${dy * 100}%"` : ''}>${chPieceSvg(p)}</span>`;
    }
    const row = k >> 3, colI = k & 7;
    const coord = `${colI === 0 ? `<i class="ch-rk">${chRank(i) + 1}</i>` : ''}${row === 7 ? `<i class="ch-fl">${'abcdefgh'[chFile(i)]}</i>` : ''}`;
    cells += `<button class="ch-sq ${light ? 'l' : 'd'}${i === lf || i === lt ? ' last' : ''}${i === ch.sel ? ' sel' : ''}${tg ? (p || targets.some(m => m.to === i && m.ep) ? ' ch-cap' : ' ch-tgt') : ''}${i === chk ? ' chk' : ''}" data-sq="${i}" aria-label="${chSqName(i)}${p ? ' ' + p : ''}">${pc}${coord}</button>`;
  }
  const promo = ch.promo ? `<div class="ch-promo"><span>Corona tu peón</span><div>${'qrbn'.split('').map(t => `<button data-promo="${t}">${chPieceSvg(col === 'w' ? t.toUpperCase() : t)}</button>`).join('')}</div><button class="ch-promo-x" data-promo="x">Cancelar</button></div>` : '';
  const cap = chCaptured(s.b);
  const topColor = flip ? 'w' : 'b', botColor = flip ? 'b' : 'w';
  const pidOf = c => st.phase === 'lobby' ? null : (c === 'w' ? st.white : st.black);
  const topPid = st.phase === 'lobby' ? (seated ? chOther() : st.guest) : pidOf(topColor);
  const botPid = st.phase === 'lobby' ? (seated ? me : st.host) : pidOf(botColor);
  const lobbyMsg = !st.host ? 'Bienvenidos al salón. Siéntate a la mesa y espera a tu rival. Hay té para todos.' : !st.guest ? `${person(st.host)?.name} espera rival. ¿Quién se atreve?` : `${person(st.host)?.name} contra ${person(st.guest)?.name}. Cuando quiera, ${person(st.host)?.name} inicia la partida.`;
  const bubble = st.phase === 'lobby' && !st.msg ? lobbyMsg : (st.msg || lobbyMsg);
  const res = st.phase === 'over' && st.result ? `<div class="ch-result"><b>${st.result === '1/2-1/2' ? '½ – ½' : st.result.replace('-', ' – ')}</b><span>${esc(st.msg || '')}</span></div>` : '';
  // controles
  let ctrl = '';
  const other = chOther(), otherHere = other && chPresent(other);
  const hostOk = st.host && chPresent(st.host), guestOk = st.guest && chPresent(st.guest);
  if (!seated){
    if (!hostOk || !guestOk) ctrl += `<div class="cbtns"><button class="cbtn" id="chSit">Sentarme a la mesa</button></div>`;
    else ctrl += `<p class="pk-wait">Mesa completa. Puedes mirar la partida desde la barra.</p>`;
  } else {
    if (st.phase === 'lobby' || (st.phase === 'over' && !otherHere)){
      if (!otherHere) ctrl += `<p class="pk-wait">Esperando rival… Avisa a alguien de la cuadrilla.</p>`;
      else if (st.host === me) ctrl += `<div class="cbtns"><button class="cbtn" id="chStart">Iniciar partida</button></div>`;
      else ctrl += `<p class="pk-wait">Esperando a que ${chNm(st.host)} inicie la partida.</p>`;
    }
    if (st.phase === 'over' && otherHere) ctrl += `<div class="cbtns"><button class="cbtn" id="chAgain">${[st.white, st.black].includes(other) ? 'Otra partida (cambiáis de lado)' : 'Iniciar partida'}</button></div>`;
    if (playing && col){
      ctrl += myTurn ? `<div class="ch-turn">Te toca${chk >= 0 ? ' · ¡estás en jaque!' : ''}</div>` : `<p class="pk-wait">Piensa ${chNm(s.turn === 'w' ? st.white : st.black)}…</p>`;
      if (st.drawOffer && st.drawOffer !== me) ctrl += `<div class="ch-offer"><span>${chNm(st.drawOffer)} te ofrece tablas</span><button class="cbtn" id="chDrawYes">Aceptar tablas</button><button class="cbtn ghost" id="chDrawNo">Seguir jugando</button></div>`;
      const opp = col === 'w' ? st.black : st.white;
      const afk = opp && Date.now() - (st['beat_' + opp] || 0) > CH_AFK;
      ctrl += `<div class="ch-acts">
        <button class="cbtn ghost" id="chDraw" ${st.drawOffer === me ? 'disabled' : ''}>${st.drawOffer === me ? 'Tablas ofrecidas' : 'Ofrecer tablas'}</button>
        <button class="cbtn ghost ${ch.confirm === 'resign' ? 'warnb' : ''}" id="chResign">${ch.confirm === 'resign' ? '¿Seguro? Toca otra vez' : 'Rendirme'}</button></div>`;
      if (afk) ctrl += `<div class="cbtns"><button class="cbtn" id="chClaim">${chNm(opp)} no responde: reclamar la victoria</button></div>`;
    }
    ctrl += `<div class="cbtns"><button class="seg ${ch.confirm === 'leave' ? 'warnb' : ''}" id="chStand">${ch.confirm === 'leave' ? 'Si te levantas pierdes. ¿Seguro?' : 'Levantarme de la mesa'}</button></div>`;
  }
  // ranking
  const tally = {};
  ch.games.forEach(g => {
    [['w', g.w], ['b', g.b]].forEach(([c, pid]) => {
      if (!person(pid)) return; const t = tally[pid] = tally[pid] || {pid, w:0, d:0, l:0};
      if (g.result === '1/2-1/2') t.d++; else if ((g.result === '1-0') === (c === 'w')) t.w++; else t.l++;
    });
  });
  const rank = Object.values(tally).sort((a, b) => (b.w + b.d / 2) - (a.w + a.d / 2) || b.w - a.w || a.l - b.l);
  const rankHtml = rank.length ? `<div class="ch-rank"><span class="hand-l">Ranking del salón</span><div class="ch-rh"><span></span><span>V</span><span>T</span><span>D</span><span>Pts</span></div>${rank.map((t, i) => `<div class="ch-rr"><span>${i < 3 ? ['🥇', '🥈', '🥉'][i] : (i + 1) + '.'} ${av(person(t.pid))} ${chNm(t.pid)}</span><b>${t.w}</b><b>${t.d}</b><b>${t.l}</b><b class="pts">${String(t.w + t.d / 2).replace('.', ',')}</b></div>`).join('')}</div>`
    : `<div class="ch-rank"><span class="hand-l">Ranking del salón</span><p class="pk-wait" style="margin:4px 0 0">Aún no se ha jugado ninguna partida. La primera victoria, a la historia.</p></div>`;
  const mv = st.moves || [];
  const moves = mv.length ? `<details class="pk-log ch-moves"><summary>Jugadas (${Math.ceil(mv.length / 2)})</summary><div class="ch-ml">${Array.from({length:Math.ceil(mv.length / 2)}, (_, k) => `<span><i>${k + 1}.</i> ${esc(mv[2 * k])} ${esc(mv[2 * k + 1] || '')}</span>`).join('')}</div></details>` : '';
  body.innerHTML = `<div class="pk-croupier ch-but"><span class="pk-cr-av ch-tea">🫖</span><span class="pk-bubble">${esc(bubble)}</span></div>
    <div class="ch-room">
      ${CH_CUP}${CH_CUP.replace('class="ch-cup"', 'class="ch-cup b"')}
      ${chPlate(topPid, st.phase === 'lobby' ? null : topColor, s, st, cap)}
      <div class="ch-frame"><div class="ch-board ${myTurn ? 'ch-live' : ''}" id="chBoard">${cells}${promo}</div></div>
      ${chPlate(botPid, st.phase === 'lobby' ? null : botColor, s, st, cap)}
    </div>${res}${ctrl}${rankHtml}${moves}`;
  ch.seenLast = lastKey;
  // aviso al tocarte
  const tk = `${st.gid}-${mv.length}`;
  if (myTurn && ch.lastTurnKey !== tk){ ch.lastTurnKey = tk; if (mv.length) try { navigator.vibrate && navigator.vibrate([25, 40, 25]); } catch(e){} }
  const on = (id, fn) => { const e = document.getElementById(id); if (e) e.onclick = fn; };
  on('chSit', chSit); on('chStart', () => chStart(false)); on('chAgain', () => chStart(true)); on('chStand', chStand); on('chResign', chResign);
  on('chDraw', () => { if (!canWrite()) return; chUpd({drawOffer:me, msg:`${person(me)?.name} ofrece tablas. ¿Se acepta?`}); });
  on('chDrawYes', () => { if (!canWrite()) return; chEnd('1/2-1/2', 'agreement'); });
  on('chDrawNo', () => { if (!canWrite()) return; chUpd({drawOffer:null, msg:`${person(me)?.name} rechaza las tablas. Seguimos.`}); });
  on('chClaim', () => { if (!canWrite()) return; const c = chMyColor(); if (c) chEnd(c === 'w' ? '1-0' : '0-1', 'abandon'); });
  const board = document.getElementById('chBoard');
  if (board) board.onclick = e => {
    const pb = e.target.closest('[data-promo]');
    if (pb){ const t = pb.dataset.promo; const pr = ch.promo; ch.promo = null; if (t !== 'x' && pr) chMove({...pr, promo:col === 'w' ? t.toUpperCase() : t}); else chPaint(); return; }
    const b = e.target.closest('[data-sq]'); if (!b || !myTurn || ch.promo) return;
    const sq = Number(b.dataset.sq), p = s.b[sq];
    if (ch.sel != null){
      const ms = legal.filter(m => m.from === ch.sel && m.to === sq);
      if (ms.length){ if (ms[0].promo){ ch.promo = {from:ch.sel, to:sq}; chPaint(); } else chMove(ms[0]); return; }
    }
    ch.sel = p && chColor(p) === col && legal.some(m => m.from === sq) && ch.sel !== sq ? sq : null;
    chPaint();
  };
}
// latido: mientras estés sentado y con la app abierta
function chBeat(){ if (chSeated() && db && dbState === 'ok' && !readOnly && document.visibilityState === 'visible'){ ch.st['beat_' + me] = Date.now(); chRef().update({['beat_' + me]:Date.now()}).catch(() => {}); } }
setInterval(chBeat, 25000);
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') chBeat(); });

/* ---- Dados ---- */
function sumProb(gt){ let c = 0; for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) if (a + b > gt) c++; return c / 36; }
function mountDados(){
  const box = $('#casGame');
  box.innerHTML = `<div class="ctable">
    <h3>Los dados</h3><p class="crule">Elige un número. Si la suma de los dados no lo pasa, ganas. Cuanto más bajo, más paga.</p>
    <div class="dice-n"><button id="dcM" aria-label="Bajar número">−</button><output id="dcN" aria-live="polite">${dc.n}</output><button id="dcP" aria-label="Subir número">+</button></div>
    <div class="dice-p" id="dcProb"></div>
    <div class="dice-row">${[0, 1].map(i => `<div class="die" id="die${i}" style="transform:rotateX(${dc.rot[i][0]}deg) rotateY(${dc.rot[i][1]}deg)">${[1,2,3,4,5,6].map(faceHtml).join('')}</div>`).join('')}</div>
    <div class="dice-shadow" aria-hidden="true"><i></i><i></i></div>
    ${verdictHtml(dc.verdict, 'dcV')}
    <div class="cbtns"><button class="cbtn" id="dcRoll">Tirar los dados</button></div>${apHtml('dcAp')}
  </div>`;
  const prob = () => { $('#dcN').textContent = dc.n; $('#dcProb').innerHTML = `${apV() ? 'De perder' : 'De beber'}: <b>${Math.round(sumProb(dc.n) * 100)} %</b>`; dcAp(); };
  $('#dcM').onclick = () => { if (!dc.rolling && dc.n > 2){ dc.n--; prob(); } };
  $('#dcP').onclick = () => { if (!dc.rolling && dc.n < 10){ dc.n++; prob(); } };
  $('#dcRoll').onclick = rollDados;
  prob();
}
const dcPaga = v => Math.floor(v * .95 / (1 - sumProb(dc.n)) + 1e-9), dcAp = () => apPinta('dcAp', {fijo:dc.rolling, al:() => { $('#dcProb').innerHTML = `${apV() ? 'De perder' : 'De beber'}: <b>${Math.round(sumProb(dc.n) * 100)} %</b>`; }, txt:v => v ? `Si sale, cobras <b>${dcPaga(v)}</b>` : ''});
function rollDados(){
  if (dc.rolling) return; const ap = apV(); if (ap && !canWrite()) return;
  dc.rolling = true; const btn = $('#dcRoll'); btn.disabled = true;
  const v = $('#dcV'); v.className = 'verdict'; v.innerHTML = '<span>Rodando…</span>';
  const vals = [1 + Math.floor(Math.random() * 6), 1 + Math.floor(Math.random() * 6)];
  const gan = vals[0] + vals[1] <= dc.n, pr = gan ? dcPaga(ap) : 0; if (ap) ecoTapa(ap, pr); dcAp();
  vals.forEach((val, i) => {
    const [tx, ty] = DIE_ROT[val]; const [cx, cy] = dc.rot[i];
    const spinX = 360 * (2 + Math.floor(Math.random() * 2)), spinY = 360 * (2 + Math.floor(Math.random() * 2));
    const nx = cx - (((cx % 360) + 360) % 360) + spinX + tx, ny = cy - (((cy % 360) + 360) % 360) + spinY + ty;
    dc.rot[i] = [nx, ny];
    const d = $('#die' + i); d.style.transitionDuration = (1.4 + i * .25) + 's'; d.style.transform = `rotateX(${nx}deg) rotateY(${ny}deg)`;
  });
  try { navigator.vibrate && navigator.vibrate([10, 30, 10, 30, 10]); } catch(e){}
  setTimeout(() => {
    dc.rolling = false; dc.vals = vals; const s = vals[0] + vals[1];
    if (pr) ecoDestapa(pr, $('.dice-row')); dcAp(); dc.verdict = ap ? VERDICT(gan ? pr > ap ? 'win' : '' : 'lose', `${vals[0]} + ${vals[1]} = ${s}`, gan ? `No pasa de ${dc.n}: cobras ${pr}.` : `Más de ${dc.n}: la casa se queda ${ap}.`) : s > dc.n ? VERDICT('lose', `${vals[0]} + ${vals[1]} = ${s}`, `Más de ${dc.n}: bebes.`) : VERDICT('win', `${vals[0]} + ${vals[1]} = ${s}`, `No pasa de ${dc.n}: te libras.`);
    if (!document.getElementById('dcV')) return;
    $('#dcV').outerHTML = verdictHtml(dc.verdict, 'dcV');
    const b = $('#dcRoll'); b.disabled = false; b.textContent = 'Tirar otra vez';
  }, 1750);
}

/* ---- El Paco: cuatro dados por cabeza, el 1 es un tucán y se canta de viva voz ----
   Doc "paco": {ronda, lev, por}. Docs "pa_<quien>": {pid, d, r, t, f}. Cada uno escribe solo el suyo, así nadie pisa a nadie.
   Los dados de alguien valen si su r es la ronda de la mesa; la mesa está levantada si lev es la ronda. */
const TUCAN = '<svg class="tuc" viewBox="0 0 100 100" aria-hidden="true"><path d="M3 104C-1 70 6 38 31 25c17-9 35 0 37 18 2 20-8 34-5 61z" fill="#16141C"/><path d="M27 104c-4-22 1-40 17-47 14-5 24 3 23 17-1 11-5 18-4 30z" fill="#FFF3CF"/><path d="M26 92c10 7 26 8 37 2l.5 10H27z" fill="#E5263A"/><path d="M57 27C76 13 97 24 99 47c1 11-3 21-9 24-2-9-9-16-19-17-6-1-10-1-14 0-6-7-6-19 0-27z" fill="#FF9F1C"/><path d="M57 27C76 13 97 24 99 47c-9-13-24-17-46-12 1-3 2-6 4-8z" fill="#FFD23F"/><path d="M99 47c1 11-3 21-9 24-1.500-6-4-10-8-13 3-8 9-12 17-11z" fill="#16141C"/><path d="M57 54c10-3 23-2 30 9" fill="none" stroke="#C4570A" stroke-width="2.600" stroke-linecap="round"/><circle cx="45" cy="38" r="11.500" fill="#28B8F0"/><g class="tuc-o"><circle cx="46" cy="38" r="6.800" fill="#16141C"/><circle cx="48.500" cy="35.300" r="2.300" fill="#fff"/></g></svg>';
const paAv = p => `<span class="pav">${av(p)}</span>`;
const paN = n => n === 1 ? TUCAN : Array.from({length:9}, (_, i) => DIE_FACES[n].includes(i + 1) ? '<i></i>' : '<span></span>').join('');
const paCara = n => `<div class="f f${n}${n === 1 ? ' tu' : ''}">${paN(n)}</div>`;
const paFicha = (n, o = '') => `<span class="pad${n === 1 ? ' tu' : ''}" data-n="${n}" ${o}>${paN(n)}</span>`;
const PA_NOM = {1:['Paco', 'Pacos'], 2:['dos', 'doses'], 3:['tres', 'treses'], 4:['cuatro', 'cuatros'], 5:['cinco', 'cincos'], 6:['seis', 'seises']};
const PA_FUERA = 3 * 36e5; // tres horas sin tirar: ya no está en la mesa
const pa = {st:null, j:{}, clave:null, visto:null, sel:0, busy:false};
const paRonda = () => Math.max(pa.st?.ronda || 0, ...Object.values(pa.j).map(x => x.r || 0));
const paAqui = () => Object.values(pa.j).filter(x => !x.f && person(x.pid) && Date.now() - (x.t || 0) < PA_FUERA).sort((a, b) => (a.s || 0) - (b.s || 0) || (a.pid < b.pid ? -1 : 1));
const paTiro = x => x && x.r === paRonda() && Array.isArray(x.d) && x.d.length === 4;
const paLev = () => !!pa.st && pa.st.lev > 0 && pa.st.lev === paRonda();
const paDoc = (id, v) => db.collection('poker').doc(gk(id)).set(v).catch(e => toast(pkErrMsg(e)));
const paMio = v => { const n = {s:pa.j[me]?.s || Date.now(), ...v, pid:me, t:Date.now()}; pa.j[me] = n; return paDoc('pa_' + me, n); };
const paMesa = v => { pa.st = v; return paDoc('paco', v); };
const paDados = () => { const b = new Uint32Array(4); (window.crypto || {getRandomValues:a => a.forEach((_, i) => { a[i] = Math.random() * 4294967296; })}).getRandomValues(b); return [...b].map(x => 1 + x % 6); };
function paSienta(){
  if (!canWrite(true)) return;
  const solo = !paAqui().length, r = paRonda(); if (solo || !pa.st) paMesa({ronda:r + 1, lev:0, por:null});
  paMio({s:Date.now(), r:0, d:null, f:0}); vib(12); pacoPinta();
}
function paVete(){ if (!canWrite(true)) return; const a = pa.j[me]; paMio({...a, f:1}); toast('Te has levantado de la mesa', {label:'Volver', fn:() => { if (canWrite(true)){ paMio({...a, f:0}); pacoPinta(); } }}); pacoPinta(); }
function paSaca(pid){ const x = pa.j[pid]; if (!x || !canWrite(true)) return; pa.j[pid] = {...x, f:1}; paDoc('pa_' + pid, pa.j[pid]); pacoPinta(); }
function paTira(otra){
  if (pa.busy || !canWrite(true)) return;
  let r = paRonda(); if (otra || !r){ r++; paMesa({ronda:r, lev:0, por:null}); }
  paMio({r, d:paDados(), f:0}); pacoPinta(true);
}
function paLevanta(){ if (paLev() || !canWrite(true)) return; paMesa({ronda:paRonda(), lev:paRonda(), por:me}); vib([20, 40, 60]); pacoPinta(); }
function mountPaco(){
  pkSubscribe(); pa.clave = pa.baja = null;
  $('#casGame').innerHTML = `<div class="ctable paco" id="paRoot"><div class="pa-gente" id="paG"></div><div class="pa-esc" id="paE"></div><p class="pa-di" id="paD" role="status" aria-live="polite"></p><div class="cbtns" id="paB"></div><button class="pa-x" id="paX" hidden>Salir de la mesa</button></div>`;
  $('#paX').onclick = paVete; pacoPinta();
}
function pacoCartel(){
  const b = $('.paco-b'); if (!b) return; const q = paAqui(), h = q.length ? q.slice(0, 5).map(x => paAv(person(x.pid))).join('') + `<em>${q.length > 1 ? q.length + ' en la mesa' : q[0].pid === me ? 'Esperas en la mesa' : 'Te espera en la mesa'}</em>` : '<em>Cuatro dados y mucha cara</em>';
  const s = b.querySelector('.paco-q'); if (s._h !== h){ s._h = h; s.innerHTML = h; }
}
function pacoPinta(tirando){
  pacoCartel(); const R = $('#paRoot'); if (!R) return;
  const q = paAqui(), yo = pa.j[me], dentro = q.some(x => x.pid === me), lev = paLev() && q.some(paTiro), tir = q.filter(paTiro), falta = q.filter(x => !paTiro(x));
  const fase = !dentro ? 'fuera' : lev ? 'visto' : paTiro(yo) ? 'tapado' : 'tirar';
  // la gente, siempre al día sin tocar lo demás
  const g = q.map(x => `<button class="pa-p${paTiro(x) ? ' ya' : ''}" data-p="${esc(x.pid)}" aria-label="${esc(person(x.pid).name)}: ${paTiro(x) ? 'ya ha tirado' : 'le falta tirar'}">${paAv(person(x.pid))}<b>${esc(person(x.pid).name)}</b></button>`).join('');
  const G = $('#paG'); if (G._h !== g){ G._h = g; G.innerHTML = g; G.querySelectorAll('.pa-p').forEach(b => b.onclick = () => { const p = b.dataset.p; if (!dentro) return; if (p === me) toast('¿Te levantas de la mesa?', {label:'Levantarme', fn:paVete}); else toast(`¿${person(p).name} ya no juega?`, {label:'Sacar de la mesa', fn:() => paSaca(p)}); }); }
    const D = $('#paD'), B = $('#paB'), clave = [curG, me, fase, fase === 'fuera' ? '' : paRonda(), fase === 'visto' ? tir.map(x => x.pid + x.d.join('')).join() : ''].join('|');
  const noms = l => { const n = l.slice(0, 2).map(x => person(x.pid).name); return l.length > 2 ? `${n.join(', ')} y ${l.length - 2} más` : n.join(' y '); };
  const di = fase === 'fuera' ? 'El 1 no existe: es Paco, el tucán. Tira, mira los tuyos y adivina cuántos hay entre todos.'
    : fase === 'tirar' ? tir.length ? `${noms(tir)} ya ${tir.length > 1 ? 'han' : 'ha'} tirado` : 'Ronda nueva'
    : fase === 'tapado' ? q.length < 2 ? 'Estás solo: levanta y mira cómo va' : falta.length ? `${falta.length > 1 ? 'Faltan' : 'Falta'} ${noms(falta)}` : 'Están todos. ¡A cantar!' : null;
  if (di != null && D.textContent !== di) D.textContent = di;
  if (clave !== pa.clave){
    const E = $('#paE'), queda = fase === 'tirar' && R.dataset.f === 'visto'; pa.clave = clave;
    // si otro ya ha empezado la siguiente, el recuento se queda a la vista hasta que tires tú
    if (!queda){ R.dataset.f = fase; pa.sel = 0; clearTimeout(pa.t); pa.busy = false; E.className = 'pa-esc'; }
    if (queda){ B.innerHTML = '<button class="cbtn" id="paT">Tirar</button>'; $('#paT').onclick = () => paTira(); }
    else if (fase === 'fuera'){
      E.innerHTML = `<div class="pa-hola">${TUCAN}<div class="pa-fila">${[2, 3, 4, 5, 6].map(n => paFicha(n)).join('')}</div></div>`;
      B.innerHTML = '<button class="cbtn" id="paS">Sentarme a la mesa</button>'; $('#paS').onclick = paSienta;
    } else if (fase === 'tirar' || fase === 'tapado'){
      const v = fase === 'tapado' ? yo.d : [2, 3, 5, 6];
      E.innerHTML = `<div class="pa-cu${fase === 'tapado' ? ' lleno' : ''}" id="paC" ${fase === 'tapado' ? 'role="button" tabindex="0" aria-label="Cubilete: mantén pulsado para ver tus dados"' : ''}><div class="pa-ds">${v.map((n, i) => `<div class="pa-dw" style="--g:${[-7, 5, -4, 8][i]}deg;--b:${[4, -3, 2, -2][i]}px"><div class="die" style="transform:rotateX(${DIE_ROT[n][0]}deg) rotateY(${DIE_ROT[n][1]}deg)" aria-hidden="true">${[1, 2, 3, 4, 5, 6].map(paCara).join('')}</div></div>`).join('')}</div>
        <div class="pa-va">${PA_CUB}</div></div><p class="pa-pi">${fase === 'tapado' ? 'Mantén pulsado y mira' : ''}</p>`;
      if (fase === 'tirar'){ B.innerHTML = '<button class="cbtn" id="paT">Tirar</button>'; $('#paT').onclick = () => paTira(); }
      else {
        const C = $('#paC'); let t0 = 0, tt;
        const mira = on => { clearTimeout(tt); if (on){ if (pa.busy) return; t0 = Date.now(); C.classList.add('mira'); R.classList.add('ya-vi'); vib(8); } else if (C.classList.contains('mira')) tt = setTimeout(() => C.classList.remove('mira'), Math.max(0, 1100 - (Date.now() - t0))); };
        C.onpointerdown = e => { e.preventDefault(); try { C.setPointerCapture(e.pointerId); } catch(_){} mira(true); }; C.onpointerup = C.onpointercancel = () => mira(false); C.oncontextmenu = e => e.preventDefault();
        C.onkeydown = e => { if (e.key === 'Enter' || e.key === ' '){ e.preventDefault(); mira(true); mira(false); } };
        R.classList.remove('ya-vi');
        B.innerHTML = '<button class="cbtn pa-lv" id="paL"><span>Mantén para levantar</span></button>'; paAguanta($('#paL'));
        if (tirando === true) paAgita(C);
      }
      if (tirando !== true) enter(E);
    } else {
      const nuevo = pa.visto !== curG + paRonda(); pa.visto = curG + paRonda();
      paDestapa(E, tir, nuevo && !RM);
      B.innerHTML = '<button class="cbtn" id="paO">Otra ronda</button>'; $('#paO').onclick = () => paTira(true);
    }
  }
  $('#paX').hidden = !dentro; G.hidden = R.dataset.f === 'visto' || !q.length;
  if (dentro && pa.baja !== R.dataset.f){ pa.baja = R.dataset.f; const y = R.getBoundingClientRect().top; if (y > 130 || y < 60) requestAnimationFrame(() => R.scrollIntoView({behavior:RM ? 'auto' : 'smooth', block:'start'})); }
  if (fase === 'tapado'){ const l = $('#paL'); l.disabled = tir.length < 2 && q.length > 1; l.classList.toggle('todos', !falta.length); }
}
// levantar enseña los dados de todos: se mantiene el dedo para que nadie lo haga sin querer
function paAguanta(b){
  let t; const suelta = () => { clearTimeout(t); b.classList.remove('va'); };
  b.onpointerdown = e => { if (b.disabled) return; e.preventDefault(); b.classList.add('va'); vib(10); t = setTimeout(() => { suelta(); paLevanta(); }, 750); };
  b.onpointerup = b.onpointerleave = b.onpointercancel = suelta; b.oncontextmenu = e => e.preventDefault();
  b.onkeydown = e => { if ((e.key === 'Enter' || e.key === ' ') && !e.repeat){ e.preventDefault(); if (!b.disabled) paLevanta(); } };
}
function paAgita(C){
  if (RM) return; const v = C.querySelector('.pa-va'); pa.busy = true;
  vib([15, 50, 15, 50, 15, 50, 15, 50, 15, 160, 45]);
  const K = [['0', '0', 0], ['-14px', '-46px', -13], ['16px', '-62px', 15], ['-18px', '-54px', -16], ['17px', '-66px', 14], ['-12px', '-58px', -11], ['6px', '-84px', 5], ['0', '0', 0], ['0', '-7px', 0], ['0', '0', 0]];
  C.classList.add('gira'); v.animate(K.map(([x, y, r], i) => ({transform:`translate(${x},${y}) rotate(${r}deg)`, offset:[0, .1, .22, .34, .46, .58, .74, .88, .94, 1][i], easing:i === 6 ? 'cubic-bezier(.6,0,1,.6)' : 'ease-in-out'})), {duration:1150});
  setTimeout(() => { pa.busy = false; C.classList.remove('gira'); }, 1150);
}
/* todos a la vista: primero los de cada uno, luego vuelan a su columna y se cuentan */
function paDestapa(E, tir, anima){
  const N = [1, 2, 3, 4, 5, 6], c = N.map(n => tir.reduce((a, x) => a + x.d.filter(v => v === n).length, 0)), mx = Math.max(...c), H = 128, S = 34, st = mx > 1 ? Math.min(S + 2, (H - S) / (mx - 1)) : 0, q = pa.st.por && person(pa.st.por);
  const cu = N.map(() => 0), pila = N.map(() => []); tir.forEach((x, k) => x.d.forEach((v, i) => pila[v - 1].push(`${k}-${i}`)));
  E.innerHTML = `<h3 class="pa-tt">${q ? `Levanta ${esc(q.name)}` : 'A la vista'}</h3><div class="pa-cs">${N.map((n, i) => `<button class="pa-c${c[i] === mx ? ' mas' : ''}" data-n="${n}" aria-label="${plural(c[i], PA_NOM[n][0], PA_NOM[n][1])}"><b>${anima ? 0 : c[i]}</b><span class="pa-pl" style="height:${H}px">${pila[i].map((k, j) => `<span class="pa-q" data-k="${k}" style="bottom:${(j * st).toFixed(1)}px;z-index:${j}">${paFicha(n)}</span>`).join('')}</span>${paFicha(n, 'data-pie')}</button>`).join('')}</div>
    <div class="pa-to${tir.length > 3 ? ' dos' : ''}">${tir.map((x, k) => `<div class="pa-r" style="--k:${k}">${paAv(person(x.pid))}<b>${esc(person(x.pid).name)}</b><span>${x.d.map((v, i) => paFicha(v, `data-o="${k}-${i}"`)).join('')}</span></div>`).join('')}</div>`;
  const D = $('#paD'); D.textContent = 'Toca un número y te lo sumo con los Pacos';
  E.querySelectorAll('.pa-c').forEach(b => b.onclick = () => { const n = +b.dataset.n; pa.sel = pa.sel === n ? 0 : n; vib(6);
    const k = pa.sel; E.classList.toggle('sel', !!k); E.querySelectorAll('.pad,.pa-c').forEach(z => z.classList.toggle('si', !!k && (+z.dataset.n === k || +z.dataset.n === 1)));
    const p = c[0], m = c[k - 1]; D.innerHTML = !k ? 'Toca un número y te lo sumo con los Pacos' : k === 1 ? `<strong>${plural(p, 'Paco', 'Pacos')}</strong>` : `${plural(m, PA_NOM[k][0], PA_NOM[k][1])} y ${plural(p, 'Paco', 'Pacos')}: <strong>${m + p}</strong>`; });
  if (!anima) return;
  const t0 = 260 + tir.length * 130, al = E.querySelectorAll('.pa-q'), tot = al.length, paso = Math.min(70, 1500 / tot); pa.busy = true;
  E.querySelectorAll('.pa-r').forEach((r, k) => { r.animate([{opacity:0, transform:'translateY(16px)'}, {opacity:1, transform:'none'}], {duration:300, delay:k * 130, easing:EASE, fill:'backwards'}); r.querySelectorAll('.pad').forEach((d, i) => d.animate([{transform:'rotate(-200deg) scale(0)'}, {transform:'rotate(12deg) scale(1.25)', offset:.7}, {transform:'none'}], {duration:380, delay:k * 130 + 90 + i * 45, easing:'ease-out', fill:'backwards'})); });
  let z = 0; N.forEach((n, i) => pila[i].forEach((k, j) => { const e = E.querySelector(`.pa-q[data-k="${k}"]`), o = E.querySelector(`[data-o="${k}"]`); if (!e || !o) return; const A = o.getBoundingClientRect(), F = e.getBoundingClientRect(), dx = A.left + A.width / 2 - F.left - F.width / 2, dy = A.top + A.height / 2 - F.top - F.height / 2, s = A.width / F.width, d = t0 + z++ * paso, b = E.querySelector(`.pa-c[data-n="${n}"] b`);
    e.animate([{opacity:0, transform:`translate(${dx}px,${dy}px) scale(${s})`}, {opacity:1, transform:`translate(${dx}px,${dy}px) scale(${s})`, offset:.02}, {opacity:1, transform:`translate(${dx * .4}px,${Math.min(dy * .4, 0) - 26}px) scale(1.2) rotate(${(j % 2 ? 1 : -1) * 16}deg)`, offset:.6}, {opacity:1, transform:'none'}], {duration:520, delay:d, easing:'cubic-bezier(.3,0,.2,1)', fill:'backwards'});
    setTimeout(() => { if (!b.isConnected) return; b.textContent = ++cu[i]; b.animate([{transform:'scale(1.45)'}, {transform:'none'}], {duration:200, easing:'ease-out'}); if (j % 2 === 0) vib(5); }, d + 430); }));
  pa.t = setTimeout(() => { pa.busy = false; E.querySelectorAll('.pa-c b').forEach((b, i) => { b.textContent = c[i]; }); E.classList.add('fin'); }, t0 + tot * paso + 560);
}
const PA_CUB = `<svg viewBox="0 0 280 196" aria-hidden="true"><defs><linearGradient id="paCu" x1="0" x2="1"><stop offset="0" stop-color="#1F0F08"/><stop offset=".16" stop-color="#5A2F18"/><stop offset=".38" stop-color="#96552C"/><stop offset=".68" stop-color="#5E3019"/><stop offset="1" stop-color="#1A0C06"/></linearGradient><linearGradient id="paOr" x1="0" x2="1"><stop offset="0" stop-color="#6B4A12"/><stop offset=".38" stop-color="#FBE6A0"/><stop offset=".62" stop-color="#D9AE45"/><stop offset="1" stop-color="#5E3F0E"/></linearGradient></defs>
  <path d="M34 14Q36 8 44 7Q140-3 236 7Q244 8 246 14L270 172Q140 202 10 172Z" fill="url(#paCu)"/><path d="M36 11Q140-5 244 11Q140 26 36 11Z" fill="#B87445"/><path d="M31 36Q140 55 249 36L251.500 50Q140 70 28.500 50Z" fill="url(#paOr)"/><path d="M27 60Q140 80 253 60M16 144Q140 172 264 144" fill="none" stroke="#E8C08A" stroke-width="2" stroke-dasharray="7 6" opacity=".6"/><path d="M12.500 156Q140 185 267.500 156L270 172Q140 204 10 172Z" fill="url(#paOr)"/><circle cx="140" cy="112" r="42" fill="#F6E7C4" stroke="url(#paOr)" stroke-width="5"/></svg><span class="pa-em">${TUCAN}</span>`;

/* ================= LA CUADRILLA ================= */
const FRASES = [
  'Dice que viene a tomar una y cierra el garito.',
  'Su hígado ya tiene abogado.',
  'Especialista en desaparecer sin despedirse.',
  'Te hace el Bizum… algún día.',
  'Siempre conoce a alguien en la puerta.',
  'Su frase favorita: “la última y nos vamos”.',
  'Baila como si nadie mirase. Miran todos.',
  'Pide chupitos para todos sin consultar.',
  'Llega tarde, pero se va el último.',
  'El DJ le tiene miedo.',
  'Promete ir al gimnasio el domingo. No va.',
  'Cura las resacas con Aquarius y fe.',
  'Su móvil vive al 1 % desde 2019.',
  'Saluda al camarero por su nombre de pila.',
  'Ha perdido más chaquetas que noches ha salido.',
  'Dice “yo controlo” a las cuatro de la mañana.',
  'Maestría en “vamos a otro sitio”.',
  'Su taxi de vuelta cuesta más que la noche.',
  'Brinda por todo, hielo incluido.',
  'Saca las fotos que nadie quiere ver.',
  'Siempre tiene plan B, y plan C a las cinco.',
  'Habla inglés perfecto a partir de la tercera copa.',
  'Abraza a desconocidos con total confianza.',
  'La resaca le dura hasta el miércoles.',
  'Nunca paga entrada: siempre “va con lista”.',
  'Pide su canción y se va al baño cuando suena.',
  'Filósofo de barra a partir de medianoche.',
  'Se sabe todos los kebabs de Madrid.',
  'Jura que mañana no sale. Mañana sale.',
  'Guarda el ticket del guardarropa como un tesoro… y lo pierde.'
];
function hashStr(t){ let h = 2166136261; for (let i = 0; i < t.length; i++){ h ^= t.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
function frasesAsignadas(){
  // Cada persona recibe una frase fija, sin repetir dentro de la cuadrilla (por orden de llegada).
  const out = {}, used = new Set();
  [...people].sort((a,b) => (a.createdAt || 0) - (b.createdAt || 0) || a.id.localeCompare(b.id)).forEach(p => {
    let i = hashStr(p.id) % FRASES.length, n = 0;
    while (used.has(i) && n < FRASES.length){ i = (i + 1) % FRASES.length; n++; }
    used.add(i); out[p.id] = FRASES[i];
  });
  return out;
}
function chronEvents(range){
  const ev = [];
  allDrinks().forEach(d => { if (DMAP[d.t]) ev.push({ts:d.ts, night:d.night, pid:d.pid, icon:d.t, color:DMAP[d.t].hi, txt:`pidió ${DMAP[d.t].art}`}); });
  allFich().forEach(s => {
    const P = PLACES[s.t]; const where = s.place ? ` (${s.place})` : '';
    const con = s.con && person(s.con) ? ` con ${person(s.con).name}` : '';
    ev.push({ts:s.ts, night:s.night, pid:s.pid, icon:'login', color:P.hi, txt:`fichó ${P.en}${where}${con}`});
    if (s.out) ev.push({ts:s.out, night:s.night, pid:s.pid, icon:'logout', color:P.hi, txt:`salió ${P.de}${where} tras ${shortDur(sessDur(s))}`});
  });
  flat('fichajes').forEach(x => { if (x.t === 'voy' || x.t === 'casa') ev.push({ts:x.ts, night:x.night, pid:x.pid, icon:'casa', color:'#9BE0B0', txt:x.t === 'voy' ? 'se fue para casa' : 'llegó a casa, y de una pieza'}); });
  allBurdel().forEach(b => { const B = BURDEL[b.t]; if (!B) return; const f = person(b.for);
    ev.push({ts:b.ts, night:b.night, pid:b.pid, icon:b.t, color:B.nc, txt: b.t === 'lio' ? 'se lio con alguien' : b.t === 'koito' ? 'practicó el koito' : `hizo de celestino${f ? ' para ' + f.name : ''}`}); });
  return ev.filter(e => person(e.pid) && inRange(e.night, range)).sort((a,b) => b.ts - a.ts);
}
// pantallas largas partidas en apartados: solo se pinta el que miras
const partsHtml = (key, cur, list) => `<div class="parts" role="tablist">${list.map(([k, n]) => `<button role="tab" data-part="${k}" aria-selected="${k === cur}">${n}</button>`).join('')}</div>`;
const bindParts = (el, set) => el.querySelectorAll('[data-part]').forEach(b => b.onclick = () => { if (b.getAttribute('aria-selected') === 'true') return; vib(6); set(b.dataset.part); render(); const p = $('#view .parts-body'), bar = $('#view .parts');
  // si ibas por abajo, el apartado nuevo empieza justo debajo de los botones
  if (p && bar){ const d = p.getBoundingClientRect().top - bar.getBoundingClientRect().bottom; if (d < 0) window.scrollBy(0, d - 8); }
  enter(p); });
const periodFilter = r => { const nowK = tonightKey(); return {night: d => d.night === nowK, month: d => d.night.slice(0,7) === nowK.slice(0,7), all: () => true}[r]; };
const LITROS = {cerveza:.25, copa:.25, chupito:.04, tinto:.3, vino:.15, otros:.2, refresco:.33, agua:0};

/* ================= CUADRILLA: El grupo y El top =================
   Las dos pantallas comparten plantilla: un selector, un objeto protagonista y una sola ficha de color con lo importante. */
const MS_C = ['#C8412B', '#1F5B43', '#24509C', '#7A2B52', '#A35A12', '#146B70', '#4B3A8C', '#8A3324'], MS_R = {night:'Esta noche', month:'Este mes', all:'Siempre'};
const msColor = pid => MS_C[Math.max(0, [...people].sort((a, b) => (a.createdAt || 0) - (b.createdAt || 0) || a.id.localeCompare(b.id)).findIndex(p => p.id === pid)) % MS_C.length];
const MS_UN = {cerveza:['cerveza', 'cervezas'], copa:['copa', 'copas'], chupito:['chupito', 'chupitos'], tinto:['tinto', 'tintos'], vino:['vino', 'vinos'], otros:['rara', 'raras'], refresco:['refresco', 'refrescos'], agua:['agua', 'aguas']};
const msI = {casa:'<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/>', camino:'<path d="M5 12h13M13 6l6 6-6 6"/>', luna:'<path d="M20 14.500A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.500z"/>', mas:'<path d="M12 5v14M5 12h14"/>', todos:VIEWS.group.i, pulgar:'<path d="M7 11v9H4v-9zM7 11l4-7a2.2 2.2 0 0 1 2.5 2.500L13 10h5.500a2 2 0 0 1 2 2.400l-1.2 6A2 2 0 0 1 17.3 20H7"/>', foto:'<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>', galeria:'<rect x="4" y="5" width="16" height="14" rx="2"/><path d="M5 17l5-5 3 3 2-2 4 4"/>', cita:'<path d="M9 7H5v5h4v-1c0 2-1 3-3 4M19 7h-4v5h4v-1c0 2-1 3-3 4"/>'};
// la ficha: arriba a la izquierda lleva una muesca con una etiqueta negra
const msFicha = o => `<div class="ms-f" style="--k:${o.color}"><div class="ms-n"><span class="ms-e">${o.etq}</span></div><div class="ms-d">${o.dcha || ''}</div><div class="ms-b">
    <div class="ms-t"><h2>${o.tit}</h2><strong>${o.val || ''}</strong></div>${o.txt ? `<p>${o.txt}</p>` : ''}${o.chips && o.chips.length ? `<div class="ms-c">${o.chips.map(c => `<span>${c}</span>`).join('')}</div>` : ''}${o.medio || ''}${o.cta || ''}</div></div>`;
const msPeriodo = r => `<div class="ms-s" role="group" aria-label="Periodo">${Object.entries(MS_R).map(([k, v]) => `<button data-mr="${k}" aria-pressed="${k === r}">${v}</button>`).join('')}</div>`;
const msCta = (id, ico, txt, dcha) => `<button class="ms-x" id="${id}">${icoV(ico)}<b>${txt}</b><span>${dcha || ''}</span></button>`;
let ms = {r:null, quien:null, cat:'puntos'}, msViejo = {};
const msBebe = (r, pid) => { const f = periodFilter(r); return allDrinks().filter(d => DMAP[d.t] && person(d.pid) && (!pid || d.pid === pid) && f(d)); };
const msCuenta = l => Object.fromEntries([...DRINKS.map(d => d.k), 'agua'].map(k => [k, l.filter(d => d.t === k).length]));
function msRango(){ if (!ms.r) ms.r = ['night', 'month', 'all'].find(r => msBebe(r).some(d => d.t !== 'agua')) || 'night'; return ms.r; }
// deslizar el protagonista a los lados: lo sigue el dedo y, si pasa de un punto, cambia
function msDesliza(el, capa, pasa){
  let x0 = null, y0 = 0, dx = 0, on = false, t0 = 0; const C = () => typeof capa === 'function' ? capa() : capa;
  el.onpointerdown = e => { if (e.button || e.target.closest('label,[data-like],#foB')) return; x0 = e.clientX; y0 = e.clientY; dx = 0; on = false; t0 = performance.now(); };
  el.onpointermove = e => { if (x0 == null) return; dx = e.clientX - x0; if (!on){ if (Math.abs(dx) < 7) return; if (Math.abs(e.clientY - y0) > Math.abs(dx)){ x0 = null; return; } on = true; try { el.setPointerCapture(e.pointerId); } catch(z){} } holdAnim(600); const c = C(); c.style.transition = 'none'; c.style.transform = `translateX(${dx}px) rotate(${dx * .02}deg)`; };
  const fin = e => { if (x0 == null) return; x0 = null; if (!on) return; el.dataset.movido = 1; setTimeout(() => delete el.dataset.movido, 60); const v = Math.abs(dx) / Math.max(1, performance.now() - t0), c = C(), ok = e.type === 'pointerup' && (Math.abs(dx) > 70 || (Math.abs(dx) > 24 && v > .45)); if (ok && pasa(dx < 0 ? 1 : -1, dx) !== false) return; c.style.transition = 'transform .45s cubic-bezier(.2,1.4,.4,1)'; c.style.transform = ''; };
  el.onpointerup = el.onpointercancel = fin;
}
// el texto de la ficha cambia por piezas, de arriba abajo, sin repintar la página
function msCambia(host, html, dir = 1){
  const v = host.querySelector('.ms-f'), t = document.createElement('div'); t.innerHTML = html; const n = t.firstElementChild; if (!v || RM){ v ? v.replaceWith(n) : host.append(n); return n; }
  const h0 = v.offsetHeight, k0 = getComputedStyle(v).backgroundColor; v.replaceWith(n); const h1 = n.offsetHeight; holdAnim(700);
  n.animate([{backgroundColor:k0}, {backgroundColor:getComputedStyle(n).backgroundColor}], {duration:380, easing:'ease-out'}); if (Math.abs(h1 - h0) > 2){ n.style.overflow = 'clip'; n.animate([{height:h0 + 'px'}, {height:h1 + 'px'}], {duration:340, easing:EASE}).onfinish = () => { n.style.overflow = ''; }; }
  n.querySelectorAll('.ms-e,.ms-d,.ms-t h2,.ms-t strong,.ms-b>p,.ms-c>span').forEach((e, i) => e.animate([{opacity:0, transform:`translateX(${dir * 16}px)`, filter:'blur(5px)'}, {opacity:1, transform:'none', filter:'blur(0)'}], {duration:360, delay:i * 32, easing:EASE, fill:'backwards'})); return n;
}
const msEntra = el => { if (quietly || RM) return; el.classList.add('entra'); holdAnim(1300); setTimeout(() => el.classList.remove('entra'), 1300); };

/* ---------- El grupo: la bandeja ---------- */
const BJ_F = {1:[1], 2:[2], 3:[1, 2], 4:[2, 2], 5:[2, 3], 6:[3, 3], 7:[3, 4], 8:[4, 4], 9:[2, 3, 4], 10:[3, 3, 4], 11:[3, 4, 4], 12:[4, 4, 4]};
// hasta doce vasos en la bandeja; si hay más, se reparten en proporción (el total exacto va en la ficha)
function bjVasos(l){
  const c = msCuenta(l), ks = [...DRINKS.map(d => d.k), 'agua'].filter(k => c[k]), tot = ks.reduce((a, k) => a + c[k], 0); let q = Object.fromEntries(ks.map(k => [k, c[k]]));
  if (tot > 12){ q = Object.fromEntries(ks.map(k => [k, Math.max(1, Math.floor(c[k] / tot * 12))])); while (ks.reduce((a, k) => a + q[k], 0) > 12) q[ks.reduce((a, k) => q[k] > q[a] ? k : a, ks[0])]--; }
  const v = []; let hay = true, i = 0; while (hay){ hay = false; ks.forEach(k => { if (i < q[k]){ v.push({k}); hay = true; } }); i++; } return v;
}
function bjSitios(n){ const f = BJ_F[n] || [], S = n < 3 ? 150 : n < 5 ? 128 : n < 7 ? 112 : n < 9 ? 100 : 92, out = []; f.forEach((m, r) => { const y = (r - (f.length - 1) / 2) * (f.length > 2 ? 27 : 38), an = Math.min(S * .74, 250 / m) * (1 - Math.abs(y) * .0016); for (let i = 0; i < m; i++) out.push({x:(i - (m - 1) / 2) * an, y, s:S * (1 + y * .0022)}); }); return out; }
function bjPinta(capa, l, modo){ // modo: 'cae' (todas de nuevo), 'suma' (solo las que faltan) o nada
  const v = bjVasos(l), p = bjSitios(v.length), antes = capa.childElementCount; capa.innerHTML = v.map((b, i) => `<span class="bj-v" style="--x:${p[i].x.toFixed(1)}px;--y:${p[i].y.toFixed(1)}px;--s:${p[i].s.toFixed(0)}px"><i></i>${rwArt(b.k)}</span>`).join('') + (v.length ? '' : `<b class="bj-0">Ni una. De momento.</b>`);
  if (RM || !modo) return; const ns = [...capa.children].slice(modo === 'suma' ? antes : 0), b = capa.previousElementSibling; holdAnim(500 + ns.length * 75);
  ns.forEach((e, i) => { const d = 120 + i * 70, g = e.querySelector('svg,img'); if (!g) return; g.animate([{transform:'translateY(-300px) rotate(-16deg)', opacity:0}, {opacity:1, offset:.18}, {transform:'translateY(0) rotate(0) scale(1.08,.88)', offset:.56, easing:'ease-out'}, {transform:'translateY(-13px) rotate(3deg) scale(.98,1.03)', offset:.74, easing:'ease-in'}, {transform:'none'}], {duration:560, delay:d, easing:'cubic-bezier(.5,0,.9,.6)', fill:'backwards'}); e.firstElementChild.animate([{opacity:0, transform:'scale(.3)'}, {opacity:1, transform:'none'}], {duration:310, delay:d, fill:'backwards'}); });
  if (ns.length && b) b.animate([0, 1, -.8, .5, -.3, 0].map(q => ({transform:`rotate(${q}deg)`})), {duration:900, delay:430, easing:'ease-out'});
}
function msDonde(pid){ // en una etiqueta: dónde anda
  const s = openSession(pid); if (s) return {on:true, s, etq:`<i class="on"></i>${esc(s.place || PLACES[s.t].n)}`, dcha:`<em data-since-short="${s.ts}">${shortDur(Date.now() - s.ts)}</em> dentro`};
  const u = vuelta(pid); return u ? u.t === 'casa' ? {etq:`${icoV(msI.casa)}En casa`} : {etq:`${icoV(msI.camino)}De camino a casa`} : {etq:`${icoV(msI.luna)}Sin fichar`};
}
function grFicha(){
  const r = msRango(), pid = ms.quien, p = pid && person(pid), l = msBebe(r, pid), c = msCuenta(l), chips = Object.entries(c).filter(x => x[1]).map(([k, n]) => `${n} ${MS_UN[k][n > 1 ? 1 : 0]}`), alc = l.filter(d => d.t !== 'agua'), orden = people.map(q => [q.id, ptsOf(msBebe(r, q.id))]).filter(x => x[1] > 0).sort((a, b) => b[1] - a[1]);
  if (!p){ const dentro = people.filter(q => openSession(q.id)), lit = alc.reduce((a, d) => a + (LITROS[d.t] || 0), 0);
    return msFicha({color:'#241A16', etq:dentro.length ? `<i class="on"></i>${dentro.length} ${dentro.length > 1 ? 'fuera' : 'fuera'} ahora` : `${icoV(msI.luna)}Nadie fuera`, dcha:orden.length ? `${orden.length} de ${people.length} ${r === 'night' ? 'bebiendo' : 'han bebido'}` : '', tit:'La cuadrilla', val:`${fmtPts(ptsOf(alc))} pts`,
      txt:alc.length ? `${fmtPts(lit)} litros entre todos. ${orden[0] ? `${esc(person(orden[0][0]).name)} lleva ${orden.length > 1 ? 'la delantera' : 'toda la culpa'}.` : ''}` : l.length ? 'Solo agua. Mañana, como rosas.' : 'Bandeja limpia. Alguien tiene que empezar.', chips, medio:msPeriodo(r), cta:nochesG().length ? msCta('msCuenta', '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/>', 'Ver la cuenta', r === 'night' ? 'de la noche' : 'noche a noche') : ''}); }
  const d = msDonde(pid), pos = orden.findIndex(x => x[0] === pid), yo = pid === me, mio = openSession(me), junto = d.on && !yo && !(mio && mio.t === d.s.t && placeKey(mio.place) === placeKey(d.s.place));
  return msFicha({color:msColor(pid), etq:d.etq, dcha:d.dcha || (pos >= 0 ? `${pos + 1}.º de ${orden.length}` : ''), tit:esc(p.name), val:`${fmtPts(ptsOf(l))} pts`, txt:`«${esc(frasesAsignadas()[pid])}»`, chips, medio:msPeriodo(r),
    cta:junto ? msCta('msUne', PIN_P, 'Me uno', esc(d.s.place || PLACES[d.s.t].en)) : msCta('msVer', VIEWS.stats.i, yo ? 'Ver mis números' : 'Ver sus números', '')});
}
function renderGroup(){
  const el = $('#view'), r = msRango(); if (ms.quien && !person(ms.quien)) ms.quien = null;
  const gente = [...people].map(p => [p, !!openSession(p.id), ptsOf(msBebe('night', p.id))]).sort((a, b) => b[1] - a[1] || b[2] - a[2] || a[0].name.localeCompare(b[0].name, 'es')).map(x => x[0]), ids = [null, ...gente.map(p => p.id)];
  el.innerHTML = `<section class="ms" id="ms"><div class="ms-g" role="tablist" aria-label="De quién es la bandeja"><button role="tab" data-q="" aria-selected="${!ms.quien}"><span class="ms-o">${icoV(HUBS.cuadrilla.i)}</span><small>Todos</small></button>${gente.map(p => `<button role="tab" data-q="${esc(p.id)}" aria-selected="${ms.quien === p.id}"><span class="ms-o">${av(p)}</span>${openSession(p.id) ? '<i class="on"></i>' : ''}<small>${esc(p.name)}</small></button>`).join('')}<button data-inv><span class="ms-o">${icoV(msI.mas)}</span><small>Invitar</small></button></div>
    <div class="ms-h bj" id="bj"><div class="bj-b" aria-hidden="true"><i></i></div><div class="bj-c" id="bjC"></div></div>${grFicha()}
    <button class="ms-l" id="msCro">Todo lo que ha pasado</button></section>`;
  const S = el.querySelector('#ms'), capa = el.querySelector('#bjC'), firma = l => l.length; const l0 = msBebe(r, ms.quien), clave = `${r}|${ms.quien}`;
  capa.innerHTML = '<span></span>'.repeat(quietly && msViejo.bj === clave ? Math.min(12, msViejo.n) : 0); bjPinta(capa, l0, quietly ? msViejo.bj === clave && msViejo.n < bjVasos(l0).length ? 'suma' : '' : 'cae'); msViejo.bj = clave; msViejo.n = bjVasos(l0).length; msEntra(S);
  const liga = () => {
    S.querySelectorAll('[data-mr]').forEach(b => b.onclick = () => { if (ms.r === b.dataset.mr) return; vib(6); ms.r = b.dataset.mr; va(ms.quien, 1, true); });
    const q = i => S.querySelector(i), u = q('#msUne'), v = q('#msVer'), k = q('#msCuenta'); if (u) u.onclick = () => joinFriend(ms.quien); if (v) v.onclick = () => { statsPid = ms.quien; setView('stats', {arriba:true}); }; if (k) k.onclick = () => openCuenta(ms.r === 'night' ? {k:tonightKey()} : {});
  };
  const va = (id, dir, mismo, dx = 0) => { if (id === ms.quien && !mismo) return; ms.quien = id; vib(6); S.querySelectorAll('[data-q]').forEach(b => { const s = b.dataset.q === (id || ''); b.setAttribute('aria-selected', String(s)); if (s) b.parentElement.scrollTo({left:b.offsetLeft - b.parentElement.clientWidth / 2 + b.offsetWidth / 2, behavior:RM ? 'auto' : 'smooth'}); });
    const l = msBebe(ms.r, id), pon = () => { capa.style.transition = 'none'; capa.style.transform = ''; bjPinta(capa, l, 'cae'); }; msViejo.bj = `${ms.r}|${id}`; msViejo.n = bjVasos(l).length;
    if (RM || !capa.animate) pon(); else { holdAnim(900); const a = capa.animate([{transform:`translateX(${dx}px)`, opacity:1}, {transform:`translateX(${-dir * 420}px) rotate(${-dir * 5}deg)`, opacity:0}], {duration:190, easing:'cubic-bezier(.4,0,1,.6)'}); a.onfinish = pon; } msCambia(S, grFicha(), dir); S.append(S.querySelector('#msCro')); liga(); };
  S.querySelectorAll('[data-q]').forEach(b => b.onclick = () => { const id = b.dataset.q || null; va(id, Math.sign(ids.indexOf(id) - ids.indexOf(ms.quien)) || 1); });
  S.querySelector('[data-inv]').onclick = () => shareGroup(curG); S.querySelector('#msCro').onclick = openCronica;
  msDesliza(S.querySelector('#bj'), capa, (d, dx) => { va(ids[(ids.indexOf(ms.quien) + d + ids.length) % ids.length], d, false, dx); }); liga();
}
function openCronica(){
  const evs = chronEvents('30').slice(0, 60); let u = null;
  sheet(`<div class="bar-sh"><div class="bar-h"><h2>Todo lo que ha pasado</h2></div>${evs.length ? `<div class="cr-l">${evs.map(e => { const p = person(e.pid), h = e.night !== u ? `<h3>${e.night === tonightKey() ? 'Esta noche' : fmtNightLong(e.night)}</h3>` : ''; u = e.night; return `${h}<div class="cr-e"><time>${fmtTime(e.ts)}</time><span>${av(p)}</span><p><b>${esc(p.name)}</b> ${esc(e.txt)}</p></div>`; }).join('')}</div>` : '<p class="hint">Todavía nada. Qué raro.</p>'}</div>`, {label:'Todo lo que ha pasado'}).el.firstElementChild.style.touchAction = 'pan-y';
}

/* ---------- El top: los vasos ---------- */
const TP = {
  puntos:{n:'El más pedo', k:'#C8412B', liq:['#FFC94A', '#EE9A16'], et:'Rey de la barra', un:v => `${fmtPts(v)} pts`, q:['Los camareros le saludan por su nombre.', 'Tiene más cuenta abierta que el bar.', 'Su hígado ha pedido la baja voluntaria.', 'Le llaman el Grifo Humano.']},
  cerveza:{n:'Cervezas', k:'#96600B', et:'Barril humano', q:['Respeto. Y mucho baño.', 'Si le cortas, sale espuma.']}, copa:{n:'Copas', k:'#1F5C9E', et:'Mixólogo de barra', q:['Hielo, fe y poca memoria.', '«La última y nos vamos», dice.']}, chupito:{n:'Chupitos', k:'#B02A6B', et:'Rey del chupito', q:['Para dentro y sin pestañear.', 'Arriba, abajo y adiós.']},
  tinto:{n:'Tintos', k:'#B5362C', et:'Embajador del tinto', q:['Para él siempre es agosto.', 'Con limón, que es más sano.']}, vino:{n:'Vinos', k:'#6B2748', et:'Sumiller de bareto', q:['Le nota matices a madera. De la barra.', 'Lo huele, lo gira y se lo bebe igual.']}, refresco:{n:'Refrescos', k:'#3F7A12', et:'Conductor oficial', q:['Se acuerda de todo. Y lo va a contar.', 'Burbujas sí, resaca no.']}, otros:{n:'Raras', k:'#2F6B3A', et:'Explorador', q:['Pide lo que nadie sabe pronunciar.']},
  agua:{n:'Agua', k:'#146B8C', et:'Aquaman', liq:['#8FE3FF', '#2C9BD6'], q:['Más cabeza que nadie. Mañana se ríe él.', 'El único que se acordará de todo.']},
  bar:{n:'Horas de bar', k:'#1F5B43', liq:['#8AD6A4', '#2F8F63'], et:'Okupa del bar', un:v => shortDur(v), q:['Ya le cobran alquiler.', 'Tiene llave.']}, disco:{n:'Horas de disco', k:'#4B3A8C', liq:['#C4A8FF', '#7A55D6'], et:'Rey de la pista', un:v => shortDur(v), q:['No sale ni con agua caliente.', 'El DJ le llama por su nombre.']}};
function tpFilas(cat, r){
  const f = periodFilter(r), v = cat === 'bar' || cat === 'disco' ? pid => allFich().filter(s => s.pid === pid && s.t === cat).filter(f).reduce((a, s) => a + sessDur(s), 0) : cat === 'puntos' ? pid => ptsOf(msBebe(r, pid)) : pid => msBebe(r, pid).filter(d => d.t === cat).length;
  return people.map(p => ({p, v:v(p.id)})).filter(x => x.v > 0).sort((a, b) => b.v - a.v || a.p.name.localeCompare(b.p.name, 'es'));
}
const tpUn = (cat, v) => TP[cat].un ? TP[cat].un(v) : `${v} ${MS_UN[cat][v > 1 ? 1 : 0]}`, tpCorto = (cat, v) => cat === 'puntos' ? fmtPts(v < 100 ? v : Math.round(v)) : cat === 'bar' || cat === 'disco' ? shortDur(v).replace(/ (\d+)( min)?$/, '') : String(v);
function tpFicha(){
  const c = TP[ms.cat], f = tpFilas(ms.cat, ms.r), g = f[0], resto = f.slice(5); if (!g) return msFicha({color:'#241A16', etq:c.et, tit:'Vacante', val:'', txt:'Aquí no ha bebido nadie todavía. El puesto está libre.', medio:msPeriodo(ms.r)});
  const s = f[1], emp = f.filter(x => x.v === g.v); return msFicha({color:c.k, etq:c.et, dcha:s && emp.length < 2 ? `saca ${tpUn(ms.cat, Math.round((g.v - s.v) * 10) / 10)} a ${esc(s.p.name)}` : '', tit:emp.length > 1 ? 'Empate' : esc(g.p.name), val:tpUn(ms.cat, g.v), txt:emp.length > 1 ? `${esc(nombres(emp.map(x => x.p)))}, a la vez. Hace falta otra ronda.` : c.q[hashStr(g.p.id + ms.cat + ms.r) % c.q.length],
    medio:(resto.length ? `<div class="ms-m"><span><b>Los demás</b><small>también cuentan</small></span>${resto.slice(0, 4).map(x => `<span class="ms-q"><i>${av(x.p)}</i>${tpCorto(ms.cat, x.v)}</span>`).join('')}</div>` : '') + msPeriodo(ms.r), cta:nochesG().length ? msCta('tpC', '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/>', anoCuenta() && ms.r === 'all' ? `La cuenta de ${anoCuenta()}` : 'Ver la cuenta', ms.r === 'night' ? 'de la noche' : '') : ''});
}
const VS_D = 'M5 7L14 188Q15 197 24 197H48Q57 197 58 188L67 7', VS_I = 'M7 6L15.5 183Q16 189 22 189H50Q56 189 56.5 183L65 6Z';
let tpM = {}; // por persona: nivel y oleaje de su vaso
function tpVasos(host, anima){
  const c = TP[ms.cat], f = tpFilas(ms.cat, ms.r).slice(0, 5), max = f[0] ? f[0].v : 1, W = host.clientWidth || 360, n = Math.max(3, f.length), an = Math.min(92, W / n), liq = c.liq || LIQ[ms.cat], viejos = Object.fromEntries([...host.querySelectorAll('.vs:not(.fuera)')].map(e => [e.dataset.p, e]));
  const G = host.parentElement.style; G.setProperty('--a', liq[0]); G.setProperty('--b', liq[1]); const espuma = ms.cat === 'puntos' || ms.cat === 'cerveza';
  f.forEach((x, i) => { let e = viejos[x.p.id]; const px = (i - (f.length - 1) / 2) * an + W / 2; delete viejos[x.p.id];
    if (!e){ e = document.createElement('button'); e.className = 'vs'; e.dataset.p = x.p.id; e.innerHTML = `<svg viewBox="0 0 72 200" aria-hidden="true"><path class="vs-f" d="${VS_D}Z"/><g clip-path="url(#vsC)"><path class="vs-l"/><path class="vs-e"/><g class="vs-b">${[0, 1, 2, 3].map(j => `<circle cx="${20 + j * 10}" cy="0" r="${1.6 + j % 2}"/>`).join('')}</g></g><path class="vs-r" d="${VS_D}"/><ellipse class="vs-o" cx="36" cy="7" rx="31" ry="4.5"/><path class="vs-z" d="M15 22L21.5 168"/></svg><span class="vs-c"><i></i>${av(x.p)}</span><b></b><small></small>`; host.append(e); if (anima && !RM) e.animate([{opacity:0, translate:'0 40px'}, {opacity:1, translate:'0 0'}], {duration:420, delay:80 + i * 70, easing:EASE, fill:'backwards'}); else tpM[x.p.id] = null; e.style.transition = 'none'; e.style.transform = `translateX(${px - 36}px)`; void e.offsetWidth; e.style.transition = ''; }
    e.style.transform = `translateX(${px - 36}px)`; e.classList.toggle('uno', !i); e.setAttribute('aria-label', `${i + 1}. ${x.p.name}, ${tpUn(ms.cat, x.v)}`); e.querySelector('b').textContent = tpCorto(ms.cat, x.v); e.querySelector('small').textContent = x.p.name; e.onclick = () => { ms.quien = x.p.id; setView('group', {arriba:true}); };
    const m = tpM[x.p.id] = tpM[x.p.id] || {y:anima && !RM ? 0 : null, v:0, o:0, w:0}; m.to = .1 + .74 * x.v / max; if (m.y == null) m.y = m.to; m.t0 = performance.now() + (anima ? 160 + i * 90 : 0); m.o = anima && !RM ? 1 : 0; m.e = e; m.esp = espuma; m.f = i * 1.7; });
  Object.values(viejos).forEach(e => { delete tpM[e.dataset.p]; if (RM) return e.remove(); e.classList.add('fuera'); e.animate([{opacity:1}, {opacity:0, translate:'0 50px'}], {duration:220, easing:'ease-in', fill:'forwards'}).onfinish = () => e.remove(); });
  let u = performance.now(); const dib = m => { const Y = 189 - 180 * m.y, a = m.o * 7, P = q => Y + Math.sin(q / 72 * 5.2 + m.w + m.f) * a, d = `M-2 ${P(0).toFixed(1)}` + [12, 24, 36, 48, 60, 74].map(q => `L${q} ${P(q).toFixed(1)}`).join(''), s = m.e; s.querySelector('.vs-l').setAttribute('d', d + 'V200H-2Z'); s.querySelector('.vs-e').setAttribute('d', m.esp ? d + `V${(Y + 13).toFixed(1)}q-6 6-12 0t-13 0-13 0-13 0-13 0-14 0Z` : ''); const g = Math.atan2(P(50) - P(22), 28) * 57, c2 = s.querySelector('.vs-c'); c2.style.transform = `translate(-50%,${(P(36) * 1 - 33).toFixed(1)}px) rotate(${(g * .8).toFixed(1)}deg)`; s.querySelectorAll('.vs-b circle').forEach((b, j) => { const z = ((m.w * .16 + j * .27) % 1); b.setAttribute('cy', (189 - z * 180 * m.y).toFixed(1)); b.setAttribute('opacity', (m.o * .9 * (1 - z)).toFixed(2)); }); };
  if (anima && !RM) holdAnim(2300);
  const paso = t => { if (!host.isConnected) return; const dt = Math.min(.034, (t - u) / 1000); u = t; let vivo = false; Object.values(tpM).forEach(m => { if (!m || !m.e.isConnected || t < m.t0){ if (m && t < m.t0) vivo = true; return; } m.v += ((m.to - m.y) * 46 - m.v * 8.5) * dt; m.y += m.v * dt; m.w += dt * 7; m.o = Math.max(Math.min(1, Math.abs(m.v) * 1.5), m.o * (1 - dt * 1.5)); dib(m); if (m.o > .012 || Math.abs(m.v) > .002) vivo = true; else { m.o = 0; dib(m); } }); if (vivo) requestAnimationFrame(paso); };
  Object.values(tpM).forEach(m => m && m.e && m.e.isConnected && dib(m)); if (anima && !RM) requestAnimationFrame(paso);
}
function renderTop(){
  const el = $('#view'); msRango(); const cats = Object.keys(TP).filter(k => k === 'puntos' || tpFilas(k, ms.r).length); if (!cats.includes(ms.cat)) ms.cat = 'puntos';
  const pil = k => `<button role="tab" data-c="${k}" aria-selected="${k === ms.cat}">${DMAP[k] && k !== 'agua' ? rwArt(k) : IG[k] ? icoG(k) : IG.corona ? `<img class="ig" src="${IG.corona}.webp" alt="">` : ''}${TP[k].n}</button>`;
  el.innerHTML = `<section class="ms" id="ms"><svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><clipPath id="vsC"><path d="${VS_I}"/></clipPath><linearGradient id="vsG" x1="0" y1="0" x2="0" y2="1"><stop class="g1"/><stop offset="1" class="g2"/></linearGradient></defs></svg><div class="ms-p" role="tablist" aria-label="Categoría">${cats.map(pil).join('')}</div><div class="ms-h vss" id="vss"></div>${tpFicha()}<button class="ms-l" id="msPt">Cómo se puntúa</button></section>`;
  const S = el.querySelector('#ms'), H = S.querySelector('#vss'); if (!quietly) tpM = {}; else Object.values(tpM).forEach(m => m && (m.y = m.y)); tpVasos(H, !quietly); if (quietly) Object.keys(tpM).forEach(k => tpM[k] && (tpM[k].y = tpM[k].to)); msEntra(S);
  const liga = () => { S.querySelectorAll('[data-mr]').forEach(b => b.onclick = () => { if (ms.r === b.dataset.mr) return; vib(6); ms.r = b.dataset.mr; const n = Object.keys(TP).filter(k => k === 'puntos' || tpFilas(k, ms.r).length); if (!n.includes(ms.cat)) ms.cat = 'puntos'; const P = S.querySelector('.ms-p'), x = P.scrollLeft; P.innerHTML = n.map(pil).join(''); P.scrollLeft = x; ligaP(); va(1); }); const c = S.querySelector('#tpC'); if (c) c.onclick = () => openCuenta(anoCuenta() && ms.r === 'all' ? {y:anoCuenta()} : ms.r === 'night' ? {k:tonightKey()} : {}); };
  const va = dir => { tpVasos(H, true); msCambia(S, tpFicha(), dir); S.append(S.querySelector('#msPt')); liga(); };
  const ligaP = () => S.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { if (b.dataset.c === ms.cat) return; const l = [...S.querySelectorAll('[data-c]')], d = l.indexOf(b) - l.findIndex(x => x.dataset.c === ms.cat); ms.cat = b.dataset.c; vib(6); l.forEach(x => x.setAttribute('aria-selected', String(x === b))); b.parentElement.scrollTo({left:b.offsetLeft - b.parentElement.clientWidth / 2 + b.offsetWidth / 2, behavior:RM ? 'auto' : 'smooth'}); va(Math.sign(d)); });
  ligaP(); liga(); S.querySelector('#msPt').onclick = () => sheet(`<div class="bar-sh"><div class="bar-h"><h2>Cómo se puntúa</h2></div><p class="hint">Cuanto más fuerte, más puntos. El agua no suma, pero mañana se agradece.</p><div class="pt-l">${[...DRINKS].sort((a, b) => b.pts - a.pts).map(d => `<div>${rwArt(d.k)}<span>${esc(d.n)}</span><b>${fmtPts(d.pts)}</b></div>`).join('')}</div><p class="hint">Cada noche va de las ${NIGHT_CUTOFF_H}:00 a las ${NIGHT_CUTOFF_H}:00 del día siguiente: lo de las 4 de la mañana cuenta para la noche de antes.</p></div>`, {label:'Cómo se puntúa'});
}

/* ================= SNAPMATIC: la red social de la cuadrilla =================
   Portada: una foto cada vez. Al deslizar, la foto se encoge y se tiñe con los colores del logo, una cinta en S cruza la pantalla y la siguiente crece.
   Perfil: el del grupo, con sus tableros. Las frases abiertas también son publicaciones. Los comentarios van en «fichajes» (t:'coment'), como las frases. */
const SN = {pos:0, i:0, modo:'feed', f:{t:'todo'}, intro:false, id:null, entra:null}, SN_C = ['#F63087', '#F8676A', '#FF9A4D', '#9532C1', '#6B2BD9'];
const fotoR = (() => { try { return JSON.parse(store.get('ronda_fr') || '{}'); } catch(e){ return {}; } })(); // proporción de cada foto: nunca se recortan
document.addEventListener('load', e => { const i = e.target; if (!i.matches || !i.matches('.sn img[data-foto]') || !i.naturalWidth) return; const r = +(i.naturalWidth / i.naturalHeight).toFixed(4), id = i.dataset.foto; i.classList.add('ya'); const c = i.closest('.sn-c'), t = i.closest('.sn-ti'), va = fotoR[id] !== r; if (va){ fotoR[id] = r; store.set('ronda_fr', JSON.stringify(fotoR)); } if (c && va) snForma(c); else if (t) t.style.setProperty('--r', r); }, true);
const snFrId = f => `fr-${f.pid}-${f.ts}`;
function snPosts(){ return [...fotoList().map(f => ({k:'foto', id:f.id, pid:f.pid, ts:f.ts || 0, night:f.night, txt:f.caption || '', rot:f.rot, f})), ...frases().filter(f => abiertas(f.night)).map(f => ({k:'frase', id:snFrId(f), pid:f.de && person(f.de) ? f.de : null, por:f.pid, ts:f.ts, night:f.night, txt:f.txt, f}))].sort((a, b) => b.ts - a.ts); }
function snLista(){ const l = snPosts(), f = SN.f; return f.t === 'top' ? l.filter(p => likeCount(p.id)).sort((a, b) => likeCount(b.id) - likeCount(a.id) || b.ts - a.ts) : f.t === 'p' ? l.filter(p => p.pid === f.v || p.por === f.v) : f.t === 'mes' ? l.filter(p => (p.night || '').startsWith(f.v)) : f.t === 'frases' ? l.filter(p => p.k === 'frase') : l; }
const snCom = id => apuntes('coment').filter(c => c.f === id && c.txt && person(c.pid)).sort((a, b) => a.ts - b.ts);
const snHace = ts => { const m = Math.max(0, Date.now() - ts) / 6e4; return m < 1 ? 'ahora' : m < 60 ? `${m | 0} min` : m < 1440 ? `${m / 60 | 0} h` : m < 1440 * 7 ? `${m / 1440 | 0} d` : `${m / 10080 | 0} sem`; };
const snI = {com:'<path d="M20 11.500a7.5 7.5 0 0 1-11 6.600L4 19.500l1.5-4.600A7.5 7.5 0 1 1 20 11.500z"/>', env:'<path d="M20.5 3.500L10 14M20.5 3.500l-6.5 17-4-6.5-6.5-4z"/>', cor:'<path d="M12 20.500C5.5 16 3 12.7 3 9.200A4.7 4.7 0 0 1 12 7a4.7 4.7 0 0 1 9 2.200c0 3.5-2.5 6.8-9 11.300z"/>', mas:'<circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/>', cruz:'<path d="M6 6l12 12M18 6L6 18"/>', rot:'<path d="M4 20l1-5L16 4l4 4L9 19z"/><path d="M13 7l4 4"/>'};

/* ---- rotulador ---- */
const SN_T = {corona:'M12 80L7 34L30 56L50 16L70 56L93 34L88 80Z', chispa:'M50 6C54 38 62 46 94 50C62 54 54 62 50 94C46 62 38 54 6 50C38 46 46 38 50 6Z', rizo:'M4 60C14 20 26 20 30 50S44 84 52 50 66 16 74 48 90 76 97 40', rayos:'M22 90L6 66M46 74L38 36M72 72L84 42', flecha:'M8 16C34 6 66 20 72 70M52 58L73 76L88 50', cor:'M50 88C12 60 6 36 22 22C36 10 48 20 50 34C52 20 64 10 78 22C94 36 88 60 50 88Z', zig:'M3 66L19 32L35 66L51 32L67 66L83 32L97 60', rayo:'M60 4L22 54H48L38 96L80 40H53Z', equis:'M14 14L86 86M86 14L14 86', subr:'M3 40C30 26 70 26 97 34M14 64C40 54 66 54 88 60', ole:'M50 14C22 14 12 34 12 50S24 88 50 88 90 70 90 50 78 14 50 14Z'};
// cada juego: [trazo, esquina, tamaño (% del lado corto), giro, color, grosor]
const SN_J = {corona:{n:'Corona', l:[['corona', 'tr', 27, 13, 2, 9], ['chispa', 'bl', 15, -8, 0, 6], ['rayos', 'tl', 17, -14, 3, 7]]}, amor:{n:'Amor', l:[['cor', 'tr', 23, 14, 0, 9], ['cor', 'mr', 12, -16, 2, 7], ['rizo', 'bl', 30, -8, 3, 7]]}, caos:{n:'Caos', l:[['rayo', 'tr', 25, 10, 2, 8], ['zig', 'bl', 32, -7, 0, 8], ['equis', 'mr', 11, 8, 4, 8]]}, mira:{n:'Mira', l:[['flecha', 'tr', 27, 6, 0, 9], ['ole', 'ml', 12, 0, 2, 7], ['chispa', 'br', 17, 9, 3, 6]]}, brillo:{n:'Brillo', l:[['chispa', 'tr', 26, 6, 2, 7], ['chispa', 'mr', 13, 20, 0, 6], ['chispa', 'bl', 18, -12, 4, 6], ['subr', 'br', 26, -5, 1, 7]]}, nada:{n:'Sin nada', l:[]}};
const snJuego = p => SN_J[p.rot] ? p.rot : ['corona', 'amor', 'caos', 'mira', 'brillo'][hashStr(p.id) % 5];
function snTrazos(j, W, H){ // los trazos ya colocados sobre una foto de W×H, en píxeles
  const m = Math.min(W, H * 1.15), out = [], b = 4, o = 9; // el marco, a mano: una vuelta y pico que no cierra del todo
  if (j !== 'nada') out.push({d:`M${o} ${H * .1}C${b} ${H * .02} ${W * .06} ${b} ${W * .16} ${b + 2}C${W * .5} ${-b} ${W * .8} ${b * 2} ${W - b * 2} ${b}C${W + b} ${H * .3} ${W - b * 2} ${H * .7} ${W - b} ${H - b * 2}C${W * .7} ${H + b} ${W * .3} ${H - b * 2} ${b} ${H - b}C${-b} ${H * .7} ${b * 2} ${H * .35} ${b + 1} ${H * .05}`, c:'g', w:7, x:0, y:0, s:1, r:0, m:1});
  SN_J[j].l.forEach(([t, e, z, r, c, w]) => { const S = m * z / 100, q = S * .34, x = e[1] === 'l' ? -q : W - S + q, y = e[0] === 't' ? -q : e[0] === 'b' ? H - S + q * .5 : H * .42; out.push({d:SN_T[t], c:SN_C[c], w:w * Math.min(1, m / 330) * 100 / S, x, y, s:S / 100, r}); }); return out;
}
const snDib = (j, W, H) => `<svg class="sn-d" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" aria-hidden="true">${snTrazos(j, W, H).map((t, i) => `<g transform="translate(${t.x.toFixed(1)} ${t.y.toFixed(1)}) rotate(${t.r} ${(t.s * 50).toFixed(1)} ${(t.s * 50).toFixed(1)}) scale(${t.s.toFixed(4)})" fill="none" stroke-linecap="round" stroke-linejoin="round" style="--k:${i}">${t.m ? '' : `<path d="${t.d}" pathLength="1" stroke="#fff" stroke-width="${(t.w * 1.7).toFixed(1)}"/>`}<path class="${t.m ? 'm' : ''}" d="${t.d}" pathLength="1" stroke="${t.c === 'g' ? 'url(#snM)' : t.c}" stroke-width="${t.w.toFixed(1)}"/></g>`).join('')}</svg>`;
const SN_DEF = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><linearGradient id="snM" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#F63087"/><stop offset=".45" stop-color="#FF9A4D"/><stop offset="1" stop-color="#6B2BD9"/></linearGradient><linearGradient id="snK" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#F63087"/><stop offset="1" stop-color="#FF9A4D"/></linearGradient></defs></svg>`;
const snLogo = c => `<span class="sn-lg ${c || ''}"><img src="snap/logo.webp" alt=""><b>snap</b><i>matic</i></span>`;

/* ---- una publicación ---- */
const snVid = (cls, ico, n, lbl, x = '') => `<button class="sn-v ${cls}" aria-label="${lbl}" ${x}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ico}</svg><span>${n || ''}</span></button>`;
function snCarta(p){
  const c = document.createElement('article'), q = person(p.pid), n = likeCount(p.id), k = snCom(p.id).length, por = p.por && person(p.por), mia = p.k === 'foto' ? p.pid === me : p.por === me || p.pid === me; c.className = 'sn-c ' + p.k; c.dataset.id = p.id;
  c.innerHTML = `<div class="sn-x">${p.k === 'foto' ? `<img data-foto="${p.id}" ${isImg(imgCache[p.id]) ? `src="${imgCache[p.id]}"` : ''} alt="${esc(p.txt || 'Foto de ' + (q ? q.name : ''))}" draggable="false">` : `<div class="sn-fr" style="--h:${hashStr(p.id) % 3}"><i>“</i><p>${esc(p.txt)}</p></div>`}<i class="sn-du"></i><div class="sn-dd"></div>
    <div class="sn-au"><span>${q ? av(q) : '🤷'}</span><p><b>${esc(q ? q.name : 'Alguien de fuera')}</b><small>${p.k === 'frase' ? `lo dijo ${fmtNight(p.night).split(' ').slice(0, 3).join(' ')}` : snHace(p.ts)}</small></p></div>${mia ? `<button class="sn-ma" aria-label="Más opciones">${icoV(snI.mas)}</button>` : ''}
    <div class="sn-ba"><div class="sn-co" aria-live="off"></div>${p.k === 'foto' && p.txt ? `<div class="sn-cap"><span>${esc(p.txt)}</span></div>` : ''}</div></div>
    <div class="sn-ac">${snVid('lk', snI.cor, n, `Me gusta, ${n}`, `aria-pressed="${iLiked(p.id)}"`)}${snVid('co', snI.com, k, `Comentar, ${plural(k, 'comentario', 'comentarios')}`)}${p.k === 'foto' ? snVid('en', snI.env, '', 'Mandar al grupo') : `<em>apuntado por ${esc(por ? por.name : 'alguien')}</em>`}</div>`;
  c._p = p; if (p.k === 'foto') needImg(p.id); return c;
}
function snForma(c){ // la caja toma la forma de la foto y se dibuja encima lo suyo
  const f = c.parentElement; if (!f) return; const W = f.clientWidth - 30, H = f.clientHeight - 92, x = c.querySelector('.sn-x'), r = c._p.k === 'frase' ? .84 : fotoR[c._p.id] || .8, w = Math.min(W, H * r), h = w / r; x.style.width = w.toFixed(1) + 'px'; x.style.height = h.toFixed(1) + 'px'; c.querySelector('.sn-ac').style.width = Math.max(w, 268) + 'px'; c.querySelector('.sn-dd').innerHTML = snDib(snJuego(c._p), Math.round(w), Math.round(h));
}

/* ---- portada: el gesto ---- */
const snS = k => k <= 0 ? 0 : k >= 1 ? 1 : k * k * (3 - 2 * k);
let snM = null; // lo montado: {el, H, W, cs, cx, meta, v, drag, raf, rafagas, habla}
function snPinta(){
  const m = snM, {W, H, cx} = m, l = m.l, pos = SN.pos;
  for (const [i, c] of m.cs){ const d = i - pos, q = Math.min(1, Math.abs(d)), a = d < 0 ? -1 : 1, k = snS(q * 2), z = 1 - .58 * k + (m.pop && Math.abs(d) < .2 ? m.pop : 0), y = a * (H * .25 * k + Math.max(0, q - .5) * H * 1.3), x = a * Math.sin(Math.PI * q) * W * .1, r = -a * Math.sin(Math.PI * q) * 8;
    c.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) rotate(${r.toFixed(2)}deg) scale(${z.toFixed(4)})`; c.style.visibility = q >= .995 ? 'hidden' : ''; c.style.setProperty('--du', (snS(q * 2.2) * .92).toFixed(3)); c.style.setProperty('--ch', (1 - Math.min(1, q * 5)).toFixed(3)); if (q > .35 && c.classList.contains('viva')) snCalla(c); }
  // cinta y figuritas
  cx.clearRect(0, 0, W, m.HC); const b = Math.floor(pos), p = pos - b; if (p > .002 && p < .998 && b >= 0 && b < l.length - 1) snCinta(cx, W, m.HC, p, b % 2 ? -1 : 1, b); const t = performance.now(); m.rafagas = m.rafagas.filter(r => t - r.t < 900); m.rafagas.forEach(r => snFiguras(cx, r.x, r.y, (t - r.t) / 900, r.s, 112));
  m.el.style.setProperty('--gy', (pos * -34).toFixed(1) + 'px'); m.el.style.setProperty('--gr', (pos * 47).toFixed(1) + 'deg');
}
function snCinta(c, W, H, p, s, seed){ // la S del logo, de abajo arriba
  const N = 44, u1 = 1 - snS(p * 1.45), u0 = 1 - snS(p * 1.45 - .45), P = u => [W / 2 + Math.sin(u * Math.PI * 2) * W * .37 * s, -90 + (H + 180) * u], g = c.createLinearGradient(0, 0, W, H), e = Math.sin(Math.PI * p); g.addColorStop(0, '#9532C1'); g.addColorStop(.3, '#F63087'); g.addColorStop(.6, '#F8676A'); g.addColorStop(1, '#FF9A4D'); if (u0 - u1 < .01) return;
  const traza = dx => { c.beginPath(); for (let i = 0; i <= N; i++){ const q = P(u1 + (u0 - u1) * i / N); i ? c.lineTo(q[0] + dx, q[1]) : c.moveTo(q[0] + dx, q[1]); } }; c.lineCap = c.lineJoin = 'round'; const w = 30 + 30 * e;
  traza(0); c.lineWidth = w + 11; c.strokeStyle = '#fff'; c.stroke(); traza(0); c.lineWidth = w; c.strokeStyle = g; c.stroke(); traza(w * .27); c.lineWidth = w * .34; c.strokeStyle = 'rgba(80,10,110,.2)'; c.stroke(); traza(-w * .3); c.lineWidth = w * .12; c.strokeStyle = 'rgba(255,255,255,.42)'; c.stroke();
  for (let i = 0; i < 10; i++){ const a = i / 10 * 6.283 + seed, R = 60 + rndN(seed * 9 + i) * W * .42; snFig(c, i % 4, W / 2 + Math.cos(a + p) * R, H / 2 + Math.sin(a + p) * R * 1.25, (7 + rndN(i + seed) * 9) * e, p * 5 + i, SN_C[i % 5]); }
}
const rndN = n => { const x = Math.sin(n * 91.7 + 47.3) * 43758.5; return x - Math.floor(x); };
function snFig(c, k, x, y, r, a, col){ if (r < .6) return; c.save(); c.translate(x, y); c.rotate(a); c.strokeStyle = c.fillStyle = col; c.lineWidth = Math.max(1.6, r * .32); c.lineCap = 'round'; c.beginPath(); if (k === 0){ c.arc(0, 0, r, 0, 7); c.stroke(); } else if (k === 1){ c.strokeRect(-r * .75, -r * .75, r * 1.5, r * 1.5); } else if (k === 2){ c.moveTo(-r * 1.6, 0); c.bezierCurveTo(-r * .8, -r * 1.4, -r * .2, r * 1.2, r * .4, 0); c.quadraticCurveTo(r, -r, r * 1.6, 0); c.stroke(); } else { for (let i = 0; i < 4; i++){ c.rotate(Math.PI / 2); c.moveTo(0, -r * 1.5); c.quadraticCurveTo(r * .18, -r * .18, r * 1.5, 0); } c.moveTo(0, -r * 1.5); for (let i = 0; i < 4; i++){ const b = i * Math.PI / 2; c.quadraticCurveTo(Math.sin(b + .785) * r * .3, -Math.cos(b + .785) * r * .3, Math.sin(b + Math.PI / 2) * r * 1.5, -Math.cos(b + Math.PI / 2) * r * 1.5); } c.fill(); } c.restore(); }
function snFiguras(c, x, y, k, s, R, col){ const e = 1 - (1 - k) ** 3, f = k > .55 ? 1 - (k - .55) / .45 : 1; for (let i = 0; i < 13; i++){ const a = col ? .42 - i / 12 * 3.95 : i / 13 * 6.283 + rndN(s + i) * .5, d = col ? 96 + rndN(s + i + 30) * (R - 96) * e : (.35 + rndN(s + i + 30) * .75) * R * e; snFig(c, i % 4, x + Math.cos(a) * d, y + Math.sin(a) * d + k * k * 16, (4 + rndN(s + i + 60) * 7) * R / 112 * f, k * 3 * (i % 2 ? 1 : -1) + i, col || SN_C[i % 5]); } c.beginPath(); c.arc(x, y, R * .92 * e, 0, 7); c.lineWidth = Math.max(.1, 20 * (1 - k) ** 2 * R / 112); c.strokeStyle = col || '#F63087'; c.globalAlpha = .5 * (1 - k); c.stroke(); c.globalAlpha = 1; }
function snCartas(){ // solo tres en pantalla: la que miras, la de antes y la de después
  const m = snM, b = Math.round(SN.pos), l = m.l; for (const [i, c] of [...m.cs]) if (Math.abs(i - b) > 1 || !l[i] || l[i].id !== c.dataset.id){ snCalla(c); c.remove(); m.cs.delete(i); }
  for (let i = b - 1; i <= b + 1; i++) if (l[i] && !m.cs.has(i)){ const c = snCarta(l[i]); m.pista.appendChild(c); m.cs.set(i, c); snForma(c); } [2, 3].forEach(j => { const p = l[b + j]; if (p && p.k === 'foto') needImg(p.id); });
}
function snPaso(t){
  const m = snM; if (!m || !m.el.isConnected) return; m.raf = 0; const dt = Math.min(.032, (t - m.t) / 1000 || .016); m.t = t; let vivo = m.rafagas.length > 0;
  if (m.drag && m.drag.on){ const b0 = Math.round(SN.pos); SN.pos += (m.drag.to - SN.pos) * Math.min(1, dt * 30); if (Math.round(SN.pos) !== b0){ vib(7); snCartas(); } vivo = true; }
  else if (m.meta != null){ const d = SN.pos - m.meta; m.v += (-d * 150 - m.v * 21) * dt; const b0 = Math.round(SN.pos); SN.pos += m.v * dt; if (Math.round(SN.pos) !== b0){ vib(7); snCartas(); } if (Math.abs(d) < .0012 && Math.abs(m.v) < .012){ SN.pos = m.meta; m.meta = null; m.v = 0; snLlega(); } else { if (Math.abs(d) < .06 && !m.lista){ m.lista = 1; snLlega(); } vivo = true; } }
  snPinta(); if (vivo) snYa();
}
const snYa = () => { if (snM && !snM.raf){ snM.raf = requestAnimationFrame(snPaso); } };
function snVe(i){ const m = snM, n = Math.max(0, Math.min(m.l.length - 1, i)); if (RM){ SN.pos = n; snCartas(); snPinta(); snLlega(); return; } m.meta = n; m.lista = 0; m.t = performance.now(); holdAnim(900); snYa(); }
function snLlega(){ const m = snM, i = Math.round(m.meta ?? SN.pos), c = m.cs.get(i); if (!c || !m.l[i]) return; SN.i = i; SN.id = m.l[i].id; if (!c.classList.contains('viva')){ c.classList.add('viva'); snHabla(c); } const p = m.el.querySelector('.sn-pr'); if (p) p.style.setProperty('--n', m.l.length > 1 ? i / (m.l.length - 1) : 0); }

/* ---- los comentarios hablan solos ---- */
const snPal = t => esc(t).split(/(\s+)/).map((w, i) => /\s/.test(w) ? w : `<span style="--i:${i / 2}">${w}</span>`).join('');
const snBur = (c, ani) => { const p = person(c.pid), b = document.createElement('div'); b.className = 'sn-bu' + (ani ? ' ani' : ''); b.innerHTML = `<span>${av(p)}</span><p><b>${esc(p.name)}</b> ${ani ? snPal(c.txt) : esc(c.txt)}</p>`; return b; };
function snCalla(c){ c.classList.remove('viva'); clearTimeout(c._h); c._h = 0; const h = c.querySelector('.sn-co'); if (h) h.textContent = ''; }
function snHabla(c, desde = 0){
  const h = c.querySelector('.sn-co'), l = snCom(c._p.id).slice(desde ? desde : -6); clearTimeout(c._h); const mx = c.querySelector('.sn-x').offsetHeight < 320 ? 0 : 1; let i = 0; if (!l.length) return; if (RM){ l.slice(-1 - mx).forEach(x => h.append(snBur(x))); return; }
  const sale = () => { if (!c.isConnected || !c.classList.contains('viva')) return; const b = snBur(l[i], true), v = [...h.children].filter(e => !e.dataset.f); h.append(b); const H = b.offsetHeight + 7; v.forEach((e, j) => { e.animate([{transform:`translateY(${H}px)`}, {transform:'none'}], {duration:420, easing:'cubic-bezier(.2,1.25,.4,1)'}); if (v.length - j > mx){ e.dataset.f = 1; e.animate([{opacity:1, filter:'blur(0)'}, {opacity:0, filter:'blur(6px)'}], {duration:300, fill:'forwards'}).onfinish = () => e.remove(); } }); vib(4); if (++i < l.length) c._h = setTimeout(sale, 1250 + Math.min(1500, l[i - 1].txt.length * 26)); };
  c._h = setTimeout(sale, desde ? 60 : 850);
}

/* ---- me gusta, comentar, mandar ---- */
function darLike(id, pid, pinta){
  if (pid === me){ toast(rand(['No vale votarte a ti mismo, tramposo.', 'Darte me gusta a ti es muy triste.', 'Buen intento.'])); return false; } if (!canWrite()) return false; const key = `${id}__${me}`, ref = db.collection('likes').doc(key);
  if (likes[key]){ delete likes[key]; pinta(); ref.delete().catch(e => toast(writeErrMsg(e))); return false; } const d = {photo:id, pid:me, ts:Date.now()}; likes[key] = d; pinta(); vib(20); ref.set(d).catch(e => { delete likes[key]; pinta(); toast(writeErrMsg(e)); }); return true;
}
const toggleLike = id => { const f = fotos[id]; if (f) darLike(id, f.pid, render); };
function snLike(c, x, y, solo){ // solo: el doble toque nunca quita el me gusta
  const p = c._p, m = snM, r = m.el.querySelector('.sn-f').getBoundingClientRect(), b = c.querySelector('.lk').getBoundingClientRect(); if (x == null){ x = b.left + 26; y = b.top + 20; } const ya = iLiked(p.id); if (!(solo && ya) && !darLike(p.id, p.pid || p.por, () => snCuenta(c)) ) return; if (RM) return;
  if (!m.rafagas.length) m.t = performance.now(); m.rafagas.push({x:x - r.left, y:y - r.top, t:performance.now(), s:Math.random() * 99}); snYa(); const h = document.createElement('div'); h.className = 'sn-cz'; h.style.left = x + 'px'; h.style.top = y + 'px'; h.innerHTML = `<svg viewBox="0 0 100 100"><path class="a" d="${SN_T.cor}" pathLength="1"/><path class="b" d="${SN_T.cor}" pathLength="1"/></svg>`; document.body.appendChild(h); setTimeout(() => h.remove(), 1250); holdAnim(1300);
}
function snCuenta(c){ const p = c._p, n = likeCount(p.id), k = snCom(p.id).length, a = c.querySelector('.lk'), b = c.querySelector('.co'); [[a, n], [b, k]].forEach(([e, v]) => { const s = e.querySelector('span'), t = v ? String(v) : ''; if (s.textContent !== t){ s.textContent = t; if (!RM && t) s.animate([{transform:'translateY(9px) scale(.6)', opacity:0}, {transform:'none', opacity:1}], {duration:320, easing:'cubic-bezier(.2,1.5,.4,1)'}); } }); a.setAttribute('aria-pressed', String(iLiked(p.id))); }
function snComenta(c){
  const p = c._p, fila = x => `<div class="sn-li" data-t="${x.ts}"><span>${av(person(x.pid))}</span><p><b>${esc(person(x.pid).name)}</b> ${esc(x.txt)}<small>${snHace(x.ts)}${x.pid === me ? ` · <button type="button" data-q="${x.ts}" data-d="${x.doc}">Quitar</button>` : ''}</small></p></div>`, n0 = snCom(p.id).length;
  const s = sheet(`<div class="bar-sh sn-sh"><div class="bar-h"><h2>Comentarios</h2></div><div class="sn-ls"></div><form class="sn-es" autocomplete="off"><span>${av(person(me))}</span><input class="txt" maxlength="140" placeholder="${esc(rand(['Di algo de lo que te arrepientas', 'Sé amable. O no.', 'Suelta la pulla']))}" aria-label="Tu comentario" enterkeyhint="send"><button aria-label="Publicar">${icoV(snI.env)}</button></form></div>`, {label:'Comentarios'}), L = s.el.querySelector('.sn-ls'), I = s.el.querySelector('input'); s.el.firstElementChild.style.touchAction = 'pan-y'; s.el.classList.add('sn-hoja');
  const pinta = () => { const l = snCom(p.id); L.innerHTML = l.length ? l.map(fila).join('') : '<p class="sn-va">Todavía nadie ha abierto la boca.</p>'; L.scrollTop = L.scrollHeight; }; pinta(); let nuevos = 0;
  L.onclick = e => { const b = e.target.closest('[data-q]'); if (!b) return; removeItem('fichajes', b.dataset.d, Number(b.dataset.q)); setTimeout(() => { pinta(); snCuenta(c); }, 0); };
  s.el.querySelector('form').onsubmit = e => { e.preventDefault(); const txt = I.value.trim().replace(/\s+/g, ' '); if (!txt || !canWrite()) return; addItem('fichajes', 'coment', {f:p.id, txt, g:curG || MIB}); nuevos++; I.value = ''; pinta(); snCuenta(c); vib(12); const u = L.lastElementChild; if (u && !RM) u.animate([{opacity:0, transform:'translateY(16px) scale(.94)'}, {opacity:1, transform:'none'}], {duration:320, easing:'cubic-bezier(.2,1.3,.4,1)'}); };
  const o = new MutationObserver(() => { if (s.el.isConnected && !s.el.classList.contains('yendo')) return; o.disconnect(); if (nuevos && c.isConnected && c.classList.contains('viva')) snHabla(c, n0); }); o.observe(document.body, {childList:true, subtree:true, attributes:true, attributeFilter:['class']}); if (!n0) setTimeout(() => I.focus(), 350);
}
async function snManda(c){ // la foto con su rotulador y la firma de Snapmatic
  const p = c._p, src = imgCache[p.id]; if (!isImg(src)) return; const im = await loadSrc(src), lg = await loadSrc('snap/logo.webp'), W = 1080, H = Math.round(W * im.naturalHeight / im.naturalWidth), M = 64, cv = document.createElement('canvas'); cv.width = W + M * 2; cv.height = H + M * 2 + 96; const x = cv.getContext('2d'); x.fillStyle = '#F7F6FB'; x.fillRect(0, 0, cv.width, cv.height); x.translate(M, M); x.save(); x.beginPath(); x.roundRect ? x.roundRect(0, 0, W, H, 60) : x.rect(0, 0, W, H); x.clip(); x.drawImage(im, 0, 0, W, H); x.restore();
  const e = W / 366, g = x.createLinearGradient(0, 0, 366, H / e); g.addColorStop(0, '#F63087'); g.addColorStop(.45, '#FF9A4D'); g.addColorStop(1, '#6B2BD9'); x.save(); x.scale(e, e); x.lineCap = x.lineJoin = 'round'; snTrazos(snJuego(p), 366, H / e).forEach(t => { x.save(); x.translate(t.x, t.y); x.translate(t.s * 50, t.s * 50); x.rotate(t.r * Math.PI / 180); x.translate(-t.s * 50, -t.s * 50); x.scale(t.s, t.s); const d = new Path2D(t.d); if (!t.m){ x.strokeStyle = '#fff'; x.lineWidth = t.w * 1.7; x.stroke(d); } x.strokeStyle = t.c === 'g' ? g : t.c; x.lineWidth = t.w; x.stroke(d); x.restore(); }); x.restore();
  await document.fonts.load('700 50px Poppins'); x.drawImage(lg, 0, H + 44, 80 * lg.naturalWidth / lg.naturalHeight, 80); x.textBaseline = 'middle'; x.font = '700 50px Poppins'; x.fillStyle = '#401986'; x.fillText('snap', 112, H + 86); const w = x.measureText('snap').width; x.font = '400 50px Poppins'; x.fillStyle = '#F0506A'; x.fillText('matic', 112 + w, H + 86); x.textAlign = 'right'; x.font = '600 38px Poppins'; x.fillStyle = '#401986'; x.fillText('@' + person(p.pid).name, W, H + 86);
  const bl = await new Promise(r => cv.toBlob(r, 'image/jpeg', .92)), f = new File([bl], 'snapmatic.jpg', {type:'image/jpeg'}); if (puedeEnviar(f)){ try { await navigator.share({files:[f]}); return; } catch(z){ if (z && z.name === 'AbortError') return; } } const a = document.createElement('a'); a.href = URL.createObjectURL(f); a.download = f.name; document.body.appendChild(a); a.click(); a.remove();
}
const loadSrc = s => new Promise((r, n) => { const i = new Image(); i.onload = () => r(i); i.onerror = n; i.src = s; });
function snMas(c){
  const p = c._p, f = p.f, ops = p.k === 'foto' ? [['borra', 'Retirar la foto']] : p.por === me ? [['quita', 'Quitar esta frase']] : [['veto', 'Yo no dije eso']]; const s = sheet(`<div class="bar-sh sn-sh"><div class="bar-h"><h2>¿Seguro?</h2></div><p class="hint">${p.k === 'foto' ? 'Se borra para todos y no se puede recuperar.' : 'Desaparece de Snapmatic para toda la cuadrilla.'}</p>${ops.map(([k, t]) => `<button class="sn-op" data-k="${k}">${t}</button>`).join('')}</div>`, {label:'Más opciones'}); s.el.classList.add('sn-hoja');
  s.el.querySelector('[data-k]').onclick = async e => { const k = e.currentTarget.dataset.k; if (!canWrite()) return; s.close(); if (k === 'quita') return removeItem('fichajes', f.doc, f.ts); if (k === 'veto'){ const {id, item} = addItem('fichajes', 'veto', {f:f.ts, p:f.pid}); quiet(); toast('Borrada del acta. Todos sabemos lo que dijiste.', {label:'Deshacer', fn:() => undoAdd('fichajes', id, item.ts)}); return; }
    try { await db.collection('fotos').doc(p.id).delete(); db.collection('fotoimg').doc(p.id).delete().catch(() => {}); delete fotos[p.id]; quiet(); toast('Foto retirada. Aquí no ha pasado nada.'); } catch(z){ toast(writeErrMsg(z)); } };
}

/* ---- montaje de la portada ---- */
function snFeed(S){
  const l = snLista(), F = S.querySelector('.sn-f'); if (!l.length){ snM = null; F.innerHTML = `<div class="sn-nada"><svg viewBox="0 0 100 100" aria-hidden="true"><path d="${SN_T.ole}" pathLength="1"/></svg><h2>Aquí no hay nada</h2><p>Ni una foto, ni una frase. O sois muy buenos, o muy discretos.</p></div>`; return; }
  const i = Math.max(0, l.findIndex(p => p.id === SN.id)); SN.pos = SN.i = i; SN.id = l[i].id;
  F.innerHTML = `<canvas class="sn-cv" aria-hidden="true"></canvas><div class="sn-pi"></div><i class="sn-pr" aria-hidden="true"></i>`; const cv = F.querySelector('canvas'), W = F.clientWidth, H = F.clientHeight, D = Math.min(2, devicePixelRatio || 1); const HC = cv.clientHeight; cv.width = W * D; cv.height = HC * D; const cx = cv.getContext('2d'); cx.setTransform(D, 0, 0, D, 0, 0);
  const m = snM = {el:S, pista:F.querySelector('.sn-pi'), W, H, HC, cx, l, cs:new Map(), meta:null, v:0, drag:null, raf:0, t:0, rafagas:[], pop:0}; snCartas(); snPinta();
  let tap = 0, tt = 0;
  F.onpointerdown = e => { if (e.button || (m.drag && m.drag.id !== e.pointerId)) return; m.drag = {id:e.pointerId, y:e.clientY, x:e.clientX, p:SN.pos, on:false, ly:e.clientY, lt:performance.now(), v:0, b:!!e.target.closest('button,a,label')}; };
  F.onpointermove = e => { const g = m.drag; if (!g || g.id !== e.pointerId ) return; const dy = e.clientY - g.y; if (!g.on){ if (Math.abs(dy) < 8) return; g.on = true; g.p = g.to = SN.pos; g.y = e.clientY; m.meta = null; m.v = 0; m.t = performance.now(); try { F.setPointerCapture(e.pointerId); } catch(z){} snYa(); return; }
    const n = performance.now(); g.v = g.v * .55 + (e.clientY - g.ly) / Math.max(1, n - g.lt) * .45; g.ly = e.clientY; g.lt = n; let to = g.p - dy / (H * .62); const mx = m.l.length - 1; if (to < 0) to *= .16; if (to > mx) to = mx + (to - mx) * .16; g.to = to; holdAnim(600); }; 
  const fin = e => { const g = m.drag; m.drag = null; if (!g) return; if (g.on){ F.dataset.mov = 1; setTimeout(() => delete F.dataset.mov, 60); const b = Math.round(g.p), d = (g.to ?? SN.pos) - b; m.v = Math.max(-7, Math.min(7, -g.v * 1000 / (H * .62))); const paso = e.type === 'pointercancel' ? 0 : Math.abs(d) > .32 || Math.abs(g.v) > .35 && Math.sign(-g.v) === Math.sign(d) ? Math.sign(d) * Math.max(1, Math.round(Math.abs(d))) : 0; snVe(b + paso); return; }
    if (e.type === 'pointercancel' || g.b) return; const c = m.cs.get(Math.round(SN.pos)), x = e.target.closest('.sn-x'); if (!c || !x) return; const n = performance.now(); if (n - tap < 290){ tap = 0; clearTimeout(tt); snLike(c, e.clientX, e.clientY, true); } else { tap = n; tt = setTimeout(() => { c.classList.toggle('limpia'); vib(4); }, 300); } };
  F.onpointerup = F.onpointercancel = fin; F.onwheel = e => { e.preventDefault(); if (m.meta == null && Math.abs(e.deltaY) > 8) snVe(Math.round(SN.pos) + Math.sign(e.deltaY)); };
  F.onclick = e => { if (F.dataset.mov) return; const b = e.target.closest('button'), c = b && b.closest('.sn-c'); if (!c) return; if (b.classList.contains('lk')) snLike(c); else if (b.classList.contains('co')) snComenta(c); else if (b.classList.contains('en')) snManda(c); else if (b.classList.contains('sn-ma')) snMas(c); };
}
document.addEventListener('pointerdown', e => { const b = e.target.closest && e.target.closest('.sn-v'); if (!b) return; const r = b.getBoundingClientRect(); b.style.setProperty('--px', (e.clientX - r.left) + 'px'); b.style.setProperty('--py', (e.clientY - r.top) + 'px'); }, true);
document.addEventListener('keydown', e => { if (view !== 'fotos' || SN.modo !== 'feed' || !snM || document.querySelector('.sheet-w')) return; if (e.key === 'ArrowDown' || e.key === 'ArrowUp'){ e.preventDefault(); snVe(Math.round(SN.pos) + (e.key === 'ArrowDown' ? 1 : -1)); } });

/* ---- el perfil del grupo ---- */
function snTabs(){ // los tableros
  const l = snPosts(), T = [{t:'todo', n:'Todo', l}], top = l.filter(p => likeCount(p.id)).sort((a, b) => likeCount(b.id) - likeCount(a.id)), fr = l.filter(p => p.k === 'frase'), M = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre']; if (top.length > 1) T.push({t:'top', n:'Lo más', l:top}); if (fr.length) T.push({t:'frases', n:'Frases', l:fr});
  [...new Set(l.filter(p => p.k === 'foto').map(p => (p.night || '').slice(0, 7)))].filter(Boolean).slice(0, 12).forEach(k => T.push({t:'mes', v:k, n:M[k.slice(5) - 1], l:l.filter(p => (p.night || '').startsWith(k))})); return T;
}
const snMini = p => p.k === 'foto' ? `<img data-foto="${p.id}" ${isImg(imgCache[p.id]) ? `src="${imgCache[p.id]}"` : ''} alt="" draggable="false">` : `<span class="sn-fr" style="--h:${hashStr(p.id) % 3}"><i>“</i><p>${esc(p.txt)}</p></span>`;
function snRejilla(){
  const l = snLista(), C = [[], []], h = [0, .35]; l.forEach(p => { const r = p.k === 'frase' ? 1 : fotoR[p.id] || .8, j = h[0] <= h[1] ? 0 : 1; C[j].push([p, r]); h[j] += 1 / r + .06; }); let n = 0;
  return l.length ? C.map((c, j) => `<div class="sn-cl" data-j="${j}">${c.map(([p, r]) => { const k = likeCount(p.id), m = snCom(p.id).length, q = person(p.pid); return `<button class="sn-ti ${p.k}" style="--r:${r};--i:${Math.min(12, n++)}" data-id="${esc(p.id)}" aria-label="${p.k === 'foto' ? 'Foto' : 'Frase'} de ${esc(q ? q.name : 'alguien')}">${snMini(p)}<span class="sn-tp">${q ? av(q) : ''}</span>${k || m ? `<span class="sn-tn">${k ? `${icoV(snI.cor)}${k}` : ''}${m ? `${icoV(snI.com)}${m}` : ''}</span>` : ''}</button>`; }).join('')}</div>`).join('') : '<p class="sn-va">Por aquí no hay nada todavía.</p>';
}
function snPerfil(S, sin){
  const F = S.querySelector('.sn-f'), l = snPosts(), T = snTabs(), ids = new Set(l.map(p => p.id)), nl = Object.values(likes).filter(x => ids.has(x.photo)).length, nc = apuntes('coment').filter(c => ids.has(c.f)).length, on = t => t.t === SN.f.t && t.v === SN.f.v, dia = Date.now() - 864e5; snM = null;
  const gente = people.map(p => [p, l.filter(x => x.pid === p.id).length, l.some(x => x.pid === p.id && x.ts > dia)]).filter(x => x[1]).sort((a, b) => b[1] - a[1]);
  F.innerHTML = `<div class="sn-p${sin ? '' : ' entra'}"><div class="sn-ph"><span class="sn-gr"><i></i><b>${esc(grp(curG)?.emoji || '🍻')}</b></span><div><h2>${esc(grpName(curG))}</h2><p>La cuenta oficial de la cuadrilla</p></div></div>
    <div class="sn-st">${[[l.length, 'publicaciones'], [nl, 'me gusta'], [nc, 'comentarios']].map(([n, t]) => `<span><b data-n="${n}">${sin || RM ? n : 0}</b>${t}</span>`).join('')}</div>
    <div class="sn-mi">${gente.map(([p, n, h]) => `<button data-p="${esc(p.id)}" aria-pressed="${SN.f.t === 'p' && SN.f.v === p.id}"><span class="${h ? 'h' : ''}">${av(p)}</span><small>${esc(p.name)}</small></button>`).join('')}</div>
    <div class="sn-bo" role="tablist" aria-label="Tableros">${T.map((t, i) => `<button role="tab" data-b="${i}" aria-selected="${on(t)}"><span class="sn-ab">${t.l.slice(0, 3).map((p, j) => `<i style="--j:${j}">${snMini(p)}</i>`).reverse().join('')}</span><b>${t.n}</b><small>${t.l.length}</small></button>`).join('')}</div>
    <div class="sn-re">${snRejilla()}</div></div>`;
  F.querySelectorAll('img[data-foto]:not([src])').forEach(i => needImg(i.dataset.foto)); if (!sin && !RM) F.querySelectorAll('[data-n]').forEach(e => tween(900, k => { e.textContent = Math.round(e.dataset.n * k); }, E_OUT));
  const R = F.querySelector('.sn-re'), filtra = f => { SN.f = f; vib(6); F.querySelectorAll('[data-b]').forEach((b, i) => b.setAttribute('aria-selected', String(on(T[i])))); F.querySelectorAll('[data-p]').forEach(b => b.setAttribute('aria-pressed', String(f.t === 'p' && f.v === b.dataset.p)));
    // las que siguen se recolocan volando; las demás entran o se van
    const A = {}; R.querySelectorAll('.sn-ti').forEach(e => { A[e.dataset.id] = e.getBoundingClientRect(); }); R.innerHTML = snRejilla(); R.querySelectorAll('img[data-foto]:not([src])').forEach(i => needImg(i.dataset.foto)); if (RM) return; holdAnim(700); R.querySelectorAll('.sn-ti').forEach((e, i) => { const a = A[e.dataset.id], b = e.getBoundingClientRect(); if (b.top > innerHeight + 200) return; e.style.animation = 'none'; if (a) e.animate([{transform:`translate(${a.left - b.left}px,${a.top - b.top}px) scale(${a.width / b.width})`, transformOrigin:'0 0'}, {transform:'none', transformOrigin:'0 0'}], {duration:480, easing:'cubic-bezier(.2,.9,.25,1)'}); else e.animate([{opacity:0, transform:'scale(.7) rotate(-5deg)'}, {opacity:1, transform:'none'}], {duration:380, delay:Math.min(i, 8) * 30, easing:'cubic-bezier(.2,1.2,.4,1)', fill:'backwards'}); }); };
  F.querySelectorAll('[data-b]').forEach(b => b.onclick = () => { const t = T[b.dataset.b]; filtra({t:t.t, v:t.v}); }); F.querySelectorAll('[data-p]').forEach(b => b.onclick = () => filtra(SN.f.t === 'p' && SN.f.v === b.dataset.p ? {t:'todo'} : {t:'p', v:b.dataset.p})); R.onclick = e => { const t = e.target.closest('.sn-ti'); if (t) snAbre(t); };
}
addEventListener('scroll', () => { if (view !== 'fotos' || SN.modo !== 'perfil' || RM) return; const c = document.querySelector('.sn-cl[data-j="1"]'); if (c) c.style.transform = `translateY(${(-Math.min(700, scrollY) * .07).toFixed(1)}px)`; }, {passive:true}); // las columnas no van a la misma velocidad
function snVuela(a, b, src, r0, ms = 460){ const c = document.createElement('div'); c.className = 'sn-vu'; Object.assign(c.style, {left:b.left + 'px', top:b.top + 'px', width:b.width + 'px', height:b.height + 'px'}); c.innerHTML = src; document.body.appendChild(c); holdAnim(ms + 200); return c.animate([{transform:`translate(${a.left - b.left}px,${a.top - b.top}px) scale(${a.width / b.width},${a.height / b.height})`}, {transform:'none'}], {duration:ms, easing:'cubic-bezier(.25,1.05,.3,1)', fill:'forwards'}).finished.catch(() => {}).then(() => c); }
async function snAbre(t){ // de la rejilla a la portada: la misma foto crece hasta su sitio
  const a = t.getBoundingClientRect(), id = t.dataset.id, src = t.firstElementChild.outerHTML; vib(8); SN.id = id; snCambia('feed', true); const c = snM && snM.cs.get(SN.i); if (!c) return; if (RM) return snLlega(); const x = c.querySelector('.sn-x'), b = x.getBoundingClientRect(); c.style.opacity = 0; const g = await snVuela(a, b, src); c.style.opacity = ''; g.remove(); snLlega();
}
function snCambia(modo, sin){
  const S = $('#sn'); SN.modo = modo; if (modo === 'feed' && !sin) SN.f = {t:'todo'}; S.dataset.m = modo; window.scrollTo(0, 0); snCab(S); if (modo === 'perfil') snPerfil(S); else { snFeed(S); if (!sin) snEntra(); }
}
function snCab(S){ const p = SN.modo === 'perfil', f = SN.f, t = !p && f.t !== 'todo' ? f.t === 'p' ? person(f.v)?.name : (snTabs().find(x => x.t === f.t && x.v === f.v) || {}).n : ''; S.querySelector('.sn-pf').setAttribute('aria-pressed', String(p)); const c = S.querySelector('.sn-fl'); c.hidden = !t; c.querySelector('b').textContent = t || ''; }
function snEntra(){ const c = snM && snM.cs.get(SN.i); if (!c) return; if (RM) return snLlega(); const x = c.querySelector('.sn-x'); holdAnim(700); x.animate([{transform:'scale(.35) rotate(-9deg)', opacity:0}, {opacity:1, offset:.35}, {transform:'scale(1.03) rotate(.6deg)', offset:.7}, {transform:'none'}], {duration:620, easing:'cubic-bezier(.2,.9,.3,1)'}); setTimeout(snLlega, 330); }

/* ---- el logo llega como una gota y lo inunda todo ---- */
async function snIntro(S){
  const cv = document.createElement('canvas'); cv.className = 'sn-in'; document.body.appendChild(cv); const W = innerWidth, H = innerHeight, D = Math.min(2, devicePixelRatio || 1); cv.width = W * D; cv.height = H * D; const c = cv.getContext('2d'); c.setTransform(D, 0, 0, D, 0, 0); c.fillStyle = '#F7F6FB'; c.fillRect(0, 0, W, H); holdAnim(4000);
  const lg = await Promise.race([loadSrc('snap/logo.webp').catch(() => null), new Promise(r => setTimeout(r, 1500, null))]); await Promise.race([Promise.all([document.fonts.load('700 40px Poppins'), document.fonts.load('400 40px Poppins')]).catch(() => {}), new Promise(r => setTimeout(r, 900))]); if (!lg || !S.isConnected){ cv.remove(); return; }
  const bl = document.createElement('canvas'); bl.width = lg.naturalWidth; bl.height = lg.naturalHeight; const b = bl.getContext('2d'); b.drawImage(lg, 0, 0); b.globalCompositeOperation = 'source-in'; b.fillStyle = '#fff'; b.fillRect(0, 0, bl.width, bl.height);
  const X = W / 2, Y = H * .44, L = 128, r = L * lg.naturalHeight / lg.naturalWidth, tr = (t, a, z) => Math.max(0, Math.min(1, (t - a) / (z - a))), bk = k => 1 + 2.7 * (k - 1) ** 3 + 1.7 * (k - 1) ** 2, R = Math.hypot(W, H) * .62, d0 = S.querySelector('.sn-t .sn-lg img').getBoundingClientRect(), cola = []; let listo = false; S.style.setProperty('--lgo', 0);
  const pinta = t => {
    c.clearRect(0, 0, W, H); const g = c.createLinearGradient(X - W * .5, Y - H * .42, X + W * .5, Y + H * .5); g.addColorStop(0, '#F63087'); g.addColorStop(.5, '#F8676A'); g.addColorStop(.72, '#FF9A4D'); g.addColorStop(1, '#6B2BD9');
    const cae = tr(t, .05, .52), ex = tr(t, .62, .98), sal = tr(t, 1.98, 2.45), xs = E_IO(sal); c.save(); if (ex < 1){ c.fillStyle = '#F7F6FB'; c.fillRect(0, 0, W, H); }
    if (cae < 1 || ex === 0){ const y = -30 + (Y + 30) * cae ** 1.9, x = X + Math.sin(cae * 7) * 13 * (1 - cae); if (t < .56) cola.push([x, y]); if (cola.length > 13 || t > .5) cola.shift(); c.strokeStyle = '#F63087'; c.lineCap = 'round'; cola.forEach((q, i) => { if (!i) return; c.beginPath(); c.lineWidth = 1 + i * .42; c.moveTo(cola[i - 1][0] + Math.sin(i + t * 20) * 2, cola[i - 1][1]); c.lineTo(q[0] + Math.sin(i + 1 + t * 20) * 2, q[1]); c.stroke(); }); const s = tr(t, .5, .62), w = 9 + 13 * bk(s); c.fillStyle = '#F63087'; c.beginPath(); c.ellipse(x, y, w * (1 + .35 * Math.sin(s * 3.14)), w * (1 - .3 * Math.sin(s * 3.14)), 0, 0, 7); c.fill(); }
    if (ex > 0){ c.fillStyle = g; c.beginPath(); c.arc(X, Y, 22 + R * E_IO(ex), 0, 7); c.fill(); }
    if (t > .86){ [0, .14].forEach((q, i) => { const k = tr(t, .9 + q, 1.6 + q); if (k > 0 && k < 1){ c.beginPath(); c.arc(X, Y, 40 + 150 * E_OUT(k), 0, 7); c.lineWidth = 34 * (1 - k) ** 2 + .5; c.strokeStyle = `rgba(255,255,255,${(.36 * (1 - k)).toFixed(3)})`; c.stroke(); } }); const f = tr(t, .9, 1.85); if (f > 0 && f < 1) snFiguras(c, X, Y, f, 4, 205, '#ffffff'); }
    // salida: el color se abre desde el objetivo de la cámara y el logo vuela a la cabecera
    if (sal > 0){ c.globalCompositeOperation = 'destination-out'; c.beginPath(); c.arc(X, Y, R * 1.1 * xs, 0, 7); c.fill(); c.globalCompositeOperation = 'source-over'; } c.restore();
    const e = bk(tr(t, .84, 1.12)); if (e > 0.01){ const z = 1 + (d0.width / L - 1) * xs, x = X + (d0.left + d0.width / 2 - X) * xs, y = Y + (d0.top + d0.height / 2 - Y) * xs - Math.sin(sal * 3.14) * 30; c.save(); c.translate(x, y); c.rotate((1 - Math.min(1, e)) * -.7); c.scale(e * z, e * z); c.globalAlpha = 1; if (xs > 0){ c.drawImage(lg, -L / 2, -r / 2, L, r); c.globalAlpha = 1 - tr(sal, .15, .6); } if (c.globalAlpha > 0) c.drawImage(bl, -L / 2, -r / 2, L, r); c.restore(); }
    const pa = 1 - tr(t, 1.95, 2.12); if (t > 1 && pa > 0){ c.save(); c.textBaseline = 'alphabetic'; c.fillStyle = '#fff'; c.font = '700 43px Poppins'; const wa = c.measureText('snap').width; c.font = '400 43px Poppins'; const wb = c.measureText('matic').width; let x = X - (wa + wb) / 2; [...'snapmatic'].forEach((q, i) => { c.font = `${i < 4 ? 700 : 400} 43px Poppins`; const k = tr(t, 1.02 + i * .032, 1.3 + i * .032), s = bk(k); c.globalAlpha = Math.min(1, k * 2.5) * pa; c.fillText(q, x, Y + r / 2 + 58 + (1 - s) * 34); x += c.measureText(q).width; }); const k = tr(t, 1.42, 1.7); c.globalAlpha = k * pa * .92; c.font = '400 15px Poppins'; c.textAlign = 'center'; c.fillText(`las fotos de ${grpName(curG)}`, X, Y + r / 2 + 88 + (1 - E_OUT(k)) * 10); c.restore(); }
  };
  await new Promise(ok => { let u = 0, l = 0, corta = false; cv.onpointerdown = () => { corta = true; }; const f = n => { if (!cv.isConnected || !S.isConnected) return ok(); u += Math.min(.05, l ? (n - l) / 1000 : 0); l = n; if (corta && u < 1.98){ u = 1.98; } pinta(u); if (u > 2.05 && !listo){ listo = true; cv.style.pointerEvents = 'none'; SN.modo === 'feed' ? snEntra() : 0; } u < 2.47 ? requestAnimationFrame(f) : ok(); }; requestAnimationFrame(f); }); S.style.removeProperty('--lgo'); cv.remove();
}

/* ---- publicar ---- */
function snNuevo(){
  const s = sheet(`<div class="bar-sh sn-sh"><div class="bar-h"><h2>Publicar</h2></div><div class="sn-nu"><label class="sn-op"><i>${icoV(msI.foto)}</i><b>Hacer una foto</b><input type="file" accept="image/*" capture="environment" hidden data-up></label><label class="sn-op"><i>${icoV(msI.galeria)}</i><b>Subir de la galería</b><input type="file" accept="image/*" hidden data-up></label><button class="sn-op" data-fra><i>${icoV(msI.cita)}</i><b>Apuntar una frase</b></button></div></div>`, {label:'Publicar'}); s.el.classList.add('sn-hoja');
  s.el.querySelectorAll('[data-up]').forEach(i => i.onchange = () => { const f = i.files && i.files[0]; if (f){ s.close(); startUpload(f); } }); s.el.querySelector('[data-fra]').onclick = () => { s.close(); openFrase(); };
}
async function startUpload(file){
  if (!canWrite(!isFB())) return; let img; try { img = await loadImage(file); } catch(e){ toast(e.message); return; } let url; try { url = compressPhoto(img); } catch(e){ toast('No se ha podido preparar esta foto. Prueba con otra.'); return; }
  let rot = rand(Object.keys(SN_J).filter(k => k !== 'nada')), txt = ''; const R = img.width / img.height, s = sheet(`<div class="bar-sh sn-sh sn-su"><div class="sn-pv"><div class="sn-x"><img class="ya" src="${url}" alt=""><div class="sn-dd"></div><div class="sn-cap" hidden><span></span></div></div></div>
    <input class="txt" id="snTx" maxlength="60" placeholder="Escribe algo encima (opcional)" aria-label="Texto sobre la foto"><div class="sn-ro" role="group" aria-label="Rotulador" data-nodrag>${Object.entries(SN_J).map(([k, v]) => `<button type="button" data-r="${k}">${v.l[0] ? `<svg viewBox="-8 -8 116 116"><path d="${SN_T[v.l[0][0]]}" stroke="${SN_C[v.l[0][4]]}"/></svg>` : icoV(snI.cruz)}<small>${v.n}</small></button>`).join('')}</div>
    <div class="err" id="snEr" role="alert"></div><button class="sn-ok">Publicar en Snapmatic</button></div>`, {label:'Nueva foto'}); s.el.classList.add('sn-hoja'); s.el.firstElementChild.style.touchAction = 'pan-y';
  const x = s.el.querySelector('.sn-x'), mw = s.el.querySelector('.sn-pv').clientWidth - 44, mh = Math.min(innerHeight * .42, 380), w = Math.min(mw, mh * R), h = w / R; x.style.width = w + 'px'; x.style.height = h + 'px'; const dib = () => { s.el.querySelectorAll('[data-r]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.r === rot))); x.querySelector('.sn-dd').innerHTML = snDib(rot, Math.round(w), Math.round(h)); x.classList.remove('viva'); void x.offsetWidth; x.classList.add('viva'); }; setTimeout(dib, 260);
  s.el.querySelectorAll('[data-r]').forEach(b => b.onclick = () => { rot = b.dataset.r; vib(6); dib(); }); const cap = x.querySelector('.sn-cap'); s.el.querySelector('#snTx').oninput = e => { txt = e.target.value.trim(); cap.hidden = !txt; cap.firstElementChild.textContent = txt; };
  s.el.querySelector('.sn-ok').onclick = async e => { const b = e.currentTarget; b.disabled = true; b.textContent = 'Publicando…'; try { const r = await guardaFoto(url, {pid:me, g:curG || MIB, ts:Date.now(), night:tonightKey(), frame:'polaroid', rot, caption:txt}); if (r === 'cola') toast(EN_COLA); s.close(); const n = [...fotoList()].sort((a, z) => z.ts - a.ts)[0]; if (n) fotoR[n.id] = R; SN.f = {t:'todo'}; SN.modo = 'feed'; SN.id = n && n.id; SN.entra = 1; if (view === 'fotos') render(); else setView('fotos', {arriba:true}); vib([10, 40, 20]); } catch(z){ b.disabled = false; b.textContent = 'Publicar en Snapmatic'; s.el.querySelector('#snEr').textContent = writeErrMsg(z); } };
}
function snRefresca(){ // han llegado datos: se actualiza lo que se ve, sin mover nada
  const S = $('#sn'); if (SN.modo === 'perfil'){ const f = snPosts().map(p => p.id + likeCount(p.id) + '.' + snCom(p.id).length).join(); if (f !== S._f){ S._f = f; const y = scrollY; snPerfil(S, true); scrollTo(0, y); } return; }
  const l = snLista(); if (!snM || !l.length){ snFeed(S); snLlega2(); return; } const m = snM, ids = l.map(p => p.id).join(); if (ids !== m.l.map(p => p.id).join() && !m.drag && m.meta == null){ const i = l.findIndex(p => p.id === SN.id); m.l = l; SN.pos = SN.i = i < 0 ? Math.min(SN.i, l.length - 1) : i; SN.id = l[SN.i].id; const ya = [...m.cs.values()]; m.cs.clear(); ya.forEach(c => { const j = l.findIndex(p => p.id === c.dataset.id); if (j >= 0 && Math.abs(j - SN.i) < 2) m.cs.set(j, c); else c.remove(); }); snCartas(); snPinta(); snLlega(); }
  for (const c of m.cs.values()){ const n0 = Number(c.querySelector('.co span').textContent) || 0, n = snCom(c._p.id).length; snCuenta(c); if (n > n0 && c.classList.contains('viva') && !document.querySelector('.sn-ls')) snHabla(c, n0); }
}
const snLlega2 = () => { if (snM) snLlega(); };
/* ---- la primera vez: cinco segundos de guía. Un foco va de una cosa a otra y el rotulador las señala ---- */
function snFlecha(sx, sy, ex, ey, cur, rizo){ // trazo curvo, con rizo si se pide, y su punta
  const L = Math.hypot(ex - sx, ey - sy) || 1, nx = -(ey - sy) / L, ny = (ex - sx) / L, mx = (sx + ex) / 2 + nx * cur, my = (sy + ey) / 2 + ny * cur, P = []; for (let i = 0; i <= 44; i++){ const t = i / 44, a = (1 - t) ** 2, b = 2 * t * (1 - t), c = t * t; let x = a * sx + b * mx + c * ex, y = a * sy + b * my + c * ey; if (rizo && t > .28 && t < .72){ const g = (t - .28) / .44 * 6.28318, d = Math.sign(cur) * -rizo; x += (Math.sin(g) * (ex - sx) / L - (1 - Math.cos(g)) * nx * Math.sign(d)) * rizo; y += (Math.sin(g) * (ey - sy) / L - (1 - Math.cos(g)) * ny * Math.sign(d)) * rizo; } P.push([x, y]); }
  const [ax, ay] = P[41], an = Math.atan2(ey - ay, ex - ax), h = q => `${(ex - Math.cos(an + q) * 19).toFixed(1)} ${(ey - Math.sin(an + q) * 19).toFixed(1)}`; return [`M${P.map(p => p.map(v => v.toFixed(1)).join(' ')).join('L')}`, `M${h(.6)}L${ex.toFixed(1)} ${ey.toFixed(1)}L${h(-.6)}`];
}
function snGuia(S){
  const k = 'ronda_sng_' + me, v = store.get(k), hay = !!(snM && snM.cs.get(SN.i)); if (!me || v === '1' || (v === '0' && !hay)) return;
  if (!S.isConnected || view !== 'fotos' || SN.modo !== 'feed' || document.hidden || document.querySelector('.sheet-w,.sn-in,.sn-gu') || !$('#tuto').hidden || (snM && (snM.drag || snM.meta != null))) return;
  store.set(k, hay ? '1' : '0'); const W = innerWidth, H = innerHeight, re = (e, m = 0) => { const r = e.getBoundingClientRect(); return {x:r.left - m, y:r.top - m, w:r.width + m * 2, h:r.height + m * 2, r:Math.min(r.width, r.height) / 2 + m}; }, todo = {x:-60, y:-60, w:W + 120, h:H + 120, r:0}, ad = re(S.querySelector('.sn-ad'), 6), pf = re(S.querySelector('.sn-pf'), 6), c = hay && snM.cs.get(SN.i), fo = hay ? {...re(c.querySelector('.sn-x'), 9), r:36} : null, lk = hay && re(c.querySelector('.lk'), 7), co = hay && re(c.querySelector('.co'), 7), T = hay ? 0 : 2.7, fin = 5.5;
  const cx = hay ? fo.x + fo.w / 2 : W / 2, cy = hay ? fo.y + fo.h / 2 : H / 2, me_ = (r, f = .5) => [r.x + r.w * f, r.y + r.h], G = document.createElement('div'); G.className = 'sn-gu'; G.setAttribute('role', 'dialog'); G.setAttribute('aria-label', 'Cómo va Snapmatic: desliza para pasar fotos, doble toque para dar me gusta, comenta, publica con el más y mira el perfil del grupo');
  // cada paso: cuándo entra y sale, qué dice, dónde va el letrero y a qué apunta
  const J = [hay && {a:.2, z:1.28, t:'Desliza', x:cx - 66, y:cy + 6, g:-5, f:[cx + 92, cy + 88, cx + 92, cy - 92, -16, 0], c:0}, hay && {a:1.4, z:2.5, t:'Doble toque', x:cx, y:cy + 92, g:-3, c:1}, hay && {a:2.7, z:3.6, t:'Comenta', x:co.x + co.w / 2 + 78, y:co.y - 92, g:-4, f:[co.x + co.w / 2 + 62, co.y - 62, co.x + co.w / 2 + 4, co.y - 7, 30, 0], o:co, c:3}, {a:3.6, z:4.55, t:'Sube lo tuyo', x:ad.x - 74, y:ad.y + ad.h + 104, g:3, f:[ad.x - 50, ad.y + ad.h + 76, ...me_(ad, .42).map((q, i) => q + i * 8), 34, 15], o:ad, c:0}, {a:4.5, z:fin, t:grpName(curG).length > 11 ? 'El perfil del grupo' : `El perfil de ${grpName(curG)}`, x:W, y:pf.y + pf.h + 92, g:-3, f:[pf.x - 8, pf.y + pf.h + 64, ...me_(pf).map((q, i) => q + i * 8), -26, 0], o:pf, c:1}].filter(Boolean); if (RM){ const e = J[J.length - 1]; e.y += 60; e.f[1] += 60; }
  const tr = (d, col, w, cl) => `<path class="${cl}" d="${d}" pathLength="1" stroke="#fff" stroke-width="${w * 1.9}"/><path class="${cl}" d="${d}" pathLength="1" stroke="${col}" stroke-width="${w}"/>`, aro = r => { const X = r.x + r.w / 2, Z = r.y + r.h / 2, P = []; for (let i = 0; i <= 40; i++){ const a = -2.2 + i / 40 * 7.1, q = 1.03 + i / 40 * .11; P.push(`${(X + Math.cos(a) * r.w / 2 * q).toFixed(1)} ${(Z + Math.sin(a) * r.h / 2 * q).toFixed(1)}`); } return 'M' + P.join('L'); };
  G.innerHTML = `<svg width="${W}" height="${H}" aria-hidden="true"><path class="v" fill-rule="evenodd"/>${hay ? `<g class="d"><path class="e"/><circle r="25"/><circle class="n" r="25"/></g><g class="h"><path d="${SN_T.cor}" pathLength="1" stroke="#fff" stroke-width="20"/><path d="${SN_T.cor}" pathLength="1" stroke="#F63087" stroke-width="11"/></g><circle class="p"/><circle class="p"/>` : ''}${J.map(j => { const f = j.f && snFlecha(...j.f); return `<g class="j">${j.o ? tr(aro(j.o), SN_C[j.c], 5, 'o') : ''}${f ? tr(f[0], SN_C[j.c], 6.5, 'l') + tr(f[1], SN_C[j.c], 6.5, 'u') : ''}</g>`; }).join('')}</svg>${J.map(j => `<p style="--c:${SN_C[j.c]}">${esc(j.t)}</p>`).join('')}`;
  document.body.appendChild(G); holdAnim(7000); const q = s => G.querySelector(s), ve = q('.v'), ps = [...G.querySelectorAll('p')], js = [...G.querySelectorAll('.j')], O = (u, a, z) => Math.max(0, Math.min(1, (u - a) / (z - a))), bk = k => 1 + 2.7 * (k - 1) ** 3 + 1.7 * (k - 1) ** 2, dash = (l, k) => l.forEach(e => { e.style.strokeDashoffset = 1.02 * (1 - k); e.style.opacity = k > .01 ? 1 : 0; });
  J.forEach((j, i) => { const w = ps[i].offsetWidth, h = ps[i].offsetHeight; ps[i].style.left = Math.max(14, Math.min(W - 14 - w, j.x - w / 2)) + 'px'; if (j.x > W * .8) ps[i].style.transformOrigin = '100% 50%'; ps[i].style.top = Math.max(14, Math.min(H - 14 - h, j.y - h / 2)) + 'px'; j.l = [...js[i].querySelectorAll('.l')]; j.u = [...js[i].querySelectorAll('.u')]; j.q = [...js[i].querySelectorAll('.o')]; });
  const F = hay ? [[0, todo, fo, 0, .3], [2.3, fo, lk, 2.2, 2.55], [2.6, lk, co, 2.6, 2.85], [3.55, co, ad, 3.5, 3.85], [4.45, ad, pf, 4.4, 4.7]] : [[0, todo, ad, T + .5, T + .9], [4.45, ad, pf, 4.4, 4.7]];
  const cierra = () => { G.remove(); if (S.isConnected && snM){ snM.drag = null; if (Math.abs(SN.pos - SN.i) > .001) snVe(SN.i); } };
  const pinta = u => {
    let r = F[0][1]; ve.style.opacity = O(u, T, T + .25) * (1 - O(u, fin, fin + .34)); for (const [, a, b, s, e] of F) if (u >= s) r = yoLerp(a, b, E_IO(O(u, s, e))); const m = Math.min(r.r, r.w / 2, r.h / 2); ve.setAttribute('d', `M0 0H${W}V${H}H0Z M${r.x + m} ${r.y}h${r.w - 2 * m}a${m} ${m} 0 0 1 ${m} ${m}v${r.h - 2 * m}a${m} ${m} 0 0 1 ${-m} ${m}h${-(r.w - 2 * m)}a${m} ${m} 0 0 1 ${-m} ${-m}v${-(r.h - 2 * m)}a${m} ${m} 0 0 1 ${m} ${-m}z`);
    J.forEach((j, i) => { const e = O(u, j.a, j.a + .3), s = O(u, j.z - .14, j.z), p = ps[i]; p.style.opacity = Math.min(1, e * 3) * (1 - s); p.style.transform = `rotate(${j.g}deg) scale(${(.3 + .7 * bk(e)) * (1 - .25 * s)}) translateY(${(1 - e) * 14}px)`; p.style.setProperty('--p', (E_OUT(O(u, j.a + .06, j.a + .32)) * 100).toFixed(0) + '%'); js[i].style.opacity = 1 - s; dash(j.q, E_IO(O(u, j.a + .12, j.a + .42))); dash(j.l, E_IO(O(u, j.a + .16, j.a + .46))); dash(j.u, O(u, j.a + .44, j.a + .54)); });
    if (hay){ const d = E_IO(O(u, .4, .95)), y0 = cy + 92, y = y0 - 184 * d, on = O(u, .28, .4) * (1 - O(u, .98, 1.12)), D = q('.d'); D.style.opacity = on; D.querySelectorAll('circle').forEach(e => { e.setAttribute('cx', cx + 44); e.setAttribute('cy', y); }); q('.e').setAttribute('d', `M${cx + 44} ${Math.min(y0, y + 110 * (1 - O(u, .9, 1.1)))}V${y}`); if (snM && !RM){ if (u > .4 && u < .98){ if (!snM.drag){ snM.drag = {id:-1, on:true, p:SN.i, to:SN.i}; snM.t = performance.now(); } snM.drag.to = SN.i + (SN.i < snM.l.length - 1 ? .44 : .1) * d; snYa(); } else if (snM.drag && snM.drag.id === -1){ snM.drag = null; snVe(SN.i); } }
      const he = O(u, 1.72, 2), vu = E_IO(O(u, 2.18, 2.52)), fu = O(u, 2.5, 2.62), z = (1.05 + .12 * Math.sin(he * 3.14)) * (1 - vu * .8), hx = cx + (lk.x + 26 - cx) * vu, hy = cy - 12 + (lk.y + lk.h / 2 - cy + 12) * vu - Math.sin(vu * 3.14) * 46, g = q('.h'); g.setAttribute('transform', `translate(${hx} ${hy}) rotate(${-10 + vu * 24}) scale(${z}) translate(-50 -50)`); g.style.opacity = (he > 0 ? 1 : 0) * (1 - fu); g.style.fill = `rgba(246,48,135,${O(u, 1.95, 2.1)})`; dash([...g.children], E_OUT(he));
      G.querySelectorAll('.p').forEach((e, i) => { const n = O(u, 1.48 + i * .17, 1.86 + i * .17); e.setAttribute('cx', cx); e.setAttribute('cy', cy - 12); e.setAttribute('r', 14 + 58 * E_OUT(n)); e.style.opacity = n > 0 ? 1 - n : 0; e.style.strokeWidth = 11 * (1 - n) + 1; }); }
  };
  if (RM){ G.classList.add('fija'); ve.setAttribute('d', `M0 0H${W}V${H}H0Z`); J.forEach((j, i) => { if (j.t === 'Doble toque') ps[i].style.top = cy + 60 + 'px'; ps[i].style.transform = `rotate(${j.g}deg)`; ps[i].style.setProperty('--p', '100%'); dash([...j.q, ...j.l, ...j.u], 1); }); G.onclick = () => G.remove(); return; }
  let u = T, l = 0, va = 1; G.onpointerdown = () => { if (va === 1) va = 0; }; const pasos = [.95, 1.5, 1.67, 2.5, 3.1, 4, 4.9], f = n => { if (!S.isConnected || view !== 'fotos' || !G.isConnected) return cierra(); const a = u; u += Math.min(.05, l ? (n - l) / 1000 : 0); l = n; if (!va){ if (snM && snM.drag && snM.drag.id === -1){ snM.drag = null; snVe(SN.i); } va = 2; J.forEach(j => { j.z = Math.min(j.z, u); }); u = fin; } pasos.forEach(p => { if (a < p && u >= p && va === 1) vib(6); }); pinta(u); u < fin + .4 ? requestAnimationFrame(f) : cierra(); }; pinta(u); requestAnimationFrame(f);
}
function renderFotos(){
  const el = $('#view'); if (quietly && $('#sn')) return snRefresca();
  el.innerHTML = `<section class="sn" id="sn" data-m="${SN.modo}">${SN_DEF}<i class="sn-g a"></i><i class="sn-g b"></i><header class="sn-t"><button class="sn-ho" aria-label="Snapmatic, portada">${snLogo()}</button><button class="sn-fl" hidden aria-label="Quitar el filtro"><b></b>${icoV(snI.cruz)}</button><span></span><button class="sn-ad" aria-label="Publicar">${icoV(msI.mas)}</button><button class="sn-pf" aria-label="Perfil de ${esc(grpName(curG))}"><i></i><span>${esc(grp(curG)?.emoji || '🍻')}</span></button></header><div class="sn-f"></div></section>`;
  const S = el.querySelector('#sn'); snCab(S); S.querySelector('.sn-ho').onclick = () => { vib(6); if (SN.modo === 'perfil') snCambia('feed'); else if (snM) snVe(0); }; S.querySelector('.sn-pf').onclick = () => { vib(8); snCambia(SN.modo === 'perfil' ? 'feed' : 'perfil'); }; S.querySelector('.sn-ad').onclick = snNuevo; S.querySelector('.sn-fl').onclick = () => { SN.f = {t:'todo'}; snCab(S); snFeed(S); snLlega2(); };
  if (SN.modo === 'perfil') snPerfil(S, quietly); else snFeed(S); let w = innerWidth, h = 0; new ResizeObserver(() => { const F = S.querySelector('.sn-f'); if (SN.modo === 'feed' && snM && F.clientHeight && (Math.abs(F.clientHeight - snM.H) > 2 || F.clientWidth !== snM.W) && !document.querySelector('.sheet-w')){ snFeed(S); snLlega2(); } }).observe(S.querySelector('.sn-f'));
  if (SN.entra){ SN.entra = null; SN.intro = true; snEntra(); if (snM && !RM) setTimeout(() => { if (snM){ snM.rafagas.push({x:snM.W / 2, y:snM.H * .45, t:performance.now(), s:3}); snYa(); } }, 260); } else if (!SN.intro && !RM && !quietly){ SN.intro = true; snIntro(S).then(() => setTimeout(snGuia, 900, S)); } else if (SN.modo === 'feed'){ quietly ? snLlega2() : snEntra(); if (!quietly) setTimeout(snGuia, 1300, S); }
}

/* ================= EL BANCO: EL PARQUÉ =================
   Una pared de LED, como la de la bolsa, y delante un tarjetero. Cada tarjeta es una cuenta: al elegirla sube, gira y la pared se enciende con sus números.
   La pared se dibuja en un lienzo diminuto (un píxel, una bombilla) y el sombreador lo convierte en puntos de luz; el metal de las tarjetas refleja esa misma pared. */
const PRICES = {cerveza:3, copa:12, chupito:3, tinto:3.5, vino:3.5, otros:4, refresco:2.5, agua:0};
const BUYS = [[0.05, "🍬", "un caramelo de la abuela"], [0.1, "🍅", "un sobrecito de kétchup"], [0.2, "🧻", "un rollo de papel del baño del bar"], [0.3, "🍭", "un chicle de fresa"], [0.4, "🍭", "una piruleta con forma de corazón"], [0.5, "🍬", "un puñado de chuches a granel"], [0.6, "🔥", "un mechero de gasolinera"], [0.8, "🥖", "una barra de pan"], [0.9, "🥤", "una lata de refresco del chino"], [1, "🎟️", "un rasca de la ONCE"], [1.1, "🥚", "un huevo Kinder"], [1.2, "🧊", "una bolsa de hielo de gasolinera"], [1.3, "🍩", "un donut glaseado"], [1.5, "🚇", "un billete de metro"], [1.6, "🌻", "una bolsa de pipas"], [1.8, "🍦", "un Calippo de lima"], [2, "☕", "un café con leche"], [2.2, "🍬", "un paquete de chicles"], [2.5, "🥐", "un cruasán a la plancha"], [2.8, "🃏", "una baraja española"], [3, "🧃", "un zumo de naranja natural"], [3.2, "🧣", "un pañuelo rojo de San Fermín"], [3.5, "🍫", "una tableta de chocolate con almendras"], [3.8, "🔫", "una pistola de agua"], [4, "🎈", "un globo de helio de unicornio"], [4.2, "🗼", "un llavero de la Torre Eiffel"], [4.5, "🧦", "unos calcetines de Primark"], [5, "🥪", "un bocata de calamares en la Plaza Mayor"], [5.5, "🌲", "un ambientador de coche con forma de pino"], [6, "🌯", "un kebab de madrugada"], [6.5, "⚡", "un sobre de cartas Pokémon"], [7, "🍔", "un menú del McDonald's"], [7.5, "🍽️", "un menú del día con postre"], [8, "🎰", "una partida en la máquina del bar"], [8.5, "🩴", "unas chanclas de playa"], [9, "💈", "un corte de pelo en el barbero del barrio"], [9.5, "🎉", "un lanzador de confeti"], [10, "🎬", "una entrada de cine"], [11, "🍟", "unas bravas para compartir"], [12, "🧢", "una gorra del Rastro"], [13, "📚", "un libro de bolsillo"], [14, "🍿", "el combo de cine con palomitas grandes"], [15, "🍕", "una pizza familiar"], [16, "🕹️", "una tarde en los recreativos"], [17, "🌵", "un cactus con nombre propio"], [18, "🥘", "una paella para dos"], [19, "👕", "una camiseta de «Yo sobreviví a la noche»"], [20, "🎳", "una partida de bolos con nachos"], [21, "🪅", "un sombrero mexicano gigante"], [22, "🧴", "un perfume de imitación"], [24, "🎤", "una hora de karaoke privado"], [25, "🦆", "un patito de goma gigante"], [26, "🔮", "una sesión de tarot"], [27, "🎮", "un mes de Game Pass"], [29, "🦖", "un disfraz de dinosaurio hinchable"], [30, "🧸", "un peluche enorme de feria"], [31, "🍹", "un kit de cócteles para casa"], [32, "🍣", "un buffet libre de sushi"], [33, "🎂", "una tarta de cumpleaños con tu cara"], [35, "🪴", "una Monstera para el salón"], [36, "🛼", "unos patines de cuatro ruedas"], [37, "💿", "un vinilo de tu grupo favorito"], [38, "⛳", "una partida de minigolf para cuatro"], [39, "🏨", "una noche en un albergue en Lisboa"], [40, "✈️", "un vuelo low cost a Ibiza"], [42, "🎯", "una diana de dardos de bar"], [43, "🦄", "un pijama de cuerpo entero de unicornio"], [44, "🐠", "una pecera con un pez dorado"], [45, "🕶️", "unas Ray-Ban del top manta"], [46, "🎠", "una entrada al Parque Warner"], [47, "⚽", "una camiseta retro de tu equipo de los 90"], [48, "🔫", "una tarde de paintball"], [50, "🧩", "un puzle de 5.000 piezas"], [52, "🏺", "un taller de cerámica para dos"], [55, "🎧", "unos cascos inalámbricos"], [58, "🃏", "un juego de póker profesional"], [60, "🧗", "una sesión de escalada con tus colegas"], [62, "🧖", "un spa urbano para dos"], [65, "🪓", "una hora lanzando hachas"], [67, "🚁", "un dron de juguete"], [68, "🤹", "una entrada para el circo"], [70, "🔐", "un escape room para cinco"], [72, "🛌", "una noche en un hotel cápsula"], [75, "🥩", "un chuletón para dos en un asador"], [78, "🖋️", "un tatuaje pequeñito"], [80, "🎮", "un juego de PlayStation recién salido"], [82, "🚙", "un fin de semana de coche de alquiler"], [85, "👕", "una camiseta oficial del Madrid"], [88, "📸", "una sesión de fotos profesional"], [90, "🛶", "un descenso en piragua por el Sella"], [95, "💆", "un masaje de una hora"], [100, "🏎️", "una tanda en un circuito de karts"], [105, "🦞", "una mariscada para dos en Galicia"], [110, "🎟️", "una entrada para el Mad Cool"], [115, "👟", "unas zapatillas de running de las buenas"], [120, "🧥", "una chaqueta vaquera vintage"], [130, "🎢", "un día en PortAventura"], [140, "🪂", "un vuelo en túnel de viento"], [145, "🍖", "una barbacoa de carbón"], [150, "🎸", "una guitarra española"], [155, "🎈", "un vuelo en globo aerostático"], [160, "🏟️", "una entrada para el Bernabéu"], [165, "🛁", "una noche en un hotel con jacuzzi en la habitación"], [170, "🍷", "una cata de vinos en La Rioja"], [175, "🎮", "una Nintendo Switch de segunda mano"], [180, "👟", "unas Jordan"], [185, "💐", "un perfume de los caros"], [190, "🛹", "un skate de los buenos"], [195, "🤿", "una inmersión de buceo en Cabo de Gata"], [200, "🎤", "una entrada VIP para un concierto"], [210, "🛹", "un hoverboard"], [220, "🌊", "un curso de surf en Cantabria"], [230, "🧊", "una nevera retro rosa"], [240, "📷", "una cámara instantánea con 100 fotos"], [250, "🏆", "una entrada para la final de la Copa del Rey"], [260, "🦜", "un loro que hable"], [270, "🧥", "un abrigo de plumas de marca"], [280, "⌚", "un smartwatch"], [290, "🔊", "un altavoz de fiesta con luces"], [300, "🛴", "un patinete eléctrico"], [310, "🎮", "una Nintendo Switch nueva"], [320, "🚤", "un paseo en moto de agua"], [330, "🍷", "un fin de semana en Oporto"], [340, "🏨", "una noche en un hotel de cinco estrellas"], [350, "🎪", "un fin de semana en un festival con camping"], [360, "🚁", "un dron con cámara 4K"], [370, "☕", "un curso de barista"], [380, "🪂", "un salto en paracaídas"], [390, "🛩️", "un vuelo en avioneta sobre Madrid"], [400, "🎧", "unos AirPods Max"], [410, "⚽", "una mesa de futbolín"], [420, "🛏️", "un colchón viscoelástico"], [430, "🕌", "un fin de semana en Granada"], [440, "🎯", "una diana electrónica profesional"], [450, "🏝️", "un finde en Mallorca"], [460, "🍖", "un jamón ibérico de bellota"], [470, "🎱", "una mesa de billar plegable"], [480, "🎛️", "una mesa de DJ"], [490, "🤵", "un traje a medida"], [500, "🕹️", "una PlayStation 5"], [520, "💂", "un fin de semana en Londres"], [550, "🐶", "un perro de raza con pedigrí dudoso"], [570, "🎶", "un abono para todos los festivales del verano"], [600, "🎡", "un viaje a Disneyland París"], [620, "🧊", "una nevera americana con dispensador de hielo"], [650, "🗽", "un vuelo a Nueva York"], [700, "🥽", "unas gafas de realidad virtual"], [720, "🕹️", "una máquina recreativa arcade"], [750, "🚲", "una bici de montaña"], [780, "🏛️", "un viaje a Roma"], [800, "🎒", "un interrail de un mes"], [820, "⛵", "una semana en Croacia"], [850, "🧳", "una maleta Louis Vuitton de imitación premium"], [870, "⌚", "un Apple Watch Ultra"], [900, "🎰", "una noche en Las Vegas"], [920, "🌷", "un fin de semana en Ámsterdam"], [950, "🛋️", "un sofá de cuero para la casa nueva"], [1000, "💻", "un portátil gaming"], [1050, "📱", "un iPad Pro"], [1100, "🍣", "una cena en un restaurante con estrella Michelin"], [1150, "🐰", "entradas de primera fila para Bad Bunny"], [1200, "📱", "un iPhone último modelo"], [1250, "🗽", "cinco días en Nueva York"], [1300, "🎿", "una semana esquiando en Andorra"], [1350, "🚴", "una bici eléctrica"], [1400, "🕶️", "unas gafas de sol de diseñador"], [1450, "👗", "un vestido de alta costura… alquilado"], [1500, "🏝️", "una semana en Tenerife con todo incluido"], [1550, "💻", "un MacBook Air"], [1600, "🐎", "clases de equitación durante un año"], [1650, "🏛️", "una semana en Grecia"], [1700, "🎹", "un piano digital"], [1750, "🐉", "un tatuaje de espalda entera"], [1800, "📺", "una tele de 85 pulgadas"], [1850, "📸", "una cámara réflex profesional"], [1900, "🏕️", "una tienda de campaña de expedición"], [1950, "🍖", "una barbacoa americana gigante"], [2000, "🛵", "una moto de segunda mano"], [2100, "🐘", "una semana en Tailandia"], [2200, "🦩", "un viaje a Cancún"], [2300, "🐫", "un viaje a Egipto con crucero por el Nilo"], [2400, "👟", "unas zapatillas de colección"], [2500, "🗾", "una semana en Japón"], [2600, "🎱", "una mesa de billar de verdad"], [2700, "🌺", "unas vacaciones en Bali"], [2800, "👜", "un bolso Gucci"], [2900, "💻", "un MacBook Pro"], [3000, "🎸", "una guitarra Fender firmada"], [3100, "🦙", "un viaje a Perú y Machu Picchu"], [3200, "🛳️", "un crucero por el Mediterráneo"], [3300, "🌊", "una moto de agua de segunda mano"], [3400, "🎉", "una despedida de soltero en Budapest para diez"], [3500, "🥂", "una fiesta de cumpleaños con DJ y barra libre"], [3800, "🐪", "un viaje a Marruecos en camello"], [3900, "🏋️", "un año de gimnasio con entrenador personal"], [4000, "🛵", "una Vespa nueva"], [4200, "🥝", "un viaje a Nueva Zelanda"], [4500, "🦁", "un safari en Kenia"], [4800, "🛁", "un jacuzzi para la terraza"], [5000, "🏍️", "una moto de 125"], [5500, "🎮", "una sala gaming completa con sillón de piloto"], [5800, "🚂", "un viaje en el Orient Express"], [6000, "🎓", "un máster de un año"], [6500, "🚆", "una vuelta a Europa en tren en primera"], [7000, "⌚", "un Rolex de verdad"], [7500, "🧊", "un viaje a Islandia a ver auroras boreales"], [8000, "🦘", "un mes recorriendo Australia"], [8500, "🍳", "una cocina nueva para el piso"], [9000, "🏝️", "una luna de miel en Maldivas"], [9500, "🏁", "un coche de rally de segunda mano"], [10000, "🚗", "un Fiat 500 de segunda mano"], [11000, "🏖️", "un verano entero en Ibiza"], [12000, "🌍", "una vuelta al mundo de mochilero"], [13000, "🏍️", "una Harley-Davidson de segunda mano"], [14000, "🎰", "una noche de lujo en Montecarlo"], [15000, "💒", "una boda de pueblo con barra libre"], [16000, "🚐", "una furgoneta camperizada"], [17000, "🏝️", "un año sabático en Bali"], [18000, "🛥️", "una lancha de recreo"], [19000, "🚗", "un Smart eléctrico"], [20000, "🚗", "un Mini Cooper"], [21000, "🏆", "un viaje al Mundial con entradas para todos los partidos"], [22000, "🛩️", "la licencia de piloto de avioneta"], [23000, "🏍️", "una moto de carreras"], [24000, "🎤", "un concierto privado de un artista del momento"], [25000, "🚙", "un Seat León nuevo"], [27000, "🏙️", "un año alquilando un ático en Madrid"], [28000, "🎡", "alquilar una noria para vosotros solos"], [29000, "🏊", "una piscina en el jardín"], [30000, "🍾", "un año de copas pagadas a toda la cuadrilla"], [31000, "🌎", "un año viajando por Latinoamérica"], [32000, "🏍️", "una BMW GS de aventura"], [33000, "🏎️", "un Toyota GR86"], [34000, "🍽️", "un año de cenas en restaurantes de moda"], [35000, "🚘", "un Volkswagen Golf GTI"], [36000, "🚘", "un Mini descapotable"], [38000, "🌌", "un viaje a ver un eclipse en el Ártico"], [40000, "🚘", "un Tesla Model 3"], [42000, "🚘", "un Audi A4"], [45000, "🏡", "una casita en un pueblo de Soria"], [47000, "🚂", "el Transiberiano en primera con caviar"], [50000, "🍷", "una bodega con 1.000 botellas"], [52000, "🚘", "un BMW Serie 3"], [55000, "🚙", "un Jeep Wrangler"], [57000, "🚌", "una gira en autobús privado con toda la cuadrilla"], [60000, "🅿️", "una plaza de garaje en Madrid"], [62000, "🚘", "un Mercedes Clase C"], [65000, "🏎️", "un Porsche Boxster de segunda mano"], [67000, "🏨", "un año viviendo en un hotel de cuatro estrellas"], [70000, "⛵", "un velero de 9 metros"], [72000, "🚘", "un Tesla Model S de segunda mano"], [75000, "🚐", "una autocaravana nueva"], [77000, "🚙", "un Land Rover Defender"], [80000, "🏎️", "un Ford Mustang GT"], [85000, "🛩️", "una avioneta de segunda mano"], [87000, "🅿️", "una plaza de garaje en el barrio de Salamanca"], [90000, "🏘️", "un piso en un pueblo de Teruel"], [92000, "🚙", "un Porsche Macan"], [95000, "🚙", "un Range Rover Velar"], [97000, "🏖️", "un estudio en Benidorm"], [100000, "🏎️", "un BMW M4"], [105000, "🚐", "una caravana Airstream"], [110000, "🛥️", "una lancha rápida tipo Miami Vice"], [115000, "🚙", "un Mercedes Clase G de segunda mano"], [120000, "🚐", "una autocaravana de lujo"], [125000, "🚙", "un Porsche Cayenne"], [130000, "🏎️", "un Porsche 911"], [135000, "⚡", "un Porsche Taycan"], [140000, "🏡", "una casa rural en Asturias"], [145000, "🏟️", "un palco en el Bernabéu durante una temporada"], [150000, "🏎️", "un Mercedes AMG GT"], [155000, "🏎️", "un Audi R8"], [160000, "🏚️", "un castillo en ruinas en Castilla"], [165000, "🌾", "una casa de campo en Extremadura"], [170000, "🏙️", "un estudio en Vallecas"], [175000, "🚙", "un Mercedes Clase G nuevo"], [180000, "🏎️", "un Maserati MC20"], [190000, "🛥️", "un yate pequeño de segunda mano"], [195000, "🏎️", "un Porsche 911 GT3"], [200000, "🏎️", "un Aston Martin Vantage"], [205000, "⛵", "un velero de 14 metros"], [210000, "🏝️", "una isla diminuta en un lago de Escocia"], [215000, "🌯", "una franquicia de kebabs"], [220000, "🏠", "un piso de dos habitaciones en Carabanchel"], [225000, "🏢", "un piso en Getafe"], [230000, "🏎️", "un Ferrari Roma"], [235000, "🏝️", "alquilar una isla privada un mes"], [240000, "🐎", "un caballo de carreras"], [245000, "🚙", "un Bentley Bentayga de segunda mano"], [250000, "🏎️", "un Ferrari 296 GTB"], [255000, "🚗", "un Rolls-Royce Phantom de época"], [260000, "🚁", "un helicóptero de segunda mano"], [265000, "🎉", "una masía para hacer fiestas"], [270000, "🏖️", "un apartamento en la playa en Benidorm"], [275000, "🌊", "un piso junto a la playa en Valencia"], [280000, "🐂", "un Lamborghini Huracán"], [285000, "🏎️", "un Ferrari F8 de segunda mano"], [290000, "🎰", "una noche apostando a lo loco en Las Vegas"], [295000, "🌴", "un apartamento en Marbella"], [300000, "🏎️", "un McLaren 750S"], [310000, "🐂", "un Lamborghini Urus"], [320000, "🏠", "un piso en Chamberí"], [330000, "🏙️", "un piso con terraza en Lavapiés"], [340000, "🏎️", "un Bentley Continental GT"], [350000, "🌧️", "un chalet en Galicia con hórreo"], [360000, "🏡", "un chalet en la sierra de Madrid"], [370000, "🛥️", "un yate de 12 metros nuevo"], [380000, "🏎️", "un Rolls-Royce Ghost de segunda mano"], [390000, "🏎️", "un Ferrari 812 Superfast"], [400000, "🏰", "una masía en el Empordà"], [410000, "🏙️", "un piso en el centro de Barcelona"], [420000, "🛥️", "un yate de 15 metros de segunda mano"], [430000, "🌅", "un ático en Valencia con vistas al mar"], [440000, "🏎️", "un Ferrari Purosangue"], [450000, "🐂", "un Lamborghini Revuelto"], [460000, "🏝️", "una casa en Menorca"], [470000, "🛩️", "un hangar con avioneta incluida"], [480000, "🏠", "un ático en Malasaña"], [490000, "🏊", "un chalet con piscina en Pozuelo"], [500000, "🏎️", "un Rolls-Royce Cullinan"], [510000, "🏎️", "un McLaren 765LT"], [520000, "🏡", "un chalet en la costa de Cádiz"], [530000, "🏨", "un hotelito rural de ocho habitaciones"], [540000, "🪩", "una discoteca en un pueblo de la costa"], [550000, "🎡", "tu propia feria ambulante"], [560000, "🌈", "un ático en Chueca"], [570000, "⛵", "un velero clásico de madera de 18 metros"], [580000, "🍷", "un viñedo en La Rioja"], [590000, "🐎", "una finca con caballos en Andalucía"], [600000, "🏡", "un chalet adosado en Las Rozas"], [620000, "🏙️", "un dúplex en el centro de Madrid"], [640000, "🏝️", "un chalet en Mallorca"], [650000, "🛩️", "un jet ligero de segunda mano"], [660000, "🏖️", "un chiringuito en primera línea de playa"], [670000, "🏔️", "una mansión en la sierra de Guadarrama"], [680000, "🛥️", "un yate de 18 metros de segunda mano"], [690000, "⛳", "una casa en Sotogrande junto al campo de golf"], [700000, "🏝️", "una villa en Ibiza con piscina"], [720000, "🚁", "un helicóptero nuevo"], [740000, "🏊", "un ático con piscina privada en Valencia"], [750000, "🏎️", "un Ferrari SF90 Stradale"], [760000, "🏰", "un palacete en un pueblo de Toledo"], [770000, "🎳", "una bolera entera para vosotros"], [780000, "🍇", "una masía con viñedo en el Penedés"], [790000, "🎾", "un chalet con pista de pádel"], [800000, "🏰", "un castillo restaurado en Francia"], [810000, "🏛️", "un piso señorial en el barrio de Salamanca"], [820000, "🌅", "una casa en la playa en Ibiza"], [830000, "🪩", "una discoteca en Madrid"], [840000, "🏡", "un chalet en Somosaguas"], [850000, "🍺", "tu propio bar en el centro de Madrid"], [860000, "🌴", "una casa de diseño en Marbella"], [870000, "🍺", "una cervecería artesanal con fábrica propia"], [880000, "🏯", "una torre medieval restaurada"], [890000, "⛵", "un velero de regatas de 20 metros"], [900000, "🏡", "un casoplón en La Moraleja"], [910000, "🏝️", "una casa en primera línea en Menorca"], [920000, "🌋", "una villa en Tenerife"], [930000, "🍻", "un bar en la Plaza Mayor"], [940000, "🏖️", "una casa con playa privada en Galicia"], [950000, "🏎️", "un Bugatti de colección (bueno, casi)"], [960000, "🏄", "un club de playa en Tarifa"], [970000, "🌇", "un ático de lujo en Málaga"], [980000, "🏰", "una mansión en la Costa Brava"], [990000, "🕌", "un pequeño palacio en Sevilla"], [1000000, "💰", "ser millonario oficialmente"], [1500000, "🏙️", "un ático en el barrio de Salamanca"], [3000000, "🛥️", "un yate de 20 metros"], [10000000, "🛩️", "un jet privado"], [60000000, "⚽", "fichar a un delantero de LaLiga"], [1000000000, "🏟️", "un equipo de fútbol de Primera"]];
const ALTS = [[6,'🌯','kebabs de madrugada'],[40,'✈️','vuelos low cost a Ibiza'],[460,'🍖','jamones ibéricos de bellota'],[2,'☕','cafés con leche'],[10,'🎬','entradas de cine'],[1200,'📱','iPhones'],[230000,'🏎️','Ferraris'],[0.3,'🍬','chicles de fresa']];
let bankRange = 'all';
const eur = (v, d) => v.toLocaleString('es-ES', {useGrouping:'always', style:'currency', currency:'EUR', maximumFractionDigits: d ?? (v < 100 ? 2 : 0), minimumFractionDigits: d ?? (v < 100 ? 2 : 0)});
const spend = list => list.reduce((a, d) => a + (PRICES[d.t] || 0), 0);
function bankFilter(d){ const nowK = tonightKey(); return bankRange === 'all' ? true : bankRange === 'year' ? d.night.slice(0,4) === nowK.slice(0,4) : d.night.slice(0,7) === nowK.slice(0,7); }
const BN = {el:null, i:0, visto:false}, BN_T = {cerveza:'CRVZ', copa:'COPA', chupito:'CHPT', tinto:'TNTO', vino:'VINO', otros:'OTRS', refresco:'RFSC'};
const BN_K = [
  {k:'cuenta', n:'Cuenta Black', s:'Lo que llevas fundido', c:'#DCE8FF', m:[.36, .38, .44], f:[.86, .9, 1], ir:0, me:.85, br:1},
  {k:'capricho', n:'Tarjeta Capricho', s:'Lo que te podrías haber comprado', c:'#FF9BE8', m:[.86, .8, .95], f:[1, 1, 1], ir:1, me:.55, br:0},
  {k:'cartera', n:'Cartera de valores', s:'En qué bebida se te va', c:'#36F09A', m:[.12, .42, .3], f:[.55, 1, .78], ir:0, me:.6, br:.5},
  {k:'plazo', n:'Plazo fijo', s:'Si lo hubieras invertido', c:'#7FD4FF', m:[.95, .96, 1], f:[.2, .5, 1], ir:0, me:.18, br:0},
  {k:'socios', n:'Accionistas', s:'Quién sostiene la barra', c:'#FFC83D', m:[1, .76, .34], f:[1, .93, .7], ir:0, me:.9, br:.8}
];
const BN_V = '#2BE58A', BN_R = '#FF4A5E', BN_A = '#FFB21A';

/* ---- las cuentas ---- */
function bnDatos(){
  const all = allDrinks().filter(bankFilter), mine = all.filter(d => d.pid === me), total = spend(mine), gn = {}, D = {total, n:mine.filter(d => d.t !== 'agua').length};
  all.filter(d => d.t !== 'agua').forEach(d => { const g = gn[d.night] = gn[d.night] || {}; g[d.pid] = (g[d.pid] || 0) + PRICES[d.t]; });
  D.N = Object.keys(gn).filter(k => gn[k][me]).sort().map(k => { const v = Object.values(gn[k]); return {k, v:gn[k][me], hi:Math.max(...v), lo:Math.min(...v)}; }); D.N.forEach((n, i) => { n.a = i ? D.N[i - 1].v : 0; }); D.best = D.N.reduce((a, n, i) => n.v > (D.N[a]?.v || 0) ? i : a, 0); D.med = D.N.length ? total / D.N.length : 0;
  D.ci = BUYS.reduce((a, b, i) => b[0] <= total ? i : a, -1); D.alt = ALTS.filter(a => total >= a[0] * 3).sort((x, y) => y[0] - x[0]).slice(0, 3).map(a => [Math.floor(total / a[0]), a[2]]);
  const tg = spend(all); D.val = DRINKS.map(d => { const n = mine.filter(x => x.t === d.k).length, e = n * PRICES[d.k], g = all.filter(x => x.t === d.k).length * PRICES[d.k]; return {k:d.k, d, n, e, p:total ? e / total * 100 : 0, g:tg ? g / tg * 100 : 0}; }).filter(x => x.n).sort((a, b) => b.e - a.e);
  D.gt = tg; D.soc = people.map(p => { const l = all.filter(d => d.pid === p.id), e = spend(l); return {p, e, no:new Set(l.filter(d => d.t !== 'agua').map(d => d.night)).size, pc:tg ? e / tg * 100 : 0}; }).filter(s => s.e > 0).sort((a, b) => b.e - a.e);
  // el teletipo: precio y cuánto se pide en los últimos 30 días frente a los 30 anteriores
  const h = Date.now(), M = 30 * 864e5, tod = allDrinks(); D.tic = DRINKS.map(d => { const a = tod.filter(x => x.t === d.k && h - x.ts < M).length, b = tod.filter(x => x.t === d.k && h - x.ts >= M && h - x.ts < 2 * M).length; return {t:BN_T[d.k], p:PRICES[d.k].toFixed(2).replace('.', ','), v:b ? Math.round((a - b) / b * 100) : a ? 100 : 0}; });
  return D;
}

/* ---- letra de bombillas, de 5 × 7 ---- */
const BN_F = (() => { const o = {}; `0 3E4141413E|1 00427F4000|2 7249494946|3 2141494D33|4 1814127F10|5 2745454539|6 3C4A494931|7 4121110907|8 3649494936|9 464949291E|A 7C1211127C|B 7F49494936|C 3E41414122|D 7F4141413E|E 7F49494941|F 7F09090901|G 3E41415173|H 7F0808087F|I 00417F4100|J 2040413F01|K 7F08142241|L 7F40404040|M 7F021C027F|N 7F0408107F|O 3E4141413E|P 7F09090906|Q 3E4151215E|R 7F09192946|S 2649494932|T 03017F0103|U 3F4040403F|V 1F2040201F|W 3F4038403F|X 6314081463|Y 0304780403|Z 6159494D43|Ñ 7E0911227D|€ 143E555541|% 2313086462|+ 08083E0808|- 0808080808|: 0000140000|! 00005F0000|¡ 00007D0000|/ 2010080402|▲ 20383E3820|▼ 020E3E0E02|× 2214081422|· 0000080000`.split('|').forEach(s => { const [k, h] = s.split(' '); o[k] = h.match(/../g).map(x => parseInt(x, 16)); }); o['.'] = [0x60, 0x60]; o[','] = [0x80, 0x60]; o[' '] = [0, 0, 0]; return o; })();
const bnLimpia = s => String(s).toUpperCase().normalize('NFD').replace(/(N)\u0303/g, 'Ñ').replace(/[\u0300-\u036f]/g, '').replace(/\u00a0|\u202f/g, ' '), bnAncho = (s, x = 1) => [...s].reduce((a, c) => a + ((BN_F[c] || BN_F[' ']).length + 1) * x, -x);
function bnTxt(g, s, x, y, col, sx = 1, sy = sx){ g.fillStyle = col; for (const c of s){ const f = BN_F[c] || BN_F[' ']; f.forEach((b, i) => { for (let j = 0; j < 8; j++) if (b >> j & 1) g.fillRect(x + i * sx, y + j * sy, sx, sy); }); x += (f.length + 1) * sx; } return x; }
function bnCifra(g, s, cx, y, col, t, sy){ // la cifra grande: cada dígito baraja hasta que le toca pararse
  let sx = 4; while (sx > 1 && (bnAncho(s, sx) > BN.C - 6 || sx * 7 > BN.F * .122)) sx--; sy = Math.max(sx, Math.min(sx + 1, Math.floor(BN.F * .122 / 7))); let x = Math.round(cx - bnAncho(s, sx) / 2); [...s].forEach((c, i) => { const q = t - i * .07; if (q < 0){ x += ((BN_F[c] || BN_F[' ']).length + 1) * sx; return; } const r = /\d/.test(c) && q < .42 ? String(Math.floor(rndN(i * 7 + Math.floor(t * 24)) * 10)) : c; bnTxt(g, r, x, y, col, sx, sy); x += ((BN_F[c] || BN_F[' ']).length + 1) * sx; }); return sy * 7;
}
const bnEur = v => bnLimpia(v >= 1000 ? Math.round(v).toLocaleString('es-ES', {useGrouping:'always'}) + ' €' : v.toFixed(2).replace('.', ',') + ' €');

/* ---- la pared y las tarjetas, en WebGL ---- */
const TG = (() => {
  let cv = null, gl = null, P = {}, buf = {}, T = new Map(), W = 1, H = 1, D = 1, roto = false, g2 = false, q = null;
  const ENV = `vec3 en(vec3 d,vec3 B){float y=-d.y;vec3 c=mix(vec3(.03,.035,.05),B*.5+.2,smoothstep(-.8,.9,y));c*=1.-.55*exp(-pow((y+.1)*4.,2.));c+=smoothstep(.72,.93,dot(d,normalize(vec3(-.5,-.7,.52))))*1.9;c+=smoothstep(.42,.6,d.x)*(1.-smoothstep(.7,.86,d.x))*(1.-smoothstep(.3,.8,abs(y)))*.9;c+=smoothstep(.84,.96,dot(d,normalize(vec3(.3,.92,.25))))*.6*(B+.2);return c;}vec3 iri(float t){return .6+.4*cos(6.283*(t+vec3(0.,.33,.67)));}`;
  const VC = 'attribute vec3 p,n;attribute float k;uniform mat3 R;uniform vec3 T;uniform float S;uniform vec2 V;varying vec3 N,L;varying float K;void main(){vec3 q=R*p*S+T;float w=1.-q.z/1000.;vec2 c=vec2(V.x*.5,V.y*.46),s=c+(q.xy-c)/w;N=R*n;L=p;K=k;gl_Position=vec4(s.x*2./V.x-1.,1.-s.y*2./V.y,-q.z/3000.,1.);}';
  const FC = `precision highp float;varying vec3 N,L;varying float K;uniform vec3 M,F,B;uniform vec4 X;uniform vec2 Y;uniform float a,g,s;uniform sampler2D A,Z,Q;${ENV}
  float ru(vec2 u){return fract(sin(dot(u,vec2(12.98,78.23)))*43758.5);}
  void main(){vec3 n=normalize(N),v=vec3(0.,0.,1.),c;bool fr=K<.5;if(fr||(K>.5&&K<1.5)){vec2 u=vec2(fr?L.x:-L.x,L.y/.6305)*.5+.5;vec3 t=fr?texture2D(A,u*vec2(1.,.5)).rgb:texture2D(Z,vec2(u.x,u.y*.5+.5)).rgb;float m=0.;vec3 b=n;
      if(fr){vec2 e=vec2(.0016,0.);m=texture2D(Z,u*vec2(1.,.5)).r;float dx=texture2D(Z,(u+e.xy)*vec2(1.,.5)).r-texture2D(Z,(u-e.xy)*vec2(1.,.5)).r,dy=texture2D(Z,(u+e.yx*1.6)*vec2(1.,.5)).r-texture2D(Z,(u-e.yx*1.6)*vec2(1.,.5)).r;b=normalize(n+vec3(-dx,-dy,0.)*.5+vec3(L.xy*.16,0.)+vec3(0.,(ru(vec2(1.,floor(u.y*520.)))-.5)*.09*X.z,0.));}
      else b=normalize(n+vec3(L.xy*.12,0.));vec3 f=reflect(-v,b),e3=en(f,B);e3=e3/(1.+e3*.62);vec3 led=texture2D(Q,vec2(.5+f.x*.5,.36+f.y*.42)).rgb;float w=.06+.5*pow(1.-abs(b.z),3.);
      vec3 di=t*(.5+.55*max(0.,dot(b,normalize(vec3(-.35,-.6,.75)))));c=mix(di,t*(.3+e3*1.15),X.y);vec3 h=X.x>.5?iri(u.x*.7+u.y*.55+n.x*1.6+n.y*1.9+m*.15):F;c=mix(c,h*(.3+e3*.95),m*.92);if(X.x>.5)c=mix(c,c*(.55+iri(u.x*.5-u.y*.3+n.x*2.2+n.y*1.5)*.75),.75);
      c+=e3*w*.8+led*(.16+w*.8);float sw=u.x*.9+u.y*.5-g*2.6+.6;c+=smoothstep(.26,0.,abs(sw))*.22+smoothstep(.05,0.,abs(sw-.38))*.2;}
    else{vec3 f=reflect(-v,n);c=en(f,B)*mix(M,vec3(1.),.25)*1.1+M*.12+texture2D(Q,vec2(.5+f.x*.5,.36+f.y*.42)).rgb*.35;}
    c*=1.-s;c=c/(1.+max(c-.85,0.)*.6);gl_FragColor=vec4(min(c,1.)*a,a);}`;
  const VL = 'attribute vec2 p;varying vec2 u;void main(){u=p*vec2(.5,-.5)+.5;gl_Position=vec4(p,.999,1.);}';
  const FL = `precision highp float;varying vec2 u;uniform sampler2D Q;uniform vec2 G;uniform float b;void main(){vec2 q=u*G,c=(floor(q)+.5)/G,f=fract(q)-.5;vec3 t=texture2D(Q,c).rgb;float r=length(f),d=smoothstep(.46,.3,r);vec2 e=1.7/G;vec3 h=texture2D(Q,u+vec2(e.x,0.)).rgb+texture2D(Q,u-vec2(e.x,0.)).rgb+texture2D(Q,u+vec2(0.,e.y)).rgb+texture2D(Q,u-vec2(0.,e.y)).rgb+texture2D(Q,u+e*2.2).rgb*.6+texture2D(Q,u-e*2.2).rgb*.6+texture2D(Q,u+vec2(e.x,-e.y)*2.2).rgb*.6+texture2D(Q,u+vec2(-e.x,e.y)*2.2).rgb*.6;float vi=1.-.55*pow(abs(u.y-.42)*1.6,2.);vec3 k=vec3(.032,.037,.052)+vec3(.045,.05,.068)*d*vi;k+=(t*d*1.1+t*t*.35*smoothstep(.22,0.,r))*b+h*.045*b;gl_FragColor=vec4(k,1.);}`;
  function malla(){ // rectángulo de esquinas redondas con canto y bisel
    const o = [], h = .6305, r = .075, C = [], z = .016, b = .008; [[1 - r, h - r, 0], [-1 + r, h - r, 1], [-1 + r, -h + r, 2], [1 - r, -h + r, 3]].forEach(([x, y, k]) => { for (let i = 0; i <= 9; i++){ const a = (k + i / 9) * Math.PI / 2; C.push([x, y, Math.cos(a), Math.sin(a)]); } });
    const V = (p, R, Z, nx, ny, nz, k) => [p[0] + p[2] * R, p[1] + p[3] * R, Z, nx, ny, nz, k]; C.forEach((p, i) => { const q = C[(i + 1) % C.length], tr = (...v) => v.forEach(e => o.push(...e)), ri = r - b; tr([0, 0, z, 0, 0, 1, 0], V(p, ri, z, 0, 0, 1, 0), V(q, ri, z, 0, 0, 1, 0)); tr([0, 0, -z, 0, 0, -1, 1], V(p, ri, -z, 0, 0, -1, 1), V(q, ri, -z, 0, 0, -1, 1));
      [[ri, z, r, z - b, .7], [r, z - b, r, -z + b, 0], [r, -z + b, ri, -z, -.7]].forEach(([a, za, c, zc, n]) => { const m = Math.sqrt(1 - n * n), A = V(p, a, za, p[2] * m, p[3] * m, n, 2), B = V(p, c, zc, p[2] * m, p[3] * m, n, 2), E = V(q, c, zc, q[2] * m, q[3] * m, n, 2), F = V(q, a, za, q[2] * m, q[3] * m, n, 2); tr(A, B, E, A, E, F); }); }); return new Float32Array(o);
  }
  function monta(){
    if (roto) return false; if (gl && !gl.isContextLost()) return true; cv = document.createElement('canvas'); cv.className = 'bn-gl'; cv.setAttribute('aria-hidden', 'true'); const op = {alpha:false, antialias:true}; gl = cv.getContext('webgl2', op); g2 = !!gl; if (!gl) gl = cv.getContext('webgl', op); T = new Map(); if (!gl){ roto = true; return false; }
    const pr = (v, f, at, un) => { const s = (t, c) => { const x = gl.createShader(t); gl.shaderSource(x, c); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(x)); return x; }, p = gl.createProgram(); gl.attachShader(p, s(gl.VERTEX_SHADER, v)); gl.attachShader(p, s(gl.FRAGMENT_SHADER, f)); at.forEach((a, i) => gl.bindAttribLocation(p, i, a)); gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) return null; const U = {}; un.forEach(n => { U[n] = gl.getUniformLocation(p, n); }); return {p, U}; };
    P.c = pr(VC, FC, ['p', 'n', 'k'], ['R', 'T', 'S', 'V', 'M', 'F', 'B', 'X', 'a', 'g', 's', 'A', 'Z', 'Q']); P.l = pr(VL, FL, ['p'], ['Q', 'G', 'b']); if (!P.c || !P.l){ roto = true; gl = null; return false; }
    const b = (k, a, n) => { const x = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, x); gl.bufferData(gl.ARRAY_BUFFER, a, gl.STATIC_DRAW); buf[k] = [x, a.length / n]; }; b('c', malla(), 7); b('l', new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), 2); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1); gl.clearColor(.03, .036, .05, 1); q = null; return true;
  }
  function textura(k, c, gris){ if (!gl) return; if (T.has(k)) gl.deleteTexture(T.get(k)); const t = gl.createTexture(), f = gris ? gl.LUMINANCE : gl.RGB; gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, f, f, gl.UNSIGNED_BYTE, c); gl.generateMipmap(gl.TEXTURE_2D); [[gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]].forEach(([a, b]) => gl.texParameteri(gl.TEXTURE_2D, a, b)); const e = gl.getExtension('EXT_texture_filter_anisotropic'); if (e) gl.texParameterf(gl.TEXTURE_2D, e.TEXTURE_MAX_ANISOTROPY_EXT, 8); T.set(k, t); }
  const mat = (rx, ry, rz) => { const k = Math.PI / 180, a = Math.cos(rx * k), b = Math.sin(rx * k), c = Math.cos(ry * k), d = Math.sin(ry * k), e = Math.cos(rz * k), f = Math.sin(rz * k), m = [c * e, -c * f, d, a * f + b * d * e, a * e - b * d * f, -b * c, b * f - a * d * e, b * e + a * d * f, a * c]; return [m[0], m[3], m[6], m[1], m[4], m[7], m[2], m[5], m[8]]; };
  function pared(w, h, led, brillo){ // sube el lienzo de bombillas y pinta la pared
    if (!gl || gl.isContextLost()) return false; D = Math.min(2, devicePixelRatio || 1); if (w !== W || h !== H || cv.width !== Math.round(w * D)){ W = w; H = h; cv.width = Math.round(w * D); cv.height = Math.round(h * D); } gl.viewport(0, 0, cv.width, cv.height); gl.depthMask(true); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.disable(gl.DEPTH_TEST);
    gl.activeTexture(gl.TEXTURE2); if (!q){ q = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, q); [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]].forEach(([a, b]) => gl.texParameteri(gl.TEXTURE_2D, a, b)); } gl.bindTexture(gl.TEXTURE_2D, q); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, led);
    gl.useProgram(P.l.p); gl.bindBuffer(gl.ARRAY_BUFFER, buf.l[0]); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); gl.disableVertexAttribArray(1); gl.disableVertexAttribArray(2); gl.uniform1i(P.l.U.Q, 2); gl.uniform2f(P.l.U.G, led.width, led.height); gl.uniform1f(P.l.U.b, brillo); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    gl.enable(gl.DEPTH_TEST); gl.useProgram(P.c.p); gl.bindBuffer(gl.ARRAY_BUFFER, buf.c[0]); [[3, 0], [3, 12], [1, 24]].forEach(([n, o], i) => { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, n, gl.FLOAT, false, 28, o); }); const U = P.c.U; gl.uniform2f(U.V, W, H); gl.uniform1i(U.A, 0); gl.uniform1i(U.Z, 1); gl.uniform1i(U.Q, 2); return true;
  }
  function carta(c){ const U = P.c.U, a = c.a ?? 1; if (a < .01) return; gl.uniformMatrix3fv(U.R, false, mat(c.rx, c.ry, c.rz)); gl.uniform3f(U.T, c.x, c.y, c.z); gl.uniform1f(U.S, c.s); gl.uniform3fv(U.M, c.k.m); gl.uniform3fv(U.F, c.k.f); gl.uniform3fv(U.B, c.B); gl.uniform4f(U.X, c.k.ir, c.k.me, c.k.br, 0); gl.uniform1f(U.a, a); gl.uniform1f(U.g, c.g ?? -1); gl.uniform1f(U.s, c.o || 0); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, T.get('a' + c.i) || null); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, T.get('b' + c.i) || null); gl.drawArrays(gl.TRIANGLES, 0, buf.c[1]); }
  return {monta, textura, pared, carta, get cv(){ return cv; }, get va(){ return !!gl && !roto; }};
})();

/* ---- impresión de las tarjetas: arriba la cara; debajo, en gris, el grabado que brilla y el reverso ---- */
async function bnImprime(){
  const D = BN.D, p = person(me), nom = ((p && p.name) || '').toUpperCase(), F = (w, s, st = 100) => `${w} ${s}px "Instrument Sans"`, W = 1024, H = 646;
  const cara = src => { const e = src || '', s = e.startsWith('art:') ? ART[e.slice(4)]?.src : e.startsWith('img:') ? e.slice(4) : ''; return s ? loadSrc(s).catch(() => null) : null; }, yo = await cara(p && p.emoji), soc = await Promise.all(D.soc.slice(0, 7).map(s => cara(s.p.emoji)));
  const num = i => `${pad(D.N.length).padStart(4, '0')}  ${String(D.n).padStart(4, '0')}  ${String(Math.floor(D.total)).padStart(4, '0').slice(-4)}  00${pad(i + 1)}`;
  const fondos = [x => { const g = x.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#2A2D36'); g.addColorStop(.5, '#15171D'); g.addColorStop(1, '#23262F'); return g; }, x => { const g = x.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#F2B8E6'); g.addColorStop(.35, '#B9A6FF'); g.addColorStop(.65, '#8FD8FF'); g.addColorStop(1, '#FFD9A8'); return g; }, x => { const g = x.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#0B5C40'); g.addColorStop(1, '#052A20'); return g; }, x => { const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#FBFCFF'); g.addColorStop(1, '#D9E4F5'); return g; }, x => { const g = x.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#E9B64A'); g.addColorStop(.5, '#C98F22'); g.addColorStop(1, '#F1CB6A'); return g; }], tin = ['#E9EDF7', '#2A1650', '#DDF9EA', '#10326B', '#3A2405'];
  const graba = [ // cada una con su dibujo de seguridad
    (x, w) => { x.lineWidth = w; for (let k = 0; k < 26; k++){ x.beginPath(); for (let i = 0; i <= 260; i++){ const a = i / 260 * 6.28318, r = 118 + k * 9 + Math.sin(a * 9 + k * .24) * (34 - k * .4) + Math.sin(a * 4 - k * .2) * 18, X = 770 + Math.cos(a) * r, Z = 300 + Math.sin(a) * r; i ? x.lineTo(X, Z) : x.moveTo(X, Z); } x.stroke(); } },
    (x, w) => { x.lineWidth = w * 1.3; for (let k = -6; k < 42; k++){ x.beginPath(); for (let i = 0; i <= 90; i++){ const X = i / 90 * W, Z = k * 17 + Math.sin(X * .0085 + k * .13) * 46 + Math.sin(X * .021 - k * .1) * 15; i ? x.lineTo(X, Z) : x.moveTo(X, Z); } x.stroke(); } },
    (x, w) => { for (let i = 0; i < 17; i++){ const X = 410 + i * 37, a = 420 - i * 13 + Math.sin(i * 1.7) * 56, h = 46 + rndN(i + 3) * 118; x.lineWidth = w * 1.4; x.beginPath(); x.moveTo(X, a - h * .5 - 42); x.lineTo(X, a + h * .5 + 36); x.stroke(); i % 3 ? x.fillRect(X - 11, a - h / 2, 22, h) : x.strokeRect(X - 11, a - h / 2, 22, h); } },
    (x, w) => { x.lineWidth = w * 1.5; for (let k = 0; k < 24; k++){ x.beginPath(); for (let i = 0; i <= 60; i++){ const u = i / 60, X = u * W * 1.02, Z = H + 14 - (Math.exp(u * (1.1 + k * .115)) - 1) * (34 + k * 1.2); i ? x.lineTo(X, Z) : x.moveTo(X, Z); } x.stroke(); } },
    (x, w) => { x.lineWidth = w * 1.3; for (let k = 0; k < 84; k++){ const a = k / 84 * 6.28318; x.beginPath(); x.moveTo(W * .5 + Math.cos(a) * 60, H * .43 + Math.sin(a) * 60); x.lineTo(W * .5 + Math.cos(a + .32) * 900, H * .43 + Math.sin(a + .32) * 900); x.stroke(); } for (let k = 0; k < 5; k++){ x.beginPath(); x.arc(W * .5, H * .43, 74 + k * 13, 0, 7); x.stroke(); } }];
  const letras = (x, i, rel) => { // rel: en el grabado solo va lo que tiene relieve o brilla
    x.textBaseline = 'alphabetic'; x.font = F(700, 47); x.fillText('La Ronda', 62, 98); if (!rel){ x.globalAlpha = .72; x.font = F(500, 27); x.fillText('Private Banking', 62, 134); x.globalAlpha = 1; } x.textAlign = 'right'; x.font = F(700, 33); x.fillText(BN_K[i].n, W - 62, 94); x.textAlign = 'left';
    x.font = `700 ${50}px "JetBrains Mono",monospace`; x.fillText(num(i), 62, 474); x.font = F(600, 34); x.fillText(i === 4 ? plural(people.length, 'titular', 'titulares') : nom, 62, 574); };
  if (!BN.im){ BN.im = {}; DRINKS.forEach(d => loadSrc(`bebidas/${d.k}.webp`).then(i => { BN.im[d.k] = i; }).catch(() => {})); }
  BN.caras = [];
  for (let i = 0; i < BN_K.length; i++){
    const A = document.createElement('canvas'), Z = document.createElement('canvas'); [A, Z].forEach(c => { c.width = 1024; c.height = 2048; }); const a = A.getContext('2d'), z = Z.getContext('2d'); a.scale(1, 1024 / H); a.fillStyle = fondos[i](a); a.fillRect(0, 0, W, H); z.scale(1, 1024 / H); z.fillStyle = '#000'; z.fillRect(0, 0, W, H * 2);
    a.strokeStyle = a.fillStyle = tin[i]; a.globalAlpha = i === 1 ? .2 : .13; graba[i](a, 2); a.globalAlpha = 1; z.strokeStyle = z.fillStyle = i === 1 ? '#777' : '#999'; graba[i](z, 2.2);
    // el chip
    z.fillStyle = '#000'; a.fillStyle = '#C9A24E'; [a, z].forEach((x, j) => { const r = () => { x.beginPath(); x.roundRect ? x.roundRect(62, 218, 128, 98, 18) : x.rect(62, 218, 128, 98); }; x.fillStyle = j ? '#DDD' : i === 4 ? '#F6E7BE' : '#D8B25A'; r(); x.fill(); x.strokeStyle = j ? '#222' : 'rgba(60,40,0,.75)'; x.lineWidth = 4; x.beginPath(); [[62, 250, 104, 250], [62, 284, 104, 284], [148, 250, 190, 250], [148, 284, 190, 284], [126, 218, 126, 240], [126, 294, 126, 316]].forEach(([p, q, r2, s]) => { x.moveTo(p, q); x.lineTo(r2, s); }); x.moveTo(104, 240); x.rect(104, 240, 44, 54); x.stroke(); });
    a.fillStyle = tin[i]; letras(a, i, false); z.fillStyle = i === 1 || i > 2 ? '#4A4A4A' : '#FFF'; letras(z, i, true);
    const disco = (im, t, X, Zy, R) => { [a, z].forEach((x, j) => { x.save(); x.beginPath(); x.arc(X, Zy, R + 5, 0, 7); x.fillStyle = j ? '#000' : tin[i]; x.fill(); x.beginPath(); x.arc(X, Zy, R, 0, 7); x.clip(); if (!j){ x.fillStyle = '#fff'; x.fillRect(X - R, Zy - R, R * 2, R * 2); if (im){ const k = Math.max(2 * R / im.naturalWidth, 2 * R / im.naturalHeight); x.drawImage(im, X - im.naturalWidth * k / 2, Zy - im.naturalHeight * k / 2, im.naturalWidth * k, im.naturalHeight * k); } else { x.font = `${R * 1.25}px sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#000'; x.fillText(t, X, Zy + R * .06); } } x.restore(); }); }; if (i === 4) D.soc.slice(0, 7).forEach((s, k, l) => disco(soc[k], emoTxt(s.p), W - 104 - (l.length - 1 - k) * 66, 556, 44)); else disco(yo, emoTxt(p), W - 116, 544, 56);
    // reverso: banda, firma y la letra pequeña
    a.setTransform(1, 0, 0, 1024 / H, 0, 1024); a.fillStyle = fondos[i](a); a.fillRect(0, 0, W, H); z.setTransform(1, 0, 0, 1024 / H, 0, 1024); z.fillStyle = fondos[i](z); z.fillRect(0, 0, W, H); z.fillStyle = '#0A0A0C'; z.fillRect(0, 66, W, 124); z.fillStyle = '#F1EEE4'; z.fillRect(62, 258, 640, 92); z.fillStyle = '#1D2A57'; z.font = 'italic 600 48px "Instrument Sans"'; z.fillText(nom.slice(0, 1) + nom.slice(1).toLowerCase(), 84, 322); z.fillStyle = tin[i]; z.font = F(600, 30); z.fillText('No es un banco,', 62, 452); z.fillText('aunque tu hígado lo crea.', 62, 492);
    if (TG.va){ TG.textura('a' + i, A); TG.textura('b' + i, Z); } else BN.caras[i] = A;
  }
}
/* el sombreador lee el grabado (mitad de arriba) y el reverso (mitad de abajo) de la misma imagen */

/* ---- posturas: en el tarjetero y con la tarjeta elegida ---- */
const bnMod = (a, n) => ((a % n) + n) % n, bnSel = () => bnMod(Math.round(BN.pos), BN_K.length);
function bnPose(i){
  const {W, H} = BN, n = BN_K.length, s = Math.min(W * .405, H * .27), h = s * .6305, hb = BN.hb, d = bnMod(i - BN.pos + 1, n) - 1, o = {i, k:BN_K[i], a:1, o:0}, cy = H * .445;
  // en el tarjetero: las de detrás asoman por arriba; la que ya has pasado se vuelca hacia ti, como en un fichero giratorio
  if (d >= 0){ Object.assign(o, {x:W / 2, y:cy - (1 - Math.exp(-d * .62)) * Math.max(24, Math.min(H * .225, cy - h - hb + 4)), z:-d * 78, rx:-7 - d * 2.5, ry:0, rz:0, s, o:Math.min(.62, d * .2)}); if (d > n - 2) o.a = Math.max(0, n - 1 - d); }
  else { const t = -d, a = snS(t) * 118 * Math.PI / 180; Object.assign(o, {x:W / 2, y:cy + h - h * Math.cos(a) + t * t * H * .12, z:h * Math.sin(a), rx:-7 - a * 180 / Math.PI, ry:0, rz:0, s, a:1 - yoO(t, .72, .96)}); }
  if (BN.k > 0){ const e = bnMod(i - BN.pos + n / 2, n) - n / 2, q = Math.abs(e), hu = H * .418 - hb, D = {x:W * .5 + e * W * .98, y:hb + hu * .5 + q * H * .05, z:-q * 60, rx:9, ry:-13 - e * 75, rz:-4 + e * 10, s:Math.min(W * .31, hu / 1.5), a:q > 1.4 ? 0 : 1, o:0}, k = BN.k; for (const w of ['x', 'y', 'z', 'rx', 'ry', 'rz', 's', 'a', 'o']) o[w] += (D[w] - o[w]) * k; if (q < .5){ o.ry += BN.gi; o.z += Math.sin(k * Math.PI) * 60; } }
  return o;
}

/* ---- lo que se enciende en la pared ---- */
function bnLed(t){
  const {g, C, F, D, H} = BN, y = f => Math.round(f * F), i = bnSel(), K = BN_K[i], k = snS(BN.k), G = BN.t; g.globalAlpha = 1; g.fillStyle = '#000'; g.fillRect(0, 0, C, F);
  if (BN.din > 0){ // campana de apertura
    const u = 1 - BN.din; for (let j = 0; j < F; j += 2) for (let m = 0; m < C; m += 2){ const e = Math.abs(Math.hypot(m - C / 2, j - F * .42) - u * F * .8); if (e < 7){ g.fillStyle = m + j & 2 ? BN_A : '#7A4A00'; g.globalAlpha = (1 - e / 7) * (1 - u * .6); g.fillRect(m, j, 2, 2); } } g.globalAlpha = 1; if (u > .1 && u < .62){ const s = '¡DING DING!', w = bnAncho(s, 1); bnTxt(g, s, Math.round(C / 2 - w / 2), y(.42) + (Math.floor(t / 70) % 2), '#FFE2A0'); } if (u < .5) return; }
  // teletipo
  let x = -Math.floor(BN.tk) % BN.tw; for (; x < C; x += BN.tw){ let q = x; for (const e of D.tic){ q = bnTxt(g, e.t, q, 3, '#FFD98A') + 2; q = bnTxt(g, e.p, q, 3, BN_A) + 2; q = bnTxt(g, `${e.v < 0 ? '▼' : '▲'}${Math.abs(e.v)}%`, q, 3, e.v < 0 ? BN_R : BN_V) + 9; } } g.fillStyle = '#5A3C00'; for (let m = 0; m < C; m += 2) g.fillRect(m, 13, 1, 1);
  // la cifra de la tarjeta, que sube cuando la eliges
  const cif = bnCifraDe(i), yy = y(.71 + (.425 - .71) * k); bnCifra(g, cif, C / 2, yy, K.c, G * 1.15);
  if (k < .98){ // con el tarjetero cerrado, tu gráfica respira muy tenue detrás
    g.globalAlpha = .15 * (1 - k); const N = D.N.slice(-Math.floor(C / 4)), m = Math.max(1, ...N.map(q => q.v)); N.forEach((q, j) => { const e = yoO(BN.ab * 1.6 - j * .02, 0, 1), h = Math.round(q.v / m * F * .2 * E_OUT(e)), X = Math.round(C / 2 - N.length * 2 + j * 4); g.fillStyle = q.v >= q.a ? BN_V : BN_R; g.fillRect(X, y(.955) - h, 3, h); }); g.globalAlpha = 1; }
  if (k > .55){ g.globalAlpha = yoO(k, .55, .95); BN_P[K.k](g, y, G, t); g.globalAlpha = 1; }
  // barrido de puntos al cambiar: la pared se vuelve a encender de izquierda a derecha
  if (G < .55){ g.fillStyle = '#000'; const u = G / .55; for (let j = 15; j < F; j++) for (let m = 0; m < C; m += 1) if (rndN(m * 3 + j * 17) * .5 + m / C * .5 > u) g.fillRect(m, j, 1, 1); }
}
const bnAnyo = () => Math.max(1, Math.min(40, Math.round(BN.q.plazo ?? 10))), bnCrece = a => BN.D.total * 1.07 ** a, bnCap = () => Math.max(0, Math.min(BUYS.length - 1, BN.q.capricho ?? Math.max(0, BN.D.ci)));
function bnCifraDe(i){ const D = BN.D, k = BN_K[i].k; return bnEur(k === 'capricho' ? BUYS[bnCap()][0] : k === 'cartera' ? (BN.k > .5 && BN.q.cartera != null && D.val[BN.q.cartera] ? D.val[BN.q.cartera].e : D.total) : k === 'plazo' ? bnCrece(bnAnyo()) : k === 'socios' ? (BN.k > .5 && BN.q.socios != null && D.soc[BN.q.socios] ? D.soc[BN.q.socios].e : D.gt) : BN.k > .5 && BN.q.cuenta != null && D.N[BN.q.cuenta] ? D.N[BN.q.cuenta].v : D.total); }
const BN_P = {
  cuenta(g, y, G){ // velas: el cuerpo va de tu noche anterior a esta; la mecha, del que menos gastó al que más
    const {D, C} = BN, a = y(.665), b = y(.895), w = 6, L = Math.min(D.N.length, Math.floor((C - 6) / w)), o = BN.v0 = Math.max(0, D.N.length - L), N = D.N.slice(o), m = Math.max(1, ...N.map(n => Math.max(n.hi, n.a))), Y = v => b - v / m * (b - a), x0 = BN.x0 = Math.round((C - N.length * w) / 2); g.fillStyle = '#20283A'; for (let j = 0; j <= 3; j++) for (let x = 2; x < C - 2; x += 4) g.fillRect(x, Math.round(a + (b - a) * j / 3), 1, 1);
    N.forEach((n, j) => { const e = yoMuelle(yoO(G, .35 + j * .045, .95 + j * .045)); if (e <= 0) return; const s = o + j === BN.q.cuenta, up = n.v >= n.a, x = x0 + j * w, c = up ? BN_V : BN_R, mid = Y((n.v + n.a) / 2), hi = Math.round(mid + (Y(n.hi) - mid) * e), lo = Math.round(mid + (Y(n.lo) - mid) * e), t = Math.round(mid + (Y(Math.max(n.v, n.a)) - mid) * e), d = Math.round(mid + (Y(Math.min(n.v, n.a)) - mid) * e); if (s){ g.fillStyle = '#2A3550'; g.fillRect(x - 1, a - 3, w + 1, b - a + 7); } g.fillStyle = s ? '#FFFFFF' : up ? '#167A4A' : '#8A2834'; g.fillRect(x + 2, hi, 1, Math.max(1, lo - hi)); g.fillStyle = s ? '#FFFFFF' : c; g.fillRect(x, t, 5, Math.max(1, d - t)); });
  },
  capricho(g, y, G){ // el capricho, hecho de bombillas
    const {C, D, F} = BN, i = bnCap(), z = Math.min(Math.round(F * .2), 38), q = document.createElement('canvas'); let e = BN.em[i]; if (!e){ q.width = q.height = z; const x = q.getContext('2d'); x.font = `${Math.round(z * .84)}px "Apple Color Emoji","Noto Color Emoji",sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(BUYS[i][1], z / 2, z * .55); e = BN.em[i] = q; }
    const u = yoMuelle(yoO(G, .2, .95)), no = i > D.ci, w = Math.round(z * u), cy = y(.735); g.imageSmoothingEnabled = true; if (no) g.filter = 'grayscale(1) brightness(.6)'; if (w > 0) g.drawImage(e, Math.round(C / 2 - z / 2), Math.round(cy - w / 2), z, w); g.filter = 'none'; [[-1, i - 1], [1, i + 1]].forEach(([s, j]) => { if (!BUYS[j]) return; g.fillStyle = j > D.ci ? '#5A4A66' : '#FF9BE8'; const X = Math.round(C / 2 + s * (z / 2 + 13)); for (let m = 0; m < 5; m++) g.fillRect(X + s * m, Math.round(cy) - (4 - m), 1, (4 - m) * 2 + 1); });
    const pr = D.ci < 0 ? D.total / BUYS[0][0] : BUYS[D.ci + 1] ? (D.total - BUYS[D.ci][0]) / (BUYS[D.ci + 1][0] - BUYS[D.ci][0]) : 1, W = C - 16, by = y(.862); for (let m = 0; m < W; m += 2){ g.fillStyle = m / W < pr * E_OUT(yoO(G, .4, 1.4)) ? '#FF9BE8' : '#33273C'; g.fillRect(8 + m, by, 1, 3); }
  },
  cartera(g, y, G){ // mapa de calor: más grande, más dinero; verde si es más tuyo que del grupo
    const {D, C} = BN, X = 3, Z = y(.63), W = C - 6, H = y(.9) - Z, R = [], TT = D.val.reduce((a, q) => a + q.e, 0) || 1, ar = W * H / TT, peor = (l, L) => { const S = l.reduce((a, q) => a + q.e * ar, 0); return Math.max(...l.map(q => { const r = L * L * q.e * ar / (S * S); return Math.max(r, 1 / r); })); }; // los rectángulos, lo más cuadrados posible
    const parte = (l, x, z, w, h) => { while (l.length){ const L = Math.min(w, h); let n = 1; while (n < l.length && peor(l.slice(0, n + 1), L) <= peor(l.slice(0, n), L)) n++; const f = l.slice(0, n), S = f.reduce((a, q) => a + q.e, 0), fin = n === l.length; l = l.slice(n); if (w >= h){ const a = fin ? w : Math.round(S * ar / h); let o = z; f.forEach((q, i) => { const b = i === n - 1 ? z + h - o : Math.round(h * q.e / S); R.push([q, x, o, a, b]); o += b; }); x += a; w -= a; } else { const a = fin ? h : Math.round(S * ar / w); let o = x; f.forEach((q, i) => { const b = i === n - 1 ? x + w - o : Math.round(w * q.e / S); R.push([q, o, z, b, a]); o += b; }); z += a; h -= a; } } }; parte(D.val, X, Z, W, H); BN.mapa = R;
    R.forEach(([v, x, z, w, h], j) => { const e = yoMuelle(yoO(G, .3 + j * .09, .95 + j * .09)); if (e <= 0) return; const up = v.p >= v.g, s = D.val.indexOf(v) === BN.q.cartera, f = Math.min(1, .3 + Math.abs(v.p - v.g) / 22), cw = Math.round((w - 1) * Math.min(1, e)), ch = Math.round((h - 1) * Math.min(1, e)); g.fillStyle = yoMix('#05070B', up ? '#14A05C' : '#C22A3E', s ? .85 : f * .62); g.fillRect(x, z, cw, ch); if (s){ g.fillStyle = '#FFFFFF'; g.fillRect(x, z, cw, 1); g.fillRect(x, z + ch - 1, cw, 1); g.fillRect(x, z, 1, ch); g.fillRect(x + cw - 1, z, 1, ch); } if (e > .7){ const n = BN_T[v.k], im = BN.im && BN.im[v.k]; if (bnAncho(n) + 3 >= w && im && h > 9){ const f = Math.min((w - 3) / im.naturalWidth, (h - 3) / im.naturalHeight, 17 / im.naturalHeight), iw = Math.round(im.naturalWidth * f), ih = Math.round(im.naturalHeight * f); g.imageSmoothingQuality = 'high'; g.drawImage(im, Math.round(x + (w - 1 - iw) / 2), Math.round(z + (h - 1 - ih) / 2), iw, ih); } const pc = `${Math.round(v.p)}%`, a = bnAncho(n), hp = h >= 22; if (w > a + 3 && h > 9){ bnTxt(g, n, Math.round(x + (w - 1 - a) / 2), Math.round(z + h / 2 - (hp ? 9 : 4)), '#FFFFFF'); if (hp && w > bnAncho(pc) + 3) bnTxt(g, pc, Math.round(x + (w - 1 - bnAncho(pc)) / 2), Math.round(z + h / 2 + 1), up ? '#A8FFD2' : '#FFC2CA'); } } });
  },
  plazo(g, y, G){ // la curva del interés compuesto; arrastra para elegir el año
    const {C, D} = BN, a = y(.64), b = y(.885), n = 40, m = bnCrece(n) || 1, X = v => 5 + v / n * (C - 10), Y = v => b - bnCrece(v) / m * (b - a), s = bnAnyo(), e = E_IO(yoO(G, .25, 1.3)) * n; for (let x = 5; x < C - 5; x++){ const v = (x - 5) / (C - 10) * n; if (v > e) break; const z = Math.round(Y(v)); g.fillStyle = v <= s ? '#123A56' : '#0B1520'; for (let q = z + 1; q <= b; q++) if ((q + x) % 2 === 0) g.fillRect(x, q, 1, 1); g.fillStyle = v <= s ? '#7FD4FF' : '#2B5570'; g.fillRect(x, z, 1, 2); }
    if (e >= s){ const x = Math.round(X(s)), z = Math.round(Y(s)); g.fillStyle = '#FFFFFF'; for (let q = z; q <= b; q += 2) g.fillRect(x, q, 1, 1); g.fillRect(x - 1, z - 1, 4, 4); const l = String(new Date().getFullYear() + s), w = bnAncho(l); bnTxt(g, l, Math.max(2, Math.min(C - w - 2, x - Math.round(w / 2))), Math.max(a - 9, z - 12), '#FFFFFF'); }
  },
  socios(g, y, G){ // quién sostiene la barra
    const {D, C} = BN, S = D.soc.slice(0, BN.ns), a = y(.635), h = Math.floor((y(.9) - a) / Math.max(Math.min(4, BN.ns), S.length)), m = S[0]?.e || 1; S.forEach((s, j) => { const e = yoMuelle(yoO(G, .3 + j * .1, 1 + j * .1)), z = a + j * h, q = j === BN.q.socios || BN.q.socios == null && !j, yo = s.p.id === me, w = Math.max(1, Math.round((C - 32) * s.e / m * e)), b = Math.max(9, h - 2); if (e <= 0) return; g.fillStyle = q ? '#FFB92E' : yo ? '#4A3606' : '#2A1F05'; g.fillRect(3, z, w, b); g.fillStyle = q ? '#FFE9AE' : '#FFC83D'; g.fillRect(2 + w, z, 1, b); const T = z + Math.floor((b - 7) / 2), pc = `${Math.round(s.pc)}%`; let nm = bnLimpia(s.p.name).replace(/[^A-Z0-9Ñ ]/g, ''); while (bnAncho(nm) > C - 34) nm = nm.slice(0, -1); bnTxt(g, nm, 6, T, q ? '#000000' : '#FFFFFF'); bnTxt(g, pc, C - 5 - bnAncho(pc), T, q ? '#FFFFFF' : '#FFD98A'); });
  }
};

/* ---- textos ---- */
const bnMay = s => s.charAt(0).toUpperCase() + s.slice(1);
function bnTexto(){ // lo que se lee debajo de la cifra
  const D = BN.D, k = BN_K[bnSel()].k, q = BN.q[k], cero = '<p>Cuenta a cero. Apunta lo que bebes y verás cómo vuela el dinero.</p>'; if (!D.total && k !== 'socios') return [cero, ''];
  if (k === 'cuenta'){ const n = D.N[q]; return [n ? `<h3>${fmtNightLong(n.k)}</h3><p>${n.a ? `${n.v >= n.a ? '▲' : '▼'} ${eur(Math.abs(n.v - n.a), 2)} ${n.v >= n.a ? 'más' : 'menos'} que tu noche anterior.` : 'Tu salida a bolsa.'}</p>` : `<h3>Fundido en la barra</h3><p>${eur(D.med, 2)} por noche, en ${plural(D.N.length, 'noche', 'noches')}.</p>`, `Tu peor sesión: ${eur(D.N[D.best].v, 2)}, ${fmtNight(D.N[D.best].k)}.`]; }
  if (k === 'capricho'){ const i = bnCap(), b = BUYS[i], no = i > D.ci; return [`<h3>${esc(bnMay(b[2]))}</h3><p>${no ? `Te faltan ${eur(b[0] - D.total)}. Ánimo, que tú puedes.` : i === D.ci ? `Te lo has bebido. Y te sobran ${eur(D.total - b[0])}.` : 'Esto también te lo has bebido.'}</p>`, i === D.ci && D.alt.length ? `O ${D.alt.map(([n, t]) => `${n.toLocaleString('es-ES')} ${esc(t)}`).slice(0, 2).join(', o ')}.` : `Capricho ${i + 1} de ${BUYS.length}`]; }
  if (k === 'cartera'){ const v = D.val[q], w = D.val[0], x = v || w, d = Math.round(x.p - x.g); return [v ? `<h3>${plural(v.n, esc(v.d.n.toLowerCase()), esc(v.d.n.toLowerCase()) + 's')} a ${eur(PRICES[v.k], 2)}</h3><p>${d ? `${d > 0 ? '▲' : '▼'} ${plural(Math.abs(d), 'punto', 'puntos')} ${d > 0 ? 'por encima' : 'por debajo'} de lo que pesa en el grupo.` : 'Pesa lo mismo que en el grupo.'}</p>` : `<h3>Tu valor estrella: ${esc(w.d.n.toLowerCase())}</h3><p>Se lleva el ${Math.round(w.p)} % de tu dinero.</p>`, 'Verde: pesa más en ti que en el grupo. Rojo: menos.']; }
  if (k === 'plazo'){ const a = bnAnyo(); return [`<h3>En ${plural(a, 'año', 'años')}, al 7 %</h3><p>${eur(D.total, 2)} que ahora mismo son agua pasada.</p>`, 'Rentabilidades pasadas no garantizan resacas futuras.']; }
  const s = D.soc[q ?? 0]; if (!s) return [cero, '']; const yo = s.p.id === me; return [q == null ? `<h3>${esc(s.p.name)} manda en la junta</h3><p>Ha puesto ${eur(s.e)} de los ${eur(D.gt)} que lleva el grupo.</p>` : `<h3>${esc(s.p.name)}, el ${Math.round(s.pc)} % de la barra</h3><p>${eur(s.no ? s.e / s.no : 0, 2)} por noche, en ${plural(s.no, 'noche', 'noches')}.</p>`, D.soc.findIndex(x => x.p.id === me) >= BN.ns ? `Tú vas en el puesto ${D.soc.findIndex(x => x.p.id === me) + 1}.` : 'Toca a un socio para ver sus cuentas.'];
}
function bnPon(ani){ const [a, b] = bnTexto(), e = BN.el, i = bnSel(), K = BN_K[i], c = e.querySelector('.bn-tx'), d = e.querySelector('.bn-pi'); if (c._t !== a){ c._t = a; c.innerHTML = a; if (ani && !RM) [...c.children].forEach((x, j) => x.animate([{opacity:0, transform:'translateY(10px)', filter:'blur(7px)'}, {opacity:1, transform:'none', filter:'none'}], {duration:300, delay:j * 70, easing:'ease-out', fill:'backwards'})); } d.innerHTML = b; const n = e.querySelector('.bn-no'); if (n._i !== i){ n._i = i; n.innerHTML = `<h2>${snPal(K.n)}</h2><p>${K.s}</p>`; } e.querySelector('.bn-ab').setAttribute('aria-label', `${BN.a ? 'Guardar' : 'Abrir'} ${K.n}`); e.querySelectorAll('.bn-pt i').forEach((x, j) => x.classList.toggle('on', j === i)); e.style.setProperty('--bc', K.c); }
function bnElige(k, v){ if (BN.q[k] === v) return; BN.q[k] = v; vib(4); bnPon(false); const n = BN.t; BN.t = Math.max(n, 1.6); bnToca(); }

/* ---- motor ---- */
const bnYa = () => { if (BN.el && !BN.raf) BN.raf = requestAnimationFrame(bnPaso); }, bnToca = () => { BN.toq = performance.now(); clearTimeout(BN.re); bnYa(); };
function bnPinta(t){
  const I = BN.in, L = []; bnLed(t); for (let i = 0; i < BN_K.length; i++) L.push(bnPose(i)); const sx = Math.sin(t / 1300) * BN.amp, sy = Math.cos(t / 1700) * BN.amp, B = yoRgb(BN_K[bnSel()].c);
  L.forEach(c => { const d = bnMod(c.i - BN.pos + 1, BN_K.length) - 1; if (I != null){ const u = yoO(I, .25 + d * .09, 1.15 + d * .09), e = yoMuelle(u); c.y += (1 - e) * BN.H * .9; c.rz += (1 - yoFin(u)) * (d % 2 ? 50 : -50); c.rx += (1 - yoFin(u)) * -70; c.ry += (1 - yoFin(u)) * 200; if (u <= 0) c.a = 0; } const f = Math.abs(d) < .5 || BN.k > .5 ? 1 : .35; c.ry += sx * 9 * f + BN.tx * f; c.rx += sy * 5 * f; c.g = f === 1 ? BN.gl : -1; c.B = B; });
  if (TG.va){ if (TG.pared(BN.W, BN.H, BN.led, 1)) L.sort((a, b) => a.z - b.z).forEach(TG.carta); } else { const c = L[bnSel()], e = BN.fb; if (BN.caras[c.i]){ if (e._i !== c.i){ e._i = c.i; e.getContext('2d').drawImage(BN.caras[c.i], 0, 0, 1024, 1024, 0, 0, 512, 323); } e.style.width = c.s * 2 + 'px'; e.style.transform = `translate(${c.x}px,${c.y}px) translate(-50%,-50%) perspective(900px) rotateX(${-c.rx}deg) rotateY(${c.ry}deg) rotateZ(${c.rz}deg)`; } }
  const k = snS(BN.k), E = BN.el; E.style.setProperty('--k', k.toFixed(3)); E.style.setProperty('--e', (I != null ? yoO(I, 1, 1.4) : 1).toFixed(2));
}
function bnPaso(t){
  BN.raf = 0; if (!BN.el || !BN.el.isConnected) return; const dt = Math.min(.034, (t - (BN.lt || t)) / 1000 || .016); BN.lt = t; let v = false; const mu = (q, w, to, k, d) => { const x = BN[q] - to; BN[w] = (BN[w] || 0) + (-x * k - (BN[w] || 0) * d) * dt; BN[q] += BN[w] * dt; if (Math.abs(x) < .002 && Math.abs(BN[w]) < .02){ BN[q] = to; BN[w] = 0; return false; } return true; };
  if (BN.din > 0){ BN.din = Math.max(0, BN.din - dt / 1.15); v = true; } if (BN.in != null){ BN.in += dt * (BN.corta ? 3 : 1); if (BN.in > 1.9) BN.in = null; v = true; } if (BN.ab < 1){ BN.ab = Math.min(1, BN.ab + dt / 1.6); v = true; }
  const G = BN.dg, a = Math.round(BN.pos); if (G && G.e === 'p'){ BN.pos += (G.to - BN.pos) * Math.min(1, dt * 28); v = true; } else if (BN.meta != null){ if (mu('pos', 'pv', BN.meta, 110, 17)) v = true; else BN.meta = null; } if (Math.round(BN.pos) !== a){ vib(8); BN.q = {}; BN.t = 0; bnPon(true); }
  if (!(G && G.e === 'k') && BN.k !== BN.a){ if (mu('k', 'kv', BN.a, 95, 17)) v = true; } else if (G && G.e === 'k') v = true; if (BN.gi){ if (mu('gi', 'gv', 0, 34, 8)) v = true; } if (!(G && G.e) && BN.tx) if (mu('tx', 'tv', 0, 60, 9)) v = true;
  if (BN.t < 2.4){ BN.t += dt; v = true; } if (BN.gl > -1){ BN.gl += dt * .85; if (BN.gl > 1.2) BN.gl = -1; v = true; } const vivo = t - BN.toq < 14000; BN.amp += ((vivo && !RM ? 1 : 0) - BN.amp) * Math.min(1, dt * 1.8); if (BN.amp > .01) v = true; else BN.amp = 0; if (BN.amp) BN.tk += dt * 21 * BN.amp;
  bnPinta(t); if (v) bnYa(); else BN.lt = 0;
}
function bnVe(p){ if (RM){ BN.pos = p; BN.q = {}; BN.t = 3; bnPon(false); bnPinta(performance.now()); return; } BN.meta = p; holdAnim(900); bnToca(); }
function bnAbre(si){ // elegir la tarjeta o devolverla al tarjetero
  if (BN.a === (si ? 1 : 0) && BN.k === BN.a) return; BN.a = si ? 1 : 0; BN.el.dataset.a = BN.a; BN.q = {}; vib(si ? [10, 40, 16] : 8); BN.t = si ? 0 : .6; BN.gl = -.99; bnPon(true); if (RM){ BN.k = BN.a; BN.t = 3; bnPinta(performance.now()); return; } if (si) BN.gi = -360; holdAnim(1400); bnToca();
}
function bnMide(){ const S = BN.el, W = BN.W = S.clientWidth, H = BN.H = S.clientHeight, C = BN.C = W > 560 ? 128 : 96; BN.F = Math.max(40, Math.round(H / W * C)); BN.led = BN.led || document.createElement('canvas'); BN.led.width = C; BN.led.height = BN.F; BN.g = BN.led.getContext('2d', {willReadFrequently:false}); BN.em = {}; const u = Math.max(.68, Math.min(1.1, H / 728, W / 370)); BN.hb = 58 * u + 46; S.style.setProperty('--tt', ((.425 + Math.max(1, Math.min(3, Math.floor(BN.F * .122 / 7))) * 7 / BN.F + .022) * 100).toFixed(1) + '%'); BN.ns = Math.max(3, Math.min(5, Math.floor(BN.F * .265 / 9))); S.style.setProperty('--u', u.toFixed(3)); BN.tw = BN.D.tic.reduce((a, e) => a + bnAncho(e.t) + 1 + 2 + bnAncho(e.p) + 1 + 2 + bnAncho(`▲${Math.abs(e.v)}%`) + 1 + 9, 0); }
function bnScrub(e){ // arrastrar o tocar sobre la pared elige el dato
  const r = BN.el.getBoundingClientRect(), x = (e.clientX - r.left) / BN.W * BN.C, y = (e.clientY - r.top) / BN.H * BN.F, D = BN.D, k = BN_K[bnSel()].k; if (k === 'cuenta' && D.N.length) bnElige(k, Math.max(0, Math.min(D.N.length - 1, BN.v0 + Math.floor((x - BN.x0) / 6)))); if (k === 'plazo') bnElige(k, Math.max(1, Math.min(40, Math.round((x - 5) / (BN.C - 10) * 40)))); if (k === 'cartera' && BN.mapa){ const m = BN.mapa.find(([, X, Z, w, h]) => x >= X && x < X + w && y >= Z && y < Z + h); if (m) bnElige(k, D.val.indexOf(m[0])); } if (k === 'socios'){ const S = D.soc.slice(0, BN.ns), a = Math.round(.635 * BN.F), h = Math.floor((Math.round(.9 * BN.F) - a) / Math.max(Math.min(4, BN.ns), S.length)), j = Math.floor((y - a) / h); if (S[j]) bnElige(k, j); }
}
function bnGestos(S){
  S.onpointerdown = e => { if (e.button || BN.dg || e.target.closest('.bn-h')) return; if (BN.in != null){ BN.corta = true; return; } const r = S.getBoundingClientRect(); BN.dg = {id:e.pointerId, x:e.clientX, y:e.clientY, py:(e.clientY - r.top) / BN.H, e:null, v:0, l:e.timeStamp, ux:e.clientX, uy:e.clientY}; bnToca(); };
  S.onpointermove = e => { const g = BN.dg; if (!g || g.id !== e.pointerId) return; const dx = e.clientX - g.x, dy = e.clientY - g.y, k = BN_K[bnSel()].k; if (!g.e){ if (Math.hypot(dx, dy) < 8) return; const hz = Math.abs(dx) > Math.abs(dy); g.e = !BN.a ? 'p' : g.py > .6 && (hz || k === 'socios' || k === 'cartera') ? 's' : hz ? 'p' : 'k'; g.hz = hz; g.p = g.to = BN.pos; g.c0 = bnCap(); if (g.e === 'p'){ BN.meta = null; BN.pv = 0; } S.dataset.mov = 1; try { S.setPointerCapture(e.pointerId); } catch(z){} }
    const m = g.hz ? e.clientX - g.ux : e.clientY - g.uy; g.v = g.v * .6 + m / Math.max(1, e.timeStamp - g.l) * .4; g.l = e.timeStamp; g.ux = e.clientX; g.uy = e.clientY; BN.toq = performance.now(); holdAnim(600);
    if (g.e === 'p'){ const d = g.hz ? -dx / (BN.W * .62) : dy / (BN.H * .27); g.to = g.p + Math.max(-1.2, Math.min(1.2, d)); if (g.hz && !BN.a) BN.tx = Math.max(-26, Math.min(26, dx * .16)); } else if (g.e === 'k') BN.k = Math.max(0, Math.min(1, 1 - Math.abs(dy) / (BN.H * .42))); else if (k === 'capricho') bnElige(k, Math.max(0, Math.min(BUYS.length - 1, g.c0 - Math.round(dx / 26)))); else bnScrub(e); bnYa(); };
  const fin = e => { const g = BN.dg; if (!g || g.id !== e.pointerId) return; BN.dg = null; setTimeout(() => delete S.dataset.mov, 50); bnToca(); if (g.e === 'p'){ const b = Math.round(g.p), d = g.to - b, v = g.hz ? -g.v : g.v; bnVe(b + (e.type === 'pointercancel' ? 0 : Math.abs(d) > .32 || Math.abs(v) > .35 && Math.sign(v) === Math.sign(d) ? Math.sign(d) : 0)); return; } if (g.e === 'k'){ if (BN.k < .72){ bnAbre(false); } return; } if (g.e || e.type === 'pointercancel') return;
    const y = g.py; if (!BN.a){ if (y > .56 && y < .92 || y > .32 && y <= .56) bnAbre(true); else if (y > .13) bnVe(Math.round(BN.pos) + 1); return; } if (y > .13 && y < .41) return bnAbre(false); if (y > .61 && y < .92){ if (BN_K[bnSel()].k === 'capricho'){ const x = e.clientX - S.getBoundingClientRect().left; bnElige('capricho', Math.max(0, Math.min(BUYS.length - 1, bnCap() + (x > BN.W / 2 ? 1 : -1)))); BN.t = .2; } else bnScrub(e); } }; S.onpointerup = S.onpointercancel = fin;
  S.onwheel = e => { e.preventDefault(); if (BN.meta == null && BN.in == null && Math.abs(e.deltaY) > 8) bnVe(Math.round(BN.pos) + Math.sign(e.deltaY)); };
}
document.addEventListener('keydown', e => { if (view !== 'banco' || !BN.el || BN.in != null || document.querySelector('.sheet-w')) return; const d = {ArrowDown:1, ArrowRight:1, ArrowUp:-1, ArrowLeft:-1}[e.key]; if (d){ e.preventDefault(); bnVe(Math.round(BN.pos) + d); } if (e.key === 'Escape' && BN.a) bnAbre(false); });
async function renderBank(){
  const el = $('#view'), D = bnDatos(), fi = JSON.stringify([bankRange, D.total, D.n, D.gt, D.soc.map(s => [s.p.id, s.p.name, s.p.emoji, s.e]), person(me)?.name, person(me)?.emoji]);
  if (BN.el && BN.el.isConnected && el.contains(BN.el)){ if (fi === BN.fi || BN.dg) return; const c = JSON.parse(BN.fi); BN.fi = fi; BN.D = D; if (c[0] !== bankRange || !quietly){ BN.q = {}; BN.t = 0; BN.ab = 0; } bnMide(); bnPon(true); BN.el.querySelectorAll('[data-br]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.br === bankRange))); bnToca(); await bnImprime(); bnYa(); return; }
  cancelAnimationFrame(BN.raf); const lisa = RM || quietly; el.innerHTML = `<div class="bn" id="bn" data-a="0"><header class="bn-h"><div class="bn-ti"><h1>El Banco</h1><button class="bn-vo" aria-label="Volver al tarjetero">${icoV('<path d="M15 5l-7 7 7 7"/>', 2.6)}<span>Tarjetero</span></button></div><div class="bn-ra" role="group" aria-label="Periodo">${[['month', 'Mes'], ['year', 'Año'], ['all', 'Siempre']].map(([k, n]) => `<button data-br="${k}" aria-pressed="${bankRange === k}">${n}</button>`).join('')}</div></header><div class="bn-no" aria-live="polite"></div><div class="bn-tx" aria-live="polite"></div><p class="bn-pi"></p><button class="bn-ab"></button><div class="bn-pt" aria-hidden="true">${BN_K.map(() => '<i></i>').join('')}</div><p class="bn-le">Toca la tarjeta. Precios medios de Madrid.</p></div>`; const S = el.firstElementChild;
  Object.assign(BN, {el:S, D, fi, pos:BN.i, meta:null, pv:0, a:0, k:0, kv:0, q:{}, t:lisa ? 3 : 0, gi:0, tx:0, tk:BN.tk || 0, gl:-1, dg:null, raf:0, lt:0, toq:performance.now(), amp:lisa ? 0 : 1, din:0, in:lisa ? null : 0, ab:lisa ? 1 : 0, corta:false}); if (TG.monta()) S.prepend(TG.cv); else { bnFalta(S); } bnGestos(S);
  S.querySelectorAll('[data-br]').forEach(b => b.onclick = () => { if (bankRange === b.dataset.br) return; bankRange = b.dataset.br; vib(6); render(); }); S.querySelector('.bn-vo').onclick = () => bnAbre(false); S.querySelector('.bn-ab').onclick = e => { if (!e.detail) bnAbre(!BN.a); }; bnMide(); bnPon(false);
  await Promise.race([Promise.all(['700 40px "Instrument Sans"', '500 40px "Instrument Sans"', '700 40px "JetBrains Mono"'].map(f => document.fonts.load(f))), new Promise(r => setTimeout(r, 900))]).catch(() => {}); if (BN.el !== S) return; await bnImprime(); if (BN.el !== S || !S.isConnected) return; BN.toq = performance.now(); if (!lisa){ if (!BN.visto){ BN.din = 1; BN.in = -.55; vib([20, 60, 20]); } else BN.in = .1; BN.visto = true; holdAnim(2600); } bnPinta(performance.now()); if (!RM) bnYa();
  let w = BN.W, h = BN.H; new ResizeObserver(() => { if (BN.el !== S || !S.clientHeight || Math.abs(S.clientHeight - h) < 2 && S.clientWidth === w) return; w = S.clientWidth; h = S.clientHeight; bnMide(); BN.t = Math.max(BN.t, 3); RM ? bnPinta(performance.now()) : bnToca(); }).observe(S);
}
function bnFalta(S){ BN.fb = document.createElement('canvas'); BN.fb.width = 512; BN.fb.height = 323; BN.fb.className = 'bn-fb'; BN.led = BN.led || document.createElement('canvas'); BN.led.className = 'bn-gl bn-px'; S.prepend(BN.led, BN.fb); }
document.addEventListener('visibilitychange', () => { if (!document.hidden && view === 'banco' && BN.el){ if (TG.cv && !TG.va || TG.cv && (TG.cv.getContext('webgl2') || TG.cv.getContext('webgl'))?.isContextLost()){ BN.el = null; render(); } else bnToca(); } });

/* ================= EL BURDEL ================= */
const HEART_PATH = '<path d="M12 20s-7.5-4.6-7.5-10A4 4 0 0 1 12 7.6 4 4 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z"/>';
let assistOpen = false;
async function setStatus(s){
  if (!canWrite()) return;
  const p = person(me); if (!p) return;
  const prev = p.status; p.status = s; render();
  try { await db.collection('people').doc(me).update({status:s}); toast(s === 'pareja' ? 'Modo celestino activado' : 'Modo ligón activado'); }
  catch(err){ p.status = prev; render(); toast(writeErrMsg(err)); }
}
function renderBurdel(){
  const el = $('#view');
  const p = person(me);
  const key = tonightKey();
  const tonight = mineTonight('burdel');
  const cnt = k => tonight.filter(i => i.t === k).length;
  const status = p?.status;
  const singles = people.filter(o => o.id !== me && o.status !== 'pareja').sort((a,b) => a.name.localeCompare(b.name,'es'));
  const koitoLock = cnt('koito') >= cnt('lio') ? (cnt('lio') ? 'Un koito por lío. Para otro, primero otro lío.' : 'Primero tienes que liarte con alguien.') : '';
  const actHtml = (k, lock) => { const b = BURDEL[k]; return `<div class="act" style="--nc:${b.nc}">
      <button class="act-add" data-k="${k}" ${lock ? 'disabled' : ''} aria-label="${esc(b.n)}, más ${b.pts} puntos">
        <span class="ico">${svgI(k)}</span><span style="min-width:0"><span class="an" style="display:block">${esc(b.n)}</span><span class="as">${esc(b.sub)}</span></span><span class="ap">+${b.pts}</span></button>
      ${lock ? `<div class="lock">${esc(lock)}</div>` : ''}
      ${stepperHtml(k, cnt(k), b.one, !!lock)}</div>`; };

  const evs = allBurdel().filter(periodFilter(burdelRange));
  const rows = people.map(o => { const l = evs.filter(d => d.pid === o.id);
      return {o, pts:bptsOf(l), lio:l.filter(d=>d.t==='lio').length, koito:l.filter(d=>d.t==='koito').length, asist:l.filter(d=>d.t==='asist').length}; })
    .filter(r => r.pts > 0).sort((a,b) => b.pts - a.pts);
  const lead = k => { const r = [...rows].sort((a,b) => b[k]-a[k])[0]; return r && r[k] ? r : null; };
  const nawards = [];
  const l1 = lead('lio'); if (l1) nawards.push({t:'Don Juan', w:l1.o, why:plural(l1.lio,'lío','líos') + '. Imparable.', nc:'#FF3CAC'});
  const k1 = lead('koito'); if (k1) nawards.push({t:'Rey del koito', w:k1.o, why:plural(k1.koito,'koito','koitos') + '. Sin comentarios.', nc:'#FFE45E'});
  const a1 = lead('asist'); if (a1) nawards.push({t:'Celestino de oro', w:a1.o, why:plural(a1.asist,'asistencia','asistencias') + '. El mejor amigo posible.', nc:'#2DE2E6'});
  const helped = {}; evs.filter(d => d.t === 'asist' && person(d.for)).forEach(d => helped[d.for] = (helped[d.for]||0) + 1);
  const h1 = Object.entries(helped).sort((a,b) => b[1]-a[1])[0];
  if (h1) nawards.push({t:'El más ayudado', w:person(h1[0]), why:`Le han echado un cable ${plural(h1[1],'vez','veces')}.`, nc:'#C4A8FF'});
  const aim = rows.filter(r => r.lio >= 2).map(r => [r, r.koito / r.lio]).sort((a,b) => b[1]-a[1])[0];
  if (aim && aim[1] > 0) nawards.push({t:'Puntería', w:aim[0].o, why:`Remata el ${Math.round(aim[1]*100)}% de sus líos.`, nc:'#FF8C6E'});
  const rangeLbl = {night:'Esta noche', month:'Este mes', all:'Siempre'};

  el.innerHTML = `
    <div class="sec" style="margin-top:8px">
      <div class="neon-wall">
        <svg class="neon-heart l" viewBox="0 0 24 24" fill="none" stroke="#FF3CAC" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${HEART_PATH}</svg>
        <svg class="neon-heart r" viewBox="0 0 24 24" fill="none" stroke="#2DE2E6" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${HEART_PATH}</svg>
        <h1 class="sign" aria-label="El Burdel"><span class="el">EL</span><span class="bd"><span>BU</span><span class="flick">R</span><span>DEL</span></span></h1>
        <div class="neon-tag">Lo que pasa en el burdel, se queda en el burdel</div>
      </div>
    </div>
    ${!p ? `<div class="sec ncard"><p class="empty">Elige tu posavasos para entrar en El Burdel.</p></div>` : `
    <div class="sec ncard">
      <div class="sec-h"><h3 style="font-size:16px">Tu situación sentimental</h3><span class="eyebrow">Decide cómo puntúas</span></div>
      <div class="status" role="group" aria-label="Situación sentimental">
        <button data-s="soltero" aria-pressed="${status==='soltero'}">Soltero/a<span>Lío +20 · Koito +10</span></button>
        <button data-s="pareja" aria-pressed="${status==='pareja'}">En pareja<span>Asistencia +25</span></button>
      </div>
    </div>
    ${status ? `
    <div class="sec">
      ${nightChip(key)}<div class="sec-h"><h2>Esta noche</h2><span class="eyebrow">+ suma · − resta</span></div>
      <div class="ncard glow"><div class="tally"><b>${bptsOf(tonight)}</b><span>puntos de burdel esta noche</span></div></div>
      <div class="acts">${status === 'soltero' ? actHtml('lio') + actHtml('koito', koitoLock) : actHtml('asist')}</div>
      ${status === 'pareja' && assistOpen ? `<div class="ncard assist-pick">
        <b>¿A quién has ayudado a ligar?</b>
        <div class="opts">${singles.map(o => `<button data-for="${esc(o.id)}">${av(o)} ${esc(o.name)}</button>`).join('')}<button data-for="">Alguien de fuera</button></div>
        <button class="seg" id="assistCancel" style="justify-self:start">Cancelar</button></div>` : ''}
      ${tonight.length ? `<div class="ncard" style="padding:4px 14px"><div class="log">${[...tonight].reverse().map(it => { const b = BURDEL[it.t]; if (!b) return ''; const f = it.for ? person(it.for) : null;
        return `<div class="log-item"><span class="dot" style="background:${b.nc}">${svgI(it.t)}</span><div><div style="font-weight:600">${esc(b.n)}${f ? ' · para ' + esc(f.name) : ''}</div><div class="when">${fmtTime(it.ts)}</div></div><span class="p">+${b.pts}</span><button class="del" data-n="${it.doc}" data-ts="${it.ts}">Quitar</button></div>`; }).join('')}</div></div>` : ''}
    </div>` : `<div class="sec ncard"><p class="empty">Elige arriba si estás soltero/a o en pareja para empezar a puntuar.</p></div>`}`}
    <div class="sec">
      <div class="sec-h"><h2>Top del burdel</h2>
        <div class="filters" role="group" aria-label="Periodo">${Object.entries(rangeLbl).map(([k,v]) => `<button class="seg" data-r="${k}" aria-pressed="${burdelRange===k}">${v}</button>`).join('')}</div></div>
      ${rows.length ? `<div class="nrank">${rows.map((r,i) => `<div class="nrk ${i===0?'n1':''} ${r.o.id===me?'me':''}" style="animation-delay:${i*50}ms">
        <span class="pos">${i+1}</span><span class="e">${av(r.o)}</span>
        <div class="who"><b>${esc(r.o.name)}</b><span>${esc(B_LEVELS[levelFor(r.pts, B_LEVELS)][1])} · ${[r.lio && plural(r.lio,'lío','líos'), r.koito && plural(r.koito,'koito','koitos'), r.asist && plural(r.asist,'asistencia','asistencias')].filter(Boolean).join(' · ')}</span></div>
        <span class="sc">${r.pts}</span></div>`).join('')}</div>`
      : `<div class="ncard"><p class="empty">${burdelRange === 'night' ? 'Noche tranquila en El Burdel. De momento.' : 'Aquí no ha ligado nadie todavía. Sospechoso.'}</p></div>`}
    </div>
    ${nawards.length ? `<div class="sec"><div class="sec-h"><h2>Premios del burdel</h2><span class="eyebrow">${esc(rangeLbl[burdelRange])}</span></div>
      <div class="nawards">${nawards.map(a => `<div class="naward" style="--nc:${a.nc}"><h3>${esc(a.t)}</h3><div class="w">${av(a.w)} ${esc(a.w.name)}</div><div class="why">${esc(a.why)}</div></div>`).join('')}</div></div>` : ''}
    <div class="sec ncard">
      <div class="sec-h"><h3 style="font-size:16px">Normas de la casa</h3></div>
      <div class="rules">
        <div class="rule"><div><b>Lío</b><span>Solo solteros. Liarte con alguien de la fiesta.</span></div><em>+20</em></div>
        <div class="rule"><div><b>Koito</b><span>Extra para quien liga. Un koito por cada lío.</span></div><em>+10</em></div>
        <div class="rule"><div><b>Asistencia</b><span>Solo en pareja. Ayudar a otro a que se líe.</span></div><em>+25</em></div>
        <div class="rule"><div><b>Rangos</b><span>${B_LEVELS.map(l => `${l[0]}+ ${l[1]}`).join(' · ')}</span></div><em></em></div>
      </div>
    </div>`;
  el.querySelectorAll('.status button').forEach(b => b.onclick = () => { if (status !== b.dataset.s){ assistOpen = false; setStatus(b.dataset.s); } });
  el.querySelectorAll('.act-add, .act .plus').forEach(b => b.onclick = () => {
    const k = b.dataset.k;
    if (k === 'asist'){ if (!canWrite()) return; assistOpen = true; render(); document.querySelector('.assist-pick')?.scrollIntoView({behavior:'smooth', block:'center'}); return; }
    addBurdel(k);
  });
  el.querySelectorAll('.act .minus').forEach(b => b.onclick = () => removeLast('burdel', b.dataset.k));
  el.querySelectorAll('.assist-pick .opts button').forEach(b => b.onclick = () => { assistOpen = false; addBurdel('asist', b.dataset.for ? {for:b.dataset.for} : {}); });
  const ac = $('#assistCancel'); if (ac) ac.onclick = () => { assistOpen = false; render(); };
  el.querySelectorAll('.ncard .del').forEach(b => b.onclick = () => removeItem('burdel', b.dataset.n, Number(b.dataset.ts)));
  el.querySelectorAll('.seg[data-r]').forEach(b => b.onclick = () => { burdelRange = b.dataset.r; render(); });
}

/* ================= MI PERFIL ================= */
function openProfile(){
  const p = person(me);
  if (!p){ entra('quien'); return; }
  let pick = p.emoji || '🍺', st = p.status || null;
  const box = $('#avModal'); box.hidden = false;
  box.innerHTML = `<div class="tcard">
    <div class="ttop"><span class="tstep">Mi perfil</span><button class="tskip" id="avClose">Cerrar</button></div>
    <div class="tbody" style="padding-top:10px;gap:16px">
      <div class="prof-head"><span id="avPrev" class="prof-av"></span><div style="min-width:0"><h2 id="pfTitle">${esc(p.name)}</h2><div class="hint">¿Te equivocaste o ha cambiado algo? Arréglalo aquí.</div></div></div>
      <div style="display:grid;gap:6px"><label class="lbl" for="pfName">Nombre (o mote)</label><input class="txt" id="pfName" maxlength="20" value="${esc(p.name)}"></div>
      <div style="display:grid;gap:8px"><span class="lbl" id="pfStLbl">¿Cómo estás de amores?</span>
        <div class="status" id="pfStatus" role="group" aria-labelledby="pfStLbl">
          <button type="button" data-s="soltero" aria-pressed="${st === 'soltero'}">Soltero/a<span>Lío +20 · Koito +10</span></button>
          <button type="button" data-s="pareja" aria-pressed="${st === 'pareja'}">En pareja<span>Asistencia +25</span></button>
        </div></div>
      <div style="display:grid;gap:8px"><span class="lbl">Tu careto · se cambia al momento</span><div class="picker" id="avPicker"></div></div>
      <div class="err" id="pfErr" role="alert"></div>
      <div class="row prof-extra"><button class="seg" id="pfSwitch">No soy yo: cambiar de persona</button><button class="seg" id="pfTuto">Ver las guías otra vez</button></div>
    </div>
    <div class="tfoot"><button class="btn sm ghost" id="pfCancel">Cancelar</button><button class="btn sm" id="avSave">Guardar cambios</button></div></div>`;
  const prev = () => { $('#avPrev').innerHTML = av({emoji:pick}); };
  const saveCareto = async (v, isPhoto) => {
    pick = v; prev();
    if (!canWrite()) return;
    try { await db.collection('people').doc(me).update({emoji:v}); p.emoji = v; render(); toast(isPhoto ? '¡Foto de perfil cambiada!' : 'Careto cambiado.'); }
    catch(e){ $('#pfErr').textContent = writeErrMsg(e); }
  };
  bindPicker($('#avPicker'), pick, saveCareto); prev();
  $('#pfName').oninput = e => { $('#pfTitle').textContent = e.target.value.trim() || '¿?'; };
  $('#pfStatus').querySelectorAll('button').forEach(b => b.onclick = () => { st = b.dataset.s; $('#pfStatus').querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); });
  $('#avClose').onclick = $('#pfCancel').onclick = closeAv;
  box.onclick = e => { if (e.target === box) closeAv(); };
  $('#pfSwitch').onclick = () => { closeAv(); entra('quien'); };
  $('#pfTuto').onclick = () => { closeAv(); guOtra(); };
  $('#avSave').onclick = async () => {
    const name = $('#pfName').value.trim(); const err = $('#pfErr');
    if (!name){ err.textContent = 'Ponte un nombre, aunque sea un mote.'; return; }
    if (people.some(o => o.id !== me && o.name.toLowerCase() === name.toLowerCase())){ err.textContent = 'Ese nombre ya lo tiene otro. Elige otro.'; return; }
    const changes = {};
    if (name !== p.name) changes.name = name;
    if (pick !== p.emoji) changes.emoji = pick;
    if (st && st !== p.status) changes.status = st;
    if (!Object.keys(changes).length){ closeAv(); return; }
    if (!canWrite(true)) return;
    const btn = $('#avSave'); btn.disabled = true;
    try {
      await conPrisa(db.collection('people').doc(me).update(changes)); Object.assign(p, changes); closeAv(); render();
      toast(changes.emoji ? rand(['Perfil actualizado. Estás guapísimo.','Nueva cara, misma resaca.']) : changes.name ? `Ahora eres ${name}. Bonito nombre.` : 'Perfil actualizado.');
    } catch(e){ btn.disabled = false; err.textContent = writeErrMsg(e); }
  };
  setTimeout(() => $('#pfName')?.focus({preventScroll:true}), 50);
}
function closeAv(){ shut($('#avModal')); }
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('#avModal').hidden) closeAv(); });

/* ================= LA NOCHE CONTADA (equipo · ideas) =================
   Ya en casa, frases bajo llave, parte de resaca y La cuenta. Los apuntes sueltos van en «fichajes» con otro tipo:
   voy | casa | frase {txt,de,g} | veto {f,p} | resaca {n:1..5}. allFich() no los ve, así que no tocan bares, horas ni notas. */
const QUOTE_I = '<path d="M9.500 6C6 7.500 4 10 4 13.500V18h6v-6H7c0-1.800 1-3 2.500-3.800zM19.500 6C16 7.500 14 10 14 13.500V18h6v-6h-3c0-1.800 1-3 2.500-3.800z"/>';
const CASA_I = '<path d="M3 11.500L12 4l9 7.500"/><path d="M5.500 10v10h13V10"/><path d="M10 20v-5.500h4V20"/>';
Object.assign(ICONS, {casa:CASA_I, frase:QUOTE_I});
const apuntes = t => flat('fichajes').filter(x => x.t === t);
const enG = x => (x.g || MIB) === (curG || MIB);
const horaDe = (k, h) => { const d = nightBounds(k)[1]; d.setHours(h, 0, 0, 0); return d.getTime(); }; // esa hora de la mañana siguiente
const nocheAntes = k => { const d = keyDate(k); d.setDate(d.getDate() - 1); return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`; };
const yaVisto = (que, k) => { try { return (JSON.parse(store.get('ronda_mom_' + me) || '{}')[que] || '') === k; } catch(e){ return false; } };
const marcaVisto = (que, k) => { let o = {}; try { o = JSON.parse(store.get('ronda_mom_' + me) || '{}'); } catch(e){} o[que] = k; store.set('ronda_mom_' + me, JSON.stringify(o)); };

/* ---- Ya en casa ---- */
const VOY_MAX = 4 * 3600e3, VOY_TARDE = 90 * 60e3;
// dónde está alguien en su vuelta: {t:'voy'|'casa', ts}. Si después ha vuelto a fichar, ya no cuenta.
function vuelta(pid){
  const k = tonightKey(), u = flat('fichajes').filter(x => x.pid === pid && x.night === k && (x.t === 'voy' || x.t === 'casa' || PLACES[x.t])).pop();
  return u && !PLACES[u.t] ? u : null;
}
const saleHoy = pid => { const k = tonightKey(); return allDrinks().some(d => d.pid === pid && d.night === k) || allFich().some(s => s.pid === pid && s.night === k); };
function vueltaBtn(){
  const v = vuelta(me);
  if (v && v.t === 'casa') return `<p class="vc-ok">${svgI('casa')} En casa desde las ${fmtTime(v.ts)}</p>`;
  if (v && Date.now() - v.ts < VOY_MAX) return `<button class="btn sm vc-btn" data-casa="casa">${svgI('casa')} Ya estoy en casa</button>`;
  return openSession(me) || saleHoy(me) ? `<button class="btn sm ghost vc-btn" data-casa="voy">${svgI('casa')} Me voy a casa</button>` : '';
}
function irACasa(){
  if (!canWrite()) return;
  const s = openSession(me); if (s) checkOut(Date.now(), {nota:false, aviso:false});
  const {id, item} = addItem('fichajes', 'voy'); vib([20, 40, 20]); render();
  toast('De camino. Avisa al llegar.', {label:'Deshacer', fn:() => {
    if (vuelta(me)?.ts !== item.ts){ toast('Ya has avisado de que estás en casa.'); return; }
    writeArr('fichajes', id, itemsOf('fichajes', id).filter(x => x.ts !== item.ts));
    const c = s && allFich().find(x => x.pid === me && x.ts === s.ts); if (c && c.out && !c.auto) setOut(c, null);
    render();
  }});
}
function enCasa(){
  if (!canWrite()) return;
  addItem('fichajes', 'casa'); vib([40, 60, 40]); render();
  const s = sheet(`<div class="bar-sh vc-sh"><div class="vc-dib" aria-hidden="true">${icoG('moon')}${icoG('casa')}</div><div class="sello vc-sello"><small>${esc(person(me)?.name || '')} · ${fmtTime(Date.now())}</small>Sano y salvo</div>
    <p>Un vaso de agua y a dormir. Lo decimos en serio.</p>
    <button class="btn" data-agua>${svgI('agua')} Beberme un vaso de agua</button>
    <button class="btn ghost" data-decir>${svgI('share')} Decirlo en el grupo</button></div>`, {label:'Ya en casa'});
  s.el.querySelector('[data-agua]').onclick = () => { s.close(); addDrink('agua'); };
  s.el.querySelector('[data-decir]').onclick = async () => {
    const text = rand(['Ya en casa. Sano y salvo, de momento.', 'En casa. He encontrado las llaves a la tercera.', 'Llegué. No preguntéis cómo.']);
    try { if (navigator.share) await navigator.share({text}); else { await navigator.clipboard.writeText(text); toast('Copiado. Pégalo en el grupo.'); } s.close(); }
    catch(e){ if (!e || e.name !== 'AbortError') toast('No se ha podido compartir. Avisa tú, que cuesta poco.'); }
  };
}
document.addEventListener('click', e => { const b = e.target.closest?.('[data-casa]'); if (!b) return; b.dataset.casa === 'casa' ? enCasa() : irACasa(); });
// para El grupo › Ahora: quién va de camino, quién ha llegado, de quién no se sabe y cómo ha amanecido la peña
function casaLineas(){
  const now = Date.now(), k = tonightKey(), li = people.map(p => [p, vuelta(p.id)]).filter(x => x[1]);
  const vivo = (p, ts) => allDrinks().some(d => d.pid === p.id && d.ts > ts + 60e3) || flat('fichajes').some(x => x.pid === p.id && x.ts > ts);
  const va = li.filter(([, v]) => v.t === 'voy' && now - v.ts < VOY_TARDE), ya = li.filter(([, v]) => v.t === 'casa');
  const no = li.filter(([p, v]) => v.t === 'voy' && now - v.ts >= VOY_TARDE && now - v.ts < 14 * 3600e3 && !vivo(p, v.ts));
  const row = (cls, t, l, f) => l.length ? `<div class="vc-row ${cls}"><b>${t}</b><span>${l.map(f).join('')}</span></div>` : '';
  const chip = (p, x) => `<i>${av(p)} ${esc(p.name)}${x ? ` <em>${x}</em>` : ''}</i>`;
  const pa = partes(k);
  const h = row('va', 'De camino', va, ([p, v]) => chip(p, now - v.ts < 60e3 ? 'ahora' : shortDur(now - v.ts))) + row('ya', 'En casa', ya, ([p, v]) => chip(p, fmtTime(v.ts)))
    + row('no', 'Sin noticias', no, ([p, v]) => chip(p, `salió a las ${fmtTime(v.ts)}`)) + (no.length ? '<p class="hint">Que alguien les escriba.</p>' : '')
    + row('pa', 'Parte de resaca', pa, x => `<i>${caraR(x.n)} ${esc(person(x.pid).name)}: ${RESACA[x.n].toLowerCase()}</i>`);
  return h ? `<div class="vc-casa">${h}</div>` : '';
}

/* ---- Frases bajo llave: se guardan de noche y se abren a las 10:00 ---- */
const FRASE_H = 10;
const abiertas = k => Date.now() >= horaDe(k, FRASE_H);
function frases(k){
  const veto = new Set(apuntes('veto').map(v => `${v.pid}|${v.p}|${v.f}`));
  return apuntes('frase').filter(f => enG(f) && f.txt && (!k || f.night === k) && !(f.de && veto.has(`${f.de}|${f.pid}|${f.ts}`)));
}
const quienDijo = f => f.de && person(f.de) ? person(f.de).name : 'Alguien de fuera';
function openFrase(){
  if (!canWrite()) return;
  const k = tonightKey(), mine = openSession(me), near = p => { const s = mine && openSession(p.id); return s && placeKey(s.place) === placeKey(mine.place) ? 0 : saleHoy(p.id) ? 1 : 2; };
  const list = [...people].sort((a, b) => near(a) - near(b) || a.name.localeCompare(b.name, 'es')), n = frases(k).length, open = abiertas(k); let de = null;
  const s = sheet(`<form class="bar-sh fr-sh" autocomplete="off"><div class="bar-h"><h2>¿Qué ha soltado?</h2></div>
    <textarea class="txt" id="frTxt" maxlength="120" rows="2" placeholder="«Si nos vamos ahora, llegamos a desayunar»" aria-label="La frase, palabra por palabra"></textarea>
    <span class="lbl">¿Quién ha sido?</span>
    <div class="fr-who" role="group" aria-label="Quién lo ha dicho" data-nodrag>${list.map(p => `<button type="button" data-de="${esc(p.id)}" aria-pressed="false">${av(p)} ${p.id === me ? 'Yo' : esc(p.name)}</button>`).join('')}<button type="button" data-de="" aria-pressed="false">Alguien de fuera</button></div>
    <div class="err" id="frErr" role="alert"></div>
    <button class="btn" type="submit">${open ? 'Guardar' : 'Guardar bajo llave'}</button>
    <p class="bar-tip">${open ? 'Sale en Snapmatic, a la vista de todos.' : `Se abre mañana a las ${FRASE_H}:00, cuando ya no pueda defenderse.${n ? ` Ya hay ${plural(n, 'frase', 'frases')} dentro.` : ''}`}</p></form>`, {label:'Guardar una frase'});
  const ta = s.el.querySelector('#frTxt'), er = s.el.querySelector('#frErr'); ta.focus({preventScroll:true});
  s.el.querySelectorAll('[data-de]').forEach(b => b.onclick = () => { de = b.dataset.de; er.textContent = ''; s.el.querySelectorAll('[data-de]').forEach(x => x.setAttribute('aria-pressed', x === b)); });
  s.el.querySelector('form').onsubmit = e => { e.preventDefault();
    const txt = ta.value.trim().replace(/\s+/g, ' ').replace(/^[«"“']+|[»"”']+$/g, '').slice(0, 120);
    if (!txt){ er.textContent = 'Falta la barbaridad.'; ta.focus(); return; }
    if (de == null){ er.textContent = '¿Quién ha sido? No protejas a nadie.'; return; }
    if (!canWrite()) return;
    const {id, item} = addItem('fichajes', 'frase', {txt, de, g:curG || MIB}); vib(20); s.close(); render();
    toast(open ? 'Publicada en Snapmatic.' : `Bajo llave hasta las ${FRASE_H}:00.`, {label:'Deshacer', fn:() => undoAdd('fichajes', id, item.ts)});
  };
}

/* ---- Parte de resaca ---- */
const RESACA = [null, 'Avisad a un cura', 'He visto a mi abuela', 'Hablad bajito', 'Con dignidad', 'Como una rosa'];
const caraR = n => { const c = ['', '#A9C58B', '#B9CF7A', '#E9CF6A', '#FFC94A', '#FF9DB8'][n], S = 'fill="none" stroke="#1B1024" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"';
  const eye = {1:'<path d="M15 19l7 7M22 19l-7 7M42 19l7 7M49 19l-7 7"/>', 2:'<path d="M14 21l9 3M50 21l-9 3"/><path d="M15 29q4 3 8 0M41 29q4 3 8 0" opacity=".5"/>', 3:'<path d="M14 24h9M41 24h9"/>', 4:'<path d="M18.500 21v5M45.500 21v5"/>', 5:'<path d="M14 25q4.500-6 9 0M41 25q4.500-6 9 0"/>'}[n];
  const mouth = {1:'<path d="M20 45q6-7 12 0t12 0"/><path d="M33 45v6q0 4 4 4t4-4v-7" fill="#FF7A8A"/>', 2:'<path d="M20 45q4-5 8 0t8 0 8 0"/>', 3:'<path d="M23 43h18"/>', 4:'<path d="M22 41q10 7 20 0"/>', 5:'<path d="M19 38q13 17 26 0z" fill="#fff"/>'}[n];
  return `<svg class="cara" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="29" fill="${c}" stroke="#1B1024" stroke-width="3"/><g ${S}>${eye}${mouth}</g></svg>`; };
const partes = k => { const m = {}; apuntes('resaca').filter(x => x.night === k && RESACA[x.n] && person(x.pid)).forEach(x => { m[x.pid] = x; }); return Object.values(m).sort((a, b) => b.n - a.n); };
const bebio = (pid, k) => allDrinks().some(d => d.pid === pid && d.night === k && !SIN[d.t]);
const tocaResaca = k => k === tonightKey() && Date.now() >= horaDe(k, 9) && bebio(me, k) && !openSession(me);
function ponResaca(n){
  if (!canWrite()) return false;
  const k = tonightKey(), id = `${me}__${k}`, cur = itemsOf('fichajes', id);
  if (cur.some(x => x.t === 'resaca')) writeArr('fichajes', id, [...cur.filter(x => x.t !== 'resaca'), {t:'resaca', ts:Date.now(), n}]);
  else addItem('fichajes', 'resaca', {n});
  vib(15); return true;
}
// agua frente a resaca, con mis propios partes: se cuenta salga lo que salga (mínimo 8 partes y 3 a cada lado)
function resacaAgua(pid){
  const ps = {}; apuntes('resaca').filter(x => x.pid === pid && RESACA[x.n]).forEach(x => { ps[x.night] = x.n; });
  const ks = Object.keys(ps).filter(k => bebio(pid, k)); if (!ks.length) return null;
  const ag = k => allDrinks().filter(d => d.pid === pid && d.night === k && d.t === 'agua').length, avg = l => l.reduce((a, k) => a + ps[k], 0) / l.length;
  const si = ks.filter(k => ag(k) >= 2), no = ks.filter(k => ag(k) < 2);
  return {n:ks.length, avg:avg(ks), cmp:ks.length >= 8 && si.length >= 3 && no.length >= 3 ? [avg(si), avg(no)] : null};
}

/* ---- El hueco del momento ---- */
const mananaK = () => { // noche que toca contar: la de hoy desde las 6:00, o la de ayer si la nueva aún está vacía
  const t = tonightKey(), hay = k => allDrinks().some(d => d.night === k && d.t !== 'agua') || allFich().some(s => s.night === k);
  if (openSession(me)) return null;
  if (hay(t)) return Date.now() >= horaDe(t, 6) ? t : null;
  const y = nocheAntes(t); return Date.now() < horaDe(t, 6) && hay(y) ? y : null;
};
const mananaFase = k => abiertas(k) && frases(k).length ? k + '+' : k;
function momento(){
  const v = vuelta(me); if (v && v.t === 'voy' && Date.now() - v.ts < VOY_MAX) return {q:'vuelta'};
  const wa = wrapAno(), wq = wa && wrapVale(wa.y) ? {q:'wrap', y:wa.y, k:wa.k, previa:wa.previa} : null; if (wq && !yaVisto('wrap', wa.k)) return wq;
  const st = cartaState(), sobre = st?.todo.length && !yaVisto('sobre', tonightKey()) ? {q:'sobre', st} : null;
  if (sobre && new Date().getDay() === 0) return sobre;
  const k = mananaK(); if (k && !yaVisto('cuenta', mananaFase(k))) return {q:'cuenta', k};
  const y = anoCuenta(); if (y && !yaVisto('ano', String(y))) return {q:'ano', y};
  const f = faltaPuntuar(); if (f) return {q:'nota', s:f};
  return sobre || (wq && !yaVisto('wrapX', wa.k) ? wq : null);
}
function momentoCard(){
  const m = momento(); momentoCard.q = m ? m.q + (m.k || '') : '';
  if (!m) return '';
  const card = (q, ico, b, small, btn, x = true) => `<div class="mom mom-${q}"><span class="mom-i">${ico}</span><span class="mom-t"><b>${b}</b><small>${small}</small></span>${btn}${x ? '<button class="mom-x" data-momx aria-label="Quitar esta tarjeta">×</button>' : ''}</div>`;
  if (m.q === 'vuelta') return card('vuelta', icoG('casa'), 'De camino a casa', 'Avisa al llegar, que luego nos preocupamos.', '<button class="btn" data-casa="casa">Ya estoy en casa</button>', false);
  if (m.q === 'sobre'){ const t = m.st.todo, n = t.reduce((a, p) => a + p.cards.length, 0);
    return `<div class="mom-w"><button class="pack-tease" data-mom="sobre"><span aria-hidden="true">${sbArt(t[0], true)}</span><span><b>${t.length === 1 ? 'Tienes un sobre sin abrir' : `Tienes ${t.length} sobres sin abrir`}</b><small>${plural(n, 'cromo', 'cromos')} esperándote en el Álbum</small></span><em>Abrir</em></button><button class="mom-x" data-momx aria-label="Quitar esta tarjeta">×</button></div>`; }
  if (m.q === 'cuenta'){ const fr = abiertas(m.k) ? frases(m.k).length : 0, r = tocaResaca(m.k) && !partes(m.k).some(x => x.pid === me);
    return card('cuenta', TIQUE_I, r ? 'Buenos días, o lo que sea' : fr ? `Se ${fr === 1 ? 'ha abierto 1 frase' : `han abierto ${fr} frases`} de anoche` : 'La cuenta de anoche está lista', r ? 'Parte de resaca y la cuenta de anoche.' : 'Siéntate antes de mirarla.', '<button class="btn sm" data-mom="cuenta">Ver</button>'); }
  if (m.q === 'wrap') return `<div class="mom-w mom-wrap"><button class="mw" data-mom="wrap"><i class="mw-l" aria-hidden="true"></i><b aria-hidden="true">${m.y}</b><span><strong>Tu Wrap ${m.y}</strong><small>${m.previa ? 'Mañana, para todos' : yaVisto('wrap', m.k) ? 'Otra ronda' : 'Tu año, servido'}</small></span></button>${yaVisto('wrap', m.k) ? '<button class="mom-x" data-momx aria-label="Quitar esta tarjeta">×</button>' : ''}</div>`;
  if (m.q === 'ano') return card('cuenta', TIQUE_I, `La cuenta de ${m.y}`, 'Todo el año en un tique. Respira hondo.', '<button class="btn sm" data-mom="ano">Ver</button>');
  return card('nota', icoG(m.s.t), `Te falta puntuar ${esc(m.s.place)}`, `Estuviste el ${fmtNight(m.s.night)}.`, '<button class="btn sm" data-mom="nota">Nota</button>');
}
function bindMomentoCard(el){
  const m = momento(), on = (q, fn) => { const b = el.querySelector(`[data-mom="${q}"]`); if (b) b.onclick = fn; }; if (!m) return;
  on('sobre', () => abrirSobre(cartaState()?.todo[0])); on('cuenta', () => openManana(m.k)); on('ano', () => openCuenta({y:m.y})); on('wrap', abreWrap); on('nota', () => askRating(m.s));
  const x = el.querySelector('[data-momx]'); if (x) x.onclick = () => {
    if (m.q === 'nota') noPuntuar(m.s); else if (m.q === 'cuenta') marcaVisto('cuenta', mananaFase(m.k)); else if (m.q === 'ano') marcaVisto('ano', String(m.y)); else if (m.q === 'wrap') marcaVisto('wrapX', m.k); else marcaVisto('sobre', tonightKey());
    softRender();
  };
}
// la tarjeta depende de la hora: si cambia mientras miras la portada, se actualiza
setInterval(() => { if (view !== 'mine' || $('#app').hidden || document.hidden || !me) return; const m = momento(); if ((m ? m.q + (m.k || '') : '') !== momentoCard.q) softRender(); }, 60000);

/* ---- La mañana siguiente: resaca → frases → cuenta, en una sola hoja ---- */
function openManana(k){
  const mia = () => partes(k).find(x => x.pid === me), pasos = [];
  if (tocaResaca(k) && !mia()) pasos.push('resaca');
  if (abiertas(k) && frases(k).length && !yaVisto('frases', `${k}|${frases(k).length}`)) pasos.push('frases');
  if (!pasos.length){ openCuenta({k}); return; }
  const s = sheet('<div class="bar-sh mn"></div>', {label:'La mañana siguiente'}), box = s.el.querySelector('.mn'); s.el.firstElementChild.style.touchAction = 'pan-y';
  const pon = html => { box.innerHTML = html; box.classList.remove('entra'); void box.offsetWidth; box.classList.add('entra'); s.el.firstElementChild.scrollTop = 0; };
  const sigue = () => { const p = pasos.shift(); if (p === 'resaca') resaca(); else if (p === 'frases') fr(); else { s.close(); openCuenta({k}); } };
  const pie = t => `<button class="btn" data-sig>${t || (pasos[0] === 'frases' ? 'Abrir las frases' : 'Ver la cuenta')}</button>`;
  const bindPie = () => { box.querySelector('[data-sig]').onclick = sigue; };
  function resaca(){
    pon(`<div class="bar-h"><h2>¿Cómo te has levantado?</h2></div><div class="rs-ops">${[5,4,3,2,1].map(n => `<button data-r="${n}">${caraR(n)}<b>${RESACA[n]}</b></button>`).join('')}</div><button class="rs-no" data-sig>Prefiero no hablar de ello</button>`);
    bindPie(); box.querySelectorAll('[data-r]').forEach(b => b.onclick = () => { if (!ponResaca(Number(b.dataset.r))) return; softRender(); parte(); });
  }
  function parte(){
    const ps = partes(k), mudos = people.filter(p => bebio(p.id, k) && !ps.some(x => x.pid === p.id)), yo = mia(), ra = resacaAgua(me);
    pon(`<div class="bar-h"><h2>Parte de resaca</h2></div><div class="rs-l">${ps.map(x => `<div>${caraR(x.n)}<span><b>${x.pid === me ? 'Tú' : esc(person(x.pid).name)}</b><small>${RESACA[x.n]}</small></span></div>`).join('')}
      ${mudos.slice(0, 4).map(p => `<div class="mudo"><span class="rs-av">${av(p)}</span><span><b>${esc(p.name)}</b><small>No contesta. Mala señal.</small></span></div>`).join('')}</div>
      ${yo && yo.n <= 2 ? '<p class="rs-tip">Agua, algo de comer y persiana abajo. Hoy no se conduce hasta que se te pase del todo.</p>' : ''}
      ${ra?.cmp ? `<p class="rs-tip">Tus mañanas: ${fmtPts(ra.cmp[0])} de 5 con 2 aguas o más, ${fmtPts(ra.cmp[1])} con menos. Casualidad o no, ahí queda.</p>` : ''}${pie()}`); bindPie();
  }
  function fr(){
    const l = frases(k); marcaVisto('frases', `${k}|${l.length}`);
    pon(`<div class="bar-h"><h2>Lo que se dijo anoche</h2><span>${plural(l.length, 'frase', 'frases')}</span></div><div class="fr-list">${l.map((f, i) => `<button class="fr-seal" data-i="${i}">${svgI('frase')}<span>${fmtTime(f.ts)} · toca para romper el sello</span></button>`).join('')}</div>${pie()}`); bindPie();
    box.querySelectorAll('.fr-seal').forEach(b => b.onclick = () => { const f = l[b.dataset.i], q = document.createElement('blockquote'); q.className = 'fr-c abre'; q.tabIndex = -1;
      q.innerHTML = `<p>«${esc(f.txt)}»</p><footer><span class="fr-av">${f.de && person(f.de) ? av(person(f.de)) : svgI('frase')}</span><span><b>${esc(quienDijo(f))}</b><small>a las ${fmtTime(f.ts)}</small></span></footer>`; b.replaceWith(q); q.focus({preventScroll:true}); vib(12); });
  }
  sigue();
}

/* ---- La cuenta: datos ---- */
const TIQUE_I = '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M14 6l5 4 5-4 5 4 5-4 5 4 5-4 6 4v48l-6-4-5 4-5-4-5 4-5-4-5 4-5-4z" fill="#FFF8E7" stroke="#160B26" stroke-width="3" stroke-linejoin="round"/><path d="M22 22h20M22 31h20" stroke="#B79B73" stroke-width="3" stroke-linecap="round"/><path d="M22 42h8" stroke="#160B26" stroke-width="4" stroke-linecap="round"/><path d="M36 42h7" stroke="#E0304F" stroke-width="4" stroke-linecap="round"/></svg>';
const EQUIV = [[6,'kebab de madrugada','kebabs de madrugada'],[2,'café con leche','cafés con leche'],[10,'entrada de cine','entradas de cine'],[2.5,'ración de churros','raciones de churros']];
const PIES = ['No se admiten devoluciones.', 'El hígado se factura aparte.', 'Conserve este tique como prueba.', 'Propina: la dignidad.', 'Vuelvan pronto. O no.', 'Reclamaciones, al espejo del baño.'];
const anoCuenta = () => { const d = new Date(), m = d.getMonth(), x = d.getDate(); return m === 11 && x >= 26 ? d.getFullYear() : m === 0 && x <= 7 ? d.getFullYear() - 1 : null; };
const nochesG = () => [...new Set([...allDrinks().filter(d => d.t !== 'agua'), ...allFich()].map(x => x.night))].sort();
const lineasDe = D => DRINKS.map(d => ({k:d.k, n:D.filter(x => x.t === d.k).length, t:d.n})).filter(x => x.n).map(x => ({...x, eur:x.n * PRICES[x.k]}));
const maxPor = (l, f) => { const m = {}; l.forEach(x => { m[x.pid] = (m[x.pid] || 0) + f(x); }); return Object.entries(m).sort((a, b) => b[1] - a[1])[0]; };
const nom = pid => person(pid)?.name || '';
function sitiosDe(F){
  const m = {}; F.forEach(s => { const k = s.t + '|' + (placeKey(s.place) || '?'), e = m[k] = m[k] || {t:s.t, key:placeKey(s.place), name:s.place || `${PLACES[s.t].n} sin nombre`, ts:s.ts, dur:0, ns:new Set(), tot:0}; e.ts = Math.min(e.ts, s.ts); e.dur = Math.max(e.dur, sessDur(s)); e.tot += sessDur(s); e.ns.add(s.night); });
  return Object.values(m).map(e => ({...e, n:e.ns.size, nota:e.key ? realm(e.t).find(p => placeKey(p.name) === e.key)?.avg ?? null : null}));
}
function cuentaData(q){
  const all = allDrinks(), fa = allFich(), k = q.k, dentro = x => q.y ? x.night.startsWith(q.y + '-') : x.night === k;
  const D = all.filter(dentro), F = fa.filter(dentro), alc = D.filter(d => d.t !== 'agua'), agua = D.length - alc.length;
  const ev = [...D, ...F].sort((a, b) => a.ts - b.ts), pids = [...new Set(ev.map(x => x.pid))], lineas = lineasDe(alc), total = spend(alc);
  const h = hashStr(q.y ? 'a' + q.y : k), eq = EQUIV[h % EQUIV.length], nEq = Math.floor(total / eq[0]);
  const fr = q.y ? frases().filter(f => dentro(f) && abiertas(f.night)) : abiertas(k) ? frases(k) : [], f = fr.length ? fr[h % fr.length] : null;
  const o = {q, pids, eur:v => q.y ? String(Math.round(v)).replace(/\B(?=(\d{3})+$)/g, '.') + ' €' : eur(v, 2), lineas, agua, total, vacio:!ev.length, equiv:nEq >= 1 ? `${nEq.toLocaleString('es-ES')} ${nEq === 1 ? eq[1] : eq[2]}` : '', frase:f && {txt:f.txt, de:quienDijo(f), ts:fmtTime(f.ts)}, pie:PIES[h % PIES.length], inc:[], ruta:[]};
  const aguas = maxPor(D.filter(d => d.t === 'agua'), () => 1), S = sitiosDe(F);
  if (q.y){
    const ns = [...new Set([...alc, ...F].map(x => x.night))], hb = F.filter(s => s.t !== 'resto').reduce((a, s) => a + sessDur(s), 0) / 3600e3;
    o.titulo = `Año ${q.y}`; o.sub = `Mesa de ${grpName(curG)} · ${plural(ns.length, 'noche', 'noches')}`; o.num = String(q.y);
    o.rutaT = 'LOS DE SIEMPRE'; o.ruta = S.filter(s => s.key).sort((a, b) => b.n - a.n || b.tot - a.tot).slice(0, 5).map(s => ({izq:`${s.n}×`, name:s.name, der:shortH(s.tot), nota:s.nota}));
    if (hb >= 1) o.inc.push(['Horas entre todos', `${Math.round(hb).toLocaleString('es-ES')} h`]);
    const mes = {}; ns.forEach(n => { const m = Number(n.slice(5, 7)) - 1; mes[m] = (mes[m] || 0) + 1; }); const mm = Object.entries(mes).sort((a, b) => b[1] - a[1])[0];
    if (mm) o.inc.push(['El mes más tonto', `${MESES[mm[0]]}, ${plural(mm[1], 'noche', 'noches')}`]);
    const okN = maxPor(F.filter(s => s.t !== 'resto'), s => sessDur(s)); if (okN && pids.length > 1) o.inc.push(['Okupa del año', `${nom(okN[0])}, ${Math.round(okN[1] / 3600e3)} h`]);
    if (aguas && pids.length > 1) o.inc.push(['Más cabeza', `${nom(aguas[0])}, ${plural(aguas[1], 'agua', 'aguas')}`]);
  } else {
    o.prov = k === tonightKey() && Date.now() < horaDe(k, 6); o.titulo = `Noche del ${fmtNight(k)}`; o.sub = o.prov ? `Cuenta provisional, ${fmtTime(Date.now())}` : `Mesa de ${grpName(curG)} · ${plural(pids.length, 'cliente', 'clientes')}`; o.num = pad(nochesG().filter(n => n <= k).length).padStart(4, '0');
    o.rutaT = 'LA RUTA'; o.ruta = S.sort((a, b) => a.ts - b.ts).map(s => ({izq:fmtTime(s.ts), name:s.name, der:shortDur(s.dur), nota:s.nota}));
    const fin = [...alc.map(d => ({pid:d.pid, ts:d.ts})), ...F.filter(s => s.out && !s.auto).map(s => ({pid:s.pid, ts:s.out}))].sort((a, b) => b.ts - a.ts)[0];
    if (pids.length > 1){
      o.inc.push(['Abrió la noche', `${nom(ev[0].pid)}, ${fmtTime(ev[0].ts)}`]);
      if (fin && !o.prov) o.inc.push(['Cerró el bar', `${nom(fin.pid)}, ${fmtTime(fin.ts)}`]);
      if (aguas && aguas[1] > 1) o.inc.push(['Más cabeza', `${nom(aguas[0])}, ${plural(aguas[1], 'agua', 'aguas')}`]);
      const tur = pids.map(p => [p, new Set(F.filter(s => s.pid === p && s.place).map(s => placeKey(s.place))).size]).sort((a, b) => b[1] - a[1])[0]; if (tur && tur[1] > 2) o.inc.push(['Más turista', `${nom(tur[0])}, ${tur[1]} sitios`]);
      const casa = apuntes('casa').filter(x => x.night === k)[0]; if (casa) o.inc.push(['Antes en casa', `${nom(casa.pid)}, ${fmtTime(casa.ts)}`]);
    } else if (pids.length){ o.inc.push(['Compañía', 'la mejor, ninguna']); if (fin && !o.prov) o.inc.push(['Se retiró', `a las ${fmtTime(fin.ts)}`]); if (agua) o.inc.push(['Sensatez', plural(agua, 'agua', 'aguas')]); }
    const ps = partes(k); if (ps.length > 1){ const b = ps.filter(x => x.n >= 4).length, m = ps.filter(x => x.n <= 2).length; o.inc.push(['Esta mañana', [b && `${b} en pie`, ps.length - b - m && `${ps.length - b - m} a medias`, m && `${m} por los suelos`].filter(Boolean).join(', ')]); }
  }
  return o;
}
const MESES = ['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
const shortH = ms => ms >= 3600e3 ? `${Math.round(ms / 3600e3)} h` : `${Math.max(1, Math.round(ms / 60e3))} min`;

/* ---- La cuenta: el tique, pintado a mano en un lienzo (es la misma imagen que se ve y que se comparte) ---- */
const svgImg = (svg, w, h = w) => new Promise(ok => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ok(null); i.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg.replace('<svg', `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"`)); });
const fotoImg = src => new Promise(ok => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ok(null); i.src = src; });
const caretoImg = p => { const e = (p && p.emoji) || '🍺'; if (e.startsWith('art:')) return ART[e.slice(4)] ? fotoImg(ART[e.slice(4)].src).then(i => i || '🍺') : Promise.resolve('🍺');
  if (e.startsWith('img:')) return isImg(e.slice(4)) ? new Promise(ok => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ok('🍺'); i.src = e.slice(4); }) : Promise.resolve('🍺'); return Promise.resolve(e); };
async function cuentaCanvas(d){
  const FM = '"JetBrains Mono","Courier New",monospace', FR = 'Rye,"Courier New",serif', FC = '"Caveat Brush","Comic Sans MS",cursive';
  await Promise.race([Promise.all([`500 36px ${FM}`, `700 36px ${FM}`, `80px ${FR}`, `60px ${FC}`].map(f => document.fonts.load(f, 'Añ€1').catch(() => {}))), new Promise(r => setTimeout(r, 2500))]);
  const verP = d.pids.slice(0, 8), [mug, ...rest] = await Promise.all([svgImg(SB_MUG, 300, 312), ...verP.map(p => caretoImg(person(p))), ...[...d.lineas.map(l => l.k), 'agua'].map(k => RW_IMG[k] ? fotoImg(RW_IMG[k]) : svgImg(DART[k], 128))]);
  const caras = rest.slice(0, verP.length), dib = {}; [...d.lineas.map(l => l.k), 'agua'].forEach((k, i) => { dib[k] = rest[verP.length + i]; });
  const W = 1080, PX = 64, PW = W - PX * 2, IN = 60, L = PX + IN, R = W - PX - IN, IW = R - L, INK = '#2B1B10', MUT = '#7D6750', RED = '#C2203A', HMAX = 2600;
  const cv = document.createElement('canvas'); cv.width = W; let x = cv.getContext('2d');
  const wid = (t, f) => { x.font = f; return x.measureText(t).width; };
  const corta = (t, f, w) => { if (wid(t, f) <= w) return t; while (t.length > 1 && wid(t + '…', f) > w) t = t.slice(0, -1).trimEnd(); return t + '…'; };
  const parte = (t, f, w, max = 9) => { const out = []; let l = ''; t.split(' ').forEach(p => { p = corta(p, f, w); const n = l ? l + ' ' + p : p; if (wid(n, f) > w && l){ out.push(l); l = p; } else l = n; }); if (l) out.push(l); if (out.length > max){ out.length = max; out[max - 1] = corta(out[max - 1] + ' …', f, w); } return out; };
  const T = (t, px, y, f, c, al = 'left') => { x.font = f; x.fillStyle = c; x.textAlign = al; x.textBaseline = 'alphabetic'; x.fillText(t, px, y); };
  const M = `500 34px ${FM}`, B = `700 34px ${FM}`, H = `700 30px ${FM}`;
  const monta = lim => { const r = [], fila = (h, dr) => r.push([h, dr]);
    const raya = () => { fila(38, y => { x.strokeStyle = '#B9A284'; x.lineWidth = 3; x.setLineDash([12, 10]); x.beginPath(); x.moveTo(L, y + 19); x.lineTo(R, y + 19); x.stroke(); x.setLineDash([]); }); r[r.length - 1].raya = 1; }, dh = d.lineas.length > 4 ? 59 : 66;
    const cab = t => fila(56, y => { T(t, L, y + 34, H, RED); });
    fila(276, y => { if (mug) x.drawImage(mug, W / 2 - 72, y, 144, 150); T('La Ronda', W / 2, y + 242, `96px ${FR}`, INK, 'center'); });
    raya();
    fila(112, y => { T(d.titulo, W / 2, y + 40, `700 44px ${FM}`, INK, 'center'); T(corta(d.sub, M, IW), W / 2, y + 92, M, MUT, 'center'); });
    raya();
    if (!d.lineas.length) fila(66, y => T('Nadie apuntó nada. Ya, ya.', L, y + 42, M, INK));
    d.lineas.forEach(l => fila(dh, y => { if (dib[l.k]) x.drawImage(dib[l.k], L - 4, y + 4, 56, 56); T(`${l.n} × ${l.t}`, L + 72, y + 45, B, INK); T(d.eur(l.eur), R, y + 45, M, INK, 'right'); }));
    if (d.agua) fila(dh, y => { if (dib.agua) x.drawImage(dib.agua, L - 4, y + 4, 56, 56); T(`${d.agua} × Agua`, L + 72, y + 45, B, INK); T('Invita la casa', R, y + 45, M, MUT, 'right'); });
    raya();
    fila(d.equiv ? 138 : 88, y => { T('TOTAL A OJO', L, y + 60, `700 44px ${FM}`, INK); T(d.eur(d.total), R, y + 64, `700 60px ${FM}`, INK, 'right'); if (d.equiv) T(corta(`O sea, ${d.equiv}`, M, IW), L, y + 122, M, MUT); });
    const ru = d.ruta.slice(0, d.ruta.length === lim.r + 1 ? lim.r + 1 : lim.r);
    if (ru.length){ raya(); cab(d.rutaT); ru.forEach(s => { const li = d.ruta.length > 4 ? [corta(s.name, B, IW - 128 - 230)] : parte(s.name, B, IW - 128 - 230, 2); fila(li.length * 42 + 18, y => { T(s.izq, L, y + 38, M, MUT); li.forEach((t, i) => T(t, L + 128, y + 38 + i * 42, B, INK)); T(s.der, R - 84, y + 38, M, INK, 'right');
        if (s.nota != null){ x.fillStyle = notaColor(s.nota); x.beginPath(); x.roundRect(R - 68, y + 4, 68, 46, 12); x.fill(); T(fmtPts(s.nota), R - 34, y + 37, `700 29px ${FM}`, '#1B120A', 'center'); } }); });
      if (d.ruta.length > ru.length) fila(46, y => T(`y ${plural(d.ruta.length - ru.length, 'sitio más', 'sitios más')}`, L + 128, y + 32, M, MUT)); }
    raya(); cab('INCIDENCIAS');
    d.inc.slice(0, lim.i).forEach(([a, b]) => { const two = wid(a, M) + wid(b, B) + 30 > IW; fila(two ? 98 : 54, y => { T(a, L, y + 36, M, MUT); T(corta(b, B, IW), R, y + (two ? 78 : 36), B, INK, 'right'); }); });
    fila(60, y => { T('Asuntos del Burdel', L, y + 38, M, MUT); const ax = L + wid('Asuntos del Burdel', M) + 26; x.fillStyle = '#17100B'; x.save(); x.translate(ax, y + 26); x.rotate(-.006); x.beginPath(); x.roundRect(0, -19, R - ax, 40, 5); x.fill(); x.restore(); });
    if (d.frase){ const f = `62px ${FC}`, li = parte(`«${d.frase.txt}»`, f, IW - 40, 4); fila(li.length * 62 + 104, y => { x.save(); x.translate(W / 2, y + 26); x.rotate(-.022); li.forEach((t, i) => T(t, 0, 52 + i * 62, f, '#24479B', 'center')); T(corta(`${d.frase.de}, ${d.frase.ts}`, `46px ${FC}`, IW - 40), 0, 52 + li.length * 62, `46px ${FC}`, '#5470B4', 'center'); x.restore(); }); }
    if (d.pids.length){ raya(); const s = 92, g = Math.min(104, (IW - s) / Math.max(1, verP.length - 1)), nm = d.pids.slice(0, 8).map(nom), mas = d.pids.length - nm.length;
      const li = parte(nm.length > 1 || mas ? nm.slice(0, mas ? undefined : -1).join(', ') + (mas ? ` y ${mas} más` : ` y ${nm[nm.length - 1]}`) : nm[0], M, IW, 3);
      fila(s + 22 + li.length * 44, y => { const x0 = W / 2 - (g * (verP.length - 1) + s) / 2; caras.forEach((c, i) => { const cx = x0 + i * g + s / 2, cy = y + s / 2 + 4; x.save(); x.beginPath(); x.arc(cx, cy, s / 2, 0, 7); x.fillStyle = '#23303A'; x.fill(); x.clip(); if (typeof c === 'string'){ x.font = '58px "Apple Color Emoji","Noto Color Emoji",sans-serif'; x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(c, cx, cy + 4); } else if (c) x.drawImage(c, cx - s / 2, cy - s / 2, s, s); x.restore(); x.strokeStyle = '#FBF5E6'; x.lineWidth = 6; x.beginPath(); x.arc(cx, cy, s / 2, 0, 7); x.stroke(); });
        li.forEach((t, i) => T(t, W / 2, y + s + 52 + i * 44, M, INK, 'center')); }); }
    fila(232, y => { let bx = L, h = hashStr(d.num + d.titulo); x.fillStyle = INK; while (bx < L + 380){ const w = 3 + (h & 3) * 3; x.fillRect(bx, y + 34, w, 92); bx += w + 4 + ((h >> 2) & 3) * 3; h = Math.imul(h ^ (h >>> 13), 16777619) >>> 0; }
      T(`Tique n.º ${d.num}`, L, y + 168, H, MUT); T(d.pie, L, y + 222, `500 32px ${FM}`, INK);
      x.save(); x.translate(R - 158, y + 84); x.rotate(-.16); x.globalAlpha = .82; x.strokeStyle = RED; x.lineWidth = 7; x.beginPath(); x.roundRect(-158, -58, 316, 116, 14); x.stroke(); x.lineWidth = 2.5; x.beginPath(); x.roundRect(-147, -47, 294, 94, 8); x.stroke(); T(d.prov ? 'SIN PAGAR' : 'PAGADO', 0, 2, `46px ${FR}`, RED, 'center'); T(d.prov ? 'la noche sigue' : 'con el hígado', 0, 34, `700 25px ${FM}`, RED, 'center'); x.restore(); });
    return r; };
  // si no cabe en la proporción de una pantalla de móvil, se quitan sitios e incidencias
  const alto = r => r.reduce((a, f) => a + f[0], 0) + 236; let lim = {r:6, i:5}, filas = monta(lim);
  while (alto(filas) > HMAX && (lim.r > 4 || lim.i > 3)){ if (lim.i > 3) lim.i--; else lim.r--; filas = monta(lim); }
  const Ht = Math.round(alto(filas)); cv.height = Ht; x = cv.getContext('2d');
  // la barra del bar, con las luces de La Ronda
  let g = x.createLinearGradient(0, 0, 0, Ht); g.addColorStop(0, '#3A1650'); g.addColorStop(.5, '#1C0D33'); g.addColorStop(1, '#0D0824'); x.fillStyle = g; x.fillRect(0, 0, W, Ht);
  [[0, 0, 900, 'rgba(255,79,163,.55)'], [W, Ht * .42, 760, 'rgba(255,138,61,.36)'], [0, Ht, 900, 'rgba(61,242,245,.22)']].forEach(([a, b, r, c]) => { g = x.createRadialGradient(a, b, 0, a, b, r); g.addColorStop(0, c); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, 0, W, Ht); });
  // el papel
  const y0 = 62, y1 = Ht - 66, z = 17, papel = () => { x.beginPath(); const n = 28, s = PW / n; x.moveTo(PX, y0 + z); for (let i = 0; i < n; i++){ x.lineTo(PX + s * (i + .5), y0); x.lineTo(PX + s * (i + 1), y0 + z); } x.lineTo(PX + PW, y1 - z); for (let i = n; i > 0; i--){ x.lineTo(PX + s * (i - .5), y1); x.lineTo(PX + s * (i - 1), y1 - z); } x.closePath(); };
  x.save(); x.shadowColor = 'rgba(0,0,0,.55)'; x.shadowBlur = 46; x.shadowOffsetY = 20; papel(); x.fillStyle = '#FBF5E6'; x.fill(); x.restore();
  x.save(); papel(); x.clip();
  g = x.createLinearGradient(PX, 0, PX + PW, 0); g.addColorStop(0, 'rgba(120,80,30,.16)'); g.addColorStop(.07, 'rgba(120,80,30,0)'); g.addColorStop(.93, 'rgba(120,80,30,0)'); g.addColorStop(1, 'rgba(120,80,30,.16)'); x.fillStyle = g; x.fillRect(PX, y0, PW, y1 - y0);
  const rys = []; filas.reduce((a, f) => { if (f.raya) rys.push(a + 19); return a + f[0]; }, 122);
  [.36, .7].forEach(p => { const m = y0 + (y1 - y0) * p, y = rys.reduce((a, b) => Math.abs(b - m) < Math.abs(a - m) ? b : a, 1e6); g = x.createLinearGradient(0, y - 34, 0, y + 34); g.addColorStop(0, 'rgba(110,80,40,0)'); g.addColorStop(.48, 'rgba(110,80,40,.1)'); g.addColorStop(.52, 'rgba(255,255,255,.55)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(PX, y - 34, PW, 68); });
  // el cerco del vaso: alguien ha dejado la caña encima
  x.globalCompositeOperation = 'multiply'; [[R - 34, 218, 118, 11, .26, 0, 6.3], [R - 34, 218, 121, 6, .2, 2.2, 4.6], [R - 30, 221, 103, 3, .2, 1, 5]].forEach(([a, b, r, w, o, s, e]) => { x.strokeStyle = `rgba(214,150,52,${o})`; x.lineWidth = w; x.lineCap = 'round'; x.beginPath(); x.arc(a, b, r, s, e); x.stroke(); }); x.lineCap = 'butt'; x.globalCompositeOperation = 'source-over';
  let y = 122; filas.forEach(([h, dr]) => { dr(y); y += h; }); x.restore();
  return cv;
}
const cuentaTxt = d => `${d.titulo}. ${d.lineas.map(l => `${l.n} × ${l.t.toLowerCase()}`).join(', ') || 'Sin bebidas'}. ${d.agua} × agua. Total a ojo: ${d.eur(d.total)}. ${d.ruta.length ? `${d.rutaT.toLowerCase()}: ${d.ruta.map(r => r.name).join(', ')}.` : ''}`;
const puedeEnviar = f => { try { return !!(navigator.canShare && navigator.canShare({files:[f]})); } catch(e){ return false; } };
function openCuenta(q){
  const ks = nochesG(); let cur = q.y ? {y:q.y} : {k:q.k || ks[ks.length - 1]}, url = null, file = null, turno = 0; if (!q.y && !cur.k) return;
  const s = sheet(`<div class="bar-sh ct"><div class="ct-nav"><button data-d="-1" aria-label="Noche anterior">${icoV('<path d="M15 5l-7 7 7 7"/>')}</button><h2 aria-live="polite"></h2><button data-d="1" aria-label="Noche siguiente">${icoV('<path d="M9 5l7 7-7 7"/>')}</button></div>
    <div class="ct-imp"><i class="ct-slot" aria-hidden="true"></i><div class="ct-win"><p class="ct-wait">Imprimiendo…</p></div></div>
    <p class="ct-hint" hidden></p>
    <div class="ct-pie"><button class="btn" data-env disabled>${svgI('share')} Mandar al grupo</button></div></div>`, {label:'La cuenta'});
  const card = s.el.firstElementChild, win = s.el.querySelector('.ct-win'), env = s.el.querySelector('[data-env]'), hint = s.el.querySelector('.ct-hint'); card.style.touchAction = 'pan-y'; card.classList.add('ct-card');
  async function imprime(espera){
    const t = ++turno, i = ks.indexOf(cur.k); env.disabled = true; hint.hidden = true; file = null;
    s.el.querySelector('h2').textContent = cur.y ? `La cuenta de ${cur.y}` : cur.k === tonightKey() ? (Date.now() < horaDe(cur.k, 6) ? 'Esta noche' : 'Anoche') : fmtNight(cur.k);
    s.el.querySelector('[data-d="-1"]').disabled = !!cur.y || i <= 0; s.el.querySelector('[data-d="1"]').disabled = !!cur.y || i >= ks.length - 1; s.el.querySelector('.ct-nav').classList.toggle('solo', !!cur.y || ks.length < 2);
    if (espera) await new Promise(r => setTimeout(r, RM ? 0 : 420)); // el lienzo, cuando la hoja ya ha subido
    try {
      const d = cuentaData(cur), cv = await cuentaCanvas(d), blob = await new Promise(r => cv.toBlob(r, 'image/jpeg', .93)); if (t !== turno || !s.el.isConnected) return; if (!blob) throw 0;
      if (url) URL.revokeObjectURL(url); url = URL.createObjectURL(blob); file = new File([blob], cur.y ? `la-cuenta-${cur.y}.jpg` : `la-cuenta-${cur.k}.jpg`, {type:'image/jpeg'});
      const im = new Image(); im.className = 'ct-img'; im.alt = cuentaTxt(d); im.width = cv.width; im.height = cv.height; im.src = url; await im.decode().catch(() => {}); if (t !== turno) return;
      win.replaceChildren(im); env.disabled = false; env.lastChild.textContent = puedeEnviar(file) ? ' Mandar al grupo' : ' Guardar la imagen';
      if (!cur.y && !abiertas(cur.k) && frases(cur.k).length){ hint.hidden = false; hint.textContent = `Hay ${plural(frases(cur.k).length, 'frase', 'frases')} bajo llave hasta las ${FRASE_H}:00.`; }
      if (cur.y) marcaVisto('ano', String(cur.y)); else if (cur.k === mananaK()) marcaVisto('cuenta', mananaFase(cur.k));
      if (!RM && im.animate) im.animate([0, 14, 17, 36, 39, 61, 64, 86, 100].map((p, j) => ({transform:`translateY(${p - 100}%)`, offset:[0, .14, .2, .36, .42, .6, .66, .86, 1][j]})), {duration:1500, easing:'linear'});
    } catch(e){ if (t !== turno) return; win.innerHTML = '<p class="ct-wait">Se ha atascado la impresora. Cierra y vuelve a probar.</p>'; }
  }
  s.el.querySelectorAll('[data-d]').forEach(b => b.onclick = () => { const k = ks[ks.indexOf(cur.k) + Number(b.dataset.d)]; if (!k) return; vib(6); cur = {k}; card.scrollTop = 0; imprime(); });
  env.onclick = async () => {
    if (!file) return;
    if (puedeEnviar(file)){ try { await navigator.share({files:[file]}); return; } catch(e){ if (e && e.name === 'AbortError') return; } }
    const a = document.createElement('a'); a.href = url; a.download = file.name; document.body.appendChild(a); a.click(); a.remove();
    hint.hidden = false; hint.textContent = 'Si no se ha descargado, mantén pulsado el tique para guardarlo.';
  };
  const obs = new MutationObserver(() => { if (s.el.isConnected) return; obs.disconnect(); if (url) URL.revokeObjectURL(url); if (view === 'mine') softRender(); }); obs.observe(document.body, {childList:true});
  imprime(true);
}

/* ================= EL WRAP =================
   Tu año contado por la app: sale el 31 de diciembre a quien haya apuntado algo y se puede ver hasta fin de enero.
   Aquí se hacen las cuentas; lo que se ve vive en js/wrap.js y solo se descarga al abrirlo. */
const wrapAntes = () => { const p = allPeople.find(x => x.id === me), j = allPeople.find(x => isMember(x, MIB) && /^david ?odri/.test(placeKey(x.name))); return !!p && !!j && /^yol/.test(placeKey(p.name)) && [MIB, ...Object.keys(groups)].some(g => isMember(p, g) && isMember(j, g)); }; // Yolanda también lo ve antes de tiempo
const wrapAno = () => { const d = new Date(), m = d.getMonth(), x = d.getDate(); return m === 11 && x === 31 ? {y:d.getFullYear(), k:String(d.getFullYear())} : m === 0 ? {y:d.getFullYear() - 1, k:String(d.getFullYear() - 1)} : m === 11 && x >= 26 && (soyJefe() || wrapAntes()) ? {y:d.getFullYear(), k:d.getFullYear() + '-previa', previa:true} : null; };
const wrapMio = y => { const p = y + '-', D = allDrinks().filter(d => d.pid === me && d.night.startsWith(p)), F = allFich().filter(s => s.pid === me && s.night.startsWith(p)); return {D, F, ns:[...new Set([...D, ...F].map(x => x.night))].sort()}; };
const wrapVale = y => { const w = wrapMio(y); return w.D.length > 0 || w.ns.length >= 5; }; // con todo a cero no hay nada que servir
const WRAP_T = { // modos: [careto, frase]
  'Última persona en pie':['muerto', 'Cuando encienden las luces del bar, tú estás pidiendo la penúltima.'], 'Turista de barra':['tintin', 'Un sitio, una ronda y al siguiente. Google Maps te sigue a ti.'], 'Mueble del bar':['jarras', 'Siempre en el mismo sitio. Ya te incluyen en el inventario.'], 'Cerebro de la mesa':['cubito', 'Intercalas agua. Eres quien se acuerda de todo, y eso da miedo.'], 'Volante de guardia':['limon', 'Refresco en mano y llaves en el bolsillo. El grupo te debe la vida y la gasolina.'], 'Alma de tortazo':['chupitin', 'Nadie pidió chupitos. Tú trajiste una bandeja.'], 'Copa en mano':['cubata', 'Las cañas son el tráiler. Tú vienes a por la película.'], 'Paladar de garrafón':['tinta', 'Hueles el corcho, asientes y no tienes ni idea. Impecable.'], 'Eterno verano':['tintin', 'Tinto de verano en pleno diciembre. El calendario no manda en ti.'], 'Pura caña':['jarras', 'Sencillez, espuma y otra ronda. La base de la pirámide.'], 'Tiro libre':['pulpo', 'Lo tuyo no viene en la carta. El camarero ya no pregunta.'], 'Presencia de honor':['domingo', 'Vienes por la gente. O eso dices, y te creemos.']};
function wrapTipo(D, F, S){
  const alc = D.filter(d => !SIN[d.t]), n = D.length || 1, c = {}; alc.forEach(d => { c[d.t] = (c[d.t] || 0) + 1; }); const top = Object.entries(c).sort((a, b) => b[1] - a[1])[0]?.[0], parte = t => D.filter(d => d.t === t).length / n, ult = {}; D.forEach(d => { ult[d.night] = Math.max(ult[d.night] || 0, d.ts); }); const u = Object.values(ult), tarde = u.filter(t => { const h = new Date(t).getHours(); return h >= 3 && h < 9; }).length, vis = S.reduce((a, s) => a + s.n, 0);
  if (!D.length) return 'Presencia de honor'; if (parte('refresco') >= .4) return 'Volante de guardia'; if (parte('agua') >= .28) return 'Cerebro de la mesa'; if (u.length >= 3 && tarde / u.length >= .4) return 'Última persona en pie'; if (S.length >= 7 && S[0].n / vis < .3) return 'Turista de barra'; if (S[0] && S[0].n >= 4 && S[0].n / vis >= .5) return 'Mueble del bar';
  return {chupito:'Alma de tortazo', copa:'Copa en mano', vino:'Paladar de garrafón', tinto:'Eterno verano', cerveza:'Pura caña', otros:'Tiro libre'}[top] || 'Presencia de honor';
}
function wrapDatos(y){
  const {D, F, ns} = wrapMio(y), yo = person(me), pre = y + '-', B = F.filter(s => s.t !== 'resto'), cuenta = {}; D.forEach(d => { cuenta[d.t] = (cuenta[d.t] || 0) + 1; }); const agua = cuenta.agua || 0, tipos = Object.entries(cuenta).filter(([k]) => k !== 'agua').sort((a, b) => b[1] - a[1]), sitios = sitiosDe(B).filter(s => s.key).sort((a, b) => b.n - a.n || b.tot - a.tot), IM = cartaImgs(), donde = d => { const s = F.find(s => s.ts - 6e5 <= d.ts && sessEnd(s) >= d.ts && s.place); return s ? s.place : ''; };
  const P = D[0], por = {}; D.filter(d => d.t !== 'agua').forEach(d => { (por[d.night] = por[d.night] || []).push(d); }); const g = Object.entries(por).sort((a, b) => volDe(b[1]) - volDe(a[1]))[0]; let noche = null;
  if (g && g[1].length >= 3){ const k = g[0], ev = g[1].map(d => ({ts:d.ts, t:d.t})), Fn = F.filter(s => s.night === k), a = Math.min(ev[0].ts, ...Fn.map(s => s.ts)), b = Math.min(a + 42e6, Math.max(ev[ev.length - 1].ts, ...Fn.filter(s => s.out && !s.auto).map(s => s.out))), ds = new Set(Fn.filter(s => s.place).map(s => placeKey(s.place))).size, E = ev.filter(e => e.ts <= b).slice(0, 26), car = []; E.forEach(e => { let c = 0; while (c < 3 && car[c] && (e.ts - car[c]) / 432e5 * 6.28 < .3) c++; e.c = Math.min(c, 2); car[e.c] = e.ts; }); if (b - a > 18e5) noche = {k, a, b, ev:E, txt:`${plural(ev.length, 'bebida', 'bebidas')}${ds > 1 ? `, ${ds} sitios` : ''}. Acabaste a las ${fmtTime(b)}${ev.length > 7 ? ' y a la mañana siguiente no existías' : ''}.`}; }
  const junto = {}, misma = {}; allFich().forEach(s => { if (s.pid === me || !s.place || !s.night.startsWith(pre)) return; if (F.some(m => m.place && placeKey(m.place) === placeKey(s.place) && Math.min(sessEnd(m), sessEnd(s)) - Math.max(m.ts, s.ts) > 3e5)) (junto[s.pid] = junto[s.pid] || new Set()).add(s.night); }); const mias = new Set(ns); [...allDrinks(), ...allFich()].forEach(x => { if (x.pid !== me && mias.has(x.night)) (misma[x.pid] = misma[x.pid] || new Set()).add(x.night); });
  const jt = Object.keys(junto).length > 0, compa = Object.entries(jt ? junto : misma).map(([pid, s]) => ({pid, name:nom(pid), n:s.size, junto:jt})).filter(c => c.name).sort((a, b) => b.n - a.n).slice(0, 4), horas = Math.round(B.reduce((a, s) => a + sessDur(s), 0) / 3600e3);
  const G = people.map(p => ({p, d:allDrinks().filter(d => d.pid === p.id && d.night.startsWith(pre))})).filter(g => g.d.some(d => d.t !== 'agua')), dias = [...new Set(G.flatMap(g => g.d.map(d => d.night)))].sort(), pt = d => DMAP[d.t]?.pts || 0; let carrera = null, pos = 0, dif = 0, delante = '';
  if (G.length >= 3 && dias.length >= 3 && G.some(g => g.p.id === me)){ const R = G.map(g => { let a = 0; const m = {}; g.d.forEach(d => { m[d.night] = (m[d.night] || 0) + pt(d); }); return {pid:g.p.id, name:g.p.name, yo:g.p.id === me, v:dias.map(k => a += m[k] || 0)}; }), fin = r => r.v[r.v.length - 1], O = [...R].sort((a, b) => fin(b) - fin(a)); pos = O.findIndex(r => r.yo) + 1; if (pos > 1){ dif = Math.max(1, Math.round(fin(O[pos - 2]) - fin(O[pos - 1]))); delante = O[pos - 2].name; } const C = ['#7A2BFF', '#D81E8C', '#1E7A5A', '#1F5FD0', '#B3261E', '#8A4B08', '#0E7C86', '#5B2A86']; carrera = {dias, n:O.length, max:fin(O[0]), g:O.map((r, i) => ({...r, c:C[i % C.length]}))}; if (pos > 8) carrera.g.splice(7, 0, ...carrera.g.splice(pos - 1, 1)); }
  const fo = Object.values(fotos).filter(f => f.pid === me && nightKey(f.ts).startsWith(pre)).sort((a, b) => likeCount(b.id) - likeCount(a.id) || b.ts - a.ts), tit = wrapTipo(D, B, sitios), [car, fr] = WRAP_T[tit], UN = {cerveza:'una caña', copa:'una copa', chupito:'un chupito', tinto:'un tinto de verano', vino:'un vino', refresco:'un refresco', otros:'algo raro', agua:'un agua'}, top = tipos[0];
  const d = {y, name:yo.name, tot:D.length, agua, tipos, alcR:D.length - agua, noches:ns.length, nom:Object.fromEntries(DRINKS.map(x => [x.k, x.k === 'tinto' ? 'Tinto de verano' : x.k === 'cerveza' ? 'Caña' : x.n])), un:UN, primera:P && {ts:P.ts, t:P.t, sitio:donde(P)}, nSitios:sitios.length, sitios:sitios.slice(0, 5).map(s => ({name:s.name, n:s.n, h:s.tot / 3600e3, nota:s.nota, img:IM[`${s.t}|${s.key}`] || ''})), pared:[...new Set(Object.values(IM))].slice(0, 24), noche, horas, horasTxt:horas >= 24 ? `Son ${plural(Math.floor(horas / 24), 'día', 'días')}${horas % 24 ? ` y ${plural(horas % 24, 'hora', 'horas')}` : ''}. Sin dormir.` : horas >= 8 ? `Una jornada laboral son ocho. Has echado ${horas >= 16 ? 'dos' : 'una'}, y sin contrato.` : 'Y eso contando solo lo que fichaste.', compa, fotos:fo.slice(0, 7).map(f => f.id), nFotos:fo.length, tipo:{tit, fr}, tipoL:Object.keys(WRAP_T).filter(k => k !== tit), carrera, pos, dif, delante, grupo:grpName(curG),
    fraseTop:top ? {cerveza:'La clásica. Ni falla ni sorprende.', copa:'Con hielo hasta arriba y cero remordimientos.', chupito:'Entran solos. El problema es que no salen.', tinto:'Con limón y con sombrilla, aunque llueva.', vino:'Y siempre dices que notas la madera.', refresco:'Alguien tenía que conducir. Gracias.', otros:'Nadie sabe muy bien qué era. Tú tampoco.'}[top[0]] : '',
    imgs:{...RW_IMG, tipo:ART[car].src}, pide:id => getImgDoc(id).then(s => s.exists && isImg(s.data().img) ? s.data().img : null) };
  d.caras = async () => { d.cara = await caretoImg(yo); await Promise.all([...d.compa, ...(carrera ? carrera.g : [])].map(async c => { c.cara = await caretoImg(person(c.pid)); })); };
  d.lee = {primera:P ? `Tu primera del año: ${UN[P.t]}.` : '', total:`${plural(D.length, 'bebida', 'bebidas')} en ${plural(ns.length, 'noche', 'noches')}.`, tipos:top ? `Lo que más: ${d.nom[top[0]]}, ${top[1]}.` : '', sitios:`${plural(sitios.length, 'sitio pisado', 'sitios pisados')}. ${sitios[0] ? 'El que más, ' + sitios[0].name + '.' : ''}`, noche:noche ? `La noche del año: ${fmtNight(noche.k)}. ${noche.txt}` : '', horas:`${plural(horas, 'hora', 'horas')} de bar.`, compa:compa[0] ? `Con quien más has coincidido: ${compa[0].name}.` : '', fotos:'Tus fotos del año.', tipo:`Eres: ${tit}. ${fr}`, carrera:pos ? `Quedas en el puesto ${pos} de ${carrera.n}.` : '', final:`Por el ${y + 1}.`};
  return d;
}
let wrap = null, wrapReq = null, wrapT = 0;
const cargaWrap = () => wrapReq = wrapReq || new Promise((ok, no) => { const e = document.createElement('script'), v = (document.querySelector('script[src*="js/app.js"]')?.src.split('?v=')[1]) || ''; e.src = 'js/wrap.js' + (v ? '?v=' + v : ''); e.onload = ok; e.onerror = () => { wrapReq = null; no(new Error('sin red')); }; document.head.appendChild(e); }).then(() => { wrap = window.LRWrap({RM, vib, esc, plural, store}); if (window.__CIU) window.__W = wrap; });
async function abreWrap(){
  const w = wrapAno(); if (!w || !wrapVale(w.y)) return; try { await cargaWrap(); if (wrap.abierta()) return; await wrap.abre(wrapDatos(w.y), {alCerrar:(i, n) => { if (i > 0) marcaVisto('wrap', w.k); marcaVisto('wrapA', w.k); softRender(); }}); } catch(e){ console.error(e); toast('No se ha podido servir. Prueba con cobertura.'); }
}
function wrapEstreno(){ // al entrar, una sola vez: ya lo tienes
  const w = wrapAno(); clearTimeout(wrapT); if (!w || !me || !person(me) || yaVisto('wrapA', w.k) || first.nights || first.fichajes || !wrapVale(w.y)) return; if (view !== 'mine' || document.hidden || $('#app').hidden || document.querySelector('.gu,.sheet-w,.al-view,.wr') || readOnly){ wrapT = setTimeout(wrapEstreno, 1500); return; } abreWrap();
}

/* ================= GUÍAS =================
   La primera vez que entras en cada zona, unos segundos de guía encima de la pantalla de verdad: el foco viaja de una cosa a otra,
   un dedo hace el gesto y la app responde (con toques fingidos que nunca apuntan nada). Toque: siguiente. Mantener: pausa. */
// zona: [fondo del rótulo, tinta, letra, velo, color del trazo]
const GU_E = {
  mine:['#E62E86', '#fff', "Anton", '10,3,34', '#FF4FA3'], stats:['#FFC53D', '#06281E', "Anybody", '0,28,20', '#FFC53D'], group:['#C8402B', '#FFF6E8', "Gloock", '30,18,12', '#E2533A'], top:['#C8402B', '#FFF6E8', "Gloock", '30,18,12', '#E2533A'],
  album:['#fff', '#101736', "Archivo", '6,9,30', '#7FB4FF'], tabernia:['#FFC93C', '#2A2140', "Bagel Fat One", '26,18,58', '#FFC93C'], comer:['#E0162B', '#fff', "Bodoni Moda", '8,4,5', '#FF3B4E'], casino:['#E7C46A', '#1A1206', "Limelight", '2,20,12', '#E7C46A'], poker:['#E7C46A', '#1A1206', "Limelight", '2,20,12', '#E7C46A'],
  burdel:['#D81E8C', '#fff', "Bagel Fat One", '14,4,26', '#FF3CAC'], banco:['#fff', '#0A0C11', "Instrument Sans", '3,5,10', '#6BFFB0']
};
// cada paso: a qué apunta, qué dice, qué hace el dedo y qué se deshace al pasar al siguiente
const GU_P = {
  mine:() => { const s = openSession(me), n = person(me)?.name || '', b0 = Math.round(rw.tgt); return [
    {t:n.length > 14 ? '¡Hola!' : `¡Hola, ${n}!`, s:'Te lo enseño en un momento', d:1.9},
    s ? {e:'.bh-fi', t:'Aquí estás', s:quedan() ? 'Al salir, desfichas tú o a todos' : 'Al salir, desfichas. A las 3 h te pregunto', g:'toca', en:'#fOut'} : {e:'.bh-fi', t:'Aquí fichas', s:'Toca el sitio donde estás', g:'toca', en:'.plz-s[data-t="bar"]'},
    {e:'#rw', t:'Gira la rueda', s:'Del chupito al refresco', g:'desliza', en:'.rw-st', de:[.74, .5], a:[.3, .5], vivo:true, fin:() => { const e = $('#rw'); let k = Math.round(rw.tgt) - b0; for (let i = 0; e && i < Math.min(6, Math.abs(k)); i++) e.dispatchEvent(new KeyboardEvent('keydown', {key:k > 0 ? 'ArrowLeft' : 'ArrowRight'})); }},
    {e:'.rw-go', t:'Toca y apuntado', s:'Cada una da puntos y monedas', g:'toca'},
    {r:() => { const h = $('.bh').getBoundingClientRect(), w = Math.min(132, h.width * .335) + 30; return {x:h.right - w - 8, y:h.top + 48, w, h:h.height - 74, r:22}; }, t:'Se llena tu vaso', s:'Y vas subiendo de nivel'},
    {e:'.hubs', t:'Y todo lo demás', s:'Cuadrilla, fotos, Tabernia y vicio', m:6}]; },
  stats:() => [
    {e:'.yo-co', t:'Tu ficha', s:'Tócala y se da la vuelta', g:'toca', hace:() => $('.yo-co')?.click(), fin:() => $('.yo-co')?.click()},
    {e:'.yo-ed', t:'Cambia tu foto', s:'Y tu nombre o tu estado', g:'toca'},
    {e:'.yo-ge', t:'Cotillea a los demás', s:'Toca a quien quieras', g:'toca', en:'.yo-ge button:nth-of-type(2)'},
    {e:'.yo', todo:1, t:'Desliza hacia arriba', s:'Y sale otro dato tuyo', g:'desliza', de:[.5, .7], a:[.5, .3], vivo:true, y:.2, fin:() => { if (Y.el && Y.el.isConnected) yoVe(0); }}],
  group:() => [
    {e:'.ms-g', t:'Toca a alguien', s:'Y ves lo que lleva', g:'toca', en:'.ms-g button:nth-of-type(2)', hace:() => document.querySelectorAll('.ms-g button')[1]?.click(), fin:() => document.querySelector('.ms-g button')?.click()},
    {e:'#bj', t:'Esta es la bandeja', s:'Todo lo que ha caído', m:4},
    {e:'.ms-s', t:'Elige cuándo', s:'Esta noche, este mes o siempre', g:'toca', en:'.ms-s button:nth-of-type(2)'},
    {e:'#msCuenta', t:'Pide la cuenta', s:'Un tique para mandar al grupo', g:'toca'}],
  top:() => [
    {e:'#vss', t:'Aquí se ve quién manda', s:'Más lleno, más puntos', m:4},
    {e:'.ms-p', t:'Cambia de bebida', s:'Cada una tiene su rey', g:'toca', en:'.ms-p button:nth-of-type(2)', hace:() => document.querySelectorAll('.ms-p button')[1]?.click(), fin:() => document.querySelector('.ms-p button')?.click()},
    {e:'.ms-s', t:'Elige cuándo', s:'Esta noche, este mes o siempre', g:'toca', en:'.ms-s button:nth-of-type(2)'}],
  album:() => [
    {e:'#shelf', t:'Desliza', s:'Bares, discotecas y restaurantes', g:'desliza', de:[.72, .5], a:[.32, .5], vivo:true, fin:() => { const e = $('#shelf'), w = e && e.clientWidth; if (e) [['pointerdown', 0], ['pointermove', .2], ['pointermove', .42], ['pointerup', .42]].forEach(([t, k]) => guToca(e, t, 77, 60 + w * k, 400)); }},
    {e:'#shelf', t:'Toca para abrirlo', s:'Cada sitio es un cromo', g:'toca'},
    {t:'¡Sobres!', s:'Los domingos, cromos nuevos', d:2}],
  tabernia:() => { const Z = ciudad.Z, b = (() => { const C = Z.el.getBoundingClientRect(), i = Z.S.map((s, i) => [i, ciudad.donde(s)]).filter(([, p]) => p[0] > C.width * .25 && p[0] < C.width * .75 && p[1] > C.height * .42 && p[1] < C.height * .72).sort((a, c) => Math.abs(a[1][0] - C.width / 2) - Math.abs(c[1][0] - C.width / 2))[0]; return i && i[0]; })(), casa = () => { if (Z.el && Z.el.isConnected){ $('.ci-x')?.click(); ciudad.vuelve(); } }; return [
    {e:'.ci', todo:1, t:'Arrastra', s:'Y con dos dedos te acercas', g:'desliza', de:[.68, .62], a:[.36, .46], vivo:true, y:.17},
    {e:'.ci-ti', t:'Ve de tiendas', s:'Casas, coches y aviones con tus monedas', g:'toca'},
    b != null && {e:'.ci', todo:1, t:'Toca un local', s:'Notas, visitas y quién está dentro', g:'toca', p:() => { const C = Z.el.getBoundingClientRect(), q = ciudad.donde(Z.S[b]); return [C.left + q[0], C.top + q[1]]; }, hace:() => ciudad.elige(b), y:.17, d:3, fin:casa},
    $('.ci.varias') ? {e:'.ci-is', t:'Cambia de isla', s:'Cada ciudad, con su gente', g:'toca'} : {e:'.ci-ls', t:'O búscalo aquí', s:'Todos los sitios, en lista', g:'toca'}]; },
  comer:() => [
    {e:'.cr-hero .cr-addbtn', t:'Añade un restaurante', s:'Si ya fuisteis, con su nota', g:'toca'},
    {e:'details.cr-card', t:'Toca uno', s:'Notas, platos y lo que cuesta', g:'toca', en:'details.cr-card summary'},
    {e:'.cr-mode', t:'Mira la Guía', s:'Vuestros mejores sitios', g:'toca', en:'.cr-mode button:nth-of-type(2)'}],
  casino:() => [
    {e:'.game-pick', t:'Elige juego', s:'Se apuesta con tus monedas', g:'toca', en:'.gchip:nth-of-type(3)'},
    {e:'.paco-b', t:'O todos al Paco', s:'Cada uno tira con su móvil', g:'toca'},
    {e:'#casGame', t:'Y juegas aquí', s:'Las reglas, siempre arriba', m:0, y:.67}],
  poker:() => [
    {e:$('#pkSit') ? '#pkSit' : '.pk-table', t:'Siéntate a la mesa', s:'Tus monedas son tus fichas', g:$('#pkSit') && 'toca'},
    {e:'.pk-table', t:'Manda la corona', s:'El primero que llega reparte', m:4},
    {e:'#pkHelp', t:'¿No sabes jugar?', s:'Aquí tienes las reglas', g:'toca'}],
  burdel:() => [
    {e:'.status', t:'Di cómo estás', s:'Con pareja o sin ella', g:'toca', en:'.status button'},
    {e:'.act-add', t:'Apunta y suma', s:'Cada cosa tiene sus puntos', g:'toca'}],
  banco:() => [
    {e:'.bn', todo:1, t:'Desliza hacia abajo', s:'Y pasas de tarjeta', g:'desliza', de:[.5, .3], a:[.5, .56], vivo:true, y:.86},
    {e:'.bn', todo:1, t:'Toca la tarjeta', s:'Y se abre su pantalla', g:'toca', de:[.5, .45], hace:() => bnAbre(true), y:.8, d:3, fin:() => { if (BN.el && BN.el.isConnected) bnAbre(false); }},
    {e:'.bn-ra', t:'Elige cuándo', s:'Mes, año o desde siempre', g:'toca', en:'.bn-ra button:nth-of-type(2)'}]
};
const guK = z => `ronda_gu_${z}_${me}`, guZona = () => view === 'casino' && document.getElementById('pkRoot') && store.get(guK('casino')) ? 'poker' : view;
let guT = 0, guUlt = 0, guVivo = null;
addEventListener('pointerdown', () => { guUlt = performance.now(); }, {capture:true, passive:true});
// ¿está la zona quieta y a la vista? (sin hojas, sin la entrada a medias y sin nadie tocando)
const guLista = z => !document.hidden && !splashOn && !$('#app').hidden && !guVivo && performance.now() - guUlt > 900 && !document.querySelector('.sheet-w,.gu,.sn-gu,.sn-in,.nv,.al-view,html[data-vt]') && ['tuto', 'avModal', 'rateModal', 'fotoModal', 'cropModal'].every(i => document.getElementById(i).hidden) && ({
  mine:() => $('.rw-go') && $('.bh-fi'), stats:() => Y.el && Y.el.isConnected && !Y.in && Y.o === 1 && !statsPid, album:() => $('#shelf') && !ab.open && !ab.busy, tabernia:() => $('.ci.listo') && ciudad && !ciudad.Z.fies && !ciudad.Z.en && ciudad.Z.S.length, banco:() => BN.el && BN.el.isConnected && BN.in == null && !BN.a, group:() => $('#bj') && $('.ms-g'), top:() => $('#vss'), comer:() => $('.cr-hero'), burdel:() => $('.status'), casino:() => $('.game-pick'), poker:() => $('.pk-table')
}[z] || (() => false))();
function guMira(){ // se arma al entrar en una zona y espera a que esté lista
  clearTimeout(guT); let n = 0; const f = () => { const z = guZona(); if (!me || !GU_P[z] || store.get(guK(z)) || ++n > 90) return; if (guLista(z)) guia(z); else guT = setTimeout(f, 400); }; guT = setTimeout(f, RM ? 500 : 900);
}
function guOtra(){ Object.keys(GU_P).forEach(z => store.set(guK(z), null)); store.set('ronda_sng_' + me, null); if (view === 'fotos'){ const S = $('#sn'); if (S) setTimeout(snGuia, 700, S); } else guMira(); }
// toques fingidos: solo arrastres; un toque nunca llega a pulsar un botón
const guToca = (el, t, id, x, y) => { try { el.dispatchEvent(new PointerEvent(t, {pointerId:id, clientX:x, clientY:y, bubbles:true, cancelable:true, pointerType:'touch', isPrimary:id === 77, button:t === 'pointermove' ? -1 : 0, buttons:t === 'pointerup' ? 0 : 1})); } catch(e){} };
function guia(z){
  const E = GU_E[z], P = GU_P[z]().filter(p => p && (p.r || !p.e || document.querySelector(p.e))); if (!P.length || guVivo) return; store.set(guK(z), '1');
  const W = innerWidth, H = innerHeight, G = document.createElement('div'), v0 = view, sy = scrollY, hb = $('.hubs').getBoundingClientRect(), O = (u, a, b) => Math.max(0, Math.min(1, (u - a) / (b - a))), bk = k => 1 + 2.2 * (k - 1) ** 3 + 1.2 * (k - 1) ** 2;
  G.className = 'gu'; G.dataset.z = z; G.setAttribute('role', 'dialog'); G.setAttribute('aria-modal', 'true'); G.setAttribute('aria-label', 'Guía rápida'); G.style.cssText = `--gb:${E[0]};--gi:${E[1]};--gf:'${E[2]}';--gv:${E[3]};--gl:${E[4]}`;
  G.innerHTML = `<svg width="${W}" height="${H}" aria-hidden="true"><path class="v" fill-rule="evenodd"/><path class="o b"/><path class="o"/><path class="l b"/><path class="l"/><path class="u b"/><path class="u"/><g class="d"><path class="e"/><circle class="q"/><circle class="q"/><circle class="f"/><circle class="f"/></g></svg><p aria-live="polite"><b></b><small></small></p><div class="gu-t">${P.map(() => '<i><s></s></i>').join('')}</div><button class="gu-x">Saltar</button>${RM ? '<span class="gu-n">Toca para seguir</span>' : ''}`;
  document.body.appendChild(G); const q = s => G.querySelector(s), ve = q('.v'), ob = q('.o.b'), ol = q('.o:not(.b)'), lb = q('.l.b'), ll = q('.l:not(.b)'), ub = q('.u.b'), ul = q('.u:not(.b)'), D = q('.d'), es = q('.e'), fs = [...G.querySelectorAll('.f')], qs = [...G.querySelectorAll('.q')], p = q('p'), tb = q('p b'), ts = q('p small'), br = [...G.querySelectorAll('.gu-t s')], st = q('.gu-t').getBoundingClientRect().bottom;
  let i = -1, u = 0, d = 0, S = null, ant = {x:-80, y:-80, w:W + 160, h:H + 160, r:0}, act = ant, raf = 0, l = 0, pau = false, dedo = null, sal = 0;
  guVivo = true; const nada = {x:W / 2, y:H * .46, w:0, h:0, r:0}, todo = {x:-80, y:-80, w:W + 160, h:H + 160, r:0}, caja = r => { const m = Math.max(0, Math.min(r.r, r.w / 2, r.h / 2)); return `M${r.x + m} ${r.y}h${r.w - 2 * m}a${m} ${m} 0 0 1 ${m} ${m}v${r.h - 2 * m}a${m} ${m} 0 0 1 ${-m} ${m}h${-(r.w - 2 * m)}a${m} ${m} 0 0 1 ${-m} ${-m}v${-(r.h - 2 * m)}a${m} ${m} 0 0 1 ${m} ${-m}z`; };
  const manda = (t, id, x, y, el) => guToca(el, t, id, x, y);
  const suelta = c => { if (dedo){ dedo.p.forEach((a, n) => manda(c ? 'pointercancel' : 'pointerup', 77 + n, a[0], a[1], dedo.el)); dedo = null; } };
  const cierraPaso = () => { suelta(true); if (S && S.fin && S.hecho){ try { S.fin(); } catch(e){} } };
  const paso = n => {
    cierraPaso(); br.forEach((b, k) => { b.style.transform = `scaleX(${k < n ? 1 : 0})`; }); if (n >= P.length) return acaba(); if (i >= 0) ant = act; i = n; u = 0; S = {...P[n]}; d = S.d || 2.4; vib(6);
    const el = S.e && document.querySelector(S.e); let r = null, y0 = scrollY, y1 = y0;
    if (S.r) y1 = 0; else if (el && !S.todo && !el.closest('.tabs,.ci,.yo,.bn')){ const c = el.getBoundingClientRect(), a = ($('#shell').getBoundingClientRect().bottom || 0) + 12, b = hb.top - 34; if (c.top < a || c.bottom > b) y1 = Math.max(0, Math.min(document.documentElement.scrollHeight - H, y0 + (c.height > b - a ? c.top - a : c.top + c.height / 2 - (a + b) / 2))); }
    if (S.e === '#rw' && P[n + 1]?.e === '.rw-go'){ const c = $('.rw-go').getBoundingClientRect(); if (c.bottom + y0 - y1 > hb.top - 34) y1 = Math.min(document.documentElement.scrollHeight - H, c.bottom + y0 - hb.top + 40); }
    S.y0 = y0; S.y1 = y1; const dy = y0 - y1;
    if (S.r){ r = S.r(); r.y += dy; } else if (el){ const c = el.getBoundingClientRect(), m = S.m ?? 7; r = {x:c.left - m, y:c.top - m + dy, w:c.width + m * 2, h:c.height + m * 2}; const a = S.todo ? 0 : 6, y9 = el.closest('.tabs') ? H : hb.top - 20; if (r.y < a){ r.h -= a - r.y; r.y = a; } if (r.y + r.h > y9) r.h = y9 - r.y; if (r.x < 4){ r.w -= 4 - r.x; r.x = 4; } if (r.x + r.w > W - 4) r.w = W - 4 - r.x; r.r = Math.min(r.w, r.h) < 64 ? r.h / 2 : 26; }
    S.f = S.todo ? todo : r || nada; S.z = r;
    tb.textContent = S.t; ts.textContent = S.s; p.classList.toggle('sola', !r); p.style.left = p.style.top = '0'; const pw = p.offsetWidth, ph = p.offsetHeight, top = st + 56, bot = hb.top - 26; let x = W / 2, y = H * .46, fl = null, arriba = false;
    if (r && !S.todo){ const ab = H - 16 - (r.y + r.h), ar = r.y - top, cx = r.x + r.w / 2; if (Math.max(ab, ar) > ph + 26){ arriba = ar >= ab; const hu = Math.min(74, (arriba ? ar : ab) - ph - 4); y = arriba ? r.y - hu - ph / 2 : r.y + r.h + hu + ph / 2; const lado = cx > W * .62 ? -1 : cx < W * .38 ? 1 : n % 2 ? 1 : -1; x = r.w > W * .6 ? W / 2 + lado * W * .06 : cx + lado * 46; x = Math.max(16 + pw / 2, Math.min(W - 16 - pw / 2, x)); if (hu > 34){ const sx = Math.max(x - pw / 2 + 24, Math.min(x + pw / 2 - 24, x - lado * pw * .22)), ex = Math.max(r.x + 20, Math.min(r.x + r.w - 20, r.w > W * .6 ? cx - lado * 14 : cx)); fl = snFlecha(sx, y + (arriba ? ph / 2 + 5 : -ph / 2 - 5), ex, arriba ? r.y - 7 : r.y + r.h + 7, (arriba ? 1 : -1) * lado * 20, 0); } } else y = r.y + r.h * (S.y ?? .5); }
    else if (S.todo) y = r.y + r.h * (S.y ?? .2); y = Math.max(top + ph / 2, Math.min(Math.max(bot, H - 16) - ph / 2, y)); S.x = x - pw / 2; S.yy = y - ph / 2; S.gi = r ? (n % 2 ? 2.2 : -2.6) : -2; p.style.transformOrigin = `50% ${arriba ? 100 : 0}%`;
    [lb, ll].forEach(e => e.setAttribute('d', fl ? fl[0] : 'M0 0')); [ub, ul].forEach(e => e.setAttribute('d', fl ? fl[1] : 'M0 0')); S.fl = !!fl; S.on = false; [ob, ol].forEach(e => e.setAttribute('d', r && !S.todo ? caja(r) : 'M0 0')); S.an = !!r && !S.todo;
    if (S.g){ const b = S.p ? null : (S.en && document.querySelector(S.en) || el).getBoundingClientRect(), pt = (f, g) => [b.left + b.width * f, b.top + dy + b.height * g], de = S.de || [.5, .5]; S.A = b ? pt(...de) : [W / 2, H / 2]; S.B = S.a ? pt(...S.a) : S.A; if (S.vivo) S.el = document.querySelector(S.en || S.e); }
  };
  const tr = (e, k) => { e.style.strokeDashoffset = 1.02 * (1 - k); e.style.opacity = k > .01 ? 1 : 0; };
  [ob, ol, lb, ll, ub, ul].forEach(e => e.setAttribute('pathLength', 1));
  const pinta = () => {
    const f = RM ? 1 : E_IO(O(u, 0, .55)), en = RM ? 1 : O(u, .26, .58), e2 = RM ? 1 : O(u, .42, .7), out = RM ? 0 : O(u, d - .16, d); act = yoLerp(ant, S.f, f); if (S.y1 !== S.y0 && (u < .62 || RM)) scrollTo(0, S.y0 + (S.y1 - S.y0) * f); ve.setAttribute('d', `M0 0H${W}V${H}H0Z ${act.w > 1 ? caja(act) : ''}`); ve.style.opacity = i === 0 && !RM ? O(u, 0, .3) : 1;
    p.style.opacity = Math.min(1, en * 3) * (1 - out); p.style.transform = `translate(${S.x.toFixed(1)}px,${(S.yy + (1 - en) * 22 - out * 10).toFixed(1)}px) rotate(${S.gi}deg) scale(${(.55 + .45 * bk(en)).toFixed(3)})`; tb.style.clipPath = `inset(-20% ${(100 - 104 * E_OUT(en)).toFixed(1)}% -20% -4%)`; ts.style.clipPath = `inset(0 ${(100 - 102 * E_OUT(e2)).toFixed(1)}% 0 0)`;
    const k = S.an ? (RM ? 1 : E_IO(O(u, .4, .95))) : 0, a = S.fl ? (RM ? 1 : E_IO(O(u, .5, .85))) : 0, c = S.fl ? (RM ? 1 : O(u, .82, .95)) : 0; tr(ob, k); tr(ol, k); tr(lb, a); tr(ll, a); tr(ub, c); tr(ul, c); [ob, ol, lb, ll, ub, ul].forEach(e => { if (out) e.style.opacity = Math.min(+e.style.opacity, 1 - out); });
    // el dedo
    D.style.opacity = 0; if (!S.g || RM) return; const t0 = .82, t1 = S.g === 'toca' ? 1.12 : 1.62, on = O(u, t0 - .2, t0 - .04) * (1 - O(u, t1 + .12, t1 + .32)); D.style.opacity = on; if (S.p && u < t1){ S.A = S.B = S.p(); }
    const m = E_IO(O(u, t0, t1)); let pos = [[S.A[0] + (S.B[0] - S.A[0]) * m, S.A[1] + (S.B[1] - S.A[1]) * m]]; if (S.g === 'pellizca'){ const z = 34 + 50 * m, X = S.A[0], Q = S.A[1]; pos = [[X - z, Q + z * .7], [X + z, Q - z * .7]]; }
    const ap = S.g === 'toca' ? O(u, t0, t0 + .1) * (1 - O(u, t0 + .16, t0 + .3)) : O(u, t0 - .08, t0) * (1 - O(u, t1, t1 + .14)); fs.forEach((e, n) => { const x = pos[n]; e.style.opacity = x ? 1 : 0; if (x){ e.setAttribute('cx', x[0]); e.setAttribute('cy', x[1]); e.setAttribute('r', 24 - 6 * ap); } });
    es.setAttribute('d', S.g === 'desliza' ? `M${S.A[0] + (pos[0][0] - S.A[0]) * O(u, t1 - .1, t1 + .24)} ${S.A[1] + (pos[0][1] - S.A[1]) * O(u, t1 - .1, t1 + .24)}L${pos[0][0]} ${pos[0][1]}` : 'M0 0'); es.style.opacity = S.g === 'desliza' ? 1 : 0; qs.forEach((e, n) => { const w = S.g === 'toca' ? O(u, t0 + .08 + n * .14, t0 + .62 + n * .14) : 0; e.setAttribute('cx', pos[0][0]); e.setAttribute('cy', pos[0][1]); e.setAttribute('r', 18 + 50 * E_OUT(w)); e.style.opacity = w > 0 ? 1 - w : 0; e.style.strokeWidth = 9 * (1 - w) + 1; });
    if (S.vivo && S.el && S.el.isConnected){ if (u >= t0 && u < t1){ if (!dedo){ dedo = {el:S.el, p:pos}; S.hecho = true; pos.forEach((x, n) => manda('pointerdown', 77 + n, x[0], x[1], S.el)); } else pos.forEach((x, n) => manda('pointermove', 77 + n, x[0], x[1], S.el)); if (dedo) dedo.p = pos; } else if (dedo) suelta(false); }
    if (S.hace && !S.hecho && u >= t0 + .1){ S.hecho = true; vib(8); try { S.hace(); } catch(e){} }
  };
  const fuera = () => { cancelAnimationFrame(raf); cierraPaso(); S = null; G.remove(); guVivo = null; removeEventListener('keydown', tecla, true); if (view === v0 && Math.abs(scrollY - sy) > 4) scrollTo({top:sy, behavior:RM ? 'auto' : 'smooth'}); }, acaba = () => { if (sal) return; suelta(true); S = null; sal = .001; if (RM) return fuera(); };
  const tecla = e => { if (e.key === 'Escape'){ e.stopPropagation(); salta(); } else if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'Enter' && document.activeElement !== q('.gu-x')){ e.preventDefault(); e.stopPropagation(); sigue(); } }, sigue = () => { if (sal) return; paso(i + 1); if (RM && S) pinta(); }, salta = () => { if (sal) return; cierraPaso(); S = null; sal = .001; vib(5); if (RM) fuera(); };
  addEventListener('keydown', tecla, true); let pt = 0; G.onpointerdown = e => { if (e.target.closest('.gu-x')) return; pt = performance.now(); pau = true; }; G.onpointerup = e => { if (!pt) return; const c = performance.now() - pt < 320; pt = 0; pau = false; if (c) sigue(); }; G.onpointercancel = () => { pt = 0; pau = false; }; q('.gu-x').onclick = salta; G.addEventListener('touchmove', e => e.preventDefault(), {passive:false}); G.addEventListener('wheel', e => e.preventDefault(), {passive:false});
  const cuadro = n => {
    if (!G.isConnected) return; if (view !== v0 || $('#app').hidden) return fuera(); const dt = Math.min(.05, l ? (n - l) / 1000 : 0); l = n; holdAnim(600);
    if (sal){ sal += dt; const k = O(sal, 0, .42), r = yoLerp(act, todo, E_IN(k)); ve.setAttribute('d', `M0 0H${W}V${H}H0Z ${r.w > 1 ? caja(r) : ''}`); G.style.opacity = 1 - O(sal, .2, .42); p.style.opacity = Math.min(+p.style.opacity, 1 - O(sal, 0, .14)); [ob, ol, lb, ll, ub, ul, D].forEach(e => { e.style.opacity = Math.min(+e.style.opacity, 1 - O(sal, 0, .14)); }); if (sal > .43) return fuera(); }
    else { if (!pau && !document.hidden) u += dt; if (u >= d) paso(i + 1); if (S){ pinta(); br[i].style.transform = `scaleX(${Math.min(1, u / d).toFixed(3)})`; } }
    raf = requestAnimationFrame(cuadro);
  };
  paso(0); if (S) pinta(); G.tabIndex = -1; G.focus({preventScroll:true}); if (!RM) raf = requestAnimationFrame(cuadro);
}

/* ================= REGLAS DEL PÓKER ================= */
const PK_TUTO = [
  {ill:'pk-sit',   t:'Siéntate a la mesa', p:'Elige con cuántas monedas te sientas: cada una es una ficha. Al levantarte te llevas las que te queden. Si llegas a cero, puedes meter más.', joke:'Las monedas no son euros. El Banco no se entera.'},
  {ill:'pk-start', t:'El primero manda', p:'El primero que se sienta es el líder (lleva la corona ♛). Cuando haya al menos dos, pulsa «Iniciar partida» y el croupier reparte. Las siguientes manos salen solas. Si el líder se levanta, manda el siguiente; si os levantáis todos, partida nueva (cada uno se lleva lo suyo).', joke:'Ser líder no te da mejores cartas. Lo hemos comprobado.'},
  {ill:'pk-turn',  t:'Cuando te toque', p:'Sale «Te toca» y eliges: Retirarte (tiras tus cartas), Pasar si nadie ha apostado, Igualar lo que hay, Apostar o Subir, o All-in con todo. El croupier te va contando qué hace cada uno.', joke:'Pensarlo mucho también es una estrategia. Mala, pero estrategia.'},
  {ill:'pk-rules', t:'Reglas en 20 segundos', p:'Tienes 2 cartas tuyas y salen 5 comunes en el centro (3, luego 1 y luego 1), con una ronda de apuestas entre cada tanda. Gana la mejor jugada de 5 cartas, o el último que no se haya retirado.', joke:'Debajo de tus cartas te decimos qué llevas. De nada.'}
];
PK_TUTO.done = '¡A jugar!'; PK_TUTO.key = 'ronda_pktuto_';
PK_TUTO.toasts = ['Siéntate y que reparta el croupier.','Cara de póker activada.','Recuerda: farolear también vale.'];
let tutoI = 0, tutoDeck = PK_TUTO;
function tutoIll(k){
  const emo = av(person(me));
  const felt = 'background:radial-gradient(ellipse at 50% 45%,#2A9460,#13643C 60%,#0A3A22)';
  if (k === 'pk-sit') return `<div class="till t-pk" style="${felt}"><div class="t-pkseats">
      ${[['🦊',0],[emo,1],['🐙',0]].map(([e, lead], i) => `<span class="t-pkseat" style="animation-delay:${i*160}ms"><span class="pk-chair"></span><span class="pk-av">${e}${lead ? '<em class="pk-crown">♛</em>' : ''}</span><small>${lead ? 'Tú · 100' : '100'}</small></span>`).join('')}
    </div><span class="t-finger" style="right:calc(50% - 30px);bottom:22px" aria-hidden="true">👆</span></div>`;
  if (k === 'pk-start') return `<div class="till t-pk" style="${felt}"><div style="display:grid;gap:12px;justify-items:center;padding:0 14px">
      <div class="pk-croupier"><span class="pk-cr-av">🤵</span><span class="pk-bubble">Cuando quieras, reparto.</span></div>
      <span class="cbtn t-pkbtn">Iniciar partida</span></div></div>`;
  if (k === 'pk-turn') return `<div class="till t-pk" style="${felt}"><div style="display:grid;gap:8px;justify-items:center">
      <div class="pk-turn" style="font-size:19px">Te toca</div>
      <div style="display:flex;gap:6px">${pkCard(56, {cls:'lg'})}${pkCard(53, {cls:'lg'})}</div>
      <div class="t-pkacts">${['Retirarme','Pasar','Apostar','All-in'].map((b, i) => `<span style="animation-delay:${300 + i*120}ms">${b}</span>`).join('')}</div></div></div>`;
  return `<div class="till t-pk" style="${felt}"><div class="t-pkrank">
      ${['Escalera de color','Póker','Full','Color','Escalera','Trío','Doble pareja','Pareja','Carta alta'].map((h, i) => `<span style="animation-delay:${i*70}ms"><b>${i + 1}</b>${h}</span>`).join('')}
    </div></div>`;
}
function renderTuto(dir){
  const D = tutoDeck, s = D[tutoI]; const last = tutoI === D.length - 1;
  const box = $('#tuto');
  box.innerHTML = `<div class="tcard">
    <div class="ttop"><span class="tstep">${tutoI + 1} / ${D.length}</span>${last ? '' : '<button class="tskip" id="tSkip">Saltar</button>'}</div>
    <div class="tslide ${dir < 0 ? 'back' : ''}">
      ${tutoIll(s.ill)}
      <div class="tbody"><h2 id="tutoTitle">${esc(s.t)}</h2><p>${esc(s.p)}</p><div class="joke">${esc(s.joke)}</div></div>
    </div>
    <div class="tfoot">
      <div class="tdots" aria-hidden="true">${D.map((_,i) => `<i class="${i === tutoI ? 'on' : ''}"></i>`).join('')}</div>
      <div class="tnav">${tutoI ? '<button class="btn sm ghost" id="tPrev">Atrás</button>' : ''}<button class="btn sm" id="tNext">${last ? D.done : tutoI ? 'Siguiente' : 'Vamos'}</button></div>
    </div></div>`;
  $('#tNext').onclick = () => last ? closeTuto() : goTuto(1);
  const pv = $('#tPrev'); if (pv) pv.onclick = () => goTuto(-1);
  const sk = $('#tSkip'); if (sk) sk.onclick = closeTuto;
  $('#tNext').focus({preventScroll:true});
}
function goTuto(d){ const n = tutoI + d; if (n < 0 || n >= tutoDeck.length) return; tutoI = n; renderTuto(d); }
function openTuto(deck){ tutoDeck = deck; tutoI = 0; $('#tuto').hidden = false; renderTuto(1); }
function closeTuto(){
  shut($('#tuto'));
  if (me) store.set(tutoDeck.key + me, '1');
  toast(rand(tutoDeck.toasts));
}
(() => {
  const box = $('#tuto'); let x0 = null;
  box.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, {passive:true});
  box.addEventListener('touchend', e => { if (x0 == null) return; const dx = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(dx) > 50) goTuto(dx < 0 ? 1 : -1); });
  box.addEventListener('click', e => { if (e.target === box) closeTuto(); });
  document.addEventListener('keydown', e => {
    if (box.hidden) return;
    if (e.key === 'ArrowRight') goTuto(1); else if (e.key === 'ArrowLeft') goTuto(-1); else if (e.key === 'Escape') closeTuto();
  });
})();

/* ================= BOOT ================= */
// los de siempre (ya tenían perfil en este móvil) entran directos en MIB
if (me && !curG && store.get('ronda_ok') === '1'){ curG = MIB; store.set('ronda_grp', MIB); }
applyGroup();
if (me && curG && !store.get('ronda_inv')){ show('app'); render(); guMira(); } else if (me && !store.get('ronda_inv')){ show('groups'); renderGroups(); } else entra();
setTimeout(loadCartas, 1200);
// una sola vez, a quien ya conocía la app de antes
function whatsNew(){
  if (store.get('ronda_v3') || $('#app').hidden || !me || !person(me) || document.querySelector('.sheet-w')) return;
  store.set('ronda_v3', '1'); if (!store.get('ronda_tuto_' + me)) return;
  const li = [[icoV(PIN_P), 'Dónde estás, a un toque', 'Toca el rótulo de la portada para fichar, cambiar de bar o unirte a alguien.'], [svgI('casa'), '«Me voy a casa»', 'Avisas al salir y al llegar. Así dormimos todos.'], [svgI('frase'), 'Frases bajo llave', 'Guárdalas en el + de Snapmatic. Se abren a las 10:00.'], [TIQUE_I, 'La cuenta de la noche', 'Por la mañana, un tique listo para mandar al grupo.']];
  const s = sheet(`<div class="bar-sh news"><div class="bar-h"><h2>Novedades de la casa</h2></div>${li.map(([i, b, t]) => `<div class="nw"><span>${i}</span><span><b>${b}</b><small>${t}</small></span></div>`).join('')}<button class="btn" data-ok>A la barra</button></div>`, {label:'Novedades'});
  s.el.querySelector('[data-ok]').onclick = s.close;
}
setTimeout(whatsNew, 2200);
if (window.ResizeObserver) new ResizeObserver(() => { const h = $('#shell').offsetHeight; if (h) document.documentElement.style.setProperty('--sh', h + 'px'); }).observe($('#shell'));
const netPaint = () => document.body.classList.toggle('offline', navigator.onLine === false);
addEventListener('online', () => { netPaint(); toast('Vuelve la cobertura. Todo lo que apuntaste ya se está subiendo.'); }); addEventListener('offline', netPaint); netPaint();
addEventListener('ronda-update', e => { toast('Hay versión nueva de La Ronda', {label:'Actualizar', fn:e.detail, ms:20000}); });
})();
