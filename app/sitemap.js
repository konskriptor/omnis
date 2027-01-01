import { CALCULE, CONVERTOR } from '@/lib/calcule';
import { cale } from '@/lib/limba';
import { catalog, SITE_URL } from '@/lib/date';
import { scule, trasee } from '@/lib/module';
export const dynamic = 'force-dynamic';
export default async function sitemap() {
  const { categorii, ghiduri } = await catalog(), b = SITE_URL(), S = await scule(), T = await trasee();
  const ro = ['/', '/cauta', '/calculatoare', '/scule', '/academia', '/gradina', '/navigator', ...S.map((x) => '/scule/' + x.slug), ...T.map((x) => '/academia/' + x.slug), '/urgente', '/offline', '/resurse', '/despre', '/contact', '/fotografii', ...categorii.map((c) => '/categorii/' + c.slug), ...[...CALCULE, CONVERTOR].map((c) => '/calculatoare/' + c.slug), ...ghiduri.filter((g) => g.gata).map((g) => '/ghid/' + g.slug)];
  const en = await catalog('en'), per = [...['acasa', 'cauta', 'urgente', 'contact', 'despre', 'fotografii', 'scule', 'academia'].map((k) => [cale('ro', k), cale('en', k)]), ...en.categorii.map((c) => [cale('ro', 'categorie', c.ro), cale('en', 'categorie', c.slug)]), ...en.ghiduri.map((g) => [cale('ro', 'ghid', g.ro), cale('en', 'ghid', g.slug)]), ...(await scule('en')).map((x) => [cale('ro', 'scula', x.ro), cale('en', 'scula', x.slug)]), ...(await trasee('en')).map((x) => [cale('ro', 'traseu', x.ro), cale('en', 'traseu', x.slug)])];
  const limbi = new Map(per.flatMap(([r, e]) => { const a = { languages: { ro: b + r, en: b + e, 'x-default': b + e } }; return [[r, a], [e, a]]; }));
  return [...ro, ...per.map((x) => x[1])].map((u) => ({ url: b + u, alternates: limbi.get(u) }));
}
