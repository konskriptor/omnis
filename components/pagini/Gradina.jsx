import Link from 'next/link';
import Calendar from '@/components/Calendar';
import Lista from '@/components/Lista';
import Print from '@/components/Print';
import { CALCULE, slugCalcul } from '@/lib/calcule';
import { catalog } from '@/lib/date';
import { cale, T } from '@/lib/limba';
import { calendar, surse } from '@/lib/module';
import { meta } from '@/lib/pagina';
export const metaGradina = (l) => meta(l, 'gradina', 'Calendarul grădinii', 'Când semeni, plantezi și recoltezi legumele în România, pe luni, pentru câmpie, deal și munte.');
const SURSE = [['FiBL – Tehnologia tomatelor, ediția pentru România', 'https://www.fibl.org/fileadmin/documents/shop/1624-tomatelor.pdf'], ['Hornbach – Semănarea și creșterea răsadurilor', 'https://www.hornbach.ro/proiecte/semanarea-si-cresterea-rasadurilor/'], ['HotNews, după datele ANM – Înghețul târziu de primăvară', 'https://hotnews.ro/?p=1955809']];
export default async function Gradina({ l }) {
  const t = T(l), S = l === 'ro' ? {} : await surse(l), { ghiduri, categorii } = await catalog(l), cat = categorii.find((c) => c.ro === 'gradinarit-si-agricultura')?.slug;
  return (
    <section className="banda sus gradinap">
      <h1>{t('Calendarul grădinii')}</h1>
      <p className="intro">{t('Alegi zona și luna și vezi ce semeni, ce plantezi și ce culegi.')}</p>
      <Calendar culturi={await calendar(l)} />
      <div className="doua explic"><section><h2>{t('Ține cont')}</h2><p>{t('Datele sunt orientative. La câmpie poate îngheța și la sfârșit de aprilie, uneori chiar în mai. Urmărește prognoza și ține o folie la îndemână. Citește și plicul de semințe, pentru că soiurile diferă.')}</p></section><section><h2>{t('Câte semințe?')}</h2><p><Link href={cale(l, 'calculator', slugCalcul(CALCULE.find((c) => c.slug === 'seminte'), l))}>{t('Calculatorul de semințe')}</Link> {t('îți spune câte plante încap pe suprafața ta.')}</p><p className="noprint"><Print /></p></section></div>
      <section className="surse"><h2>{t('Surse')}</h2><ul>{SURSE.map(([n, u]) => <li key={u}><a href={u} rel="noreferrer">{S[n] || n}</a></li>)}</ul><p>{t('Sursele confirmă doar o parte. Restul perioadelor sunt scrise din cunoștințe generale, cu ajutorul AI.')}</p></section>
      <div className="altele noprint"><h2>{t('Ghiduri de grădină')}</h2><Lista l={l} ghiduri={ghiduri.filter((g) => g.gata && g.categorie === cat)} /></div>
    </section>
  );
}
