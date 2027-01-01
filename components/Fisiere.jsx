'use client';
import { useEffect, useState } from 'react';
import { FileDown } from 'lucide-react';
import Icon from '@/components/Icon';
import { LOCALE, T } from '@/lib/limba';
import { useLimba } from '@/lib/useT';
export default function Fisiere({ lista }) {
  const l = useLimba(), t = T(l), mb = (o) => (o / 1e6).toLocaleString(LOCALE[l], { maximumFractionDigits: 1 }) + ' MB', de = (n) => (l === 'ro' && (n % 100 >= 20 || n % 100 === 0) ? n + ' de' : n);
  const [fara, setFara] = useState(false), [luat, setLuat] = useState('');
  useEffect(() => { const f = () => setFara(!navigator.onLine); f(); addEventListener('online', f); addEventListener('offline', f); return () => { removeEventListener('online', f); removeEventListener('offline', f); }; }, []);
  if (fara) return <p className="mesaj neutru">{t('Fișierele PDF descărcate mai devreme sunt în dosarul Descărcări al dispozitivului. Ca să iei altele ai nevoie de internet.')}</p>;
  return (
    <div className="pachete fisiere">
      <div aria-live="polite">{luat && <p className="mesaj bine">{t('Am pornit descărcarea pentru {f}. Îl găsești în dosarul Descărcări. Pe iPhone e în aplicația Fișiere.', { f: luat })}</p>}</div>
      <ul>{lista.map((p) => (
        <li key={p.id} className={p.id === 'tot' ? 'totul' : undefined}>
          <i className={'sem ' + (p.id === 'tot' ? 'atelier' : p.id)}><Icon name={p.icon} size={26} /></i>
          <div><strong>{p.nume}</strong><span>{t('{n} ghiduri', { n: de(p.ghiduri) })}, {t('{n} pagini', { n: de(p.pagini) })}, {mb(p.octeti)}</span></div>
          <div className="butoane"><a className="btn" href={'/descarca/' + p.fisier} download={p.fisier} aria-label={t('Descarcă PDF') + ': ' + p.nume} onClick={() => setLuat(p.fisier)}><FileDown size={19} aria-hidden="true" />{t('Descarcă PDF')}</a></div>
        </li>
      ))}</ul>
    </div>
  );
}
