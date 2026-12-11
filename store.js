// Datenhaltung: lokal (localStorage) + optional Supabase-Synchronisation
import { CONFIG } from './config.js?v=3';

const LS_STATE = 'essensplaner-state-v1';
const LS_PENDING = 'essensplaner-pending-v1';
const DEFAULT_PREFS = { fav: [], dislike: [], soupsPerWeek: 1, vegPerWeek: 1 };

export const store = {
  state: { prefs: { ...DEFAULT_PREFS }, weeks: {} },
  configured: !!(CONFIG.SUPABASE_URL && CONFIG.SUPABASE_ANON_KEY),
  client: null,
  user: null,
  status: 'lokal',          // lokal | verbinde | online | offline | fehler
  onChange: () => {},
};

const pending = new Set(JSON.parse(localStorage.getItem(LS_PENDING) || '[]'));
const savePending = () => localStorage.setItem(LS_PENDING, JSON.stringify([...pending]));

function loadLocal() {
  try {
    const s = JSON.parse(localStorage.getItem(LS_STATE) || 'null');
    if (s) store.state = { prefs: { ...DEFAULT_PREFS, ...s.prefs }, weeks: s.weeks || {} };
  } catch { /* defekte Daten ignorieren */ }
}
const saveLocal = () => localStorage.setItem(LS_STATE, JSON.stringify(store.state));

const dataFor = key => key === 'prefs' ? store.state.prefs : store.state.weeks[key.slice(5)];
function applyRow(row) {
  if (!row?.key) return;
  if (row.key === 'prefs') store.state.prefs = { ...DEFAULT_PREFS, ...row.data };
  else if (row.key.startsWith('week:')) {
    const wk = row.key.slice(5);
    if (row.data) store.state.weeks[wk] = row.data; else delete store.state.weeks[wk];
  }
}

function setStatus(s) { store.status = s; store.onChange(); }

export async function initStore() {
  loadLocal();
  if (!store.configured) return;
  setStatus('verbinde');
  try {
    const { createClient } = await import('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm');
    store.client = createClient(CONFIG.SUPABASE_URL, CONFIG.SUPABASE_ANON_KEY, {
      auth: { persistSession: true, autoRefreshToken: true, storageKey: 'essensplaner-auth' },
    });
    const { data } = await store.client.auth.getSession();
    store.user = data.session?.user || null;
    store.client.auth.onAuthStateChange((_e, session) => { store.user = session?.user || null; store.onChange(); });
    if (store.user) await startSync();
    else setStatus('offline');
  } catch (e) {
    console.error(e);
    setStatus('fehler');
  }
}

export async function login(email, password) {
  const { data, error } = await store.client.auth.signInWithPassword({ email, password });
  if (error) throw error;
  store.user = data.user;
  await startSync();
}

export async function logout() {
  await store.client?.auth.signOut();
  store.user = null;
  setStatus('offline');
}

let channel = null;
async function startSync() {
  await pull();
  if (!channel) {
    channel = store.client.channel('app_state_changes')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'app_state' }, p => {
        if (pending.has(p.new?.key)) return;    // eigene, noch nicht bestätigte Änderung hat Vorrang
        applyRow(p.eventType === 'DELETE' ? { key: p.old?.key, data: null } : p.new);
        saveLocal(); store.onChange();
      })
      .subscribe();
    // iPhone beendet Verbindungen im Hintergrund → beim Zurückkehren neu laden
    document.addEventListener('visibilitychange', () => { if (!document.hidden && store.user) pull(); });
    window.addEventListener('online', () => store.user && pull());
  }
}

export async function pull() {
  if (!store.client || !store.user) return;
  try {
    await flush();
    const { data, error } = await store.client.from('app_state').select('key,data');
    if (error) throw error;
    const remoteKeys = new Set();
    for (const row of data) { remoteKeys.add(row.key); if (!pending.has(row.key)) applyRow(row); }
    // Erstnutzung: lokal vorhandene Daten hochladen, die online noch fehlen
    const localKeys = ['prefs', ...Object.keys(store.state.weeks).map(w => 'week:' + w)];
    for (const k of localKeys) if (!remoteKeys.has(k)) pending.add(k);
    savePending(); saveLocal();
    await flush();
    setStatus('online');
  } catch (e) {
    console.error(e);
    setStatus(navigator.onLine ? 'fehler' : 'offline');
  }
}

async function flush() {
  if (!store.client || !store.user || !pending.size) return;
  const rows = [...pending].map(key => ({ key, data: dataFor(key) ?? null, updated_at: new Date().toISOString() }));
  const { error } = await store.client.from('app_state').upsert(rows);
  if (error) throw error;
  rows.forEach(r => pending.delete(r.key));
  savePending();
}

// Änderung speichern: key = 'prefs' oder 'week:YYYY-MM-DD'
export async function commit(...keys) {
  saveLocal();
  store.onChange();
  if (!store.configured) return;
  keys.forEach(k => pending.add(k));
  savePending();
  try { await flush(); if (store.user) setStatus('online'); }
  catch (e) { console.error(e); setStatus(navigator.onLine ? 'fehler' : 'offline'); }
}
