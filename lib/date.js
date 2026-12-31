import fs from 'node:fs/promises';
import path from 'node:path';
import { parse } from 'yaml';

const DIR = path.join(process.cwd(), 'content');
export const SITE_URL = () => (process.env.SITE_URL || 'https://omnis.neuronul.ro').replace(/\/$/, '');

// Un subiect devine "gata" cand exista content/ghiduri/<slug>.yaml
export async function catalog() {
  const c = JSON.parse(await fs.readFile(path.join(DIR, 'catalog.json'), 'utf8'));
  const gata = new Set((await fs.readdir(path.join(DIR, 'ghiduri'))).filter((f) => f.endsWith('.yaml')).map((f) => f.slice(0, -5)));
  const ghiduri = c.ghiduri.map((g) => ({ ...g, gata: gata.has(g.slug) }));
  const categorii = c.categorii.map((k) => {
    const ale = ghiduri.filter((g) => g.categorie === k.slug);
    return { ...k, total: ale.length, gata: ale.filter((g) => g.gata).length };
  });
  return { categorii, ghiduri };
}

export async function ghid(slug) {
  if (!/^[a-z0-9-]+$/.test(slug)) return null;
  try {
    return parse(await fs.readFile(path.join(DIR, 'ghiduri', slug + '.yaml'), 'utf8'));
  } catch (e) {
    if (e.code === 'ENOENT') return null;
    throw e;
  }
}
