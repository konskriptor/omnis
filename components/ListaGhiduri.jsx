import Link from 'next/link';
import { COST } from '@/lib/cost';
import { cale, T } from '@/lib/limba';

const Randuri = ({ ghiduri, nume, l, asistent }) => { const t = T(l); return (
  <ul className="lista">
    {ghiduri.map((g) => (
      <li key={g.slug}>
        <Link href={asistent && !g.gata ? '/asistent?q=' + encodeURIComponent(g.titlu.slice(0, 200)) : cale(l, 'ghid', g.slug)} className={g.gata ? 'gata' : ''}>
          <strong>{g.titlu}</strong>
          <span>{nume ? nume[g.categorie] + ' · ' : ''}{t(g.dificultate)}{nume && g.gata && g.cost >= 0 ? ' · ' + t(COST[g.cost]) : ''}{g.risc === 'Ridicat' ? ' · ' + t('risc ridicat') : ''}</span>
          {!g.gata && <em>{asistent ? 'Întreabă' : 'În lucru'}</em>}
        </Link>
      </li>
    ))}
  </ul>
); };

// Intai ce se poate citi; subiectele fara ghid stau stranse. Fara importuri de server, ca sa mearga si in filtrul din browser.
export default function ListaGhiduri({ ghiduri, nume, l = 'ro', asistent = false }) {
  const gata = ghiduri.filter((g) => g.gata), lucru = ghiduri.filter((g) => !g.gata);
  return (
    <>
      {gata.length > 0 && <Randuri ghiduri={gata} nume={nume} l={l} />}
      {lucru.length > 0 && (
        <details className="inlucru" open={!gata.length}>
          <summary>{gata.length ? 'Urmează' : 'Ghidurile de aici sunt în lucru'} ({lucru.length})</summary>
          {asistent && <p className="nota">Până le scriem, asistentul caută răspunsul în biblioteca offline.</p>}
          <Randuri ghiduri={lucru} nume={nume} l={l} asistent={asistent} />
        </details>
      )}
    </>
  );
}
