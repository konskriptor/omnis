'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { BookOpen, ChevronDown, House, LayoutGrid, Siren, Star, X } from 'lucide-react';
import { limbaDin } from '@/lib/limba';
import Icon from '@/components/Icon';
const PE = (cale, u) => (u === '/' || u === '/en' ? cale === u : cale === u || cale.startsWith(u + '/') || (u === '/cauta' && /^\/(ghid|categorii)\//.test(cale)) || (u === '/en/guides' && /^\/en\/(guide|category)\//.test(cale)));
const FATA = [['/cauta', 'Ghiduri'], ['/academia', 'Academia'], ['/scule', 'Scule'], ['/calculatoare', 'Calculatoare'], ['/urgente', 'Urgențe']];
const REST = [['/gradina', 'Calendarul grădinii', 'calendar'], ['/navigator', 'Navigator', 'navigator'], ['/offline', 'Fără internet', 'offline'], ['/colectia-mea', 'Colecția mea', 'stea'], ['/resurse', 'Resurse', 'resurse']];
const LOCAL = [['/asistent', 'Asistent', 'asistent'], ['/biblioteca', 'Biblioteca', 'biblioteca']];
const IC = { '/academia': 'academia', '/scule': 'scule', '/calculatoare': 'calcul' };
const FATA_EN = [['/en/guides', 'Guides'], ['/en/emergency', 'Emergencies'], ['/en/my-collection', 'My collection'], ['/en/about', 'About']];
const MeniuEn = ({ cale }) => <nav className="meniu" aria-label="Main">{FATA_EN.map(([u, t]) => <Link key={u} href={u} aria-current={PE(cale, u) ? 'page' : undefined}>{t}</Link>)}</nav>;
export default function Meniu({ local }) {
  const cale = usePathname();
  return limbaDin(cale) === 'en' ? <MeniuEn cale={cale} /> : <MeniuRo local={local} />;
}
function MeniuRo({ local }) {
  const cale = usePathname(), [desc, setDesc] = useState(false), ref = useRef(null), rest = [...REST, ...(local ? LOCAL : [])];
  useEffect(() => { setDesc(false); }, [cale]);
  useEffect(() => {
    if (!desc) return;
    const f = (e) => { if (e.type === 'keydown' ? e.key === 'Escape' : !ref.current?.contains(e.target)) setDesc(false); };
    addEventListener('pointerdown', f); addEventListener('keydown', f); return () => { removeEventListener('pointerdown', f); removeEventListener('keydown', f); };
  }, [desc]);
  return (
    <nav className="meniu" aria-label="Principal">
      {FATA.map(([u, t]) => <Link key={u} href={u} aria-current={PE(cale, u) ? 'page' : undefined}>{t}</Link>)}
      <div className="maimulte" ref={ref}>
        <button type="button" aria-expanded={desc} aria-controls="maimulte" data-aici={rest.some(([u]) => PE(cale, u)) || undefined} onClick={() => setDesc(!desc)}>Mai multe<ChevronDown size={17} aria-hidden="true" /></button>
        <div id="maimulte" hidden={!desc}>{rest.map(([u, t, i]) => <Link key={u} href={u} aria-current={PE(cale, u) ? 'page' : undefined}><Icon name={i} size={21} />{t}</Link>)}</div>
      </div>
    </nav>
  );
}
export function BaraJos({ local }) {
  const cale = usePathname();
  return limbaDin(cale) === 'en' ? (
    <nav className="jos patru" aria-label="Quick menu">{[['/en', 'Home', House], ['/en/guides', 'Guides', BookOpen], ['/en/emergency', 'Emergencies', Siren], ['/en/my-collection', 'Collection', Star]].map(([u, t, I]) => <Link key={u} href={u} aria-current={PE(cale, u) ? 'page' : undefined}><I size={22} strokeWidth={1.8} aria-hidden="true" />{t}</Link>)}</nav>
  ) : <BaraRo local={local} />;
}
function BaraRo({ local }) {
  const cale = usePathname(), d = useRef(null), toate = [...FATA.slice(1, 4).map(([u, t]) => [u, t, IC[u]]), ...REST.filter(([u]) => u !== '/colectia-mea'), ...(local ? LOCAL : [])];
  useEffect(() => { d.current?.close(); }, [cale]);
  return (
    <>
      <nav className="jos" aria-label="Meniu rapid">
        {[['/', 'Acasă', House], ['/cauta', 'Ghiduri', BookOpen], ['/urgente', 'Urgențe', Siren], ['/colectia-mea', 'Colecția', Star]].map(([u, t, I]) => (
          <Link key={u} href={u} aria-current={PE(cale, u) ? 'page' : undefined}><I size={22} strokeWidth={1.8} aria-hidden="true" />{t}</Link>
        ))}
        <button type="button" onClick={() => d.current.showModal()}><LayoutGrid size={22} strokeWidth={1.8} aria-hidden="true" />Meniu</button>
      </nav>
      <dialog className="foaie" ref={d} aria-label="Meniu" onClick={(e) => { if (e.target === d.current) d.current.close(); }}>
        <div><header><strong>Meniu</strong><button type="button" aria-label="Închide meniul" onClick={() => d.current.close()}><X size={24} aria-hidden="true" /></button></header>
          <ul>{toate.map(([u, t, i]) => <li key={u}><Link href={u} onClick={() => d.current.close()} aria-current={PE(cale, u) ? 'page' : undefined}><Icon name={i} size={25} />{t}</Link></li>)}</ul></div>
      </dialog>
    </>
  );
}
