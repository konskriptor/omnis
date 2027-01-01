import { liste } from '@/lib/liste';
export const dynamic = 'force-dynamic';
export async function GET() { const { pachete, baza } = await liste(); return Response.json({ baza, pachete: Object.fromEntries(pachete.map((p) => [p.id, p.urluri])) }, { headers: { 'Cache-Control': 'no-store' } }); }
