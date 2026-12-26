/* Al-Mizan novo 5.1: conta das órbitas, sem tela. SGP4 (satellite.js 7.2.0) em TEME, passado para a Terra fixa por GMST. Ver MISSION.md. */
(function (G) {
    'use strict';
    const S = G.satellite, R = 6371, RD = Math.PI / 180, DIA = 864e5, GAZA = { lat: 31.45, lon: 34.4 };
    // órbitas guardadas no site: TLE API (tle.ivanstanojevic.me), lidas em 25/12/2026; soma de controle conferida nas 14 linhas
    const GUARDA = {
        27424: ['1 27424U 02022A   26359.18432160  .00000326  00000+0  74512-4 0  9998', '2 27424  98.4537 332.5640 0001433  92.1221 358.2428 14.62237672311184'],
        43013: ['1 43013U 17073A   26359.58087990  .00000021  00000+0  30920-4 0  9990', '2 43013  98.7403 297.2918 0001922  81.4941 278.6452 14.19556191471629'],
        54234: ['1 54234U 22150A   26359.61102359 -.00000011  00000+0  15633-4 0  9994', '2 54234  98.7265 295.3324 0002244  34.8120 325.3202 14.19564622213705'],
        39084: ['1 39084U 13008A   26359.27003384  .00000143  00000+0  41857-4 0  9994', '2 39084  98.2099  66.9101 0001186  95.5005 264.6328 14.57113625725725'],
        49260: ['1 49260U 21088A   26359.64774981  .00000145  00000+0  42335-4 0  9991', '2 49260  98.2079  67.2822 0001214 103.2699 256.8635 14.57115813278887'],
        42063: ['1 42063U 17013A   26359.74599475  .00000241  00000+0  10876-3 0  9993', '2 42063  98.5679  71.7883 0001162  88.9758 271.1558 14.30816991512032'],
        60989: ['1 60989U 24157A   26359.64109295  .00000050  00000+0  35869-4 0  9991', '2 60989  98.5686  71.6849 0001299 101.9866 258.1462 14.30816266120360']
    };
    const deTle = l => { const r = S.twoline2satrec(l[0], l[1]); return r && !r.error ? r : null; };
    const epoca = r => (r.jdsatepoch + (r.jdsatepochF || 0) - 2440587.5) * DIA;
    // CSV do CelesTrak: cada linha é um OMM. Só entra o que está inteiro.
    function deCsv(txt, ids) {
        const L = txt.trim().split(/\r?\n/), H = L[0].split(','), out = {}; if (!H.includes('NORAD_CAT_ID') || !H.includes('MEAN_MOTION')) return null;
        L.slice(1).forEach(l => {
            const c = l.split(','); if (c.length !== H.length) return; const o = {}; H.forEach((h, i) => { o[h] = /^(OBJECT_|EPOCH|CLASSIFICATION)/.test(h) ? c[i] : +c[i]; });
            if (!ids.includes(o.NORAD_CAT_ID) || !(o.MEAN_MOTION > 10 && o.MEAN_MOTION < 17) || !(o.ECCENTRICITY < .1) || !/^\d{4}-\d\d-\d\dT/.test(o.EPOCH)) return;
            out[o.NORAD_CAT_ID] = o;
        });
        return out;
    }
    const deOmm = o => { try { const r = S.json2satrec(o); return r && !r.error ? r : null; } catch (e) { return null; } };
    function ponto(r, t) {
        const d = new Date(t), p = S.propagate(r, d); if (!p || !p.position || !isFinite(p.position.x)) return null;
        const g = S.gstime(d), k = S.eciToGeodetic(p.position, g), v = p.velocity; let lon = k.longitude / RD; lon = ((lon + 540) % 360) - 180;
        return { t, lat: k.latitude / RD, lon, alt: k.height, vel: Math.hypot(v.x, v.y, v.z), eci: p.position };
    }
    const dist = (a, b) => { const x = Math.sin(a.lat * RD) * Math.sin(b.lat * RD) + Math.cos(a.lat * RD) * Math.cos(b.lat * RD) * Math.cos((a.lon - b.lon) * RD); return R * Math.acos(Math.max(-1, Math.min(1, x))); };
    // onde o sol está a pino, e a altura dele num lugar
    function sol(t) { const d = new Date(t), j = S.jday(d.getUTCFullYear(), d.getUTCMonth() + 1, d.getUTCDate(), d.getUTCHours(), d.getUTCMinutes(), d.getUTCSeconds()), s = S.sunPos(j), q = s.rsun, lat = Math.asin(q.z / Math.hypot(q.x, q.y, q.z)) / RD; let lon = (Math.atan2(q.y, q.x) - S.gstime(d)) / RD; lon = ((lon % 360) + 540) % 360 - 180; return { lat, lon, eci: q }; }
    const alturaSol = (l, t) => 90 - dist(l, sol(t)) / R / RD;
    const noSol = p => S.shadowFraction(sol(p.t).eci, p.eci) < .5;
    // passagens em que a faixa da câmera cobre o lugar
    async function passagens(r, faixa, t0, dias, noite, lugar = GAZA, respira) {
        const out = [], passo = 60e3, D = t => { const p = ponto(r, t); return p ? dist(p, lugar) : 1e9; }; let a = D(t0 - passo), b = D(t0), n = 0;
        for (let t = t0 + passo; t < t0 + dias * DIA; t += passo) {
            const c = D(t); if (b <= a && b < c && b < faixa / 2 + 400) { let lo = t - 2 * passo, hi = t; while (hi - lo > 500) { const m = (hi - lo) / 3; D(lo + m) < D(hi - m) ? hi -= m : lo += m; } const x = (lo + hi) / 2, d = D(x), h = alturaSol(lugar, x); if (x >= t0 && d <= faixa / 2 && (h > 0 || noite)) out.push({ t: x, d, sol: h }); }
            a = b; b = c; if (respira && ++n % 2500 === 0) await respira();
        }
        return out;
    }
    G.ORBITA_CONTA = { GUARDA, GAZA, deTle, deCsv, deOmm, epoca, ponto, dist, sol, alturaSol, noSol, passagens, R, RD, DIA };
})(typeof window !== 'undefined' ? window : globalThis);
