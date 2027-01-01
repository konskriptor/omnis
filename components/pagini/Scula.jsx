import Link from 'next/link';
import { notFound } from 'next/navigation';
import { HardHat } from 'lucide-react';
import Icon from '@/components/Icon';
import Foto from '@/components/Foto';
import Lista from '@/components/Lista';
import Print from '@/components/Print';
import { Limba, Traduce } from '@/components/Resurse';
import { catalog } from '@/lib/date';
import { adrese, cale, T } from '@/lib/limba';
import { poze, scule, sluguri } from '@/lib/module';
export async function metaScula(l, slug) { const s = (await scule(l)).find((x) => x.slug === slug); return s ? { title: T(l)('{x}: cum se folosește', { x: s.nume }), description: s.ce, alternates: adrese(l, 'scula', await sluguri(scule, s.ro)) } : {}; }
const Lst = ({ l }) => <ul>{l.map((x) => <li key={x}>{x}</li>)}</ul>;
export default async function Scula({ l, slug }) {
  const t = T(l), toate = await scule(l), s = toate.find((x) => x.slug === slug);
  if (!s) notFound();
  const { ghiduri } = await catalog(l), legate = ghiduri.filter((g) => g.gata && s.ghiduri.includes(g.ro)), frati = toate.filter((x) => x.grup === s.grup && x.slug !== slug);
  return (
    <article className="ghid solo">
      <p className="fir"><Link href={cale(l, 'acasa')}>{t('Acasă')}</Link> / <Link href={cale(l, 'scule')}>{t('Scule')}</Link></p>
      <header className="titlucat"><i className="sem atelier"><Icon name={s.icon} size={40} /></i><h1>{s.nume}</h1></header>
      <p className="intro">{s.ce}</p>
      <div className="actiuni noprint"><Print /></div>
      <Foto p={(await poze())['scule/' + s.ro]} l={l} mare />
      {s.protectie.length > 0 && <section className="pericol"><h2><HardHat size={24} aria-hidden="true" /> {t('Protecție')}</h2><Lst l={s.protectie} /></section>}
      <section><h2>{t('La ce o folosești')}</h2><Lst l={s.folos} /></section>
      <section><h2>{t('Cum o folosești')}</h2><ol className="pasi simpli">{s.cum.map((x) => <li key={x}><p>{x}</p></li>)}</ol></section>
      {s.tipuri.length > 0 && <section><h2>{t('Tipuri și variante')}</h2><dl className="tipuri">{s.tipuri.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl></section>}
      <div className="doua"><section><h2>{t('Greșeli frecvente')}</h2><Lst l={s.greseli} /></section><section><h2>{t('Întreținere')}</h2><p>{s.intretinere}</p></section></div>
      <section className="surse"><h2>{t('Surse')}</h2>{s.surse.length > 0 && <ul>{s.surse.map((x) => <li key={x.url}><a href={x.url} rel="noreferrer">{x.nume}</a> <Limba l={x.limba} in_={l} /> <Traduce url={x.url} limbi={[x.limba]} titlu={x.nume} in_={l} /></li>)}</ul>}<p>{t(s.surse.length ? 'Sursele confirmă mai ales regulile de siguranță. Restul e scris din cunoștințe generale, cu ajutorul AI.' : 'Pagina e scrisă din cunoștințe generale, cu ajutorul AI, fără o sursă verificată.')} {t('Manualul sculei tale are ultimul cuvânt.')}</p></section>
      {legate.length > 0 && <section className="noprint"><h2>{t('Ghiduri în care îți trebuie')}</h2><Lista l={l} ghiduri={legate} /></section>}
      <section className="noprint"><h2>{s.grup}</h2><ul className="sculeti rand">{frati.map((x) => <li key={x.slug}><Link href={cale(l, 'scula', x.slug)}><Icon name={x.icon} size={22} /><span><strong>{x.nume}</strong></span></Link></li>)}</ul></section>
    </article>
  );
}
