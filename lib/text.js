export const simplu = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const LEGATURA = new Set(['cum', 'sa', 'un', 'o', 'la', 'de', 'cu', 'in', 'si', 'pe', 'din', 'unui', 'unei', 'imi', 'iti', 'fac', 'faci']);
export function cauta(ghiduri, categorii, q, prag = 0) {
  let cuv = simplu(q).split(/[^a-z0-9]+/).filter(Boolean);
  const utile = cuv.filter((c) => !LEGATURA.has(c));
  if (utile.length) cuv = utile;
  if (!cuv.length) return [];
  const nume = Object.fromEntries(categorii.map((c) => [c.slug, simplu(c.nume + ' ' + c.descriere)]));
  // radacina scurta, ca "repar" sa gaseasca "repari" si "suruburile" sa gaseasca "suruburi"
  const rad = (c) => (c.length > 5 ? c.slice(0, Math.max(5, c.length - 3)) : c.length > 4 ? c.slice(0, 4) : c);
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
