import useLocalStorage from '../hooks/useLocalStorage';
import { useApp } from '../app/ctx';
import { SEEDS } from '../data/seed';

const GLOBAL = ['orgs', 'pusers', 'plans', 'logs'];
/** Per-organization persisted collection with CRUD. Platform data is global. */
export function useCollection(name) {
  const { user } = useApp();
  const scope = GLOBAL.includes(name) ? 'platform' : user?.org || 'demo';
  const [rows, setRows] = useLocalStorage(`frai.${scope}.${name}`, SEEDS[name]);
  const nextId = (p) => Math.max(0, ...p.map((x) => x.id)) + 1;
  return {
    rows,
    add: (r) => setRows((p) => [{ ...r, id: nextId(p) }, ...p]),
    update: (id, patch) => setRows((p) => p.map((x) => (x.id === id ? { ...x, ...patch } : x))),
    remove: (id) => setRows((p) => p.filter((x) => x.id !== id)),
    reset: () => setRows(SEEDS[name]),
  };
}
export const log = (who, what) => {
  try {
    const k = 'frai.platform.logs';
    const cur = JSON.parse(localStorage.getItem(k) || 'null') || SEEDS.logs;
    localStorage.setItem(k, JSON.stringify([{ id: Date.now(), at: new Date().toISOString().slice(0, 16).replace('T', ' '), who, what }, ...cur].slice(0, 100)));
  } catch { /* ignore */ }
};
