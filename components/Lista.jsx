import Link from 'next/link';
export default function Lista({ ghiduri, nume }) {
  return (
    <ul className="lista">
      {ghiduri.map((g) => (
        <li key={g.slug}>
          <Link href={'/ghid/' + g.slug} className={g.gata ? 'gata' : ''}>
            <strong>{g.titlu}</strong>
            <span>{nume ? nume[g.categorie] + ' · ' : ''}{g.dificultate}{g.risc === 'Ridicat' ? ' · risc ridicat' : ''}</span>
            <em>{g.gata ? 'Citește' : 'În pregătire'}</em>
          </Link>
        </li>
      ))}
    </ul>
  );
}
