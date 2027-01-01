import { headers } from 'next/headers';
import Link from 'next/link';
import { configurat } from '@/lib/asistent';
import { adresaLocala } from '@/lib/arhive';
import Asistent from '@/components/Asistent';
export const metadata = { title: 'Asistent', robots: { index: false } };
export default async function Pagina({ searchParams }) {
  const h = await headers(), baza = h.get('cf-connecting-ip') ? null : adresaLocala(h.get('host')), v = (await searchParams).q;
  return (
    <section className="banda sus">
      <h1>Întreabă OMNIS</h1>
      <p className="intro">Pui întrebarea în română sau în engleză, iar asistentul caută în ghiduri și în biblioteca offline. Răspunde scurt și îți arată sursele.</p>
      {baza && configurat() ? <Asistent key={typeof v === 'string' ? v : ''} initial={typeof v === 'string' ? v.slice(0, 200) : ''} kiwix={baza} /> : <p className="nota">Asistentul este disponibil doar din rețeaua locală. Poți <Link href="/cauta">căuta în ghiduri</Link>.</p>}
    </section>
  );
}
