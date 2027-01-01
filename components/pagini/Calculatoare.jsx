import Link from 'next/link';
import Icon from '@/components/Icon';
import { Convertor } from '@/components/Calculator';
import { CALCULE, CONVERTOR, slugCalcul } from '@/lib/calcule';
import { cale, T } from '@/lib/limba';
import { meta } from '@/lib/pagina';
export const metaCalculatoare = (l) => meta(l, 'calculatoare', 'Calculatoare', 'Calculatoare gratuite: beton, vopsea, gresie, acoperiș, consum electric, baterii, panouri solare, cabluri, semințe, rezervoare, GPS și unități de măsură.');
export default function Calculatoare({ l }) {
  const t = T(l);
  return (
    <section className="banda sus">
      <h1>{t('Calculatoare')}</h1>
      <p className="intro">{t('Afli cât îți trebuie înainte să cumperi. Fiecare calculator îți arată și cum a ajuns la rezultat.')}</p>
      <div className="grupuri">{[...new Set(CALCULE.map((c) => c.grup))].map((g) => (
        <section key={g}><h2>{t(g)}</h2><ul className="sculeti">{CALCULE.filter((c) => c.grup === g).map((c) => (
          <li key={c.slug}><Link href={cale(l, 'calculator', slugCalcul(c, l))}><Icon name={c.icon} size={26} /><span><strong>{t(c.nume)}</strong>{t(c.scurt)}</span></Link></li>
        ))}</ul></section>
      ))}</div>
      <section className="altele"><h2>{t(CONVERTOR.nume)}</h2><Convertor /></section>
    </section>
  );
}
