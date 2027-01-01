import Link from 'next/link';
import { catalog } from '@/lib/date';
import { meta } from '@/lib/pagina';
export const metadata = meta('ro', 'despre', 'Despre proiect');
export default async function Despre() {
  const { ghiduri, categorii } = await catalog(), gata = ghiduri.filter((g) => g.gata).length;
  return (
    <article className="text">
      <h1>Despre proiect</h1>
      <p className="intro">OMNIS adună într-un singur loc lucruri pe care merită să știi să le faci: de la schimbat o priză la aprins un foc.</p>
      <h2>De ce există</h2>
      <p>Pentru că internetul ar trebui să fie o bibliotecă și un atelier, nu un panou publicitar. Informațiile există deja, dar sunt împrăștiate, pline de reclame și adesea în altă limbă.</p>
      <h2>Unde suntem acum</h2>
      <p>Lista are {ghiduri.length} de subiecte în {categorii.length} de domenii. {gata === 1 ? 'Un ghid este gata' : gata + ' ghiduri sunt gata'}, iar celelalte apar la „Urmează”. Ghidurile sunt scrise cu ajutorul AI și nu au fost încercate toate în practică, de aceea fiecare își arată starea și sursele.</p>
      <h2>Cum lucrăm</h2>
      <ul>
        <li>Pericolele sunt scrise primele, înainte de pași.</li>
        <li>Fiecare ghid își arată sursele și spune dacă a fost sau nu testat de noi.</li>
        <li>Orice ghid se poate printa sau salva ca PDF.</li>
        <li>Preluăm doar materiale cu licență potrivită și scriem de unde sunt.</li>
      </ul>
      <h2>Ce nu este OMNIS</h2>
      <p>Nu înlocuiește un medic, un electrician autorizat sau alt specialist. La urgențe sună la <a href="tel:112">112</a>.</p>
      <h2>Cine îl face</h2>
      <p>Site-ul este construit de Aurelian Dică (Bobi aka Neuron). Ai o idee sau ai găsit o greșeală? <Link href="/contact">Scrie-ne</Link>.</p>
    </article>
  );
}
