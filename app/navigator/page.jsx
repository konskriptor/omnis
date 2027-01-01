import Link from 'next/link';
import Lista from '@/components/Lista';
import Navigator from '@/components/Navigator';
import { catalog } from '@/lib/date';
export const metadata = { title: 'Navigator', description: 'Busolă, coordonate GPS, UTM, locuri salvate și ora la care apune soarele. Merge și fără internet.', alternates: { canonical: '/navigator' } };
export default async function Pagina() {
  const { ghiduri } = await catalog();
  return (
    <section className="banda sus">
      <h1>Navigator</h1>
      <p className="intro">Afli unde ești, în ce direcție mergi și cât mai ai lumină. Poziția rămâne pe dispozitivul tău. Nu te baza doar pe telefon: ia și harta.</p>
      <p className="nota noprint">Ca să meargă și fără semnal, <Link href="/offline">descarcă un pachet</Link> înainte să pleci. Navigatorul vine odată cu el.</p>
      <Navigator />
      <div className="altele noprint"><h2>Învață să te orientezi</h2><Lista ghiduri={ghiduri.filter((g) => g.gata && g.categorie === 'orientare-si-navigatie')} /></div>
    </section>
  );
}
