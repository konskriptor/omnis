import Link from 'next/link';
import { catalog } from '@/lib/date';
import { resurse } from '@/lib/resurse';
import { LIMBI } from '@/lib/limbi';
import Lista from '@/components/Resurse';
export const metadata = { title: 'Resurse în alte limbi' };
export default async function Pagina({ searchParams }) {
  const v = (await searchParams).limba, limba = typeof v === 'string' && LIMBI[v] ? v : '';
  const { categorii } = await catalog(), toate = await resurse(), r = limba ? toate.filter((x) => x.limbi.includes(limba)) : toate;
  const vazute = new Set(), grupe = categorii.map((c) => ({ c, l: r.filter((x) => x.categorii.includes(c.slug) && !vazute.has(x.url) && vazute.add(x.url)) })).filter((g) => g.l.length);
  return (
    <section className="banda sus">
      <h1>Resurse utile</h1>
      <p className="intro">Site-uri bune din toată lumea, gratuite. Lângă fiecare vezi limba, iar cu „Tradu în română” îl deschizi prin Google Traducere.</p>
      <nav className="filtre" aria-label="Alege limba"><Link href="/resurse" aria-current={!limba || undefined}>Toate</Link>{Object.entries(LIMBI).map(([k, n]) => <Link key={k} href={'/resurse?limba=' + k} aria-current={limba === k || undefined}>{n}</Link>)}</nav>
      <p className="nota">Traducerea e automată și poate greși. Verifică dozele, măsurile și avertismentele în original. Unele site-uri nu permit traducerea astfel: folosește atunci traducerea din browser.</p>
      {grupe.map(({ c, l }) => <div key={c.slug}><h2>{c.nume}</h2><Lista lista={l} /></div>)}
    </section>
  );
}
