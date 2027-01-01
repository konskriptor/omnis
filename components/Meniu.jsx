'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { BookOpen, ChevronDown, House, LayoutGrid, Siren, Star, X } from 'lucide-react';
import { limbaDin } from '@/lib/limba';
import Icon from '@/components/Icon';
const PE = (cale, u) => (u === '/' || u === '/en' ? cale === u : cale === u || cale.startsWith(u + '/') || (u === '/cauta' && /^\/(ghid|categorii)\//.test(cale)) || (u === '/en/tools' && cale.startsWith('/en/tool/')) || (u === '/en/academy' && cale.startsWith('/en/path/')) || (u === '/en/guides' && /^\/en\/(guide|category)\//.test(cale)));
// Meniul fiecarei limbi: fata = bara de sus, rest = „Mai multe”, jos = bara de pe telefon
const MENIU = {
  ro: {
    fata: [['/cauta', 'Ghiduri'], ['/academia', 'Academia', 'academia'], ['/scule', 'Scule', 'scule'], ['/calculatoare', 'Calculatoare', 'calcul'], ['/urgente', 'Urgențe']],
    rest: [['/gradina', 'Calendarul grădinii', 'calendar'], ['/navigator', 'Navigator', 'navigator'], ['/offline', 'Fără internet', 'offline'], ['/colectia-mea', 'Colecția mea', 'stea'], ['/resurse', 'Resurse', 'resurse']],
    local: [['/identifica', 'Identifică', 'identifica'], ['/asistent', 'Asistent', 'asistent'], ['/biblioteca', 'Biblioteca', 'biblioteca']],
    jos: [['/', 'Acasă', House], ['/cauta', 'Ghiduri', BookOpen], ['/urgente', 'Urgențe', Siren], ['/colectia-mea', 'Colecția', Star]],
    t: { principal: 'Principal', multe: 'Mai multe', meniu: 'Meniu', rapid: 'Meniu rapid', inchide: 'Închide meniul' },
  },
  en: {
    fata: [['/en/guides', 'Guides'], ['/en/academy', 'Academy', 'academia'], ['/en/tools', 'Tools', 'scule'], ['/en/calculators', 'Calculators', 'calcul'], ['/en/emergency', 'Emergencies']],
    rest: [['/en/garden-calendar', 'Garden calendar', 'calendar'], ['/en/navigator', 'Navigator', 'navigator'], ['/en/offline', 'Offline', 'offline'], ['/en/my-collection', 'My collection', 'stea'], ['/en/resources', 'Resources', 'resurse']],
    local: [['/en/identify', 'Identify', 'identifica']],
    jos: [['/en', 'Home', House], ['/en/guides', 'Guides', BookOpen], ['/en/emergency', 'Emergencies', Siren], ['/en/my-collection', 'Collection', Star]],
    t: { principal: 'Main', multe: 'More', meniu: 'Menu', rapid: 'Quick menu', inchide: 'Close menu' },
  },
};
export default function Meniu({ local }) {
  const cale = usePathname(), M = MENIU[limbaDin(cale)], [desc, setDesc] = useState(false), ref = useRef(null), rest = [...M.rest, ...(local && M.local ? M.local : [])];
  useEffect(() => { setDesc(false); }, [cale]);
  useEffect(() => {
    if (!desc) return;
    const f = (e) => { if (e.type === 'keydown' ? e.key === 'Escape' : !ref.current?.contains(e.target)) setDesc(false); };
    addEventListener('pointerdown', f); addEventListener('keydown', f); return () => { removeEventListener('pointerdown', f); removeEventListener('keydown', f); };
  }, [desc]);
  return (
    <nav className="meniu" aria-label={M.t.principal}>
      {M.fata.map(([u, t]) => <Link key={u} href={u} aria-current={PE(cale, u) ? 'page' : undefined}>{t}</Link>)}
      <div className="maimulte" ref={ref}>
        <button type="button" aria-expanded={desc} aria-controls="maimulte" data-aici={rest.some(([u]) => PE(cale, u)) || undefined} onClick={() => setDesc(!desc)}>{M.t.multe}<ChevronDown size={17} aria-hidden="true" /></button>
        <div id="maimulte" hidden={!desc}>{rest.map(([u, t, i]) => <Link key={u} href={u} aria-current={PE(cale, u) ? 'page' : undefined}><Icon name={i} size={21} />{t}</Link>)}</div>
      </div>
    </nav>
  );
}
export function BaraJos({ local }) {
  const cale = usePathname(), d = useRef(null), M = MENIU[limbaDin(cale)], toate = [...M.fata, ...M.rest, ...(local && M.local ? M.local : [])].filter(([u, , i]) => i && !M.jos.some(([x]) => x === u));
  useEffect(() => { d.current?.close(); }, [cale]);
  return (
    <>
      <nav className="jos" aria-label={M.t.rapid}>
        {M.jos.map(([u, t, I]) => (
          <Link key={u} href={u} aria-current={PE(cale, u) ? 'page' : undefined}><I size={22} strokeWidth={1.8} aria-hidden="true" />{t}</Link>
        ))}
        <button type="button" onClick={() => d.current.showModal()}><LayoutGrid size={22} strokeWidth={1.8} aria-hidden="true" />{M.t.meniu}</button>
      </nav>
      <dialog className="foaie" ref={d} aria-label={M.t.meniu} onClick={(e) => { if (e.target === d.current) d.current.close(); }}>
        <div><header><strong>{M.t.meniu}</strong><button type="button" aria-label={M.t.inchide} onClick={() => d.current.close()}><X size={24} aria-hidden="true" /></button></header>
          <ul>{toate.map(([u, t, i]) => <li key={u}><Link href={u} onClick={() => d.current.close()} aria-current={PE(cale, u) ? 'page' : undefined}><Icon name={i} size={25} />{t}</Link></li>)}</ul></div>
      </dialog>
    </>
  );
}
