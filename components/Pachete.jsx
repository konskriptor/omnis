'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { ChevronDown, CircleCheckBig, CloudDownload, RefreshCw, Smartphone, Trash2 } from 'lucide-react';
import { cale, LOCALE, T } from '@/lib/limba';
import { useLimba } from '@/lib/useT';
import Icon from '@/components/Icon';
import { descarca, meta, sePoate, sterge, verificaPachet } from '@/lib/pachete';
export default function Pachete({ pachete, baza, adresa }) {
  const l = useLimba(), t = T(l), mb = (o) => (o / 1048576).toLocaleString(LOCALE[l], { maximumFractionDigits: 1 }) + ' MB';
  const [poate, setPoate] = useState(null), [am, setAm] = useState({}), [lucru, setLucru] = useState(null), [er, setEr] = useState(''), [inst, setInst] = useState(null), [desc, setDesc] = useState(''), [nou, setNou] = useState(false), [stric, setStric] = useState([]), [fara, setFara] = useState(false);
  useEffect(() => {
    const net = () => setFara(!navigator.onLine); net(); addEventListener('online', net); addEventListener('offline', net);
    const det = document.getElementById('aplicatie'), prim = pachete.find((p) => meta()[p.id]);
    if (det && (location.hash === '#aplicatie' || !navigator.onLine)) { det.open = true; if (prim) setDesc(prim.id); setTimeout(() => det.scrollIntoView({ behavior: 'instant' }), 200); }
    const ok = sePoate(), m = meta(); setPoate(ok); setAm(m);
    if (ok) Promise.all(pachete.filter((p) => m[p.id]).map(async (p) => ((await verificaPachet(p.id, p.urluri)) < Math.min(m[p.id].pagini, p.urluri.length) ? p.id : null))).then((x) => setStric(x.filter(Boolean))).catch(() => {}); setInst(window.omnisInstalare || null);
    const f = () => setInst(window.omnisInstalare || null); addEventListener('omnis-instalare', f); return () => { removeEventListener('omnis-instalare', f); removeEventListener('online', net); removeEventListener('offline', net); };
  }, [pachete]);
  const ia = async (ce) => {
    setEr(''); setNou(false);
    try {
      await navigator.serviceWorker.ready;
      // paginile comune se iau la fiecare descarcare, ca sa fie la zi
      const tot = [{ ...baza, nume: t('paginile comune') }, ...ce];
      for (const p of tot) { setLucru({ id: p.id, nume: p.nume, p: 0 }); await descarca(p.id, p.urluri, (x) => setLucru({ id: p.id, nume: p.nume, p: x })); setAm(meta()); }
      setStric((s) => s.filter((x) => !ce.some((p) => p.id === x))); setNou(true); setDesc(ce[0].id);
    } catch (e) { setEr(t(e.name === 'QuotaExceededError' ? 'Dispozitivul nu mai are loc. Șterge un pachet sau eliberează spațiu, apoi încearcă din nou.' : 'Descărcarea s-a oprit. Verifică internetul și apasă din nou pe buton.')); }
    setLucru(null);
  };
  const instaleaza = async () => { await inst.prompt(); window.omnisInstalare = null; setInst(null); };
  if (poate === false) return <p className="mesaj neutru">{t('Descărcarea merge doar pe adresa securizată. Deschide')} <a href={adresa + cale(l, 'offline')}>{adresa.replace('https://', '') + cale(l, 'offline')}</a> {t('și încearcă de acolo. Dacă ești deja pe ea, browserul tău nu permite salvarea, de exemplu în modul incognito.')}</p>;
  if (fara && !pachete.some((p) => am[p.id])) return <p className="mesaj neutru">{t('Nu ai salvat încă niciun pachet pe dispozitivul acesta. Revino când ai internet.')}</p>;
  const lipsa = pachete.filter((p) => !am[p.id]);
  return (
    <div className="pachete">
      {inst && <p className="instal"><Smartphone aria-hidden="true" /><span>{t('Pune OMNIS pe ecranul de pornire, ca orice aplicație.')}</span><button type="button" className="btn" onClick={instaleaza}>{t('Instalează aplicația')}</button></p>}
      <div aria-live="polite">{er && <p className="mesaj rau">{er}</p>}{lucru && <p className="mesaj neutru">{t('Descarc')} {lucru.nume}… {Math.round(lucru.p * 100)}%<progress value={lucru.p} max={1} aria-hidden="true" /></p>}
        {nou && !lucru && <div className="reusit"><CircleCheckBig size={30} aria-hidden="true" /><div><strong>{t('Gata, le ai pe dispozitiv.')}</strong><p>{t('Apasă Deschide ca să vezi ghidurile. Fără internet intri în OMNIS ca de obicei și le citești.')}</p></div></div>}
      </div>
      <ul>{pachete.filter((p) => !fara || am[p.id]).map((p) => { const a = am[p.id]; return (
        <li key={p.id}>
          <i className={'sem ' + p.sem}><Icon name={p.icon} size={26} /></i>
          <div><strong>{p.nume}</strong><span>{t('{n} ghiduri', { n: l === 'ro' && p.lista.length % 100 >= 20 ? p.lista.length + ' de' : p.lista.length })}{a ? ', ' + mb(a.octeti) + ', ' + t('salvate pe {zi}', { zi: new Date(a.la).toLocaleDateString(LOCALE[l]) }) : ''}</span>{stric.includes(p.id) && <span className="gresit">{t('Browserul a șters o parte din pachet. Apasă Actualizează.')}</span>}</div>
          <div className="butoane">{a ? <><button type="button" className="btn" aria-expanded={desc === p.id} onClick={() => setDesc(desc === p.id ? '' : p.id)}>{t(desc === p.id ? 'Închide' : 'Deschide')}<ChevronDown size={18} aria-hidden="true" /></button>{!fara && <button type="button" className="btn2" disabled={!!lucru} onClick={() => ia([p])}><RefreshCw size={18} aria-hidden="true" />{t('Actualizează')}</button>}<button type="button" className="btn2" disabled={!!lucru} aria-label={t('Șterge pachetul') + ' ' + p.nume} onClick={async () => { await sterge(p.id); setAm(meta()); }}><Trash2 size={18} aria-hidden="true" /></button></> : <button type="button" className="btn2" disabled={!poate || !!lucru} onClick={() => ia([p])}><CloudDownload size={19} aria-hidden="true" />{t('Salvează')}</button>}</div>
          {a && desc === p.id && <ul className="continut">{p.lista.map((g) => <li key={g.slug}><Link href={g.url} prefetch={false}>{g.titlu}</Link></li>)}</ul>}
        </li>
      ); })}</ul>
      {!fara && lipsa.length > 1 && <button type="button" className="btn" disabled={!poate || !!lucru} onClick={() => ia(lipsa)}><CloudDownload size={20} aria-hidden="true" />{t(lipsa.length === pachete.length ? 'Salvează tot' : 'Salvează restul')}</button>}
    </div>
  );
}
