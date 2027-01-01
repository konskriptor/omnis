'use client';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { cale, limbaDin, T } from '@/lib/limba';
import Link from 'next/link';
import { improspateaza } from '@/lib/pachete';
import { WifiOff } from 'lucide-react';
export default function Aplicatie({ versiune }) {
  const l = limbaDin(usePathname()), t = T(l);
  const [fara, setFara] = useState(false);
  useEffect(() => {
    if (window.isSecureContext && 'serviceWorker' in navigator) navigator.serviceWorker.register('/sw.js').catch(() => {});
    const r = () => setFara(!navigator.onLine), i = (e) => { e.preventDefault(); window.omnisInstalare = e; dispatchEvent(new Event('omnis-instalare')); };
    r(); addEventListener('online', r); addEventListener('offline', r); addEventListener('beforeinstallprompt', i);
    const t = setTimeout(() => improspateaza(versiune).catch(() => {}), 3000);
    return () => { clearTimeout(t); removeEventListener('online', r); removeEventListener('offline', r); removeEventListener('beforeinstallprompt', i); };
  }, [versiune]);
  return fara ? <p className="faranet noprint" role="status"><WifiOff size={18} aria-hidden="true" />{t('Ești fără internet.')} <Link href={cale(l, 'offline', '#aplicatie')}>{t('Vezi ghidurile descărcate')}</Link></p> : null;
}
