import fs from 'node:fs/promises';
import path from 'node:path';
const citeste = async (f) => { try { return JSON.parse(await fs.readFile(path.join(process.cwd(), 'content', f), 'utf8')); } catch (e) { if (e.code === 'ENOENT') return []; throw e; } };
// In alta limba se schimba doar textele, din content/<limba>/; `ro` ramane cheia comuna pentru poze, ghiduri si progres
const tradus = async (f, l, uneste = (x, t) => ({ ...x, ...t })) => { const L = (await citeste(f)).map((x) => ({ ...x, ro: x.slug })); if (l === 'ro') return L; const t = await citeste(l + '/' + f); return L.filter((x) => t[x.ro]).map((x) => uneste(x, t[x.ro])); };
export const scule = (l = 'ro') => tradus('scule.json', l);
export const trasee = (l = 'ro') => tradus('trasee.json', l, (x, t) => ({ ...x, ...t, module: x.module.map((m, i) => ({ ...m, nume: t.module[i] })) }));
// slugurile aceleiasi scule sau ale aceluiasi traseu in toate limbile: { ro, en }
export const sluguri = async (citeste, ro) => ({ ro, en: (await citeste('en')).find((x) => x.ro === ro)?.slug });
export const calendar = () => citeste('calendar.json');
// Pozele, cu autor si licenta: content/poze.json, scris de scripts/poze.py. Cheia e „ghid/<slug>”, „ghid/<slug>#<pas>” sau „scule/<slug>”.
export const poze = async () => { const p = await citeste('poze.json'); return Array.isArray(p) ? {} : p; };
