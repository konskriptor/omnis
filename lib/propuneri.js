import fs from 'node:fs/promises';
import path from 'node:path';
const DIR = path.join(process.cwd(), 'date');
const FIS = path.join(DIR, 'propuneri.jsonl');
const PASTRARE = 365 * 864e5; // politica de confidentialitate promite cel mult 12 luni
let rand = Promise.resolve();
const peRand = (f) => (rand = rand.then(f, f));
let ultimaCuratare = 0;

async function curata() {
  let t;
  try { t = await fs.readFile(FIS, 'utf8'); } catch (e) { if (e.code === 'ENOENT') return; throw e; }
  const linii = t.split('\n').filter(Boolean);
  const bune = linii.filter((l) => { try { return Date.now() - Date.parse(JSON.parse(l).data) < PASTRARE; } catch { return true; } });
  if (bune.length === linii.length) return;
  await fs.writeFile(FIS + '.nou', bune.map((l) => l + '\n').join(''), { mode: 0o600 });
  await fs.rename(FIS + '.nou', FIS);
}
// apelata de verificarea de sanatate, la 30 de secunde; lucreaza o data pe zi
export function curatareZilnica() {
  if (Date.now() - ultimaCuratare < 864e5) return;
  ultimaCuratare = Date.now();
  peRand(curata).catch((e) => { ultimaCuratare = 0; console.error('curatare propuneri:', e.message); });
}
export const salveaza = (p) => peRand(() => fs.appendFile(FIS, JSON.stringify({ data: new Date().toISOString(), ...p }) + '\n', { mode: 0o600 }));

const incercari = new Map();
let zi = '', total = 0;
export function permis(ip) {
  const acum = Date.now(), azi = new Date().toISOString().slice(0, 10);
  if (azi !== zi) { zi = azi; total = 0; }
  for (const [k, v] of incercari) if (acum - v[0] > 36e5) incercari.delete(k);
  const v = incercari.get(ip) || [acum, 0];
  if (v[1] >= 5 || total >= 200) return false;
  v[1]++; total++; incercari.set(ip, v);
  return true;
}
