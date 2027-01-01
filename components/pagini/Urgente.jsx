import { Phone } from 'lucide-react';
import { T } from '@/lib/limba';
import Numere from '@/components/Numere';
import Lista from '@/components/Lista';
import { catalog } from '@/lib/date';
const GRUPE = [
  ['Cineva e în pericol', ['resuscitare-rcp-si-defibrilator', 'inec-cu-mancare-adult-copil-sugar', 'cum-opresti-o-sangerare', 'electrocutare-ce-faci-si-ce-nu', 'intoxicatie-cu-monoxid-de-carbon', 'arsuri', 'hipotermie-si-insolatie', 'muscatura-de-vipera-caine-capusa']],
  ['Acasă', ['teava-sparta-primele-10-minute', 'unde-opresti-apa-gazul-si-curentul', 'ce-faci-o-saptamana-fara-curent-apa-sau-gaz', 'cum-folosesti-un-generator-in-siguranta']],
  ['Pe munte și pe drum', ['semnale-de-salvare-si-cum-chemi-salvamont', 'cum-te-porti-daca-intalnesti-un-urs', 'cum-pornesti-masina-cu-cabluri', 'cum-schimbi-o-roata-cu-pana']],
  ['Pregătește-te din timp', ['cum-suni-la-112-si-ce-spui', 'rucsacul-de-urgenta-pentru-72-de-ore']],
];
export default async function Urgente({ l }) {
  const t = T(l), { ghiduri } = await catalog(l), ia = (s) => ghiduri.find((g) => g.ro === s && g.gata);
  return (
    <section className="banda sus urg">
      <h1>{t('Urgențe')}</h1>
      <div className="apel">
        <a href="tel:112"><Phone size={34} aria-hidden="true" />{t('Sună la 112')}</a>
        <div><strong>{t('Spune, pe rând:')}</strong><ol>{['unde ești', 'ce s-a întâmplat', 'câte persoane au nevoie de ajutor'].map((x) => <li key={x}>{t(x)}</li>)}</ol><p>{t('Nu închide primul. Operatorul îți spune ce să faci.')}</p></div>
      </div>
      {l !== 'ro' && <Numere l={l} />}
      <p className="nota">{t('La munte poți suna și la Salvamont:')} <a href="tel:0725826668">0725 826 668</a> (0SALVAMONT).</p>
      {GRUPE.map(([n, c]) => <section key={n}><h2>{t(n)}</h2><Lista l={l} ghiduri={c.map(ia).filter(Boolean)} /></section>)}
    </section>
  );
}
