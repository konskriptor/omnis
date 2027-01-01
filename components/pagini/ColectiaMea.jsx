import Link from 'next/link';
import Colectie from '@/components/Colectie';
import { cale, T } from '@/lib/limba';
import { catalog, ghid } from '@/lib/date';
export default async function ColectiaMea({ l }) {
  const t = T(l), { ghiduri } = await catalog(l);
  const pasi = Object.fromEntries(await Promise.all(ghiduri.filter((g) => g.gata).map(async (g) => [g.ro, (await ghid(g.ro))?.pasi?.length || 0])));
  return (
    <section className="banda sus">
      <h1>{t('Colecția mea')}</h1>
      <p className="intro">{t('Ce ai salvat, ce ai început și ce ai terminat. Se păstrează doar în browserul acesta, fără cont.')}</p>
      <Colectie pasi={pasi} limba={l} harta={Object.fromEntries(ghiduri.map((g) => [g.ro, { slug: g.slug, titlu: g.titlu }]))} />
      <p className="nota"><Link className="btn2" href={cale(l, 'cauta')}>{t('Caută un ghid')}</Link></p>
    </section>
  );
}
