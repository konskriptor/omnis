export const simplu = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const LEGATURA = new Set(['cum', 'sa', 'un', 'o', 'la', 'de', 'cu', 'in', 'si', 'pe', 'din', 'unui', 'unei', 'imi', 'iti', 'fac', 'faci', 'how', 'to', 'the', 'my', 'your', 'an', 'is', 'of', 'and', 'for', 'with', 'you', 'what', 'if', 'a', 'make', 'build', 'do', 'i']);
// radacina scurta, ca "repar" sa gaseasca "repari" si "suruburile" sa gaseasca "suruburi"
const articol = (c) => { const r = c.replace(/(ului|ilor|elor|ul|ile|ele)$/, ''); return r.length > 2 ? r : c; };
const potrivit = (x, c) => { const r = rad(articol(c)); return x.startsWith(r) && (r.length > 3 || x.length <= r.length + 3); };
const rad = (c) => (c.length > 5 ? c.slice(0, Math.max(5, c.length - 3)) : c.length > 4 ? c.slice(0, 4) : c);
// verbe care se potrivesc cu orice ghid: singure nu ajung ca sa spunem ca subiectul e acelasi
const VERB = /^(aleg|schimb|repar|inlocu|mont|instal|pun|pui|scot|scoat|scoti|folos|regl|constru|curat|verific|cumpar|make|build|chang|replac|fix|use|choos|stop)/;
const UMPLUTURA = new Set(['ce', 'care', 'cand', 'unde', 'cat', 'ca', 'am', 'ai', 'are', 'e', 'este', 'sunt', 'vreau', 'pot', 'poti', 'trebuie', 'mea', 'meu', 'mele', 'mei', 'mi', 'imi', 'mie', 'se', 'te', 'ma', 'eu', 'acasa', 'singur', 'bine', 'usor', 'repede', 'simplu', 'simpla', 'reteta', 'ghid', 'al', 'ale', 'a', 'pentru', 'face', 'facut', 'facuta']);
// Titlul acopera toate cuvintele importante din intrebare?
export function acopera(titlu, q) {
  let cuv = simplu(q).split(/[^a-z0-9]+/).filter((c) => c && !LEGATURA.has(c) && !UMPLUTURA.has(c)).map((c) => (Object.hasOwn(SINONIM, c) ? SINONIM[c] : c));
  // in engleza change, fix si replace cer acelasi ghid
  const fara = cuv.filter((c) => !/^(change|changing|fix|fixing|replace|replacing|swap|does|can|should|safely)$/.test(c)); if (fara.length) cuv = fara;
  const t = simplu(titlu).split(/[^a-z0-9]+/);
  return cuv.length > 0 && cuv.every((c) => t.some((x) => x === c || (c.length > 3 && potrivit(x, c))));
}
// engleza americana si cuvinte apropiate, duse la cele din titluri
const SINONIM = { tire: 'tyre', tires: 'tyre', faucet: 'tap', resuscitation: 'cpr', aed: 'defibrillator', heimlich: 'choking', snake: 'viper', snakebite: 'viper', snakebites: 'viper', bleed: 'bleeding', hypothermic: 'hypothermia', sunstroke: 'heatstroke', outage: 'power', blackout: 'power', bugout: 'bag', backpack: 'bag', arrow: 'arrows', burn: 'burns', knot: 'knots', salvamont: 'rescue', jumper: 'jump', fiber: 'fibres', fibers: 'fibres', loaf: 'bread' };
export function cauta(ghiduri, categorii, q, prag = 0) {
  let cuv = simplu(q).split(/[^a-z0-9]+/).filter(Boolean).map((c) => (Object.hasOwn(SINONIM, c) ? SINONIM[c] : c));
  const utile = cuv.filter((c) => !LEGATURA.has(c));
  if (utile.length) cuv = utile;
  if (!cuv.length) return [];
  const nume = Object.fromEntries(categorii.map((c) => [c.slug, simplu(c.nume + ' ' + c.descriere)]));
  return ghiduri
    .map((g) => {
      const t = simplu(g.titlu).split(/[^a-z0-9]+/);
      let p = 0, subiect = !cuv.some((c) => !VERB.test(c));
      for (const c of cuv) {
        const inainte = p;
        if (t.includes(c)) p += 5;
        else if (t.some((x) => potrivit(x, c))) p += 3;
        else if (nume[g.categorie].split(/[^a-z0-9]+/).some((x) => potrivit(x, c))) p += 1;
        if (p > inainte && !VERB.test(c)) subiect = true;
      }
      if (!subiect) p = 0;
      return { g, p: p && g.gata ? p + 0.5 : p };
    })
    .filter((x) => x.p > 0)
    .sort((a, b) => b.p - a.p)
    .filter((x, _, t) => x.p >= t[0].p * prag)
    .map((x) => x.g);
}
