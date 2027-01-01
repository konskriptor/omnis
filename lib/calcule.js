// Toate calculatoarele. Fiecare: campuri + functia calc(v), care intoarce randuri { et, val, um, zec }.
// Primul rand este rezultatul principal. Textele simple se dau cu { et, text }.
const sus = (x) => Math.ceil(Math.round(x * 1e6) / 1e6);
const rad = Math.PI / 180;

// IEC 60364-5-52, cupru cu izolatie PVC, 2 conductoare in tub pe perete, 30 de grade
const CURENT = [[1.5, 16.5], [2.5, 23], [4, 30], [6, 38], [10, 52], [16, 69], [25, 90], [35, 111], [50, 133], [70, 168], [95, 201]];
export const PUNCTE = ['nord', 'nord-est', 'est', 'sud-est', 'sud', 'sud-vest', 'vest', 'nord-vest'];

export const CALCULE = [
  {
    slug: 'beton', en: 'concrete', nume: 'Beton', icon: 'cuburi', grup: 'Construcții', scurt: 'Câți metri cubi îți trebuie și câți saci de ciment.',
    campuri: [
      { id: 'L', et: 'Lungime', um: 'm', val: 5, min: 0.01, max: 1000 }, { id: 'l', et: 'Lățime', um: 'm', val: 3, min: 0.01, max: 1000 },
      { id: 'h', et: 'Grosime', um: 'cm', val: 10, min: 1, max: 500 }, { id: 'p', et: 'Rezervă pentru pierderi', um: '%', val: 10, min: 0, max: 50 },
      { id: 'd', et: 'Ciment la metru cub', um: 'kg', val: 300, min: 100, max: 500 }, { id: 's', et: 'Sac de ciment', um: 'kg', val: 40, opt: [[25, '25 kg'], [40, '40 kg']] },
    ],
    calc: (v) => { const m = (v.L * v.l * v.h) / 100 * (1 + v.p / 100), c = m * v.d; return [{ et: 'Beton', val: m, um: 'm³', zec: 2 }, { et: 'Ciment', val: c, um: 'kg', zec: 0 }, { et: 'Saci', val: sus(c / v.s), um: 'saci', zec: 0 }, { et: 'Greutate turnată', val: m * 2400, um: 'kg', zec: 0 }]; },
    cum: 'Volum = lungime × lățime × grosime, plus rezerva. Un metru cub de beton cântărește cam 2.400 kg.',
    nota: '300 kg la metru cub e un reper pentru alei și pardoseli. Pentru fundații, plăci și stâlpi, rețeta și armătura le dă proiectantul.',
  },
  {
    slug: 'vopsea', en: 'paint', nume: 'Vopsea', icon: 'rola', grup: 'Construcții', scurt: 'Litri de vopsea pentru o cameră, cu tot cu tavan.',
    campuri: [
      { id: 'L', et: 'Lungimea camerei', um: 'm', val: 4, min: 0.1, max: 200 }, { id: 'l', et: 'Lățimea camerei', um: 'm', val: 3.5, min: 0.1, max: 200 },
      { id: 'h', et: 'Înălțime', um: 'm', val: 2.6, min: 0.5, max: 20 }, { id: 'g', et: 'Uși și ferestre', um: 'm²', val: 4, min: 0, max: 2000 },
      { id: 's', et: 'Straturi', um: '', val: 2, min: 1, max: 6, intreg: true }, { id: 'r', et: 'Acoperire, de pe găleată', um: 'm²/l', val: 10, min: 1, max: 30 },
      { id: 't', et: 'Vopsești și tavanul?', val: 1, opt: [[1, 'Da'], [0, 'Nu']] },
    ],
    calc: (v) => { const a = 2 * (v.L + v.l) * v.h - v.g + v.t * v.L * v.l; if (a <= 0) return { eroare: 'Ușile și ferestrele sunt mai mari decât pereții. Verifică suprafața lor.' }; return [{ et: 'Vopsea', val: (a * v.s) / v.r, um: 'litri', zec: 1 }, { et: 'Suprafață de vopsit', val: a, um: 'm²', zec: 1 }, { et: 'Suprafață cu toate straturile', val: a * v.s, um: 'm²', zec: 1 }]; },
    cum: 'Suprafața pereților, minus uși și ferestre, plus tavanul. Se înmulțește cu straturile și se împarte la acoperirea de pe găleată.',
    nota: 'Un perete poros sau neamorsat trage mai multă vopsea. Ia cu 10% mai mult, din același lot.',
  },
  {
    slug: 'gresie-si-faianta', en: 'tiles', nume: 'Gresie și faianță', icon: 'placi', grup: 'Construcții', scurt: 'Câte plăci și câte cutii cumperi.',
    campuri: [
      { id: 'a', et: 'Suprafață', um: 'm²', val: 12, min: 0.1, max: 10000 }, { id: 'x', et: 'Lungimea plăcii', um: 'cm', val: 60, min: 1, max: 300 },
      { id: 'y', et: 'Lățimea plăcii', um: 'cm', val: 30, min: 1, max: 300 }, { id: 'b', et: 'Plăci într-o cutie', um: 'buc.', val: 8, min: 1, max: 500, intreg: true },
      { id: 'p', et: 'Cum o montezi', val: 10, opt: [[10, 'Drept (rezervă 10%)'], [15, 'Pe diagonală (rezervă 15%)']] },
    ],
    calc: (v) => { const u = (v.x * v.y) / 1e4, n = sus((v.a * (1 + v.p / 100)) / u), c = sus(n / v.b); return [{ et: 'Cutii', val: c, um: 'cutii', zec: 0 }, { et: 'Plăci necesare', val: n, um: 'plăci', zec: 0 }, { et: 'Suprafață cumpărată', val: c * v.b * u, um: 'm²', zec: 2 }]; },
    cum: 'Suprafața plus rezerva, împărțită la suprafața unei plăci, apoi rotunjită în sus la cutii întregi.',
    nota: 'Verifică să fie același lot și aceeași nuanță pe toate cutiile. Păstrează câteva plăci pentru reparații.',
  },
  {
    slug: 'acoperis', en: 'gable-roof', nume: 'Acoperiș în două ape', icon: 'casa', grup: 'Construcții', scurt: 'Suprafața reală a învelitorii și numărul de țigle.',
    campuri: [
      { id: 'L', et: 'Lungimea casei', um: 'm', val: 10, min: 0.5, max: 200 }, { id: 'l', et: 'Lățimea casei', um: 'm', val: 8, min: 0.5, max: 100 },
      { id: 's', et: 'Streașină, pe fiecare latură', um: 'cm', val: 50, min: 0, max: 200 }, { id: 'u', et: 'Panta', um: 'grade', val: 35, min: 1, max: 75 },
      { id: 't', et: 'Țigle la metru pătrat', um: 'buc.', val: 10, min: 1, max: 100 }, { id: 'p', et: 'Rezervă', um: '%', val: 10, min: 0, max: 50 },
    ],
    calc: (v) => { const s = v.s / 100, c = (v.l / 2 + s) / Math.cos(v.u * rad), a = 2 * c * (v.L + 2 * s); return [{ et: 'Învelitoare', val: a, um: 'm²', zec: 1 }, { et: 'Țigle, cu rezervă', val: sus(a * v.t * (1 + v.p / 100)), um: 'buc.', zec: 0 }, { et: 'Lungimea unei ape', val: c, um: 'm', zec: 2 }, { et: 'Înălțimea coamei peste pereți', val: (v.l / 2) * Math.tan(v.u * rad), um: 'm', zec: 2 }]; },
    cum: 'Lungimea apei = jumătate din lățime plus streașina, împărțită la cosinusul pantei.',
    nota: 'Câte țigle intră la metru pătrat scrie în fișa producătorului, la fel și panta minimă. Structura de lemn o calculează un proiectant.',
    ghiduri: ['cum-faci-un-acoperis'],
  },
  {
    slug: 'consum-electric', en: 'electricity-use', nume: 'Consum electric', icon: 'priza', grup: 'Energie', scurt: 'Cât consumă un aparat și cât te costă pe lună.',
    campuri: [
      { id: 'w', et: 'Putere', um: 'W', val: 2000, min: 0.1, max: 100000 }, { id: 'o', et: 'Ore pe zi', um: 'ore', val: 2, min: 0, max: 24 },
      { id: 'z', et: 'Zile pe lună', um: 'zile', val: 30, min: 0, max: 31 }, { id: 'c', et: 'Preț pe kWh, din factura ta', um: 'lei', val: 1, min: 0, max: 100 },
    ],
    calc: (v) => { const k = (v.w * v.o * v.z) / 1000; return [{ et: 'Cost pe lună', val: k * v.c, um: 'lei', zec: 2 }, { et: 'Consum pe lună', val: k, um: 'kWh', zec: 1 }, { et: 'Cost în 12 luni la fel', val: k * v.c * 12, um: 'lei', zec: 0 }]; },
    cum: 'Consum în kWh = putere în wați × ore × zile, împărțit la 1.000.',
    nota: 'Prețul de 1 leu e doar un exemplu. Împarte totalul facturii la kWh consumați ca să-l afli pe al tău. Frigiderul și centrala nu merg continuu, deci pentru ele un aparat de măsură la priză e mai exact.',
  },
  {
    slug: 'autonomie-baterie', en: 'battery-runtime', nume: 'Autonomia bateriei', icon: 'baterie', grup: 'Energie', scurt: 'Câte ore ține o baterie cu un anumit consum.',
    campuri: [
      { id: 'a', et: 'Capacitate', um: 'Ah', val: 100, min: 0.01, max: 100000 }, { id: 'u', et: 'Tensiune', um: 'V', val: 12, min: 1, max: 1000 },
      { id: 'd', et: 'Cât descarci din ea', val: 50, opt: [[50, '50%, plumb-acid, gel, AGM'], [80, '80%, litiu (LiFePO4)'], [100, '100%, acumulator mic']] },
      { id: 'r', et: 'Randamentul invertorului', um: '%', val: 90, min: 10, max: 100 }, { id: 'w', et: 'Consumatori', um: 'W', val: 60, min: 0.01, max: 100000 },
    ],
    calc: (v) => { const e = (v.a * v.u * v.d * v.r) / 1e4, t = e / v.w; return [{ et: 'Autonomie', val: t, um: 'ore', zec: 1 }, { et: 'Energie folosibilă', val: e, um: 'Wh', zec: 0 }, { et: 'Curent tras din baterie', val: v.w / v.u / (v.r / 100), um: 'A', zec: 1 }]; },
    cum: 'Ah × V × cât descarci × randament = Wh folosibili. Împărțit la wați, dă orele.',
    nota: 'La frig și la curenți mari bateria ține mai puțin. Fără invertor, pune randament 100%.',
    ghiduri: ['sistem-mic-panou-solar-baterie-invertor'],
  },
  {
    slug: 'sistem-fotovoltaic', en: 'solar-system', nume: 'Sistem fotovoltaic', icon: 'soare', grup: 'Energie', scurt: 'Câte panouri și ce baterie pentru consumul tău.',
    campuri: [
      { id: 'k', et: 'Consum pe zi', um: 'kWh', val: 3, min: 0.01, max: 1000 }, { id: 'h', et: 'Ore de soare plin pe zi', um: 'ore', val: 3.5, min: 0.3, max: 9 },
      { id: 'r', et: 'Randamentul sistemului', um: '%', val: 75, min: 10, max: 100 }, { id: 'p', et: 'Puterea unui panou', um: 'W', val: 450, min: 5, max: 1000 },
      { id: 'z', et: 'Zile fără soare', um: 'zile', val: 1, min: 0, max: 14 }, { id: 'u', et: 'Tensiunea bateriei', val: 24, opt: [[12, '12 V'], [24, '24 V'], [48, '48 V']] },
      { id: 'd', et: 'Cât descarci din baterie', val: 80, opt: [[50, '50%, plumb-acid, gel, AGM'], [80, '80%, litiu (LiFePO4)']] },
    ],
    calc: (v) => { const w = (v.k * 1000) / (v.h * v.r / 100), n = sus(w / v.p), b = (v.k * v.z) / (v.d / 100); return [{ et: 'Panouri', val: n, um: 'buc.', zec: 0 }, { et: 'Putere minimă', val: w / 1000, um: 'kWp', zec: 2 }, { et: 'Baterie', val: b, um: 'kWh', zec: 1 }, { et: 'Capacitatea bateriei', val: (b * 1000) / v.u, um: 'Ah', zec: 0 }]; },
    cum: 'Putere = consum zilnic împărțit la orele de soare plin și la randament. Baterie = consum × zile, împărțit la cât o descarci.',
    nota: 'Orele de soare plin nu sunt orele de lumină. În România iarna pot fi doar 1-2 pe zi, deci pentru tot anul calculează cu ele. Un sistem legat la rețea se montează de o firmă atestată.',
    ghiduri: ['sistem-mic-panou-solar-baterie-invertor'],
  },
  {
    slug: 'sectiune-cablu', en: 'cable-size-12-48-v', nume: 'Secțiunea cablului, 12-48 V', icon: 'cablu', grup: 'Energie', scurt: 'Cablu de cupru pentru panouri, baterii și rulote.',
    campuri: [
      { id: 'u', et: 'Tensiune, curent continuu', val: 12, opt: [[12, '12 V'], [24, '24 V'], [48, '48 V']] }, { id: 'i', et: 'Curent', um: 'A', val: 10, min: 0.1, max: 400 },
      { id: 'l', et: 'Lungimea traseului, doar dus', um: 'm', val: 5, min: 0.1, max: 500 }, { id: 'c', et: 'Cădere de tensiune acceptată', um: '%', val: 3, min: 0.5, max: 10 },
    ],
    calc: (v) => {
      const m = (2 * v.l * v.i * 0.0193) / (v.u * v.c / 100), t = CURENT.find(([s, a]) => s >= m && v.i <= a * 0.8);
      if (!t) return { eroare: 'Peste 95 mm² sau peste 160 A calculul simplu nu mai ajunge. Mărește tensiunea, scurtează traseul sau cere un proiect.' };
      const c = (2 * v.l * v.i * 0.0193) / t[0];
      return [{ et: 'Secțiune minimă', val: t[0], um: 'mm²', zec: 1 }, { et: 'Cădere de tensiune', val: c, um: 'V', zec: 2 }, { et: 'Din tensiunea sursei', val: (c / v.u) * 100, um: '%', zec: 1 }, { et: 'Siguranță, cel mult', val: Math.floor(t[1]), um: 'A', zec: 0 }];
    },
    cum: 'Cea mai mică secțiune care trece două praguri: căderea de tensiune pe dus și întors, cu cupru cald, și curentul admis, cu 20% rezervă.',
    nota: 'Doar pentru circuite de 12-48 V în curent continuu. Pune siguranța lângă baterie. Cablurile strânse în mănunchi sau ținute la cald cer o secțiune mai mare. Pentru 230 V, cheamă un electrician autorizat.',
    ghiduri: ['sistem-mic-panou-solar-baterie-invertor'],
  },
  {
    slug: 'seminte', en: 'seeds-and-seedlings', nume: 'Semințe și răsaduri', icon: 'rasad', grup: 'Grădină și apă', scurt: 'Câte plante încap și câte semințe cumperi.',
    campuri: [
      { id: 'a', et: 'Suprafață cultivată', um: 'm²', val: 20, min: 0.1, max: 1e6 }, { id: 'r', et: 'Distanța între rânduri', um: 'cm', val: 70, min: 1, max: 1000 },
      { id: 'p', et: 'Distanța pe rând', um: 'cm', val: 40, min: 0.5, max: 1000 }, { id: 'c', et: 'Semințe la cuib', um: 'buc.', val: 2, min: 1, max: 20, intreg: true },
      { id: 'g', et: 'Germinație, de pe plic', um: '%', val: 85, min: 1, max: 100 },
    ],
    calc: (v) => { const n = Math.floor(Math.round((v.a * 1e4) / (v.r * v.p) * 1e6) / 1e6); return [{ et: 'Plante', val: n, um: 'buc.', zec: 0 }, { et: 'Semințe', val: sus((n * v.c) / (v.g / 100)), um: 'buc.', zec: 0 }, { et: 'Plante la metru pătrat', val: 1e4 / (v.r * v.p), um: 'buc.', zec: 1 }]; },
    cum: 'Suprafața împărțită la locul unei plante (distanța între rânduri × distanța pe rând).',
    nota: 'Cărările nu intră în suprafața cultivată. Scade-le înainte.',
    ghiduri: ['cum-semeni-castraveti-rosii-vinete-ardei', 'calendarul-gradinii-luna-de-luna', 'cum-semeni-grau-si-porumb'],
  },
  {
    slug: 'rezervor', en: 'tank-volume', nume: 'Volumul unui rezervor', icon: 'rezervor', grup: 'Grădină și apă', scurt: 'Litri în butoi, cisternă sau bazin, și cât a mai rămas.',
    campuri: [
      { id: 'f', et: 'Formă', val: 1, opt: [[1, 'Cilindru în picioare'], [2, 'Cilindru culcat'], [3, 'Bazin dreptunghiular']] },
      { id: 'a', et: 'Diametru sau lățime', um: 'cm', val: 60, min: 1, max: 5000 }, { id: 'b', et: 'Înălțime sau adâncime', um: 'cm', val: 90, min: 1, max: 5000, cand: (v) => v.f !== 2 },
      { id: 'l', et: 'Lungime', um: 'cm', val: 120, min: 1, max: 10000, cand: (v) => v.f !== 1 }, { id: 'n', et: 'Nivelul apei acum', um: 'cm', val: 45, min: 0, max: 5000 },
    ],
    calc: (v) => {
      const H = v.f === 2 ? v.a : v.b, R = v.a / 2;
      if (v.n > H) return { eroare: 'Nivelul apei nu poate depăși înălțimea rezervorului.' };
      const vol = (n) => (v.f === 1 ? Math.PI * R * R * n : v.f === 3 ? v.a * v.l * n : v.l * (R * R * Math.acos(Math.min(1, Math.max(-1, (R - n) / R))) - (R - n) * Math.sqrt(Math.max(0, 2 * R * n - n * n)))) / 1000;
      return [{ et: 'Apă acum', val: vol(v.n), um: 'litri', zec: 0 }, { et: 'Rezervor plin', val: vol(H), um: 'litri', zec: 0 }, { et: 'Umplut', val: (vol(v.n) / vol(H)) * 100, um: '%', zec: 0 }, { et: 'Greutatea apei de acum', val: vol(v.n), um: 'kg', zec: 0 }];
    },
    cum: 'Măsoară pe interior. Un litru are 1.000 cm³, iar un litru de apă cântărește un kilogram.',
    nota: 'Înainte să pui un rezervor pe un balcon, pod sau acoperiș, verifică dacă locul ține greutatea cu el plin.',
    ghiduri: ['cum-uzi-in-solar-si-in-camp'],
  },
  {
    slug: 'distanta-gps', en: 'gps-distance', nume: 'Distanță între două puncte GPS', icon: 'busola', grup: 'Orientare', scurt: 'Linie dreaptă, direcție pe busolă și timp de mers.',
    campuri: [
      { id: 'a1', et: 'Plecare, latitudine', um: '°', val: 45.3553, min: -90, max: 90 }, { id: 'o1', et: 'Plecare, longitudine', um: '°', val: 25.5506, min: -180, max: 180 },
      { id: 'a2', et: 'Sosire, latitudine', um: '°', val: 45.4453, min: -90, max: 90 }, { id: 'o2', et: 'Sosire, longitudine', um: '°', val: 25.4567, min: -180, max: 180 },
      { id: 'k', et: 'Viteză de mers', um: 'km/h', val: 3, min: 0.5, max: 200 },
    ],
    calc: (v) => {
      const a = v.a1 * rad, b = v.a2 * rad, dl = (v.o2 - v.o1) * rad;
      const h = Math.sin((b - a) / 2) ** 2 + Math.cos(a) * Math.cos(b) * Math.sin(dl / 2) ** 2, km = 2 * 6371.0088 * Math.asin(Math.min(1, Math.sqrt(h)));
      if (km < 1e-6) return { eroare: 'Cele două puncte sunt în același loc.' };
      const z = (Math.atan2(Math.sin(dl) * Math.cos(b), Math.cos(a) * Math.sin(b) - Math.sin(a) * Math.cos(b) * Math.cos(dl)) / rad + 360) % 360, t = Math.round((km / v.k) * 60);
      return [{ et: 'Distanță în linie dreaptă', val: km, um: 'km', zec: 2 }, { et: 'Direcție', val: Math.round(z) % 360, um: '°', spre: PUNCTE[Math.round(z / 45) % 8], zec: 0 }, { et: 'Timp pe teren plat', text: (t >= 60 ? Math.floor(t / 60) + ' h ' : '') + (t % 60) + ' min' }];
    },
    cum: 'Formula haversine, cu raza medie a Pământului. Direcția e față de nordul adevărat, cel de pe hartă.',
    nota: 'La munte, poteca poate fi de câteva ori mai lungă decât linia dreaptă, iar urcușul cere timp în plus. Nu merge niciodată drept pe direcție, peste abrupturi.',
    ghiduri: ['cum-folosesti-o-busola', 'cum-citesti-o-harta-topografica', 'cum-folosesti-harti-offline-si-gps-pe-telefon'],
  },
];
export const CONVERTOR = { slug: 'convertor', en: 'unit-converter', nume: 'Convertor de unități', icon: 'schimb', grup: 'Unități', scurt: 'Lungime, suprafață, volum, greutate, temperatură, presiune, energie.' };

// fiecare unitate: [cheie, nume, cat valoreaza in unitatea de baza]
export const UNITATI = {
  Lungime: [['mm', 'milimetri', 0.001], ['cm', 'centimetri', 0.01], ['m', 'metri', 1], ['km', 'kilometri', 1000], ['in', 'inci (țoli)', 0.0254], ['ft', 'picioare', 0.3048], ['yd', 'iarzi', 0.9144], ['mi', 'mile', 1609.344], ['nmi', 'mile marine', 1852]],
  Suprafață: [['cm2', 'centimetri pătrați', 1e-4], ['m2', 'metri pătrați', 1], ['ar', 'ari', 100], ['ha', 'hectare', 1e4], ['km2', 'kilometri pătrați', 1e6], ['ft2', 'picioare pătrate', 0.09290304], ['ac', 'acri', 4046.8564224]],
  Volum: [['ml', 'mililitri', 0.001], ['l', 'litri', 1], ['m3', 'metri cubi', 1000], ['lg', 'lingurițe (5 ml)', 0.005], ['lin', 'linguri (15 ml)', 0.015], ['cup', 'căni americane', 0.2365882365], ['floz', 'uncii lichide SUA', 0.0295735295625], ['gal', 'galoane SUA', 3.785411784], ['galuk', 'galoane britanice', 4.54609]],
  Greutate: [['g', 'grame', 0.001], ['kg', 'kilograme', 1], ['t', 'tone', 1000], ['oz', 'uncii', 0.028349523125], ['lb', 'livre', 0.45359237]],
  Temperatură: [['C', 'grade Celsius', 0], ['F', 'grade Fahrenheit', 0], ['K', 'kelvini', 0]],
  Viteză: [['kmh', 'km/h', 1 / 3.6], ['ms', 'm/s', 1], ['mph', 'mile pe oră', 0.44704], ['kn', 'noduri', 1852 / 3600]],
  Presiune: [['bar', 'bari', 1e5], ['kPa', 'kilopascali', 1000], ['psi', 'PSI', 6894.757293168], ['atm', 'atmosfere', 101325], ['mmHg', 'mmHg', 133.322387415]],
  Energie: [['J', 'jouli', 1], ['kJ', 'kilojouli', 1000], ['Wh', 'wați-oră', 3600], ['kWh', 'kilowați-oră', 3.6e6], ['kcal', 'kilocalorii', 4184]],
  Putere: [['W', 'wați', 1], ['kW', 'kilowați', 1000], ['CP', 'cai putere', 735.49875], ['BTUh', 'BTU pe oră', 0.29307107]],
};
export function converteste(fel, din, x) {
  const u = UNITATI[fel];
  if (fel === 'Temperatură') {
    const c = din === 'C' ? x : din === 'F' ? ((x - 32) * 5) / 9 : x - 273.15;
    return c < -273.15 - 1e-9 ? null : { C: c, F: (c * 9) / 5 + 32, K: c + 273.15 };
  }
  const b = x * u.find((y) => y[0] === din)[2];
  return Object.fromEntries(u.map((y) => [y[0], b / y[2]]));
}
// Cum se cheama calculatorul in adresa, in fiecare limba
export const slugCalcul = (c, l) => (l === 'ro' ? c.slug : c[l]);
export const TOATE = [...CALCULE, CONVERTOR];
export const CHEI = { ro: ',', en: '.' };
// In romana „1.250,5” si „1250.5” inseamna acelasi lucru pentru cine scrie; in engleza virgula desparte miile, deci 1,250.5
export function numar(t, l = 'ro') {
  let s = String(t).replace(/[\s\u00a0]/g, '').replace('−', '-');
  if (l === 'en') s = /^-?\d{1,3}(,\d{3})+(\.\d*)?$/.test(s) ? s.replace(/,/g, '') : s.includes('.') ? s : s.replace(',', '.');
  else if (s.includes(',')) s = s.replace(/\./g, '').replace(',', '.');
  else if (/^-?[1-9]\d{0,2}(\.\d{3}){2,}$/.test(s)) s = s.replace(/\./g, '');
  return /^-?(\d+\.?\d*|\.\d+)$/.test(s) ? Number(s) : NaN;
}
export const scris = (x, l) => String(x).replace('.', CHEI[l]);
// intoarce textul greselii si valorile din el, ca sa poata fi tradus
export function verifica(camp, t, l = 'ro') {
  const x = camp.opt ? Number(t) : numar(t, l);
  if (Number.isNaN(x)) return ['Scrie un număr.'];
  if (camp.min !== undefined && x < camp.min) return ['Cel puțin {n}.', { n: scris(camp.min, l) }];
  if (camp.max !== undefined && x > camp.max) return ['Cel mult {n}.', { n: scris(camp.max, l) }];
  if (camp.intreg && !Number.isInteger(x)) return ['Scrie un număr întreg.'];
  return null;
}
