import { slugCalcul, TOATE } from '@/lib/calcule';
import { catalog, SITE_URL } from '@/lib/date';
import { cale } from '@/lib/limba';
import { scule, trasee } from '@/lib/module';
export const dynamic = 'force-dynamic';
// Fiecare pagina apare cu toate limbile in care exista
export default async function sitemap() {
  const b = SITE_URL(), L = ['ro', 'en'], ale = await Promise.all(L.map(async (l) => {
    const { categorii, ghiduri } = await catalog(l), x = (k, v) => v.map((y) => [k + y.ro, cale(l, k, y.slug)]);
    return new Map([...['acasa', 'cauta', 'urgente', 'calculatoare', 'scule', 'academia', 'gradina', 'navigator', 'offline', 'resurse', 'despre', 'contact', 'fotografii'].map((k) => [k, cale(l, k)]), ...x('categorie', categorii), ...x('calculator', TOATE.map((c) => ({ ro: c.slug, slug: slugCalcul(c, l) }))), ...x('scula', await scule(l)), ...x('traseu', await trasee(l)), ...x('ghid', ghiduri.filter((g) => g.gata))]);
  }));
  return L.flatMap((l, i) => [...ale[i]].map(([k, u]) => { const am = L.filter((_, j) => ale[j].has(k)), a = Object.fromEntries(am.map((x) => [x, b + ale[L.indexOf(x)].get(k)])); return { url: b + u, alternates: am.length > 1 ? { languages: { ...a, 'x-default': a.en || a.ro } } : undefined }; }));
}
