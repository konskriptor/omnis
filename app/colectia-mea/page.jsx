import Link from 'next/link';
import Colectie from '@/components/Colectie';
import { catalog, ghid } from '@/lib/date';
export const metadata = { title: 'Colecția mea', robots: { index: false } };
export default async function Pagina() {
  const { ghiduri } = await catalog();
  const pasi = Object.fromEntries(await Promise.all(ghiduri.filter((g) => g.gata).map(async (g) => [g.slug, (await ghid(g.slug))?.pasi?.length || 0])));
  return (
    <section className="banda sus">
      <h1>Colecția mea</h1>
      <p className="intro">Ce ai salvat, ce ai început și ce ai terminat. Se păstrează doar în browserul acesta, fără cont.</p>
      <Colectie pasi={pasi} />
      <p className="nota"><Link className="btn2" href="/cauta">Caută un ghid</Link></p>
    </section>
  );
}
