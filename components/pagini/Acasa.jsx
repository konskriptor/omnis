import Link from 'next/link';
import { CloudDownload, Phone } from 'lucide-react';
import { slugCalcul, TOATE } from '@/lib/calcule';
import { catalog } from '@/lib/date';
import { domenii } from '@/lib/domenii';
import { cale, T } from '@/lib/limba';
import Cautare from '@/components/Cautare';
import Descopera from '@/components/Descopera';
import Glob from '@/components/Glob';
import Icon from '@/components/Icon';

// domeniile din jurul globului: x, y in procente din patratul globului
const ORBITA = { natura: [13, 16], atelier: [2, 47], energie: [14, 79], mecanica: [86, 79], gradina: [98, 47], bucatarie: [87, 16] };
const SCURT = { natura: 'Supraviețuire', atelier: 'Casă și atelier', energie: 'Energie', mecanica: 'Auto', gradina: 'Grădină', bucatarie: 'Bucătărie' };
const INTREBARI = [['Curge robinetul', 'cum-schimbi-un-robinet'], ['Nu pornește mașina', 'cum-pornesti-masina-cu-cabluri'], ['Fac pâine', 'paine-simpla-cu-drojdie'], ['S-a oprit curentul', 'ce-faci-o-saptamana-fara-curent-apa-sau-gaz'], ['Plec pe munte', 'cum-alegi-echipamentul-pentru-drumetie']];
const MODULE = [['academia', 'academia', 'Academia', 'Trasee de învățare, de la primul ghid la test.', 'atelier'], ['scule', 'scule', 'Enciclopedia sculelor', 'Ce e fiecare sculă și cum o ții în mână.', 'mecanica'], ['gradina', 'calendar', 'Calendarul grădinii', 'Ce semeni și ce culegi luna asta.', 'gradina'], ['navigator', 'navigator', 'Navigator', 'Busolă, coordonate, ora apusului.', 'energie']];
export default async function Acasa({ l }) {
  const t = T(l), ro = l === 'ro', { categorii, ghiduri } = await catalog(l), dom = domenii(categorii), gata = ghiduri.filter((g) => g.gata);
  const nume = Object.fromEntries(categorii.map((c) => [c.slug, c.nume]));
  return (
    <>
      <section className="erou">
        <div className="text-erou">
          <h1>{t('Tot ce ai nevoie să știi.')}</h1>
          <p className="intro">{t('{n} de ghiduri practice, pas cu pas. Le citești, le printezi sau le iei cu tine fără internet.', { n: gata.length })}</p>
          <Cautare ghiduri={ghiduri} categorii={categorii} mare />
          <ul className="intrebari" aria-label={t('Căutări dese')}>{INTREBARI.map(([x, s]) => [x, gata.find((g) => g.ro === s)]).filter(([, g]) => g).map(([x, g]) => <li key={x}><Link href={cale(l, 'ghid', g.slug)}>{t(x)}</Link></li>)}</ul>
        </div>
        <div className="lume">
          <Glob />
          <nav aria-label={t('Domenii în jurul globului')}>{dom.filter((d) => ORBITA[d.slug] && d.gata).map((d) => <a key={d.slug} href={'#' + d.slug} className={'nod ' + d.slug} style={{ left: ORBITA[d.slug][0] + '%', top: ORBITA[d.slug][1] + '%' }}><i className={'sem ' + d.slug}><Icon name={d.icon} size={26} /></i>{ro ? SCURT[d.slug] : t('nod:' + SCURT[d.slug])}</a>)}</nav>
        </div>
      </section>
      <section className="banda" id="descopera"><Descopera ghiduri={gata.map((g) => ({ slug: g.slug, titlu: g.titlu, categorie: g.categorie, dificultate: g.dificultate, numeCat: nume[g.categorie] }))} domenii={dom.filter((d) => d.gata).map((d) => ({ slug: d.slug, nume: t(d.nume), categorii: d.categorii.map((c) => c.slug) }))} /></section>
      <section className="banda module" aria-label={t('Unelte OMNIS')}>{MODULE.map(([u, i, n, d, c]) => <Link key={u} href={cale(l, u)}><i className={'sem ' + c}><Icon name={i} size={28} /></i><strong>{t(n)}</strong><span>{t(d)}</span></Link>)}</section>
      <section className="banda" id="categorii">
        <h2>{t('Biblioteca, pe domenii')}</h2>
        <div className="domenii">{dom.filter((d) => d.gata).map((d) => (
          <article key={d.slug} id={d.slug}>
            <i className={'sem ' + d.slug}><Icon name={d.icon} size={28} /></i>
            <h3>{t(d.nume)}</h3><p>{t(d.descriere)}</p>
            <ul>{d.categorii.map((c) => <li key={c.slug}><Link href={cale(l, 'categorie', c.slug)}>{c.nume}<span>{c.gata}</span></Link></li>)}</ul>
          </article>
        ))}</div>
      </section>
      <section className="banda calcule">
        <div><h2>{t('Calculează înainte să cumperi')}</h2><p>{t('Câți saci de ciment, câte cutii de gresie, cât ține bateria. Vezi și formula, nu doar rezultatul.')}</p><Link className="btn" href={cale(l, 'calculatoare')}>{t('Toate calculatoarele')}</Link></div>
        <ul className="sculeti">{TOATE.filter((c) => ['beton', 'vopsea', 'gresie-si-faianta', 'sistem-fotovoltaic', 'rezervor', 'convertor'].includes(c.slug)).map((c) => <li key={c.slug}><Link href={cale(l, 'calculator', slugCalcul(c, l))}><Icon name={c.icon} size={26} /><span><strong>{t(c.nume)}</strong>{t(c.scurt)}</span></Link></li>)}</ul>
      </section>
      <section className="banda pereche">
        <Link href={cale(l, 'offline')} className="fara"><CloudDownload size={40} strokeWidth={1.5} aria-hidden="true" /><span><strong>{t('Merge și fără internet')}</strong>{t('Descarci un PDF cu toate ghidurile dintr-un domeniu și îl ai la tine oriunde.')}</span></Link>
        <Link href={cale(l, 'urgente')} className="acum"><Phone size={40} strokeWidth={1.5} aria-hidden="true" /><span><strong>{t('E o urgență?')}</strong>{t('Sună la 112, apoi vezi ce faci în primele minute.')}</span></Link>
      </section>
    </>
  );
}
