import Link from 'next/link';
import Fisiere from '@/components/Fisiere';
import Pachete from '@/components/Pachete';
import { SITE_URL } from '@/lib/date';
import { cale, T } from '@/lib/limba';
import { liste } from '@/lib/liste';
import { meta } from '@/lib/pagina';
export const metaOffline = (l) => meta(l, 'offline', 'Fără internet', 'Descarcă ghidurile ca fișiere PDF și le citești sau le printezi fără internet.');
export default async function Offline({ l }) {
  const t = T(l), { pachete, baza, pdf } = await liste(l);
  const fisiere = [...pdf.filter((f) => f.id === 'tot').map((f) => ({ ...f, nume: t('Tot OMNIS, într-un singur fișier'), icon: 'globe' })), ...pachete.map((p) => ({ ...pdf.find((f) => f.id === p.sem), nume: p.nume, icon: p.icon })).filter((f) => f.fisier)];
  return (
    <section className="banda sus">
      <h1>{t('Ia OMNIS cu tine')}</h1>
      <p className="intro">{t('Descarci un PDF și îl ai pe telefon, pe calculator sau pe un stick. Se deschide fără internet și se poate printa.')}</p>
      {fisiere.length > 0 && <Fisiere lista={fisiere} />}
      <details className="inapp" id="aplicatie">
        <summary>{t('Salvează ghidurile în aplicația OMNIS')}</summary>
        <p className="nota">{t('Aici nu primești un fișier. Ghidurile rămân în browserul acesta, cu pași de bifat, cronometru și calculatoare, și le deschizi din OMNIS fără internet.')}</p>
        <Pachete pachete={pachete} baza={baza} adresa={SITE_URL()} />
        <p className="nota">{t('Pe iPhone pune întâi OMNIS pe ecranul principal (Distribuie, apoi „Adaugă pe ecranul principal”) și descarcă pachetele de acolo. Pașii bifați rămân în')} <Link href={cale(l, 'colectia')}>{t('colecția ta')}</Link>.</p>
      </details>
    </section>
  );
}
