import fs from 'node:fs/promises';
import path from 'node:path';
export async function arhive() {
  const t = await fs.readFile(path.join(process.cwd(), 'content', 'arhive.tsv'), 'utf8');
  let am = new Set();
  try { am = new Set(await fs.readdir(path.join(process.cwd(), 'arhive'))); } catch { /* folderul nu exista inca */ }
  return t.split('\n').filter(Boolean).map((l) => {
    const [grup, mb, cale, titlu, descriere] = l.split('\t');
    const fisier = cale.split('/').pop();
    return { grup, mb: Number(mb), titlu, descriere, nume: fisier.replace(/\.zim$/, ''), gata: am.has(fisier) };
  });
}
// Biblioteca Kiwix e doar pentru reteaua locala
export function adresaLocala(host) {
  const h = (host || '').replace(/:\d+$/, '');
  return /^(10\.|127\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)[\d.]+$/.test(h) || h === 'localhost' ? 'http://' + h + ':3401' : null;
}
