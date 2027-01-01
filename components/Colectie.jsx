'use client';
import Link from 'next/link';
import { cale, LOCALE, T } from '@/lib/limba';
import { X } from 'lucide-react';
import { comutaFav, comutaGata, stergeBife, useColectie } from '@/lib/colectie';
const Sir = ({ titlu, gol, l, scoate, text, t, harta, limba }) => (
  <section><h2>{titlu}</h2>{l.length ? <ul className="colectie">{l.map(([slug, x]) => <li key={slug}><Link href={cale(harta[slug] ? limba : 'ro', 'ghid', harta[slug]?.slug || slug)} prefetch={harta[slug] ? undefined : false}><strong>{harta[slug]?.titlu || x.titlu}</strong><span>{text(x)}</span></Link><button type="button" aria-label={t('Scoate') + ': ' + (harta[slug]?.titlu || x.titlu)} onClick={() => scoate({ slug, titlu: x.titlu })}><X size={20} aria-hidden="true" /></button></li>)}</ul> : <p className="nota">{gol}</p>}</section>
);
export default function Colectie({ pasi, harta, limba }) {
  const t = T(limba), c = { t, harta, limba }, s = useColectie(), ord = (o) => Object.entries(o).sort((a, b) => b[1].la - a[1].la), zi = (x) => new Date(x.la).toLocaleDateString(LOCALE[limba], { day: 'numeric', month: 'long' });
  return (
    <>
      <Sir {...c} titlu={t('În lucru')} gol={t('Bifează materialele sau pașii dintr-un ghid și continui de aici de unde ai rămas.')} l={ord(s.bife).filter(([k]) => !s.gata[k]).map(([k, x]) => [k, { ...x, k }])} scoate={stergeBife} text={(x) => { const n = x.v.filter((y) => y[0] === 'p').length; return n ? t('{n} din {din} pași', { n, din: pasi[x.k] || n }) : t('Materialele sunt în pregătire'); }} />
      <Sir {...c} titlu={t('Salvate')} gol={t('Apasă „Salvează în colecție” pe un ghid la care vrei să te întorci.')} l={ord(s.fav)} scoate={comutaFav} text={(x) => t('Salvat pe {zi}', { zi: zi(x) })} />
      <Sir {...c} titlu={t('Terminate')} gol={t('Când duci un proiect la capăt, marchează-l la sfârșitul ghidului.')} l={ord(s.gata)} scoate={comutaGata} text={(x) => t('Terminat pe {zi}', { zi: zi(x) })} />
    </>
  );
}
