// Versionsnummer erhöhen: node tools/bump.mjs
// Setzt ?v=N in allen Import-Pfaden, APP_VERSION in app.js und version.json.
// Dadurch laden die Handys nach einem Update sofort die neuen Dateien.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const vf = new URL('version.json', root);
const v = (existsSync(vf) ? JSON.parse(readFileSync(vf, 'utf8')).v : 1) + 1;

for (const f of ['index.html', 'app.js', 'planner.js', 'store.js']) {
  const p = new URL(f, root);
  let s = readFileSync(p, 'utf8');
  s = s.replace(/(\.\/)?(app|recipes|planner|store|config)\.js(\?v=\d+)?(['"])/g, (m, dot, name, _q, quote) => `${dot || ''}${name}.js?v=${v}${quote}`);
  s = s.replace(/const APP_VERSION = \d+;/, `const APP_VERSION = ${v};`);
  writeFileSync(p, s);
}
writeFileSync(vf, JSON.stringify({ v }) + '\n');
console.log('Version', v);
