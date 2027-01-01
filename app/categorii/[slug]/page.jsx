import Link from 'next/link';
import { notFound } from 'next/navigation';
import { catalog } from '@/lib/date';
import { DOMENII } from '@/lib/domenii';
import Icon from '@/components/Icon';
import Lista from '@/components/Lista';
import Resurse from '@/components/Resurse';
import { resurse } from '@/lib/resurse';
const gaseste = async (params) => { const { slug } = await params; const c = await catalog(); return { ...c, cat: c.categorii.find((k) => k.slug === slug) }; };
export async function generateMetadata({ params }) { const { cat } = await gaseste(params); return { title: cat?.nume, description: cat && cat.nume + ': ' + cat.descriere, alternates: cat && { canonical: '/categorii/' + cat.slug } }; }
export default async function Categorie({ params }) {
  const { cat, ghiduri } = await gaseste(params);
  if (!cat) notFound();
  const res = await resurse(cat.slug);
  return (
    <section className="banda sus">
      <p className="fir"><Link href="/">Acasă</Link> / <Link href="/#categorii">Categorii</Link></p>
      <div className="titlucat"><i className={'sem ' + (DOMENII.find((d) => d.categorii.includes(cat.slug))?.slug || 'viata')}><Icon name={cat.icon} size={40} /></i><div><h1>{cat.nume}</h1><p>{cat.descriere}</p></div></div>
      <Lista ghiduri={ghiduri.filter((g) => g.categorie === cat.slug).sort((a, b) => b.gata - a.gata)} />
      {res.length > 0 && <div className="altele"><h2>Resurse în română și în alte limbi</h2><Resurse lista={res} /></div>}
    </section>
  );
}
