import Link from 'next/link';
import { Printer, QrCode, ShieldCheck } from 'lucide-react';
import { catalog } from '@/lib/date';
import Cautare from '@/components/Cautare';
import Glob from '@/components/Glob';
import Icon from '@/components/Icon';
import Lista from '@/components/Lista';
import lat from './_img/lat.webp';
import mic from './_img/mic.webp';

// pozitiile pictogramelor din imagini, in procente: x, y, latime pe ecran lat; x, y, latime pe telefon
const SCENA = [
  ['Supraviețuire', 'supravietuire', 12.5, 25.5, 13, 13.75, 21.5, 24],
  ['Orientare', 'orientare-si-navigatie', 28.75, 36.5, 11.5],
  ['Scule și bricolaj', 'scule-si-bricolaj', 13.75, 72.5, 14.5, 13.75, 77, 24],
  ['Grădinărit', 'gradinarit-si-agricultura', 87.5, 25.5, 13, 86.25, 21.5, 24],
  ['Casă și instalații', 'casa-si-instalatii', 71.25, 36.5, 11.5],
  ['Auto și mecanică', 'auto-si-mecanica', 86.25, 73.5, 15, 86.25, 77, 24],
];

export default async function Acasa() {
  const { categorii, ghiduri } = await catalog();
  const nume = Object.fromEntries(categorii.map((c) => [c.slug, c.nume]));
  const lansare = ghiduri.filter((g, i, t) => g.gata && t.findIndex((x) => x.gata && x.categorie === g.categorie) === i).slice(0, 12);
  return (
    <>
      <section className="erou">
        <div className="scena">
          <picture>
            <source media="(max-width: 700px)" srcSet={mic.src} width={mic.width} height={mic.height} />
            <img src={lat.src} width={lat.width} height={lat.height} alt="" fetchPriority="high" />
          </picture>
          <Glob />
          {SCENA.map(([t, u, x, y, l, mx, my, ml]) => (
            <Link key={u} href={'/categorii/' + u} className={'punct' + (mx ? '' : ' doarlat')} style={{ '--x': x + '%', '--y': y + '%', '--l': l + '%', '--mx': mx + '%', '--my': my + '%', '--ml': ml + '%' }}><span>{t}</span></Link>
          ))}
        </div>
        <h1>Tot ce ai nevoie să știi.</h1>
        <p className="deviza">Cunoaște. Învață. Aplică.</p>
        <Cautare ghiduri={ghiduri} categorii={categorii} mare />
        <nav className="sase" aria-label="Domenii principale">
          {[['Reparații', 'casa-si-instalatii', 'wrench'], ['Supraviețuire', 'supravietuire', 'flame'], ['Grădinărit', 'gradinarit-si-agricultura', 'sprout'], ['Electronică și IT', 'electronica-si-it', 'cpu'], ['Orientare', 'orientare-si-navigatie', 'compass'], ['Mecanică', 'auto-si-mecanica', 'car']].map(([t, u, i]) => (
            <Link key={u} href={'/categorii/' + u}><Icon name={i} size={34} />{t}</Link>
          ))}
        </nav>
      </section>
      <section className="banda">
        <h2>Începe cu unul dintre ele</h2>
        <Lista ghiduri={lansare} nume={nume} />
        <p className="nota"><Link className="btn" href="/cauta">Toate cele {ghiduri.filter((g) => g.gata).length} de ghiduri</Link></p>
      </section>
      <section className="banda" id="categorii">
        <h2>Toate domeniile</h2>
        <div className="carduri">
          {[...categorii].sort((a, b) => (b.gata > 0) - (a.gata > 0)).map((c) => (
            <Link key={c.slug} href={'/categorii/' + c.slug} className="card">
              <i><Icon name={c.icon} size={28} /></i>
              <strong>{c.nume}</strong>
              <span>{c.descriere}</span>
              <small>{c.gata ? (c.gata === 1 ? '1 ghid gata' : c.gata + ' ghiduri gata') + ' din ' + c.total : 'În lucru'}</small>
            </Link>
          ))}
        </div>
      </section>
      <section className="banda trei">
        <div><Printer aria-hidden="true" /><h3>Se printează curat</h3><p>Fiecare ghid iese pe A4, alb-negru sau color, fără meniuri și fundaluri.</p></div>
        <div><QrCode aria-hidden="true" /><h3>Cod QR pe foaie</h3><p>De pe hârtie ajungi înapoi la ghid sau la filmul care îți arată mișcările.</p></div>
        <div><ShieldCheck aria-hidden="true" /><h3>Știi pe ce te bazezi</h3><p>Pericolele sunt primele, iar sursele și starea verificării apar la fiecare ghid.</p></div>
      </section>
    </>
  );
}
