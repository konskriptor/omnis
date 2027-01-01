import en from '@/lib/texte/en.json';
// Textele interfetei se scriu in romana, iar traducerile stau in lib/texte/<limba>.json, cu fraza romaneasca drept cheie.
const TEXTE = { en };
export const limbaDin = (cale) => (/^\/en(\/|$)/.test(cale) ? 'en' : 'ro');
export const T = (l) => (s, v) => { const x = TEXTE[l]?.[s] ?? s.replace(/^(risc|nod|subsol|card):/, ''); return v ? x.replace(/\{(\w+)\}/g, (_, k) => v[k]) : x; };
export const LOCALE = { ro: 'ro-RO', en: 'en-GB' };
const CAI = {
  ro: { acasa: '/', cauta: '/cauta', urgente: '/urgente', colectia: '/colectia-mea', contact: '/contact', despre: '/despre', fotografii: '/fotografii', confidentialitate: '/confidentialitate', ghid: '/ghid/', categorie: '/categorii/', scule: '/scule', scula: '/scule/', academia: '/academia', traseu: '/academia/', calculatoare: '/calculatoare', calculator: '/calculatoare/', gradina: '/gradina', navigator: '/navigator', offline: '/offline', resurse: '/resurse', identifica: '/identifica' },
  en: { acasa: '/en', cauta: '/en/guides', urgente: '/en/emergency', colectia: '/en/my-collection', contact: '/en/contact', despre: '/en/about', fotografii: '/en/photos', confidentialitate: '/en/privacy', ghid: '/en/guide/', categorie: '/en/category/', scule: '/en/tools', scula: '/en/tool/', academia: '/en/academy', traseu: '/en/path/', calculatoare: '/en/calculators', calculator: '/en/calculators/', gradina: '/en/garden-calendar', navigator: '/en/navigator', offline: '/en/offline', resurse: '/en/resources', identifica: '/en/identify' },
};
export const cale = (l, k, s = '') => CAI[l][k] + s;
// adresele care au si un slug
const CU_SLUG = ['ghid', 'categorie', 'scula', 'traseu', 'calculator'];
// canonical si hreflang: fiecare limba isi are adresa ei, legata de celelalte
export const adrese = (l, k, s = {}) => {
  const limbi = Object.keys(CAI).filter((x) => !CU_SLUG.includes(k) || s[x]), a = (x) => cale(x, k, s[x] || '');
  return { canonical: a(l), languages: limbi.length > 1 ? { ...Object.fromEntries(limbi.map((x) => [x, a(x)])), 'x-default': a(limbi.includes('en') ? 'en' : 'ro') } : undefined };
};
