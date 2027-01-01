import Link from 'next/link';
import { notFound } from 'next/navigation';
import QRCode from 'qrcode';
import { Clock, Gauge, TriangleAlert, ShieldCheck } from 'lucide-react';
import { scule } from '@/lib/module';
import { catalog, ghid, SITE_URL } from '@/lib/date';
import { Actiuni, Materiale, Pasi, Terminat } from '@/components/Lucru';
import Print from '@/components/Print';
import Lista from '@/components/Lista';
import { Limba, Traduce } from '@/components/Resurse';

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const g = (await catalog()).ghiduri.find((x) => x.slug === slug);
  const d = g?.gata ? await ghid(slug) : null;
  return { title: g?.titlu, description: d?.rezumat, alternates: { canonical: '/ghid/' + slug }, robots: g?.gata ? undefined : { index: false } };
}
const http = (u) => /^https?:\/\//.test(u || '');
const Qr = async ({ url, titlu, text }) => (
  <a className="qr" href={url}>
    <span dangerouslySetInnerHTML={{ __html: await QRCode.toString(url, { type: 'svg', margin: 2, errorCorrectionLevel: 'M' }) }} />
    <span><strong>{titlu}</strong>{text}</span>
  </a>
);

const Surse = ({ l }) => <ul>{l.map((s) => <li key={s.nume}>{http(s.url) ? <><a href={s.url} rel="noreferrer">{s.nume}</a>{s.limba && <> <Limba l={s.limba} /> <Traduce url={s.url} limbi={[s.limba]} titlu={s.nume} /></>}</> : s.nume}</li>)}</ul>;

// „15-20 de minute” devine un cronometru de 20; intervalele din propozitie raman scrise langa el
const minute = (t) => { const x = /(?:(\d+)\s*-\s*)?(\d+) (?:de )?minute/.exec(t || ''), n = x && Number(x[2]); return n >= 1 && n <= 180 ? n : null; };

export default async function Ghid({ params }) {
  const { slug } = await params;
  const { categorii, ghiduri } = await catalog();
  const m = ghiduri.find((x) => x.slug === slug);
  if (!m) notFound();
  const cat = categorii.find((c) => c.slug === m.categorie);
  const d = await ghid(slug);
  const alte = ghiduri.filter((g) => g.categorie === m.categorie && g.slug !== slug).sort((a, b) => b.gata - a.gata).filter((g, _, t) => g.gata || !t[0].gata).slice(0, 4);
  const fir = <p className="fir"><Link href="/">Acasă</Link> / <Link href={'/categorii/' + cat.slug}>{cat.nume}</Link></p>;
  if (!d) return (
    <section className="banda sus">
      {fir}<h1>{m.titlu}</h1>
      <p className="intro">Ghidul este în pregătire. Îl publicăm după ce îl scriem.</p>
      <p className="nota">Dificultate: {m.dificultate.toLowerCase()} · Risc: {m.risc.toLowerCase()}</p>
      <h2>Din aceeași categorie</h2><Lista ghiduri={alte} />
    </section>
  );
  const g = { slug, titlu: m.titlu }, unelte = (await scule()).filter((s) => s.ghiduri.includes(slug));
  const pasi = d.pasi.map((p) => ({ ...p, minute: minute(p.text) }));
  const cuprins = [['siguranta', 'Înainte să începi', d.pericole?.length], ['materiale', 'Ce îți trebuie', d.materiale?.length], ['pasi', 'Pas cu pas', 1], ['greseli', 'Greșeli frecvente', d.greseli?.length], ['planb', 'Planul B', d.planb], ['intrebari', 'Întrebări frecvente', d.intrebari?.length], ['surse', 'Surse', 1]].filter((x) => x[2]);
  return (
    <div className="ghid-pagina">
    <nav className="cuprins noprint" aria-label="Cuprins"><strong>În ghid</strong>{cuprins.map(([u, t]) => <a key={u} href={'#' + u}>{t}</a>)}</nav>
    <article className="ghid">
      <header>
        {fir}<h1>{m.titlu}</h1><p className="intro">{d.rezumat}</p>
        <ul className="fise">
          <li><Gauge aria-hidden="true" /><span>Dificultate<b>{m.dificultate}</b></span></li>
          <li><Clock aria-hidden="true" /><span>Timp<b>{d.timp}</b></span></li>
          <li><TriangleAlert aria-hidden="true" /><span>Risc<b>{m.risc}</b></span></li>
          <li><ShieldCheck aria-hidden="true" /><span>Stare<b>{d.stare}</b></span></li>
        </ul>
        <div className="actiuni noprint"><Print /><Actiuni g={g} /></div>
      </header>
      {d.pericole?.length > 0 && <section className="pericol" id="siguranta"><h2>Înainte să începi</h2><ul>{d.pericole.map((x) => <li key={x}>{x}</li>)}</ul></section>}
      {d.materiale?.length > 0 && <section id="materiale"><h2>Ce îți trebuie</h2><Materiale g={g} lista={d.materiale} />{unelte.length > 0 && <p className="cuscule noprint">Cum folosești sculele: {unelte.map((s, i) => <span key={s.slug}>{i > 0 && ', '}<Link href={'/scule/' + s.slug}>{s.nume.toLowerCase().replace('torx', 'Torx')}</Link></span>)}</p>}</section>}
      {d.imagine && <figure className="plansa"><img src={'/media/' + d.imagine.fisier} alt={d.imagine.alt} /><figcaption>{d.imagine.text}</figcaption></figure>}
      <section id="pasi"><h2>Pas cu pas</h2>
        <Pasi g={g} pasi={pasi} />
        <Terminat g={g} />
      </section>
      <div className="doua">
        {d.greseli?.length > 0 && <section id="greseli"><h2>Greșeli frecvente</h2><ul>{d.greseli.map((x) => <li key={x}>{x}</li>)}</ul></section>}
        {d.planb && <section id="planb"><h2>Planul B</h2><p>{d.planb}</p></section>}
      </div>
      {d.intrebari?.length > 0 && <section id="intrebari"><h2>Întrebări frecvente</h2><dl>{d.intrebari.map((x) => <div key={x.i}><dt>{x.i}</dt><dd>{x.r}</dd></div>)}</dl></section>}
      <section className="coduri">
        {d.video && http(d.video.url) && <Qr url={d.video.url} titlu="Vezi filmul" text={d.video.text} />}
        <Qr url={SITE_URL() + '/ghid/' + slug} titlu="Ghidul online" text="Scanează de pe foaia printată ca să ajungi la varianta la zi." />
      </section>
      <section className="surse" id="surse"><h2>Surse</h2><Surse l={d.surse || []} />{d.maimult && <><h2>Mai multe detalii</h2><Surse l={d.maimult} /></>}<p>Actualizat: {d.actualizat}. <Link className="noprint" href={'/contact?ghid=' + slug}>Raportează o greșeală</Link></p></section>
      <section className="noprint"><h2>Din aceeași categorie</h2><Lista ghiduri={alte} /></section>
    </article>
    </div>
  );
}
