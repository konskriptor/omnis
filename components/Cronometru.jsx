'use client';
import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { limbaDin, T } from '@/lib/limba';
import { Timer } from 'lucide-react';
const f = (s) => Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
export default function Cronometru({ minute }) {
  const t = T(limbaDin(usePathname()));
  const [sf, setSf] = useState(0), [ramas, setRamas] = useState(0), [gata, setGata] = useState(false), ctx = useRef(null);
  useEffect(() => {
    if (!sf) return;
    const bate = () => {
      const r = Math.max(0, Math.ceil((sf - Date.now()) / 1000)); setRamas(r);
      if (r) return;
      setSf(0); setGata(true); navigator.vibrate?.([300, 150, 300, 150, 300]);
      const a = ctx.current;
      if (a) for (let i = 0; i < 4; i++) { const o = a.createOscillator(), g = a.createGain(); o.frequency.value = 880; g.gain.value = 0.25; o.connect(g).connect(a.destination); o.start(a.currentTime + i * 0.5); o.stop(a.currentTime + i * 0.5 + 0.25); }
    };
    bate(); const id = setInterval(bate, 500); return () => clearInterval(id);
  }, [sf]);
  useEffect(() => () => { ctx.current?.close(); }, []);
  const porneste = (m) => { try { ctx.current ??= new AudioContext(); ctx.current.resume(); } catch { /* fara sunet */ } setGata(false); setRamas(m * 60); setSf(Date.now() + m * 60000); };
  return (
    <div className="crono noprint">
      {sf ? <><span role="timer"><Timer size={18} aria-hidden="true" />{f(ramas)}</span><button type="button" onClick={() => setSf(0)}>{t('Oprește')}</button></>
        : <button type="button" onClick={() => porneste(minute)}><Timer size={18} aria-hidden="true" />{t('Cronometru')} {minute} min</button>}
      <b role="status">{gata ? t('Timpul a trecut. Verifică pasul.') : ''}</b>
    </div>
  );
}
