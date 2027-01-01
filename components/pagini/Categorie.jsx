import Link from 'next/link';
import { notFound } from 'next/navigation';
import { adrese, cale, T } from '@/lib/limba';
import { catalog, inLimbi } from '@/lib/date';
import { DOMENII } from '@/lib/domenii';
import Icon from '@/components/Icon';
import Lista from '@/components/Lista';
import Resurse from '@/components/Resurse';
import { resurse } from '@/lib/resurse';
export async function metaCategorie(l, slug) { const k = (await catalog(l)).categorii.find((x) => x.slug === slug); return k ? { title: k.nume, description: k.nume + ': ' + k.descriere, alternates: adrese(l, 'categorie', await inLimbi('categorii', k.ro)) } : {}; }
export default async function Categorie({ l, slug }) {
  const t = T(l), { categorii, ghiduri } = await catalog(l), cat = categorii.find((k) => k.slug === slug);
  if (!cat) notFound();
  const res = l === 'ro' ? await resurse(cat.slug) : [];
  return (
    <section className="banda sus">
      <p className="fir"><Link href={cale(l, 'acasa')}>{t('Acasă')}</Link> / <Link href={cale(l, 'acasa', '#categorii')}>{t('Categorii')}</Link></p>
      <div className="titlucat"><i className={'sem ' + (DOMENII.find((d) => d.categorii.includes(cat.ro))?.slug || 'viata')}><Icon name={cat.icon} size={40} /></i><div><h1>{cat.nume}</h1><p>{cat.descriere}</p></div></div>
      <Lista l={l} ghiduri={ghiduri.filter((g) => g.categorie === cat.slug).sort((a, b) => b.gata - a.gata)} />
      {res.length > 0 && <div className="altele"><h2>Resurse în română și în alte limbi</h2><Resurse lista={res} /></div>}
    </section>
  );
}
