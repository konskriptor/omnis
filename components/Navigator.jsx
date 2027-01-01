'use client';
import { useEffect, useRef, useState } from 'react';
import { Copy, LocateFixed, MapPin, MessageSquare, Sunrise, Trash2 } from 'lucide-react';
import { PUNCTE } from '@/lib/calcule';
import { cale, LOCALE, T } from '@/lib/limba';
import { useLimba } from '@/lib/useT';
import { catre, citeste, gms, ROMANIA, rotund, soare, utm } from '@/lib/geo';
const CHEIE = 'omnis.puncte', DECL = 6.5;
export default function Navigator() {
  const l = useLimba(), t = T(l), nr = (x, z = 0) => x.toLocaleString(LOCALE[l], { maximumFractionDigits: z }), dist = (m) => (m < 1000 ? nr(m) + ' m' : nr(m / 1000, 2) + ' km'), spre = (a) => t(PUNCTE[Math.round(a / 45) % 8]), ora = (d) => (d ? d.toLocaleTimeString(LOCALE[l], { hour: '2-digit', minute: '2-digit' }) : t('nu e azi'));
  const [poz, setPoz] = useState(null), [er, setEr] = useState(''), [cap, setCap] = useState(null), [bus, setBus] = useState(''), [man, setMan] = useState(''), [puncte, setPuncte] = useState([]), [nume, setNume] = useState(''), [tinta, setTinta] = useState(null), [msg, setMsg] = useState(''), [sigur, setSigur] = useState(true), w = useRef(null), oprit = useRef(null), rot = useRef(0);
  useEffect(() => { setSigur(window.isSecureContext); try { setPuncte(JSON.parse(localStorage.getItem(CHEIE)) || []); } catch { /* fara memorie */ } return () => { if (w.current !== null) navigator.geolocation?.clearWatch(w.current); oprit.current?.(); }; }, []);
  const tine = (x) => { setPuncte(x); try { localStorage.setItem(CHEIE, JSON.stringify(x)); } catch { /* fara memorie */ } };
  const locul = () => {
    setEr(''); if (!navigator.geolocation) { setEr(t('Browserul acesta nu îți poate afla poziția. Scrie coordonatele de mână.')); return; }
    if (w.current !== null) navigator.geolocation.clearWatch(w.current);
    setMsg(t('Caut sateliții. Sub cerul liber merge mai repede.'));
    w.current = navigator.geolocation.watchPosition((p) => { setMsg(''); setEr(''); setPoz({ la: p.coords.latitude, lo: p.coords.longitude, ac: p.coords.accuracy, alt: p.coords.altitude }); },
      (e) => { setMsg(''); setEr(e.code === 1 ? t('Ai refuzat accesul la poziție. Îl poți permite din setările site-ului, în browser.') : t('Nu am prins poziția. Ieși sub cerul liber și încearcă din nou.')); }, { enableHighAccuracy: true, timeout: 60000, maximumAge: 2000 });
  };
  const busola = async () => {
    setBus('');
    try { if (typeof DeviceOrientationEvent !== 'undefined' && DeviceOrientationEvent.requestPermission && (await DeviceOrientationEvent.requestPermission()) !== 'granted') { setBus(t('Ai refuzat accesul la busolă.')); return; } } catch { setBus(t('Telefonul nu a permis accesul la busolă.')); return; }
    oprit.current?.(); let prins = false;
    const f = (e) => { const ecran = screen.orientation?.angle || 0; let h = e.webkitCompassHeading; if (h === undefined || h === null) { if (e.alpha === null || e.absolute === false) return; h = 360 - e.alpha; } prins = true; setBus(''); setCap((h + ecran + 360) % 360); };
    const ev = 'ondeviceorientationabsolute' in window ? 'deviceorientationabsolute' : 'deviceorientation'; addEventListener(ev, f);
    const ceas = setTimeout(() => { if (!prins) setBus(t('Dispozitivul acesta nu are busolă. Încearcă pe telefon.')); }, 2500);
    oprit.current = () => { removeEventListener(ev, f); clearTimeout(ceas); }; setBus(t('Pornesc busola…'));
  };
  const scrise = man.trim() ? citeste(man) : null, loc = scrise ? { la: scrise[0], lo: scrise[1] } : poz, ro = loc && ROMANIA(loc.la, loc.lo), adev = cap === null ? null : (cap + (ro || !loc ? DECL : 0)) % 360;
  const u = loc && utm(loc.la, loc.lo), s = loc && soare(loc.la, loc.lo, new Date()), tel = tinta !== null && puncte.find((p) => p.id === tinta), drum = tel && poz && catre([poz.la, poz.lo], [tel.la, tel.lo]);
  // acul se roteste pe drumul scurt, fara salt la trecerea prin nord
  if (adev !== null) { const d = ((-adev - rot.current) % 360 + 540) % 360 - 180; rot.current += d; }
  const sir = loc && rotund(loc.la, 5) + ', ' + rotund(loc.lo, 5), mesaj = loc && t('Am nevoie de ajutor. Sunt la') + ' ' + sir + (!scrise && poz.ac ? ' (' + t('plus-minus') + ' ' + Math.round(poz.ac) + ' m)' : '') + '. https://maps.google.com/?q=' + rotund(loc.la, 5) + ',' + rotund(loc.lo, 5);
  const copiaza = async (x) => { try { await navigator.clipboard.writeText(x); setMsg(t('Am copiat') + ': ' + x); } catch { setMsg(t('Nu am putut copia. Ține apăsat pe text și copiază-l.')); } };
  return (
    <div className="navig">
      {!sigur && <p className="mesaj neutru">{t('Poziția și busola merg doar pe adresa securizată, {u}. Aici poți scrie coordonatele de mână.', { u: 'https://omnis.neuronul.ro' + cale(l, 'navigator') })}</p>}
      <div className="doua">
        <section className="cadranbox"><h2>{t('Busola')}</h2>
          <svg viewBox="0 0 300 300" role="img" aria-label={adev === null ? t('Busolă oprită') : t('Direcția {g} de grade, {d}', { g: Math.round(adev) % 360, d: spre(adev) })}>
            <circle cx="150" cy="150" r="138" className="c1" />
            <g style={{ transform: `rotate(${adev === null ? 0 : rot.current}deg)`, transformOrigin: '150px 150px', transition: 'transform .15s linear' }}>
              {Array.from({ length: 72 }, (_, i) => <line key={i} x1="150" y1="18" x2="150" y2={i % 18 === 0 ? 36 : i % 6 === 0 ? 31 : 25} transform={`rotate(${i * 5} 150 150)`} className={i % 6 ? 'l1' : 'l2'} />)}
              {[['N', 0], ['E', 90], ['S', 180], [t('card:V'), 270]].map(([x, a]) => <text key={x} x="150" y="62" transform={`rotate(${a} 150 150)`} className={x === 'N' ? 'nord' : undefined}>{x}</text>)}
              <path d="M150 74 162 150H138Z" className="rosu" /><path d="M150 226 162 150H138Z" className="alb" />
              {drum && <g transform={`rotate(${drum.az} 150 150)`}><circle cx="150" cy="16" r="10" className="tinta" /></g>}
            </g>
            <path d="M150 2 158 18H142Z" className="varf" /><circle cx="150" cy="150" r="7" className="c2" />
          </svg>
          {adev === null ? <button type="button" className="btn" onClick={busola}>{t('Pornește busola')}</button> : <p className="grade"><strong>{Math.round(adev) % 360}°</strong> {spre(adev)}</p>}
          <p className="nota" role="status">{bus}</p>
          <p className="nota">{adev === null ? t('Ține telefonul orizontal, departe de metal și de husa cu magnet.') : t(ro || !loc ? 'Față de nordul de pe hartă, cu declinația de aproximativ 6,5° din România.' : 'Față de nordul busolei, fără corecție de declinație.') + ' ' + t('Dacă pare greșit, mișcă telefonul în formă de 8.')}</p>
        </section>
        <section><h2>{t('Unde sunt')}</h2>
          <div className="actiuni"><button type="button" className="btn" onClick={locul}><LocateFixed size={20} aria-hidden="true" />{t('Arată-mi poziția')}</button></div>
          <label className="manl" htmlFor="man">{t('Sau scrie coordonate')}</label><input id="man" className="camp" value={man} onChange={(e) => setMan(e.target.value)} placeholder="45.3553, 25.5506" autoComplete="off" aria-invalid={Boolean(man.trim() && !scrise)} />
          {man.trim() && !scrise && <p className="gresit">{t('Scrie latitudinea și longitudinea, de exemplu 45.3553, 25.5506 sau 45°21′19″N 25°33′2″E.')}</p>}
          <div aria-live="polite">{er && <p className="mesaj rau">{er}</p>}{msg && <p className="mesaj neutru">{msg}</p>}</div>
          {loc && <dl className="coord">
            <div><dt>{t('Zecimal')}</dt><dd>{sir}<button type="button" aria-label={t('Copiază coordonatele')} onClick={() => copiaza(sir)}><Copy size={18} aria-hidden="true" /></button></dd></div>
            <div><dt>{t('Grade')}</dt><dd>{gms(loc.la, loc.lo, t('card:V'))}</dd></div>
            {u && <div><dt>{t('UTM (hărți topo)')}</dt><dd>{u.zona} {Math.floor(u.est)} {Math.floor(u.nord)}</dd></div>}
            {!scrise && poz.ac > 0 && <div><dt>{t('Precizie')}</dt><dd>±{nr(poz.ac)} m</dd></div>}
            {!scrise && poz.alt !== null && poz.alt !== undefined && <div><dt>{t('Altitudine GPS')}</dt><dd>{nr(poz.alt)} m</dd></div>}
          </dl>}
          {loc && <div className="actiuni"><a className="btn2" href={'sms:?&body=' + encodeURIComponent(mesaj)}><MessageSquare size={19} aria-hidden="true" />{t('Trimite poziția prin SMS')}</a><a className="btn2" href={`https://www.openstreetmap.org/?mlat=${rotund(loc.la, 5)}&mlon=${rotund(loc.lo, 5)}#map=15/${rotund(loc.la, 5)}/${rotund(loc.lo, 5)}`} rel="noreferrer"><MapPin size={19} aria-hidden="true" />{t('Vezi pe hartă')}</a></div>}
          <p className="nota">{t('În pericol, sună la')} <a href="tel:112">112</a> {t('și citește coordonatele zecimale.')}</p>
        </section>
      </div>
      <section><h2>{t('Locuri salvate')}</h2><p className="nota">{t('Salvează mașina, cortul sau începutul traseului, apoi vezi cât de departe sunt și în ce direcție.')}</p>
        {loc && <form className="salvloc" onSubmit={(e) => { e.preventDefault(); tine([{ id: Date.now(), nume: nume.trim().slice(0, 40) || t('Locul') + ' ' + (puncte.length + 1), la: loc.la, lo: loc.lo }, ...puncte].slice(0, 50)); setNume(''); }}><label htmlFor="numel">{t('Numele locului')}</label><input id="numel" className="camp" value={nume} onChange={(e) => setNume(e.target.value)} placeholder={t('Mașina')} /><button className="btn" type="submit">{t(scrise ? 'Salvează locul scris' : 'Salvează locul în care sunt')}</button></form>}
        {puncte.length ? <ul className="colectie">{puncte.map((p) => { const d = poz && catre([poz.la, poz.lo], [p.la, p.lo]); return <li key={p.id}><div className="punctl"><strong>{p.nume}</strong><span>{d ? dist(d.m) + ', ' + t('spre') + ' ' + spre(d.az) + ' (' + Math.round(d.az) % 360 + '°)' : rotund(p.la, 5) + ', ' + rotund(p.lo, 5)}</span></div>{d && <button type="button" className="btn2" aria-pressed={tinta === p.id} onClick={() => setTinta(tinta === p.id ? null : p.id)}>{t(tinta === p.id ? 'Pe busolă' : 'Arată pe busolă')}</button>}<button type="button" aria-label={t('Șterge') + ' ' + p.nume} onClick={() => tine(puncte.filter((x) => x.id !== p.id))}><Trash2 size={19} aria-hidden="true" /></button></li>; })}</ul> : <p className="nota">{t(loc ? 'Încă nu ai salvat nimic.' : 'Arată întâi poziția, ca să poți salva un loc.')}</p>}
        {tel && drum && <p className="mesaj neutru">{tel.nume}: {t('{d} în linie dreaptă, spre {s}. Punctul cyan de pe busolă arată direcția. Mergi pe potecă, nu drept peste abrupturi.', { d: dist(drum.m), s: spre(drum.az) })}</p>}
      </section>
      <section><h2><Sunrise size={26} aria-hidden="true" /> {t('Soarele azi')}</h2>{s ? <dl className="soare"><div><dt>{t('Se luminează')}</dt><dd>{ora(s.zori)}</dd></div><div><dt>{t('Răsare')}</dt><dd>{ora(s.rasare)}</dd></div><div><dt>{t('Cel mai sus')}</dt><dd>{ora(s.amiaza)}</dd></div><div><dt>{t('Apune')}</dt><dd>{ora(s.apune)}</dd></div><div><dt>{t('Se întunecă')}</dt><dd>{ora(s.amurg)}</dd></div><div><dt>{t('Direcția acum')}</dt><dd>{s.inaltime > -0.8 ? spre(s.az) + ', ' + Math.round(s.az) % 360 + '°' : t('sub orizont')}</dd></div></dl> : <p className="nota">{t('Arată poziția sau scrie coordonate ca să vezi orele. La munte, soarele dispare după creastă mai devreme.')}</p>}</section>
    </div>
  );
}
