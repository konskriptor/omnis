import Link from 'next/link';
import Icon from '@/components/Icon';
import { Bara } from '@/components/Academie';
import { cale, T } from '@/lib/limba';
import { meta } from '@/lib/pagina';
import { trasee } from '@/lib/module';
export const metaAcademia = (l) => meta(l, 'academia', 'Academia', 'Trasee de învățare pas cu pas: scule, casă, supraviețuire, prim ajutor, munte, grădină, mașină, astronomie, meserii și copii.');
export default async function Academia({ l }) {
  const t = T(l);
  return (
    <section className="banda sus">
      <h1>{t('Academia')}</h1>
      <p className="intro">{t('Ghidurile puse în ordinea în care merită învățate. Când termini unul, apasă „Am terminat proiectul” la sfârșitul lui și traseul avansează.')}</p>
      <div className="domenii trasee">{(await trasee(l)).map((x) => (
        <article key={x.slug}><Link href={cale(l, 'traseu', x.slug)}><i className={'sem ' + x.domeniu}><Icon name={x.icon} size={28} /></i><h2>{x.nume}</h2><p>{x.descriere}</p><Bara sluguri={x.module.flatMap((m) => m.ghiduri)} /></Link></article>
      ))}</div>
    </section>
  );
}
