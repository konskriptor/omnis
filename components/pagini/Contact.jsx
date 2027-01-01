import Link from 'next/link';
import { cale, T } from '@/lib/limba';
import { catalog } from '@/lib/date';
import { EMAIL } from '@/lib/contact';
const MES = {
  ok: ['bine', 'Mulțumim! Am primit propunerea.'],
  subiect: ['rau', 'Scrie subiectul, cel puțin 3 litere.'],
  email: ['rau', 'Adresa de email nu pare corectă. Verific-o sau lasă câmpul gol.'],
  acord: ['rau', 'Ca să-ți putem păstra emailul, bifează acordul. Altfel, lasă emailul gol.'],
  multe: ['rau', 'Ai trimis mai multe propuneri într-un timp scurt. Încearcă din nou peste o oră.'],
  lung: ['rau', 'Mesajul este prea lung. Scurtează-l și trimite din nou.'],
  eroare: ['rau', 'Propunerea nu s-a salvat. Încearcă din nou puțin mai târziu.'],
};
export default async function Contact({ l, searchParams }) {
  const t = T(l);
  const par = await searchParams, r = par.r, despre = typeof par.ghid === 'string' && (await catalog(l)).ghiduri.find((g) => g.ro === par.ghid),  m = typeof r === 'string' && Object.hasOwn(MES, r) ? MES[r] : null, email = EMAIL();
  return (
    <article className="text">
      <h1>{t(despre ? 'Raportează o greșeală' : 'Propune un subiect')}</h1>
      <p className="intro">{t(despre ? 'Scrie la detalii ce pas e greșit și cum ar fi corect. Dacă ai o sursă, pune și linkul.' : 'Ce ai vrea să înveți sau ce lipsește? Poți semnala și o greșeală dintr-un ghid.')}</p>
      <form id="formular" className="formular" method="post" action="/api/propune">
        <input type="hidden" name="limba" value={l} />
        {m && <p className={'mesaj ' + m[0]} role="status">{t(m[1])}</p>}
        <label htmlFor="subiect">{t('Subiect')}</label>
        <input id="subiect" name="subiect" required minLength={3} maxLength={150} defaultValue={despre ? (t('Greșeală') + ': ' + despre.titlu).slice(0, 150) : undefined} placeholder={t('Ex.: cum repar un fermoar blocat')} />
        <label htmlFor="detalii">{t('Detalii')} <span>{t('(opțional)')}</span></label>
        <textarea id="detalii" name="detalii" rows={5} maxLength={2000} aria-describedby="ajutor" autoFocus={Boolean(despre)} />
        <small id="ajutor">{t('Nu scrie aici date personale, ale tale sau ale altora.')}</small>
        <label htmlFor="email">Email <span>{t('(opțional, doar dacă vrei răspuns)')}</span></label>
        <input id="email" name="email" type="email" maxLength={150} autoComplete="email" />
        <label className="acord"><input type="checkbox" name="acord" value="da" /><span>{t('Sunt de acord ca OMNIS să-mi păstreze adresa de email, cel mult 12 luni, ca să-mi răspundă la această propunere. Am cel puțin 16 ani sau am acordul unui părinte.')}</span></label>
        <div className="ascuns" aria-hidden="true"><label htmlFor="website">{t('Nu completa')}</label><input id="website" name="website" tabIndex={-1} autoComplete="off" /></div>
        <button className="btn" type="submit">{t(despre ? 'Trimite' : 'Trimite propunerea')}</button>
        <small>{t('Acordul este necesar doar dacă lași emailul. Vezi')} <Link href={cale(l, 'confidentialitate')}>{t('politica de confidențialitate')}</Link>.</small>
      </form>
      {email && <><h2>{t('Contact direct')}</h2><p><a href={'mailto:' + email}>{email}</a></p></>}
    </article>
  );
}
