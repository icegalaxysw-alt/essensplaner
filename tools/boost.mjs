// Einmaliges Hilfsskript: hebt alle Rezepte auf ca. 700 kcal pro Person an
// (mehr mageres Fleisch und mehr Beilage, kein zusätzliches Fett) und schreibt recipes.js neu.
import { writeFileSync, readFileSync } from 'node:fs';
import { RECIPES } from '../recipes.js';

const TARGET = 700, FAT_MAX = 20;
// Nährwerte je Einheit: [kcal, Fett g]
const MEAT = {
  'Hähnchenbrust': [1.1, 0.012], 'Putenbrust': [1.07, 0.01], 'Putenschnitzel': [1.07, 0.01], 'Putenschnitzel, dünn': [1.07, 0.01],
  'Schweinefilet': [1.05, 0.02], 'Schweineschnitzel (Oberschale)': [1.1, 0.02], 'Rinderhack, mager (5 %)': [1.2, 0.05],
  'Rinderhüftsteak': [1.2, 0.035], 'Rehgulasch': [1.2, 0.02], 'Rehkeule (ohne Knochen)': [1.2, 0.02],
  'Wildschwein-Gulasch': [1.4, 0.04], 'Wildschweinkeule (ohne Knochen)': [1.4, 0.04], 'Rindergulasch (Keule)': [1.2, 0.03],
  'Suppenfleisch vom Rind (mager)': [1.3, 0.04], 'Wildhack (Reh oder Wildschwein)': [1.3, 0.04],
};
// [kcal, Fett, Rundungsschritt, max. Faktor]
const CARB = {
  'Bauernbrot': [110, 1, 1, 2], 'Baguette': [650, 3, 0.5, 1.7],
  'Kartoffeln, festkochend': [0.72, 0.001, 50, 1.6], 'Kartoffeln, mehligkochend': [0.72, 0.001, 50, 1.6],
  'Reis': [3.5, 0.007, 10, 1.5], 'Spaghetti': [3.55, 0.015, 10, 1.4], 'Bandnudeln': [3.55, 0.015, 10, 1.4],
  'Penne': [3.55, 0.015, 10, 1.4], 'Vollkornnudeln': [3.5, 0.025, 10, 1.4], 'Vollkornspaghetti': [3.5, 0.025, 10, 1.4],
  'Suppennudeln': [3.55, 0.015, 10, 1.4], 'Lasagneplatten': [3.55, 0.015, 10, 1.4], 'Cannelloni': [44, 0.2, 2, 1.4],
  'Spätzle (Kühlregal)': [1.9, 0.03, 50, 1.4], 'Gnocchi (Kühlregal)': [1.5, 0.004, 50, 1.4],
  'Kartoffelklöße (Halb & Halb)': [100, 0.3, 1, 1.5], 'Weizentortillas': [180, 4, 1, 1.5],
  'Tellerlinsen': [3.3, 0.015, 10, 1.4], 'Getrocknete Schälerbsen': [3.4, 0.02, 10, 1.3], 'Rote Linsen': [3.3, 0.015, 10, 1.5],
};

const report = [];
for (const r of RECIPES) {
  const before = { kcal: r.kcal, fat: r.fat };
  const P = r.portions;
  let gap = (TARGET - r.kcal) * P, fatTot = r.fat * P, kcalTot = r.kcal * P;
  if (gap > 15 * P) {
    // 1) Fleisch: bis +25 g pro Person, wenn bisher < 175 g pro Person, höchstens die Hälfte der Lücke
    const m = r.ing.find(i => MEAT[i[0]] && i[2] === 'g');
    if (m && m[1] / P < 175) {
      const [k, f] = MEAT[m[0]];
      let add = Math.min(25 * P, (gap * 0.5) / k);
      add = Math.floor(add / 25) * 25;
      if (add > 0 && (fatTot + add * f) / P <= FAT_MAX) { m[1] += add; gap -= add * k; kcalTot += add * k; fatTot += add * f; }
    }
    // 2) Beilage(n): Brot zuerst (bei Suppen), dann Kartoffeln/Nudeln/Reis …
    const carbs = r.ing.filter(i => CARB[i[0]]).sort((a, b) => (b[0] === 'Bauernbrot' || b[0] === 'Baguette') - (a[0] === 'Bauernbrot' || a[0] === 'Baguette'));
    for (const c of carbs) {
      if (gap <= 10 * P) break;
      const [k, f, step, maxF] = CARB[c[0]];
      const orig = c[1];
      let add = Math.min(gap / k, orig * (maxF - 1));
      add = Math.round(add / step) * step;
      while (add > 0 && (fatTot + add * f) / P > FAT_MAX) add -= step;
      if (add <= 0) continue;
      c[1] = Math.round((orig + add) * 100) / 100;
      gap -= add * k; kcalTot += add * k; fatTot += add * f;
    }
    r.kcal = Math.round(kcalTot / P / 5) * 5;
    r.fat = Math.round(fatTot / P);
  }
  report.push(`${r.id} ${before.kcal}→${r.kcal} kcal, ${before.fat}→${r.fat} g  ${r.name}`);
}

// recipes.js neu schreiben (Kopf und Abschnittsüberschriften beibehalten)
const src = readFileSync(new URL('../recipes.js', import.meta.url), 'utf8');
const head = src.slice(0, src.indexOf('export const RECIPES')).replace('Ziel ≤ 700 kcal, Obergrenze 770 kcal', 'Ziel ca. 700 kcal, Obergrenze 800 kcal');
const TITLES = { gefluegel: 'Geflügel', rind: 'Rind', schwein: 'Schwein', wild: 'Wild', suppe: 'Suppen & Eintöpfe (4 Portionen = 2 Tage, inkl. Brot)', auflauf: 'Aufläufe', veg: 'Vegetarisch' };
const q = s => `'${String(s).replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`;
let out = head + 'export const RECIPES = [\n', last = '';
for (const r of RECIPES) {
  if (r.cat !== last) { out += `${last ? '\n' : ''}  // ───────── ${TITLES[r.cat]} ─────────\n`; last = r.cat; }
  const ing = r.ing.map(([n, a, u, s]) => `[${q(n)}, ${a == null ? 'null' : a}, ${q(u)}, ${q(s)}]`);
  const lines = []; for (let i = 0; i < ing.length; i += 4) lines.push('    ' + ing.slice(i, i + 4).join(', '));
  out += `  r(${q(r.id)}, ${q(r.name)}, ${q(r.cat)}, ${q(r.base)}, ${r.time}, ${r.kcal}, ${r.fat}, [\n${lines.join(',\n')}],\n    ${q(r.steps)}),\n`;
}
out += '];\n';
writeFileSync(new URL('../recipes.js', import.meta.url), out);
console.log(report.join('\n'));
