'use client';
import { useMemo, useState } from 'react';
import { usePathname } from 'next/navigation';
import { limbaDin, T } from '@/lib/limba';
import ListaGhiduri from './ListaGhiduri';

const BANI = [['', 'Oricât'], ['0', 'Aproape nimic'], ['1', 'Cel mult 50 de lei'], ['2', 'Cel mult 200 de lei'], ['3', 'Cel mult 1.000 de lei']];
// Filtrele lucreaza in browser, deci merg si fara internet; adresa se schimba ca sa poti trimite linkul
export default function Rezultate({ ghiduri, nume, asistent, initial }) {
  const l = limbaDin(usePathname()), t = T(l);
  const [f, setF] = useState(initial);
  const pune = (k, v) => {
    const n = { ...f, [k]: v }; setF(n);
    const u = new URL(window.location.href); for (const x of ['cost', 'oameni', 'greu']) n[x] ? u.searchParams.set(x, n[x]) : u.searchParams.delete(x);
    window.history.replaceState(window.history.state, '', u);
  };
  const activ = f.cost || f.oameni || f.greu;
  const rez = useMemo(() => ghiduri.filter((g) => (!f.cost || g.cost <= Number(f.cost)) && (!f.oameni || g.oameni === 1) && (!f.greu || g.dificultate === f.greu) && (!activ || g.gata)), [ghiduri, f, activ]);
  return (
    <>
      <div className="alege filtre">
        <div><label htmlFor="f-cost">{t('Cât vrei să cheltuiești')}</label><select id="f-cost" value={f.cost} onChange={(e) => pune('cost', e.target.value)}>{BANI.map(([v, n]) => <option key={v} value={v}>{t(n)}</option>)}</select></div>
        <div><label htmlFor="f-greu">{t('Dificultate')}</label><select id="f-greu" value={f.greu} onChange={(e) => pune('greu', e.target.value)}><option value="">{t('Oricare')}</option>{['Ușor', 'Mediu', 'Greu'].map((x) => <option key={x} value={x}>{t(x)}</option>)}</select></div>
        <label className="bifa"><input type="checkbox" checked={f.oameni === '1'} onChange={(e) => pune('oameni', e.target.checked ? '1' : '')} />{t('Ajunge o persoană')}</label>
      </div>
      <p className="nota" aria-live="polite">{rez.length === 1 ? t('1 subiect') : t('{n} subiecte', { n: rez.length })}{f.cost && '. ' + t('Costul e estimat, doar pentru materiale și piese, fără scule.')}</p>
      {rez.length ? <ListaGhiduri l={l} ghiduri={rez} nume={nume} asistent={asistent} /> : <p>{activ ? t('Niciun ghid nu se potrivește. Alege un cost mai mare sau altă dificultate.') : t('Încearcă un singur cuvânt, de exemplu „priză” sau „ulei”.')}</p>}
    </>
  );
}
