import Link from 'next/link';
import Fisiere from '@/components/Fisiere';
import Pachete from '@/components/Pachete';
import { SITE_URL } from '@/lib/date';
import { liste } from '@/lib/liste';
export const metadata = { title: 'Fără internet', description: 'Descarcă ghidurile ca fișiere PDF și le citești sau le printezi fără internet.', alternates: { canonical: '/offline' } };
export default async function Offline() {
  const { pachete, baza, pdf } = await liste();
  const fisiere = [...pdf.filter((f) => f.id === 'tot').map((f) => ({ ...f, nume: 'Tot OMNIS, într-un singur fișier', icon: 'globe' })), ...pachete.map((p) => ({ ...pdf.find((f) => f.id === p.id), nume: p.nume, icon: p.icon })).filter((f) => f.fisier)];
  return (
    <section className="banda sus">
      <h1>Ia OMNIS cu tine</h1>
      <p className="intro">Descarci un PDF și îl ai pe telefon, pe calculator sau pe un stick. Se deschide fără internet și se poate printa.</p>
      {fisiere.length > 0 && <Fisiere lista={fisiere} />}
      <details className="inapp" id="aplicatie">
        <summary>Salvează ghidurile în aplicația OMNIS</summary>
        <p className="nota">Aici nu primești un fișier. Ghidurile rămân în browserul acesta, cu pași de bifat, cronometru și calculatoare, și le deschizi din OMNIS fără internet.</p>
        <Pachete pachete={pachete} baza={baza} adresa={SITE_URL()} />
        <p className="nota">Pe iPhone pune întâi OMNIS pe ecranul principal (Distribuie, apoi „Adaugă pe ecranul principal”) și descarcă pachetele de acolo. Pașii bifați rămân în <Link href="/colectia-mea">colecția ta</Link>.</p>
      </details>
    </section>
  );
}
