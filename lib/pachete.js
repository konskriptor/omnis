'use client';
// Descarca paginile unui pachet in memoria browserului, impreuna cu tot ce le trebuie ca sa arate bine fara internet.
const META = 'omnis.pachete';
export const sePoate = () => typeof window !== 'undefined' && window.isSecureContext && 'serviceWorker' in navigator && 'caches' in window;
export const meta = () => { try { return JSON.parse(localStorage.getItem(META)) || {}; } catch { return {}; } };
const scrie = (m) => { try { localStorage.setItem(META, JSON.stringify(m)); } catch { /* fara memorie */ } };
const numeCache = (id) => 'omnis-pachet-' + id;
async function paralel(l, n, f) { const q = [...l]; await Promise.all(Array.from({ length: n }, async () => { while (q.length) await f(q.shift()); })); }
export async function descarca(id, urluri, pas) {
  const c = await caches.open(numeCache(id)), fisiere = new Set(); let gata = 0, octeti = 0;
  const ia = async (u) => { const r = await fetch(u, { cache: 'no-cache' }); if (!r.ok || r.redirected) throw new Error(u + ' ' + r.status); return r; };
  await paralel(urluri, 5, async (u) => {
    const t = await (await ia(u)).text();
    for (const m of t.matchAll(/\/_next\/static\/[\w.~\-/]+\.(?:js|css|woff2)/g)) fisiere.add(m[0]);
    for (const m of t.matchAll(/(?:src|href)="(\/(?:media|_next\/static\/media)\/[^"]+)"/g)) fisiere.add(m[1]);
    octeti += t.length;
    await c.put(u, new Response(t, { headers: { 'Content-Type': 'text/html; charset=utf-8', 'X-Omnis-La': String(Date.now()) } }));
    pas(++gata / (urluri.length + 1));
  });
  const ce = async (u) => {
    const r = await ia(u), b = await r.blob(); octeti += b.size;
    await c.put(u, new Response(b, { headers: { 'Content-Type': r.headers.get('content-type') || 'application/octet-stream' } }));
    if (u.endsWith('.css')) { const noi = []; for (const m of (await b.text()).matchAll(/url\(["']?([^"')]+\.woff2)["']?\)/g)) { const a = new URL(m[1], new URL(u, location.origin)).pathname; if (!fisiere.has(a)) { fisiere.add(a); noi.push(a); } } await paralel(noi, 5, ce); }
  };
  await paralel([...fisiere], 5, ce);
  // scoate paginile care nu mai fac parte din pachet
  const bune = new Set([...urluri, ...fisiere]);
  for (const k of await c.keys()) if (!bune.has(new URL(k.url).pathname)) await c.delete(k);
  scrie({ ...meta(), [id]: { la: Date.now(), octeti, pagini: urluri.length } });
  navigator.storage?.persist?.();
  pas(1);
}
// Dupa o versiune noua a site-ului, pachetele vechi se reiau singure. Altfel, fara internet s-ar deschide paginile vechi.
export async function improspateaza(versiune) {
  const m = meta(), am = Object.keys(m).filter((k) => !/(^|-)baza$/.test(k) && k !== 'v');
  if (!sePoate() || !navigator.onLine || !am.length || m.v === versiune) return;
  const l = await (await fetch('/api/pachete', { cache: 'no-store' })).json();
  for (const [id, u] of Object.entries(l.baze)) if (am.some((k) => k.startsWith('en-') === id.startsWith('en-'))) await descarca(id, u, () => {});
  for (const id of am) if (l.pachete[id]) await descarca(id, l.pachete[id], () => {});
  scrie({ ...meta(), v: versiune });
}
// Cate pagini din pachet sunt cu adevarat pe dispozitiv (browserul le poate sterge cand ramane fara loc)
export async function verificaPachet(id, urluri) { const c = await caches.open(numeCache(id)), am = new Set((await c.keys()).map((k) => new URL(k.url).pathname)); return urluri.filter((u) => am.has(u)).length; }
export async function sterge(id) { await caches.delete(numeCache(id)); const { [id]: _, ...r } = meta(); scrie(r); }
