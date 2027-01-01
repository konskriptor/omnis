import Link from 'next/link';
import { notFound } from 'next/navigation';
import Calculator from '@/components/Calculator';
import Icon from '@/components/Icon';
import Lista from '@/components/Lista';
import { slugCalcul, TOATE } from '@/lib/calcule';
import { catalog } from '@/lib/date';
import { adrese, cale, T } from '@/lib/limba';
const gaseste = (l, slug) => TOATE.find((x) => slugCalcul(x, l) === slug);
export async function metaCalcul(l, slug) { const t = T(l), c = gaseste(l, slug); return c ? { title: t('Calculator') + ': ' + t(c.nume), description: t(c.scurt) + ' ' + t('Gratuit, în română, fără reclame.'), alternates: adrese(l, 'calculator', { ro: c.slug, en: c.en }) } : {}; }
export default async function Calcul({ l, slug }) {
  const t = T(l), c = gaseste(l, slug);
  if (!c) notFound();
  const legate = (await catalog(l)).ghiduri.filter((g) => g.gata && c.ghiduri?.includes(g.ro));
  return (
    <section className="banda sus">
      <p className="fir"><Link href={cale(l, 'acasa')}>{t('Acasă')}</Link> / <Link href={cale(l, 'calculatoare')}>{t('Calculatoare')}</Link></p>
      <h1>{t(c.nume)}</h1><p className="intro">{t(c.scurt)}</p>
      <Calculator key={slug} slug={c.slug} />
      {c.cum && <div className="doua explic"><section><h2>{t('Cum se calculează')}</h2><p>{t(c.cum)}</p></section><section><h2>{t('Ține cont')}</h2><p>{t(c.nota)}</p></section></div>}
      {legate.length > 0 && <div className="altele"><h2>{t('Ghiduri legate de calcul')}</h2><Lista l={l} ghiduri={legate} /></div>}
      <div className="altele noprint"><h2>{t('Alte calculatoare')}</h2><ul className="sculeti rand">{TOATE.filter((x) => x !== c).map((x) => <li key={x.slug}><Link href={cale(l, 'calculator', slugCalcul(x, l))}><Icon name={x.icon} size={22} /><span><strong>{t(x.nume)}</strong></span></Link></li>)}</ul></div>
    </section>
  );
}
