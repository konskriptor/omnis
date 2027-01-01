import '@fontsource-variable/sora';
import '@fontsource-variable/manrope';
import './globals.css';
import Link from 'next/link';
import { headers } from 'next/headers';
import { Phone } from 'lucide-react';
import Aplicatie from '@/components/Aplicatie';
import Meniu, { BaraJos } from '@/components/Meniu';
import Comuta from '@/components/Comuta';
import { cale, T } from '@/lib/limba';
import { adresaLocala } from '@/lib/arhive';
import pkg from '@/package.json';
import { SITE_URL } from '@/lib/date';

const limba = async () => ((await headers()).get('x-omnis-limba') === 'en' ? 'en' : 'ro');
export async function generateMetadata() {
  const t = T(await limba());
  return {
    metadataBase: new URL(SITE_URL()),
    icons: { icon: '/icon.svg', apple: '/apple-touch-icon.png' }, appleWebApp: { capable: true, title: 'OMNIS', statusBarStyle: 'black-translucent' }, formatDetection: { telephone: false },
    title: { default: 'OMNIS – ' + t('Tot ce ai nevoie să știi'), template: '%s – OMNIS' },
    description: t('Ghiduri practice în română pentru reparații, supraviețuire, casă, grădină și multe altele. Gata de printat, fără reclame.'),
  };
}
export const viewport = { themeColor: '#060f2b', width: 'device-width', initialScale: 1, viewportFit: 'cover' };
export const dynamic = 'force-dynamic';

export default async function Layout({ children }) {
  // asistentul si biblioteca exista doar in reteaua locala, deci nu le aratam pe internet
  const h = await headers(), l = await limba(), t = T(l), ro = l === 'ro', local = !h.get('cf-connecting-ip') && adresaLocala(h.get('host'));
  return (
    <html lang={l}>
      <body>
        <a className="sari" href="#continut">{t('Sari la conținut')}</a>
        <header className="bara">
          <Link href={cale(l, 'acasa')} className="logo">
            <svg viewBox="0 0 32 32" width="32" height="32" aria-hidden="true"><path d="M16 1 31 16 16 31 1 16Z" fill="#1f5eff" /><path d="M16 1 31 16H1Z" fill="#5a8bff" /><circle cx="16" cy="16" r="5.5" fill="#06123a" /><circle cx="16" cy="16" r="2.5" fill="#4de8ff" /></svg>
            OMNIS
          </Link>
          <Meniu local={Boolean(local)} />
          <Comuta />
          <a className="urgenta" href="tel:112" aria-label={t('Urgență') + ': 112'}><Phone size={18} aria-hidden="true" /><span>{t('Urgență')}: </span>112</a>
        </header>
        <Aplicatie versiune={pkg.version} />
        <main id="continut">{children}</main>
        <footer>
          <div className="subsol">
            <section>
              <h2>{t('De ce există Omnis?')}</h2>
              <p>{t('Pentru că internetul ar trebui să fie o bibliotecă și un atelier, nu un panou publicitar. Acest loc este dedicat celor care pun întrebări, celor care desfac lucruri ca să vadă ce e înăuntru și celor care cred în satisfacția lucrului făcut cu propriile mâini.')}</p>
            </section>
            <nav aria-label={t('Subsol')}>
              {ro ? <>
              <Link href="/despre">Despre proiect</Link>
              <Link href="/academia">Academia</Link>
              <Link href="/scule">Enciclopedia sculelor</Link>
              <Link href="/gradina">Calendarul grădinii</Link>
              <Link href="/navigator">Navigator</Link>
              <Link href="/offline">Folosește fără internet</Link>
              <Link href="/colectia-mea">Colecția mea</Link>
              <Link href="/fotografii">Fotografii și autori</Link>
              <Link href="/resurse">Resurse în alte limbi</Link>
              <Link href="/contact">Contact / Propune un subiect</Link>
              <Link href="/confidentialitate">Politica de confidențialitate</Link>
              {local && <><Link href="/identifica">Identifică o piesă</Link><Link href="/biblioteca">Biblioteca offline</Link><Link href="/asistent">Asistent de căutare</Link></>}
              </> : ['despre', 'academia', 'scule', 'calculatoare', 'gradina', 'navigator', 'offline', 'colectia', 'fotografii', 'resurse', 'contact', 'confidentialitate', ...(local ? ['identifica'] : [])].map((k) => <Link key={k} href={cale(l, k)}>{t('subsol:' + k)}</Link>)}
            </nav>
          </div>
          <p className="copy"><span>© 2026-2027 Omnis • {t('Fără reclame, mereu.')}</span><span>{t('Construit de Aurelian Dică (Bobi aka Neuron).')}</span></p>
          <p className="copy limbi">{t('Citește OMNIS în')}: {ro ? <a lang="en" hrefLang="en" href="/en">English</a> : <a lang="ro" hrefLang="ro" href="/">Română</a>}<span>{t('tradus automat')}:</span>{[['fr', 'Français'], ['de', 'Deutsch'], ['es', 'Español'], ['it', 'Italiano'], ['hu', 'Magyar']].map(([k, n]) => <a key={k} lang={k} rel="noreferrer" href={'https://translate.google.com/translate?sl=ro&tl=' + k + '&u=' + encodeURIComponent(SITE_URL() + '/')}>{n}</a>)}</p>
          <p className="copy">{t('Ghidurile sunt orientative. La lucrări cu risc ridicat, cheamă un specialist.')}</p>
        </footer>
        <BaraJos local={Boolean(local)} />
      </body>
    </html>
  );
}
