// Al-Mizan: ateliê, abertura animada e rede.
// Parte 11 de 18. As partes carregam em ordem pelo index.html e dividem as mesmas variáveis globais.
        // ================= Ateliê: tatreez e geometria (3.0.0) =================
        const ATEL = { inited: false, N: 45, grid: null, color: 0, tool: 'pen', mirror: 'quad', motif: null, undo: [], drawing: false, auto: null,
            geo: { tiling: 'quadrado', ang: 67, delta: 0, scale: 120, grid: false, pal: 0 } };
        const TATREEZ_THREADS = [
            ['#9e1b32', 'vermelho-granada'], ['#5c0f1f', 'vinho'], ['#1d1a1a', 'preto'], ['#22306b', 'anil'],
            ['#1f6b4a', 'verde-oliva'], ['#d9772b', 'laranja'], ['#c9a227', 'ouro'], ['#b83b7a', 'magenta']
        ];
        // padrões "inspirados em" motivos do tatreez; # = linha principal, + = segunda cor
        const TATREEZ_MOTIFS = {
            najma: { n: 'Estrela de oito pontas (najma)', d: 'A estrela, quase sempre em oito pontas, aparece em todas as regiões: no peito, nas mangas e nas barras.', p: [
                '........#........', '.......###.......', '......#####......', '...++.#####.++...', '...+++.###.+++...', '....+++.#.+++....', '..##.++.#.++.##..', '.####..+#+..####.', '#################', '.####..+#+..####.', '..##.++.#.++.##..', '....+++.#.+++....', '...+++.###.+++...', '...++.#####.++...', '......#####......', '.......###.......', '........#........'] },
            saru: { n: 'Cipreste (sarū)', d: 'Um dos motivos mais comuns do tatreez. Aparece em toda a Palestina, e cada aldeia tem sua versão. Desenho nosso, inspirado no motivo.', p: [
                '.....#.....', '....###....', '....#+#....', '...##+##...', '...#.+.#...', '..##.+.##..', '....#+#....', '...##+##...', '..##.+.##..',
                '.##..+..##.', '#....+....#', '...##+##...', '..##.+.##..', '.##..+..##.', '##...+...##', '.....+.....', '....+++....', '...+++++...'] },
            losango: { n: 'Losango', d: 'Losangos encadeados enchem barras e painéis; mudam de nome e de leitura de aldeia para aldeia.', p: [
                '....#....', '...#+#...', '..#+.+#..', '.#+.#.+#.', '#+.###.+#', '.#+.#.+#.', '..#+.+#..', '...#+#...', '....#....'] },
            barra: { n: 'Barra de dentes', d: 'Faixas de triângulos e dentes fecham as bordas da barra do vestido e das mangas.', p: [
                '..#.....#.....#.....#.....#.....#...', '.###...###...###...###...###...###..', '#####.#####.#####.#####.#####.#####.', '++++++++++++++++++++++++++++++++++++', '..+.....+.....+.....+.....+.....+...'] }
        };
        const ATEL_KEY = 'almizan_tatreez_v1';

        function atelInit() {
            if (ATEL.inited) { tatDraw(); geoDraw(false); return; }
            ATEL.inited = true;
            const N = ATEL.N;
            let saved = null; try { saved = JSON.parse(SafeStorage.get(ATEL_KEY) || 'null'); } catch (e) {}
            ATEL.grid = saved && saved.length === N * N ? Int8Array.from(saved) : new Int8Array(N * N).fill(-1);
            const pal = document.getElementById('tat-pal');
            if (pal) pal.innerHTML = TATREEZ_THREADS.map(([c, n], i) => `<button class="tat-thread${i === 0 ? ' is-on' : ''}" style="--c:${c}" onclick="tatColor(${i})" title="${n}" aria-label="Linha ${n}"></button>`).join('');
            const mo = document.getElementById('tat-motifs');
            if (mo) mo.innerHTML = Object.entries(TATREEZ_MOTIFS).map(([k, m]) => `<button class="tat-motif" data-m="${k}" onclick="tatMotif('${k}')"><canvas width="64" height="64" data-prev="${k}"></canvas><span>${esc(m.n)}</span></button>`).join('');
            document.querySelectorAll('[data-prev]').forEach(c => tatPreview(c, TATREEZ_MOTIFS[c.dataset.prev].p));
            const cv = document.getElementById('tat-cv');
            if (cv) {
                const cell = e => { const b = cv.getBoundingClientRect(); return [Math.floor((e.clientX - b.left) / b.width * N), Math.floor((e.clientY - b.top) / b.height * N)]; };
                cv.addEventListener('pointerdown', e => {
                    if (ATEL.auto) return;
                    cv.setPointerCapture(e.pointerId);
                    tatPushUndo();
                    const [x, y] = cell(e);
                    if (ATEL.motif) { tatStamp(ATEL.motif, x, y); tatMotif(null); return; }
                    ATEL.drawing = true; tatPaint(x, y);
                });
                cv.addEventListener('pointermove', e => { if (!ATEL.drawing) { tatHover(cell(e)); return; } const [x, y] = cell(e); tatPaint(x, y); });
                const up = () => { if (ATEL.drawing) { ATEL.drawing = false; tatSave(); } };
                cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
                cv.addEventListener('pointerleave', () => { if (!ATEL.drawing) { ATEL.hover = null; tatDraw(); } });
            }
            tatSetMirror(ATEL.mirror);
            if (!saved) tatAuto(true);
            tatDraw();
            geoInitUI();
            geoDraw(true);
        }

        // ---------- tatreez ----------
        function tatColor(i) { ATEL.color = i; ATEL.tool = 'pen'; document.querySelectorAll('.tat-thread').forEach((b, k) => b.classList.toggle('is-on', k === i)); document.querySelectorAll('[data-tool]').forEach(b => b.classList.toggle('is-on', b.dataset.tool === 'pen')); }
        function tatTool(t) { ATEL.tool = t; document.querySelectorAll('[data-tool]').forEach(b => b.classList.toggle('is-on', b.dataset.tool === t)); }
        function tatSetMirror(m) { ATEL.mirror = m; document.querySelectorAll('[data-mirror]').forEach(b => b.classList.toggle('is-on', b.dataset.mirror === m)); tatDraw(); }
        function tatMotif(k) {
            ATEL.motif = k;
            document.querySelectorAll('.tat-motif').forEach(b => b.classList.toggle('is-on', b.dataset.m === k));
            const info = document.getElementById('tat-motif-info');
            if (info) info.innerHTML = k ? `<b>${esc(TATREEZ_MOTIFS[k].n)}</b> ${esc(TATREEZ_MOTIFS[k].d)} <em>Clique no tecido para bordar.</em>` : 'Escolha um motivo e clique no tecido, ou borde ponto a ponto. O espelho repete cada ponto em simetria, como nos painéis de peito.';
        }
        function tatSyms(x, y) {
            const N = ATEL.N, X = N - 1 - x, Y = N - 1 - y, p = [[x, y]];
            if (ATEL.mirror === 'v') p.push([X, y]);
            if (ATEL.mirror === 'quad' || ATEL.mirror === 'oito') p.push([X, y], [x, Y], [X, Y]);
            if (ATEL.mirror === 'oito') p.push([y, x], [Y, x], [y, X], [Y, X]);
            return p;
        }
        function tatSet(x, y, v) { const N = ATEL.N; tatSyms(x, y).forEach(([a, b]) => { if (a >= 0 && b >= 0 && a < N && b < N) ATEL.grid[b * N + a] = v; }); }
        function tatPaint(x, y) { tatSet(x, y, ATEL.tool === 'erase' ? -1 : ATEL.color); tatDraw(); }
        function tatStamp(k, cx, cy, c1, c2, flip) {
            const P = flip ? TATREEZ_MOTIFS[k].p.slice().reverse() : TATREEZ_MOTIFS[k].p, h = P.length, w = P[0].length;
            const a = c1 === undefined ? ATEL.color : c1, b = c2 === undefined ? (ATEL.color === 2 ? 0 : 2) : c2;
            for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
                const ch = P[y][x]; if (ch === '.') continue;
                tatSet(cx - (w >> 1) + x, cy - (h >> 1) + y, ch === '#' ? a : b);
            }
            tatDraw(); tatSave();
        }
        function tatPushUndo() { ATEL.undo.push(ATEL.grid.slice()); if (ATEL.undo.length > 40) ATEL.undo.shift(); }
        function tatUndo() { const g = ATEL.undo.pop(); if (g) { ATEL.grid = g; tatDraw(); tatSave(); } }
        function tatClear() { tatStopAuto(); tatPushUndo(); ATEL.grid.fill(-1); tatDraw(); tatSave(); }
        function tatSave() { try { SafeStorage.set(ATEL_KEY, JSON.stringify(Array.from(ATEL.grid))); } catch (e) {} }
        function tatHover(c) { ATEL.hover = c; tatDraw(); }
        function tatStitch(x, ctx, px, py, s, color) {
            const m = s * .16;
            ctx.strokeStyle = 'rgba(0,0,0,.25)'; ctx.lineWidth = s * .3;
            ctx.beginPath(); ctx.moveTo(px + m, py + m + 1); ctx.lineTo(px + s - m, py + s - m + 1); ctx.moveTo(px + s - m, py + m + 1); ctx.lineTo(px + m, py + s - m + 1); ctx.stroke();
            ctx.strokeStyle = color; ctx.lineWidth = s * .26; ctx.lineCap = 'round';
            ctx.beginPath(); ctx.moveTo(px + m, py + m); ctx.lineTo(px + s - m, py + s - m); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(px + s - m, py + m); ctx.lineTo(px + m, py + s - m); ctx.stroke();
            ctx.strokeStyle = 'rgba(255,255,255,.18)'; ctx.lineWidth = s * .07;
            ctx.beginPath(); ctx.moveTo(px + s - m, py + m); ctx.lineTo(px + m, py + s - m); ctx.stroke();
        }
        function tatDraw(target) {
            const cv = target || document.getElementById('tat-cv'); if (!cv || !ATEL.grid) return;
            const N = ATEL.N, dpr = Math.min(2, window.devicePixelRatio || 1);
            const css = target ? 900 : (cv.clientWidth || 540);
            if (!target && cv.width !== Math.round(css * dpr)) { cv.width = cv.height = Math.round(css * dpr); }
            const ctx = cv.getContext('2d'); ctx.setTransform(cv.width / css, 0, 0, cv.width / css, 0, 0);
            const s = css / N;
            ctx.fillStyle = '#ece2cc'; ctx.fillRect(0, 0, css, css);
            ctx.fillStyle = 'rgba(120,96,60,.22)';
            for (let y = 0; y <= N; y++) for (let x = 0; x <= N; x++) ctx.fillRect(x * s - .7, y * s - .7, 1.4, 1.4);
            if (!target && ATEL.mirror !== 'none') {
                ctx.strokeStyle = 'rgba(158,27,50,.18)'; ctx.setLineDash([3, 5]); ctx.lineWidth = 1; ctx.beginPath();
                ctx.moveTo(css / 2, 0); ctx.lineTo(css / 2, css);
                if (ATEL.mirror !== 'v') { ctx.moveTo(0, css / 2); ctx.lineTo(css, css / 2); }
                if (ATEL.mirror === 'oito') { ctx.moveTo(0, 0); ctx.lineTo(css, css); ctx.moveTo(css, 0); ctx.lineTo(0, css); }
                ctx.stroke(); ctx.setLineDash([]);
            }
            for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const v = ATEL.grid[y * N + x]; if (v >= 0) tatStitch(x, ctx, x * s, y * s, s, TATREEZ_THREADS[v][0]); }
            if (!target && ATEL.hover && !ATEL.drawing) {
                ctx.fillStyle = 'rgba(158,27,50,.16)';
                if (ATEL.motif) { const P = TATREEZ_MOTIFS[ATEL.motif].p, h = P.length, w = P[0].length; tatSyms(ATEL.hover[0], ATEL.hover[1]).forEach(([a, b]) => ctx.fillRect((a - (w >> 1)) * s, (b - (h >> 1)) * s, w * s, h * s)); }
                else tatSyms(ATEL.hover[0], ATEL.hover[1]).forEach(([a, b]) => ctx.fillRect(a * s, b * s, s, s));
            }
        }
        function tatPreview(c, P) {
            const x = c.getContext('2d'), h = P.length, w = P[0].length, s = Math.min(64 / w, 64 / h);
            x.fillStyle = '#ece2cc'; x.fillRect(0, 0, 64, 64);
            const ox = (64 - w * s) / 2, oy = (64 - h * s) / 2;
            P.forEach((row, y) => [...row].forEach((ch, k) => { if (ch !== '.') { x.fillStyle = ch === '#' ? '#9e1b32' : '#1d1a1a'; x.fillRect(ox + k * s + .3, oy + y * s + .3, s - .6, s - .6); } }));
        }
        // compõe um painel simétrico e borda ponto a ponto
        function tatAuto(instant) {
            tatStopAuto();
            const N = ATEL.N, c = N >> 1, old = ATEL.grid.slice(), keepM = ATEL.mirror;
            ATEL.grid.fill(-1); ATEL.mirror = 'none';
            const cols = [[0, 2], [3, 6], [1, 6], [4, 0], [2, 5]][Math.floor(Math.random() * 5)];
            for (let x = 0; x < N; x += 36) tatStamp('barra', 18 + x, 3, cols[0], cols[1], true);
            for (let x = 0; x < N; x += 36) tatStamp('barra', 18 + x, N - 4, cols[0], cols[1]);
            tatStamp('najma', c, c, cols[0], cols[1]);
            [[c - 14, c + 1], [c + 14, c + 1]].forEach(([x, y]) => tatStamp('saru', x, y, cols[1] === 6 ? 4 : cols[1], cols[0]));
            [[c, c - 12], [c, c + 12]].forEach(([x, y]) => tatStamp('losango', x, y, cols[0], cols[1]));
            ATEL.mirror = keepM;
            const target = ATEL.grid.slice();
            if (instant || motionOff()) { tatDraw(); tatSave(); return; }
            ATEL.undo.push(old);
            const order = []; for (let i = 0; i < N * N; i++) if (target[i] >= 0) order.push(i);
            order.sort((a, b) => Math.hypot((a % N) - c, ((a / N) | 0) - c) - Math.hypot((b % N) - c, ((b / N) | 0) - c));
            ATEL.grid.fill(-1);
            let k = 0; const per = Math.max(6, Math.ceil(order.length / 90));
            ATEL.auto = setInterval(() => {
                for (let j = 0; j < per && k < order.length; j++, k++) ATEL.grid[order[k]] = target[order[k]];
                tatDraw();
                if (k >= order.length) { tatStopAuto(); tatSave(); }
            }, 28);
        }
        function tatStopAuto() { if (ATEL.auto) { clearInterval(ATEL.auto); ATEL.auto = null; } }
        function tatPng() {
            const c = document.createElement('canvas'); c.width = c.height = 1800;
            tatDraw(c);
            const a = document.createElement('a'); a.download = 'meu-tatreez.png'; a.href = c.toDataURL('image/png'); a.click();
        }

        // ---------- geometria: método de Hankin (polígonos em contato) ----------
        function geoTiling(kind, S, W, H) {
            const P = [];
            const reg = (cx, cy, n, r, rot) => Array.from({ length: n }, (_, k) => [cx + r * Math.cos(rot + k * 2 * Math.PI / n), cy + r * Math.sin(rot + k * 2 * Math.PI / n)]);
            if (kind === 'quadrado') {
                for (let y = -S; y < H + S; y += S) for (let x = -S; x < W + S; x += S) P.push([[x, y], [x + S, y], [x + S, y + S], [x, y + S]]);
            } else if (kind === 'hexagono') {
                const r = S / Math.sqrt(3), dx = S, dy = 1.5 * r;
                for (let j = -1; j * dy < H + 2 * r; j++) for (let i = -1; i * dx < W + S; i++) P.push(reg(i * dx + (j % 2 ? dx / 2 : 0), j * dy, 6, r, Math.PI / 6));
            } else if (kind === 'triangulo') {
                const h = S * Math.sqrt(3) / 2;
                for (let j = -1; j * h < H + h; j++) for (let i = -2; i * S / 2 < W + S; i++) {
                    const x = i * S / 2, y = j * h, up = (i + j) % 2 === 0;
                    P.push(up ? [[x, y + h], [x + S / 2, y], [x + S, y + h]] : [[x, y], [x + S, y], [x + S / 2, y + h]]);
                }
            } else if (kind === 'octogono') {
                const a = S / (1 + Math.SQRT2), r = a / (2 * Math.sin(Math.PI / 8));
                for (let y = -S; y < H + S; y += S) for (let x = -S; x < W + S; x += S) {
                    P.push(reg(x, y, 8, r, Math.PI / 8));
                    P.push(reg(x + S / 2, y + S / 2, 4, a / Math.SQRT2, 0));
                }
            }
            return P;
        }
        function geoRayHit(p, d, q, e) {
            const den = d[0] * e[1] - d[1] * e[0]; if (Math.abs(den) < 1e-9) return null;
            const wx = q[0] - p[0], wy = q[1] - p[1];
            const t = (wx * e[1] - wy * e[0]) / den, u = (wx * d[1] - wy * d[0]) / den;
            return t > 1e-6 && u > 1e-6 ? [p[0] + d[0] * t, p[1] + d[1] * t] : null;
        }
        function geoSegments(poly, ang, delta) {
            const n = poly.length, cx = poly.reduce((s, v) => s + v[0], 0) / n, cy = poly.reduce((s, v) => s + v[1], 0) / n;
            const th = ang * Math.PI / 180, rays = [];
            for (let i = 0; i < n; i++) {
                const a = poly[i], b = poly[(i + 1) % n], L = Math.hypot(b[0] - a[0], b[1] - a[1]);
                const d = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
                let nrm = [-d[1], d[0]]; if ((cx - m[0]) * nrm[0] + (cy - m[1]) * nrm[1] < 0) nrm = [d[1], -d[0]];
                const rot = (v) => [v[0] * Math.cos(th) + nrm[0] * Math.sin(th), v[1] * Math.cos(th) + nrm[1] * Math.sin(th)];
                const fwd = rot(d), back = rot([-d[0], -d[1]]);
                rays.push({ A: { p: [m[0] - d[0] * delta * L, m[1] - d[1] * delta * L], d: fwd }, B: { p: [m[0] + d[0] * delta * L, m[1] + d[1] * delta * L], d: back } });
            }
            const segs = [];
            for (let i = 0; i < n; i++) {
                const A = rays[i].A, B = rays[(i + 1) % n].B, hit = geoRayHit(A.p, A.d, B.p, B.d);
                if (hit) segs.push([A.p, hit, B.p]);
            }
            return segs;
        }
        const GEO_PALS = [
            { n: 'Ouro e anil', bg: '#101a3f', under: '#0a1130', line: '#e0a526', tile: 'rgba(224,165,38,.07)' },
            { n: 'Azulejo', bg: '#f1ead8', under: '#1d3b8a', line: '#f1ead8', tile: 'rgba(29,59,138,.08)' },
            { n: 'Granada', bg: '#2a0d14', under: '#12050a', line: '#e3707f', tile: 'rgba(227,112,127,.07)' }
        ];
        function geoInitUI() {
            const g = ATEL.geo;
            document.querySelectorAll('[data-geo-t]').forEach(b => b.classList.toggle('is-on', b.dataset.geoT === g.tiling));
            document.querySelectorAll('[data-geo-p]').forEach(b => b.classList.toggle('is-on', +b.dataset.geoP === g.pal));
        }
        function geoSet(k, v) {
            const g = ATEL.geo;
            if (k === 'tiling') g.tiling = v; else if (k === 'pal') g.pal = +v; else if (k === 'grid') g.grid = !g.grid; else g[k] = +v;
            const lab = document.getElementById('geo-ang-l'); if (lab) lab.textContent = g.ang + '°';
            const ld = document.getElementById('geo-del-l'); if (ld) ld.textContent = Math.round(g.delta * 100) + '%';
            geoInitUI();
            geoDraw(k === 'tiling' || k === 'pal');
        }
        function geoDraw(animate) {
            const svg = document.getElementById('geo-svg'); if (!svg) return;
            const g = ATEL.geo, W = 600, H = 600, pal = GEO_PALS[g.pal];
            const polys = geoTiling(g.tiling, g.scale, W, H);
            const f = v => v.toFixed(1);
            let paths = '', grid = '';
            polys.forEach(poly => {
                if (g.grid) grid += `<polygon points="${poly.map(v => f(v[0]) + ',' + f(v[1])).join(' ')}"/>`;
                geoSegments(poly, g.ang, g.delta).forEach(([a, h, b]) => { paths += `M${f(a[0])} ${f(a[1])}L${f(h[0])} ${f(h[1])}L${f(b[0])} ${f(b[1])}`; });
            });
            const anim = animate && !motionOff();
            svg.style.background = pal.bg;
            svg.innerHTML = `<g class="geo-grid" style="stroke:${pal.line}">${grid}</g>
                <path d="${paths}" class="geo-under${anim ? ' is-draw' : ''}" pathLength="1" style="stroke:${pal.under}"/>
                <path d="${paths}" class="geo-line${anim ? ' is-draw' : ''}" pathLength="1" style="stroke:${pal.line}"/>`;
            const cap = document.getElementById('geo-cap');
            const name = { quadrado: 'grade de quadrados', hexagono: 'grade de hexágonos', triangulo: 'grade de triângulos', octogono: 'octógonos e quadrados' }[g.tiling];
            if (cap) cap.textContent = `${name} · ângulo de contato ${g.ang}° · abertura ${Math.round(g.delta * 100)}%`;
        }
        function geoRandom() {
            const ts = ['quadrado', 'hexagono', 'triangulo', 'octogono'];
            ATEL.geo.tiling = ts[Math.floor(Math.random() * 4)];
            ATEL.geo.ang = 35 + Math.floor(Math.random() * 45);
            ATEL.geo.delta = Math.random() < .4 ? 0 : +(Math.random() * .3).toFixed(2);
            ATEL.geo.scale = 70 + Math.floor(Math.random() * 60);
            ['ang', 'delta', 'scale'].forEach(k => { const i = document.getElementById('geo-' + k); if (i) i.value = ATEL.geo[k]; });
            geoSet('tiling', ATEL.geo.tiling);
        }
        function geoSvgDownload() {
            const svg = document.getElementById('geo-svg'); if (!svg) return;
            const clone = svg.cloneNode(true);
            clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
            clone.querySelectorAll('path').forEach(p => { p.removeAttribute('class'); p.setAttribute('fill', 'none'); p.setAttribute('stroke-linejoin', 'round'); p.setAttribute('stroke-linecap', 'round'); p.setAttribute('stroke-width', p.style.stroke === GEO_PALS[ATEL.geo.pal].under ? 9 : 3.4); });
            clone.querySelectorAll('.geo-grid').forEach(gr => { gr.setAttribute('fill', 'none'); gr.setAttribute('stroke-opacity', '.25'); });
            clone.insertAdjacentHTML('afterbegin', `<rect width="600" height="600" fill="${GEO_PALS[ATEL.geo.pal].bg}"/>`);
            const blob = new Blob([clone.outerHTML], { type: 'image/svg+xml' });
            const a = document.createElement('a'); a.download = 'padrao-geometrico.svg'; a.href = URL.createObjectURL(blob); a.click();
            setTimeout(() => URL.revokeObjectURL(a.href), 4000);
        }

        // ================= abertura animada (3.0.0) =================
        function introRun() {
            try { if (sessionStorage.getItem('almizan_intro')) return; sessionStorage.setItem('almizan_intro', '1'); } catch (e) {}
            if (motionOff() || appSettings.intro === false || /noIntro/.test(location.hash) || navigator.webdriver) return;
            const d = document.createElement('div');
            d.id = 'intro'; d.setAttribute('aria-hidden', 'true');
            const sq = 'M-60,-60 L60,-60 L60,60 L-60,60 Z';
            d.innerHTML = `<svg viewBox="-160 -160 320 320" class="intro-star">
                    <path d="${sq}" pathLength="1"/><path d="${sq}" pathLength="1" transform="rotate(45)"/>
                    <circle r="34" pathLength="1"/><circle r="118" pathLength="1" class="intro-ring"/>
                </svg>
                <div class="intro-word" lang="ar">الميزان</div>
                <div class="intro-sub">Al-Mizan</div>`;
            document.body.appendChild(d);
            const end = () => { if (!d.isConnected || d.classList.contains('is-out')) return; d.classList.add('is-out'); setTimeout(() => d.remove(), 700); };
            setTimeout(end, 2300);
            document.addEventListener('pointerdown', end, { once: true });
            document.addEventListener('keydown', end, { once: true });
        }
        document.addEventListener('DOMContentLoaded', () => setTimeout(introRun, 40));

        // ================= rede robusta (3.1.0) =================
        // Alguns visualizadores de arquivo do Android (WhatsApp, Arquivos, e-mail) abrem o HTML numa
        // WebView que BLOQUEIA imagens da internet, mas deixa o fetch passar. Os mapas ficam pretos e as
        // fotos somem. Aqui o site detecta isso e passa a buscar blocos de mapa e fotos via fetch.
        const NET = { imgBlocked: null, maps: [], gdeltLast: 0, gdeltChain: Promise.resolve() };
        const NET_PROBE = 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/3/3/4';

        function netProbeImages() {
            let done = false;
            const finish = ok => {
                if (done) return; done = true; clearTimeout(t);
                if (ok) { NET.imgBlocked = false; return; }
                fetch(NET_PROBE, { cache: 'no-store' }).then(r => r.ok ? r.blob() : null).then(b => {
                    NET.imgBlocked = !!(b && b.size > 0);
                    if (NET.imgBlocked) netRepairAll();
                }).catch(() => { NET.imgBlocked = false; });
            };
            const img = new Image();
            img.onload = () => finish(true);
            img.onerror = () => finish(false);
            const t = setTimeout(() => finish(false), 7000);
            img.src = NET_PROBE + '?p=' + Date.now();
        }

        function netBlobInto(el, url) {
            return fetch(url).then(r => { if (!r.ok) throw new Error(r.status); return r.blob(); }).then(b => {
                const u = URL.createObjectURL(b);
                el.dataset.netFixed = '1';
                el.src = u;
                setTimeout(() => URL.revokeObjectURL(u), 60000);
            });
        }

        // imagens comuns (fotos de notícias, cartazes): conserta quando a WebView bloqueia
        document.addEventListener('error', ev => {
            const el = ev.target;
            if (!NET.imgBlocked || !el || el.tagName !== 'IMG' || el.dataset.netFixed || !/^https?:/.test(el.src) || el.classList.contains('leaflet-tile')) return;
            ev.stopImmediatePropagation();
            const src = el.src;
            el.dataset.netFixed = '1';
            netBlobInto(el, src).catch(() => { if (typeof el.onerror === 'function') el.onerror.call(el, ev); });
        }, true);

        function netRepairAll() {
            NET.maps.forEach(m => { try { m.eachLayer(l => { if (l instanceof L.TileLayer) l.redraw(); }); } catch (e) {} });
            document.querySelectorAll('img').forEach(el => {
                if (el.complete && !el.naturalWidth && /^https?:/.test(el.src) && !el.dataset.netFixed && !el.classList.contains('leaflet-tile')) {
                    const src = el.src; el.dataset.netFixed = '1';
                    netBlobInto(el, src).catch(() => {});
                }
            });
            const b = document.getElementById('net-banner');
            if (b) b.dataset.mode = 'img';
        }

        // 3.7.0: o Leaflet chega depois, então o ajuste dos azulejos do mapa roda quando ele carrega (libLoad chama isto)
        function netHookLeaflet() {
            if (typeof L === 'undefined' || L.__netHooked) return;
            L.__netHooked = true;
            L.Map.addInitHook(function () { NET.maps.push(this); });
            const origCreate = L.TileLayer.prototype.createTile;
            L.TileLayer.prototype.createTile = function (coords, done) {
                if (!NET.imgBlocked) return origCreate.call(this, coords, done);
                const tile = document.createElement('img');
                tile.alt = ''; tile.setAttribute('role', 'presentation');
                fetch(this.getTileUrl(coords)).then(r => { if (!r.ok) throw new Error(r.status); return r.blob(); }).then(b => {
                    const u = URL.createObjectURL(b);
                    tile.onload = () => { URL.revokeObjectURL(u); done(null, tile); };
                    tile.onerror = () => done(new Error('tile'), tile);
                    tile.src = u;
                }).catch(e => done(e || new Error('tile'), tile));
                return tile;
            };
        }
        netHookLeaflet();
        netProbeImages();

        // GDELT aceita no máximo um pedido a cada 5 segundos: fila + cache de 10 minutos
        function gdeltFetch(url) {
            const key = 'gd:' + url;
            try {
                const c = JSON.parse(sessionStorage.getItem(key) || 'null');
                if (c && Date.now() - c.t < 600000) return Promise.resolve(new Response(c.b, { status: 200, headers: { 'Content-Type': 'application/json' } }));
            } catch (e) {}
            const run = () => new Promise(res => setTimeout(res, Math.max(0, NET.gdeltLast + 5300 - Date.now()))).then(() => {
                NET.gdeltLast = Date.now();
                const ctl = new AbortController(); const to = setTimeout(() => ctl.abort(), 14000);
                return fetch(url, { signal: ctl.signal }).then(r => r.text().then(b => {
                    clearTimeout(to);
                    if (r.ok && b.trim().startsWith('{')) { try { sessionStorage.setItem(key, JSON.stringify({ t: Date.now(), b })); } catch (e) {} }
                    return new Response(b, { status: r.status, headers: { 'Content-Type': 'application/json' } });
                }));
            });
            const p = NET.gdeltChain.then(run, run);
            NET.gdeltChain = p.catch(() => {});
            return p;
        }

        // aviso quando o site é aberto como arquivo (e não pelo link)
        function netFileBanner() {
            if (!/^(file|content):/.test(location.protocol)) return;
            try { if (sessionStorage.getItem('almizan_netbanner')) return; } catch (e) {}
            const b = document.createElement('div');
            b.id = 'net-banner';
            b.innerHTML = `<p><b>Você abriu o site como arquivo.</b> Alguns aplicativos (WhatsApp, Arquivos, e-mail) bloqueiam mapas, fotos e voz. Pelo link tudo funciona: <a href="https://demoyl.github.io/al_mizan/" target="_blank" rel="noopener">demoyl.github.io/al_mizan</a></p><button aria-label="Fechar aviso" onclick="netBannerClose()">×</button>`;
            document.body.appendChild(b);
        }
        function netBannerClose() { const b = document.getElementById('net-banner'); if (b) b.remove(); try { sessionStorage.setItem('almizan_netbanner', '1'); } catch (e) {} }
        document.addEventListener('DOMContentLoaded', () => setTimeout(netFileBanner, 2600));

