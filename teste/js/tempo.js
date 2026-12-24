/* Al-Mizan 4.0.0: o mapa "A Palestina no tempo" anda mês a mês e ano a ano, e ganha a cortina com fotos aéreas dos anos 1940.
   Baixa junto com o mapa histórico (tempoCarregar, em navegacao.js). Usa HIST, H_ERAS, histShowEra (territorio-tempo-inicio.js).
   Dados: data/tempo.json. Regra: mês é mês (a base não garante o dia) e o que não tem data aparece contado à parte. */
(function () {
    'use strict';
    const MES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
    const MESL = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
    const nm = k => { const m = 11 + k; return [m % 12, 1947 + Math.floor(m / 12)]; };
    const FILMES = {
        nakba: {
            n: 30, tit: 'A Nakba, mês a mês', un: ['localidade esvaziada', 'localidades esvaziadas'],
            rot: k => { const [m, a] = nm(k); return `${MESL[m]} de ${a}`; }, curto: k => { const [m, a] = nm(k); return k % 6 === 1 ? `${MES[m]} ${String(a).slice(2)}` : ''; },
            nota: s => `Datas por mês, do gazeteiro Palestine Open Maps via Mapping the Nakba. ${s.sem} das ${s.tot} localidades da base não têm data (a maioria, comunidades beduínas do Naqab) e ficam fora desta conta. O total varia por autor: Walid Khalidi conta 418 aldeias.`,
            ev: {
                0: 'A ONU aprova a Partilha em 29 de novembro de 1947. A guerra entre as comunidades começa no dia seguinte.',
                4: 'Em abril, as forças sionistas passam à ofensiva (Plano Dalet). O massacre de Deir Yassin é no dia 9; Haifa cai no dia 22.',
                5: 'No dia 14, Israel declara a independência; no dia 15 termina o Mandato e entram os exércitos árabes.',
                7: 'Em julho, os moradores de al-Lidd e al-Ramla são expulsos.',
                10: 'Em outubro, novas operações no sul e na Galileia esvaziam dezenas de aldeias.',
                14: 'Em fevereiro de 1949, Egito e Israel assinam o primeiro armistício.'
            }
        },
        assent: {
            n: 54, tit: 'Os assentamentos, ano a ano', un: ['assentamento ou posto avançado fundado', 'assentamentos e postos avançados fundados'],
            rot: k => String(1967 + k), curto: k => ((1967 + k) % 10 === 0 ? String(1967 + k) : ''),
            nota: s => `Ano de fundação e contorno de 2024, da B’Tselem. Mostra só o que existe hoje: o que foi desmontado, como os assentamentos de Gaza em 2005, não aparece. Jerusalém Oriental está fora desta base. ${s.sem} locais sem ano também ficam fora. A série vai até 2020.`,
            ev: {
                0: 'Kfar Etzion, em setembro de 1967, é o primeiro assentamento na Cisjordânia depois da ocupação.',
                10: 'Em 1977 o Likud chega ao governo e a colonização acelera nas serras povoadas.',
                26: 'Em 1993 vem o primeiro Acordo de Oslo. Os assentamentos ficaram para a negociação final, e a construção continuou.',
                29: 'De meados dos anos 1990 em diante cresce outro tipo de lugar: o posto avançado, erguido sem autorização formal do governo.',
                38: 'Em 2005 Israel retira os colonos de Gaza. Na Cisjordânia, a colonização segue.'
            }
        }
    };
    const LUG = [
        ['Yafa', 'يافا', 32.0535, 34.7535, 'O centro antigo e o porto. Era a maior cidade árabe da Palestina.'],
        ['Al-Lidd', 'اللد', 31.9546, 34.9001, 'A cidade antiga antes da expulsão de julho de 1948.'],
        ['Lifta', 'لفتا', 31.7966, 35.1968, 'A aldeia na encosta, na entrada de Jerusalém. Parte das casas segue de pé, vazia.'],
        ['Al-Majdal', 'المجدل', 31.6691, 34.5867, 'Cidade de tecelões, hoje dentro de Ashkelon.'],
        ['Isdud', 'إسدود', 31.7530, 34.6620, 'Aldeia ao sul da atual Ashdod, esvaziada em outubro de 1948.'],
        ['Gaza', 'غزة', 31.5045, 34.4640, 'A cidade antes da chegada de cerca de 200 mil refugiados.'],
        ['Al-Quds', 'القدس', 31.7780, 35.2340, 'A Cidade Velha de Jerusalém e a esplanada das mesquitas.'],
        ['Qalqilya', 'قلقيلية', 32.1900, 34.9700, 'Hoje quase toda cercada pelo Muro.']
    ];
    const FOTO = 'https://raw.githubusercontent.com/bothness/pom-tiles/12ba6625d99494de6106106c1cab150f63e80828/aerial1940s/{z}/{x}/{y}.png';
    const TP = { d: null, id: '', pos: { nakba: 29, assent: 53 }, cam: {}, play: null, ae: null };
    const $ = q => document.querySelector(q), off = () => (typeof histReduce === 'function' ? histReduce() : false);
    const lista = id => (id === 'nakba' ? TP.d.aldeias.map(v => [v, v[2]]) : TP.d.assent.map(a => [a, a[2] ? a[2] - 1967 : null]));

    function preparar(id) {
        if (TP.cam[id]) return TP.cam[id];
        const F = FILMES[id], L_ = lista(id), por = Array.from({ length: F.n }, () => []);
        let sem = 0;
        L_.forEach(([v, k]) => { if (k === null) { sem++; return; } if (k >= 0 && k < F.n) por[k].push(v); });
        const soma = []; por.reduce((t, p, i) => (soma[i] = t + p.length), 0);
        return (TP.cam[id] = { por, soma, sem, tot: L_.length, grupos: [], feito: -1, max: Math.max(...por.map(p => p.length)) });
    }
    // só desenha o que o cursor já alcançou; andar para trás apenas esconde
    function grupo(id, k) {
        const c = TP.cam[id];
        if (c.grupos[k]) return c.grupos[k];
        const g = L.layerGroup();
        c.por[k].forEach(v => {
            if (id === 'nakba') {
                const [m, a] = nm(v[2]);
                L.circleMarker([v[1], v[0]], { radius: v[5] === 'c' ? 5.5 : (innerWidth < 640 ? 2.8 : 3.6), color: '#7a1230', weight: 1, fillColor: '#fffaf0', fillOpacity: .95, className: 'tp-ald' })
                    .bindTooltip(`<b>${esc(v[3])}</b> <span lang="ar" dir="rtl">${esc(v[4])}</span><br>esvaziada em ${MESL[m]} de ${a}`, { direction: 'top', offset: [0, -4] }).addTo(g);
            } else {
                const po = v[4] === 'p', an = v[5].map(a => { let x = 0, y = 0; const o = []; for (let i = 0; i < a.length; i += 2) { x += a[i]; y += a[i + 1]; o.push([y / 1e4, x / 1e4]); } return [o]; });
                L.polygon(an.length ? an : [[[v[1], v[0]]]], { color: po ? '#ffe2a8' : '#ffb02e', weight: 2.6, fillColor: '#ffb02e', fillOpacity: .9, className: 'tp-ass' })
                    .bindTooltip(`<b>${esc(v[3])}</b><br>${po ? 'posto avançado' : 'assentamento'}, ${v[2]}`, { direction: 'top' }).addTo(g);
            }
        });
        return (c.grupos[k] = g);
    }
    function limpar() { Object.keys(TP.cam).forEach(id => { TP.cam[id].grupos.forEach(g => g && HIST.map.removeLayer(g)); TP.cam[id].feito = -1; }); }

    function ir(k, vivo) {
        const id = TP.id, F = FILMES[id], c = TP.cam[id]; if (!c) return;
        k = Math.max(0, Math.min(F.n - 1, k)); TP.pos[id] = k;
        if (k > c.feito) for (let i = c.feito + 1; i <= k; i++) { const g = grupo(id, i); if (vivo && !off() && k - c.feito === 1) g.eachLayer(l => { l.options.className = l.options.className.replace(' is-novo', '') + ' is-novo'; }); g.addTo(HIST.map); }
        else for (let i = c.feito; i > k; i--) HIST.map.removeLayer(grupo(id, i));
        c.feito = k;
        const n = c.por[k].length, q = c.soma[k];
        $('#tp-n').textContent = q.toLocaleString('pt-BR'); $('#tp-q').textContent = F.rot(k);
        $('#tp-m').textContent = n ? `${n} ${id === 'nakba' ? 'neste mês' : 'neste ano'}` : (id === 'nakba' ? 'nenhuma neste mês' : 'nenhum neste ano');
        const r = $('#tp-r'); r.value = k; r.setAttribute('aria-valuetext', `${F.rot(k)}: ${q} ${F.un[q === 1 ? 0 : 1]}`);
        let e = k; while (e >= 0 && !F.ev[e]) e--;
        const pe = $('#tp-ev'), tx = e >= 0 ? `<b>${F.rot(e)}.</b> ${F.ev[e]}` : '';
        if (pe.dataset.e !== id + e) { pe.dataset.e = id + e; pe.innerHTML = tx; pe.classList.remove('is-in'); void pe.offsetWidth; pe.classList.add('is-in'); }
        document.querySelectorAll('#tp-g rect[data-k]').forEach(b => { const i = +b.dataset.k; b.classList.toggle('is-ja', i <= k); b.classList.toggle('is-aqui', i === k); });
    }
    function parar() { clearInterval(TP.play); TP.play = null; const b = $('#tp-play'); if (b) { b.textContent = '▶'; b.setAttribute('aria-label', 'Rodar'); } }
    function rodar() {
        if (TP.play) { parar(); return; }
        if (HIST.play) histTogglePlay();
        const F = FILMES[TP.id]; if (TP.pos[TP.id] >= F.n - 1) ir(0);
        const b = $('#tp-play'); b.textContent = '❚❚'; b.setAttribute('aria-label', 'Pausar');
        TP.play = setInterval(() => { if (!document.getElementById('sec-territorio').classList.contains('active')) { parar(); return; } if (TP.pos[TP.id] >= F.n - 1) { parar(); return; } ir(TP.pos[TP.id] + 1, true); }, TP.id === 'nakba' ? 620 : 420);
    }
    function painel(id) {
        const F = FILMES[id], c = preparar(id), box = $('#tp'), W = 1000, H = 92, w = W / F.n;
        box.hidden = false;
        box.innerHTML = `<div class="tp-top"><button type="button" id="tp-play" class="tp-play" aria-label="Rodar">▶</button>
            <div class="tp-num"><span class="tp-n" id="tp-n">0</span> <span class="tp-un">${F.un[1]} até <b id="tp-q"></b></span><span class="tp-m" id="tp-m"></span></div><h3 class="tp-h">${F.tit}</h3></div>
            <div class="tp-graf"><svg id="tp-g" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true">${c.por.map((p, i) => `<rect class="tp-fundo" x="${(i * w).toFixed(1)}" y="0" width="${w.toFixed(1)}" height="${H}"/><rect data-k="${i}" class="${F.ev[i] ? 'tem-ev' : ''}" x="${(i * w + w * .12).toFixed(1)}" y="${(H - Math.max(p.length ? 2 : .8, p.length / c.max * (H - 6))).toFixed(1)}" width="${(w * .76).toFixed(1)}" height="${Math.max(p.length ? 2 : .8, p.length / c.max * (H - 6)).toFixed(1)}"/>`).join('')}</svg>
            <input type="range" id="tp-r" min="0" max="${F.n - 1}" step="1" aria-label="${F.tit}"></div>
            <div class="tp-eixo" aria-hidden="true">${c.por.map((_, i) => { const t = F.curto(i); return t ? `<span style="left:${((i + .5) / F.n * 100).toFixed(2)}%">${t}</span>` : ''; }).join('')}</div>
            <p class="tp-ev" id="tp-ev" aria-live="off"></p><details class="tp-nota"><summary>De onde vêm estes dados</summary><p>${F.nota(c)}</p></details>`;
        $('#tp-play').addEventListener('click', rodar);
        $('#tp-r').addEventListener('input', e => { parar(); ir(+e.target.value); });
    }

    // chamada por histShowEra a cada fase
    window.tempoFase = function (e) {
        if (!TP.d || !HIST.inited) return;
        const a = +e.year, id = a === 1948 || a === 1949 ? 'nakba' : a >= 1967 && e.view !== 'gaza' ? 'assent' : '';
        parar();
        const mesmo = id === TP.id && id;
        if (!mesmo) { limpar(); TP.id = id; }
        if (!id) { $('#tp').hidden = true; return; }
        if (!mesmo) painel(id);
        ir(id === 'nakba' ? 29 : Math.min(53, a - 1967));
        (HIST.groups.settle || []).forEach(it => { const el = it.layer.getElement && it.layer.getElement(); if (el) { el.style.fillOpacity = 0; el.style.strokeOpacity = 0; el.style.pointerEvents = 'none'; } });
    };

    // ---------- cortina: foto aérea dos anos 1940 e satélite de hoje ----------
    function cortar() {
        const A = TP.ae; if (!A) return;
        const m = HIST.map, s = m.getSize(), nw = m.containerPointToLayerPoint([0, 0]), x = nw.x + s.x * A.x / 100;
        A.pane.style.clipPath = `polygon(${nw.x}px ${nw.y}px, ${x}px ${nw.y}px, ${x}px ${nw.y + s.y}px, ${nw.x}px ${nw.y + s.y}px)`;
        A.pega.style.left = A.x + '%'; A.pega.setAttribute('aria-valuenow', Math.round(A.x));
    }
    function lugar(i) {
        const l = LUG[i]; TP.ae.i = i;
        document.querySelectorAll('.tp-lug button').forEach((b, k) => b.setAttribute('aria-pressed', k === i ? 'true' : 'false'));
        $('#tp-lt').innerHTML = `<b>${l[0]} <span lang="ar" dir="rtl">${l[1]}</span></b> ${l[4]}`;
        HIST.map[off() ? 'setView' : 'flyTo']([l[2], l[3]], 15.5, { duration: 1.4 });
    }
    window.tempoFotos = function () {
        if (!HIST.inited) return;
        const w = $('.hist-mapwrap'), b = $('#tp-foto');
        if (TP.ae) {
            HIST.map.off('move zoom viewreset resize', cortar); HIST.map.removeLayer(TP.ae.t); TP.ae.pega.remove(); $('#tp-lugares').hidden = true; w.classList.remove('is-foto'); TP.ae.pane.style.clipPath = ''; TP.ae = null;
            b.textContent = 'Antes e hoje: fotos dos anos 1940'; b.classList.remove('is-on'); histFly(H_ERAS[HIST.era].view); return;
        }
        parar(); if (HIST.play) histTogglePlay(); if (typeof HSTORY !== 'undefined' && HSTORY.on) histStoryStop(); if (typeof HCMP !== 'undefined' && HCMP.on) histCompareToggle();
        histSetBase('sat');
        const m = HIST.map, pane = m.getPane('aerea') || m.createPane('aerea'); pane.style.zIndex = 250; pane.style.background = 'transparent';
        const t = L.tileLayer(FOTO, { pane: 'aerea', minZoom: 10, maxNativeZoom: 16, maxZoom: 18, bounds: [[31.06, 34.22], [33.31, 35.73]], className: 'tp-aerea', attribution: 'Fotos: Royal Air Force, 1944–48, via Palestine Open Maps' }).addTo(m);
        let ok = 0, ruim = 0;
        t.on('tileload', () => { ok++; }).on('tileerror', () => { if (++ruim === 6 && !ok && TP.ae) { $('#tp-lt').textContent = navigator.onLine ? 'As fotos antigas não chegaram agora. Tente de novo mais tarde.' : 'As fotos antigas precisam de internet.'; } });
        const h = document.createElement('div'); h.id = 'tp-pega'; h.tabIndex = 0; h.setAttribute('role', 'slider'); h.setAttribute('aria-label', 'Cortina entre a foto antiga e o satélite de hoje'); h.setAttribute('aria-valuemin', 0); h.setAttribute('aria-valuemax', 100); h.innerHTML = '<i class="tp-et is-e">anos 1940</i><span>‹ ›</span><i class="tp-et is-d">hoje</i>';
        w.appendChild(h); w.classList.add('is-foto'); TP.ae = { t, pane, pega: h, x: 50, i: 0 };
        const mv = x => { const r = w.getBoundingClientRect(); TP.ae.x = Math.max(3, Math.min(97, (x - r.left) / r.width * 100)); cortar(); };
        h.addEventListener('pointerdown', e => { e.preventDefault(); h.setPointerCapture(e.pointerId); const f = v => mv(v.clientX), fim = () => { h.removeEventListener('pointermove', f); }; h.addEventListener('pointermove', f); h.addEventListener('pointerup', fim, { once: true }); h.addEventListener('pointercancel', fim, { once: true }); });
        h.addEventListener('keydown', e => { const d = { ArrowLeft: -4, ArrowRight: 4 }[e.key]; if (d) { e.preventDefault(); TP.ae.x = Math.max(3, Math.min(97, TP.ae.x + d)); cortar(); } });
        const lg = $('#tp-lugares'); lg.hidden = false;
        lg.innerHTML = `<div class="tp-lug" role="group" aria-label="Lugares">${LUG.map((l, i) => `<button type="button" aria-pressed="false" data-i="${i}">${l[0]}</button>`).join('')}</div><p class="tp-lt" id="tp-lt" aria-live="polite"></p><p class="tp-ln">Arraste a cortina. As fotos são um mosaico: há emendas, borrões e falhas onde a base não tem imagem.</p>`;
        lg.querySelectorAll('button').forEach(x => x.addEventListener('click', () => lugar(+x.dataset.i)));
        m.on('move zoom viewreset resize', cortar); b.textContent = 'Fechar as fotos'; b.classList.add('is-on'); cortar(); lugar(0);
    };
    window.tempoParar = () => { parar(); };
    window.TEMPO = { estado: TP, filmes: FILMES, ir, lugares: LUG };

    window.tempoInit = function () {
        if (TP.d || TP.ped || !HIST.inited) return;
        TP.ped = fetch('data/tempo.json?v=' + encodeURIComponent(APP_VERSION.replace(/-.*/, ''))).then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
            .then(j => { if (!Array.isArray(j.aldeias) || !Array.isArray(j.assent)) throw new Error('formato'); TP.d = j; if (HIST.era >= 0) window.tempoFase(H_ERAS[HIST.era]); })
            .catch(() => { const b = $('#tp'); if (b) { b.hidden = false; b.innerHTML = '<p class="tp-ev is-in">O filme mês a mês não chegou. O mapa por fases continua funcionando. <button type="button" class="hist-tool" onclick="tempoInit()">Tentar de novo</button></p>'; } })
            .finally(() => { TP.ped = null; });
    };
    window.tempoInit();
})();
