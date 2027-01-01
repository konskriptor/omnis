import { EMAIL, OPERATOR } from '@/lib/contact';
import { meta } from '@/lib/pagina';
export const metadata = meta('ro', 'confidentialitate', 'Politica de confidențialitate');
export default function Confidentialitate() {
  const email = EMAIL();
  return (
    <article className="text">
      <h1>Politica de confidențialitate</h1>
      <p className="intro">Pe scurt: poți citi tot site-ul fără cont și fără să ne spui cine ești. Nu folosim reclame, statistici sau cookie-uri de urmărire.</p>
      <h2>Cine răspunde de date</h2>
      <p>Operatorul este {OPERATOR()}. {email ? <>Îi poți scrie la <a href={'mailto:' + email}>{email}</a>.</> : 'Adresa de contact va fi publicată aici înainte de lansarea site-ului.'}</p>
      <h2>Ce date prelucrăm</h2>
      <div className="tabel"><table>
        <thead><tr><th>Date</th><th>De ce</th><th>Temei (GDPR)</th><th>Cât timp</th></tr></thead>
        <tbody>
          <tr><td>Subiectul și detaliile unei propuneri</td><td>Ca să alegem ce ghiduri scriem și ce corectăm</td><td>Interes legitim, art. 6 alin. (1) lit. f)</td><td>Cel mult 12 luni</td></tr>
          <tr><td>Emailul, dacă îl lași</td><td>Ca să-ți răspundem la propunere</td><td>Acordul tău, art. 6 alin. (1) lit. a)</td><td>Cel mult 12 luni sau până îți retragi acordul</td></tr>
          <tr><td>Adresa IP, la trimiterea formularului</td><td>Ca să oprim mesajele trimise în masă</td><td>Interes legitim, art. 6 alin. (1) lit. f)</td><td>Doar în memorie, șters după cel puțin o oră, la următoarea trimitere sau la repornire</td></tr>
        </tbody>
      </table></div>
      <h2>Cine mai vede datele</h2>
      <p>Site-ul rulează pe serverul nostru, iar propunerile se păstrează acolo. Când îl accesezi prin internet, conexiunea trece prin Cloudflare, care prelucrează adresa IP și date tehnice pentru livrarea și protecția site-ului. Unele pot ajunge în afara Uniunii Europene. Nu vindem și nu dăm datele altora în scop publicitar.</p>
      <p>Asistentul funcționează doar în rețeaua locală. Întrebările merg la serverul nostru de AI, iar OMNIS nu le salvează. La fel și pozele de la Identifică: sunt micșorate pe dispozitivul tău, fără locația GPS, citite de același server și apoi uitate.</p>
      <h2>Cookie-uri</h2>
      <p>OMNIS nu pune cookie-uri. Fonturile și imaginile se încarcă de pe serverul nostru. Cloudflare poate folosi un cookie strict necesar pentru securitate, iar biblioteca offline, disponibilă doar în rețeaua locală, ține minte limba aleasă.</p>
      <h2>Ce rămâne pe dispozitivul tău</h2>
      <p>Poziția, busola și locurile salvate din Navigator sunt folosite doar pe dispozitivul tău, după ce îți dai acordul în browser. Dacă apeși „Vezi pe hartă” sau trimiți un SMS, coordonatele ajung la OpenStreetMap sau la cel căruia îi scrii.</p>
      <p>Ghidurile salvate, pașii bifați, testele și proiectele terminate se păstrează doar în browserul tău. La fel și paginile vizitate sau pachetele descărcate pentru citit fără internet. Nu ajung la noi. Le ștergi din Colecția mea, din pagina Fără internet sau ștergând datele site-ului din browser.</p>
      <h2>Linkuri și coduri QR</h2>
      <p>Unele duc spre alte site-uri, de exemplu YouTube. Acolo se aplică regulile lor.</p>
      <p>Linkurile „Tradu în română” și cele de limbă din subsol deschid Google Traducere. Google primește adresa paginii și datele tehnice ale vizitei tale abia după ce apeși pe ele.</p>
      <h2>Drepturile tale</h2>
      <p>Poți cere să vezi, să corectezi, să ștergi sau să primești datele tale, să limitezi folosirea lor ori să te opui. Îți poți retrage oricând acordul pentru email, fără să afecteze ce s-a făcut până atunci. {email ? 'Scrie-ne la adresa de mai sus' : 'Folosește adresa de contact de mai sus'} și îți răspundem în cel mult o lună.</p>
      <p>Poți depune și o plângere la Autoritatea Națională de Supraveghere a Prelucrării Datelor cu Caracter Personal: B-dul G-ral Gheorghe Magheru 28-30, Sector 1, 010336 București, <a href="https://www.dataprotection.ro">dataprotection.ro</a>, anspdcp@dataprotection.ro.</p>
      <h2>Copii</h2>
      <p>Site-ul poate fi citit de oricine. Dacă ai sub 16 ani, nu lăsa adresa de email fără acordul unui părinte.</p>
      <p className="nota">Ultima actualizare: 1 ianuarie 2027</p>
    </article>
  );
}
