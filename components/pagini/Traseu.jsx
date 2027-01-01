import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Bara, Module, Test } from '@/components/Academie';
import Icon from '@/components/Icon';
import { catalog, ghid } from '@/lib/date';
import { adrese, cale, T } from '@/lib/limba';
import { sluguri, trasee } from '@/lib/module';
export async function metaTraseu(l, slug) { const x = (await trasee(l)).find((y) => y.slug === slug); return x ? { title: x.nume, description: x.descriere, alternates: adrese(l, 'traseu', await sluguri(trasee, x.ro)) } : {}; }
export default async function Traseu({ l, slug }) {
  const t = T(l), x = (await trasee(l)).find((y) => y.slug === slug);
  if (!x) notFound();
  const { ghiduri } = await catalog(l);
  // progresul se tine dupa slugul romanesc, deci e acelasi in toate limbile
  const module = await Promise.all(x.module.map(async (m) => ({ nume: m.nume, ghiduri: (await Promise.all(m.ghiduri.map(async (s) => { const g = ghiduri.find((y) => y.ro === s && y.gata); return g && { ro: s, url: cale(l, 'ghid', g.slug), titlu: g.titlu, dificultate: t(g.dificultate), timp: String((await ghid(s, l)).timp) }; }))).filter(Boolean) })));
  return (
    <article className="ghid solo">
      <p className="fir"><Link href={cale(l, 'acasa')}>{t('Acasă')}</Link> / <Link href={cale(l, 'academia')}>{t('Academia')}</Link></p>
      <header className="titlucat"><i className={'sem ' + x.domeniu}><Icon name={x.icon} size={40} /></i><div><h1>{x.nume}</h1><p>{x.descriere}</p></div></header>
      <Bara sluguri={x.module.flatMap((m) => m.ghiduri)} />
      <Module module={module} />
      {x.test.length > 0 && <Test slug={x.ro} intrebari={x.test} />}
    </article>
  );
}
