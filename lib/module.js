import fs from 'node:fs/promises';
import path from 'node:path';
const citeste = async (f) => { try { return JSON.parse(await fs.readFile(path.join(process.cwd(), 'content', f), 'utf8')); } catch (e) { if (e.code === 'ENOENT') return []; throw e; } };
export const scule = () => citeste('scule.json');
export const trasee = () => citeste('trasee.json');
export const calendar = () => citeste('calendar.json');
// Pozele, cu autor si licenta: content/poze.json, scris de scripts/poze.py. Cheia e „ghid/<slug>”, „ghid/<slug>#<pas>” sau „scule/<slug>”.
export const poze = async () => { const p = await citeste('poze.json'); return Array.isArray(p) ? {} : p; };
