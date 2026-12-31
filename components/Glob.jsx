'use client';
import { useEffect, useRef } from 'react';
import date from '@/lib/glob.json';

// Glob din puncte si contururi (Natural Earth, domeniu public), cu Romania marcata.
const G = Math.PI / 180;
const LEG = [[25, 45.8], [-74, 40.7], [139.7, 35.7], [2.3, 48.9], [36.8, -1.3], [-46.6, -23.5], [77.2, 28.6], [151, -33.9], [31.2, 30]];
const vec = (lo, la) => [Math.cos(la * G) * Math.sin(lo * G), Math.sin(la * G), Math.cos(la * G) * Math.cos(lo * G)];
const perechi = (a) => { const r = []; for (let i = 0; i < a.length; i += 2) r.push(vec(a[i], a[i + 1])); return r; };
function arc(a, b) {
  const w = Math.acos(Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2])), s = Math.sin(w), r = [];
  for (let i = 0; i <= 40; i++) { const t = i / 40, p = Math.sin((1 - t) * w) / s, q = Math.sin(t * w) / s, h = 1 + Math.sin(t * Math.PI) * 0.16 * Math.min(1, w); r.push([0, 1, 2].map((k) => (a[k] * p + b[k] * q) * h)); }
  return r;
}
export default function Glob() {
  const ref = useRef(null);
  useEffect(() => {
    const cv = ref.current, c = cv.getContext('2d');
    const pct = perechi(date.p), cont = date.c.map(perechi), noduri = LEG.map(([o, a]) => vec(o, a)), arce = noduri.slice(1).map((n) => arc(noduri[0], n));
    const linist = matchMedia('(prefers-reduced-motion: reduce)');
    let L = 0, id = 0, vazut = true, ultim = 0, rot = 25;
    const deseneaza = (t) => {
      const R = L * 0.43, m = L / 2, k = L / 720, a = rot * G, sa = Math.sin(a), ca = Math.cos(a), st = Math.sin(24 * G), ct = Math.cos(24 * G);
      const pr = (v) => { const x = v[0] * ca - v[2] * sa, z = v[0] * sa + v[2] * ca; return [m + x * R, m - (v[1] * ct - z * st) * R, v[1] * st + z * ct]; };
      c.clearRect(0, 0, L, L);
      let g = c.createRadialGradient(m, m, R * 0.9, m, m, R * 1.16);
      g.addColorStop(0, 'rgba(64,220,255,.6)'); g.addColorStop(0.35, 'rgba(40,130,255,.25)'); g.addColorStop(1, 'rgba(30,80,255,0)');
      c.fillStyle = g; c.fillRect(0, 0, L, L);
      g = c.createRadialGradient(m - R * 0.3, m - R * 0.4, R * 0.1, m, m, R);
      g.addColorStop(0, '#1a56c9'); g.addColorStop(0.55, '#0a2a86'); g.addColorStop(1, '#041145');
      c.beginPath(); c.arc(m, m, R, 0, 7); c.fillStyle = g; c.fill();
      c.lineWidth = 2.5 * k; c.strokeStyle = '#6ff0ff'; c.stroke();
      const linie = (f, n) => { let sus = false; for (let i = 0; i <= n; i++) { const p = pr(f(i / n)); if (p[2] > 0) { sus ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]); sus = true; } else sus = false; } };
      c.beginPath();
      for (let o = 0; o < 180; o += 20) linie((u) => vec(o, u * 360), 90);
      for (let l = -60; l <= 60; l += 20) linie((u) => vec(u * 360, l), 90);
      c.lineWidth = k; c.strokeStyle = 'rgba(110,180,255,.2)'; c.stroke();
      for (const v of pct) { const p = pr(v); if (p[2] < 0.02) continue; const s = (1.3 + p[2] * 2.1) * k; c.fillStyle = `rgba(${70 + p[2] * 90},232,255,${0.25 + p[2] * 0.7})`; c.fillRect(p[0] - s, p[1] - s, s * 2, s * 2); }
      c.beginPath();
      for (const l of cont) { let sus = false; for (const v of l) { const p = pr(v); if (p[2] > 0) { sus ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]); sus = true; } else sus = false; } }
      c.lineWidth = 5 * k; c.strokeStyle = 'rgba(50,190,255,.25)'; c.stroke(); c.lineWidth = 1.5 * k; c.strokeStyle = 'rgba(165,250,255,.95)'; c.stroke();
      arce.forEach((r, i) => {
        const p = r.map(pr); c.beginPath(); let sus = false;
        for (const q of p) { if (q[2] > 0) { sus ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]); sus = true; } else sus = false; }
        c.lineWidth = 2 * k; c.strokeStyle = 'rgba(170,140,255,.8)'; c.stroke();
        const q = p[Math.floor(((t / 2600 + i * 0.23) % 1) * 40)]; if (q[2] > 0) { c.beginPath(); c.arc(q[0], q[1], 4 * k, 0, 7); c.fillStyle = '#fff'; c.fill(); }
      });
      noduri.forEach((n, i) => { const p = pr(n); if (p[2] <= 0) return; const o = (t / 1800) % 1; c.beginPath(); c.arc(p[0], p[1], (i ? 4 : 7) * k, 0, 7); c.fillStyle = i ? '#c9b8ff' : '#ffb347'; c.fill(); if (!i) { c.beginPath(); c.arc(p[0], p[1], (8 + o * 22) * k, 0, 7); c.lineWidth = 2.5 * k; c.strokeStyle = `rgba(255,190,90,${1 - o})`; c.stroke(); } });
      g = c.createRadialGradient(m - R * 0.38, m - R * 0.52, 0, m - R * 0.38, m - R * 0.52, R * 0.75);
      g.addColorStop(0, 'rgba(255,255,255,.3)'); g.addColorStop(1, 'rgba(255,255,255,0)');
      c.beginPath(); c.arc(m, m, R, 0, 7); c.fillStyle = g; c.fill();
    };
    // leganare lenta in jurul Europei, ca Romania sa ramana mereu in fata; 30 de cadre pe secunda
    const cadru = (t) => {
      id = 0;
      if (t - ultim > 32) { ultim = t; rot = 25 + Math.sin(t / 9000) * 48; deseneaza(t); }
      porneste();
    };
    const porneste = () => { if (!id && vazut && !linist.matches) id = requestAnimationFrame(cadru); };
    const masoara = () => { L = Math.round(cv.clientWidth * Math.min(2, devicePixelRatio || 1)); if (!L) return; cv.width = cv.height = L; if (linist.matches) rot = 25; deseneaza(performance.now()); };
    const ro = new ResizeObserver(masoara); ro.observe(cv);
    const io = new IntersectionObserver(([e]) => { vazut = e.isIntersecting; if (vazut) porneste(); else { cancelAnimationFrame(id); id = 0; } }); io.observe(cv);
    const schimba = () => { cancelAnimationFrame(id); id = 0; masoara(); porneste(); };
    linist.addEventListener('change', schimba);
    return () => { cancelAnimationFrame(id); ro.disconnect(); io.disconnect(); linist.removeEventListener('change', schimba); };
  }, []);
  return <canvas ref={ref} className="glob" aria-hidden="true" />;
}
