import { headers } from 'next/headers';
import Link from 'next/link';
import { adresaLocala } from '@/lib/arhive';
import { configurat } from '@/lib/asistent';
import { catalog } from '@/lib/date';
import { cauta } from '@/lib/text';
import Cautare from '@/components/Cautare';
import Lista from '@/components/Lista';
export const metadata = { title: 'Toate ghidurile' };
export default async function Cauta({ searchParams }) {
  const v = (await searchParams).q;
  const q = (Array.isArray(v) ? v[0] : v || '').slice(0, 100).trim();
  const h = await headers(), local = configurat() && !h.get('cf-connecting-ip') && adresaLocala(h.get('host'));
  const { categorii, ghiduri } = await catalog();
  const nume = Object.fromEntries(categorii.map((c) => [c.slug, c.nume]));
  const rez = q ? cauta(ghiduri, categorii, q) : [...ghiduri].sort((a, b) => b.gata - a.gata);
  return (
    <section className="banda sus">
      <h1>{q ? `Rezultate pentru „${q}”` : 'Toate ghidurile'}</h1>
      <Cautare key={q} ghiduri={ghiduri} categorii={categorii} initial={q} />
      {q && local && <p className="nota"><Link className="btn" href={'/asistent?q=' + encodeURIComponent(q)}>Întreabă asistentul despre asta</Link></p>}
      <p className="nota">{rez.length === 1 ? '1 subiect' : rez.length + ' subiecte'}</p>
      {rez.length ? <Lista ghiduri={rez} nume={nume} /> : <p>Încearcă un singur cuvânt, de exemplu „priză” sau „ulei”.</p>}
    </section>
  );
}
