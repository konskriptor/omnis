import fs from 'node:fs/promises';
import path from 'node:path';
import { CALCULE, CONVERTOR } from '@/lib/calcule';
import { catalog } from '@/lib/date';
import { domenii } from '@/lib/domenii';
import { scule, trasee } from '@/lib/module';
// Ce intra in fiecare pachet offline si ce PDF ii corespunde
export async function liste() {
  const { categorii, ghiduri } = await catalog(), S = await scule(), T = await trasee();
  const pachete = domenii(categorii).map((d) => { const c = d.categorii.map((x) => x.slug), g = ghiduri.filter((x) => x.gata && c.includes(x.categorie)); return { id: d.slug, nume: d.nume, icon: d.icon, lista: g.map((x) => ({ slug: x.slug, titlu: x.titlu })), urluri: [...c.map((x) => '/categorii/' + x), ...g.map((x) => '/ghid/' + x.slug), ...(d.slug === 'atelier' ? ['/scule', ...S.map((x) => '/scule/' + x.slug)] : [])] }; });
  const urg = ghiduri.filter((g) => g.gata && g.categorie === 'prim-ajutor').map((g) => '/ghid/' + g.slug);
  const baza = ['/', '/cauta', '/urgente', '/colectia-mea', '/offline', '/gradina', '/navigator', '/academia', ...T.map((t) => '/academia/' + t.slug), '/calculatoare', ...[...CALCULE, CONVERTOR].map((c) => '/calculatoare/' + c.slug), ...urg];
  let pdf = []; try { pdf = JSON.parse(await fs.readFile(path.join(process.cwd(), 'content', 'pachete', 'lista.json'), 'utf8')); } catch { /* inca nu sunt generate */ }
  return { pachete, baza, pdf };
}
