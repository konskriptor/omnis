import fs from 'node:fs/promises';
import path from 'node:path';
const citeste = async (f) => { try { return JSON.parse(await fs.readFile(path.join(process.cwd(), 'content', f), 'utf8')); } catch (e) { if (e.code === 'ENOENT') return []; throw e; } };
export const scule = () => citeste('scule.json');
export const trasee = () => citeste('trasee.json');
export const calendar = () => citeste('calendar.json');
