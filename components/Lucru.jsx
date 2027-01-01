'use client';
import { Check, CircleCheckBig, Star } from 'lucide-react';
import Cronometru from '@/components/Cronometru';
import { comutaBifa, comutaFav, comutaGata, stergeBife, useColectie } from '@/lib/colectie';
export function Actiuni({ g }) {
  const s = useColectie(), fav = Boolean(s.fav[g.slug]);
  return <button type="button" className="btn2" aria-pressed={fav} onClick={() => comutaFav(g)}><Star size={20} fill={fav ? 'currentColor' : 'none'} aria-hidden="true" />{fav ? 'În colecția ta' : 'Salvează în colecție'}</button>;
}
export function Terminat({ g }) {
  const s = useColectie(), d = s.gata[g.slug];
  return (
    <div className="terminat noprint">
      <div><strong>{d ? 'Proiect terminat' : 'Ai ajuns la capăt?'}</strong><p>{d ? 'L-ai bifat pe ' + new Date(d.la).toLocaleDateString('ro-RO', { day: 'numeric', month: 'long', year: 'numeric' }) + '.' : 'Marchează-l și îl găsești în Colecția mea.'}</p></div>
      <button type="button" className={d ? 'btn2' : 'btn'} onClick={() => comutaGata(g)}><CircleCheckBig size={20} aria-hidden="true" />{d ? 'Anulează' : 'Am terminat proiectul'}</button>
    </div>
  );
}
export function Materiale({ g, lista }) {
  const v = useColectie().bife[g.slug]?.v || [];
  return <ul className="bife">{lista.map((x, i) => <li key={x}><label><input type="checkbox" checked={v.includes('m' + i)} onChange={() => comutaBifa(g, 'm' + i)} /><span>{x}</span></label></li>)}</ul>;
}
export function Pasi({ g, pasi }) {
  const v = useColectie().bife[g.slug]?.v || [], n = pasi.filter((_, i) => v.includes('p' + i)).length;
  return (
    <>
      <div className="progres noprint" hidden={!v.length}><progress value={n} max={pasi.length} aria-label="Pași făcuți" /><span>{n} din {pasi.length} pași</span><button type="button" onClick={() => stergeBife(g)}>Ia-o de la capăt</button></div>
      <ol className="pasi">{pasi.map((p, i) => {
        const gata = v.includes('p' + i);
        return (
          <li key={i} className={gata ? 'facut' : undefined}>
            <div className={p.imagine ? 'cu' : undefined}>
              <div><h3>{p.titlu}</h3><p>{p.text}</p>
                <div className="unelte noprint"><button type="button" aria-pressed={gata} aria-label={'Pasul ' + (i + 1) + ' e făcut'} onClick={() => comutaBifa(g, 'p' + i)}><Check size={18} aria-hidden="true" />{gata ? 'Făcut' : 'Bifează'}</button>{p.minute && <Cronometru minute={p.minute} />}</div>
              </div>
              {p.imagine && <img src={'/media/' + p.imagine} alt={p.alt || ''} />}
            </div>
          </li>
        );
      })}</ol>
    </>
  );
}
