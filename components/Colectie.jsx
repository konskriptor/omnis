'use client';
import Link from 'next/link';
import { X } from 'lucide-react';
import { comutaFav, comutaGata, stergeBife, useColectie } from '@/lib/colectie';
const Sir = ({ titlu, gol, l, scoate, text }) => (
  <section><h2>{titlu}</h2>{l.length ? <ul className="colectie">{l.map(([slug, x]) => <li key={slug}><Link href={'/ghid/' + slug}><strong>{x.titlu}</strong><span>{text(x)}</span></Link><button type="button" aria-label={'Scoate: ' + x.titlu} onClick={() => scoate({ slug, titlu: x.titlu })}><X size={20} aria-hidden="true" /></button></li>)}</ul> : <p className="nota">{gol}</p>}</section>
);
export default function Colectie({ pasi }) {
  const s = useColectie(), ord = (o) => Object.entries(o).sort((a, b) => b[1].la - a[1].la), zi = (x) => new Date(x.la).toLocaleDateString('ro-RO', { day: 'numeric', month: 'long' });
  return (
    <>
      <Sir titlu="În lucru" gol="Bifează materialele sau pașii dintr-un ghid și continui de aici de unde ai rămas." l={ord(s.bife).filter(([k]) => !s.gata[k]).map(([k, x]) => [k, { ...x, k }])} scoate={stergeBife} text={(x) => { const n = x.v.filter((y) => y[0] === 'p').length; return n ? n + (pasi[x.k] ? ' din ' + pasi[x.k] : '') + ' pași făcuți' : 'Materialele sunt în pregătire'; }} />
      <Sir titlu="Salvate" gol="Apasă „Salvează în colecție” pe un ghid la care vrei să te întorci." l={ord(s.fav)} scoate={comutaFav} text={(x) => 'Salvat pe ' + zi(x)} />
      <Sir titlu="Terminate" gol="Când duci un proiect la capăt, marchează-l la sfârșitul ghidului." l={ord(s.gata)} scoate={comutaGata} text={(x) => 'Terminat pe ' + zi(x)} />
    </>
  );
}
