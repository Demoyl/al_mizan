// Al-Mizan: Soberania vertical da Cisjordânia (corte esquemático em três faixas). 3.11.0-teste.
// Carregado sob demanda por svCarregar() (navegacao.js) quando a seção #sv chega perto da tela no Atlas.
// Regras de conteúdo: só fatos com fonte e data; nada de fronteiras de Áreas A/B/C ou de aquíferos desenhadas
// como se fossem reais (não há polígonos com licença aberta). O desenho é um esquema com a altura exagerada.
// Interação por delegação de eventos (sem onclick nos templates); todo texto passa por esc() e todo link por svUrl().
(function () {
    'use strict';
    if (window.SV && window.SV.ok) { return; }

    const ACESSO = '18 dez. 2026';          // data de acesso das fontes (pesquisa-lista-dados.md, 18/12/2026)

    // ----- fontes (ABNT curta) -----
    const F = {
        oslo: { autor: 'ISRAEL; ORGANIZAÇÃO PARA A LIBERTAÇÃO DA PALESTINA', titulo: 'Israeli-Palestinian Interim Agreement on the West Bank and the Gaza Strip (Oslo II)', resto: 'Washington, DC, 28 set. 1995. Texto publicado pelo Departamento de Assuntos de Negociação da OLP.', u: 'https://www.nad.ps/en/node/4011', curta: 'Acordo Interino (Oslo II)', data: '1995' },
        oslo40: { autor: 'ISRAEL; ORGANIZAÇÃO PARA A LIBERTAÇÃO DA PALESTINA', titulo: 'Israeli-Palestinian Interim Agreement on the West Bank and the Gaza Strip (Oslo II)', resto: 'Washington, DC, 28 set. 1995. Anexo III, Artigo 40, e Apêndice 10 (dados dos aquíferos).', u: 'https://www.nad.ps/en/node/4011', curta: 'Oslo II, Anexo III, Art. 40', data: '1995' },
        bmTel: { autor: 'BANCO MUNDIAL', titulo: '', resto: '[Comunicado de imprensa sobre os estudos de água e de frequências de telecomunicação]. Washington, DC, 20 abr. 2009. Republicado pela UNISPAL.', u: 'https://www.un.org/unispal/?p=208768', curta: 'Banco Mundial, comunicado', data: '20/04/2009' },
        ocha: { autor: 'ESCRITÓRIO DAS NAÇÕES UNIDAS PARA A COORDENAÇÃO DE ASSUNTOS HUMANITÁRIOS (OCHA)', titulo: 'Area C', resto: 'Jerusalém: OCHA oPt, [s.d.].', u: 'https://www.ochaopt.org/content/area-c', curta: 'OCHA, “Area C”', data: 'página atual, acesso em 18/12/2026' },
        alj: { autor: 'AL JAZEERA', titulo: 'What are Areas A, B and C of the occupied West Bank?', resto: 'Doha, 11 set. 2019.', u: 'https://www.aljazeera.com/news/2019/9/11/what-are-areas-a-b-and-c-of-the-occupied-west-bank', curta: 'Al Jazeera', data: '11/09/2019' },
        wiki: { autor: 'WIKIPEDIA', titulo: 'West Bank areas in the Oslo II Accord', resto: 'San Francisco: Wikimedia Foundation, 2026. Verbete apoiado em B’Tselem e OCHA.', u: 'https://en.wikipedia.org/wiki/West_Bank_areas_in_the_Oslo_II_Accord', curta: 'Wikipédia (B’Tselem e OCHA)', data: 'consulta de dez/2026' },
        escwa: { autor: 'UN-ESCWA; BGR', titulo: 'Inventory of Shared Water Resources in Western Asia', resto: 'Beirute: ONU-ESCWA, 2013. Cap. 19: Western Aquifer Basin.', u: 'https://geoportal.un.org/arcgis/sharing/rest/content/items/fd6310b80a5c49c68524476cd6be7c74/data', curta: 'ONU-ESCWA e BGR, inventário', data: '2013' },
        bm09: { autor: 'BANCO MUNDIAL', titulo: 'Assessment of Restrictions on Palestinian Water Sector Development', resto: 'Washington, DC: Banco Mundial, 2009. DOI 10.1596/3056. Licença CC BY 3.0 IGO.', u: 'https://openknowledge.worldbank.org/handle/10986/3056', curta: 'Banco Mundial', data: '2009' }
    };

    // ----- as três faixas -----
    const FAIXAS = [
        {
            id: 'ceu', nome: 'Espaço aéreo e espectro', ar: 'السماء', arTr: 'as-samāʾ, o céu',
            gancho: 'O céu e as ondas de rádio acima das cidades.',
            acordo: [
                { t: 'Pelo Acordo Interino de 1995 (Oslo II), o espaço aéreo da Cisjordânia ficou sob controle israelense.', f: 'oslo' },
                { t: 'O mesmo acordo trata das telecomunicações e do uso das frequências de rádio e telefone. Ainda não conferimos o artigo exato, por isso ele não é citado aqui.', f: 'oslo' }
            ],
            doc: [
                { t: 'Em 2009, ao lado do estudo sobre a água, o Banco Mundial anunciou um relatório sobre frequências de telecomunicação.', f: 'bmTel' }
            ],
            nums: [],
            semNum: 'Esta faixa não tem número: o acordo trata do tema em texto, e não achamos uma medida aberta e conferida.',
            fontes: ['oslo', 'bmTel'],
            pergunta: 'Um governo pode cuidar de escolas e ruas sem decidir sobre o céu acima delas nem sobre as ondas que levam o sinal do celular. Até onde vai uma autonomia assim?'
        },
        {
            id: 'sup', nome: 'Superfície: Áreas A, B e C', ar: 'الأرض', arTr: 'al-arḍ, a terra',
            gancho: 'Mais de 60% do território é Área C.',
            acordo: [
                { t: 'Oslo II dividiu a Cisjordânia em três áreas. Na A, a Autoridade Palestina tem o controle civil e o da segurança. Na B, tem só o civil, e a segurança fica com Israel. Na C, Israel controla tudo, inclusive o planejamento e as licenças de construção.', f: 'oslo' }
            ],
            doc: [
                { t: 'Segundo a OCHA, “mais de 60% da Cisjordânia é considerada Área C”.', orig: 'Over 60 per cent of the West Bank is considered Area C', f: 'ocha' }
            ],
            nums: [
                { k: 'A', v: 'cerca de 18%', p: 18, l: 'Área A: controle civil e de segurança palestino', f: 'alj', d: 'desde 2000' },
                { k: 'B', v: 'cerca de 22%', p: 22, l: 'Área B: civil palestino, segurança israelense', f: 'wiki', d: 'desde 2000' },
                { k: 'C', v: 'mais de 60%', p: 60, l: 'Área C: controle israelense civil e de segurança', f: 'ocha', d: 'desde 2000' }
            ],
            barra: true,
            cmp: {
                rot: 'Comparar 1995 e 2000',
                titulo: 'Área A: o que o acordo previa na primeira fase e o que vale desde 2000',
                a: { rot: 'No acordo, em 1995 (primeira fase)', v: 'cerca de 3%', p: 3 },
                b: { rot: 'Desde 2000, depois das retiradas de 1998 a 2000', v: 'cerca de 18%', p: 18 },
                f: 'alj',
                nota: 'Para 1995 só temos com fonte o número da Área A; por isso as outras áreas não aparecem nesta comparação.'
            },
            fontes: ['oslo', 'ocha', 'alj', 'wiki'],
            pergunta: 'A Área A reúne as cidades e a menor parte da terra. O que muda quando quem decide onde se pode construir não é quem mora no lugar?'
        },
        {
            id: 'sub', nome: 'Subsolo: a água', ar: 'الماء', arTr: 'al-māʾ, a água',
            gancho: 'O Aquífero da Montanha e suas três bacias.',
            acordo: [
                { t: 'A água está no Artigo 40 do Anexo III de Oslo II. Ali, os dois lados estimam as necessidades futuras dos palestinos da Cisjordânia em 70 a 80 milhões de metros cúbicos por ano.', f: 'oslo40' },
                { t: 'O acordo trata o Aquífero da Montanha em três bacias: Ocidental, Nordeste e Oriental.', f: 'oslo40' }
            ],
            doc: [
                { t: 'Sobre a Bacia Ocidental, o inventário da ONU-ESCWA e da BGR diz que Israel controla 100% dela e extrai 94% da água, enquanto os palestinos extraem 6%.', orig: 'controls 100% of the aquifer and abstracts 94% of its water, while Palestinians abstract only 6%', f: 'escwa' },
                { t: 'O Banco Mundial avaliou as restrições ao desenvolvimento do setor de água palestino num estudo aberto, que pode ser lido e reutilizado com crédito.', f: 'bm09' }
            ],
            nums: [
                { k: 'mcm', v: '70 a 80 milhões de m³ por ano', l: 'necessidades futuras palestinas na Cisjordânia, estimadas no acordo', f: 'oslo40', d: '1995' },
                { k: 'oeste', v: '94% e 6%', l: 'extração da Bacia Ocidental: Israel e palestinos', f: 'escwa', d: '2013', split: [94, 6] }
            ],
            bacias: ['Ocidental', 'Nordeste', 'Oriental'],
            semCmp: 'Não há comparação nesta faixa: para a água, ainda não temos com fonte aberta conferida o volume que os palestinos usam hoje, para pôr ao lado dos 70 a 80 milhões de m³ do acordo.',
            fontes: ['oslo40', 'escwa', 'bm09'],
            pergunta: 'A chuva cai nas colinas da Cisjordânia e se infiltra no calcário. Ter a terra em cima garante decidir sobre a água embaixo?'
        }
    ];

    const SV = window.SV = { ok: false, aberta: null, cmp: false, var: null, modo: '3d', falha: false };

    function e(v) { return typeof esc === 'function' ? esc(v) : String(v == null ? '' : v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
    function svUrl(u) { const s = String(u || ''); return /^https:\/\//i.test(s) ? (typeof safeUrl === 'function' ? safeUrl(s) : e(s)) : '#'; }
    function fonteCurta(k) { const f = F[k]; return f ? `${f.curta}, ${f.data}` : ''; }
    function abnt(k) {
        const f = F[k]; if (!f) return '';
        return `${e(f.autor)}.${f.titulo ? ' <i>' + e(f.titulo) + '</i>' + (/[?!]$/.test(f.titulo) ? '' : '.') : ''} ${e(f.resto)} Disponível em: <a href="${svUrl(f.u)}" target="_blank" rel="noopener noreferrer">${e(f.u)}<span class="sv-sr"> (abre em nova aba)</span></a>. Acesso em: ${e(ACESSO)}.`;
    }

    // ----- desenho: corte geográfico oeste → leste (SVG decorativo, aria-hidden; a informação está nos cartões) -----
    // Perfil composto Mediterrâneo → planície costeira → Linha Verde → Ramallah → Jericó → Rio Jordão, cerca de 85 km.
    // Altitudes de referência: planície 0–100 m; montanhas centrais 800–1.000 m (Tall Asur ≈ 1.016 m);
    // Vale do Jordão −250 a −400 m. Geologia esquemática do Aquífero da Montanha: calcário e dolomito do Grupo Judeia
    // num anticlinal que aflora na dorsal (recarga pela chuva), coberto por giz a oeste (parte confinada, fluxo para a
    // planície costeira) e com cerca de 600 a 750 m de espessura (Yechieli et al., 2009), rebaixado por falhas no Rift a leste (fluxo para o Vale do Jordão). A Bacia Nordeste corre
    // para o norte, fora do plano do corte. Proporções relativas fiéis; vertical exagerada (o fator vai no desenho).
    const KM0 = -5, KM1 = 88;
    const PERFIL = [[-5, -30], [-1, -12], [0.6, 0], [4, 20], [10, 35], [18, 55], [24, 85], [28, 140], [31, 220], [35, 330], [39, 470], [43, 620], [46.5, 750], [49.5, 850], [51.5, 905], [53, 872], [54.5, 925], [56, 1016], [58, 965], [61, 820], [64, 600], [67, 350], [70, 100], [73, -120], [76, -240], [80, -300], [83, -350], [84.2, -370], [84.6, -394], [85.2, -394], [85.6, -372], [88, -335]];
    const FALHA1 = 71.2, FALHA2 = 75;
    const VAR = {
        d: { W: 1200, H: 640, x0: 50, x1: 1190, ex: 20, topo: 158, k: 1, ko: 1.45, fs: 12.5, st: 0.5 },
        m: { W: 400, H: 505, x0: 40, x1: 398, ex: 40, topo: 122, k: 0.62, ko: 0.86, fs: 11.5, st: 0.75 }
    };
    // interpolação cúbica monótona (Fritsch–Carlson): o relevo passa pelos pontos sem ondular além deles
    function curva(pts) {
        const n = pts.length, xs = pts.map(p => p[0]), ys = pts.map(p => p[1]), d = [], m = new Array(n);
        for (let i = 0; i < n - 1; i++) d.push((ys[i + 1] - ys[i]) / (xs[i + 1] - xs[i]));
        m[0] = d[0]; m[n - 1] = d[n - 2];
        for (let i = 1; i < n - 1; i++) m[i] = d[i - 1] * d[i] <= 0 ? 0 : (d[i - 1] + d[i]) / 2;
        for (let i = 0; i < n - 1; i++) {
            if (d[i] === 0) { m[i] = 0; m[i + 1] = 0; continue; }
            const a = m[i] / d[i], b = m[i + 1] / d[i], h = a * a + b * b;
            if (h > 9) { const t = 3 / Math.sqrt(h); m[i] = t * a * d[i]; m[i + 1] = t * b * d[i]; }
        }
        return x => {
            if (x <= xs[0]) return ys[0];
            if (x >= xs[n - 1]) return ys[n - 1];
            let i = 0; while (x > xs[i + 1]) i++;
            const h = xs[i + 1] - xs[i], t = (x - xs[i]) / h, t2 = t * t, t3 = t2 * t;
            return (2 * t3 - 3 * t2 + 1) * ys[i] + (t3 - 2 * t2 + t) * h * m[i] + (-2 * t3 + 3 * t2) * ys[i + 1] + (t3 - t2) * h * m[i + 1];
        };
    }
    const chao = curva(PERFIL);
    const tjO = curva([[-5, -860], [0, -800], [10, -650], [18, -470], [24, -280], [28, -90], [31, 90], [34, 250], [37, 560], [44, 1300], [56, 1500], [62, 1150], [64, 570], [67, 250], [70, -10], [71.2, -70]]);
    const bjO = curva([[-5, -1560], [0, -1500], [10, -1350], [18, -1170], [24, -980], [31, -610], [37, -250], [44, 0], [50, 170], [56, 250], [62, 110], [66, -200], [71.2, -760]]);
    const tjM = curva([[71.2, -620], [75, -720]]), tjE = curva([[75, -1180], [88, -1300]]);
    const nivel = curva([[20, 180], [34, 190], [42, 300], [50, 420], [56, 455], [62, 380], [68, 110], [71.2, -150]]);
    const topoJ = x => Math.min(chao(x), x < FALHA1 ? tjO(x) : x < FALHA2 ? tjM(x) : tjE(x));
    const baseJ = x => x < FALHA1 ? bjO(x) : x < FALHA2 ? tjM(x) - 850 : tjE(x) - 850;
    const topoAgua = x => x < FALHA1 ? Math.min(topoJ(x), nivel(x)) : topoJ(x);
    const QUEBRAS = PERFIL.map(p => p[0]).concat([FALHA1, FALHA2]);
    const CACHE = {};
    // o mesmo perfil serve à maquete em 3D (js/soberania-3d.js)
    window.SV_GEO = { chao, topoJ, baseJ, topoAgua, nivel, KM0, KM1, FALHA1, FALHA2 };

    function desenho(vk) {
        if (CACHE[vk]) return CACHE[vk];
        const G = VAR[vk], W = G.W, H = G.H, k = G.k, ko = G.ko, fs = G.fs, P = 'sv' + vk;
        const sx = (G.x1 - G.x0) / (KM1 - KM0), sy = G.ex * sx / 1000, y0 = G.topo + 1016 * sy;
        const kmA = KM0 - G.x0 / sx, kmB = KM1 + (W - G.x1) / sx;
        const r1 = v => Math.round(v * 10) / 10;
        const X = km => r1(G.x0 + (km - KM0) * sx);
        const Y = m => r1(y0 - m * sy);
        const yc = km => Y(chao(km));
        const cl = v => Math.max(-2, Math.min(H + 2, v));
        function amostras(a, b) {
            const o = [];
            for (let x = a; x < b; x += G.st) o.push(x);
            QUEBRAS.forEach(q => { if (q > a && q < b) o.push(q, q - 0.01, q + 0.01); });
            o.push(b);
            return o.sort((p, q) => p - q);
        }
        // f devolve altitude (m); dy desloca em unidades do desenho
        const linha = (f, a, b, dy) => amostras(a, b).map(x => X(x) + ',' + r1(cl(Y(f(x)) + (dy || 0))));
        const faixa = (fT, fB, a, b, dyT, dyB) => 'M' + linha(fT, a, b, dyT).join(' L') + ' L' + linha(fB, a, b, dyB).reverse().join(' L') + ' Z';
        const fundo = () => -1e6;
        const t = (x, y, s, cls, anc) => `<text x="${r1(x)}" y="${r1(y)}" class="sv-t${cls ? ' ' + cls : ''}"${anc ? ` text-anchor="${anc}"` : ''}>${e(s)}</text>`;

        // ---------- céu ----------
        let ceu = `<rect width="${W}" height="${H}" fill="url(#${P}-ceu)"/>`;
        ceu += `<g class="sv-estrelas">${[[.05, .05], [.13, .16], [.22, .07], [.31, .19], [.43, .04], [.58, .11], [.69, .05], [.8, .17], [.9, .08], [.96, .2]].map(([a, b]) => `<circle cx="${r1(a * W)}" cy="${r1(b * G.topo)}" r="${r1(1.1 * Math.max(k, .8))}"/>`).join('')}</g>`;
        // faixa do espaço aéreo sobre a Cisjordânia (da Linha Verde ao Jordão)
        const ax1 = X(31), ax2 = X(85.4), atop = r1(34 * k + 8);
        ceu += `<path class="sv-espaco" d="M${ax1},${atop} L${ax2},${atop} L${linha(chao, 31, 85.4).reverse().join(' L')} Z" fill="url(#${P}-hach)"/>`;
        ceu += `<path class="sv-espaco-teto" d="M${ax1},${r1(atop + 9 * k)} V${atop} H${ax2} V${r1(atop + 9 * k)}"/>`;
        ceu += t((ax1 + ax2) / 2, atop - 6 * k, 'espaço aéreo', 'sv-t-ceu', 'middle');
        // avião com rastro
        const av = [X(vk === 'd' ? 23 : 12), r1(atop + (vk === 'd' ? 8 : 60) * k)];
        ceu += `<path class="sv-rastro" d="M${r1(av[0] - 150 * k)},${r1(av[1] + 10 * k)} Q${r1(av[0] - 70 * k)},${r1(av[1] + 2 * k)} ${r1(av[0] - 4 * k)},${av[1]}"/>`;
        ceu += `<g class="sv-aviao" transform="translate(${av[0]} ${av[1]}) scale(${k})"><path d="M0,0 C4,-3.2 30,-4 40,-3 C44,-2.4 46.5,-.4 44.5,1.4 C40,3 8,3 2,2 Z"/><path d="M17,.5 L26,.5 L13,11 L8.5,11 Z"/><path d="M2,-.5 L-1.5,-11 L4.5,-11 L10,-1 Z"/></g>`;
        // drone sobre a encosta leste
        const dr = [X(66.5), r1(yc(66.5) - 190 * k)];
        ceu += `<g class="sv-drone" transform="translate(${dr[0]} ${dr[1]}) scale(${k})"><path d="M-13,-3 H13" class="sv-drone-braco"/><ellipse cx="-13" cy="-5" rx="7" ry="1.6"/><ellipse cx="13" cy="-5" rx="7" ry="1.6"/><rect x="-6" y="-3" width="12" height="6" rx="2"/><circle cx="0" cy="5" r="2"/></g>`;
        if (vk === 'd') ceu += t(dr[0] + 22 * k, dr[1] + 4, 'drone', 'sv-t-ceu sv-t-obj');
        // torre de antenas no alto da dorsal
        const tr = [X(56), yc(56)], th = 66 * k, tt = r1(tr[1] - th);
        let trelica = `M${r1(tr[0] - 8 * k)},${tr[1]} L${tr[0]},${tt} L${r1(tr[0] + 8 * k)},${tr[1]}`;
        for (let i = 1; i < 6; i++) { const yy = tr[1] - th * i / 6, w = 8 * k * (1 - i / 6), w2 = 8 * k * (1 - (i - 1) / 6); trelica += ` M${r1(tr[0] - w2)},${r1(tr[1] - th * (i - 1) / 6)} L${r1(tr[0] + w)},${r1(yy)}`; }
        ceu += `<g class="sv-torre"><path d="${trelica}"/><path d="M${r1(tr[0] - 6 * k)},${r1(tt + 12 * k)} h${r1(12 * k)} M${r1(tr[0] - 4 * k)},${r1(tt + 24 * k)} h${r1(8 * k)}" class="sv-torre-prato"/><circle cx="${tr[0]}" cy="${tt}" r="${r1(2.4 * k)}" class="sv-luz"/></g>`;
        const ondas = (cx, cy, rs) => rs.map((r, i) => {
            const a = r * 0.72, b = r * 0.69;
            return `<path class="sv-onda sv-onda-${i}" d="M${r1(cx + b)},${r1(cy - a)} A${r1(r)} ${r1(r)} 0 0 1 ${r1(cx + b)},${r1(cy + a)} M${r1(cx - b)},${r1(cy - a)} A${r1(r)} ${r1(r)} 0 0 0 ${r1(cx - b)},${r1(cy + a)}"/>`;
        }).join('');
        ceu += `<g class="sv-ondas">${ondas(tr[0], tt, [13 * k, 24 * k, 36 * k])}</g>`;
        const ms = [X(48.6), yc(48.6)], mh = 62 * k;
        if (vk === 'd') ceu += t(tr[0] + 40 * k, tt - 8 * k, 'antenas e frequências', 'sv-t-ceu sv-t-obj');

        // ---------- superfície (objetos; a borda do terreno vem depois da rocha) ----------
        let sup = '';
        // mar
        sup += `<path class="sv-mar" d="M0,${Y(0)} L${X(0.6)},${Y(0)} L${linha(chao, kmA, 0.6).reverse().join(' L')} Z"/>`;
        // terraços com oliveiras na encosta oeste
        let terr = '', oliv = '';
        const passo = vk === 'd' ? 1.4 : 2.1;
        for (let a = 36.4; a + passo <= 45; a += passo) {
            const b = a + passo, ya = yc(a), yb = yc(b);
            terr += `<path d="M${X(a)},${ya} L${X(a)},${yb} L${X(b)},${yb} L${linha(chao, a, b).reverse().join(' L')} Z"/>`;
            const xm = r1((X(a) + X(b)) / 2 + 1 * ko);
            oliv += `<path d="M${xm},${yb} v${r1(-5 * ko)}" class="sv-tronco"/><ellipse cx="${xm}" cy="${r1(yb - 8 * ko)}" rx="${r1(6.5 * ko)}" ry="${r1(4.6 * ko)}"/>`;
        }
        sup += `<g class="sv-terraco">${terr}</g><g class="sv-oliva">${oliv}</g>`;
        // muro com torre de vigia (a leste da Linha Verde) e checkpoint
        const mu = X(32.3), muy = yc(32.3);
        sup += `<g class="sv-muro"><rect x="${r1(mu - 2.6 * ko)}" y="${r1(muy - 32 * ko)}" width="${r1(5.2 * ko)}" height="${r1(36 * ko)}" rx="${r1(.8 * ko)}"/>`
            + `<rect x="${r1(mu + 4 * ko)}" y="${r1(muy - 46 * ko)}" width="${r1(5 * ko)}" height="${r1(50 * ko)}" class="sv-muro-escuro"/>`
            + `<rect x="${r1(mu + 1 * ko)}" y="${r1(muy - 56 * ko)}" width="${r1(11 * ko)}" height="${r1(10 * ko)}" rx="${r1(1.2 * ko)}"/>`
            + `<rect x="${r1(mu + 2.8 * ko)}" y="${r1(muy - 53.5 * ko)}" width="${r1(7.4 * ko)}" height="${r1(3.6 * ko)}" class="sv-janela"/></g>`;
        const ck = X(34.6), cky = yc(34.6), ckL = X(33.7), ckR = X(35.5), cTop = r1(Math.min(yc(33.7), yc(35.5)) - 17 * ko);
        sup += `<g class="sv-check"><path d="M${ckL},${yc(33.7)} V${cTop} M${ckR},${yc(35.5)} V${cTop}" class="sv-check-poste"/>`
            + `<rect x="${r1(ckL - 3 * ko)}" y="${r1(cTop - 3.4 * ko)}" width="${r1(ckR - ckL + 6 * ko)}" height="${r1(3.4 * ko)}" rx="${r1(1 * ko)}"/>`
            + `<rect x="${r1(ck - 4 * ko)}" y="${r1(cky - 10 * ko)}" width="${r1(8 * ko)}" height="${r1(12 * ko)}" class="sv-check-cabine"/>`
            + `<path d="M${r1(ck + 5 * ko)},${r1(cky - 6 * ko)} L${r1(ckR + 3 * ko)},${r1(cky - 9 * ko)}" class="sv-cancela"/></g>`;
        // cidade palestina: casario de lajes e caixas-d'água na encosta, com minarete
        const casas = [];
        const cA = 45.2, cB = 49.9, nC = Math.max(4, Math.round((X(cB) - X(cA)) / (6.2 * ko)));
        const alt = [14, 19, 12, 17, 22, 13, 16, 20, 12, 18, 15, 21, 13, 17];
        for (let i = 0; i < nC; i++) {
            const km = cA + (cB - cA) * i / (nC - 1), x = X(km), gy = yc(km), w = (i % 3 === 1 ? 12 : 10) * ko, h = alt[i % alt.length] * ko;
            casas.push(`<rect x="${r1(x - w / 2)}" y="${r1(gy - h)}" width="${r1(w)}" height="${r1(h + 10 * ko)}"/>`
                + `<rect x="${r1(x + w / 2 - 2.6 * ko)}" y="${r1(gy - h)}" width="${r1(2.6 * ko)}" height="${r1(h + 10 * ko)}" class="sv-casa-sombra"/>`
                + (h > 12 * ko ? `<rect x="${r1(x - w / 2 + 2 * ko)}" y="${r1(gy - h + 4 * ko)}" width="${r1(2.2 * ko)}" height="${r1(2.6 * ko)}" class="sv-janela"/><rect x="${r1(x - 0.6 * ko)}" y="${r1(gy - h + 4 * ko)}" width="${r1(2.2 * ko)}" height="${r1(2.6 * ko)}" class="sv-janela"/>` : '')
                + (i % 2 === 0 ? `<rect x="${r1(x - 2 * ko)}" y="${r1(gy - h - 3.4 * ko)}" width="${r1(4.4 * ko)}" height="${r1(3.4 * ko)}" rx="${r1(1 * ko)}" class="sv-caixa"/>` : ''));
            if (i === Math.floor(nC / 2)) {
                const mx = r1(x + w / 2 + 2.4 * ko), mt = r1(gy - 40 * ko);
                casas.push(`<g class="sv-minarete"><rect x="${r1(mx - 1.8 * ko)}" y="${mt}" width="${r1(3.6 * ko)}" height="${r1(gy - mt + 6 * ko)}"/><rect x="${r1(mx - 3.2 * ko)}" y="${r1(mt + 9 * ko)}" width="${r1(6.4 * ko)}" height="${r1(2 * ko)}"/><path d="M${r1(mx - 2 * ko)},${mt} L${mx},${r1(mt - 7 * ko)} L${r1(mx + 2 * ko)},${mt} Z"/></g>`);
            }
        }
        sup += `<g class="sv-casa">${casas.join('')}</g>`;
        // assentamento: casas iguais de telhado vermelho no alto de um morro, com cerca
        const aA = 50.75, aB = 53, nA = Math.max(3, Math.round((X(aB) - X(aA)) / (10.5 * ko)));
        let ass = '';
        for (let i = 0; i < nA; i++) {
            const km = aA + (aB - aA) * i / (nA - 1), x = X(km), gy = yc(km), w = 9 * ko, h = 7 * ko;
            ass += `<rect x="${r1(x - w / 2)}" y="${r1(gy - h)}" width="${r1(w)}" height="${r1(h + 8 * ko)}" class="sv-ass-parede"/><path d="M${r1(x - w / 2 - 1.2 * ko)},${r1(gy - h)} L${x},${r1(gy - h - 5.5 * ko)} L${r1(x + w / 2 + 1.2 * ko)},${r1(gy - h)} Z" class="sv-telha"/>`;
        }
        const fa = X(50.1), fb = X(53.6);
        ass += `<path class="sv-cerca" d="M${fa},${yc(50.1)} v${r1(-9 * ko)} M${fb},${yc(53.6)} v${r1(-9 * ko)} M${fa},${r1(yc(50.1) - 7 * ko)} L${linha(chao, 50.1, 53.6, -7 * ko).slice(1).join(' L')}"/>`;
        sup += `<g class="sv-ass">${ass}</g>`;
        // estrada de contorno na encosta leste
        sup += `<path class="sv-estrada" d="M${linha(chao, 57.4, 63.2, -2.2 * ko).join(' L')}"/><path class="sv-estrada-faixa" d="M${linha(chao, 57.4, 63.2, -2.2 * ko).join(' L')}"/>`;
        // casa de bomba do poço profundo
        const pb = X(67.6), pby = yc(67.6);
        sup += `<g class="sv-bomba"><rect x="${r1(pb - 7 * ko)}" y="${r1(pby - 9 * ko)}" width="${r1(14 * ko)}" height="${r1(14 * ko)}" rx="${r1(1 * ko)}"/><circle cx="${r1(pb + 10 * ko)}" cy="${r1(pby - 3 * ko)}" r="${r1(3.2 * ko)}"/><path d="M${r1(pb - 7 * ko)},${r1(pby - 9 * ko)} L${pb},${r1(pby - 13 * ko)} L${r1(pb + 7 * ko)},${r1(pby - 9 * ko)} Z"/></g>`;
        // vale do Jordão: lavouras e tamareiras
        sup += `<path class="sv-campo" d="M${linha(chao, 76.2, 83.6, -1.6 * ko).join(' L')}"/>`;
        let palm = '';
        (vk === 'd' ? [77.2, 79, 80.8, 82.6] : [77.6, 80.6]).forEach((km, i) => {
            const x = X(km), gy = yc(km), hh = (15 + (i % 2) * 4) * ko, tx = r1(x + 2 * ko), ty = r1(gy - hh);
            palm += `<path d="M${x},${gy} Q${r1(x - 1 * ko)},${r1(gy - hh / 2)} ${tx},${ty}" class="sv-tronco"/><path d="M${tx},${ty} q-6,-3 -10,2 M${tx},${ty} q6,-3 10,2 M${tx},${ty} q-3,-5 -8,-5 M${tx},${ty} q3,-5 8,-5 M${tx},${ty} q0,-4 1,-7" transform="translate(${r1(tx * (1 - ko))} ${r1(ty * (1 - ko))}) scale(${ko})" class="sv-palma"/>`;
        });
        sup += `<g class="sv-palmeira">${palm}</g>`;

        // ---------- subsolo ----------
        let sub = '';
        sub += `<path class="sv-base" d="${faixa(chao, fundo, kmA, kmB)}"/>`;
        sub += `<path class="sv-calc" d="${faixa(topoJ, baseJ, kmA, FALHA1)}" fill="url(#${P}-calc)"/>`;
        sub += `<path class="sv-calc" d="${faixa(topoJ, baseJ, FALHA1, FALHA2)}" fill="url(#${P}-calc)"/>`;
        sub += `<path class="sv-calc" d="${faixa(topoJ, baseJ, FALHA2, kmB)}" fill="url(#${P}-calc)"/>`;
        sub += `<path class="sv-giz" d="${faixa(chao, topoJ, kmA, 37)}" fill="url(#${P}-giz)"/>`;
        sub += `<path class="sv-giz" d="${faixa(chao, topoJ, 63, FALHA1)}" fill="url(#${P}-giz)"/>`;
        sub += `<path class="sv-sed" d="${faixa(chao, topoJ, FALHA1, kmB)}" fill="url(#${P}-sed)"/>`;
        // aquífero (zona saturada) e nível da água
        const aquif = [[kmA, FALHA1], [FALHA1, FALHA2], [FALHA2, kmB]].map(([a, b]) => faixa(topoAgua, baseJ, a, b)).join(' ');
        sub += `<path class="sv-aquif" d="${aquif}"/><path class="sv-aquif-trama" d="${aquif}" fill="url(#${P}-agua)"/>`;
        sub += `<path class="sv-nivel" d="M${linha(nivel, 36.6, 70.4).join(' L')}"/>`;
        // falhas do Rift
        sub += `<path class="sv-falha" d="M${X(FALHA1)},${yc(FALHA1)} V${H} M${X(FALHA2)},${yc(FALHA2)} V${H}"/>`;
        // chuva sobre a encosta oeste e infiltração no calcário que aflora
        const nu = [X(40.2), r1(yc(40.2) - (vk === 'd' ? 150 : 190) * k)];
        const nuvem = `<g class="sv-nuvem" transform="translate(${nu[0]} ${nu[1]}) scale(${k})"><path d="M-30,6 C-36,6 -38,-4 -30,-6 C-30,-16 -16,-18 -11,-10 C-7,-20 10,-20 12,-9 C20,-12 30,-6 27,2 C32,4 30,8 25,8 L-28,8 Z"/></g>`;
        let chuva = '';
        for (let i = 0; i < 8; i++) {
            const x = nu[0] - 24 * k + i * 7 * k, ya = nu[1] + 12 * k;
            const yb = yc((x - G.x0) / sx + KM0) - 8 * k;
            for (let yy = ya + (i % 2) * 8 * k; yy < yb - 4 * k; yy += 16 * k) chuva += `M${r1(x)},${r1(yy)} l${r1(-2 * k)},${r1(7 * k)} `;
        }
        sub += nuvem + `<path class="sv-chuva" d="${chuva}"/>`;
        let inf = '';
        [39.6, 42, 44.4].forEach(km => { const x = X(km), ya = r1(yc(km) + 6 * k), yb = r1(Y(nivel(km)) - 4 * k); inf += `<path d="M${x},${ya} V${yb}" marker-end="url(#${P}-seta-i)"/>`; });
        sub += `<g class="sv-infil">${inf}</g>`;
        // setas de fluxo: oeste (Bacia Ocidental) e leste (Bacia Oriental), saindo da recarga na dorsal
        const suave = (x, a, b) => { const u = Math.max(0, Math.min(1, (x - a) / (b - a))); return u * u * (3 - 2 * u); };
        // altura da seta dentro da água: o fundo é limitado de forma contínua, para a linha não quebrar
        const meio = x => { const a = topoAgua(x), b = baseJ(x), fr = 0.16 + 0.3 * suave(x, 10, 46) - 0.3 * suave(x, 62, 71); return a - (a - b) * fr; };
        const setaO = curva([4, 14, 25, 37, 50].map(x => [x, meio(x)])), setaL = curva([58, 63, 67, 71].map(x => [x, meio(x)]));
        const fluxoO = 'M' + linha(setaO, vk === 'd' ? 9 : 10, vk === 'd' ? 48 : 43).reverse().join(' L');
        const nasc = [X(FALHA1 + 0.12), yc(FALHA1 + 0.12)];
        const fluxoL = 'M' + linha(setaL, 60.5, FALHA1 - 0.6).join(' L');
        sub += `<path class="sv-fluxo" d="${fluxoO}" marker-end="url(#${P}-seta)"/><path class="sv-fluxo" d="${fluxoL}" marker-end="url(#${P}-seta)"/>`;
        sub += `<path class="sv-nascente" d="M${nasc[0]},${r1(nasc[1] - 1)} c${r1(-3 * k)},${r1(-4 * k)} ${r1(-3 * k)},${r1(-7 * k)} 0,${r1(-10 * k)} c${r1(3 * k)},${r1(3 * k)} ${r1(3 * k)},${r1(6 * k)} 0,${r1(10 * k)} Z"/>`;
        // Bacia Nordeste: corre para o norte, fora do plano (símbolo de seta saindo do corte)
        const ne = [X(56), vk === 'd' ? Y(352) : Y(330)];
        sub += `<g class="sv-ne"><circle cx="${ne[0]}" cy="${ne[1]}" r="${r1(6.5 * k)}"/><circle cx="${ne[0]}" cy="${ne[1]}" r="${r1(2 * k)}" class="sv-ne-ponto"/></g>`;
        // poço profundo e cisterna
        const pf = [r1(pb - 2 * k), Y(nivel(67.6) - 330)];
        sub += `<path class="sv-poco" d="M${pf[0]},${r1(pby + 4 * k)} V${pf[1]}"/><path class="sv-poco-filtro" d="M${pf[0]},${r1(Y(nivel(67.6)) + 6 * k)} V${pf[1]}"/>`;
        const ci = [X(46.2), yc(46.2)];
        sub += `<g class="sv-cisterna"><path d="M${r1(ci[0] - 2.4 * k)},${r1(ci[1] + 2 * k)} v${r1(4 * k)} c${r1(-9 * k)},${r1(2 * k)} ${r1(-10 * k)},${r1(14 * k)} ${r1(-6 * k)},${r1(16 * k)} h${r1(16.8 * k)} c${r1(4 * k)},${r1(-2 * k)} ${r1(3 * k)},${r1(-14 * k)} ${r1(-6 * k)},${r1(-16 * k)} v${r1(-4 * k)} Z"/><path d="M${r1(ci[0] - 10.6 * k)},${r1(ci[1] + 15 * k)} c0,${r1(4 * k)} ${r1(1 * k)},${r1(6.5 * k)} ${r1(2.2 * k)},${r1(7 * k)} h${r1(16.8 * k)} c${r1(1.2 * k)},${r1(-0.5 * k)} ${r1(2.2 * k)},${r1(-3 * k)} ${r1(2.2 * k)},${r1(-7 * k)} Z" class="sv-cisterna-agua"/></g>`;

        // ---------- borda do terreno (por cima da rocha) ----------
        const borda = `<path class="sv-solo" d="M${linha(chao, 0.6, kmB).join(' L')}"/>`;
        const verde = X(31);
        const linhaVerde = `<path class="sv-linhaverde" d="M${verde},${r1(yc(31) + 16 * k)} V${r1(atop + 22 * k)}"/>`;
        const rio = `<path class="sv-rio" d="M${X(84.25)},${Y(-376)} L${X(85.55)},${Y(-376)} L${linha(chao, 84.25, 85.55).reverse().join(' L')} Z"/>`;

        // ---------- eixo de altitude ----------
        const fundoAlt = (H - y0) / -sy;
        let eixo = `<path class="sv-eixo" d="M${G.x0 - 4},${Y(1000)} V${H - 6}"/>`;
        (vk === 'd' ? [1000, 500, 0, -500, -1000] : [1000, 500, 0, -500]).filter(m => m > fundoAlt + 60).forEach(m => {
            eixo += `<path class="sv-eixo" d="M${G.x0 - 9},${Y(m)} H${G.x0 - 4}"/>` + t(G.x0 - 12, Y(m) + fs * 0.34, (m < 0 ? '−' : '') + Math.abs(m).toLocaleString('pt-BR'), 'sv-t-eixo', 'end');
        });
        eixo += t(G.x0 - 12, Y(1000) - fs * 1.1, 'm', 'sv-t-eixo', 'end');
        eixo += `<path class="sv-mar0" d="M${G.x0},${Y(0)} H${W}"/>`;

        // ---------- rótulos ----------
        const so = vk === 'd';
        const L = { ceu: '', sup: '', sub: '', geo: '' };
        // chamada: fio fino do rótulo até o objeto
        const fio = (x1, y1, x2, y2) => `<path class="sv-fio" d="M${r1(x1)},${r1(y1)} L${r1(x2)},${r1(y2)}"/>`;
        L.geo += t(G.x0 + 6, H - 10, '← oeste · Mediterrâneo', 'sv-t-dir');
        L.geo += t(W - 8, H - 10, 'Rio Jordão · leste →', 'sv-t-dir', 'end');
        if (so) {
            L.geo += t(W - 8, fs + 6, `exagero vertical ≈ ×${G.ex} · cerca de 85 km de oeste a leste`, 'sv-t-esc', 'end');
            L.sup += t(verde, atop + 16, 'Linha Verde', 'sv-t-verde', 'middle');
            L.sup += t(X(22.5), yc(22.5) - 14, 'planície costeira', 'sv-t-lugar', 'middle');
            L.sup += t(verde - 10, muy - 70, 'muro, torre e', 'sv-t-obj', 'end') + t(verde - 10, muy - 55, 'checkpoint', 'sv-t-obj', 'end');
            L.sup += t(nu[0] - 34, yc(37.4) - 78, 'oliveiras', 'sv-t-obj', 'end') + t(nu[0] - 34, yc(37.4) - 63, 'e terraços', 'sv-t-obj', 'end') + fio(nu[0] - 56, yc(37.4) - 56, X(37.6), yc(37.6) - 20);
            L.sup += t(X(46.6), r1(ms[1] - mh) - 26, 'cidade palestina', 'sv-t-obj', 'middle') + fio(X(46.4), r1(ms[1] - mh) - 20, X(46.6), yc(46.6) - 34);
            L.sup += t(X(54.4), yc(51.8) - 42, 'assentamento', 'sv-t-obj', 'end') + fio(X(51.8), yc(51.8) - 37, X(51.8), yc(51.8) - 22);
            L.sup += t(tr[0] - 46, tt - 14, 'montanhas centrais', 'sv-t-lugar', 'end') + t(tr[0] - 46, tt + 1, 'Tall Asur ≈ 1.016 m', 'sv-t-obj', 'end');
            L.sup += t(X(61.4) + 12, yc(61.4) - 6, 'estrada de contorno', 'sv-t-obj');
            L.sup += t(X(80.6), yc(80.6) - 52, 'Vale do Jordão', 'sv-t-lugar', 'middle');
            L.sub += t(pb + 26, pby + 1, 'poço profundo', 'sv-t-obj');
            L.sub += t(ci[0] + 15, ci[1] + 17, 'cisterna', 'sv-t-obj');
            L.sub += t(nu[0] + 20, nu[1] - 24, 'chuva: recarga', 'sv-t-agua', 'end');
            L.sub += t(X(56), Y(790), 'calcário e dolomito', 'sv-t-claro', 'middle');
            L.sub += t(X(57.6), Y(572), 'Aquífero da Montanha', 'sv-t-agua sv-t-titulo', 'middle');
            L.sub += t(X(56), Y(nivel(56)) - 7, 'nível da água', 'sv-t-agua', 'middle');
            L.sub += t(ne[0], Y(250) + 21, 'Bacia Nordeste', 'sv-t-agua sv-t-forte', 'middle') + t(ne[0], Y(250) + 36, 'corre para o norte', 'sv-t-agua', 'middle');
            L.sub += t(X(27.5), Y(setaO(27.5)) + 46, 'Bacia Ocidental', 'sv-t-agua sv-t-forte', 'middle') + t(X(27.5), Y(setaO(27.5)) + 61, 'corre para o oeste', 'sv-t-agua', 'middle');
            L.sub += t(X(61), Y(-330), 'Bacia Oriental', 'sv-t-agua sv-t-forte', 'middle') + t(X(61), Y(-330) + 15, 'corre para o Vale do Jordão', 'sv-t-agua', 'middle') + fio(X(64.4), Y(-300) - 6, X(66.6), Y(setaL(66.6)) + 7);
            L.sub += t(X(19), Y(0) + 38, 'giz e marga: capa pouco permeável', 'sv-t-claro', 'middle');
            L.sub += t(X(56), H - 34, 'rocha pouco permeável', 'sv-t-claro', 'middle');
            L.sub += t(X(81), yc(80.5) + 46, 'sedimentos do vale', 'sv-t-claro', 'middle');
            L.sub += t(X(FALHA2) + 8, H - 48, 'falhas do Rift', 'sv-t-claro');
            L.sub += t(nasc[0] + 9, nasc[1] - 5, 'nascente', 'sv-t-agua');
        } else {
            L.geo += t(8, fs + 5, `altura exagerada ≈ ×${G.ex}`, 'sv-t-esc');
            L.sup += t(verde - 5, atop + 24, 'Linha Verde', 'sv-t-verde', 'end');
            L.sup += t(verde - 5, muy - 40, 'muro', 'sv-t-obj', 'end');
            L.sup += t(X(61), yc(51.8) - 2, 'assentamento', 'sv-t-obj') + fio(X(60.5), yc(51.8) - 6, X(53.4), yc(51.8) - 6);
            L.sup += t(X(64.4), yc(47) + 12, 'cidade', 'sv-t-obj') + fio(X(63.9), yc(47) + 8, X(49.2), yc(47) - 8);
            L.sup += t(X(81), yc(80) - 44, 'Vale do', 'sv-t-lugar', 'middle') + t(X(81), yc(80) - 31, 'Jordão', 'sv-t-lugar', 'middle');
            L.sub += t(nu[0], nu[1] - 15, 'chuva', 'sv-t-agua', 'middle');
            L.sub += t(X(57), Y(600), 'Aquífero da', 'sv-t-agua sv-t-forte', 'middle') + t(X(57), Y(600) + 13, 'Montanha', 'sv-t-agua sv-t-forte', 'middle');
            L.sub += t(X(29), Y(setaO(29)) + 36, 'Bacia', 'sv-t-agua sv-t-forte', 'middle') + t(X(29), Y(setaO(29)) + 49, 'Ocidental', 'sv-t-agua sv-t-forte', 'middle');
            L.sub += t(X(58.5), Y(-330), 'Bacia', 'sv-t-agua sv-t-forte', 'middle') + t(X(58.5), Y(-330) + 13, 'Oriental', 'sv-t-agua sv-t-forte', 'middle') + fio(X(64), Y(-330) + 2, X(67), Y(setaL(67)) + 6);
            L.sub += t(ne[0], Y(250) + 14, 'Bacia', 'sv-t-agua sv-t-forte', 'middle') + t(ne[0], Y(250) + 27, 'Nordeste', 'sv-t-agua sv-t-forte', 'middle');
        }

        // ---------- zonas clicáveis (a faixa inteira de cada camada) ----------
        const bandaT = -50 * k, bandaB = 12 * k;
        const zCeu = `M0,0 L${W},0 L${linha(chao, kmA, kmB, bandaT).reverse().join(' L')} Z`;
        const zSup = faixa(chao, chao, kmA, kmB, bandaT, bandaB);
        const zSub = faixa(chao, fundo, kmA, kmB, bandaB, 0);
        const zona = (id, d) => `<path class="sv-z sv-z-${id}${SV.aberta === id ? ' is-on' : ''}" data-sv="${id}" d="${d}"/>`;

        const defs = `<defs>
            <linearGradient id="${P}-ceu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" class="sv-c-ceu1"/><stop offset=".62" class="sv-c-ceu2"/><stop offset="1" class="sv-c-ceu3"/></linearGradient>
            <pattern id="${P}-hach" width="${r1(9 * k)}" height="${r1(9 * k)}" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0,0 V${r1(9 * k)}" class="sv-hach"/></pattern>
            <pattern id="${P}-calc" width="${r1(34 * k)}" height="${r1(14 * k)}" patternUnits="userSpaceOnUse"><rect width="${r1(34 * k)}" height="${r1(14 * k)}" class="sv-calc-fundo"/><path d="M0,${r1(6.5 * k)} H${r1(34 * k)} M0,${r1(13.5 * k)} H${r1(34 * k)} M${r1(8 * k)},0 V${r1(6.5 * k)} M${r1(25 * k)},${r1(7 * k)} V${r1(13.5 * k)}" class="sv-calc-junta"/></pattern>
            <pattern id="${P}-giz" width="${r1(12 * k)}" height="${r1(10 * k)}" patternUnits="userSpaceOnUse"><rect width="${r1(12 * k)}" height="${r1(10 * k)}" class="sv-giz-fundo"/><circle cx="${r1(3 * k)}" cy="${r1(3 * k)}" r="${r1(.9 * k + .2)}" class="sv-giz-ponto"/><circle cx="${r1(9 * k)}" cy="${r1(8 * k)}" r="${r1(.9 * k + .2)}" class="sv-giz-ponto"/></pattern>
            <pattern id="${P}-sed" width="${r1(16 * k)}" height="${r1(8 * k)}" patternUnits="userSpaceOnUse"><rect width="${r1(16 * k)}" height="${r1(8 * k)}" class="sv-sed-fundo"/><path d="M${r1(2 * k)},${r1(3 * k)} h${r1(5 * k)} M${r1(10 * k)},${r1(7 * k)} h${r1(4 * k)}" class="sv-sed-traco"/></pattern>
            <pattern id="${P}-agua" width="${r1(18 * k)}" height="${r1(10 * k)}" patternUnits="userSpaceOnUse"><path d="M${r1(1 * k)},${r1(5 * k)} q${r1(2.5 * k)},${r1(-2.5 * k)} ${r1(5 * k)},0 t${r1(5 * k)},0" class="sv-agua-onda"/></pattern>
            <marker id="${P}-seta" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="${r1(4.2)}" markerHeight="${r1(4.2)}" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 Z" class="sv-seta"/></marker>
            <marker id="${P}-seta-i" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,1 L9,5 L0,9 Z" class="sv-seta-i"/></marker>
        </defs>`;

        const svg = `<svg class="sv-corte sv-corte-${vk}" viewBox="0 0 ${W} ${H}" aria-hidden="true" focusable="false" style="--sv-fs:${fs}px">${defs}
            <g class="sv-l sv-l-ceu">${ceu}</g>
            <g class="sv-l sv-l-sup">${sup}</g>
            <g class="sv-l sv-l-sub">${sub}</g>
            <g class="sv-l sv-l-sup">${rio}${borda}${linhaVerde}</g>
            <g class="sv-eixo-g">${eixo}</g>
            <g class="sv-l sv-l-ceu sv-rot">${L.ceu}</g><g class="sv-l sv-l-sup sv-rot">${L.sup}</g><g class="sv-l sv-l-sub sv-rot">${L.sub}</g><g class="sv-rot">${L.geo}</g>
            <g class="sv-zonas">@@ZONAS@@</g>
        </svg>`;
        // posição das etiquetas (unidades do desenho), à esquerda, na borda de cada camada
        const pinos = so
            ? { ceu: [G.x0 + 10, atop + 30], sup: [G.x0 + 10, Y(0) - 52], sub: [G.x0 + 10, Y(0) + 54] }
            : { ceu: [0, 0], sup: [0, 0], sub: [0, 0] }   /* no celular as etiquetas ficam embaixo do desenho (CSS) */;
        CACHE[vk] = { svg, pinos, W, H, zonas: { ceu: zCeu, sup: zSup, sub: zSub }, zona };
        return CACHE[vk];
    }
    function svgCorte(vk) {
        const D = desenho(vk);
        return { svg: D.svg.replace('@@ZONAS@@', ['ceu', 'sup', 'sub'].map(id => D.zona(id, D.zonas[id])).join('')), pinos: D.pinos, W: D.W };
    }
    const ICONE = {
        ceu: '<svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M8 9.5v5M5.6 7.1a3.4 3.4 0 0 1 4.8 0M3.4 4.9a6.5 6.5 0 0 1 9.2 0" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><circle cx="8" cy="9.4" r="1.4" fill="currentColor"/></svg>',
        sup: '<svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M1 13.5 5.5 6l3 4 2-2.5L15 13.5Z" fill="currentColor"/></svg>',
        sub: '<svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M8 1.5C6 5 3.8 7.4 3.8 10a4.2 4.2 0 0 0 8.4 0C12.2 7.4 10 5 8 1.5Z" fill="currentColor"/></svg>'
    };
    const CURTO = { ceu: 'Céu e espectro', sup: 'Terra: Áreas A·B·C', sub: 'Água no subsolo' };

    function barraAbc(nums, rotulo) {
        return `<div class="sv-barra" role="img" aria-label="${e(rotulo)}">${nums.map(n => `<span class="sv-seg sv-seg-${e(n.k).toLowerCase()}" style="flex:${Number(n.p) || 0} 1 0"><b>${e(n.k)}</b></span>`).join('')}</div>`;
    }

    // etiqueta (botão) da camada, posta sobre o desenho na borda da camada; o cartão vem logo depois no DOM
    function faixaHtml(x, pinos, W) {
        const aberto = SV.aberta === x.id, p = pinos[x.id];
        const pos = `--px:${(p[0] / W * 100).toFixed(2)}%;--py:${(p[1] / W * 100).toFixed(2)}%`;
        return `<button type="button" class="sv-faixa sv-faixa-${e(x.id)}${aberto ? ' is-on' : ''}" id="sv-b-${e(x.id)}" data-sv="${e(x.id)}" aria-expanded="${aberto}" aria-controls="sv-p-${e(x.id)}" style="${pos}">
                <span class="sv-b-ico" aria-hidden="true">${ICONE[x.id]}</span><span class="sv-b-nome">${e(CURTO[x.id])}</span><span class="sv-b-ar" lang="ar" dir="rtl">${e(x.ar)}</span><span class="sv-b-seta" aria-hidden="true"></span>
            </button>
            <div class="sv-card sv-card-${e(x.id)}" id="sv-p-${e(x.id)}" role="region" aria-labelledby="sv-h-${e(x.id)}"${aberto ? '' : ' hidden'}>${aberto ? cartaoHtml(x) : ''}</div>`;
    }

    function itens(lista) {
        return lista.map(it => `<li>${e(it.t)}${it.orig ? ` <span class="sv-orig">No original: <span lang="en">“${e(it.orig)}”</span>.</span>` : ''} <span class="sv-fd">${e(fonteCurta(it.f))}</span></li>`).join('');
    }

    function numsHtml(x) {
        if (!x.nums.length) return `<p class="sv-vazio">${e(x.semNum)}</p>`;
        const lis = x.nums.map(n => `<li class="sv-num">
                <span class="sv-num-v">${e(n.v)}</span>
                <span class="sv-num-l">${e(n.l)}</span>
                ${n.split ? `<span class="sv-split" role="img" aria-label="${e(`Bacia Ocidental: Israel extrai ${n.split[0]}% e os palestinos ${n.split[1]}%`)}"><span class="sv-split-a" style="flex:${n.split[0]} 1 0">Israel ${n.split[0]}%</span><span class="sv-split-b" style="flex:${n.split[1]} 1 0"></span></span><span class="sv-split-leg">Palestinos: ${n.split[1]}%</span>` : ''}
                <span class="sv-fd">Fonte: ${e(fonteCurta(n.f))}${n.d && n.d !== F[n.f].data ? `. Vale ${e(n.d)}` : ''}.</span>
            </li>`).join('');
        const barra = x.barra ? `<figure class="sv-prop">${barraAbc(x.nums, 'Proporção do território: Área A cerca de 18%, Área B cerca de 22%, Área C mais de 60%')}<figcaption>Proporção do território, não posição: as áreas reais são um mosaico de manchas.</figcaption></figure>` : '';
        return `${barra}<ul class="sv-nums">${lis}</ul>`;
    }

    function cmpHtml(x) {
        if (!x.cmp) return x.semCmp ? `<p class="sv-vazio">${e(x.semCmp)}</p>` : '';
        const c = x.cmp, on = SV.cmp;
        const lado = (s, cls) => `<div class="sv-cmp-lado ${cls}"><span class="sv-cmp-rot">${e(s.rot)}</span><span class="sv-cmp-v">${e(s.v)}</span>
                <span class="sv-cmp-trilho" aria-hidden="true"><span style="width:${Math.max(2, Math.min(100, Number(s.p) || 0))}%"></span></span></div>`;
        return `<div class="sv-cmp">
                <button type="button" class="sv-btn" data-sv-cmp="${e(x.id)}" aria-pressed="${on}" aria-controls="sv-cmp-${e(x.id)}">${on ? 'Fechar a comparação' : e(c.rot)}</button>
                <div class="sv-cmp-box" id="sv-cmp-${e(x.id)}"${on ? '' : ' hidden'}>
                    <p class="sv-cmp-t">${e(c.titulo)}</p>
                    <div class="sv-cmp-grade">${lado(c.a, 'is-a')}${lado(c.b, 'is-b')}</div>
                    <p class="sv-fd">Fonte dos dois números: ${e(fonteCurta(c.f))}. ${e(c.nota)}</p>
                </div>
            </div>`;
    }

    function cartaoHtml(x) {
        const ja = svJaGuardada(x);
        return `<div class="sv-c-topo"><h4 class="sv-c-h" id="sv-h-${e(x.id)}" tabindex="-1"><span class="sv-c-ico" aria-hidden="true">${ICONE[x.id]}</span>${e(x.nome)} <span lang="ar" dir="rtl">${e(x.ar)}</span> <small>(${e(x.arTr)})</small></h4>
            <button type="button" class="sv-fechar" data-sv="${e(x.id)}" aria-controls="sv-p-${e(x.id)}"><span aria-hidden="true">×</span> Fechar</button></div>
            <div class="sv-c-cols">
                <section class="sv-c-bloco"><h5>O que diz o acordo</h5><ul>${itens(x.acordo)}</ul></section>
                <section class="sv-c-bloco"><h5>O que a fonte documenta</h5><ul>${itens(x.doc)}</ul></section>
            </div>
            <section class="sv-c-bloco"><h5>${x.nums.length === 1 ? 'O número' : 'Os números'}</h5>${numsHtml(x)}${cmpHtml(x)}</section>
            <section class="sv-c-bloco sv-c-pensa"><h5>Para pensar</h5><p>${e(x.pergunta)}</p></section>
            <details class="sv-c-ref"><summary>Fontes completas (ABNT)</summary><ol>${x.fontes.map(k => `<li>${abnt(k)}</li>`).join('')}</ol></details>
            <div class="sv-c-acoes">
                <button type="button" class="sv-grim${ja ? ' is-ok' : ''}" data-sv-grim="${e(x.id)}">${ja ? 'Guardado no grimório' : 'Guardar no grimório'}</button>
            </div>`;
    }

    // ----- grimório (mesmo fluxo da ficha da Nakba: ficha nova no fim das notas) -----
    function linha(t) { return String(t || '').replace(/\s+/g, ' ').replace(/={3,}/g, '=').trim(); }
    function tituloGrim(x) { return `=== Soberania vertical: ${linha(x.nome)} ===`; }
    function svJaGuardada(x) { const n = document.getElementById('grimoire-notes'); return !!(n && n.value && n.value.includes(tituloGrim(x))); }
    function svGrim(id, btn) {
        const x = FAIXAS.find(f => f.id === id); if (!x) return;
        const n = document.getElementById('grimoire-notes');
        if (!n || typeof saveGrimoireNotes !== 'function') { if (typeof showToast === 'function') showToast('O grimório não abriu nesta página.'); return; }
        if (typeof GRIM !== 'undefined' && !GRIM.loaded && typeof initGrimoireNotes === 'function') { try { initGrimoireNotes(); } catch (er) { /* segue com o que houver */ } }
        const marca = () => { if (btn) { btn.textContent = 'Guardado no grimório'; btn.classList.add('is-ok'); } };
        const tit = tituloGrim(x);
        if (n.value.includes(tit)) { showToast('Este cartão já está no grimório.'); marca(); return; }
        const L = [];
        L.push('• Esquema didático do Atlas (altura exagerada; não é mapa de fronteiras)');
        x.acordo.forEach(a => L.push(`• Acordo: ${linha(a.t)} (${linha(fonteCurta(a.f))})`));
        x.doc.forEach(a => L.push(`• Fonte: ${linha(a.t)} (${linha(fonteCurta(a.f))})`));
        x.nums.forEach(m => L.push(`• Número: ${linha(m.v)}, ${linha(m.l)} (${linha(fonteCurta(m.f))})`));
        if (x.cmp) L.push(`• Comparação: ${linha(x.cmp.a.rot)}, ${linha(x.cmp.a.v)}; ${linha(x.cmp.b.rot)}, ${linha(x.cmp.b.v)} (${linha(fonteCurta(x.cmp.f))})`);
        L.push('• Fontes:');
        x.fontes.forEach(k => { const f = F[k]; L.push(`  ◦ ${linha(f.autor)}.${f.titulo ? ' ' + linha(f.titulo) + (/[?!]$/.test(f.titulo) ? '' : '.') : ''} ${linha(f.resto)} ${f.u}. Acesso em: ${ACESSO}.`); });
        L.push(`• Para pensar: ${linha(x.pergunta)}`);
        L.push('• Minha leitura: ');
        L.push('#soberania-vertical #cisjordania');
        n.value += `\n\n${tit}\n${L.join('\n')}\n`;
        saveGrimoireNotes();
        showToast('Cartão guardado no grimório, como uma ficha nova.');
        marca();
    }

    // ----- maquete em 3D: baixa só quando a seção chega; se falhar, volta ao desenho -----
    let vem = null;
    const cai = () => { SV.falha = true; SV.modo = 'corte'; render(); };
    function maquete(vaga) {
        const v = '?v=' + encodeURIComponent((typeof APP_VERSION === 'string' ? APP_VERSION : '').replace(/-.*/, ''));
        if (!vem) vem = window.SV3D ? Promise.resolve() : new Promise((ok, no) => { const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'css/soberania-3d.css' + v; document.head.appendChild(l); const s = document.createElement('script'); s.src = 'js/soberania-3d.js' + v; s.onload = ok; s.onerror = no; document.body.appendChild(s); });
        vem.then(() => { if (SV.modo !== '3d') return; const w = document.querySelector('#sv-corpo .sv-vaga') || vaga; window.SV3D.aoTocar = id => abrir(id, false); window.SV3D.aoCair = cai; return window.SV3D.poe(w, SV.aberta); }).catch(er => { console.warn('maquete:', er); vem = null; cai(); });
    }

    // ----- montagem e eventos -----
    function variante() { const c = document.getElementById('sv-corpo'); return c && c.clientWidth && c.clientWidth < 600 ? 'm' : 'd'; }
    function render(foco) {
        const corpo = document.getElementById('sv-corpo'); if (!corpo) return;
        SV.var = variante();
        const C = svgCorte(SV.var), sup = FAIXAS.find(f => f.id === 'sup'), d3 = SV.modo === '3d';
        const modo = `<div class="sv-modo" role="group" aria-label="Jeito de ver"><button type="button" data-sv-modo="3d" aria-pressed="${d3}">Maquete</button><button type="button" data-sv-modo="corte" aria-pressed="${!d3}">Desenho</button></div>${SV.falha ? '<p class="sv-falha3" role="status">A maquete não abriu neste aparelho. O desenho mostra a mesma coisa.</p>' : ''}`;
        corpo.innerHTML = `${d3 ? '' : modo}<div class="sv-palco sv-palco-${d3 ? 'm sv-palco-3' : SV.var}${SV.aberta ? ' tem-aberta on-' + e(SV.aberta) : ''}">
                ${d3 ? modo + '<div class="sv-vaga"></div>' : C.svg}
                <div class="sv-leg">
                    <figure class="sv-prop sv-leg-abc">${barraAbc(sup.nums, 'Proporção do território: Área A cerca de 18%, Área B cerca de 22%, Área C mais de 60%')}<figcaption><b>Áreas A·B·C:</b> proporção do território, não posição; as áreas reais são um mosaico de manchas.</figcaption></figure>
                    <p class="sv-leg-dica">${SV.aberta ? 'Cartão aberto logo abaixo. Toque em outra camada para trocar.' : 'Toque numa camada ou numa etiqueta para abrir o cartão.'}</p>
                </div>
                ${FAIXAS.map(x => faixaHtml(x, C.pinos, C.W)).join('')}
            </div>`;
        corpo.setAttribute('aria-busy', 'false');
        if (d3) maquete(corpo.querySelector('.sv-vaga'));
        if (foco) { const el = document.getElementById(foco); if (el) el.focus({ preventScroll: true }); }
    }

    function abrir(id, deTeclado) {
        const fechar = SV.aberta === id;
        SV.aberta = fechar ? null : id;
        SV.cmp = false;
        render('sv-b-' + id);
        if (!fechar) {
            const card = document.getElementById('sv-p-' + id);
            const reduz = document.body.classList.contains('reduce-motion') || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
            const topo = card ? card.getBoundingClientRect().top : 0;
            if (card && topo > window.innerHeight * 0.82) {
                window.scrollBy({ top: topo - window.innerHeight * 0.5, behavior: reduz ? 'auto' : 'smooth' });
            }
            const st = document.getElementById('sv-status');
            if (st) st.textContent = `Cartão aberto: ${FAIXAS.find(f => f.id === id).nome}.`;
            if (deTeclado) { /* o foco fica no botão da faixa; o cartão vem logo depois na ordem de tabulação */ }
        }
    }

    function clique(ev) {
        const t = ev.target.closest('[data-sv], [data-sv-cmp], [data-sv-grim], [data-sv-modo]');
        if (!t || !t.closest('#sv-corpo')) return;
        if (t.hasAttribute('data-sv-modo')) { SV.modo = t.getAttribute('data-sv-modo'); SV.falha = false; render(); const b = document.querySelector(`[data-sv-modo="${SV.modo}"]`); if (b) b.focus({ preventScroll: true }); return; }
        if (t.hasAttribute('data-sv')) { abrir(t.getAttribute('data-sv'), ev.detail === 0); return; }
        if (t.hasAttribute('data-sv-cmp')) {
            SV.cmp = !SV.cmp;
            const id = t.getAttribute('data-sv-cmp');
            render();
            const b = document.querySelector(`[data-sv-cmp="${id}"]`); if (b) b.focus({ preventScroll: true });
            return;
        }
        if (t.hasAttribute('data-sv-grim')) { svGrim(t.getAttribute('data-sv-grim'), t); }
    }

    function tecla(ev) {
        if (ev.key !== 'Escape' || !SV.aberta) return;
        if (!ev.target.closest || !ev.target.closest('#sv-corpo')) return;
        const id = SV.aberta;
        SV.aberta = null; SV.cmp = false;
        render('sv-b-' + id);
    }

    window.svInit = function svInit() {
        const corpo = document.getElementById('sv-corpo');
        if (!corpo) return;
        if (!SV.ok) {
            corpo.addEventListener('click', clique);
            corpo.addEventListener('keydown', tecla);
            if ('ResizeObserver' in window) {
                let tm = 0;
                new ResizeObserver(() => { clearTimeout(tm); tm = setTimeout(() => { if (SV.var && variante() !== SV.var) render(); }, 120); }).observe(corpo);
            }
            SV.ok = true;
        }
        render();
    };
    // para o QA: dados só de leitura
    window.SV_DADOS = { fontes: F, faixas: FAIXAS };

    window.svInit();
})();
