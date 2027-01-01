import Link from 'next/link';
import { notFound } from 'next/navigation';
import Calculator from '@/components/Calculator';
import Icon from '@/components/Icon';
import Lista from '@/components/Lista';
import { CALCULE, CONVERTOR } from '@/lib/calcule';
import { catalog } from '@/lib/date';
const TOATE = [...CALCULE, CONVERTOR];
export async function generateMetadata({ params }) { const { slug } = await params, c = TOATE.find((x) => x.slug === slug); return c ? { title: 'Calculator: ' + c.nume, description: c.scurt + ' Gratuit, în română, fără reclame.', alternates: { canonical: '/calculatoare/' + slug } } : {}; }
export default async function Pagina({ params }) {
  const { slug } = await params, c = TOATE.find((x) => x.slug === slug);
  if (!c) notFound();
  const legate = (await catalog()).ghiduri.filter((g) => g.gata && c.ghiduri?.includes(g.slug));
  return (
    <section className="banda sus">
      <p className="fir"><Link href="/">Acasă</Link> / <Link href="/calculatoare">Calculatoare</Link></p>
      <h1>{c.nume}</h1><p className="intro">{c.scurt}</p>
      <Calculator key={slug} slug={slug} />
      {c.cum && <div className="doua explic"><section><h2>Cum se calculează</h2><p>{c.cum}</p></section><section><h2>Ține cont</h2><p>{c.nota}</p></section></div>}
      {legate.length > 0 && <div className="altele"><h2>Ghiduri legate de calcul</h2><Lista ghiduri={legate} /></div>}
      <div className="altele noprint"><h2>Alte calculatoare</h2><ul className="sculeti rand">{TOATE.filter((x) => x.slug !== slug).map((x) => <li key={x.slug}><Link href={'/calculatoare/' + x.slug}><Icon name={x.icon} size={22} /><span><strong>{x.nume}</strong></span></Link></li>)}</ul></div>
    </section>
  );
}
