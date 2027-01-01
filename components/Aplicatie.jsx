'use client';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { limbaDin } from '@/lib/limba';
import Link from 'next/link';
import { improspateaza } from '@/lib/pachete';
import { WifiOff } from 'lucide-react';
export default function Aplicatie({ versiune }) {
  const en = limbaDin(usePathname()) === 'en';
  const [fara, setFara] = useState(false);
  useEffect(() => {
    if (window.isSecureContext && 'serviceWorker' in navigator) navigator.serviceWorker.register('/sw.js').catch(() => {});
    const r = () => setFara(!navigator.onLine), i = (e) => { e.preventDefault(); window.omnisInstalare = e; dispatchEvent(new Event('omnis-instalare')); };
    r(); addEventListener('online', r); addEventListener('offline', r); addEventListener('beforeinstallprompt', i);
    const t = setTimeout(() => improspateaza(versiune).catch(() => {}), 3000);
    return () => { clearTimeout(t); removeEventListener('online', r); removeEventListener('offline', r); removeEventListener('beforeinstallprompt', i); };
  }, [versiune]);
  return fara ? en ? <p className="faranet noprint" role="status"><WifiOff size={18} aria-hidden="true" />You are offline. Pages you have already opened still work.</p> : <p className="faranet noprint" role="status"><WifiOff size={18} aria-hidden="true" />Ești fără internet. <Link href="/offline#aplicatie">Vezi ghidurile descărcate</Link></p> : null;
}
