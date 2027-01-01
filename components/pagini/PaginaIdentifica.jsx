import { headers } from 'next/headers';
import Link from 'next/link';
import Identifica from '@/components/Identifica';
import { adresaLocala } from '@/lib/arhive';
import { configurat } from '@/lib/asistent';
import { cale, T } from '@/lib/limba';
import { meta } from '@/lib/pagina';
export const metaPaginaIdentifica = (l) => ({ ...meta(l, 'identifica', 'Identifică'), robots: { index: false } });
export default async function PaginaIdentifica({ l }) {
  const t = T(l), h = await headers(), baza = h.get('cf-connecting-ip') ? null : adresaLocala(h.get('host'));
  return (
    <section className="banda sus">
      <h1>{t('Ce e piesa asta?')}</h1>
      <p className="intro">{t('Fotografiezi o sculă, un șurub sau o piesă și afli cum se numește, la ce folosește și ce ghid te ajută.')}</p>
      {baza && configurat() ? <Identifica kiwix={baza} /> : <p className="nota">{t('Identificarea merge doar din rețeaua locală, pentru că pozele le citește un server de acasă. Aici poți căuta scula în')} <Link href={cale(l, 'scule')}>{t('enciclopedia sculelor')}</Link>.</p>}
      <p className="nota">{t('Nu recunoaște plante, ciuperci, animale, mâncare sau medicamente. E o alegere, nu o lipsă: acolo o greșeală poate ucide.')}</p>
    </section>
  );
}
