import { liste } from '@/lib/liste';
export const dynamic = 'force-dynamic';
export async function GET() { const L = await Promise.all(['ro', 'en'].map((l) => liste(l))); return Response.json({ baze: Object.fromEntries(L.map((x) => [x.baza.id, x.baza.urluri])), pachete: Object.fromEntries(L.flatMap((x) => x.pachete.map((p) => [p.id, p.urluri]))) }, { headers: { 'Cache-Control': 'no-store' } }); }
