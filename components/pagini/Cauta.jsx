import { headers } from 'next/headers';
import Link from 'next/link';
import { adresaLocala } from '@/lib/arhive';
import { configurat } from '@/lib/asistent';
import { catalog } from '@/lib/date';
import { cauta } from '@/lib/text';
import { scule } from '@/lib/module';
import { cale, T } from '@/lib/limba';
import Cautare from '@/components/Cautare';
import Rezultate from '@/components/Rezultate';
export default async function Cauta({ l, searchParams }) {
  const t = T(l);
  const sp = await searchParams, v = sp.q, din = (k, L) => (L.includes(sp[k]) ? sp[k] : '');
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
      <Rezultate key={'r' + q} ghiduri={rez.map(({ slug, titlu, categorie, dificultate, risc, gata, cost, oameni }) => ({ slug, titlu, categorie, dificultate, risc, gata, cost, oameni }))} nume={nume} asistent={Boolean(local)} initial={{ cost: din('cost', ['0', '1', '2', '3']), oameni: din('oameni', ['1']), greu: din('greu', ['Ușor', 'Mediu', 'Greu']) }} />
    </section>
  );
}
