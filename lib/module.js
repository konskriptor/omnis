import fs from 'node:fs/promises';
import path from 'node:path';
const citeste = async (f) => { try { return JSON.parse(await fs.readFile(path.join(process.cwd(), 'content', f), 'utf8')); } catch (e) { if (e.code === 'ENOENT') return []; throw e; } };
// In alta limba se schimba doar textele, din content/<limba>/; `ro` ramane cheia comuna pentru poze, ghiduri si progres
const obiect = async (f) => { const x = await citeste(f); return Array.isArray(x) ? {} : x; };
const tradus = async (f, l, uneste = (x, t, S) => ({ ...x, ...t, surse: x.surse?.map((s) => ({ ...s, nume: S[s.nume] || s.nume })) })) => { const L = (await citeste(f)).map((x) => ({ ...x, ro: x.slug })); if (l === 'ro') return L; const t = await obiect(l + '/' + f), S = await obiect(l + '/surse.json'); return L.filter((x) => t[x.ro]).map((x) => uneste(x, t[x.ro], S)); };
export const scule = (l = 'ro') => tradus('scule.json', l);
export const trasee = (l = 'ro') => tradus('trasee.json', l, (x, t) => ({ ...x, ...t, module: x.module.map((m, i) => ({ ...m, nume: t.module[i] })) }));
// slugurile aceleiasi scule sau ale aceluiasi traseu in toate limbile: { ro, en }
export const sluguri = async (citeste, ro) => ({ ro, en: (await citeste('en')).find((x) => x.ro === ro)?.slug });
export const surse = (l) => obiect(l + '/surse.json');
export const calendar = async (l = 'ro') => { const C = await citeste('calendar.json'); if (l === 'ro') return C; const t = await citeste(l + '/calendar.json'); return C.map((x) => ({ ...x, nume: t[x.nume] || x.nume })); };
// Pozele, cu autor si licenta: content/poze.json, scris de scripts/poze.py. Cheia e „ghid/<slug>”, „ghid/<slug>#<pas>” sau „scule/<slug>”.
export const poze = async () => { const p = await citeste('poze.json'); return Array.isArray(p) ? {} : p; };
