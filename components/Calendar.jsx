'use client';
import { useEffect, useState } from 'react';
const LUNI = ['ianuarie', 'februarie', 'martie', 'aprilie', 'mai', 'iunie', 'iulie', 'august', 'septembrie', 'octombrie', 'noiembrie', 'decembrie'];
const ZONE = [['Câmpie', 0], ['Deal', 1], ['Munte', 2]];
const FEL = [['casa', 'Semeni în casă, pentru răsad'], ['afara', 'Semeni direct afară'], ['plantat', 'Plantezi afară'], ['recolta', 'Recoltezi']];
// La deal si munte primavara vine mai tarziu cu 2-4 saptamani, iar toamna mai devreme
const muta = (l, z, fel, gingas) => l && l.map(([a, b]) => {
  if (a >= 15 && fel !== 'recolta') return [a - z, b - z];
  if (fel === 'recolta') return [Math.min(a + z, 23), Math.max(Math.min(a + z, 23), a >= 16 ? b : gingas ? Math.min(b, 20 - z) : b)];
  return [a + z, b + z];
});
const jum = (u) => (u % 2 ? 'început de ' : 'sfârșit de ') + LUNI[Math.ceil(u / 2) - 1];
const text = (l) => l.map(([a, b]) => (a === b ? jum(a) : jum(a) + ' – ' + jum(b))).join(' și ');
export default function Calendar({ culturi }) {
  const [luna, setLuna] = useState(null), [zona, setZona] = useState(0);
  useEffect(() => { setLuna(new Date().getMonth()); try { const z = Number(localStorage.getItem('omnis.zona')); if (z > 0 && z < 3) setZona(z); } catch { /* fara memorie */ } }, []);
  const pune = (z) => { setZona(z); try { localStorage.setItem('omnis.zona', z); } catch { /* fara memorie */ } };
  const c = culturi.map((x) => ({ ...x, ...Object.fromEntries(FEL.map(([k]) => [k, muta(x[k], zona, k, x.gingas)])) })), m = luna ?? 0;
  const in_ = (l, k) => l && l.some(([a, b]) => a <= k * 2 + 2 && b >= k * 2 + 1), acum = (l) => in_(l, m);
  const gol = !c.some((x) => FEL.some(([k]) => acum(x[k]))), urm = gol && Array.from({ length: 11 }, (_, i) => (m + 1 + i) % 12).find((k) => c.some((x) => FEL.some(([f]) => in_(x[f], k))));
  return (
    <>
      <div className="alege noprint">
        <fieldset className="seg"><legend>Unde e grădina</legend>{ZONE.map(([n, v]) => <button key={n} type="button" aria-pressed={zona === v} onClick={() => pune(v)}>{n}</button>)}</fieldset>
        <div><label htmlFor="luna">Luna</label><select id="luna" value={m} onChange={(e) => setLuna(Number(e.target.value))}>{LUNI.map((n, i) => <option key={n} value={i}>{n}</option>)}</select></div>
      </div>
      <section aria-live="polite"><h2>Ce faci în {LUNI[m]}</h2>
        {gol ? <p className="intro">Grădina se odihnește. Faci planul, verifici semințele și ascuți uneltele. Urmează în {LUNI[urm]}: {c.filter((x) => FEL.some(([f]) => in_(x[f], urm))).map((x) => x.nume.toLowerCase()).join(', ')}.</p> : <div className="acumg">{FEL.map(([k, t]) => { const l = c.filter((x) => acum(x[k])); return <div key={k} className={'f-' + k}><h3>{t}</h3>{l.length ? <ul>{l.map((x) => <li key={x.nume}>{x.nume}</li>)}</ul> : <p>Nimic luna asta.</p>}</div>; })}</div>}
      </section>
      <section><h2>Tot anul, pe plante</h2>
        <ul className="legenda">{FEL.map(([k, t]) => <li key={k} className={'f-' + k}><i />{t}</li>)}</ul>
        <div className="tabel"><table className="gantt"><thead><tr><th scope="col">Planta</th>{LUNI.map((n, i) => <th key={n} scope="col" className={i === m ? 'aici' : undefined}><abbr title={n}>{n.slice(0, 3)}</abbr></th>)}</tr></thead>
          <tbody>{c.map((x) => <tr key={x.nume}><th scope="row">{x.nume}</th><td colSpan={12}><div className="ani">{FEL.map(([k, t]) => x[k]?.map(([a, b]) => <span key={k + a} className={'f-' + k} style={{ gridColumn: `${a} / ${Math.min(b, 24) + 1}` }} title={t}><span className="ascuns">{t}: {text([[a, b]])}. </span></span>))}</div></td></tr>)}</tbody></table></div>
      </section>
      <section><h2>Cât de adânc și cât de rar</h2>
        <div className="tabel"><table><thead><tr><th>Planta</th><th>Adâncime</th><th>Între rânduri</th><th>Pe rând</th><th>Înghețul</th></tr></thead><tbody>{c.map((x) => <tr key={x.nume}><th scope="row">{x.nume}</th><td>{x.ad ? String(x.ad).replace('.', ',') + ' cm' : 'mugurele la nivelul solului'}</td><td>{x.rand} cm</td><td>{x.pe} cm</td><td>{x.gingas ? 'O omoară' : 'Rezistă la ger ușor'}</td></tr>)}</tbody></table></div>
      </section>
    </>
  );
}
