'use client';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import { Shuffle } from 'lucide-react';
const GREU = { '': 'oricât de greu', Ușor: 'ușor', Mediu: 'de dificultate medie', Greu: 'greu' };
export default function Descopera({ ghiduri, domenii }) {
  const [dom, setDom] = useState(''), [greu, setGreu] = useState('Ușor'), [tura, setTura] = useState(0);
  const pot = useMemo(() => { const c = dom ? domenii.find((d) => d.slug === dom).categorii : null; return ghiduri.filter((g) => (!c || c.includes(g.categorie)) && (!greu || g.dificultate === greu)); }, [ghiduri, domenii, dom, greu]);
  // pas prim cu lungimea, ca rezultatele sa vina din categorii diferite si sa nu se repete pana se termina
  const arata = useMemo(() => { const n = pot.length; if (!n) return []; let p = Math.max(1, Math.round(n / 6.5)); const cmm = (a, b) => (b ? cmm(b, a % b) : a); while (cmm(p, n) !== 1) p++; return Array.from({ length: Math.min(6, n) }, (_, i) => pot[((i + tura * 6) * p) % n]); }, [pot, tura]);
  return (
    <div className="descopera">
      <p className="fraza">
        <span>Vreau să învăț ceva </span>
        <select aria-label="Dificultate" value={greu} onChange={(e) => { setGreu(e.target.value); setTura(0); }}>{Object.entries(GREU).map(([k, n]) => <option key={k} value={k}>{n}</option>)}</select>
        <span> din </span>
        <select aria-label="Domeniu" value={dom} onChange={(e) => { setDom(e.target.value); setTura(0); }}><option value="">orice domeniu</option>{domenii.map((d) => <option key={d.slug} value={d.slug}>{d.nume}</option>)}</select>
      </p>
      {arata.length ? <ul className="lista" aria-live="polite">{arata.map((g) => <li key={g.slug}><Link href={'/ghid/' + g.slug}><strong>{g.titlu}</strong><span>{g.numeCat}</span></Link></li>)}</ul> : <p className="nota">Aici nu avem încă un ghid de genul acesta. Alege altă dificultate.</p>}
      {pot.length > 6 && <button type="button" className="btn2" onClick={() => setTura((t) => t + 1)}><Shuffle size={19} aria-hidden="true" />Arată-mi altele</button>}
    </div>
  );
}
