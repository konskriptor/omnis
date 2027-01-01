import Link from 'next/link';
import Icon from '@/components/Icon';
import { cale, T } from '@/lib/limba';
import { meta } from '@/lib/pagina';
import { poze, scule } from '@/lib/module';
export const metaScule = (l) => meta(l, 'scule', 'Enciclopedia sculelor', 'Ce este fiecare sculă, la ce o folosești, cum o ții în mână, ce greșeli eviți și ce protecție porți.');
export default async function Scule({ l }) {
  const t = T(l), S = await scule(l), P = await poze();
  return (
    <section className="banda sus">
      <h1>{t('Enciclopedia sculelor')}</h1>
      <p className="intro">{t('{n} de scule, explicate pe înțeles: la ce sunt bune, cum le folosești și ce te ferești să faci cu ele.', { n: S.length })}</p>
      <div className="grupuri">{[...new Set(S.map((x) => x.grup))].map((g) => (
        <section key={g}><h2>{g}</h2><ul className="sculeti">{S.filter((x) => x.grup === g).map((x) => <li key={x.slug}><Link href={cale(l, 'scula', x.slug)}>{P['scule/' + x.ro] ? <img className="minipoza" src={'/media/' + P['scule/' + x.ro].f} width="84" height="64" alt="" loading="lazy" /> : <i className="minipoza"><Icon name={x.icon} size={28} /></i>}<span><strong>{x.nume}</strong>{x.folos[0]}</span></Link></li>)}</ul></section>
      ))}</div>
    </section>
  );
}
