'use client';
import { useSyncExternalStore } from 'react';
// Favorite, pasi bifati si proiecte terminate. Raman doar in browserul celui care citeste.
const CHEIE = 'omnis.colectie', GOL = { fav: {}, gata: {}, bife: {}, teste: {} };
let stare = null;
const asc = new Set();
const citeste = () => { try { const x = JSON.parse(localStorage.getItem(CHEIE)); return x && typeof x === 'object' ? { ...GOL, ...x } : GOL; } catch { return GOL; } };
const acum = () => (stare ??= citeste());
const anunta = () => asc.forEach((f) => f());
const aboneaza = (f) => {
  const alt = (e) => { if (e.key === CHEIE || e.key === null) { stare = citeste(); anunta(); } };
  asc.add(f); addEventListener('storage', alt);
  return () => { asc.delete(f); removeEventListener('storage', alt); };
};
export function schimba(f) { stare = f(acum()); try { localStorage.setItem(CHEIE, JSON.stringify(stare)); } catch { /* memorie plina sau blocata: ramane pana la inchiderea paginii */ } anunta(); }
export const useColectie = () => useSyncExternalStore(aboneaza, acum, () => GOL);
const fara = (o, k) => { const { [k]: _, ...r } = o; return r; };
export const comutaFav = (g) => schimba((s) => ({ ...s, fav: s.fav[g.slug] ? fara(s.fav, g.slug) : { ...s.fav, [g.slug]: { titlu: g.titlu, la: Date.now() } } }));
export const comutaGata = (g) => schimba((s) => ({ ...s, gata: s.gata[g.slug] ? fara(s.gata, g.slug) : { ...s.gata, [g.slug]: { titlu: g.titlu, la: Date.now() } } }));
export const comutaBifa = (g, id) => schimba((s) => {
  const v = s.bife[g.slug]?.v || [], n = v.includes(id) ? v.filter((x) => x !== id) : [...v, id];
  return { ...s, bife: n.length ? { ...s.bife, [g.slug]: { titlu: g.titlu, v: n, la: Date.now() } } : fara(s.bife, g.slug) };
});
export const stergeBife = (g) => schimba((s) => ({ ...s, bife: fara(s.bife, g.slug) }));
export const puneTest = (slug, n, din) => schimba((s) => ({ ...s, teste: { ...s.teste, [slug]: { n, din, la: Date.now() } } }));
