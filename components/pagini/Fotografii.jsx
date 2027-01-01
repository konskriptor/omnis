import Link from 'next/link';
import { Credit } from '@/components/Foto';
import { cale, T } from '@/lib/limba';
import { catalog } from '@/lib/date';
import { poze, scule } from '@/lib/module';
export default async function Fotografii({ l }) {
  const t = T(l), P = Object.entries(await poze()), { ghiduri } = await catalog(l), S = await scule(l);
  const unde = (k) => { const [, fel, s] = /^(\w+)\/([^#]+)/.exec(k); if (fel === 'scule') { const x = S.find((y) => y.ro === s); return x && { u: cale(l, 'scula', x.slug), t: x.nume }; } const g = ghiduri.find((x) => x.ro === s); return g && { u: cale(l, 'ghid', g.slug), t: g.titlu }; };
  const lista = P.map(([k, p]) => ({ k, p, ...unde(k) })).filter((x) => x.t);
  return (
    <section className="banda sus">
      <h1>{t('Fotografii')}</h1>
      <p className="intro">{t('Cine a făcut pozele de pe site și sub ce licență le folosim. Le-am micșorat, fără alte modificări.')}</p>
      {lista.length ? <ul className="galerie">{lista.map(({ k, p, u, t: n }) => <li key={k}><Link href={u}><img src={'/media/' + p.f} width={p.w} height={p.h} alt={p.alt[l] || p.alt.ro} loading="lazy" /><strong>{n}</strong></Link><p><Credit p={p} l={l} /></p></li>)}</ul> : <p className="nota">{t('Încă nu sunt poze.')}</p>}
    </section>
  );
}
