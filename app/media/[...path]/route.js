import fs from 'node:fs/promises';
import path from 'node:path';
const DIR = path.join(process.cwd(), 'content', 'media');
const TIP = { '.svg': 'image/svg+xml', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp', '.pdf': 'application/pdf', '.mp3': 'audio/mpeg' };
export async function GET(_, { params }) {
  const f = path.resolve(DIR, ...(await params).path);
  const tip = TIP[path.extname(f).toLowerCase()];
  if (!f.startsWith(DIR + path.sep) || !tip) return new Response('Negăsit', { status: 404 });
  try {
    return new Response(await fs.readFile(f), { headers: { 'Content-Type': tip, 'Cache-Control': 'public, max-age=3600', 'X-Content-Type-Options': 'nosniff', 'Content-Security-Policy': "default-src 'none'; style-src 'unsafe-inline'" } });
  } catch { return new Response('Negăsit', { status: 404 }); }
}
