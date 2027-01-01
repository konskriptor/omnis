import { headers } from 'next/headers';
import Link from 'next/link';
import { adresaLocala } from '@/lib/arhive';
import { cale, T } from '@/lib/limba';
import { configurat } from '@/lib/asistent';

const Randuri = ({ ghiduri, nume, catre, t }) => (
  <ul className="lista">
    {ghiduri.map((g) => (
      <li key={g.slug}>
        <Link href={catre(g)} className={g.gata ? 'gata' : ''}>
          <strong>{g.titlu}</strong>
          <span>{nume ? nume[g.categorie] + ' · ' : ''}{t(g.dificultate)}{g.risc === 'Ridicat' ? ' · ' + t('risc ridicat') : ''}</span>
          {!g.gata && <em>{catre.asistent ? 'Întreabă' : 'În lucru'}</em>}
        </Link>
      </li>
    ))}
  </ul>
);

// Intai ce se poate citi; subiectele fara ghid stau stranse. In reteaua locala ele duc la asistent.
export default async function Lista({ ghiduri, nume, l = 'ro' }) {
  const t = T(l);
  const h = await headers();
  const asistent = configurat() && !h.get('cf-connecting-ip') && Boolean(adresaLocala(h.get('host')));
  const gata = ghiduri.filter((g) => g.gata), lucru = ghiduri.filter((g) => !g.gata);
  const catre = (g) => (asistent && !g.gata ? '/asistent?q=' + encodeURIComponent(g.titlu.slice(0, 200)) : cale(l, 'ghid', g.slug));
  catre.asistent = asistent;
  return (
    <>
      {gata.length > 0 && <Randuri ghiduri={gata} nume={nume} catre={catre} t={t} />}
      {lucru.length > 0 && (
        <details className="inlucru" open={!gata.length}>
          <summary>{gata.length ? 'Urmează' : 'Ghidurile de aici sunt în lucru'} ({lucru.length})</summary>
          {asistent && <p className="nota">Până le scriem, asistentul caută răspunsul în biblioteca offline.</p>}
          <Randuri ghiduri={lucru} nume={nume} catre={catre} t={t} />
        </details>
      )}
    </>
  );
}
