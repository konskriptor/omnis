'use client';
import { usePathname } from 'next/navigation';
import { limbaDin, T } from '@/lib/limba';
import { Printer } from 'lucide-react';
export default function Print() {
  const t = T(limbaDin(usePathname()));
  return <button type="button" className="btn" onClick={() => window.print()}><Printer size={20} aria-hidden="true" />{t('Printează sau salvează PDF')}</button>;
}
