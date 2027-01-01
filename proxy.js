import { NextResponse } from 'next/server';
// spune layout-ului in ce limba e pagina, ca <html lang> si meniul sa fie corecte
export function proxy(req) {
  const h = new Headers(req.headers);
  h.set('x-omnis-limba', /^\/en(\/|$)/.test(req.nextUrl.pathname) ? 'en' : 'ro');
  return NextResponse.next({ request: { headers: h } });
}
export const config = { matcher: ['/((?!_next/|api/|media/|descarca/|sanatate|sw.js|icon|apple-touch-icon).*)'] };
