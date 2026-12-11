// Regel-Prüfung: node test.mjs
import { RECIPES, CATS } from './recipes.js';
import { generateWeek, rerollDay, addDays, diffDays, KCAL_MAX, KCAL_MIN, FAT_MAX, shoppingList } from './planner.js';

const errors = [];
const fail = m => errors.push(m);
const byId = Object.fromEntries(RECIPES.map(r => [r.id, r]));

// 1) Rezepte
if (RECIPES.length !== 85) fail(`Anzahl Rezepte ${RECIPES.length} statt 85`);
if (new Set(RECIPES.map(r => r.id)).size !== RECIPES.length) fail('Doppelte IDs');
if (new Set(RECIPES.map(r => r.name)).size !== RECIPES.length) fail('Doppelte Namen');
const BANNED = /fisch|lachs|thunfisch|forelle|hering|garnele|sardell|anchovi|worcester|paprika|aubergine|kürbis|kuerbis|chili|gyrosgewürz|currypulver|ajvar|champignon|pilz|pfifferling|steinpilz/i;
const NO_STEPS = /champignon|pilz/i;
for (const r of RECIPES) {
  if (r.kcal > KCAL_MAX) fail(`${r.name}: ${r.kcal} kcal > ${KCAL_MAX}`);
  if (r.kcal < KCAL_MIN) fail(`${r.name}: ${r.kcal} kcal < ${KCAL_MIN}`);
  if (r.fat > FAT_MAX) fail(`${r.name}: ${r.fat} g Fett > ${FAT_MAX}`);
  if (BANNED.test(r.name)) fail(`${r.name}: verbotenes Wort im Namen`);
  for (const [n] of r.ing) if (BANNED.test(n)) fail(`${r.name}: verbotene Zutat ${n}`);
  if (NO_STEPS.test(r.steps)) fail(`${r.name}: Pilze in der Zubereitung erwähnt`);
  if (!CATS[r.cat]) fail(`${r.name}: unbekannte Kategorie`);
}
const count = {}; RECIPES.forEach(r => count[r.cat] = (count[r.cat] || 0) + 1);

// 2) Planer: viele Durchläufe mit Zufalls-Seeds
function rng(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

function checkWeeks(weeks, prefs, tag) {
  const occ = []; // {id, dates}
  for (const [wk, w] of Object.entries(weeks)) {
    const d = w.days;
    if (d.length !== 7) fail(`${tag} ${wk}: ${d.length} Tage`);
    let veg = 0, soups = 0;
    d.forEach((x, i) => {
      const r = byId[x.id];
      if (!r) return fail(`${tag} ${wk}: unbekannte ID ${x.id}`);
      if ((prefs.dislike || []).includes(x.id)) fail(`${tag} ${wk}: abgelehntes Gericht ${r.name}`);
      if (x.part === 1) { soups++; if (d[i + 1]?.id !== x.id || d[i + 1]?.part !== 2) fail(`${tag} ${wk}: Suppe nicht 2 Tage`); }
      if (x.part === 2 && d[i - 1]?.id !== x.id) fail(`${tag} ${wk}: Suppen-Tag 2 ohne Tag 1`);
      if (r.soup !== (x.part > 0)) fail(`${tag} ${wk}: Suppen-Kennzeichnung falsch`);
      if (x.part !== 2) {
        if (r.veg) veg++;
        occ.push({ id: x.id, dates: x.part === 1 ? [addDays(wk, i), addDays(wk, i + 1)] : [addDays(wk, i)] });
      }
    });
    if (veg > (prefs.vegPerWeek ?? 1)) fail(`${tag} ${wk}: ${veg}x vegetarisch`);
    if (soups !== (prefs.soupsPerWeek ?? 1)) fail(`${tag} ${wk}: ${soups} Suppen statt ${prefs.soupsPerWeek ?? 1}`);
  }
  for (let a = 0; a < occ.length; a++) for (let b = a + 1; b < occ.length; b++) {
    if (occ[a].id !== occ[b].id) continue;
    const gap = Math.min(...occ[a].dates.flatMap(x => occ[b].dates.map(y => Math.abs(diffDays(x, y)))));
    if (gap < 14) fail(`${tag}: ${byId[occ[a].id].name} nach ${gap} Tagen wiederholt`);
  }
}

const START = '2027-01-04';
let runs = 0, rerolls = 0;
for (let seed = 1; seed <= 200; seed++) {
  const rnd = rng(seed);
  const prefs = { soupsPerWeek: seed % 3 === 0 ? 2 : 1, vegPerWeek: 1, fav: ['r01', 'r12', 'r33'], dislike: seed % 5 === 0 ? ['r02', 'r40', 'r55'] : [] };
  const weeks = {};
  // Wochen in gemischter Reihenfolge erzeugen (prüft Regel in beide Richtungen)
  const order = [0, 1, 3, 2, 4, 6, 5, 7];
  for (const n of order) {
    const wk = addDays(START, n * 7);
    const days = generateWeek(wk, weeks, RECIPES, prefs, rnd);
    if (!days) { fail(`Seed ${seed}: Woche ${wk} nicht erzeugbar`); continue; }
    weeks[wk] = { days };
  }
  // Zufällige Tage neu würfeln
  for (let k = 0; k < 10; k++) {
    const wk = addDays(START, Math.floor(rnd() * 8) * 7);
    if (!weeks[wk]) continue;
    const nd = rerollDay(wk, Math.floor(rnd() * 7), weeks, RECIPES, prefs, rnd);
    if (nd) { weeks[wk].days = nd; rerolls++; }
  }
  checkWeeks(weeks, prefs, `Seed ${seed}`);
  // Einkaufsliste muss Einträge haben
  const list = shoppingList(weeks[START].days, byId);
  if (!list.length) fail(`Seed ${seed}: leere Einkaufsliste`);
  runs++;
}

console.log('Rezepte je Kategorie:', count);
console.log(`Durchläufe: ${runs} × 8 Wochen, ${rerolls} Neu-Würfel-Vorgänge`);
if (errors.length) {
  console.log(`FEHLER (${errors.length}):`);
  [...new Set(errors)].slice(0, 30).forEach(e => console.log(' - ' + e));
  process.exit(1);
} else console.log('ALLE REGELN EINGEHALTEN ✔');
