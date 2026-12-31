import { numeLimba, traducere } from '@/lib/limbi';
export const Limba = ({ l }) => <abbr className="limba" title={'În ' + numeLimba(l)}>{l.toUpperCase()}</abbr>;
export const Traduce = ({ url, limbi, titlu }) => {
  const t = limbi.includes('ro') ? null : traducere(url);
  return t && <a className="traduce" href={t} rel="noreferrer" aria-label={'Tradu în română: ' + titlu}>Tradu în română</a>;
};
export default function Resurse({ lista }) {
  return (
    <ul className="resurse">{lista.map((r) => (
      <li key={r.url}>
        <div><a href={r.url} rel="noreferrer"><strong>{r.titlu}</strong></a> {r.limbi.map((l) => <Limba key={l} l={l} />)}</div>
        <p>{r.descriere}</p>
        <Traduce url={r.url} limbi={r.limbi} titlu={r.titlu} />
      </li>
    ))}</ul>
  );
}
