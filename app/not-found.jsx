import Link from 'next/link';
import { headers } from 'next/headers';
import { cale, T } from '@/lib/limba';
export default async function N() { const l = (await headers()).get('x-omnis-limba') === 'en' ? 'en' : 'ro', t = T(l); return <section className="banda sus"><h1>{t('Pagina nu există')}</h1><p className="intro">{t('Poate a fost mutată. Caută ghidul în lista completă.')}</p><p><Link className="btn" href={cale(l, 'cauta')}>{t('Toate ghidurile')}</Link></p></section>; }
