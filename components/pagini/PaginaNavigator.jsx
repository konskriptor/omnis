import Link from 'next/link';
import Lista from '@/components/Lista';
import Navigator from '@/components/Navigator';
import { catalog } from '@/lib/date';
import { cale, T } from '@/lib/limba';
import { meta } from '@/lib/pagina';
export const metaPaginaNavigator = (l) => meta(l, 'navigator', 'Navigator', 'Busolă, coordonate GPS, UTM, locuri salvate și ora la care apune soarele. Merge și fără internet.');
export default async function PaginaNavigator({ l }) {
  const t = T(l), { ghiduri, categorii } = await catalog(l), cat = categorii.find((c) => c.ro === 'orientare-si-navigatie')?.slug;
  return (
    <section className="banda sus">
      <h1>{t('Navigator')}</h1>
      <p className="intro">{t('Afli unde ești, în ce direcție mergi și cât mai ai lumină. Poziția rămâne pe dispozitivul tău. Nu te baza doar pe telefon: ia și harta.')}</p>
      <p className="nota noprint">{t('Ca să meargă și fără semnal,')} <Link href={cale(l, 'offline')}>{t('descarcă un pachet')}</Link> {t('înainte să pleci. Navigatorul vine odată cu el.')}</p>
      <Navigator />
      <div className="altele noprint"><h2>{t('Învață să te orientezi')}</h2><Lista l={l} ghiduri={ghiduri.filter((g) => g.gata && g.categorie === cat)} /></div>
    </section>
  );
}
