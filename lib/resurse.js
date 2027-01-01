import fs from 'node:fs/promises';
import path from 'node:path';
// in alta limba descrierile vin din content/<limba>/resurse.json, dupa adresa; primele sunt site-urile in limba cititorului
export async function resurse(categorie, l = 'ro') {
  const d = l === 'ro' ? {} : JSON.parse(await fs.readFile(path.join(process.cwd(), 'content', l, 'resurse.json'), 'utf8'));
  const t = await fs.readFile(path.join(process.cwd(), 'content', 'resurse.tsv'), 'utf8');
  const R = t.split('\n').filter(Boolean).map((rand) => {
    const [limbi, titlu, descriere, url, cat] = rand.split('\t');
    return { limbi: limbi.split(','), titlu, descriere, url, categorii: cat.split(','), ...d[url] };
  }).filter((r) => !categorie || r.categorii.includes(categorie));
  return l === 'ro' ? R : R.sort((a, b) => b.limbi.includes(l) - a.limbi.includes(l));
}
