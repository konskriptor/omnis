import Link from 'next/link';
import Icon from '@/components/Icon';
import { Bara } from '@/components/Academie';
import { trasee } from '@/lib/module';
export const metadata = { title: 'Academia', description: 'Trasee de învățare pas cu pas: scule, casă, supraviețuire, prim ajutor, munte, grădină, mașină și calculator.', alternates: { canonical: '/academia' } };
export default async function Academia() {
  return (
    <section className="banda sus">
      <h1>Academia</h1>
      <p className="intro">Ghidurile puse în ordinea în care merită învățate. Când termini unul, apasă „Am terminat proiectul” la sfârșitul lui și traseul avansează.</p>
      <div className="domenii trasee">{(await trasee()).map((t) => (
        <article key={t.slug}><Link href={'/academia/' + t.slug}><i className={'sem ' + t.domeniu}><Icon name={t.icon} size={28} /></i><h2>{t.nume}</h2><p>{t.descriere}</p><Bara sluguri={t.module.flatMap((m) => m.ghiduri)} /></Link></article>
      ))}</div>
    </section>
  );
}
