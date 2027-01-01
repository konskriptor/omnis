import { headers } from 'next/headers';
import Link from 'next/link';
import { adresaLocala } from '@/lib/arhive';
import { configurat } from '@/lib/asistent';
import { catalog } from '@/lib/date';
import { cauta } from '@/lib/text';
import { scule } from '@/lib/module';
import { cale, T } from '@/lib/limba';
import Cautare from '@/components/Cautare';
import Lista from '@/components/Lista';
export default async function Cauta({ l, searchParams }) {
  const t = T(l);
  const v = (await searchParams).q;
  const q = (Array.isArray(v) ? v[0] : v || '').slice(0, 100).trim();
  const h = await headers(), local = l === 'ro' && configurat() && !h.get('cf-connecting-ip') && adresaLocala(h.get('host'));
  const { categorii, ghiduri } = await catalog(l);
  const nume = Object.fromEntries(categorii.map((c) => [c.slug, c.nume]));
  const rez = q ? cauta(ghiduri, categorii, q) : [...ghiduri].sort((a, b) => b.gata - a.gata);
  const unelte = q ? cauta((await scule(l)).map((s) => ({ slug: s.slug, titlu: s.nume, categorie: 's', gata: true })), [{ slug: 's', nume: '', descriere: '' }], q).slice(0, 6) : [];
  return (
    <section className="banda sus">
      <h1>{q ? t('Rezultate pentru „{q}”', { q }) : t('Toate ghidurile')}</h1>
      <Cautare key={q} ghiduri={ghiduri} categorii={categorii} initial={q} />
      {q && local && <p className="nota"><Link className="btn" href={'/asistent?q=' + encodeURIComponent(q)}>Întreabă asistentul despre asta</Link></p>}
      {unelte.length > 0 && <p className="cuscule">{t('În enciclopedia sculelor')}: {unelte.map((s, i) => <span key={s.slug}>{i > 0 && ', '}<Link href={cale(l, 'scula', s.slug)}>{s.titlu}</Link></span>)}</p>}
      <p className="nota">{rez.length === 1 ? t('1 subiect') : t('{n} subiecte', { n: rez.length })}</p>
      {rez.length ? <Lista l={l} ghiduri={rez} nume={nume} /> : <p>{t('Încearcă un singur cuvânt, de exemplu „priză” sau „ulei”.')}</p>}
    </section>
  );
}
