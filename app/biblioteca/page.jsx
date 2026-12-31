import { headers } from 'next/headers';
import { arhive, adresaLocala } from '@/lib/arhive';
export const metadata = { title: 'Biblioteca offline', robots: { index: false } };
const gb = (mb) => (mb >= 1000 ? (mb / 1000).toFixed(1).replace('.', ',') + ' GB' : mb + ' MB');
export default async function Biblioteca() {
  const h = await headers(), baza = h.get('cf-connecting-ip') ? null : adresaLocala(h.get('host'));
  const toate = await arhive(), am = toate.filter((a) => a.gata).length;
  return (
    <section className="banda sus">
      <h1>Biblioteca offline</h1>
      <p className="intro">Arhive întregi de cunoștințe, păstrate local prin Kiwix. Sunt în engleză și merg fără internet.</p>
      {!baza ? <p className="nota">Biblioteca este disponibilă doar din rețeaua locală.</p> : (
        <>
          <p className="nota">{am} din {toate.length} arhive sunt descărcate.{am > 0 && ' '}{am > 0 && <a href={baza}>Caută în toate</a>}</p>
          {[['texte', 'Texte și poze'], ['video', 'Filme']].map(([g, t]) => (
            <div key={g}><h2>{t}</h2><ul className="lista">{toate.filter((a) => a.grup === g).map((a) => {
              const c = <><strong>{a.titlu}</strong><span>{a.descriere}</span><em>{a.gata ? 'Deschide' : gb(a.mb)}</em></>;
              return <li key={a.nume}>{a.gata ? <a className="gata" href={baza + '/viewer#' + a.nume}>{c}</a> : <div className="lipsa">{c}</div>}</li>;
            })}</ul></div>
          ))}
        </>
      )}
    </section>
  );
}
