import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Bara, Module, Test } from '@/components/Academie';
import Icon from '@/components/Icon';
import { catalog, ghid } from '@/lib/date';
import { trasee } from '@/lib/module';
export async function generateMetadata({ params }) { const { slug } = await params, t = (await trasee()).find((x) => x.slug === slug); return t ? { title: t.nume, description: t.descriere, alternates: { canonical: '/academia/' + slug } } : {}; }
export default async function Traseu({ params }) {
  const { slug } = await params, t = (await trasee()).find((x) => x.slug === slug);
  if (!t) notFound();
  const { ghiduri } = await catalog(), toate = t.module.flatMap((m) => m.ghiduri);
  const module = await Promise.all(t.module.map(async (m) => ({ nume: m.nume, ghiduri: (await Promise.all(m.ghiduri.map(async (s) => { const g = ghiduri.find((x) => x.slug === s && x.gata); return g && { slug: s, titlu: g.titlu, dificultate: g.dificultate, timp: String((await ghid(s)).timp) }; }))).filter(Boolean) })));
  return (
    <article className="ghid solo">
      <p className="fir"><Link href="/">Acasă</Link> / <Link href="/academia">Academia</Link></p>
      <header className="titlucat"><i className={'sem ' + t.domeniu}><Icon name={t.icon} size={40} /></i><div><h1>{t.nume}</h1><p>{t.descriere}</p></div></header>
      <Bara sluguri={toate} />
      <Module module={module} />
      {t.test.length > 0 && <Test slug={slug} intrebari={t.test} />}
    </article>
  );
}
