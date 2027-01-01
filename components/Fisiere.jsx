'use client';
import { useEffect, useState } from 'react';
import { FileDown } from 'lucide-react';
import Icon from '@/components/Icon';
const mb = (o) => (o / 1e6).toLocaleString('ro-RO', { maximumFractionDigits: 1 }) + ' MB', de = (n) => (n % 100 >= 20 || n % 100 === 0 ? n + ' de' : n);
export default function Fisiere({ lista }) {
  const [fara, setFara] = useState(false), [luat, setLuat] = useState('');
  useEffect(() => { const f = () => setFara(!navigator.onLine); f(); addEventListener('online', f); addEventListener('offline', f); return () => { removeEventListener('online', f); removeEventListener('offline', f); }; }, []);
  if (fara) return <p className="mesaj neutru">Fișierele PDF descărcate mai devreme sunt în dosarul Descărcări al dispozitivului. Ca să iei altele ai nevoie de internet.</p>;
  return (
    <div className="pachete fisiere">
      <div aria-live="polite">{luat && <p className="mesaj bine">Am pornit descărcarea pentru {luat}. Îl găsești în dosarul Descărcări. Pe iPhone e în aplicația Fișiere.</p>}</div>
      <ul>{lista.map((p) => (
        <li key={p.id} className={p.id === 'tot' ? 'totul' : undefined}>
          <i className={'sem ' + (p.id === 'tot' ? 'atelier' : p.id)}><Icon name={p.icon} size={26} /></i>
          <div><strong>{p.nume}</strong><span>{de(p.ghiduri)} ghiduri, {de(p.pagini)} pagini, {mb(p.octeti)}</span></div>
          <div className="butoane"><a className="btn" href={'/descarca/' + p.fisier} download={p.fisier} aria-label={'Descarcă PDF: ' + p.nume} onClick={() => setLuat(p.fisier)}><FileDown size={19} aria-hidden="true" />Descarcă PDF</a></div>
        </li>
      ))}</ul>
    </div>
  );
}
