'use client';
import Link from 'next/link';
import { useState } from 'react';
import { Check, CircleCheckBig } from 'lucide-react';
import { puneTest, useColectie } from '@/lib/colectie';
export function Bara({ sluguri }) {
  const s = useColectie(), n = sluguri.filter((x) => s.gata[x]).length;
  return <span className="barat"><progress value={n} max={sluguri.length} aria-label="Ghiduri terminate" /><small>{n ? n + ' din ' + sluguri.length + ' terminate' : sluguri.length + ' ghiduri'}</small></span>;
}
export function Module({ module }) {
  const s = useColectie(), toate = module.flatMap((m) => m.ghiduri), urm = toate.find((g) => !s.gata[g.slug]);
  let n = 0;
  return (
    <>
      <p className="nota">{urm ? <Link className="btn" href={'/ghid/' + urm.slug}>{toate.some((g) => s.gata[g.slug]) ? 'Continuă: ' : 'Începe cu: '}{urm.titlu}</Link> : <strong className="complet"><CircleCheckBig size={22} aria-hidden="true" />Ai terminat toate ghidurile din traseu.</strong>}</p>
      {module.map((m) => <section key={m.nume}><h2>{m.nume}</h2><ol className="drum" start={n + 1}>{m.ghiduri.map((g) => { n++; const ok = s.gata[g.slug]; return <li key={g.slug} className={ok ? 'facut' : undefined}><i aria-hidden="true">{ok ? <Check size={20} /> : n}</i><Link href={'/ghid/' + g.slug}><strong>{g.titlu}</strong><span>{ok ? 'Terminat' : g.dificultate + ', ' + g.timp}</span></Link></li>; })}</ol></section>)}
    </>
  );
}
export function Test({ slug, intrebari }) {
  const [r, setR] = useState({}), vechi = useColectie().teste?.[slug], n = Object.keys(r).length, bune = intrebari.filter((q, k) => r[k] === q.c).length;
  const alege = (k, j) => { if (r[k] !== undefined) return; const x = { ...r, [k]: j }; setR(x); if (Object.keys(x).length === intrebari.length) puneTest(slug, intrebari.filter((q, i) => x[i] === q.c).length, intrebari.length); };
  return (
    <section className="test noprint"><h2>Verifică ce ai reținut</h2>
      {vechi && !n && <p className="nota">Ultima dată: {vechi.n} din {vechi.din} corecte.</p>}
      {intrebari.map((q, k) => <fieldset key={q.i}><legend>{q.i}</legend>{q.v.map((t, j) => <button key={t} type="button" aria-disabled={r[k] !== undefined} className={r[k] === undefined ? undefined : j === q.c ? 'corect' : j === r[k] ? 'gresita' : 'stins'} onClick={() => alege(k, j)}>{t}</button>)}<p role="status">{r[k] !== undefined && <><strong>{r[k] === q.c ? 'Corect. ' : 'Nu chiar. '}</strong>{q.e}</>}</p></fieldset>)}
      {n === intrebari.length && <p className="nota"><strong>{bune} din {intrebari.length} corecte.</strong> <button type="button" className="btn2" onClick={() => setR({})}>Încearcă din nou</button></p>}
    </section>
  );
}
