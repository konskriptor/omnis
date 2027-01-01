import fs from 'node:fs/promises';
import path from 'node:path';
import { slugCalcul, TOATE } from '@/lib/calcule';
import { catalog } from '@/lib/date';
import { domenii } from '@/lib/domenii';
import { cale, T } from '@/lib/limba';
import { scule, trasee } from '@/lib/module';
// Ce intra in fiecare pachet offline si ce PDF ii corespunde. Pachetele in alta limba au id-ul cu limba in fata: en-natura
export async function liste(l = 'ro') {
  const t = T(l), u = (k, s) => cale(l, k, s), pre = l === 'ro' ? '' : l + '-', { categorii, ghiduri } = await catalog(l), S = await scule(l), X = await trasee(l);
  const pachete = domenii(categorii).map((d) => { const c = d.categorii.map((x) => x.slug), g = ghiduri.filter((x) => x.gata && c.includes(x.categorie)); return { id: pre + d.slug, sem: d.slug, nume: t(d.nume), icon: d.icon, lista: g.map((x) => ({ slug: x.slug, titlu: x.titlu, url: u('ghid', x.slug) })), urluri: [...c.map((x) => u('categorie', x)), ...g.map((x) => u('ghid', x.slug)), ...(d.slug === 'atelier' ? [u('scule'), ...S.map((x) => u('scula', x.slug))] : [])] }; });
  const pa = categorii.find((c) => c.ro === 'prim-ajutor')?.slug, urg = ghiduri.filter((g) => g.gata && g.categorie === pa).map((g) => u('ghid', g.slug));
  const baza = [...['acasa', 'cauta', 'urgente', 'colectia', 'offline', 'gradina', 'navigator', 'academia', 'calculatoare'].map((k) => u(k)), ...X.map((x) => u('traseu', x.slug)), ...TOATE.map((c) => u('calculator', slugCalcul(c, l))), ...urg];
  let pdf = []; try { pdf = JSON.parse(await fs.readFile(path.join(process.cwd(), 'content', 'pachete', l === 'ro' ? 'lista.json' : 'lista-' + l + '.json'), 'utf8')); } catch { /* inca nu sunt generate */ }
  return { pachete, baza: { id: pre + 'baza', urluri: baza }, pdf };
}
