const R = Math.PI / 180;
export const rotund = (x, n) => Number(x).toFixed(n);
const parte = (x, p, m) => { const a = Math.abs(x); let g = Math.floor(a), mi = Math.floor((a - g) * 60), s = (a - g - mi / 60) * 3600; if (s >= 59.95) { s = 0; mi++; } if (mi >= 60) { mi = 0; g++; } return `${g}° ${String(mi).padStart(2, '0')}′ ${s.toFixed(1).padStart(4, '0')}″ ${x < 0 ? m : p}`; };
export const gms = (la, lo, vest = 'V') => parte(la, 'N', 'S') + ', ' + parte(lo, 'E', vest);
// UTM pe elipsoidul WGS84, formulele Karney/Krüger pana la n^3 (sub un centimetru in zona)
export function utm(la, lo) {
  if (la < -80 || la > 84) return null;
  const z = Math.min(60, Math.floor((lo + 180) / 6) + 1), a = 6378137, f = 1 / 298.257223563, n = f / (2 - f), A = (a / (1 + n)) * (1 + n * n / 4 + n ** 4 / 64), e = Math.sqrt(f * (2 - f));
  const al = [n / 2 - 2 * n * n / 3 + 5 * n ** 3 / 16, 13 * n * n / 48 - 3 * n ** 3 / 5, 61 * n ** 3 / 240], p = la * R, l = (lo - (z * 6 - 183)) * R, t = Math.sinh(Math.atanh(Math.sin(p)) - e * Math.atanh(e * Math.sin(p)));
  const xi = Math.atan2(t, Math.cos(l)), et = Math.atanh(Math.sin(l) / Math.sqrt(1 + t * t));
  let E = et, N = xi; al.forEach((k, i) => { const j = 2 * (i + 1); E += k * Math.cos(j * xi) * Math.sinh(j * et); N += k * Math.sin(j * xi) * Math.cosh(j * et); });
  return { zona: z + 'CDEFGHJKLMNPQRSTUVWXX'[Math.floor((la + 80) / 8)], est: 500000 + 0.9996 * A * E, nord: 0.9996 * A * N + (la < 0 ? 1e7 : 0) };
}
// „45.35, 25.55”, „45,35; 25,55” sau „45°21'19"N 25°33'2"E”
export function citeste(t) {
  const s = String(t).trim().toUpperCase().replace(/[′’`]/g, "'").replace(/[″”“]|''/g, '"').replace(/WEST/g, 'W').replace(/EAST/g, 'E').replace(/NORTH/g, 'N').replace(/SOUTH/g, 'S').replace(/VEST/g, 'V').replace(/EST/g, 'E').replace(/NORD/g, 'N').replace(/SUD/g, 'S');
  let la, lo;
  const g = [...s.matchAll(/(\d+(?:[.,]\d+)?)\s*°\s*(?:(\d+(?:[.,]\d+)?)\s*')?\s*(?:(\d+(?:[.,]\d+)?)\s*")?\s*([NSEWV])?/g)], nr = (x) => Number((x || '0').replace(',', '.'));
  if (g.length === 2) {
    const v = g.map((m) => ({ x: (nr(m[1]) + nr(m[2]) / 60 + nr(m[3]) / 3600) * (/[SWV]/.test(m[4] || '') ? -1 : 1), d: m[4] }));
    [la, lo] = /[EWV]/.test(v[0].d || '') ? [v[1].x, v[0].x] : [v[0].x, v[1].x];
  } else {
    const m = s.match(/^\(?(-?\d+(?:\.\d+)?)[\s,;]+(-?\d+(?:\.\d+)?)\)?$/) || s.match(/^(-?\d+,\d+)\s*[;\s]\s*(-?\d+,\d+)$/);
    if (!m) return null; la = Number(m[1].replace(',', '.')); lo = Number(m[2].replace(',', '.'));
  }
  return Math.abs(la) <= 90 && Math.abs(lo) <= 180 ? [la, lo] : null;
}
export function catre(a, b) {
  const p = a[0] * R, q = b[0] * R, d = (b[1] - a[1]) * R, h = Math.sin((q - p) / 2) ** 2 + Math.cos(p) * Math.cos(q) * Math.sin(d / 2) ** 2;
  return { m: 2 * 6371008.8 * Math.asin(Math.min(1, Math.sqrt(h))), az: (Math.atan2(Math.sin(d) * Math.cos(q), Math.cos(p) * Math.sin(q) - Math.sin(p) * Math.cos(q) * Math.cos(d)) / R + 360) % 360 };
}
// Soarele, dupa ecuatiile NOAA. Precizie de circa un minut la latitudinile noastre.
function pozitie(ms) {
  const T = (ms / 86400000 + 2440587.5 - 2451545) / 36525, L = (280.46646 + T * (36000.76983 + T * 0.0003032)) % 360, M = (357.52911 + T * (35999.05029 - 0.0001537 * T)) * R, e = 0.016708634 - T * 0.000042037;
  const C = Math.sin(M) * (1.914602 - T * 0.004817) + Math.sin(2 * M) * 0.019993 + Math.sin(3 * M) * 0.000289, om = (125.04 - 1934.136 * T) * R, l = (L + C - 0.00569 - 0.00478 * Math.sin(om)) * R, ep = (23.439291 - 0.0130042 * T + 0.00256 * Math.cos(om)) * R;
  const y = Math.tan(ep / 2) ** 2, L0 = L * R;
  return { dec: Math.asin(Math.sin(ep) * Math.sin(l)), eot: (4 / R) * (y * Math.sin(2 * L0) - 2 * e * Math.sin(M) + 4 * e * y * Math.sin(M) * Math.cos(2 * L0) - 0.5 * y * y * Math.sin(4 * L0) - 1.25 * e * e * Math.sin(2 * M)) };
}
export function soare(la, lo, data) {
  const zi = Date.UTC(data.getFullYear(), data.getMonth(), data.getDate());
  const ev = (h, semn) => { let t = zi + 43200000 - lo * 240000; for (let i = 0; i < 3; i++) { const p = pozitie(t), c = (Math.sin(h * R) - Math.sin(la * R) * Math.sin(p.dec)) / (Math.cos(la * R) * Math.cos(p.dec)); if (semn && Math.abs(c) > 1) return null; t = zi + (720 - 4 * lo - p.eot + semn * (semn ? 4 * Math.acos(c) / R : 0)) * 60000; } return new Date(t); };
  const p = pozitie(data.getTime()), ora = ((data.getTime() % 86400000) / 60000 + p.eot + 4 * lo) / 4 - 180, H = ora * R;
  const inalt = Math.asin(Math.sin(la * R) * Math.sin(p.dec) + Math.cos(la * R) * Math.cos(p.dec) * Math.cos(H));
  const az = (Math.atan2(-Math.sin(H), Math.tan(p.dec) * Math.cos(la * R) - Math.sin(la * R) * Math.cos(H)) / R + 360) % 360;
  return { rasare: ev(-0.833, -1), apune: ev(-0.833, 1), zori: ev(-6, -1), amurg: ev(-6, 1), amiaza: ev(0, 0), az, inaltime: inalt / R };
}
export const ROMANIA = (la, lo) => la > 43.5 && la < 48.4 && lo > 20.1 && lo < 29.8;
