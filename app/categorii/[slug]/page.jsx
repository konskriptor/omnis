import Link from 'next/link';
import { notFound } from 'next/navigation';
import { catalog } from '@/lib/date';
import Icon from '@/components/Icon';
import Lista from '@/components/Lista';
const gaseste = async (params) => { const { slug } = await params; const c = await catalog(); return { ...c, cat: c.categorii.find((k) => k.slug === slug) }; };
export async function generateMetadata({ params }) { const { cat } = await gaseste(params); return { title: cat?.nume }; }
export default async function Categorie({ params }) {
  const { cat, ghiduri } = await gaseste(params);
  if (!cat) notFound();
  return (
    <section className="banda sus">
      <p className="fir"><Link href="/">Acasă</Link> / <Link href="/#categorii">Categorii</Link></p>
      <div className="titlucat"><i><Icon name={cat.icon} size={40} /></i><div><h1>{cat.nume}</h1><p>{cat.descriere}</p></div></div>
      <Lista ghiduri={ghiduri.filter((g) => g.categorie === cat.slug).sort((a, b) => b.gata - a.gata)} />
    </section>
  );
}
