// Categoriile, stranse in 7 domenii mari. Fiecare domeniu e si un pachet pentru folosit fara internet.
export const DOMENII = [
  { slug: 'natura', nume: 'Supraviețuire și natură', icon: 'flame', descriere: 'Foc, adăpost, apă, orientare și primul ajutor.', categorii: ['supravietuire', 'orientare-si-navigatie', 'outdoor', 'geografie', 'comunicatii-de-urgenta', 'prim-ajutor', 'astronomie'] },
  { slug: 'atelier', nume: 'Casă și atelier', icon: 'drill', descriere: 'Scule, reparații, lemn și lucruri făcute cu mâna ta.', categorii: ['casa-si-instalatii', 'instalatii-sanitare', 'electricitate-in-casa', 'incalzire-si-climatizare', 'electrocasnice', 'constructii', 'scule-si-bricolaj', 'tamplarie', 'metal-si-sudura', 'facut-in-casa', 'reciclare'] },
  { slug: 'energie', nume: 'Energie și tehnologie', icon: 'zap', descriere: 'Curent, apă, calculatoare și telefoane.', categorii: ['energie', 'apa-si-fantani', 'electronica-si-it', 'tehnologie', 'inginerie'] },
  { slug: 'mecanica', nume: 'Auto și bicicletă', icon: 'car', descriere: 'Întreținere și pene rezolvate pe drum.', categorii: ['auto-si-mecanica', 'bicicleta'] },
  { slug: 'gradina', nume: 'Grădină și animale', icon: 'sprout', descriere: 'Semănat, recoltat, pomi, stupi și găini.', categorii: ['gradinarit-si-agricultura', 'animale-si-stupina', 'animale-de-companie'] },
  { slug: 'bucatarie', nume: 'Bucătărie și cămară', icon: 'pot', descriere: 'Mâncare de bază, conserve și păstrat peste iarnă.', categorii: ['retete-simple', 'gastronomie-si-conservare'] },
  { slug: 'viata', nume: 'Viață, știință, cultură', icon: 'key', descriere: 'Bani, acte, experimente și meșteșuguri.', categorii: ['finante-personale', 'viata-de-zi-cu-zi', 'copii', 'meserii', 'limbaje', 'stiinta', 'istorie-si-cultura'] },
];
// Categoriile noi, neasezate inca intr-un domeniu, ajung la ultimul, ca sa nu dispara din site
export function domenii(categorii) {
  const stiute = new Set(DOMENII.flatMap((d) => d.categorii));
  return DOMENII.map((d, i) => {
    const c = [...d.categorii.map((s) => categorii.find((x) => (x.ro || x.slug) === s)).filter(Boolean), ...(i === DOMENII.length - 1 ? categorii.filter((x) => !stiute.has(x.ro || x.slug)) : [])];
    return { ...d, categorii: c, gata: c.reduce((a, x) => a + x.gata, 0) };
  });
}
