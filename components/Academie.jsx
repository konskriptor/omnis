'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Check, CircleCheckBig } from 'lucide-react';
import { limbaDin, T } from '@/lib/limba';
import { puneTest, useColectie } from '@/lib/colectie';
const useT = () => T(limbaDin(usePathname()));
export function Bara({ sluguri }) {
  const t = useT(), s = useColectie(), n = sluguri.filter((x) => s.gata[x]).length;
  return <span className="barat"><progress value={n} max={sluguri.length} aria-label={t('Ghiduri terminate')} /><small>{n ? t('{n} din {din} terminate', { n, din: sluguri.length }) : t('{n} ghiduri', { n: sluguri.length })}</small></span>;
}
export function Module({ module }) {
  const t = useT(), s = useColectie(), toate = module.flatMap((m) => m.ghiduri), urm = toate.find((g) => !s.gata[g.ro]);
  let n = 0;
  return (
    <>
      <p className="nota">{urm ? <Link className="btn" href={urm.url}>{toate.some((g) => s.gata[g.ro]) ? t('Continuă') : t('Începe cu')}: {urm.titlu}</Link> : <strong className="complet"><CircleCheckBig size={22} aria-hidden="true" />{t('Ai terminat toate ghidurile din traseu.')}</strong>}</p>
      {module.map((m) => <section key={m.nume}><h2>{m.nume}</h2><ol className="drum" start={n + 1}>{m.ghiduri.map((g) => { n++; const ok = s.gata[g.ro]; return <li key={g.ro} className={ok ? 'facut' : undefined}><i aria-hidden="true">{ok ? <Check size={20} /> : n}</i><Link href={g.url}><strong>{g.titlu}</strong><span>{ok ? t('Terminat') : g.dificultate + ', ' + g.timp}</span></Link></li>; })}</ol></section>)}
    </>
  );
}
export function Test({ slug, intrebari }) {
  const t = useT(), [r, setR] = useState({}), vechi = useColectie().teste?.[slug], n = Object.keys(r).length, bune = intrebari.filter((q, k) => r[k] === q.c).length;
  const alege = (k, j) => { if (r[k] !== undefined) return; const x = { ...r, [k]: j }; setR(x); if (Object.keys(x).length === intrebari.length) puneTest(slug, intrebari.filter((q, i) => x[i] === q.c).length, intrebari.length); };
  return (
    <section className="test noprint"><h2>{t('Verifică ce ai reținut')}</h2>
      {vechi && !n && <p className="nota">{t('Ultima dată: {n} din {din} corecte.', vechi)}</p>}
      {intrebari.map((q, k) => <fieldset key={q.i}><legend>{q.i}</legend>{q.v.map((v, j) => <button key={v} type="button" aria-disabled={r[k] !== undefined} className={r[k] === undefined ? undefined : j === q.c ? 'corect' : j === r[k] ? 'gresita' : 'stins'} onClick={() => alege(k, j)}>{v}</button>)}<p role="status">{r[k] !== undefined && <><strong>{r[k] === q.c ? t('Corect.') : t('Nu chiar.')} </strong>{q.e}</>}</p></fieldset>)}
      {n === intrebari.length && <p className="nota"><strong>{t('{n} din {din} corecte.', { n: bune, din: intrebari.length })}</strong> <button type="button" className="btn2" onClick={() => setR({})}>{t('Încearcă din nou')}</button></p>}
    </section>
  );
}
