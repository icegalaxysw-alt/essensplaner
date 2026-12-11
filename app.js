import { RECIPES, CATS } from './recipes.js?v=4';
const CIC = { gefluegel: '🍗', rind: '🥩', schwein: '🍖', wild: '🦌', suppe: '🍲', auflauf: '🥘', veg: '🥕' };
import {
  generateWeek, rerollDay, mondayOf, addDays, fromKey, weekNutrition, shoppingList, formatQty, KCAL_TARGET, KCAL_MAX,
} from './planner.js?v=4';
import { store, initStore, commit, login, logout, pull } from './store.js?v=4';

const byId = Object.fromEntries(RECIPES.map(r => [r.id, r]));
const $app = document.getElementById('app');
const WD = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmtDate = k => { const d = fromKey(k); return `${d.getUTCDate()}.${d.getUTCMonth() + 1}.`; };
function kw(k) {
  const d = fromKey(addDays(k, 3)); const y = Date.UTC(d.getUTCFullYear(), 0, 1);
  return Math.ceil(((d - y) / 86400000 + 1) / 7);
}

const ui = { view: 'woche', week: mondayOf(), modal: null, search: '', cat: '', toast: '' };
const prefs = () => store.state.prefs;
const week = () => store.state.weeks[ui.week];
const isFav = id => prefs().fav.includes(id);
const isNo = id => prefs().dislike.includes(id);

// ───────── Aktionen ─────────
function toast(msg) {
  ui.toast = msg; render();
  clearTimeout(toast.t); toast.t = setTimeout(() => { ui.toast = ''; render(); }, 3000);
}

async function createWeek(force = false) {
  if (week() && !force) return;
  const days = generateWeek(ui.week, store.state.weeks, RECIPES, prefs());
  if (!days) return toast('Kein passender Plan möglich – zu viele Gerichte abgelehnt?');
  const old = week();
  store.state.weeks[ui.week] = { days, checked: {}, extra: old?.extra || [] };
  await commit('week:' + ui.week);
}

async function reroll(idx) {
  const days = rerollDay(ui.week, idx, store.state.weeks, RECIPES, prefs());
  if (!days) return toast('Kein anderes passendes Gericht frei.');
  week().days = days;
  await commit('week:' + ui.week);
  toast('Neu: ' + byId[days[idx].id].name);
}

async function toggleFav(id) {
  const p = prefs();
  p.fav = isFav(id) ? p.fav.filter(x => x !== id) : [...p.fav, id];
  if (isFav(id)) p.dislike = p.dislike.filter(x => x !== id);
  await commit('prefs');
}

async function dislike(id) {
  const p = prefs();
  if (isNo(id)) { p.dislike = p.dislike.filter(x => x !== id); await commit('prefs'); return toast('Wieder erlaubt.'); }
  p.dislike = [...p.dislike, id];
  p.fav = p.fav.filter(x => x !== id);
  // In dieser und allen kommenden Wochen sofort ersetzen
  const keys = ['prefs'];
  const thisMonday = mondayOf();
  let replaced = null;
  for (const wk of Object.keys(store.state.weeks).sort()) {
    if (wk < thisMonday) continue;
    const w = store.state.weeks[wk];
    const idx = w.days.findIndex(d => d.id === id);
    if (idx < 0) continue;
    const nd = rerollDay(wk, idx, store.state.weeks, RECIPES, p);
    if (nd) { w.days = nd; keys.push('week:' + wk); replaced ??= byId[nd[idx].id].name; }
  }
  await commit(...keys);
  toast(replaced ? `Gesperrt – ersetzt durch: ${replaced}` : 'Gericht gesperrt.');
}

async function toggleCheck(key) {
  const w = week(); w.checked = w.checked || {};
  if (w.checked[key]) delete w.checked[key]; else w.checked[key] = true;
  await commit('week:' + ui.week);
}

async function addExtra(text) {
  const t = text.trim(); if (!t) return;
  const w = week(); w.extra = [...(w.extra || []), { t, done: false }];
  await commit('week:' + ui.week);
}

function shareList() {
  const w = week(); if (!w) return;
  const lines = [`Einkauf KW ${kw(ui.week)}`];
  for (const g of shoppingList(w.days, byId)) {
    const open = g.items.filter(i => !w.checked?.[i.key]);
    if (!open.length) continue;
    lines.push('', g.title + ':');
    open.forEach(i => lines.push(`- ${i.name}${i.qty != null ? ' ' + formatQty(i.qty, i.unit) : ''}`));
  }
  const ex = (w.extra || []).filter(e => !e.done);
  if (ex.length) { lines.push('', 'Sonstiges:'); ex.forEach(e => lines.push('- ' + e.t)); }
  const text = lines.join('\n');
  if (navigator.share) navigator.share({ text }).catch(() => {});
  else navigator.clipboard?.writeText(text).then(() => toast('Liste kopiert.'));
}

// ───────── Ansichten ─────────
function tags(r, d) {
  const t = [`<span class="tag">${CATS[r.cat]}</span>`, `<span class="tag">⏱ ${r.time} Min.</span>`];
  if (d?.part) t.push(`<span class="tag soup">Suppe · Tag ${d.part}/2</span>`);
  if (r.veg) t.push('<span class="tag veg">vegetarisch</span>');
  if (isFav(r.id)) t.push('<span class="tag fav">★ Favorit</span>');
  return t.join('');
}
const nutri = r => `<span class="nutri ${r.kcal > KCAL_MAX ? 'warn' : ''}">${r.kcal} kcal · ${r.fat} g Fett</span>`;

function weekHeader() {
  const cur = mondayOf();
  return `<div class="weeknav">
    <button class="icon" data-act="prev" aria-label="Vorige Woche">‹</button>
    <div class="weektitle"><b>KW ${kw(ui.week)}</b><small>${fmtDate(ui.week)} – ${fmtDate(addDays(ui.week, 6))}${ui.week === cur ? ' · diese Woche' : ''}</small></div>
    <button class="icon" data-act="next" aria-label="Nächste Woche">›</button>
  </div>${ui.week !== cur ? '<button class="link center" data-act="today">Zur aktuellen Woche</button>' : ''}`;
}

function viewWeek() {
  const w = week();
  if (!w) return weekHeader() + `<div class="empty"><p>Für diese Woche gibt es noch keinen Plan.</p>
    <button class="primary" data-act="create">Wochenplan erstellen</button></div>`;
  const n = weekNutrition(w.days, byId);
  const today = new Date(); const todayKey = new Date(Date.UTC(today.getFullYear(), today.getMonth(), today.getDate())).toISOString().slice(0, 10);
  const cards = w.days.map((d, i) => {
    const r = byId[d.id]; const date = addDays(ui.week, i);
    if (!r) return '';
    return `<article class="day ${date === todayKey ? 'today' : ''}">
      <div class="dtop"><span class="cic c-${r.cat}">${CIC[r.cat]}</span><div class="dmain"><div class="dhead"><b>${WD[i]}</b> ${fmtDate(date)}</div>
      <button class="dname" data-act="open" data-id="${r.id}" data-part="${d.part}">${esc(r.name)}</button></div></div>
      <div class="tags">${tags(r, d)}</div>
      <div class="drow">${nutri(r)}
        <span class="acts">
          <button class="icon sm ${isFav(r.id) ? 'on' : ''}" data-act="fav" data-id="${r.id}" aria-label="Favorit">★</button>
          <button class="icon sm" data-act="no" data-id="${r.id}" aria-label="Mögen wir nicht">👎</button>
          <button class="icon sm" data-act="reroll" data-i="${i}" aria-label="Neu würfeln">↻</button>
        </span></div>
    </article>`;
  }).join('');
  return weekHeader() + `<div class="summary">
      <div><b>Ø ${n.avgKcal} kcal</b><small>pro Person & Tag</small></div>
      <div><b>Ø ${n.avgFat} g Fett</b><small>pro Person & Tag</small></div>
      <div><b>${n.kcal} kcal</b><small>Woche · ${n.fat} g Fett</small></div>
    </div>${cards}
    <button class="secondary" data-act="recreate">Ganze Woche neu erstellen</button>
    <p class="hint">★ Favorit kommt öfter dran · 👎 sperrt das Gericht und ersetzt es sofort · ↻ anderes Gericht für diesen Tag</p>`;
}

function viewShop() {
  const w = week();
  if (!w) return weekHeader() + `<div class="empty"><p>Erst einen Wochenplan erstellen.</p>
    <button class="primary" data-act="create">Wochenplan erstellen</button></div>`;
  const groups = shoppingList(w.days, byId);
  const total = groups.reduce((a, g) => a + g.items.length, 0) + (w.extra || []).length;
  const done = groups.reduce((a, g) => a + g.items.filter(i => w.checked?.[i.key]).length, 0) + (w.extra || []).filter(e => e.done).length;
  const item = (key, label, qty, sub, on) => `<li class="${on ? 'done' : ''}" data-act="check" data-key="${esc(key)}">
      <span class="box">${on ? '✓' : ''}</span><span class="iname">${esc(label)}${sub ? `<small>${esc(sub)}</small>` : ''}</span><span class="qty">${esc(qty)}</span></li>`;
  return weekHeader() + `<div class="shophead"><span>${done} von ${total} erledigt</span>
      <span><button class="link" data-act="share">Teilen</button> · <button class="link" data-act="uncheck">Zurücksetzen</button></span></div>
    ${groups.map(g => `<h3 class="${g.sec === 'W' ? 'muted' : ''}">${g.title}</h3><ul class="list">${g.items.map(i =>
      item(i.key, i.name, formatQty(i.qty, i.unit), [...new Set(i.for)].length > 1 ? `für ${[...new Set(i.for)].length} Gerichte` : '', w.checked?.[i.key])).join('')}</ul>`).join('')}
    <h3>Sonstiges</h3>
    <ul class="list">${(w.extra || []).map((e, n) => `<li class="${e.done ? 'done' : ''}" data-act="extra" data-n="${n}">
      <span class="box">${e.done ? '✓' : ''}</span><span class="iname">${esc(e.t)}</span>
      <button class="icon sm" data-act="delextra" data-n="${n}" aria-label="Löschen">✕</button></li>`).join('')}</ul>
    <form class="addrow" data-form="extra"><input name="t" placeholder="Eigenen Eintrag hinzufügen …" autocomplete="off"><button class="primary sm">+</button></form>`;
}

function viewRecipes() {
  const q = ui.search.toLowerCase();
  const list = RECIPES.filter(r => (!ui.cat || r.cat === ui.cat) && (!q || r.name.toLowerCase().includes(q) || r.ing.some(i => i[0].toLowerCase().includes(q))))
    .sort((a, b) => isNo(a.id) - isNo(b.id) || a.name.localeCompare(b.name, 'de'));
  return `<h2>Rezepte (${RECIPES.length})</h2>
    <input class="search" data-input="search" placeholder="Suchen (Name oder Zutat) …" value="${esc(ui.search)}">
    <div class="chips"><button class="chip ${!ui.cat ? 'on' : ''}" data-act="cat" data-cat="">Alle</button>${Object.entries(CATS).map(([k, v]) =>
      `<button class="chip ${ui.cat === k ? 'on' : ''}" data-act="cat" data-cat="${k}">${v}</button>`).join('')}</div>
    <ul class="rlist">${list.map(r => `<li class="${isNo(r.id) ? 'blocked' : ''}">
      <span class="cic sm c-${r.cat}">${CIC[r.cat]}</span><button class="rname" data-act="open" data-id="${r.id}">${esc(r.name)}<small>${CATS[r.cat]} · ${r.kcal} kcal · ${r.fat} g Fett${isNo(r.id) ? ' · gesperrt' : ''}</small></button>
      <button class="icon sm ${isFav(r.id) ? 'on' : ''}" data-act="fav" data-id="${r.id}" aria-label="Favorit">★</button>
      <button class="icon sm ${isNo(r.id) ? 'on' : ''}" data-act="no" data-id="${r.id}" aria-label="Sperren">👎</button></li>`).join('')}</ul>`;
}

function viewSettings() {
  const p = prefs();
  const seg = (key, vals) => `<div class="seg">${vals.map(v => `<button class="${p[key] === v ? 'on' : ''}" data-act="pref" data-key="${key}" data-v="${v}">${v}</button>`).join('')}</div>`;
  const sync = !store.configured
    ? '<p>Synchronisation ist noch nicht eingerichtet. Daten bleiben auf diesem Gerät.</p>'
    : `<p>Status: <b>${{ online: '✓ verbunden', verbinde: 'verbinde …', offline: 'offline (Änderungen werden nachgeholt)', fehler: '⚠ Fehler bei der Verbindung', lokal: 'lokal' }[store.status]}</b></p>
       ${store.user ? `<p>Angemeldet als ${esc(store.user.email)}</p>
       <button class="secondary" data-act="sync">Jetzt synchronisieren</button>
       <button class="secondary" data-act="logout">Abmelden</button>` : ''}`;
  return `<h2>Einstellungen</h2>
    <section class="card"><h3>Suppen / Eintöpfe pro Woche</h3><p class="hint">Jede Suppe reicht für 2 Tage hintereinander.</p>${seg('soupsPerWeek', [0, 1, 2])}</section>
    <section class="card"><h3>Vegetarische Gerichte pro Woche (höchstens)</h3>${seg('vegPerWeek', [0, 1])}</section>
    <section class="card"><h3>Synchronisation</h3>${sync}</section>
    <section class="card"><h3>Regeln</h3><p class="hint">Kein Gericht wiederholt sich innerhalb von 14 Tagen. Alle Gerichte ohne Fisch, Paprika, Aubergine und Kürbis.
    Mittagessen mit Ziel ${KCAL_TARGET} kcal und höchstens ${KCAL_MAX} kcal pro Person. Fett höchstens 20 g pro Portion.
    Nährwerte sind Richtwerte. Gesperrte Gerichte kannst du unter „Rezepte“ wieder freigeben.</p></section>
    <p class="hint center">${Object.keys(store.state.weeks).length} gespeicherte Wochen</p>`;
}

function viewLogin() {
  return `<div class="login"><div class="logo">🍽️</div><h1>Essensplaner</h1><p>Bitte anmelden, um euren gemeinsamen Plan zu sehen.</p>
    <form data-form="login">
      <input name="email" type="email" placeholder="E-Mail" autocomplete="username" required>
      <input name="pw" type="password" placeholder="Passwort" autocomplete="current-password" required>
      <button class="primary">Anmelden</button>
      <p class="err" id="loginerr"></p>
    </form></div>`;
}

function viewModal() {
  const r = byId[ui.modal]; if (!r) return '';
  return `<div class="overlay" data-act="close"><div class="modal" data-stop>
    <button class="icon close" data-act="close" aria-label="Schließen">✕</button>
    <h2>${esc(r.name)}</h2><div class="tags">${tags(r)}</div>
    <p class="nutrirow">${nutri(r)} <small>pro Person</small></p>
    <h3>Zutaten <small>(${r.soup ? '4 Portionen = 2 Tage für 2 Personen' : 'für 2 Personen'})</small></h3>
    <ul class="ing">${r.ing.map(([n, q, u]) => `<li><span>${esc(n)}</span><span>${q != null ? formatQty(q, u) : 'nach Geschmack'}</span></li>`).join('')}
      <li><span>Salz, Pfeffer</span><span>nach Geschmack</span></li></ul>
    <h3>Zubereitung</h3><p class="steps">${esc(r.steps)}</p>
    <div class="mbtns">
      <button class="secondary ${isFav(r.id) ? 'on' : ''}" data-act="fav" data-id="${r.id}">★ ${isFav(r.id) ? 'Favorit' : 'Als Favorit'}</button>
      <button class="secondary" data-act="no" data-id="${r.id}">👎 ${isNo(r.id) ? 'Wieder erlauben' : 'Mögen wir nicht'}</button>
    </div></div></div>`;
}

function render() {
  const needLogin = store.configured && !store.user && store.status !== 'fehler';
  const views = { woche: viewWeek, einkauf: viewShop, rezepte: viewRecipes, einstellungen: viewSettings };
  const focus = document.activeElement?.dataset?.input; const pos = document.activeElement?.selectionStart;
  if (needLogin && store.status === 'verbinde') { $app.innerHTML = '<div class="login"><div class="logo">🍽️</div><p>Lade …</p></div>'; return; }
  $app.innerHTML = needLogin ? viewLogin() : `
    <main>${views[ui.view]()}</main>
    <nav class="tabs">${[['woche', '📅', 'Woche'], ['einkauf', '🛒', 'Einkauf'], ['rezepte', '📖', 'Rezepte'], ['einstellungen', '⚙️', 'Mehr']].map(([v, i, l]) =>
      `<button class="${ui.view === v ? 'on' : ''}" data-act="view" data-v="${v}"><span>${i}</span>${l}</button>`).join('')}</nav>
    ${ui.modal ? viewModal() : ''}
    ${store.status === 'fehler' && store.configured ? '<div class="banner">⚠ Keine Verbindung zum Server – Änderungen werden lokal gespeichert.</div>' : ''}`;
  $app.insertAdjacentHTML('beforeend', ui.toast ? `<div class="toast">${esc(ui.toast)}</div>` : '');
  if (focus) { const el = $app.querySelector(`[data-input="${focus}"]`); if (el) { el.focus(); el.setSelectionRange(pos, pos); } }
}

// ───────── Ereignisse ─────────
document.addEventListener('click', async e => {
  const el = e.target.closest('[data-act]');
  if (!el) return;
  if (el.dataset.act === 'close' && e.target.closest('[data-stop]') && !e.target.closest('.close')) return;
  const { act, id } = el.dataset;
  switch (act) {
    case 'view': ui.view = el.dataset.v; ui.modal = null; window.scrollTo(0, 0); break;
    case 'prev': ui.week = addDays(ui.week, -7); break;
    case 'next': ui.week = addDays(ui.week, 7); break;
    case 'today': ui.week = mondayOf(); break;
    case 'create': await createWeek(); break;
    case 'recreate': if (confirm('Ganze Woche neu erstellen? Der aktuelle Plan wird ersetzt.')) { delete store.state.weeks[ui.week]; await createWeek(true); } break;
    case 'reroll': await reroll(+el.dataset.i); break;
    case 'fav': await toggleFav(id); break;
    case 'no': await dislike(id); break;
    case 'open': ui.modal = id; break;
    case 'close': ui.modal = null; break;
    case 'check': await toggleCheck(el.dataset.key); break;
    case 'extra': { const w = week(); w.extra[+el.dataset.n].done = !w.extra[+el.dataset.n].done; await commit('week:' + ui.week); break; }
    case 'delextra': e.stopPropagation(); week().extra.splice(+el.dataset.n, 1); await commit('week:' + ui.week); break;
    case 'uncheck': if (confirm('Alle Häkchen entfernen?')) { const w = week(); w.checked = {}; (w.extra || []).forEach(x => x.done = false); await commit('week:' + ui.week); } break;
    case 'share': shareList(); break;
    case 'cat': ui.cat = el.dataset.cat; break;
    case 'pref': prefs()[el.dataset.key] = +el.dataset.v; await commit('prefs'); toast('Gilt für neu erstellte Wochen.'); break;
    case 'sync': await pull(); toast(store.status === 'online' ? 'Synchronisiert.' : 'Synchronisieren fehlgeschlagen.'); break;
    case 'logout': if (confirm('Abmelden?')) await logout(); break;
  }
  render();
});

document.addEventListener('input', e => {
  if (e.target.dataset.input === 'search') { ui.search = e.target.value; render(); }
});

document.addEventListener('submit', async e => {
  e.preventDefault();
  const f = e.target;
  if (f.dataset.form === 'extra') { await addExtra(f.t.value); render(); }
  if (f.dataset.form === 'login') {
    const btn = f.querySelector('button'); btn.disabled = true; btn.textContent = 'Anmelden …';
    try { await login(f.email.value.trim(), f.pw.value); render(); }
    catch (err) {
      btn.disabled = false; btn.textContent = 'Anmelden';
      document.getElementById('loginerr').textContent = /invalid/i.test(err.message) ? 'E-Mail oder Passwort falsch.' : 'Anmeldung fehlgeschlagen: ' + err.message;
    }
  }
});

// ───────── Update-Prüfung ─────────
// Ist online eine neuere Version, wird die Seite mit neuer Adresse geladen (umgeht den Zwischenspeicher).
const APP_VERSION = 4;
async function checkUpdate() {
  try {
    const { v } = await fetch('version.json?t=' + Date.now(), { cache: 'no-store' }).then(r => r.json());
    const urlV = new URLSearchParams(location.search).get('v');
    if (v !== APP_VERSION && String(v) !== urlV) location.replace(location.pathname + '?v=' + v);
  } catch { /* offline: nichts tun */ }
}
document.addEventListener('visibilitychange', () => { if (!document.hidden) checkUpdate(); });

store.onChange = render;
render();
initStore().then(render);
checkUpdate();
