import Link from 'next/link';
import { catalog } from '@/lib/date';
import { meta } from '@/lib/pagina';
export const metadata = meta('en', 'despre', 'Despre proiect');
export default async function About() {
  const n = (await catalog('en')).ghiduri.length, din = (await catalog()).ghiduri.filter((g) => g.gata).length;
  return (
    <article className="text">
      <h1>About the project</h1>
      <p className="intro">OMNIS brings together, in one place, things worth knowing how to do: from giving first aid to lighting a fire.</p>
      <h2>Why it exists</h2>
      <p>Because the internet should be a library and a workshop, not a billboard. The information is already out there, but it is scattered and full of ads.</p>
      <h2>Where we are now</h2>
      <p>OMNIS is written in Romanian first, where {din} guides are ready. {n < din ? n + ' of them are in English so far, and more are on the way.' : 'All of them are in English too, along with the tools, the Academy, the calculators, the garden calendar and the Navigator.'} You can switch to the <a href="/" hrefLang="ro">Romanian version</a> at any time.</p>
      <p>The guides are written and translated with the help of AI, and not all of them have been tried out in practice. That is why each one shows its status and its sources.</p>
      <h2>How we work</h2>
      <ul>
        <li>Dangers come first, before the steps.</li>
        <li>Every guide shows its sources and says whether we have tested it.</li>
        <li>You can print any guide or save it as a PDF.</li>
        <li>We reuse only material with a suitable licence and say where it comes from.</li>
      </ul>
      <h2>Written for Romania</h2>
      <p>Phone numbers, laws and some product names refer to Romania. If you live elsewhere, check your local rules, especially for electricity, gas, hunting and open fires.</p>
      <h2>What OMNIS is not</h2>
      <p>It does not replace a doctor, a licensed electrician or any other specialist. In an emergency, call <a href="tel:112">112</a> or your local number.</p>
      <h2>Who makes it</h2>
      <p>The site is built by Aurelian Dică (Bobi aka Neuron). Have an idea, or found a mistake? <Link href="/en/contact">Write to us</Link>.</p>
    </article>
  );
}
