import { CALCULE, CONVERTOR } from '@/lib/calcule';
import { catalog, SITE_URL } from '@/lib/date';
import { scule, trasee } from '@/lib/module';
export const dynamic = 'force-dynamic';
export default async function sitemap() {
  const { categorii, ghiduri } = await catalog(), b = SITE_URL(), S = await scule(), T = await trasee();
  return ['/', '/cauta', '/calculatoare', '/scule', '/academia', '/gradina', '/navigator', ...S.map((x) => '/scule/' + x.slug), ...T.map((x) => '/academia/' + x.slug), '/urgente', '/offline', '/resurse', '/despre', '/contact', ...categorii.map((c) => '/categorii/' + c.slug), ...[...CALCULE, CONVERTOR].map((c) => '/calculatoare/' + c.slug), ...ghiduri.filter((g) => g.gata).map((g) => '/ghid/' + g.slug)].map((u) => ({ url: b + u }));
}
