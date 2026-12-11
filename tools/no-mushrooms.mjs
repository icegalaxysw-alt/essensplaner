// Einmalig: Pilze aus allen Rezepten entfernen und durch klassisches Gemüse ersetzen.
import { RECIPES } from '../recipes.js';
import { writeRecipes } from './write-recipes.mjs';

const KCAL = { Champignons: 0.2, Lauch: 0.3, Möhren: 0.36, Erbsen: 0.8, Blumenkohl: 0.25 };
const G_PER = { Stange: 200 };
// id: [neuer Name | null, Ersatz-Zutaten, [Text alt, Text neu]...]
const PLAN = {
  r01: ['Hähnchen-Geschnetzeltes mit Lauch & Reis', [['Lauch', 1, 'Stange', 'G']], ['Zwiebel und Pilze anbraten', 'Zwiebel und Lauchringe 4 Min. anbraten']],
  r05: [null, [['Blumenkohl', 200, 'g', 'G']], ['Möhren, Pilze und Erbsen', 'Möhren, Blumenkohlröschen und Erbsen']],
  r21: ['Schweinefilet in Rahmsoße mit Möhren & Spätzle', [['Möhren', 250, 'g', 'G']], ['Zwiebel und Pilze anbraten', 'Zwiebel und Möhrenscheiben 6 Min. anbraten']],
  r24: [null, [['Erbsen', 150, 'g', 'K']], ['Zwiebel und Pilze braten', 'Zwiebel glasig braten'], ['cremig einkochen.', 'cremig einkochen, Erbsen 3 Min. mitgaren.']],
  r31: ['Wildschwein-Ragout mit Möhren & Bandnudeln', [['Möhren', 250, 'g', 'G']], ['Pilze anbraten und die letzten 10 Min. mitgaren', 'Möhren in Scheiben die letzten 25 Min. mitschmoren']],
  r41: ['Hack-Lauch-Suppe mit Kräuterkäse (light)', [['Möhren', 250, 'g', 'G']], ['Lauchringe und Pilze', 'Lauchringe und Möhrenwürfel']],
  r52: ['Spätzle mit Rahm-Lauch, Erbsen & Salat', [['Lauch', 2, 'Stange', 'G'], ['Erbsen', 150, 'g', 'K']],
    ['Pilze in Scheiben mit Zwiebel im Öl kräftig anbraten', 'Lauch in Ringen mit Zwiebel im Öl 5 Min. andünsten, Erbsen dazu'], ['cremig einkochen', 'cremig einkochen']],
};

const grams = ([n, a, u]) => (u === 'g' ? a : a * (G_PER[u] || 0)) * (KCAL[n] || 0);
for (const r of RECIPES) {
  const idx = r.ing.findIndex(i => /champignon|pilz/i.test(i[0]));
  if (idx < 0) continue;
  const p = PLAN[r.id];
  if (!p) throw new Error('Kein Ersatz definiert für ' + r.id + ' ' + r.name);
  const [name, repl, ...texts] = p;
  const old = r.ing[idx];
  r.ing.splice(idx, 1, ...repl);
  const delta = repl.reduce((s, i) => s + grams(i), 0) - grams(old);
  r.kcal = Math.round((r.kcal + delta / r.portions) / 5) * 5;
  if (name) r.name = name;
  for (const [a, b] of texts) {
    if (!r.steps.includes(a)) throw new Error(`${r.id}: Text nicht gefunden: ${a}`);
    r.steps = r.steps.replace(a, b);
  }
  console.log(`${r.id} ${r.name}: ${old[0]} → ${repl.map(i => i[0]).join(' + ')}, ${r.kcal} kcal`);
}
writeRecipes(RECIPES);
