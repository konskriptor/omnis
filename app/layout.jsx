import '@fontsource-variable/sora';
import '@fontsource-variable/manrope';
import './globals.css';
import Link from 'next/link';
import { headers } from 'next/headers';
import { Phone } from 'lucide-react';
import { adresaLocala } from '@/lib/arhive';
import { SITE_URL } from '@/lib/date';

export const metadata = {
  title: { default: 'OMNIS – Tot ce ai nevoie să știi', template: '%s – OMNIS' },
  description: 'Ghiduri practice în română pentru reparații, supraviețuire, casă, grădină și multe altele. Gata de printat, fără reclame.',
};
export const viewport = { themeColor: '#06123a', width: 'device-width', initialScale: 1 };
export const dynamic = 'force-dynamic';

export default async function Layout({ children }) {
  // asistentul si biblioteca exista doar in reteaua locala, deci nu le aratam pe internet
  const h = await headers(), local = !h.get('cf-connecting-ip') && adresaLocala(h.get('host'));
  return (
    <html lang="ro">
      <body>
        <a className="sari" href="#continut">Sari la conținut</a>
        <header className="bara">
          <Link href="/" className="logo">
            <svg viewBox="0 0 32 32" width="32" height="32" aria-hidden="true"><path d="M16 1 31 16 16 31 1 16Z" fill="#1f5eff" /><path d="M16 1 31 16H1Z" fill="#5a8bff" /><circle cx="16" cy="16" r="5.5" fill="#06123a" /><circle cx="16" cy="16" r="2.5" fill="#4de8ff" /></svg>
            OMNIS
          </Link>
          <nav aria-label="Principal"><Link href="/#categorii">Categorii</Link><Link href="/cauta">Toate ghidurile</Link><Link href="/resurse">Resurse</Link>{local && <><Link href="/biblioteca">Biblioteca</Link><Link href="/asistent">Asistent</Link></>}</nav>
          <a className="urgenta" href="tel:112"><Phone size={18} aria-hidden="true" />Urgență: 112</a>
        </header>
        <main id="continut">{children}</main>
        <footer>
          <div className="subsol">
            <section>
              <h2>De ce există Omnis?</h2>
              <p>Pentru că internetul ar trebui să fie o bibliotecă și un atelier, nu un panou publicitar. Acest loc este dedicat celor care pun întrebări, celor care desfac lucruri ca să vadă ce e înăuntru și celor care cred în satisfacția lucrului făcut cu propriile mâini.</p>
            </section>
            <nav aria-label="Subsol">
              <Link href="/despre">Despre proiect</Link>
              <Link href="/resurse">Resurse în alte limbi</Link>
              <Link href="/contact">Contact / Propune un subiect</Link>
              <Link href="/confidentialitate">Politica de confidențialitate</Link>
              {local && <><Link href="/biblioteca">Biblioteca offline</Link><Link href="/asistent">Asistent de căutare</Link></>}
            </nav>
          </div>
          <p className="copy"><span>© 2026 Omnis • Fără reclame, mereu.</span><span>Construit de Aurelian (Bobi).</span></p>
          <p className="copy limbi">Citește OMNIS în: {[['en', 'English'], ['fr', 'Français'], ['de', 'Deutsch'], ['es', 'Español'], ['it', 'Italiano'], ['hu', 'Magyar']].map(([k, n]) => <a key={k} lang={k} rel="noreferrer" href={'https://translate.google.com/translate?sl=ro&tl=' + k + '&u=' + encodeURIComponent(SITE_URL() + '/')}>{n}</a>)}</p>
          <p className="copy">Ghidurile sunt orientative. La lucrări cu risc ridicat, cheamă un specialist.</p>
        </footer>
      </body>
    </html>
  );
}
