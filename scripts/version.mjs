// Pone la misma versión (huella del contenido) en index.html y sw.js. Ejecutar antes de cada commit que toque la app:
//   node scripts/version.mjs
import fs from 'node:fs';
import {createHash} from 'node:crypto';
const strip = s => s.replace(/\?v=[\w-]+/g, '?v=').replace(/const VERSION = '[^']*'/, "const VERSION = ''");
const files = ['css/app.css', 'js/lucha.js', 'js/app.js', 'index.html', 'sw.js', 'config.js', 'vendor/firebase-app-compat.js', 'vendor/firebase-firestore-compat.js', 'vendor/chart.umd.js'];
const h = createHash('sha256'); files.forEach(f => h.update(strip(fs.readFileSync(f, 'utf8'))));
const v = h.digest('hex').slice(0, 10);
fs.writeFileSync('index.html', fs.readFileSync('index.html', 'utf8').replace(/((?:app\.css|lucha\.js|app\.js)\?v=)[\w-]+/g, `$1${v}`));
fs.writeFileSync('sw.js', fs.readFileSync('sw.js', 'utf8').replace(/const VERSION = '[^']*'/, `const VERSION = '${v}'`));
console.log('versión', v);
