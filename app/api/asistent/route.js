import { cautaArhive, cautaGhiduri, configurat, cuvinteEngleza, dinGhid, eUrgenta, inEngleza, rezuma } from '@/lib/asistent';
import { termeni } from '@/lib/dictionar';
import { adresaLocala } from '@/lib/arhive';

let lucreaza = false;
export async function POST(req) {
  // doar din reteaua locala: prin Cloudflare vine mereu antetul cf-connecting-ip
  if (!configurat() || req.headers.get('cf-connecting-ip') || !adresaLocala(req.headers.get('host'))) return Response.json({ eroare: 'Asistentul este disponibil doar din rețeaua locală.' }, { status: 403 });
  const origine = req.headers.get('origin');
  if (origine) { try { if (new URL(origine).host !== req.headers.get('host')) throw 0; } catch { return Response.json({ eroare: 'Cerere respinsă.' }, { status: 403 }); } }
  let q = '';
  try { q = String((await req.json()).q || '').replace(/\s+/g, ' ').trim().slice(0, 200); } catch { /* corp gresit */ }
  if (q.length < 3) return Response.json({ eroare: 'Scrie o întrebare de cel puțin 3 litere.' }, { status: 400 });
  if (eUrgenta(q)) return new Response(JSON.stringify({ tip: 'urgenta' }) + '\n' + JSON.stringify({ tip: 'ghiduri', ghiduri: (await cautaGhiduri(q)).map((g, i) => ({ ...g, nr: i + 1 })) }) + '\n', { headers: { 'Content-Type': 'application/x-ndjson' } });
  if (lucreaza) return Response.json({ eroare: 'Asistentul răspunde acum altcuiva. Încearcă din nou în câteva secunde.' }, { status: 429 });
  lucreaza = true;
  const stop = new AbortController(), cod = new TextEncoder();
  const flux = new ReadableStream({
    async start(c) {
      const trimite = (x) => { try { c.enqueue(cod.encode(JSON.stringify(x) + '\n')); } catch { /* pagina s-a inchis */ } };
      try {
        const ghiduri = (await cautaGhiduri(q)).map((g, i) => ({ ...g, nr: i + 1 }));
        trimite({ tip: 'ghiduri', ghiduri });
        const extras = await dinGhid(q, ghiduri);
        if (extras) trimite({ tip: 'extras', extras });
        let cuv = [], pagini = [];
        try { cuv = await cuvinteEngleza(q, stop.signal); } catch (e) { console.error('asistent, AI:', e.message); trimite({ tip: 'eroare', mesaj: 'Serverul de AI nu răspunde, așa că am căutat doar în ghiduri.' }); return; }
        try { pagini = (await cautaArhive(cuv, stop.signal, q)).map((p, i) => ({ ...p, nr: ghiduri.length + i + 1 })); } catch (e) { console.error('asistent, Kiwix:', e.message); trimite({ tip: 'aviz', mesaj: 'Biblioteca offline nu răspunde acum, așa că am căutat doar în ghiduri.' }); }
        trimite({ tip: 'pagini', cuvinte: cuv.join(' '), nesigur: !inEngleza(q) && !termeni(q).length, pagini });
        if (!extras) trimite({ tip: 'raspuns', text: await rezuma(q, pagini, stop.signal) });
      } catch (e) {
        if (!stop.signal.aborted) { console.error('asistent:', e.message); trimite({ tip: 'eroare', mesaj: 'Nu am putut scrie răspunsul. Folosește linkurile găsite.' }); }
      } finally { lucreaza = false; try { c.close(); } catch { /* deja inchis */ } }
    },
    cancel() { stop.abort(); },
  });
  return new Response(flux, { headers: { 'Content-Type': 'application/x-ndjson; charset=utf-8', 'Cache-Control': 'no-store', 'X-Accel-Buffering': 'no' } });
}
