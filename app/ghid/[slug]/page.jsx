import Link from 'next/link';
import { notFound } from 'next/navigation';
import QRCode from 'qrcode';
import { Clock, Gauge, TriangleAlert, ShieldCheck } from 'lucide-react';
import { catalog, ghid, SITE_URL } from '@/lib/date';
import Print from '@/components/Print';
import Lista from '@/components/Lista';
import { Limba, Traduce } from '@/components/Resurse';

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const g = (await catalog()).ghiduri.find((x) => x.slug === slug);
  return { title: g?.titlu, robots: g?.gata ? undefined : { index: false } };
}
const http = (u) => /^https?:\/\//.test(u || '');
const Qr = async ({ url, titlu, text }) => (
  <a className="qr" href={url}>
    <span dangerouslySetInnerHTML={{ __html: await QRCode.toString(url, { type: 'svg', margin: 2, errorCorrectionLevel: 'M' }) }} />
    <span><strong>{titlu}</strong>{text}</span>
  </a>
);

const Surse = ({ l }) => <ul>{l.map((s) => <li key={s.nume}>{http(s.url) ? <><a href={s.url} rel="noreferrer">{s.nume}</a>{s.limba && <> <Limba l={s.limba} /> <Traduce url={s.url} limbi={[s.limba]} titlu={s.nume} /></>}</> : s.nume}</li>)}</ul>;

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
  return (
    <article className="ghid">
      <header>
        {fir}<h1>{m.titlu}</h1><p className="intro">{d.rezumat}</p>
        <ul className="fise">
          <li><Gauge aria-hidden="true" /><span>Dificultate<b>{m.dificultate}</b></span></li>
          <li><Clock aria-hidden="true" /><span>Timp<b>{d.timp}</b></span></li>
          <li><TriangleAlert aria-hidden="true" /><span>Risc<b>{m.risc}</b></span></li>
          <li><ShieldCheck aria-hidden="true" /><span>Stare<b>{d.stare}</b></span></li>
        </ul>
        <Print />
      </header>
      {d.pericole?.length > 0 && <section className="pericol"><h2>Înainte să începi</h2><ul>{d.pericole.map((x) => <li key={x}>{x}</li>)}</ul></section>}
      {d.materiale?.length > 0 && <section><h2>Ce îți trebuie</h2><ul className="bife">{d.materiale.map((x) => <li key={x}>{x}</li>)}</ul></section>}
      {d.imagine && <figure className="plansa"><img src={'/media/' + d.imagine.fisier} alt={d.imagine.alt} /><figcaption>{d.imagine.text}</figcaption></figure>}
      <section><h2>Pas cu pas</h2>
        <ol className="pasi">{d.pasi.map((p, i) => (
          <li key={i} className={p.imagine ? 'cu' : ''}><div><h3>{p.titlu}</h3><p>{p.text}</p></div>{p.imagine && <img src={'/media/' + p.imagine} alt={p.alt || ''} />}</li>
        ))}</ol>
      </section>
      <div className="doua">
        {d.greseli?.length > 0 && <section><h2>Greșeli frecvente</h2><ul>{d.greseli.map((x) => <li key={x}>{x}</li>)}</ul></section>}
        {d.planb && <section><h2>Planul B</h2><p>{d.planb}</p></section>}
      </div>
      {d.intrebari?.length > 0 && <section><h2>Întrebări frecvente</h2><dl>{d.intrebari.map((x) => <div key={x.i}><dt>{x.i}</dt><dd>{x.r}</dd></div>)}</dl></section>}
      <section className="coduri">
        {d.video && http(d.video.url) && <Qr url={d.video.url} titlu="Vezi filmul" text={d.video.text} />}
        <Qr url={SITE_URL() + '/ghid/' + slug} titlu="Ghidul online" text="Scanează de pe foaia printată ca să ajungi la varianta la zi." />
      </section>
      <section className="surse"><h2>Surse</h2><Surse l={d.surse || []} />{d.maimult && <><h2>Mai multe detalii</h2><Surse l={d.maimult} /></>}<p>Actualizat: {d.actualizat}</p></section>
      <section className="noprint"><h2>Din aceeași categorie</h2><Lista ghiduri={alte} /></section>
    </article>
  );
}
