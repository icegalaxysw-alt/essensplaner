// Schreibt recipes.js aus einem (geänderten) RECIPES-Array neu – Kopf und Abschnitte bleiben erhalten.
import { readFileSync, writeFileSync } from 'node:fs';

const TITLES = { gefluegel: 'Geflügel', rind: 'Rind', schwein: 'Schwein', wild: 'Wild', suppe: 'Suppen & Eintöpfe (4 Portionen = 2 Tage, inkl. Brot)', auflauf: 'Aufläufe', veg: 'Vegetarisch' };
const ORDER = Object.keys(TITLES);
const q = s => `'${String(s).replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`;

export function writeRecipes(recipes, headFix = s => s) {
  const file = new URL('../recipes.js', import.meta.url);
  const src = readFileSync(file, 'utf8');
  const head = headFix(src.slice(0, src.indexOf('export const RECIPES')));
  const sorted = [...recipes].sort((a, b) => ORDER.indexOf(a.cat) - ORDER.indexOf(b.cat));
  let out = head + 'export const RECIPES = [\n', last = '';
  for (const r of sorted) {
    if (r.cat !== last) { out += `${last ? '\n' : ''}  // ───────── ${TITLES[r.cat]} ─────────\n`; last = r.cat; }
    const ing = r.ing.map(([n, a, u, s]) => `[${q(n)}, ${a == null ? 'null' : a}, ${q(u)}, ${q(s)}]`);
    const lines = []; for (let i = 0; i < ing.length; i += 4) lines.push('    ' + ing.slice(i, i + 4).join(', '));
    out += `  r(${q(r.id)}, ${q(r.name)}, ${q(r.cat)}, ${q(r.base)}, ${r.time}, ${r.kcal}, ${r.fat}, [\n${lines.join(',\n')}],\n    ${q(r.steps)}),\n`;
  }
  writeFileSync(file, out + '];\n');
}
