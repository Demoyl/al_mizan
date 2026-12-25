/* Al-Mizan 4.6.0: a aba Capital em seis cenas 3D. O desenho das maquetes fica em js/capital-cenas.js. Só baixa a biblioteca (vendor/three) quando a aba abre.
   Os textos dos ensaios continuam em data/dados-base.js. Fontes e datas de cada número ficam em F. Sem WebGL, os números e os textos seguem na tela. */
(function () {
    'use strict';
    const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)], quieto = () => typeof motionOff === 'function' && motionOff();
    const V = '?v=' + encodeURIComponent(APP_VERSION.replace(/-.*/, '')), n1 = x => x.toLocaleString('pt-BR', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
    const VISTO = 'visto em 25/12/2026';
    const EXP = [[2015, 5761], [2016, 6552], [2017, 9374], [2018, 7596], [2019, 7299], [2020, 8552], [2021, 11433], [2022, 12546], [2023, 13073], [2024, 14795], [2025, 19222]];
    const CENAS = [
        { id: 'kurz', n: 'O portão', ar: 'العمل', tr: 'al-ʿamal, o trabalho', q: 'E quando o capital não precisa mais de tanta gente?', f: 'Cada boneco é 1 em cada 100 pessoas de Gaza que trabalham ou procuram trabalho.',
            op: [['0', 'Antes da guerra'], ['1', 'Fim de 2024']], le: v => v === '1' ? ['68 de 100', 'sem trabalho no 4º trimestre de 2024'] : ['45 de 100', 'sem trabalho no 3º trimestre de 2023'],
            x: 'A cena é um esquema; as porcentagens são reais. A taxa só conta quem está na força de trabalho: em Gaza ela também encolheu, então o quadro é pior do que o número. Ligar Kurz a Gaza é leitura do site, não dele. O ensaio mostra a posição dele.',
            s: [['PCBS, Dia do Trabalhador, 30/4/2026', 'https://pcbs.gov.ps/media/ruapsnvd/internationalworkersday2026e.pdf'], ['PCBS, Dia do Trabalhador, 2025', 'https://pcbs.gov.ps/portals/_pcbs/PressRelease/Press_En_InterWorkDay2025E.pdf']], l: ['economia', 'Ver o trabalho em gráficos'] },
        { id: 'meszaros', n: 'O depósito', ar: 'الإنتاج التدميري', tr: 'al-intāj at-tadmīrī, a produção destrutiva', q: 'Por que a arma é a mercadoria perfeita?', f: 'O Estado paga na encomenda. Parada ou usada, a peça já deu lucro. Se for usada, ele encomenda outra.',
            r: [0, 40, 1, 0], rn: 'Peças usadas', le: v => [`${40 + v} pagas`, v ? `${v} ${v === 1 ? 'usada' : 'usadas'}, e o depósito continua cheio` : 'nenhuma usada, tudo pago'],
            x: 'Esquema do argumento de Mészáros sobre a taxa de utilização decrescente. As 40 peças são um número inventado para a cena, não um dado.', s: [['Mészáros, Para além do capital, 1995 (ver o ensaio)', '']], l: ['peca', 'Ver as peças animadas'] },
        { id: 'harvey_roy', n: 'O cerco', ar: 'نزع الملكية', tr: 'nazʿ al-milkiyya, tirar a propriedade', q: 'Como se perde uma terra sem vender?', f: 'A Cisjordânia com o relevo de verdade. O vermelho é a Área C, sob controle israelense. Toque nos nomes.',
            op: [['0', 'Terra'], ['1', 'Construir'], ['2', 'Imposto']], le: v => [['mais de 60%', 'da Cisjordânia é Área C'], ['menos de 3 em 100', 'pedidos palestinos para construir na Área C foram aceitos, 2009 a 2016'], ['cerca de 68%', 'da receita da Autoridade Palestina passa pela mão de Israel, que não repassa nada desde maio de 2025']][+v],
            x: 'O relevo vem do GEBCO, com um ponto a cada 1,8 km, alisado entre os pontos, e a altura está exagerada 12 vezes. As áreas A, B e C e o Muro são da base do B’Tselem (Muro: 2016). Casinhas, Muro e papéis estão fora de escala para dar para ver. Papéis e moedas são desenho: 100 pedidos, 100 moedas.',
            s: [['OCHA, Área C, visão geral', 'https://www.ochaopt.org/sites/default/files/wb_thematic_2_0.pdf'], ['OCHA, licenças 2009 a 2016', 'https://www.ochaopt.org/sites/default/files/palestinians_at_risk_of_forcible_transfer.pdf'], ['MAS, receitas retidas, jan/2026', 'https://mas.ps/cached_uploads/download/2026/03/03/economic-update-jan-2026-eng-v2-1772537343.pdf'], ['Banco Mundial, retenção desde maio de 2025', 'https://www.worldbank.org/ps'], ['Áreas e Muro: B’Tselem', 'https://www.btselem.org/map'], ['Relevo: GEBCO', 'https://www.gebco.net/'], ['Mar Morto: © colaboradores do OpenStreetMap, ODbL', 'https://www.openstreetmap.org/copyright']], l: ['territorio', 'Ver as Áreas A, B e C no mapa'] },
        { id: 'loewenstein', n: 'O porto', ar: 'مختبر فلسطين', tr: 'mukhtabar Filasṭīn, laboratório Palestina', q: 'Quanto vale uma arma "testada em combate"?', f: 'Cada contêiner é US$ 1 bilhão em contratos de exportação militar assinados por Israel naquele ano.',
            r: [2015, 2025, 1, 2015], rn: 'Ano', le: v => { const e = EXP.find(x => x[0] === v); return [`US$ ${n1(e[1] / 1000)} bilhões`, `em contratos assinados em ${v}`]; },
            x: 'São contratos assinados, não entregas, em dólares de cada ano, sem descontar a inflação. A série segue o relatório de 2026 do ministério; jornais da época davam valores um pouco menores para 2019 a 2021, porque o ministério reviu a conta. O contêiner é só a medida: nem toda venda vai de navio.',
            s: [['Ministério da Defesa de Israel, 2/6/2026', 'https://mod.gov.il/en/press-releases/press-room/all-time-defense-export-record-israel-crosses-the-19-billion-threshold'], ['Ministério da Defesa, 2023', 'https://www.mod.gov.il/en/press-releases/press-room/for-the-third-consecutive-year-israel-sets-new-record-in-defense-exports-over-13-billion-in-2023'], ['Ministério da Defesa, 2022', 'https://www.mod.gov.il/en/press-releases/press-room/israel-sets-new-record-in-defense-exports-over-125-billion-in-2022'], ['Jerusalem Post, 2017 a 2021', 'https://www.jpost.com/israel-news/article-703910'], ['Jerusalem Post, 2015', 'https://m.jpost.com/israel-news/israel-exported-57-billion-dollars-of-defense-products-in-2015-450462'], ['Times of Israel, 2024 e 2025', 'https://timesofisrael.com/israeli-arms-sales-break-record-for-5th-year-in-row-reaching-19-2-billion-in-2025']], l: ['economia', 'Ver a economia no tempo'] },
        { id: 'gas', n: 'O fundo do mar', ar: 'غاز غزة', tr: 'ghāz Ghazza, o gás de Gaza', q: 'De quem é o gás embaixo desta água?', f: 'O fundo do mar de verdade, com a água transparente. Toque num campo.',
            op: [['0', 'Gaza Marine'], ['1', 'Leviatã'], ['2', 'Tamar']], le: v => [['Parado desde 2000', 'a cerca de 36 km de Gaza, em 603 m de água, nunca produziu'], ['Produzindo', 'cerca de 130 km a oeste de Haifa, operado pela Chevron'], ['Produzindo', 'cerca de 90 km a oeste de Haifa, operado pela Chevron']][+v],
            x: 'A profundidade está exagerada 22 vezes, e a altura da terra, 12. O contorno vermelho é a Faixa de Gaza. O ponto do Gaza Marine vem do Global Energy Monitor; nele, o mapa GEBCO marca perto de 340 m, e as fontes do poço falam em 603 m. Deixamos os dois números à vista. O vale do Jordão aparece plano porque o arquivo não traz terra abaixo do nível do mar. A posição do Tamar é aproximada. Os poços do desenho são muito maiores que os reais, e a boia só marca o lugar.',
            s: [['MEES, a descoberta, out/2000', 'https://archives.mees.com/issues/606/articles/24872'], ['Global Energy Monitor, Gaza Marine', 'https://www.gem.wiki/Gaza_Marine_Gas_Field_(Palestine)'], ['Relevo do fundo: GEBCO', 'https://www.gebco.net/']], l: ['mapa', 'Ver as rotas do gás'] },
        { id: 'urbicidio', n: 'A cidade', ar: 'تدمير المدينة', tr: 'tadmīr al-madīna, destruir a cidade', q: 'O que sobra quando se destrói uma cidade inteira?', f: 'Cada prédio é 1 em cada 100 construções da Faixa de Gaza.',
            op: [['0', 'Antes de outubro de 2023'], ['1', 'Junho de 2026']], le: v => v === '1' ? ['82 de 100', 'atingidas: 55 destruídas, 6 com dano grave, 21 com dano moderado ou possível'] : ['100 de pé', 'antes da guerra'],
            x: 'Contagem por satélite até 16/6/2026: 201.290 construções atingidas, 134.422 destruídas e 13.848 com dano grave. As partes de 100 são conta nossa, arredondadas. A cidade é um desenho, não um bairro real.',
            s: [['UNOSAT, citado pelo PCBS, out/2026', 'https://www.arabnews.pk/middle-east/israeli-forces-have-damaged-82-of-all-buildings-in-gaza-since-october-2023-pcbs-3003263'], ['UNOSAT, avaliação de out/2025, ONU', 'https://www.un.org/unispal/document/unosat-gaza-strip-damage-assessment-31oct25/']], l: ['territorio', 'Ver Gaza no tempo'] }
    ];
    let T, D, E, cena, atual = 0, valor = {}, raf = 0, ultimo = 0, visivel = true, falhou = false;

    // ---------- tela ----------
    function monta() {
        const c = $('#cap3'); if (!c || c._ok) return; c._ok = true;
        // cada cena aponta para o ensaio pela ordem em data/dados-base.js
        CENAS.forEach((k, i) => { k.i = i; valor[k.id] = k.r ? k.r[3] : '0'; });
        c.innerHTML = `<header class="cp-h"><h2>O capital em seis cenas <span lang="ar" dir="rtl">رأس المال</span></h2><p>Seis ideias para entender por que a guerra na Palestina também é economia. Escolha uma e mexa.</p></header>
            <div class="cp-abas" role="tablist" aria-label="Cenas">${CENAS.map((k, i) => `<button type="button" role="tab" id="cp-t${i}" aria-controls="cp-painel" data-cp="${i}"><b>${k.n}</b><span lang="ar" dir="rtl">${k.ar}</span></button>`).join('')}</div>
            <div class="cp-duo" id="cp-painel" role="tabpanel"><div class="cp-palco" tabindex="0" role="img"><div class="cp-rot"></div><div class="cp-info" role="status"></div><div class="cp-zoom" role="group" aria-label="Aproximar a maquete"><button type="button" data-zoom=".78" aria-label="Aproximar">+</button><button type="button" data-zoom="1.28" aria-label="Afastar">−</button></div><p class="cp-av" role="status">Montando a cena…</p></div><div class="cp-lado"></div></div>`;
        c.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const d = b.dataset; if (d.info || d.fi) explica(d.info && b.getAttribute('aria-expanded') !== 'true' ? b : null); if (d.zoom && E) { E.zoom = Math.max(.42, Math.min(1.15, E.zoom * d.zoom)); pede(); } if (d.cp) abre(+d.cp); if (d.v !== undefined) poe(d.v); if (d.ensaio) openCapitalPillarModal(+d.ensaio); if (d.vai) { if (d.vai === 'peca') { const f = $('#sec-capital .pc-faixa'); if (f) f.scrollIntoView({ behavior: quieto() ? 'auto' : 'smooth' }); } else switchTab(d.vai); } });
        c.addEventListener('input', e => { if (e.target.id === 'cp-r') poe(+e.target.value); });
        $('.cp-abas', c).addEventListener('keydown', e => { const p = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!p) return; e.preventDefault(); abre((atual + p + 6) % 6); $(`#cp-t${atual}`).focus(); });
        gira($('.cp-palco', c)); new IntersectionObserver(x => { visivel = x[0].isIntersecting; if (visivel) pede(); }).observe($('.cp-palco', c)); new ResizeObserver(() => { if (E) { E.mede(); pede(); } }).observe($('.cp-palco', c));
        empresas(); abre(0); baixa();
    }
    function abre(i) {
        atual = i; const k = CENAS[i], v = valor[k.id]; $$('#cap3 [data-cp]').forEach((b, j) => { b.setAttribute('aria-selected', j === i); b.tabIndex = j === i ? 0 : -1; if (j === i) { const p = b.parentElement; p.scrollTo({ left: b.offsetLeft - p.clientWidth / 2 + b.offsetWidth / 2, behavior: quieto() ? 'auto' : 'smooth' }); } }); $('#cp-painel').setAttribute('aria-labelledby', 'cp-t' + i);
        $('.cp-lado').innerHTML = `<h3>${k.q}</h3><p class="cp-tr">${k.tr}</p><p>${k.f}</p>${k.op ? `<div class="cp-op" role="group" aria-label="Mudar a cena">${k.op.map(o => `<button type="button" data-v="${o[0]}" aria-pressed="${o[0] === v}">${o[1]}</button>`).join('')}</div>` : `<label class="cp-reg"><span>${k.rn}</span><input type="range" id="cp-r" min="${k.r[0]}" max="${k.r[1]}" step="${k.r[2]}" value="${v}"></label>`}<p class="cp-le" aria-live="polite"></p><div class="cp-ac"><button type="button" class="is-m" data-ensaio="${i}">Ler o ensaio</button><button type="button" data-vai="${k.l[0]}">${k.l[1]}</button></div><details><summary>Como sabemos</summary><p>${k.x}</p><ul>${k.s.map(s => `<li>${s[1] ? `<a href="${s[1]}" target="_blank" rel="noopener noreferrer">${s[0]} ↗</a>` : s[0]}</li>`).join('')}</ul><p>Fontes: ${VISTO}.</p></details>`;
        leitura(); if (E) palco();
    }
    // tocar num nome da maquete conta o que é aquela parte
    function explica(b) { const i = $('.cp-info'); $$('.cp-pino').forEach(x => x.setAttribute('aria-expanded', x === b)); i.innerHTML = b ? `<b>${esc(b.textContent)}</b><p>${esc(b.dataset.info)}</p><button type="button" data-fi="1" aria-label="Fechar explicação">×</button>` : '';  if (E && cena && cena.rot) { const r = b && cena.rot.find(x => x.el === b); if (r) { E.foco = r.p; E.zoom = Math.min(E.zoom, .62); } else if (E.foco) { E.foco = null; E.zoom = 1; } pede(); } }
    function leitura() { const k = CENAS[atual], l = k.le(valor[k.id]); $('.cp-le').innerHTML = `<b>${l[0]}</b><span>${l[1]}</span>`; $('.cp-palco').setAttribute('aria-label', `Cena em 3D: ${k.n}. ${l[0]}, ${l[1]}.`); const r = $('#cp-r'); if (r) r.setAttribute('aria-valuetext', `${valor[k.id]}: ${l[0]}`); }
    function poe(v) { const k = CENAS[atual]; if (valor[k.id] === v) return; valor[k.id] = v; $$('.cp-op button').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === v)); leitura(); explica(null); if (cena) { cena.poe(v, quieto() ? 0 : 1); pede(); } }
    function empresas() {
        const g = $('#cp-emp'); if (!g) return; const L = CORPORATE_STOCKS_DB, nome = c => c.name.replace(/\s*\([^)]*\)/g, '');
        g.innerHTML = `<div class="cp-nomes" role="group" aria-label="Escolha uma empresa">${L.map((c, i) => `<button type="button" data-e="${i}" aria-pressed="${!i}">${esc(nome(c))}</button>`).join('')}</div><div class="cp-ficha" aria-live="polite"></div>`;
        const f = i => { const c = L[i]; $('.cp-ficha', g).innerHTML = `<h4>${esc(c.name)}</h4><p class="cp-tr">${esc(c.sector)}</p><p>${esc(c.details)}</p><p><b>Contratos:</b> ${esc(c.backlog)}</p><p><b>Quem investe:</b> ${esc(c.funds)}</p><p class="cp-selo">${c.verified ? esc(c.verified) : 'Acionistas e valores mudam: confira no relatório da empresa.'}</p><div class="cp-ac"><a href="${safeUrl(c.quoteUrl)}" target="_blank" rel="noopener noreferrer">Cotação ao vivo ↗</a><button type="button" data-ab="${i}">Abrir a ficha completa</button></div>`; }; f(0);
        g.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.ab) openCorporateModal(+b.dataset.ab); if (b.dataset.e) { $$('[data-e]', g).forEach(x => x.setAttribute('aria-pressed', x === b)); f(+b.dataset.e); } });
    }

    // ---------- 3D ----------
    function baixa() {
        const av = t => { const a = $('.cp-av'); if (a) { a.innerHTML = t; a.hidden = !t; } }, pega = (tem, src) => new Promise((ok, no) => { if (tem()) return ok(); const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = no; document.body.appendChild(s); }), dado = n => fetch('data/' + n + V).then(r => { if (!r.ok) throw 0; return r.json(); });
        Promise.all([pega(() => window.THREE, 'vendor/three/three-0.188.0.min.js'), pega(() => window.CAP3_CENAS, 'js/capital-cenas.js' + V), dado('capital.json'), dado('capital-terra.json')]).then(([, , d, t]) => { T = window.THREE; D = d; D.terra = t; E = estudio($('.cp-palco')); FAZ = CAP3_CENAS({ T, D, bando, rot, acaso, suave, PAL, EXP, pede }); av(''); palco(); }).catch(() => { falhou = true; av('A cena em 3D não abriu neste aparelho. Os números e os textos ao lado funcionam do mesmo jeito.'); });
    }
    const PAL = { ouro: '#e0a94b', azul: '#5b7fb0', barro: '#b5573c', areia: '#d8c49c', pedra: '#c9b48c', verde: '#7d9a5b', noite: '#22304f', aco: '#7e8a99', osso: '#efe4cb' };
    function estudio(el) {
        const R = new T.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' }); R.toneMapping = T.NeutralToneMapping; R.shadowMap.enabled = true; R.shadowMap.type = T.PCFShadowMap; R.domElement.setAttribute('aria-hidden', 'true'); el.prepend(R.domElement);
        R.domElement.addEventListener('webglcontextlost', e => { e.preventDefault(); }); R.domElement.addEventListener('webglcontextrestored', () => { palco(); });
        const S = new T.Scene(), pm = new T.PMREMGenerator(R), env = pm.fromScene(new T.RoomEnvironment(), .04); S.environment = env.texture; S.environmentIntensity = .55; pm.dispose();
        const C = new T.PerspectiveCamera(32, 1.5, .1, 80), sol = new T.DirectionalLight('#ffe8c4', 2.5); sol.position.set(-5, 8, 4.5); sol.castShadow = true; sol.shadow.mapSize.set(2048, 2048); Object.assign(sol.shadow.camera, { left: -6, right: 6, top: 6, bottom: -6, near: 1, far: 22 }); sol.shadow.camera.updateProjectionMatrix(); sol.shadow.radius = 4; sol.shadow.bias = -.0004; sol.shadow.normalBias = .025; S.add(sol);
        const o = { R, S, C, az: 0, el: 0, zoom: 1, mede() { const w = el.clientWidth, h = el.clientHeight; if (!w || !h) return; R.setPixelRatio(Math.min(1.75, devicePixelRatio || 1)); R.setSize(w, h, true); C.aspect = w / h; C.updateProjectionMatrix(); } }; o.mede(); return o;
    }
    const solta = o => o.traverse(m => { if (m.geometry) m.geometry.dispose(); [].concat(m.material || []).forEach(k => { if (k.map) k.map.dispose(); k.dispose(); }); if (m.isInstancedMesh) m.dispose(); });
    const mat = (cor, o) => new T.MeshStandardMaterial(Object.assign({ color: cor, roughness: .8 }, o)), acaso = s => () => (s = s * 16807 % 2147483647) / 2147483647, suave = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    const caixa = (w, h, d, r) => new T.RoundedBoxGeometry(w, h, d, 2, r === undefined ? Math.min(w, h, d) * .12 : r);
    const torno = (p, n) => new T.LatheGeometry(p.map(q => new T.Vector2(q[0], q[1])), n || 20);
    // muitas peças iguais, cada uma com o seu caminho: x y z, giros e tamanho
    function bando(G, geo, m, n, ini) {
        const I = new T.InstancedMesh(geo, m, n), a = new Float32Array(n * 9), b = new Float32Array(n * 9), at = new Float32Array(n * 9), t0 = new Float32Array(n), du = new Float32Array(n), pu = new Float32Array(n), M = new T.Matrix4(), q = new T.Quaternion(), eu = new T.Euler(), P = new T.Vector3(), Z = new T.Vector3(); I.castShadow = I.receiveShadow = true; I.frustumCulled = false; G.add(I);
        const grava = i => { const k = i * 9; P.set(at[k], at[k + 1], at[k + 2]); q.setFromEuler(eu.set(at[k + 3], at[k + 4], at[k + 5])); Z.set(Math.max(1e-4, at[k + 6]), Math.max(1e-4, at[k + 7]), Math.max(1e-4, at[k + 8])); I.setMatrixAt(i, M.compose(P, q, Z)); };
        const cheio = o => [o.x || 0, o.y || 0, o.z || 0, o.rx || 0, o.ry || 0, o.rz || 0, o.sx === undefined ? o.s === undefined ? 1 : o.s : o.sx, o.sy === undefined ? o.s === undefined ? 1 : o.s : o.sy, o.sz === undefined ? o.s === undefined ? 1 : o.s : o.sz];
        for (let i = 0; i < n; i++) { const c = cheio(ini(i)); for (let k = 0; k < 9; k++) a[i * 9 + k] = b[i * 9 + k] = at[i * 9 + k] = c[k]; grava(i); } let anda = false; const cor = new T.Color(), cf = [], cd = [];
        const B = { I, cor(i, c, ja) { cor.set(c); if (ja || !cd[i]) { cf[i] = cor.clone(); cd[i] = cor.clone(); I.setColorAt(i, cor); } else { cf[i] = (cd[i] || cor).clone(); cd[i] = cor.clone(); } if (I.instanceColor) I.instanceColor.needsUpdate = true; },
            vai(i, o, es, d, pulo) { const c = cheio(o); for (let k = 0; k < 9; k++) { a[i * 9 + k] = at[i * 9 + k]; b[i * 9 + k] = c[k]; } t0[i] = performance.now() + (es || 0); du[i] = d === undefined ? 900 : d; pu[i] = pulo || 0; anda = true; },
            passo(t) { if (!anda) return false; anda = false; for (let i = 0; i < n; i++) { if (du[i] < 0) continue; const u = du[i] ? Math.max(0, Math.min(1, (t - t0[i]) / du[i])) : 1, e = suave(u), k = i * 9; for (let j = 0; j < 9; j++) at[k + j] = a[k + j] + (b[k + j] - a[k + j]) * e; if (pu[i]) at[k + 1] += Math.sin(Math.PI * u) * pu[i]; grava(i); if (cd[i]) { I.setColorAt(i, cor.copy(cf[i]).lerp(cd[i], e)); if (u >= 1) cf[i] = cd[i].clone(); } if (u < 1) anda = true; else du[i] = -1; } I.instanceMatrix.needsUpdate = true; if (I.instanceColor) I.instanceColor.needsUpdate = true; return anda; } };
        return B;
    }
    const bloco = (G, w, h, d, cor, x, y, z, o) => { const m = new T.Mesh(caixa(w, h, d, o && o.r), o && o.m || mat(cor)); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; G.add(m); return m; };
    const base = (G, w, d, cor) => bloco(G, w, .34, d, cor, 0, -.17, 0, { r: .1 });

    function palco() {
        if (!E || !T) return; if (cena) { E.S.remove(cena.G); solta(cena.G); } const G = new T.Group(); E.S.add(G); $('.cp-rot').innerHTML = ''; explica(null); E.az = E.el = 0; E.zoom = E.z = 1; E.foco = null; E.alvo = null; E.ent = quieto() ? 1 : 0; ultimo = 0;
        cena = FAZ[CENAS[atual].id](G); cena.G = G; cena.poe(valor[CENAS[atual].id], 0); $('.cp-palco').dataset.cena = CENAS[atual].id; pede();
    }
    function pede() { if (!raf && E && cena) raf = requestAnimationFrame(quadro); }
    const vp = { v: null };
    function quadro(t) {
        raf = 0; if (!E || !cena || !visivel || !$('#sec-capital').classList.contains('active')) { ultimo = 0; return; }
        const dt = ultimo ? Math.min(60, t - ultimo) : 16; ultimo = t; let vivo = false; (cena.B || []).forEach(b => { if (b.passo(performance.now())) vivo = true; }); if (cena.passo && !quieto() && cena.passo(t, dt)) vivo = true;
        if (E.ent < 1) { E.ent = Math.min(1, E.ent + dt / 1300); vivo = true; } const e = suave(E.ent), c = cena.cam, asp = E.C.aspect, r = E.z * c.r * (asp < c.asp ? c.asp / asp : 1) * (1 + (1 - e) * .28), az = c.az + E.az - (1 - e) * .5, el = Math.max(.12, Math.min(1.35, c.el + E.el + (1 - e) * .12));
        const f = E.foco, q = quieto() ? 1 : Math.min(1, dt * .0055), P = E.alvo = E.alvo || [...c.p]; for (let i = 0; i < 3; i++) { const d = (f ? f[i] * .85 + c.p[i] * .15 : c.p[i]) - P[i]; P[i] += d * q; if (Math.abs(d) > .004) vivo = true; } if (Math.abs(E.zoom - E.z) > .002) { E.z += (E.zoom - E.z) * q; vivo = true; }
        const w0 = E.R.domElement.clientWidth, h0 = E.R.domElement.clientHeight, inf = $('.cp-info'), so = inf.childElementCount ? inf.offsetHeight / 2 : 0; E.so = E.so || 0; if (Math.abs(so - E.so) > .5) { E.so += (so - E.so) * q; vivo = true; } if (E.so > .5) E.C.setViewOffset(w0, h0, 0, E.so, w0, h0); else E.C.clearViewOffset();
        E.C.position.set(P[0] + Math.sin(az) * Math.cos(el) * r, P[1] + Math.sin(el) * r, P[2] + Math.cos(az) * Math.cos(el) * r); E.C.lookAt(...P); E.R.render(E.S, E.C); rotulos(); if (vivo) pede(); else ultimo = 0;
    }
    // os rótulos acompanham a cena e sobem quando um cairia em cima do outro
    function rotulos() {
        if (!cena.rot) return; const w = E.R.domElement.clientWidth, h = E.R.domElement.clientHeight, L = []; vp.v = vp.v || new T.Vector3();
        cena.rot.forEach(r => { if (r.el.hidden) return; vp.v.set(...r.p).project(E.C); const a = r.el.offsetWidth, m = a / 2 + 6; L.push({ r, a, h: r.el.offsetHeight, x: Math.max(m, Math.min(w - m, (vp.v.x + 1) / 2 * w)), y: Math.max(34, (1 - vp.v.y) / 2 * h) }); });
        L.sort((a, b) => b.y - a.y); L.forEach((q, i) => { for (let v = 0; v < 6; v++) { const o = L.slice(0, i).find(k => Math.abs(k.x - q.x) < (k.a + q.a) / 2 + 3 && Math.abs(k.y - q.y) < (k.h + q.h) / 2 + 2); if (!o) break; q.y = o.y - o.h - 3; } q.r.el.style.transform = `translate(-50%,-100%) translate(${q.x.toFixed(1)}px,${Math.max(q.h + 2, q.y).toFixed(1)}px)`; });
    }
    const rot = (t, p, v, info) => { const e = document.createElement(v === undefined && !info ? 'span' : 'button'); e.innerHTML = t; if (e.type) e.type = 'button'; if (v !== undefined) e.dataset.v = v; if (info) { e.dataset.info = info; e.className = 'cp-pino'; e.setAttribute('aria-expanded', false); } $('.cp-rot').appendChild(e); return { el: e, p }; };
    function gira(el) {
        let d = null; el.addEventListener('pointerdown', e => { if (e.target.closest('button') || !E) return; d = [e.clientX, e.clientY, E.az, E.el]; el.setPointerCapture(e.pointerId); }); el.addEventListener('pointermove', e => { if (!d) return; E.az = Math.max(-1.1, Math.min(1.1, d[2] - (e.clientX - d[0]) * .006)); E.el = Math.max(-.35, Math.min(.6, d[3] + (e.clientY - d[1]) * .004)); pede(); }); ['pointerup', 'pointercancel'].forEach(n => el.addEventListener(n, () => { d = null; }));
        el.addEventListener('keydown', e => { const p = { ArrowLeft: [-.12, 0], ArrowRight: [.12, 0], ArrowUp: [0, .08], ArrowDown: [0, -.08] }[e.key]; if (!p || !E || e.target !== el) return; e.preventDefault(); E.az = Math.max(-1.1, Math.min(1.1, E.az + p[0])); E.el = Math.max(-.35, Math.min(.6, E.el + p[1])); pede(); });
    }
    let FAZ = null;
    window.capitalInit = () => { monta(); setTimeout(pede, 60); };
    window.CAP3 = { CENAS, get E() { return E; }, get cena() { return cena; }, get falhou() { return falhou; }, abre, poe, pede };
})();
