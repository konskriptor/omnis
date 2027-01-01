// OMNIS fara internet. Paginile vizitate si pachetele descarcate raman pe dispozitiv.
const VIZITATE = 'omnis-vizitate', STATIC = 'omnis-static';
const NU = /^\/(api|asistent|identifica|en\/identify|biblioteca|sanatate|descarca|sw\.js)/;
const cauta = (r) => caches.match(r, { ignoreSearch: true, ignoreVary: true });
// aceeasi pagina poate fi si vizitata, si in pachet: o luam pe cea mai noua
const pagina = async (cale) => {
  let bun = null, la = -1;
  for (const n of await caches.keys()) { const x = await (await caches.open(n)).match(cale, { ignoreSearch: true, ignoreVary: true }), t = x ? Number(x.headers.get('x-omnis-la') || 0) : -1; if (t > la) { bun = x; la = t; } }
  return bun;
};
const cuData = (r) => { const h = new Headers(r.headers); h.delete('content-encoding'); h.delete('content-length'); h.set('x-omnis-la', String(Date.now())); return new Response(r.body, { status: r.status, headers: h }); };
const pastreaza = async (nume, req, r, max) => { try { const c = await caches.open(nume); await c.put(req, r); const k = await c.keys(); for (let i = 0; i < k.length - max; i++) await c.delete(k[i]); } catch { /* fara loc */ } };
self.addEventListener('install', (e) => { self.skipWaiting(); e.waitUntil(Promise.all(['/offline', '/en/offline'].map((u) => fetch(u).then((r) => r.ok && pastreaza(VIZITATE, u, cuData(r), 80)).catch(() => {})))); });
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (e) => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin || NU.test(u.pathname)) return;
  if (u.pathname.startsWith('/_next/static/')) {
    e.respondWith(cauta(r).then((c) => c || fetch(r).then((x) => { if (x.ok) e.waitUntil(pastreaza(STATIC, r, x.clone(), 300)); return x; })));
  } else if (r.mode === 'navigate') {
    e.respondWith((async () => {
      try {
        const x = await fetch(r);
        // 5xx: serverul sau tunelul e cazut, deci o copie salvata ajuta mai mult
        if (x.status >= 500) { const c = await pagina(u.pathname); if (c) return c; }
        if (x.ok && !x.redirected && !u.search) e.waitUntil(pastreaza(VIZITATE, u.pathname, cuData(x.clone()), 80));
        return x;
      } catch { return (await pagina(u.pathname)) || (/^\/en(\/|$)/.test(u.pathname) && (await pagina('/en/offline'))) || (await pagina('/offline')) || Response.error(); }
    })());
  } else if (u.pathname.startsWith('/media/')) {
    e.respondWith(fetch(r).then((x) => { if (x.ok) e.waitUntil(pastreaza(STATIC, r, x.clone(), 300)); return x; }).catch(async () => (await cauta(r)) || Response.error()));
  }
});
