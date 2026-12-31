import fs from 'node:fs/promises';
import path from 'node:path';
export async function resurse(categorie) {
  const t = await fs.readFile(path.join(process.cwd(), 'content', 'resurse.tsv'), 'utf8');
  return t.split('\n').filter(Boolean).map((l) => {
    const [limbi, titlu, descriere, url, cat] = l.split('\t');
    return { limbi: limbi.split(','), titlu, descriere, url, categorii: cat.split(',') };
  }).filter((r) => !categorie || r.categorii.includes(categorie));
}
