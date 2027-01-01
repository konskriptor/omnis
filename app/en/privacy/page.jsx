import { EMAIL, OPERATOR } from '@/lib/contact';
import { meta } from '@/lib/pagina';
export const metadata = meta('en', 'confidentialitate', 'Politica de confidențialitate');
export default function Privacy() {
  const email = EMAIL();
  return (
    <article className="text">
      <h1>Privacy policy</h1>
      <p className="intro">In short: you can read the whole site without an account and without telling us who you are. We use no ads, no analytics and no tracking cookies.</p>
      <h2>Who is responsible for the data</h2>
      <p>The controller is {OPERATOR()}. {email ? <>You can write to <a href={'mailto:' + email}>{email}</a>.</> : 'The contact address will be published here before the site is launched.'}</p>
      <h2>What data we process</h2>
      <div className="tabel"><table>
        <thead><tr><th>Data</th><th>Why</th><th>Legal basis (GDPR)</th><th>How long</th></tr></thead>
        <tbody>
          <tr><td>The subject and details of a suggestion</td><td>To choose which guides to write and what to correct</td><td>Legitimate interest, Art. 6(1)(f)</td><td>No more than 12 months</td></tr>
          <tr><td>Your email, if you leave it</td><td>To reply to your message</td><td>Your consent, Art. 6(1)(a)</td><td>No more than 12 months, or until you withdraw your consent</td></tr>
          <tr><td>Your IP address, when you send the form</td><td>To stop mass messages</td><td>Legitimate interest, Art. 6(1)(f)</td><td>In memory only, deleted after at least one hour, at the next submission or on restart</td></tr>
        </tbody>
      </table></div>
      <h2>Who else sees the data</h2>
      <p>The site runs on our own server, and suggestions are stored there. When you visit over the internet, the connection passes through Cloudflare, which processes your IP address and technical data to deliver and protect the site. Some of it may leave the European Union. We don't sell data or share it for advertising.</p>
      <h2>Cookies</h2>
      <p>OMNIS sets no cookies. Fonts and images load from our server. Cloudflare may use a cookie that is strictly necessary for security.</p>
      <h2>What stays on your device</h2>
      <p>Saved guides, ticked steps and finished projects are kept only in your browser, and so are the pages you have visited, so that you can read them offline. They never reach us. You can remove them from My collection or by clearing the site's data in your browser.</p>
      <p>The Navigator uses your position only on your device, after you allow it in the browser. If you open the map or send a text message, the coordinates go to OpenStreetMap or to the person you write to.</p>
      <p>Identify works only on the local network. Photos are made smaller on your device, without their GPS location, read by our AI server and then forgotten.</p>
      <h2>Links and QR codes</h2>
      <p>Some lead to other sites, such as YouTube. Their own rules apply there.</p>
      <p>The “Translate to English” links and the machine-translated languages in the footer open Google Translate. Google receives the page address and the technical data of your visit only after you press them.</p>
      <h2>Your rights</h2>
      <p>You can ask to see, correct, delete or receive your data, to restrict its use or to object to it. You can withdraw your consent for email at any time, without affecting what was done before. {email ? 'Write to us at the address above' : 'Use the contact address above'} and we will reply within one month.</p>
      <p>You can also complain to the Romanian data protection authority (ANSPDCP): B-dul G-ral Gheorghe Magheru 28-30, Sector 1, 010336 Bucharest, <a href="https://www.dataprotection.ro">dataprotection.ro</a>, anspdcp@dataprotection.ro.</p>
      <h2>Children</h2>
      <p>Anyone can read the site. If you are under 16, don't leave your email address without a parent's consent.</p>
      <p className="nota">Last updated: 1 January 2027</p>
    </article>
  );
}
