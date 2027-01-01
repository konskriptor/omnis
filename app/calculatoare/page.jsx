import Link from 'next/link';
import Icon from '@/components/Icon';
import { Convertor } from '@/components/Calculator';
import { CALCULE, CONVERTOR } from '@/lib/calcule';
export const metadata = { title: 'Calculatoare', description: 'Calculatoare gratuite: beton, vopsea, gresie, acoperiș, consum electric, baterii, panouri solare, cabluri, semințe, rezervoare, GPS și unități de măsură.', alternates: { canonical: '/calculatoare' } };
export default function Pagina() {
  return (
    <section className="banda sus">
      <h1>Calculatoare</h1>
      <p className="intro">Afli cât îți trebuie înainte să cumperi. Fiecare calculator îți arată și cum a ajuns la rezultat.</p>
      <div className="grupuri">{[...new Set(CALCULE.map((c) => c.grup))].map((g) => (
        <section key={g}><h2>{g}</h2><ul className="sculeti">{CALCULE.filter((c) => c.grup === g).map((c) => (
          <li key={c.slug}><Link href={'/calculatoare/' + c.slug}><Icon name={c.icon} size={26} /><span><strong>{c.nume}</strong>{c.scurt}</span></Link></li>
        ))}</ul></section>
      ))}</div>
      <section className="altele"><h2>{CONVERTOR.nume}</h2><Convertor /></section>
    </section>
  );
}
