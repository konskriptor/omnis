import { headers } from 'next/headers';
import Link from 'next/link';
import { adresaLocala } from '@/lib/arhive';
import { configurat } from '@/lib/asistent';
import { catalog } from '@/lib/date';
import { cauta } from '@/lib/text';
import { scule } from '@/lib/module';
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
  const unelte = q ? cauta((await scule()).map((s) => ({ slug: s.slug, titlu: s.nume, categorie: 's', gata: true })), [{ slug: 's', nume: '', descriere: '' }], q).slice(0, 6) : [];
  return (
    <section className="banda sus">
      <h1>{q ? `Rezultate pentru „${q}”` : 'Toate ghidurile'}</h1>
      <Cautare key={q} ghiduri={ghiduri} categorii={categorii} initial={q} />
      {q && local && <p className="nota"><Link className="btn" href={'/asistent?q=' + encodeURIComponent(q)}>Întreabă asistentul despre asta</Link></p>}
      {unelte.length > 0 && <p className="cuscule">În enciclopedia sculelor: {unelte.map((s, i) => <span key={s.slug}>{i > 0 && ', '}<Link href={'/scule/' + s.slug}>{s.titlu}</Link></span>)}</p>}
      <p className="nota">{rez.length === 1 ? '1 subiect' : rez.length + ' subiecte'}</p>
      {rez.length ? <Lista ghiduri={rez} nume={nume} /> : <p>Încearcă un singur cuvânt, de exemplu „priză” sau „ulei”.</p>}
    </section>
  );
}
