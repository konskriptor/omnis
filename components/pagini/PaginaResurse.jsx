import Link from 'next/link';
import Lista from '@/components/Resurse';
import { catalog } from '@/lib/date';
import { cale, T } from '@/lib/limba';
import { LIMBI } from '@/lib/limbi';
import { meta } from '@/lib/pagina';
import { resurse } from '@/lib/resurse';
export const metaPaginaResurse = (l) => meta(l, 'resurse', 'Resurse în alte limbi', 'Site-uri bune din toată lumea, gratuite, despre reparații, prim ajutor, grădină, energie și multe altele.');
export default async function PaginaResurse({ l, searchParams }) {
  const t = T(l), v = (await searchParams).limba, limba = typeof v === 'string' && LIMBI[v] ? v : '', u = cale(l, 'resurse');
  const { categorii } = await catalog(l), toate = await resurse(null, l), r = limba ? toate.filter((x) => x.limbi.includes(limba)) : toate;
  const vazute = new Set(), grupe = categorii.map((c) => ({ c, l: r.filter((x) => x.categorii.includes(c.ro) && !vazute.has(x.url) && vazute.add(x.url)) })).filter((g) => g.l.length);
  return (
    <section className="banda sus">
      <h1>{t('Resurse utile')}</h1>
      <p className="intro">{t('Site-uri bune din toată lumea, gratuite. Lângă fiecare vezi limba, iar cu „Tradu în română” îl deschizi prin Google Traducere.')}</p>
      <nav className="filtre" aria-label={t('Alege limba')}><Link href={u} aria-current={!limba || undefined}>{t('Toate')}</Link>{Object.entries(LIMBI).map(([k, n]) => <Link key={k} href={u + '?limba=' + k} aria-current={limba === k || undefined}>{t(n)}</Link>)}</nav>
      <p className="nota">{t('Traducerea e automată și poate greși. Verifică dozele, măsurile și avertismentele în original. Unele site-uri nu permit traducerea astfel: folosește atunci traducerea din browser.')}</p>
      {grupe.map(({ c, l: x }) => <div key={c.slug}><h2>{c.nume}</h2><Lista l={l} lista={x} /></div>)}
    </section>
  );
}
