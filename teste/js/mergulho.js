/* Al-Mizan 4.2.0: "Da órbita à folha", um zoom contínuo de 16 mil quilômetros até um átomo, sempre no mesmo ponto: Battir.
   Baixa quando a pessoa abre (mergulhoAbrir, em navegacao.js). Fotos: Terra da NASA e satélite Esri, ao vivo. Da encosta para dentro, desenho nosso em 3D
   (data/mergulho, feito pelos scripts em .claude/zoom). Cada camada é uma imagem quadrada com largura conhecida em metros, uma dentro da outra. */
(function () {
    'use strict';
    const V = '?v=' + encodeURIComponent(APP_VERSION.replace(/-.*/, '')), LAT = 31.72, LON = 35.131, PASTA = 'data/mergulho/';
    // grupo: [de onde a onde aparece (metros de largura da vista), camadas [largura em metros, arquivo ou nível do satélite]]
    const GR = [
        { id: 'terra', ini: Infinity, l: [[1.6e7, 'globo_16'], [4e6, 'globo_4']] },
        { id: 'sat', ini: 3.4e6, fim: 2.0e6, l: [6, 8, 10, 12, 14, 16, 18].map(z => [1024 * 156543.034 * Math.cos(LAT * Math.PI / 180) / 2 ** z, z]) },
        { id: 'encosta', ini: 150, fim: 78, l: [62, 15.5, 3.9, .97, .24, .06].map(w => [w, 'cima_' + w]) },
        { id: 'baixo', ini: .052, fim: .040, vira: true, l: [[.06, 'baixo_0.06'], [.015, 'baixo_0.015']] },
        { id: 'micro', ini: .0105, fim: .0066, l: [80, 20, 5, 1.25, .5].map(w => [w * 1e-4, 'micro_' + w]) },
        { id: 'celula', ini: 4.6e-5, fim: 3.0e-5, l: [45, 11.5, 2.9, .72].map(w => [w * 1e-6, 'celula_' + w]) },
        { id: 'mol', ini: 1.9e-7, fim: 6.5e-8, l: [60, 15, 4, 1.1].map(w => [w * 1e-9, 'mol_' + w]) }
    ];
    // paradas: largura da vista, nome, frase
    const PAR = [
        [1.55e7, 'A Terra', 'O ponto do meio não muda até o fim: Battir, uma aldeia palestina perto de Jerusalém.'],
        [1.9e6, 'Mediterrâneo oriental', 'Do Egito à Turquia, oito vezes mais perto.'],
        [1.3e5, 'Do mar ao Mar Morto', 'Na altura de Battir são cerca de 80 km em linha reta.'],
        [2.3e3, 'Battir', 'Vales com terraços de pedra, vinha e oliveira. A UNESCO inscreveu a paisagem em 2014, já na lista de patrimônio em perigo.'],
        [60, 'A encosta', 'Os muros de pedra seguram a terra. Daqui para dentro é desenho nosso, em escala.'],
        [6.5, 'Uma oliveira', 'Do alto se vê a copa, feita de milhares de ramos finos.'],
        [.24, 'O ramo', 'As folhas nascem em pares, uma de frente para a outra.'],
        [.062, 'A folha, por cima', 'Verde-escura e lisa. Este lado tem poucos pelos e nenhum estômato.'],
        [.036, 'A folha, por baixo', 'Vire a folha: é prateada. O brilho vem de uma camada de pelos.'],
        [6.2e-4, 'Pelos em forma de escudo', 'Têm uns 157 µm de largura, 106 em cada milímetro quadrado, em até três camadas. Filtram o ultravioleta. Aqui afastamos alguns.'],
        [1.25e-4, 'Os estômatos', 'São as portas por onde a folha respira. Conforme a variedade, de 369 a 695 por milímetro quadrado, só deste lado.'],
        [2.9e-5, 'Dentro da folha', 'Células com cloroplastos encostados na parede.'],
        [5.8e-6, 'Um cloroplasto aberto', 'Mede uns 5 µm. Dentro há de 40 a 60 pilhas, os grana.'],
        [6e-7, 'Um granum', 'Cada pilha tem de 5 a 25 discos. É na membrana deles que a luz é apanhada.'],
        [1.3e-8, 'A membrana', 'Tem uns 5 nm de espessura (medida feita numa alga). Em amarelo, gordura; em lilás, proteína.'],
        [2.7e-9, 'A clorofila', 'Um anel que apanha a luz e uma cauda comprida.'],
        [1.05e-9, 'Um átomo de magnésio', 'No centro do anel, preso por quatro nitrogênios. A luz que entra aqui vira açúcar, e parte dele a árvore guarda como azeite.']
    ];
    const FONTES = [['NASA, Blue Marble (a foto da Terra)', 'https://visibleearth.nasa.gov/collection/1484/blue-marble'], ['Esri World Imagery (satélite)', 'https://www.arcgis.com/home/item.html?id=10df2279f9684e4a9f6a7f08febac2a9'], ['UNESCO, Palestine: Land of Olives and Vines, Battir', 'https://whc.unesco.org/en/list/1492'], ['Pelos da folha: Communications Biology, 2024', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10960044'], ['Estômatos por variedade: Tunç, Yılmaz e Yaman, 2023', 'https://link.springer.com/article/10.1007/s10341-023-00906-8'], ['Estômatos só embaixo: Leon e Bukovac, 1978 (trecho)', 'https://journals.ashs.org/downloadpdf/view/journals/jashs/103/4/article-p465.pdf'], ['Cloroplasto: BioNumbers 107012', 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=107012'], ['Grana: Mazur, Mostowska e Kowalewska, 2021', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8527009'], ['Membrana: BioNumbers 111325', 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=111325']];
    const MAX = Math.log10(1.6e7), MIN = Math.log10(9.5e-10), lim = (x, a, b) => Math.max(a, Math.min(b, x)), suave = t => { t = lim(t, 0, 1); return t * t * (3 - 2 * t); }, parado = () => (typeof motionOff === 'function' ? motionOff() : false);
    const M = { p: MAX, alvo: null, toca: false, cam: {}, falta: 0, d: null, par: -1, semSat: false }; let x, W = 0, H = 0, q = 0, dpr = 1;

    // celular em pé mostra uma faixa estreita: a parada recua um pouco para caber o assunto
    const pos = i => { const v = PAR[i][0], g = [...GR].reverse().find(k => v < k.ini), teto = Math.max(v, Math.min(g.fim || Infinity, g.l[0][0])); return Math.min(MAX, Math.log10(Math.min(teto, v * (H > W ? Math.min(1.6, Math.sqrt(H / (W || 1)) * 1.08) : 1)))); };

    // ---------- camadas ----------
    function borda(c) { const g = c.getContext('2d'), n = c.width, f = n * .09; g.globalCompositeOperation = 'destination-in'; [[0, 0, n, 0], [0, 0, 0, n]].forEach(a => { const d = g.createLinearGradient(...a); d.addColorStop(0, 'rgba(0,0,0,0)'); d.addColorStop(f / n, '#000'); d.addColorStop(1 - f / n, '#000'); d.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = d; g.fillRect(0, 0, n, n); }); g.globalCompositeOperation = 'source-over'; }
    const im = (u, cors) => new Promise((ok, no) => { const i = new Image(); if (cors) i.crossOrigin = 'anonymous'; i.onload = () => ok(i); i.onerror = () => no(new Error('imagem')); i.src = u; });
    function pega(k) {
        if (M.cam[k]) return M.cam[k]; const e = M.cam[k] = { ok: false, c: null, erro: false };
        if (typeof k === 'number' || /^\d+$/.test(k)) {
            const z = +k, n = 2 ** z, s = Math.sin(LAT * Math.PI / 180), px = (LON + 180) / 360 * n * 256, py = (.5 - Math.log((1 + s) / (1 - s)) / (4 * Math.PI)) * n * 256, c = document.createElement('canvas'); c.width = c.height = 1024; const g = c.getContext('2d'), x0 = px - 512, y0 = py - 512, P = []; let ok = 0;
            for (let a = Math.floor(x0 / 256); a * 256 < x0 + 1024; a++) for (let b = Math.floor(y0 / 256); b * 256 < y0 + 1024; b++) P.push(im(`https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/${z}/${b}/${a}`, true).then(i => { g.drawImage(i, a * 256 - x0, b * 256 - y0); ok++; }).catch(() => {}));
            Promise.all(P).then(() => { if (ok < P.length * .6) { e.erro = true; M.semSat = true; setTimeout(() => { delete M.cam[k]; }, 8000); } else { borda(c); e.c = c; e.ok = true; M.semSat = false; } pede(); });
        } else im(PASTA + k + '.webp' + V).then(i => { const c = document.createElement('canvas'); c.width = c.height = i.width; c.getContext('2d').drawImage(i, 0, 0); if (k !== 'globo_16') borda(c); e.c = c; e.ok = true; pede(); }).catch(() => { e.erro = true; setTimeout(() => { delete M.cam[k]; }, 6000); pede(); });
        return e;
    }
    // sobra é um pouco maior que a tela: imagem quadrada cobre celular em pé
    function grupo(g, v, a) { const S = Math.max(W, H); let pintou = false; g.l.forEach(([w, k], i) => { if (v > w * 3.2 || v < w / 90) { if (v < w * 14 && v > w) pega(k); return; } const prox = g.l[i + 1]; if (prox && v < prox[0] * .62 && M.cam[prox[1]] && M.cam[prox[1]].ok) return; const e = pega(k); if (!e.ok) return; const al = i ? suave((Math.log(w * 2.9) - Math.log(v)) / Math.log(2)) : 1; x.globalAlpha = a * (pintou || i ? al : 1); const t = w / v * S; x.drawImage(e.c, (W - t) / 2, (H - t) / 2, t, t); if (al > .98) pintou = true; }); x.globalAlpha = 1; return pintou; }
    function pinta() {
        q = 0; if (!W) return; const v = 10 ** M.p; x.setTransform(dpr, 0, 0, dpr, 0, 0); x.globalAlpha = 1; x.fillStyle = '#05070d'; x.fillRect(0, 0, W, H); x.imageSmoothingQuality = 'high'; let gi = 0; GR.forEach((g, i) => { if (v < g.ini) gi = i; }); const g = GR[gi], t = gi ? lim((Math.log(g.ini) - Math.log(v)) / (Math.log(g.ini) - Math.log(g.fim)), 0, 1) : 1;
        if (g.vira && t < 1) { const c = Math.abs(Math.cos(Math.PI * t)), an = -28 * Math.PI / 180; x.save(); x.translate(W / 2, H / 2); x.rotate(an); x.scale(1, Math.max(.015, c)); x.rotate(-an); x.translate(-W / 2, -H / 2); grupo(t < .5 ? GR[gi - 1] : g, v, 1); x.restore(); x.fillStyle = `rgba(5,7,13,${(1 - c) * .35})`; x.fillRect(0, 0, W, H); }
        else { if (t < 1) grupo(GR[gi - 1], v, 1); grupo(g, v, suave(t)); if (g.id === 'encosta' && t < 1) { x.fillStyle = `rgba(240,226,200,${Math.sin(Math.PI * t) * .38})`; x.fillRect(0, 0, W, H); } }
        const nx = GR[gi + 1]; if (nx && v < nx.ini * 8) pega(nx.l[0][1]);
        const m = x.createLinearGradient(0, H * .48, 0, H); m.addColorStop(0, 'rgba(4,6,12,0)'); m.addColorStop(.42, 'rgba(4,6,12,.6)'); m.addColorStop(1, 'rgba(4,6,12,.86)'); x.fillStyle = m; x.fillRect(0, H * .48, W, H * .52); escala(v); legenda(v, gi);
    }
    const pede = () => { if (!q) q = requestAnimationFrame(pinta); };
    const med = m => { const u = [[1e3, 'km'], [1, 'm'], [1e-2, 'cm'], [1e-3, 'mm'], [1e-6, 'µm'], [1e-9, 'nm']].find(([f]) => m >= f * .999) || [1e-9, 'nm']; const n = m / u[0]; return `${n >= 1000 ? Math.round(n).toLocaleString('pt-BR') : +n.toPrecision(2) < 1 ? n.toFixed(1).replace('.', ',') : Math.round(n)} ${u[1]}`; };
    function escala(v) { const S = Math.max(W, H), alvo = Math.min(150, W * .36) * v / S, b = 10 ** Math.floor(Math.log10(alvo)), n = [5, 2, 1].find(k => k * b <= alvo) * b, e = M.d.querySelector('.mg-esc'); e.firstElementChild.style.width = n / v * S + 'px'; e.lastElementChild.textContent = med(n); }
    function legenda(v, gi) {
        let k = 0; PAR.forEach((p, i) => { const nx = PAR[i + 1]; if (Math.log10(v) <= pos(i) + .13) k = i; }); const d = M.d, r = d.querySelector('input'); r.value = String((MAX - M.p) / (MAX - MIN)); if (document.activeElement !== r || M.par !== k) r.setAttribute('aria-valuetext', PAR[k][1]);
        d.querySelector('.mg-aviso').textContent = GR[gi].id === 'sat' && M.semSat ? 'As fotos de satélite não chegaram. Confira a internet; o resto da viagem funciona.' : '';
        d.querySelector('.mg-cred').textContent = gi === 0 || (gi === 1 && v > 2.6e6) ? 'Foto: NASA' : gi === 1 ? 'Foto: Esri, Maxar e outros' : gi >= 4 ? 'Desenho nosso, em escala. As cores são escolha.' : 'Desenho nosso, em escala';
        if (k === M.par) return; M.par = k; const c = d.querySelector('.mg-tx'); c.innerHTML = `<h3>${esc(PAR[k][1])}</h3><p>${esc(PAR[k][2])}</p>`; if (!parado() && c.animate) c.animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 420, easing: 'cubic-bezier(.2,.7,.2,1)' });
        d.querySelectorAll('.mg-pt').forEach((b, i) => b.setAttribute('aria-current', i === k)); d.querySelector('[data-m=ant]').disabled = k === 0; d.querySelector('[data-m=prox]').disabled = k === PAR.length - 1;
    }
    // ---------- movimento ----------
    let id = 0, u = 0; function anda(t) { id = 0; if (!M.d || !M.d.open) return; const dt = Math.min(50, t - (u || t)); u = t; if (M.alvo !== null) { const f = M.alvo - M.p, passo = Math.sign(f) * Math.min(Math.abs(f), dt * Math.min(.0021, .00035 + Math.abs(f) * .0022)); M.p += passo; if (Math.abs(M.alvo - M.p) < .0015) { M.p = M.alvo; M.alvo = null; } } else if (M.toca) { let perto = 9; PAR.forEach((p, i) => { perto = Math.min(perto, Math.abs(M.p - pos(i))); }); const g = [...GR].reverse().find(k => 10 ** M.p < k.ini), sem = g && g.l.some(([w, k]) => { const z = 10 ** M.p; return z < w * 1.6 && z > w * .5 && !(M.cam[k] && (M.cam[k].ok || M.cam[k].erro)); }); if (!sem) M.p -= dt * (.00007 + .00052 * suave(perto / .42)); if (M.p <= MIN) { M.p = MIN; toca(false); } } pinta(); if (M.alvo !== null || M.toca) id = requestAnimationFrame(anda); else u = 0; }
    const roda = () => { if (!id) { u = 0; id = requestAnimationFrame(anda); } };
    function toca(v) { M.toca = v; M.alvo = null; if (v && M.p <= MIN + .01) M.p = MAX; const b = M.d.querySelector('[data-m=toca]'); b.textContent = v ? 'Parar' : M.p <= MIN + .01 ? 'De novo' : 'Descer'; if (v) roda(); }
    function vai(k) { toca(false); k = lim(k, 0, PAR.length - 1); const p = pos(k); if (parado()) { M.p = p; pinta(); return; } M.alvo = p; roda(); }
    const mexe = d => { if (M.toca) toca(false); M.alvo = null; M.p = lim(M.p + d, MIN, MAX); pede(); };
    function monta() {
        const d = M.d = document.createElement('dialog'); d.id = 'mg'; d.setAttribute('aria-labelledby', 'mg-t');
        d.innerHTML = `<canvas aria-hidden="true"></canvas><div class="mg-top"><h2 id="mg-t">Da órbita à folha</h2><button type="button" class="mg-b" data-m="sobre" aria-expanded="false">Fontes</button><button type="button" class="mg-b mg-x" data-m="sai" aria-label="Fechar">×</button></div><div class="mg-pe"><p class="mg-aviso" role="status"></p><div class="mg-tx" aria-live="polite"></div><div class="mg-lin"><div class="mg-esc" aria-hidden="true"><i></i><span></span></div><small class="mg-cred"></small></div><div class="mg-tri"><input type="range" min="0" max="1" step="0.0005" value="0" aria-label="Aproximação"><div class="mg-pts">${PAR.map((p, i) => `<button type="button" class="mg-pt" data-k="${i}" style="left:${((MAX - Math.log10(p[0])) / (MAX - MIN) * 100).toFixed(2)}%" aria-label="${esc(p[1])}" title="${esc(p[1])}" tabindex="-1"></button>`).join('')}</div></div><div class="mg-ac"><button type="button" class="mg-b" data-m="ant">Voltar</button><button type="button" class="mg-b is-p" data-m="toca">Descer</button><button type="button" class="mg-b" data-m="prox">Próxima</button></div></div><div class="mg-sobre" hidden><h3>De onde vem</h3><p>Até a encosta, foto. Dali para dentro, modelo 3D feito por nós com as medidas publicadas. A molécula sai da fórmula da clorofila a, com as posições dos átomos calculadas em computador. Abaixo do tamanho da luz nada tem cor: as cores servem para separar as partes.</p><p>A encosta e a árvore são inventadas, no estilo do lugar. Não retratam um terreno real.</p><ul>${FONTES.map(f => `<li><a href="${safeUrl(f[1])}" target="_blank" rel="noopener noreferrer">${esc(f[0])} ↗</a></li>`).join('')}</ul><button type="button" class="mg-b" data-m="sobre">Fechar</button></div>`;
        document.body.appendChild(d); const cv = d.querySelector('canvas'); x = cv.getContext('2d');
        const mede = () => { W = d.clientWidth; H = d.clientHeight; dpr = Math.min(2, devicePixelRatio || 1); cv.width = W * dpr; cv.height = H * dpr; pede(); }; new ResizeObserver(mede).observe(d);
        d.addEventListener('click', e => { const b = e.target.closest('[data-m],[data-k]'); if (!b) return; if (b.dataset.k) { vai(+b.dataset.k); return; } const m = b.dataset.m; if (m === 'sai') d.close(); if (m === 'toca') toca(!M.toca); if (m === 'ant') { const p = pos(M.par); vai(M.p < p - .12 ? M.par : M.par - 1); } if (m === 'prox') vai(M.p > pos(M.par) + .05 ? M.par : M.par + 1); if (m === 'sobre') { const s = d.querySelector('.mg-sobre'); s.hidden = !s.hidden; d.querySelector('.mg-top [data-m=sobre]').setAttribute('aria-expanded', !s.hidden); if (!s.hidden) toca(false); } });
        d.querySelector('input').addEventListener('input', e => { if (M.toca) toca(false); M.alvo = null; M.p = MAX - e.target.value * (MAX - MIN); pede(); });
        cv.style.touchAction = 'none'; const D = new Map(); let ini = 0; const dist = () => { const [a, b] = [...D.values()]; return Math.hypot(a[0] - b[0], a[1] - b[1]); };
        cv.addEventListener('pointerdown', e => { D.set(e.pointerId, [e.clientX, e.clientY]); try { cv.setPointerCapture(e.pointerId); } catch (z) {} if (D.size === 2) ini = dist(); }); cv.addEventListener('pointermove', e => { const a = D.get(e.pointerId); if (!a) return; const dy = e.clientY - a[1]; D.set(e.pointerId, [e.clientX, e.clientY]); if (D.size === 1) mexe(-dy / H * 3.2); else if (D.size === 2) { const n = dist(); if (ini > 10 && n > 10) mexe(-Math.log10(n / ini)); ini = n; } }); ['pointerup', 'pointercancel'].forEach(n => cv.addEventListener(n, e => D.delete(e.pointerId)));
        d.addEventListener('wheel', e => { if (e.target.closest('.mg-sobre')) return; e.preventDefault(); mexe(lim(e.deltaY, -120, 120) * -.0011); }, { passive: false });
        d.addEventListener('keydown', e => { if (e.target.matches('input')) return; const k = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]; if (k) { e.preventDefault(); d.querySelector(`[data-m=${k > 0 ? 'prox' : 'ant'}]`).click(); } });
        d.addEventListener('close', () => { M.toca = false; M.alvo = null; document.documentElement.classList.remove('mg-aberta'); if (history.state && history.state.mg) history.back(); }); addEventListener('popstate', () => { if (d.open && !(history.state && history.state.mg)) d.close(); });
    }
    window.mergulhoInit = function (k) { if (!M.d) monta(); if (!M.d.open) { M.d.showModal(); document.documentElement.classList.add('mg-aberta'); try { history.pushState({ mg: 1 }, ''); } catch (e) {} M.p = k ? pos(k) : MAX; M.par = -1; ['globo_16', 'globo_4'].forEach(pega); toca(false); pede(); M.d.querySelector('[data-m=toca]').focus({ preventScroll: true }); } };
    window.MERGULHO = { pos, M, PAR, GR, vai, toca, pinta };
})();
