import fs from 'node:fs/promises';
import path from 'node:path';
export async function GET(_, { params }) {
  const { fisier } = await params;
  if (!/^OMNIS-[A-Za-z-]+\.pdf$/.test(fisier)) return new Response('Negăsit', { status: 404 });
  try {
    const b = await fs.readFile(path.join(process.cwd(), 'content', 'pachete', fisier));
    return new Response(b, { headers: { 'Content-Type': 'application/pdf', 'Content-Length': String(b.length), 'Content-Disposition': 'attachment; filename="' + fisier + '"', 'Cache-Control': 'no-cache', 'X-Content-Type-Options': 'nosniff' } });
  } catch { return new Response('Negăsit', { status: 404 }); }
}
