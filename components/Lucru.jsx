'use client';
import { usePathname } from 'next/navigation';
import { LOCALE, limbaDin, T } from '@/lib/limba';
const useT = () => { const l = limbaDin(usePathname()); return [T(l), l]; };
import { Check, CircleCheckBig, Star } from 'lucide-react';
import Cronometru from '@/components/Cronometru';
import { comutaBifa, comutaFav, comutaGata, stergeBife, useColectie } from '@/lib/colectie';
export function Actiuni({ g }) {
  const [t] = useT(), s = useColectie(), fav = Boolean(s.fav[g.slug]);
  return <button type="button" className="btn2" aria-pressed={fav} onClick={() => comutaFav(g)}><Star size={20} fill={fav ? 'currentColor' : 'none'} aria-hidden="true" />{t(fav ? 'În colecția ta' : 'Salvează în colecție')}</button>;
}
export function Terminat({ g }) {
  const [t, l] = useT(), s = useColectie(), d = s.gata[g.slug];
  return (
    <div className="terminat noprint">
      <div><strong>{t(d ? 'Proiect terminat' : 'Ai ajuns la capăt?')}</strong><p>{d ? t('L-ai bifat pe {zi}.', { zi: new Date(d.la).toLocaleDateString(LOCALE[l], { day: 'numeric', month: 'long', year: 'numeric' }) }) : t('Marchează-l și îl găsești în Colecția mea.')}</p></div>
      <button type="button" className={d ? 'btn2' : 'btn'} onClick={() => comutaGata(g)}><CircleCheckBig size={20} aria-hidden="true" />{t(d ? 'Anulează' : 'Am terminat proiectul')}</button>
    </div>
  );
}
export function Materiale({ g, lista }) {
  const v = useColectie().bife[g.slug]?.v || [];
  return <ul className="bife">{lista.map((x, i) => <li key={x}><label><input type="checkbox" checked={v.includes('m' + i)} onChange={() => comutaBifa(g, 'm' + i)} /><span>{x}</span></label></li>)}</ul>;
}
export function Pasi({ g, pasi }) {
  const [t] = useT(), v = useColectie().bife[g.slug]?.v || [], n = pasi.filter((_, i) => v.includes('p' + i)).length;
  return (
    <>
      <div className="progres noprint" hidden={!v.length}><progress value={n} max={pasi.length} aria-label={t('Pași făcuți')} /><span>{t('{n} din {din} pași', { n, din: pasi.length })}</span><button type="button" onClick={() => stergeBife(g)}>{t('Ia-o de la capăt')}</button></div>
      <ol className="pasi">{pasi.map((p, i) => {
        const gata = v.includes('p' + i);
        return (
          <li key={i} className={gata ? 'facut' : undefined}>
            <div className={p.imagine || p.foto ? 'cu' : undefined}>
              <div><h3>{p.titlu}</h3><p>{p.text}</p>
                <div className="unelte noprint"><button type="button" aria-pressed={gata} aria-label={t('Pasul {n} e făcut', { n: i + 1 })} onClick={() => comutaBifa(g, 'p' + i)}><Check size={18} aria-hidden="true" />{t(gata ? 'Făcut' : 'Bifează')}</button>{p.minute && <Cronometru minute={p.minute} />}</div>
              </div>
              {p.foto}{p.imagine && <img src={'/media/' + p.imagine} alt={p.alt || ''} />}
            </div>
          </li>
        );
      })}</ol>
    </>
  );
}
