'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { Camera, HardHat, Images, Phone, ScanSearch, TriangleAlert } from 'lucide-react';
import { T } from '@/lib/limba';
import { useLimba } from '@/lib/useT';
const LAT = 1024;
// Micsoram poza pe dispozitiv: pleaca mai repede, iar locatia GPS si modelul telefonului dispar
async function micsoreaza(f) {
  const u = URL.createObjectURL(f);
  try {
    const i = new Image(); i.src = u; await i.decode();
    const k = Math.min(1, LAT / Math.max(i.naturalWidth, i.naturalHeight)), c = document.createElement('canvas'); c.width = Math.max(1, Math.round(i.naturalWidth * k)); c.height = Math.max(1, Math.round(i.naturalHeight * k));
    const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(i, 0, 0, c.width, c.height);
    return await new Promise((ok, nu) => c.toBlob((b) => (b ? ok(b) : nu(new Error('poza'))), 'image/jpeg', 0.88));
  } finally { URL.revokeObjectURL(u); }
}
const ER = { local: 'Identificarea merge doar din rețeaua locală.', oprit: 'Serverul de AI nu este configurat.', mare: 'Poza este prea mare.', ocupat: 'Lucrez la altă poză. Încearcă din nou în câteva secunde.', poza: 'Nu am putut deschide poza. Încearcă una JPG sau PNG.', ai: 'Serverul de AI nu răspunde acum. Încearcă din nou peste puțin timp.' };
const STOP = {
  viu: ['Nu recunosc plante, ciuperci, animale sau mâncare', 'O poză nu ajunge ca să știi dacă ceva se poate mânca sau e otrăvitor, iar o greșeală poate ucide. Nu gusta și nu mânca nimic pe baza unei poze. Arată-l unui specialist. Dacă cineva a mâncat deja ceva suspect, sună la 112.'],
  chimic: ['Nu recunosc medicamente sau substanțe', 'Nu lua și nu amesteca nimic necunoscut. Pentru o pastilă întreabă farmacistul. Dacă cineva a înghițit ceva, sună la 112 și păstrează ambalajul.'],
  om: ['Nu recunosc oameni', 'Fotografiază doar obiectul, fără persoane în cadru.'],
  neclar: ['Nu văd destul de bine', 'Încearcă din nou: un singur obiect, pe un fundal simplu, la lumină, cât mai aproape, dar clar.'],
};
const PERICOL = { tensiune_230V: 'Poate fi legat la 230 V. Nu îl atinge și nu îl desface până nu oprești siguranța. Pentru lucrări la instalație, cheamă un electrician autorizat.', gaz: 'Pare o piesă de gaz. Nu o desface. La instalația de gaz lucrează doar o firmă autorizată. Dacă simți miros, ieși și sună la 112.', baterie_umflata: 'Bateria pare umflată sau scursă. Nu o încărca, nu o înțepa și nu o apăsa. Pune-o afară, departe de orice arde, și du-o la un centru de colectare.' };
const SIG = { mare: 'Destul de sigur', medie: 'Probabil', mica: 'Nu sunt sigur' };
export default function Identifica({ kiwix }) {
  const l = useLimba(), t = T(l), [poza, setPoza] = useState(null), [nota, setNota] = useState(''), [sec, setSec] = useState(-1), [r, setR] = useState(null), [er, setEr] = useState(''), ab = useRef(null), cam = useRef(null), gal = useRef(null), rez = useRef(null), lucru = sec >= 0;
  useEffect(() => () => ab.current?.abort(), []);
  useEffect(() => { if (!lucru) return; const i = setInterval(() => setSec((s) => s + 1), 1000); return () => clearInterval(i); }, [lucru]);
  useEffect(() => () => { if (poza) URL.revokeObjectURL(poza.u); }, [poza]);
  useEffect(() => { if (r || er) rez.current?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }); }, [r, er]);
  const alege = async (f) => { if (!f || lucru) return; setR(null); setEr(''); try { const b = await micsoreaza(f); setPoza({ b, u: URL.createObjectURL(b) }); } catch { setPoza(null); setEr(ER.poza); } };
  useEffect(() => { const p = (e) => { const f = [...(e.clipboardData?.files || [])].find((x) => x.type.startsWith('image/')); if (f) { e.preventDefault(); alege(f); } }; addEventListener('paste', p); return () => removeEventListener('paste', p); });
  const trimite = async (e) => {
    e.preventDefault(); if (!poza || lucru) return;
    setR(null); setEr(''); setSec(0); ab.current = new AbortController();
    const f = new FormData(); f.append('poza', poza.b, 'poza.jpg'); f.append('nota', nota); f.append('limba', l);
    try { const x = await fetch('/api/identifica', { method: 'POST', body: f, signal: ab.current.signal }), d = await x.json(); if (x.ok) setR(d); else setEr(ER[d.eroare] || ER.ai); } catch (e2) { if (e2.name !== 'AbortError') setEr('Legătura s-a întrerupt. Încearcă din nou.'); }
    setSec(-1);
  };
  const intrare = (ref, c) => <input ref={ref} type="file" accept="image/*" {...(c && { capture: 'environment' })} hidden onChange={(e) => { alege(e.target.files[0]); e.target.value = ''; }} />;
  return (
    <div className="identifica">
      <form onSubmit={trimite} onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.preventDefault(); alege(e.dataTransfer.files[0]); }}>
        <div className="vizor">{poza ? <img src={poza.u} alt={t('Poza ta')} /> : <p><ScanSearch size={54} strokeWidth={1.3} aria-hidden="true" />{t('Un singur obiect, pe fundal simplu, la lumină bună.')}</p>}{lucru && <i className="raza" aria-hidden="true" />}</div>
        <div className="comenzi">
          {intrare(cam, true)}{intrare(gal)}
          <div className="actiuni"><button type="button" className={poza ? 'btn2' : 'btn'} disabled={lucru} onClick={() => cam.current.click()}><Camera size={20} aria-hidden="true" />{t('Fă o poză')}</button><button type="button" className="btn2" disabled={lucru} onClick={() => gal.current.click()}><Images size={20} aria-hidden="true" />{t('Alege o poză')}</button></div>
          <label htmlFor="nota">{t('De unde e sau la ce folosește? (opțional)')}</label><input id="nota" className="camp" value={nota} maxLength={120} onChange={(e) => setNota(e.target.value)} placeholder={t('Ex.: de la chiuvetă')} autoComplete="off" />
          {poza && <button type="submit" className="btn mare" disabled={lucru}><ScanSearch size={21} aria-hidden="true" />{t(lucru ? 'Mă uit la poză…' : 'Ce e asta?')}</button>}
          <p className="nota" role="status">{lucru ? t('{n} s. Prima poză durează mai mult, cât pornește modelul.', { n: sec }) : t('Poza rămâne în rețeaua ta: o citește serverul tău de AI și nu se păstrează nicăieri.')}</p>
        </div>
      </form>
      <div ref={rez} className="rezid" aria-live="polite">
        {er && <p className="mesaj rau">{t(er)}</p>}
        {r?.tip === 'munitie' && <div className="alarma"><Phone size={34} aria-hidden="true" /><div><strong>{t('Poate fi muniție. Nu o atinge.')}</strong><p>{t('Nu o muta și nu o lovi, chiar dacă e veche și ruginită. Depărtează-te, ține-i pe ceilalți departe și sună la 112.')}</p></div><a className="btn" href="tel:112">{t('Sună la 112')}</a></div>}
        {STOP[r?.tip] && <div className="mesaj neutru oprit"><strong>{t(STOP[r.tip][0])}</strong><p>{t(STOP[r.tip][1])}</p></div>}
        {r?.tip === 'gasit' && <article className="raspuns gasit">
          <p className={'sig ' + r.siguranta}>{t(SIG[r.siguranta])}</p><h2>{r.nume}</h2>{l !== 'en' && <p className="engl">{r.netradus ? t('Numele e în engleză, pentru că nu avem încă o traducere verificată.') : <>{t('În engleză')}: <span lang="en">{r.en}</span></>}</p>}
          {r.pericol && <p className="atentie"><TriangleAlert size={20} aria-hidden="true" /><span>{t(PERICOL[r.pericol])}</span></p>}
          {r.semne.length > 0 && <p><strong>{t('Ce am văzut')}:</strong> {r.semne.join('; ')}.</p>}
          {r.alte.length > 0 && <p><strong>{t('Ar mai putea fi')}:</strong> {r.alte.join('; ')}.</p>}
          {r.varf && <div className="fisa"><div><h3>{r.varf.nume}</h3><p>{r.varf.sfat}</p><Link className="btn2" href={r.varf.scula.url}>{r.varf.scula.nume}</Link></div>{r.varf.scula.poza && <img src={r.varf.scula.poza} alt="" />}</div>}
          {r.scula && <div className="fisa"><div><p>{r.scula.ce}</p><ul>{r.scula.folos.map((x) => <li key={x}>{x}</li>)}</ul>{r.scula.protectie.length > 0 && <p className="prot"><HardHat size={20} aria-hidden="true" /><span>{r.scula.protectie.join('; ')}</span></p>}<Link className="btn" href={r.scula.url}>{t('Cum o folosești')}</Link></div>{r.scula.poza && <figure><img src={r.scula.poza} alt="" /><figcaption>{t('Compară cu poza din enciclopedie')}</figcaption></figure>}</div>}
          <small>{t('Numele e dat de AI și poate fi greșit. Compară înainte să cumperi sau să desfaci ceva.')}</small>
        </article>}
        {r?.ghiduri?.length > 0 && <><h2>{t('Ghiduri legate de el')}</h2><ul className="lista">{r.ghiduri.map((g) => <li key={g.url}><Link className="gata" href={g.url}><strong>{g.titlu}</strong></Link></li>)}</ul></>}
        {r?.pagini?.length > 0 && <><h2>{t('În biblioteca offline, în engleză')}</h2><ul className="lista">{r.pagini.map((p) => <li key={p.cale}><a className="gata" href={kiwix + '/viewer#' + p.cale}><strong>{p.titlu}</strong><span>{p.carte}</span></a></li>)}</ul></>}
      </div>
    </div>
  );
}
