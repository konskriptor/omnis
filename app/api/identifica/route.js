import { configurat } from '@/lib/asistent';
import { identifica } from '@/lib/identifica';
import { refuz } from '@/lib/local';
// Poza sta doar in memorie, cat o citeste modelul. Nu se scrie pe disc si nu ajunge in jurnal.
const MAX = 4e6, POZA = (b) => (b[0] === 0xff && b[1] === 0xd8) || (b[0] === 0x89 && b[1] === 0x50);
let lucreaza = false;
export async function POST(req) {
  const nu = refuz(req); if (nu) return nu;
  if (!configurat()) return Response.json({ eroare: 'oprit' }, { status: 503 });
  if (Number(req.headers.get('content-length') || 0) > MAX) return Response.json({ eroare: 'mare' }, { status: 413 });
  if (lucreaza) return Response.json({ eroare: 'ocupat' }, { status: 429 });
  lucreaza = true;
  try {
    let f; try { f = await req.formData(); } catch { return Response.json({ eroare: 'poza' }, { status: 400 }); }
    const p = f.get('poza'), b = p && typeof p !== 'string' && p.size <= MAX ? Buffer.from(await p.arrayBuffer()) : null;
    if (!b || !POZA(b)) return Response.json({ eroare: 'poza' }, { status: 400 });
    const nota = String(f.get('nota') || '').replace(/\s+/g, ' ').trim().slice(0, 120);
    // alt model se poate cere doar de pe server, pentru scripts/test-identifica.py
    const m = String(f.get('model') || ''), model = /^127\.0\.0\.1(:|$)/.test(req.headers.get('host')) && /^[\w.:/-]{3,80}$/.test(m) ? m : undefined;
    return Response.json(await identifica(b, nota, f.get('limba') === 'en' ? 'en' : 'ro', req.signal, model), { headers: { 'Cache-Control': 'no-store' } });
  } catch (e) { if (!req.signal.aborted) console.error('identifica:', e.message); return Response.json({ eroare: 'ai' }, { status: 502 }); } finally { lucreaza = false; }
}
