import Link from 'next/link';
import Calendar from '@/components/Calendar';
import Lista from '@/components/Lista';
import Print from '@/components/Print';
import { catalog } from '@/lib/date';
import { calendar } from '@/lib/module';
export const metadata = { title: 'Calendarul grădinii', description: 'Când semeni, plantezi și recoltezi legumele în România, pe luni, pentru câmpie, deal și munte.', alternates: { canonical: '/gradina' } };
export default async function Gradina() {
  const { ghiduri } = await catalog();
  return (
    <section className="banda sus gradinap">
      <h1>Calendarul grădinii</h1>
      <p className="intro">Alegi zona și luna și vezi ce semeni, ce plantezi și ce culegi.</p>
      <Calendar culturi={await calendar()} />
      <div className="doua explic"><section><h2>Ține cont</h2><p>Datele sunt orientative. La câmpie poate îngheța și la sfârșit de aprilie, uneori chiar în mai. Urmărește prognoza și ține o folie la îndemână. Citește și plicul de semințe, pentru că soiurile diferă.</p></section><section><h2>Câte semințe?</h2><p><Link href="/calculatoare/seminte">Calculatorul de semințe</Link> îți spune câte plante încap pe suprafața ta.</p><p className="noprint"><Print /></p></section></div>
      <section className="surse"><h2>Surse</h2><ul><li><a href="https://www.fibl.org/fileadmin/documents/shop/1624-tomatelor.pdf" rel="noreferrer">FiBL – Tehnologia tomatelor, ediția pentru România</a></li><li><a href="https://www.hornbach.ro/proiecte/semanarea-si-cresterea-rasadurilor/" rel="noreferrer">Hornbach – Semănarea și creșterea răsadurilor</a></li><li><a href="https://hotnews.ro/?p=1955809" rel="noreferrer">HotNews, după datele ANM – Înghețul târziu de primăvară</a></li></ul><p>Sursele confirmă doar o parte. Restul perioadelor sunt scrise din cunoștințe generale, cu ajutorul AI.</p></section>
      <div className="altele noprint"><h2>Ghiduri de grădină</h2><Lista ghiduri={ghiduri.filter((g) => g.gata && g.categorie === 'gradinarit-si-agricultura')} /></div>
    </section>
  );
}
