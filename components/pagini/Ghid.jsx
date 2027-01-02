import Link from 'next/link';
import { notFound } from 'next/navigation';
import QRCode from 'qrcode';
import { Clock, Gauge, TriangleAlert, ShieldCheck, Coins, Users } from 'lucide-react';
import { poze, scule, trasee } from '@/lib/module';
import { adrese, cale, LOCALE, T } from '@/lib/limba';
import Foto from '@/components/Foto';
import Numere from '@/components/Numere';
import { catalog, ghid, inLimbi, SITE_URL } from '@/lib/date';
import { Actiuni, Materiale, Pasi, Terminat } from '@/components/Lucru';
import Print from '@/components/Print';
import { COST, OAMENI } from '@/lib/cost';
import Icon from '@/components/Icon';
import Lista from '@/components/Lista';
import { Limba, Traduce } from '@/components/Resurse';

const LUNI = ['ianuarie', 'februarie', 'martie', 'aprilie', 'mai', 'iunie', 'iulie', 'august', 'septembrie', 'octombrie', 'noiembrie', 'decembrie'];
const data = (s, l) => { const x = l !== 'ro' && /^(\d+) (\S+) (\d{4})$/.exec(s), i = x && LUNI.indexOf(x[2]); return x && i >= 0 ? new Date(Date.UTC(x[3], i, x[1])).toLocaleDateString(LOCALE[l], { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }) : s; };
export async function metaGhid(l, slug) {
  const g = (await catalog(l)).ghiduri.find((x) => x.slug === slug);
  const d = g?.gata ? await ghid(g.ro, l) : null;
  return g ? { title: g.titlu, description: d?.rezumat, alternates: adrese(l, 'ghid', await inLimbi('ghiduri', g.ro)), robots: g.gata ? undefined : { index: false } } : {};
}
const http = (u) => /^https?:\/\//.test(u || '');
const Qr = async ({ url, titlu, text }) => (
  <a className="qr" href={url}>
    <span dangerouslySetInnerHTML={{ __html: await QRCode.toString(url, { type: 'svg', margin: 2, errorCorrectionLevel: 'M' }) }} />
    <span><strong>{titlu}</strong>{text}</span>
  </a>
);

const Surse = ({ lista, l }) => <ul>{lista.map((s) => <li key={s.nume}>{http(s.url) ? <><a href={s.url} rel="noreferrer">{s.nume}</a>{s.limba && <> <Limba l={s.limba} in_={l} /> <Traduce url={s.url} limbi={[s.limba]} titlu={s.nume} in_={l} /></>}</> : s.nume}</li>)}</ul>;

// „15-20 de minute” devine un cronometru de 20; intervalele din propozitie raman scrise langa el
const minute = (t) => { const x = /(?:(\d+)\s*-\s*)?(\d+) (?:de )?minute/.exec(t || ''), n = x && Number(x[2]); return n >= 1 && n <= 180 ? n : null; };

export default async function Ghid({ l, slug }) {
  const t = T(l), { categorii, ghiduri } = await catalog(l);
  const m = ghiduri.find((x) => x.slug === slug);
  if (!m) notFound();
  const cat = categorii.find((c) => c.slug === m.categorie);
  const d = m.gata ? await ghid(m.ro, l) : null;
  const alte = ghiduri.filter((g) => g.categorie === m.categorie && g.slug !== slug).sort((a, b) => b.gata - a.gata).filter((g, _, t) => g.gata || !t[0].gata).slice(0, 4);
  const fir = <p className="fir"><Link href={cale(l, 'acasa')}>{t('Acasă')}</Link> / <Link href={cale(l, 'categorie', cat.slug)}>{cat.nume}</Link></p>;
  if (!d) return (
    <section className="banda sus">
      {fir}<h1>{m.titlu}</h1>
      <p className="intro">Ghidul este în pregătire. Îl publicăm după ce îl scriem.</p>
      <p className="nota">Dificultate: {m.dificultate.toLowerCase()} · Risc: {m.risc.toLowerCase()}</p>
      <h2>{t('Din aceeași categorie')}</h2><Lista l={l} ghiduri={alte} />
    </section>
  );
  const g = { slug: m.ro, titlu: m.titlu }, unelte = (await scule(l)).filter((s) => s.ghiduri.includes(m.ro));
  const P = await poze(), chei = (s) => P['ghid/' + m.ro + s];
  // traseele din Academie in care apare ghidul, cu locul lui si ce urmeaza
  const inTrasee = (await trasee(l)).map((x) => { const S = x.module.flatMap((y) => y.ghiduri).map((r) => ghiduri.find((y) => y.ro === r && y.gata)).filter(Boolean), i = S.findIndex((y) => y.ro === m.ro); return i >= 0 && { x, loc: i + 1, din: S.length, urm: S[i + 1] }; }).filter(Boolean);
  const pasi = d.pasi.map((p, i) => ({ ...p, foto: p.imagine ? undefined : chei('#' + (i + 1)) && <Foto p={chei('#' + (i + 1))} l={l} />, minute: minute(p.ro || p.text) }));
  const cuprins = [['siguranta', 'Înainte să începi', d.pericole?.length], ['materiale', 'Ce îți trebuie', d.materiale?.length], ['pasi', 'Pas cu pas', 1], ['greseli', 'Greșeli frecvente', d.greseli?.length], ['planb', 'Planul B', d.planb], ['intrebari', 'Întrebări frecvente', d.intrebari?.length], ['surse', 'Surse', 1]].filter((x) => x[2]);
  return (
    <div className="ghid-pagina">
    <nav className="cuprins noprint" aria-label={t('Cuprins')}><strong>{t('În ghid')}</strong>{cuprins.map(([u, x]) => <a key={u} href={'#' + u}>{t(x)}</a>)}</nav>
    <article className="ghid">
      <header>
        {fir}<h1>{m.titlu}</h1><p className="intro">{d.rezumat}</p>
        <ul className={m.oameni ? 'fise multe' : 'fise'}>
          <li><Gauge aria-hidden="true" /><span>{t('Dificultate')}<b>{t(m.dificultate)}</b></span></li>
          <li><Clock aria-hidden="true" /><span>{t('Timp')}<b>{d.timp}</b></span></li>
          {m.cost >= 0 && <li><Coins aria-hidden="true" /><span>{t('Cost')}<b>{t(COST[m.cost])}</b></span></li>}
          {m.oameni && <li><Users aria-hidden="true" /><span>{t('Oameni')}<b>{t(OAMENI[m.oameni])}</b></span></li>}
          <li><TriangleAlert aria-hidden="true" /><span>{t('Risc')}<b>{t('risc:' + m.risc)}</b></span></li>
          <li><ShieldCheck aria-hidden="true" /><span>{t('Stare')}<b>{t(d.stare)}</b></span></li>
        </ul>
        {m.cost > 0 && <p className="nota">{t('Costul e estimat, doar pentru materiale și piese, fără scule.')}</p>}
        <div className="actiuni noprint"><Print /><Actiuni g={g} /></div>
        {l !== 'ro' && cat.ro === 'prim-ajutor' && <Numere l={l} />}
      </header>
      <Foto p={chei('')} l={l} mare />
      {d.pericole?.length > 0 && <section className="pericol" id="siguranta"><h2>{t('Înainte să începi')}</h2><ul>{d.pericole.map((x) => <li key={x}>{x}</li>)}</ul></section>}
      {d.materiale?.length > 0 && <section id="materiale"><h2>{t('Ce îți trebuie')}</h2><Materiale g={g} lista={d.materiale} />{unelte.length > 0 && <p className="cuscule noprint">{t('Cum folosești sculele')}: {unelte.map((s, i) => <span key={s.slug}>{i > 0 && ', '}<Link href={cale(l, 'scula', s.slug)}>{s.nume.toLowerCase().replace('torx', 'Torx')}</Link></span>)}</p>}</section>}
      {d.imagine && <figure className="plansa"><img src={'/media/' + d.imagine.fisier} alt={d.imagine.alt} /><figcaption>{d.imagine.text}</figcaption></figure>}
      <section id="pasi"><h2>{t('Pas cu pas')}</h2>
        <Pasi g={g} pasi={pasi} />
        <Terminat g={g} />
      </section>
      <div className="doua">
        {d.greseli?.length > 0 && <section id="greseli"><h2>{t('Greșeli frecvente')}</h2><ul>{d.greseli.map((x) => <li key={x}>{x}</li>)}</ul></section>}
        {d.planb && <section id="planb"><h2>{t('Planul B')}</h2><p>{d.planb}</p></section>}
      </div>
      {d.intrebari?.length > 0 && <section id="intrebari"><h2>{t('Întrebări frecvente')}</h2><dl>{d.intrebari.map((x) => <div key={x.i}><dt>{x.i}</dt><dd>{x.r}</dd></div>)}</dl></section>}
      <section className="coduri">
        {d.video && http(d.video.url) && <Qr url={d.video.url} titlu={t('Vezi filmul')} text={d.video.text} />}
        <Qr url={SITE_URL() + cale(l, 'ghid', slug)} titlu={t('Ghidul online')} text={t('Scanează de pe foaia printată ca să ajungi la varianta la zi.')} />
      </section>
      <section className="surse" id="surse"><h2>{t('Surse')}</h2><Surse l={l} lista={d.surse || []} />{d.maimult && <><h2>{t('Mai multe detalii')}</h2><Surse l={l} lista={d.maimult} /></>}<p>{t('Actualizat')}: {data(d.actualizat, l)}. {l !== 'ro' && t('Tradus din română cu ajutorul AI. Dacă diferă ceva, varianta în română are întâietate.') + ' '}<Link className="noprint" href={cale(l, 'contact') + '?ghid=' + m.ro}>{t('Raportează o greșeală')}</Link></p></section>
      {inTrasee.length > 0 && <section className="noprint"><h2>{t('Învață mai departe')}</h2><ul className="urmeaza">{inTrasee.map(({ x, loc, din, urm }) => <li key={x.slug}><i className={'sem ' + x.domeniu}><Icon name={x.icon} size={26} /></i><div><Link href={cale(l, 'traseu', x.slug)}>{x.nume}</Link><p>{t('Ghidul {a} din {b}', { a: loc, b: din })}{urm && <>. {t('Urmează')}: <Link href={cale(l, 'ghid', urm.slug)}>{urm.titlu}</Link></>}</p></div></li>)}</ul></section>}
      <section className="noprint"><h2>{t('Din aceeași categorie')}</h2><Lista l={l} ghiduri={alte} /></section>
    </article>
    </div>
  );
}
