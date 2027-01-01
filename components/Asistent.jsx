'use client';
import { useEffect, useRef, useState } from 'react';
import { Phone, Sparkles } from 'lucide-react';
const GOL = { faza: '', ghiduri: [], pagini: [], cuvinte: '', nesigur: false, text: undefined, mesaj: '', aviz: '', extras: null, urgenta: false };
export default function Asistent({ initial = '', kiwix }) {
  const [q, setQ] = useState(initial);
  const [s, setS] = useState(GOL);
  const ab = useRef(null);
  useEffect(() => () => ab.current?.abort(), []);
  const lucru = Boolean(s.faza);
  const trimite = async (e) => {
    e.preventDefault();
    if (lucru || q.trim().length < 3) return;
    ab.current = new AbortController();
    setS({ ...GOL, faza: 'Caut în ghiduri și înțeleg întrebarea…' });
    const pune = (x) => setS((v) => ({ ...v, ...x }));
    try {
      const r = await fetch('/api/asistent', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ q }), signal: ab.current.signal });
      if (!r.ok) { pune({ faza: '', mesaj: (await r.json()).eroare || 'Ceva nu a mers. Încearcă din nou.' }); return; }
      const cit = r.body.getReader(), d = new TextDecoder(); let rest = '';
      for (;;) {
        const { done, value } = await cit.read();
        rest += d.decode(value || new Uint8Array(), { stream: !done });
        const l = rest.split('\n'); rest = l.pop();
        for (const x of l.filter(Boolean).map((y) => JSON.parse(y))) {
          if (x.tip === 'urgenta') pune({ urgenta: true });
          else if (x.tip === 'ghiduri') pune({ ghiduri: x.ghiduri, faza: 'Caut în biblioteca offline…' });
          else if (x.tip === 'pagini') pune({ pagini: x.pagini, cuvinte: x.cuvinte, nesigur: x.nesigur, faza: 'Citesc ce am găsit…' });
          else if (x.tip === 'extras') pune({ extras: x.extras });
          else if (x.tip === 'aviz') pune({ aviz: x.mesaj });
          else if (x.tip === 'raspuns') pune({ text: x.text });
          else pune({ mesaj: x.mesaj });
        }
        if (done) break;
      }
      pune({ faza: '' });
    } catch (e2) { if (e2.name !== 'AbortError') pune({ faza: '', mesaj: 'Legătura s-a întrerupt. Încearcă din nou.' }); }
  };
  const legat = (n) => { const g = s.ghiduri.find((x) => x.nr === n); if (g) return g.url; const p = s.pagini.find((x) => x.nr === n); return p ? kiwix + '/viewer#' + p.cale : null; };
  return (
    <div className="asistent">
      <form className="cauta" onSubmit={trimite}>
        <Sparkles size={22} aria-hidden="true" />
        <input value={q} onChange={(e) => setQ(e.target.value)} maxLength={200} placeholder="Ex.: cum schimb un robinet care curge" aria-label="Întreabă asistentul" enterKeyHint="search" />
        <button type="submit" disabled={lucru}>{lucru ? 'Caut…' : 'Întreabă'}</button>
      </form>
      <div aria-live="polite">
        {s.urgenta && <div className="alarma"><Phone size={34} aria-hidden="true" /><div><strong>Dacă e o urgență acum, sună la 112.</strong><p>Spune unde ești, ce s-a întâmplat și câte persoane sunt. Nu închide până nu ți se spune.</p></div><a className="btn" href="tel:112">Sună 112</a></div>}
        {s.extras && <div className="raspuns extras"><h2>{s.extras.titlu}</h2><p>{s.extras.rezumat}</p>{s.extras.pericole.map((x) => <p className="atentie" key={x}><strong>{s.extras.l === 'en' ? 'Warning:' : 'Atenție:'}</strong> {x}</p>)}<ol>{s.extras.pasi.map((x) => <li key={x.titlu}><strong>{x.titlu}.</strong> {x.text}</li>)}</ol><p><a className="btn" href={s.extras.url}>{s.extras.l === 'en' ? 'Open the full guide' : 'Deschide ghidul întreg'}</a></p><small>{s.extras.l === 'en' ? 'Taken directly from the guide, not written by AI.' : 'Text luat direct din ghid, nu scris de AI.'} {s.extras.stare}.</small></div>}
        {s.faza && <p className="faza">{s.faza}</p>}
        {s.mesaj && <p className="mesaj rau">{s.mesaj}</p>}
        {s.aviz && <p className="mesaj neutru">{s.aviz}</p>}
        {s.text && <div className="raspuns"><p>{s.text.split(/(\[\d+\])/).map((b, i) => { const m = b.match(/^\[(\d+)\]$/), u = m && legat(+m[1]); return u ? <a key={i} href={u} title="Vezi sursa">{m[1]}</a> : b; })}</p><small>Scris de AI din sursele de mai jos. Verifică-le înainte să te apuci de lucru.</small></div>}
        {s.text === null && <p className="mesaj neutru">{s.ghiduri.length || s.pagini.length ? 'Nu am găsit un răspuns clar. Cele mai apropiate pagini sunt mai jos.' : 'Nu am găsit nimic despre asta în OMNIS. Încearcă alte cuvinte sau propune subiectul.'}</p>}
        {s.ghiduri.length > (s.extras ? 1 : 0) && <><h2>{s.extras || s.urgenta ? 'În OMNIS' : 'Ghiduri apropiate din OMNIS'}</h2><ul className="lista">{s.ghiduri.map((g) => <li key={g.slug}><a href={g.url} className={g.gata ? 'gata' : ''}><strong>{g.nr}. {g.titlu}</strong><em>{g.gata ? 'Citește' : 'În pregătire'}</em></a></li>)}</ul></>}
        {s.pagini.length > 0 && <><h2>În biblioteca offline</h2><p className="nota">În engleză. Am căutat: <strong>{s.cuvinte}</strong>{s.nesigur && '. Cuvintele sunt traduse de AI. Dacă nu se potrivesc, spune altfel sau scrie direct în engleză.'}</p><ul className="lista">{s.pagini.map((p) => <li key={p.cale}><a href={kiwix + '/viewer#' + p.cale}><strong>{p.nr}. {p.titlu}</strong><span>{p.carte}</span><em>Deschide</em></a></li>)}</ul></>}
      </div>
    </div>
  );
}
