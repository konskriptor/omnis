import { cale } from '@/lib/limba';
import { permis, salveaza } from '@/lib/propuneri';
const merge = (l) => (r) => new Response(null, { status: 303, headers: { Location: cale(l, 'contact') + '?r=' + r + '#formular' } });
const curat = (v, n) => String(typeof v === 'string' ? v : '').replace(/[\u0000-\u0008\u000b-\u001f\u007f]/g, '').trim().slice(0, n);
export async function POST(req) {
  let mergi = merge('ro');
  if (Number(req.headers.get('content-length') || 0) > 20000) return mergi('lung');
  const origine = req.headers.get('origin');
  if (origine && origine !== 'null') { try { if (new URL(origine).host !== req.headers.get('host')) return mergi('eroare'); } catch { return mergi('eroare'); } }
  let f;
  try { f = await req.formData(); } catch { return mergi('eroare'); }
  if (f.get('limba') === 'en') mergi = merge('en');
  if (curat(f.get('website'), 50)) return mergi('ok'); // camp ascuns, completat doar de roboti
  const subiect = curat(f.get('subiect'), 150), detalii = curat(f.get('detalii'), 2000), email = curat(f.get('email'), 150);
  if (subiect.length < 3) return mergi('subiect');
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return mergi('email');
  if (email && f.get('acord') !== 'da') return mergi('acord');
  const ip = req.headers.get('cf-connecting-ip') || (req.headers.get('x-forwarded-for') || '').split(',')[0].trim() || 'local';
  if (!permis(ip)) return mergi('multe');
  try { await salveaza({ subiect, detalii, ...(email ? { email, acord: 'da' } : {}) }); } catch (e) { console.error('salvare propunere:', e.message); return mergi('eroare'); }
  return mergi('ok');
}
