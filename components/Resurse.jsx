import { T } from '@/lib/limba';
import { numeLimba, traducere } from '@/lib/limbi';
export const Limba = ({ l, in_ = 'ro' }) => <abbr className="limba" title={T(in_)('În ' + numeLimba(l))}>{l.toUpperCase()}</abbr>;
export const Traduce = ({ url, limbi, titlu, in_ = 'ro' }) => {
  const t = limbi.includes(in_) ? null : traducere(url, in_), f = T(in_)('Tradu în română');
  return t && <a className="traduce" href={t} rel="noreferrer" aria-label={f + ': ' + titlu}>{f}</a>;
};
export default function Resurse({ lista, l = 'ro' }) {
  return (
    <ul className="resurse">{lista.map((r) => (
      <li key={r.url}>
        <div><a href={r.url} rel="noreferrer"><strong>{r.titlu}</strong></a> {r.limbi.map((x) => <Limba key={x} l={x} in_={l} />)}</div>
        <p>{r.descriere}</p>
        <Traduce url={r.url} limbi={r.limbi} titlu={r.titlu} in_={l} />
      </li>
    ))}</ul>
  );
}
