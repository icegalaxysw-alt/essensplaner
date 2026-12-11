// Planer-Logik (ohne Oberfläche, auch im Test nutzbar)
import { SECTIONS } from './recipes.js?v=2';

export const MIN_GAP = 14;          // Tage, in denen sich kein Gericht wiederholen darf
export const KCAL_TARGET = 700;
export const KCAL_MAX = 800;
export const KCAL_MIN = 650;
export const FAT_MAX = 20;

const DAY = 86400000;
export const toKey = d => d.toISOString().slice(0, 10);
export const fromKey = k => new Date(k + 'T00:00:00Z');
export const addDays = (k, n) => toKey(new Date(fromKey(k).getTime() + n * DAY));
export const diffDays = (a, b) => Math.round((fromKey(a) - fromKey(b)) / DAY);
export function mondayOf(date = new Date()) {
  const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  const wd = (d.getUTCDay() + 6) % 7;
  return toKey(new Date(d.getTime() - wd * DAY));
}

// Alle belegten Tage aus allen Wochen: id -> [Datum], ohne die Slots, für die skip(woche, index) true liefert
function usages(weeks, skip) {
  const map = new Map();
  for (const [wk, w] of Object.entries(weeks || {})) {
    (w?.days || []).forEach((d, i) => {
      if (!d || skip(wk, i)) return;
      if (!map.has(d.id)) map.set(d.id, []);
      map.get(d.id).push(addDays(wk, i));
    });
  }
  return map;
}
const isFree = (id, dates, used) =>
  !(used.get(id) || []).some(u => dates.some(d => Math.abs(diffDays(u, d)) < MIN_GAP));

function pick(cands, prefs, rnd) {
  const fav = new Set(prefs.fav || []);
  const w = cands.map(r => (fav.has(r.id) ? 3 : 1));
  let x = rnd() * w.reduce((a, b) => a + b, 0);
  for (let i = 0; i < cands.length; i++) { x -= w[i]; if (x < 0) return cands[i]; }
  return cands[cands.length - 1];
}

function soupLayout(n, rnd) {
  const L = Array(7).fill('n');
  if (n >= 1) {
    let s1, s2 = -1;
    if (n >= 2) { s1 = Math.floor(rnd() * 3); s2 = s1 + 3 + Math.floor(rnd() * (3 - s1)); }
    else s1 = Math.floor(rnd() * 6);
    for (const s of [s1, s2]) if (s >= 0) { L[s] = 's1'; L[s + 1] = 's2'; }
  }
  return L;
}

const differs = (a, b) => !a || !b || (a.base !== b.base && a.cat !== b.cat);

export function generateWeek(weekKey, weeks, recipes, prefs = {}, rnd = Math.random) {
  const byId = Object.fromEntries(recipes.map(r => [r.id, r]));
  const dislike = new Set(prefs.dislike || []);
  const vegMax = prefs.vegPerWeek ?? 1;
  const soups = Math.max(0, Math.min(2, prefs.soupsPerWeek ?? 1));
  const used = usages(weeks, wk => wk === weekKey);
  const prevWeek = weeks?.[addDays(weekKey, -7)];
  const prevLast = prevWeek?.days?.[6] ? byId[prevWeek.days[6].id] : null;

  for (let attempt = 0; attempt < 400; attempt++) {
    const strict = attempt < 250;
    const layout = soupLayout(soups, rnd);
    const days = []; let veg = 0; let ok = true;
    for (let i = 0; i < 7; i++) {
      if (layout[i] === 's2') { days.push({ id: days[i - 1].id, part: 2 }); continue; }
      const soup = layout[i] === 's1';
      const dates = soup ? [addDays(weekKey, i), addDays(weekKey, i + 1)] : [addDays(weekKey, i)];
      const prev = i ? byId[days[i - 1].id] : prevLast;
      const cands = recipes.filter(r =>
        r.soup === soup && !dislike.has(r.id) && !days.some(d => d.id === r.id) &&
        (!r.veg || veg < vegMax) && isFree(r.id, dates, used) && (!strict || differs(prev, r)));
      if (!cands.length) { ok = false; break; }
      const c = pick(cands, prefs, rnd);
      days.push({ id: c.id, part: soup ? 1 : 0 });
      if (c.veg) veg++;
    }
    if (ok) return days;
  }
  return null;
}

// Einen Tag (bei Suppe: beide Tage) neu besetzen. Liefert neue days oder null.
export function rerollDay(weekKey, idx, weeks, recipes, prefs = {}, rnd = Math.random) {
  const byId = Object.fromEntries(recipes.map(r => [r.id, r]));
  const days = weeks[weekKey].days.map(d => ({ ...d }));
  const start = days[idx].part === 2 ? idx - 1 : idx;
  const soup = days[start].part === 1;
  const span = soup ? [start, start + 1] : [start];
  const current = days[start].id;
  const dislike = new Set(prefs.dislike || []);
  const used = usages(weeks, (wk, i) => wk === weekKey && span.includes(i));
  const others = days.filter((_, i) => !span.includes(i));
  const vegUsed = others.filter(d => d.part !== 2 && byId[d.id]?.veg).length;
  const dates = span.map(i => addDays(weekKey, i));
  const before = byId[days[start - 1]?.id];
  const after = byId[days[span[span.length - 1] + 1]?.id];

  const base = recipes.filter(r =>
    r.soup === soup && r.id !== current && !dislike.has(r.id) && !others.some(d => d.id === r.id) &&
    (!r.veg || vegUsed < (prefs.vegPerWeek ?? 1)) && isFree(r.id, dates, used));
  const strict = base.filter(r => differs(before, r) && differs(after, r));
  const cands = strict.length ? strict : base;
  if (!cands.length) return null;
  const c = pick(cands, prefs, rnd);
  for (const i of span) days[i] = { id: c.id, part: soup ? (i === start ? 1 : 2) : 0 };
  return days;
}

// ───────── Nährwerte ─────────
export function weekNutrition(days, byId) {
  const list = days.map(d => byId[d.id]).filter(Boolean);
  const kcal = list.reduce((a, r) => a + r.kcal, 0);
  const fat = list.reduce((a, r) => a + r.fat, 0);
  return { kcal, fat, avgKcal: Math.round(kcal / (list.length || 1)), avgFat: Math.round(fat / (list.length || 1)) };
}

// ───────── Einkaufsliste ─────────
const ALIAS = { 'Zwiebeln': 'Zwiebel', 'Eier': 'Ei', 'Möhre': 'Möhren' };
const SEC_ORDER = ['F', 'G', 'M', 'K', 'T', 'D', 'B', 'W'];

export function shoppingList(days, byId) {
  const ids = [...new Set(days.filter(d => d.part !== 2).map(d => d.id))];
  const map = new Map();
  for (const id of ids) {
    const r = byId[id]; if (!r) continue;
    for (const [n0, q, u, sec] of r.ing) {
      const name = ALIAS[n0] || n0;
      const key = name + '|' + (u || '');
      if (!map.has(key)) map.set(key, { key, name, unit: u || '', qty: q == null ? null : 0, sec, for: [] });
      const it = map.get(key);
      if (q != null) it.qty = (it.qty || 0) + q;
      it.for.push(r.name);
    }
  }
  const groups = SEC_ORDER.map(s => ({
    sec: s, title: SECTIONS[s],
    items: [...map.values()].filter(i => i.sec === s).sort((a, b) => a.name.localeCompare(b.name, 'de'))
  })).filter(g => g.items.length);
  return groups;
}

export function formatQty(q, unit) {
  if (q == null) return '';
  const frac = n => {
    const whole = Math.floor(n), rest = Math.round((n - whole) * 100) / 100;
    const f = { 0.25: '¼', 0.5: '½', 0.75: '¾' }[rest];
    if (f) return (whole ? whole + ' ' : '') + f;
    return String(Math.round(n * 10) / 10).replace('.', ',');
  };
  if (unit === 'g' && q >= 1000) return frac(q / 1000) + ' kg';
  if (unit === 'ml' && q >= 1000) return frac(q / 1000) + ' l';
  return frac(q) + (unit ? ' ' + unit : '');
}
