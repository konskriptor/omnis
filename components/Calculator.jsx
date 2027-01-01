'use client';
import { useId, useState } from 'react';
import { CALCULE, CHEI, CONVERTOR, UNITATI, converteste, numar, scris, verifica } from '@/lib/calcule';
import { LOCALE, T } from '@/lib/limba';
import { useLimba } from '@/lib/useT';
export default function Calculator({ slug }) { return slug === CONVERTOR.slug ? <Convertor /> : <Formular c={CALCULE.find((x) => x.slug === slug)} />; }
function Formular({ c }) {
  const l = useLimba(), tr = T(l), nr = (x, zec) => x.toLocaleString(LOCALE[l], { maximumFractionDigits: zec, minimumFractionDigits: 0 });
  const id = useId(), [t, setT] = useState(() => Object.fromEntries(c.campuri.map((f) => [f.id, f.opt ? f.val : scris(f.val, l)])));
  const v = Object.fromEntries(c.campuri.map((f) => [f.id, f.opt ? Number(t[f.id]) : numar(t[f.id], l)]));
  const campuri = c.campuri.filter((f) => !f.cand || f.cand(v)), er = Object.fromEntries(campuri.map((f) => [f.id, verifica(f, t[f.id], l)]));
  const rez = campuri.some((f) => er[f.id]) ? null : c.calc(v);
  return (
    <div className="calc">
      <form className="campuri" onSubmit={(e) => e.preventDefault()}>
        {campuri.map((f) => (
          <div key={f.id} className={f.opt?.some(([, n]) => n.length > 14) ? 'lat' : undefined}>
            <label htmlFor={id + f.id}>{tr(f.et)}</label>
            {f.opt ? <select id={id + f.id} value={t[f.id]} onChange={(e) => setT({ ...t, [f.id]: e.target.value })}>{f.opt.map(([k, n]) => <option key={k} value={k}>{tr(n)}</option>)}</select>
              : <span className="intrare"><input id={id + f.id} value={t[f.id]} inputMode={f.min < 0 ? 'text' : 'decimal'} autoComplete="off" aria-invalid={Boolean(er[f.id])} aria-describedby={er[f.id] ? id + f.id + 'e' : undefined} onChange={(e) => setT({ ...t, [f.id]: e.target.value })} />{f.um && tr(f.um) && <i>{tr(f.um)}</i>}</span>}
            {er[f.id] && <small id={id + f.id + 'e'} className="gresit">{tr(...er[f.id])}</small>}
          </div>
        ))}
        <p className="lat ajutor">{tr('Scrie zecimalele cu virgulă sau punct, iar miile fără separator: 1250.')}</p>
      </form>
      <output className="rezultat" aria-live="polite">
        {!rez ? <p>{tr('Corectează câmpurile marcate ca să vezi rezultatul.')}</p> : rez.eroare ? <p>{tr(rez.eroare)}</p> : (
          <><div className="principal"><span>{tr(rez[0].et)}</span><strong>{rez[0].text || nr(rez[0].val, rez[0].zec)} <i>{tr(rez[0].um || '')}</i></strong></div>
            <dl>{rez.slice(1).map((r) => <div key={r.et}><dt>{tr(r.et)}</dt><dd>{r.text || nr(r.val, r.zec) + ' ' + tr(r.um) + (r.spre ? ' (' + tr(r.spre) + ')' : '')}</dd></div>)}</dl></>
        )}
      </output>
    </div>
  );
}
export function Convertor() {
  const l = useLimba(), tr = T(l), id = useId(), [fel, setFel] = useState('Lungime'), [din, setDin] = useState('m'), [t, setT] = useState('1');
  const x = numar(t, l), neg = fel !== 'Temperatură' && x < 0, r = Number.isNaN(x) || neg ? null : converteste(fel, din, x);
  const bun = (y) => (y !== 0 && (Math.abs(y) >= 1e12 || Math.abs(y) < 1e-4) ? y.toExponential(4).replace('.', CHEI[l]) : y.toLocaleString(LOCALE[l], { maximumSignificantDigits: 7 }));
  return (
    <div className="calc">
      <form className="campuri" onSubmit={(e) => e.preventDefault()}>
        <div className="lat"><label htmlFor={id + 'f'}>{tr('Ce convertești')}</label><select id={id + 'f'} value={fel} onChange={(e) => { setFel(e.target.value); setDin(UNITATI[e.target.value][e.target.value === 'Lungime' ? 2 : 0][0]); }}>{Object.keys(UNITATI).map((k) => <option key={k} value={k}>{tr(k)}</option>)}</select></div>
        <div><label htmlFor={id + 'v'}>{tr('Valoare')}</label><span className="intrare"><input id={id + 'v'} value={t} inputMode={fel === 'Temperatură' ? 'text' : 'decimal'} autoComplete="off" aria-invalid={!r} onChange={(e) => setT(e.target.value)} /></span></div>
        <div><label htmlFor={id + 'd'}>{tr('Unitate')}</label><select id={id + 'd'} value={din} onChange={(e) => setDin(e.target.value)}>{UNITATI[fel].map(([k, n]) => <option key={k} value={k}>{tr(n)}</option>)}</select></div>
        <p className="lat ajutor">{tr('Scrie zecimalele cu virgulă sau punct, iar miile fără separator: 1250.')}</p>
      </form>
      <output className="rezultat" aria-live="polite">
        {!r ? <p>{tr(neg ? 'Valoarea nu poate fi negativă.' : Number.isNaN(x) ? 'Scrie un număr.' : 'Nimic nu poate fi mai rece de −273,15 °C.')}</p>
          : <dl className="unit">{UNITATI[fel].filter(([k]) => k !== din).map(([k, n]) => <div key={k}><dt>{tr(n)}</dt><dd>{bun(r[k])}</dd></div>)}</dl>}
      </output>
    </div>
  );
}
