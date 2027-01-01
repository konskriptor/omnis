import Link from 'next/link';
import Icon from '@/components/Icon';
import { scule } from '@/lib/module';
export const metadata = { title: 'Enciclopedia sculelor', description: 'Ce este fiecare sculă, la ce o folosești, cum o ții în mână, ce greșeli eviți și ce protecție porți.', alternates: { canonical: '/scule' } };
export default async function Scule() {
  const l = await scule();
  return (
    <section className="banda sus">
      <h1>Enciclopedia sculelor</h1>
      <p className="intro">{l.length} de scule, explicate pe înțeles: la ce sunt bune, cum le folosești și ce te ferești să faci cu ele.</p>
      <div className="grupuri">{[...new Set(l.map((x) => x.grup))].map((g) => (
        <section key={g}><h2>{g}</h2><ul className="sculeti">{l.filter((x) => x.grup === g).map((x) => <li key={x.slug}><Link href={'/scule/' + x.slug}><Icon name={x.icon} size={26} /><span><strong>{x.nume}</strong>{x.folos[0]}</span></Link></li>)}</ul></section>
      ))}</div>
    </section>
  );
}
