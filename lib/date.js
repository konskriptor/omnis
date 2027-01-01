import fs from 'node:fs/promises';
import path from 'node:path';
import { parse } from 'yaml';

const DIR = path.join(process.cwd(), 'content');
export const SITE_URL = () => (process.env.SITE_URL || 'https://omnis.neuronul.ro').replace(/\/$/, '');

// Un subiect devine "gata" cand exista content/ghiduri/<slug>.yaml
async function catalogRo() {
  const c = JSON.parse(await fs.readFile(path.join(DIR, 'catalog.json'), 'utf8'));
  const gata = new Set((await fs.readdir(path.join(DIR, 'ghiduri'))).filter((f) => f.endsWith('.yaml')).map((f) => f.slice(0, -5)));
  const ghiduri = c.ghiduri.map((g) => ({ ...g, gata: gata.has(g.slug) }));
  const categorii = c.categorii.map((k) => {
    const ale = ghiduri.filter((g) => g.categorie === k.slug);
    return { ...k, total: ale.length, gata: ale.filter((g) => g.gata).length };
  });
  return { categorii, ghiduri };
}

async function ghidRo(slug) {
  if (!/^[a-z0-9-]+$/.test(slug)) return null;
  try {
    return parse(await fs.readFile(path.join(DIR, 'ghiduri', slug + '.yaml'), 'utf8'));
  } catch (e) {
    if (e.code === 'ENOENT') return null;
    throw e;
  }
}

// Traducerile: content/<limba>/ghiduri.json leaga slugul romanesc de cel tradus; ghidul netradus nu apare in limba aceea
const json = async (...f) => JSON.parse(await fs.readFile(path.join(DIR, ...f), 'utf8'));
export async function catalog(l = 'ro') {
  const c = await catalogRo();
  if (l === 'ro') return { categorii: c.categorii.map((x) => ({ ...x, ro: x.slug })), ghiduri: c.ghiduri.map((g) => ({ ...g, ro: g.slug })) };
  const [G, K] = await Promise.all([json(l, 'ghiduri.json'), json(l, 'categorii.json')]);
  const ghiduri = c.ghiduri.filter((g) => g.gata && G[g.slug]).map((g) => ({ ...g, ro: g.slug, ...G[g.slug], categorie: K[g.categorie].slug }));
  const categorii = c.categorii.map((k) => { const n = ghiduri.filter((g) => g.categorie === K[k.slug].slug).length; return { ...k, ro: k.slug, ...K[k.slug], total: n, gata: n }; }).filter((k) => k.gata);
  return { categorii, ghiduri };
}
// slugurile aceluiasi ghid sau categorie in toate limbile: { ro, en }
export async function inLimbi(fel, ro) { const x = (await json('en', fel + '.json'))[ro]; return { ro, ...(x && (fel === 'ghiduri' || (await catalog('en')).categorii.some((k) => k.ro === ro)) ? { en: x.slug } : {}) }; }
// Sursele, imaginile si filmul vin din ghidul romanesc; traducerea schimba doar textele
export async function ghid(ro, l = 'ro') {
  const d = await ghidRo(ro);
  if (!d || l === 'ro') return d;
  const t = parse(await fs.readFile(path.join(DIR, l, 'ghiduri', ro + '.yaml'), 'utf8'));
  // desenul cu texte traduse, daca exista
  const des = (f) => f && fs.access(path.join(DIR, 'media', l, f)).then(() => l + '/' + f, () => f);
  const svg = await des(d.imagine?.fisier), img = await Promise.all(d.pasi.map((p) => des(p.imagine)));
  const S = await json(l, 'surse.json'), nume = (x) => x?.map((s) => ({ ...s, nume: S[s.nume] || s.nume }));
  return { ...d, ...t, surse: nume(d.surse), maimult: nume(d.maimult), timpRo: d.timp, pasi: d.pasi.map((p, i) => ({ ...p, ...t.pasi[i], imagine: img[i], ro: p.text })), video: d.video && { ...d.video, text: t.video }, imagine: d.imagine && { ...d.imagine, ...t.imagine, fisier: svg } };
}
