import { Phone } from 'lucide-react';
import Lista from '@/components/Lista';
import { catalog } from '@/lib/date';
export const metadata = { title: 'Urgențe', description: 'Ce faci în primele minute: resuscitare, înec, sângerare, arsuri, electrocutare, monoxid de carbon. Sună la 112.', alternates: { canonical: '/urgente' } };
const GRUPE = [
  ['Cineva e în pericol', ['resuscitare-rcp-si-defibrilator', 'inec-cu-mancare-adult-copil-sugar', 'cum-opresti-o-sangerare', 'electrocutare-ce-faci-si-ce-nu', 'intoxicatie-cu-monoxid-de-carbon', 'arsuri', 'hipotermie-si-insolatie', 'muscatura-de-vipera-caine-capusa']],
  ['Acasă', ['teava-sparta-primele-10-minute', 'unde-opresti-apa-gazul-si-curentul', 'ce-faci-o-saptamana-fara-curent-apa-sau-gaz', 'cum-folosesti-un-generator-in-siguranta']],
  ['Pe munte și pe drum', ['semnale-de-salvare-si-cum-chemi-salvamont', 'cum-te-porti-daca-intalnesti-un-urs', 'cum-pornesti-masina-cu-cabluri', 'cum-schimbi-o-roata-cu-pana']],
  ['Pregătește-te din timp', ['cum-suni-la-112-si-ce-spui', 'rucsacul-de-urgenta-pentru-72-de-ore']],
];
export default async function Urgente() {
  const { ghiduri } = await catalog(), ia = (s) => ghiduri.find((g) => g.slug === s && g.gata);
  return (
    <section className="banda sus urg">
      <h1>Urgențe</h1>
      <div className="apel">
        <a href="tel:112"><Phone size={34} aria-hidden="true" />Sună la 112</a>
        <div><strong>Spune, pe rând:</strong><ol><li>unde ești</li><li>ce s-a întâmplat</li><li>câte persoane au nevoie de ajutor</li></ol><p>Nu închide primul. Operatorul îți spune ce să faci.</p></div>
      </div>
      <p className="nota">La munte poți suna și la Salvamont: <a href="tel:0725826668">0725 826 668</a> (0SALVAMONT).</p>
      {GRUPE.map(([t, l]) => <section key={t}><h2>{t}</h2><Lista ghiduri={l.map(ia).filter(Boolean)} /></section>)}
    </section>
  );
}
