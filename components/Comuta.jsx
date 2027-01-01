'use client';
import { usePathname } from 'next/navigation';
import { limbaDin } from '@/lib/limba';
// Trece la aceeasi pagina in cealalta limba, daca exista (o spune hreflang), altfel la prima pagina
export default function Comuta() {
  const en = limbaDin(usePathname()) === 'en', l = en ? 'ro' : 'en';
  const mergi = (e) => { const x = document.querySelector('link[rel="alternate"][hreflang="' + l + '"]'); if (!x) return; e.preventDefault(); location.assign(new URL(x.href).pathname); };
  return <a className="comuta noprint" href={en ? '/' : '/en'} hrefLang={l} lang={l} onClick={mergi} aria-label={en ? 'Română' : 'English'}>{l.toUpperCase()}</a>;
}
