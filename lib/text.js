export const simplu = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const LEGATURA = new Set(['cum', 'sa', 'un', 'o', 'la', 'de', 'cu', 'in', 'si', 'pe', 'din', 'unui', 'unei', 'imi', 'iti', 'fac', 'faci']);
// radacina scurta, ca "repar" sa gaseasca "repari" si "suruburile" sa gaseasca "suruburi"
const rad = (c) => (c.length > 5 ? c.slice(0, Math.max(5, c.length - 3)) : c.length > 4 ? c.slice(0, 4) : c);
const UMPLUTURA = new Set(['ce', 'care', 'cand', 'unde', 'cat', 'ca', 'am', 'ai', 'are', 'e', 'este', 'sunt', 'vreau', 'pot', 'poti', 'trebuie', 'mea', 'meu', 'mele', 'mei', 'mi', 'imi', 'mie', 'se', 'te', 'ma', 'eu', 'acasa', 'singur', 'bine', 'usor', 'repede', 'simplu', 'simpla', 'reteta', 'ghid', 'al', 'ale', 'a', 'pentru', 'face', 'facut', 'facuta']);
// Titlul acopera toate cuvintele importante din intrebare?
export function acopera(titlu, q) {
  const cuv = simplu(q).split(/[^a-z0-9]+/).filter((c) => c && !LEGATURA.has(c) && !UMPLUTURA.has(c));
  const t = simplu(titlu).split(/[^a-z0-9]+/);
  return cuv.length > 0 && cuv.every((c) => t.some((x) => x === c || (c.length > 3 && x.startsWith(rad(c)))));
}
export function cauta(ghiduri, categorii, q, prag = 0) {
  let cuv = simplu(q).split(/[^a-z0-9]+/).filter(Boolean);
  const utile = cuv.filter((c) => !LEGATURA.has(c));
  if (utile.length) cuv = utile;
  if (!cuv.length) return [];
  const nume = Object.fromEntries(categorii.map((c) => [c.slug, simplu(c.nume + ' ' + c.descriere)]));
  return ghiduri
    .map((g) => {
      const t = simplu(g.titlu).split(/[^a-z0-9]+/);
      let p = 0;
      for (const c of cuv) {
        if (t.includes(c)) p += 5;
        else if (t.some((x) => x.startsWith(rad(c)))) p += 3;
        else if (nume[g.categorie].split(/[^a-z0-9]+/).some((x) => x.startsWith(rad(c)))) p += 1;
      }
      return { g, p: p && g.gata ? p + 0.5 : p };
    })
    .filter((x) => x.p > 0)
    .sort((a, b) => b.p - a.p)
    .filter((x, _, t) => x.p >= t[0].p * prag)
    .map((x) => x.g);
}
