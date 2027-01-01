import { adresaLocala } from './arhive';
// Ce foloseste AI-ul de acasa merge doar din reteaua locala: prin Cloudflare vine mereu antetul cf-connecting-ip. Intoarce raspunsul de refuz sau null.
export function refuz(req) {
  if (req.headers.get('cf-connecting-ip') || !adresaLocala(req.headers.get('host'))) return Response.json({ eroare: 'local' }, { status: 403 });
  const o = req.headers.get('origin');
  if (o) { try { if (new URL(o).host !== req.headers.get('host')) throw 0; } catch { return Response.json({ eroare: 'local' }, { status: 403 }); } }
  return null;
}
