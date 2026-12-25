/* 3.12.0: Rotas do capital (Atlas). Cinco quadros e um mapa mudo sobre gás, Suez e IMEC.
   Mapa próprio em SVG (Natural Earth, domínio público): abre sem internet e não depende do Leaflet.
   Regra da casa: só número com fonte e data. Só vira linha o que tem traçado publicado (Global Energy Monitor, Natural Earth);
   o que não tem fica como ponto com coordenada conferida e a tela diz que falta. */
(function () {
    'use strict';
    const ACESSO = '24 dez. 2026';
    const e = v => (typeof esc === 'function' ? esc(v) : String(v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])));
    const parado = () => (typeof motionOff === 'function' ? motionOff() : false);
    const r1 = v => Math.round(v * 10) / 10;

    // ----- fontes (ABNT curta) -----
    const F = {
        ng: { c: 'Autoridade do Gás Natural de Israel, 2025', t: 'ISRAEL. Natural Gas Authority. Relatório anual do setor de gás natural, 2025 (em hebraico), p. 7, 11, 22 e 23.', u: 'https://www.gov.il/BlobFolder/reports/ng-2025/he/ng-2025.pdf' },
        globes: { c: 'Globes, 18/06/2023', t: 'GLOBES. Israel consents to Palestinian gas field development. 18 jun. 2023.', u: 'https://en.globes.co.il/en/article-israel-consents-to-palestinian-gas-field-development-1001449748' },
        gem: { c: 'Global Energy Monitor', t: 'GLOBAL ENERGY MONITOR. Arish–Ashkelon Pipeline; Leviathan, Tamar, Karish e Gaza Marine (posições). GEM Wiki.', u: 'https://www.gem.wiki/Arish%E2%80%93Ashkelon_Pipeline' },
        rotas: { c: 'Global Energy Monitor, traçados', t: 'GLOBAL ENERGY MONITOR. Global Gas Infrastructure Tracker: rotas P0462, P3657 e P3658. CC BY 4.0. Dez. 2026.', u: 'https://github.com/GlobalEnergyMonitor/goit-ggit-pipeline-routes' },
        eia: { c: 'Noble Energy, estudo de impacto do Leviatã', t: 'NOBLE ENERGY. Leviathan Field production: environmental impact assessment, sumário executivo.', u: 'https://www3.dfc.gov/Environment/EIA/nobleenergy/ESIA/ProductionEIA/04_Executive_Summary_Final.pdf' },
        ne: { c: 'Natural Earth', t: 'NATURAL EARTH. Países, áreas disputadas, lagos e rios, 1:10m e 1:50m. Domínio público.', u: 'https://www.naturalearthdata.com' },
        wash: { c: 'Washington Institute, 2019', t: 'HENDERSON, S. Israeli gas export route to Egypt finalized. The Washington Institute, 2019.', u: 'https://www.washingtoninstitute.org/policy-analysis/israeli-gas-export-route-egypt-finalized' },
        sp22: { c: 'S&P Global, 17/02/2022', t: 'S&P GLOBAL. Israel approves new route for gas exports to Egypt via Jordan. 17 fev. 2022.', u: 'https://www.spglobal.com/energy/en/news-research/latest-news/natural-gas/021722-israel-approves-new-route-for-gas-exports-to-egypt-via-jordan' },
        ap: { c: 'Autoridade do Canal de Suez, via AP, 17/04/2025', t: 'AP; AFRICANEWS. Egypt’s revenue from the Suez Canal plunged sharply in 2024. 17 abr. 2025.', u: 'https://www.africanews.com/2025/04/17/egypts-revenue-from-the-suez-canal-plunged-sharply-in-2024/' },
        ahram: { c: 'Autoridade do Canal de Suez, via Ahram, set/2026', t: 'AHRAM ONLINE. Dados da Autoridade do Canal de Suez para 2025. Set. 2026.', u: 'https://english.ahram.org.eg/News/576785.aspx' },
        ahram28: { c: 'Autoridade do Canal de Suez, via Ahram, 28/06/2026', t: 'AHRAM ONLINE. Receita do Canal de Suez no ano fiscal 2025/26. 28 jun. 2026.', u: 'https://english.ahram.org.eg/News/571808.aspx' },
        memo: { c: 'Memorando do IMEC, 09/09/2023', t: 'THE WHITE HOUSE. Memorandum of Understanding on the Principles of an India–Middle East–Europe Economic Corridor. 9 set. 2023.', u: 'https://bidenwhitehouse.archives.gov/briefing-room/statements-releases/2023/09/09/memorandum-of-understanding-on-the-principles-of-an-india-middle-east-europe-economic-corridor/' },
        mei: { c: 'Middle East Institute, jun/2026', t: 'MIDDLE EAST INSTITUTE. The India–Middle East–Europe Economic Corridor (backgrounder). Jun. 2026.', u: 'https://mei.edu/backgrounder/the-india-middle-east-europe-economic-corridor/' },
        baconi: { c: 'Baconi, 2017', t: 'BACONI, T. How Israel uses gas to enforce Palestinian dependency and promote normalization. Al-Shabaka, 12 mar. 2017.', u: 'https://al-shabaka.org/briefs/israel-uses-gas-enforce-palestinian-dependency-promote-normalization/' },
        qaf: { c: 'Qafisheh, Bastaki e Kattan, 2025', t: 'QAFISHEH, M. M.; BASTAKI, J.; KATTAN, V. Gaza Marine: the facts and the law. Leiden Journal of International Law, v. 38, n. 1, p. 42-57, 2025.', u: 'https://doi.org/10.1017/S0922156525100423' },
        harvey: { c: 'Harvey, 2021 (em português)', t: 'HARVEY, D. O espaço e o tempo do valor. Tradução: Artur Renzo. RDP, Brasília, v. 18, n. 97, p. 81-112, 2021.', u: 'https://doi.org/10.11117/rdp.v18i97.5407' },
        marx: { c: 'Marx, O capital, Livro II', t: 'MARX, K. O capital, Livro II, caps. 5 e 14 (tempo de circulação). Texto em inglês no Marxists Internet Archive.', u: 'https://www.marxists.org/archive/marx/works/1885-c2/ch05.htm' },
        ziadah: { c: 'Ziadah, 2025', t: 'ZIADAH, R. Hardwiring normalization: infrastructures, extraction and Gaza’s future. Middle East Report, n. 315/316, 19 out. 2025.', u: 'https://merip.org/2025/10/hardwiring-normalization-infrastructures-extraction-and-gazas-future' }
    };

    // ----- lugares [lng, lat]: campos, GEM (marcados como exatos); plataforma, Helis.com, coerente com os 117,7 km de duto do estudo de impacto; cidades, GeoNames -----
    const P = {
        leviata: [33.649, 33.0014], tamar: [34.003, 32.9862], karish: [34.289, 33.2283], gazaMarine: [34.0508, 31.5833], platLev: [34.7889, 32.6056],
        ashdod: [34.65, 31.792], ashkelon: [34.571, 31.669], arish: [33.798, 31.132], gaza: [34.467, 31.502], portSaid: [32.302, 31.265], ismailia: [32.272, 30.604], suez: [32.526, 29.974],
        aqaba: [35.008, 29.527], betShean: [35.496, 32.497], haifa: [34.989, 32.818], cairo: [31.25, 30.063]
    };
    // ----- quadros -----
    const Q = [
        { id: 'parado', h: 'O gás que não sai', ar: 'غزة', cx: { d: [33.62, 31.05, 34.98, 31.98], m: [33.72, 31.02, 34.86, 32] },
          n: '0 m³', nl: 'produzidos pelo Gaza Marine desde a descoberta, em 2000',
          p: 'O campo fica a cerca de 36 km da costa e guarda perto de 30 bilhões de m³. Israel travou o projeto por anos: primeiro discutindo preço, depois alegando segurança. Em junho de 2023 deu um aval preliminar, com condições; em outubro veio a guerra.',
          ps: ['Os 36 km e os 30 bilhões de m³ são do Globes. Do centro do campo à costa mais próxima medimos cerca de 31 km no mapa: o campo é uma área, não um ponto.', 'O ano da descoberta é 2000 no Globes e no Global Energy Monitor; Baconi escreve 1999.', 'Quem descreve os entraves (preço, depois segurança) é Baconi, da Al-Shabaka. O Globes diz que o aval de 2023 dependia da segurança israelense e de conversas com o Egito.', 'Não achamos decisão de investimento nem obra até dezembro de 2026. O Global Energy Monitor já lista o projeto como cancelado.'],
          f: ['globes', 'baconi', 'gem', 'ne'], l: ['qaf'], q: 'Um recurso que não circula tem valor? Para quem ele já funciona, mesmo parado?', tag: '#gaza' },
        { id: 'vizinho', h: 'O gás vizinho corre', cx: { d: [32.9, 31.3, 35.6, 33.42], m: [33.35, 31.2, 35.35, 33.42] },
          n: '26,8 bilhões de m³', nl: 'de gás israelense em 2025, para uso interno e exportação',
          p: 'Ao norte do campo parado, três campos produzem: o Leviatã deu 11,0 bilhões de m³, o Tamar 10,0 e o Karish 5,8. A área de cada círculo segue esse volume. Em terra, a linha é a rede de gás de Israel.',
          ps: ['O círculo mostra quanto o campo produziu, não o tamanho dele. O centro é a posição do campo.', 'A rede em terra tem traçado de precisão alta na classificação do Global Energy Monitor. Cobre 619 km; a rede toda tem cerca de 1.000 km, segundo o relatório oficial.', 'Os dutos dos campos até a costa não estão desenhados: não achamos traçado aberto. O do Leviatã percorre 117,7 km até a plataforma, a cerca de 10 km da costa de Dor.', 'O trecho no mar entre Ashdod e Ashkelon entrou em operação em 2026, depois do ano destes números. A precisão dele é média.'],
          f: ['ng', 'gem', 'rotas', 'eia'], l: ['harvey', 'ziadah'], q: 'O que faz um campo virar fluxo e o do lado virar reserva parada, se o mar é o mesmo?', tag: '#levante' },
        { id: 'venda', h: 'Para quem se vende', cx: { d: [32.7, 29.25, 37.2, 32.72], m: [33.35, 29.2, 36.65, 32.72] },
          n: '12,4 bilhões de m³', nl: 'exportados em 2025: Egito 8,9 e Jordânia 3,5',
          p: 'O duto de Ashkelon a el-Arish vai pelo mar e contorna Gaza. Foi feito para levar gás do Egito a Israel; hoje leva gás de Israel ao Egito. Outra parte sai por Beit She’an, desce a rede da Jordânia até Aqaba e segue ao Egito.',
          ps: ['Saída por ponto em 2025, no relatório oficial: 5,4 pelo duto do mar, 6,8 pela Jordânia Norte e 0,2 pelo Mar Morto. A soma dá 12,4.', 'O Egito recebeu 8,9. Tirando os 5,4 do mar, 3,5 chegaram pela Jordânia: é uma subtração nossa sobre os números oficiais.', 'O duto do mar tem traçado de precisão média na classificação do Global Energy Monitor: serve para ver por onde passa, não para medir.', 'O caminho pela Jordânia e pelo Sinai não está desenhado: não achamos traçado aberto. Beit She’an e Aqaba são os pontos que a fonte cita.', 'O fluxo do Egito para Israel começou em 2008 e parou em 2012. O sentido atual é de 2020. O duto de Nitzana, em obra, ficou de fora.'],
          f: ['ng', 'wash', 'sp22', 'gem', 'rotas'], l: ['harvey', 'baconi'], q: 'O tubo é o mesmo. O que exatamente se inverteu?', tag: '#egito #jordania',
          tr: [['antes', 'Antes: 2008 a 2012'], ['hoje', 'Desde 2020']] },
        { id: 'canal', h: 'O canal que esvaziou', cx: { d: [30.1, 29.55, 34.9, 31.95], m: [31.1, 29.5, 34.75, 31.95] },
          n: 'De mais de 26 mil a 12.758', nl: 'navios por ano no Canal de Suez, de 2023 a 2025',
          p: 'A autoridade egípcia atribui a queda às guerras na região; navios mercantes foram atacados no Mar Vermelho. A receita do canal caiu de US$ 10,25 bilhões em 2023 para US$ 3,99 bilhões em 2024.',
          ps: ['Estes números são de ano civil. O Egito também publica por ano fiscal (julho a junho), e as duas séries não se misturam.', 'No ano fiscal 2025/26 a receita subiu 23%, para US$ 4,67 bilhões, e a passagem de navios subiu 10%. Os dois ainda estão abaixo do que se previa antes da crise.', 'A linha é o canal na base Natural Earth, na escala 1:10 milhões. A grossura não representa volume.'],
          f: ['ap', 'ahram', 'ahram28', 'ne'], l: ['marx', 'harvey'], q: 'Para Marx, o tempo de circulação não cria valor. Por que então se paga tanto para encurtá-lo?', tag: '#suez',
          bar: [['2023', 26000, 'mais de 26 mil'], ['2024', 13213, '13.213'], ['2025', 12758, '12.758']] },
        { id: 'imec', h: 'O corredor prometido', cx: { d: [-11, 6, 92, 60], m: [-9, -12, 88, 60] },
          n: '0 km', nl: 'de traçado publicado no memorando do corredor',
          p: 'O IMEC foi anunciado em 9 de setembro de 2023. O memorando fala em ligar a Índia ao Golfo e o Golfo à Europa, mas não traz mapa nem cita porto. Por isso este mapa mostra quem assinou, e não uma rota.',
          ps: ['Assinam: Arábia Saudita, União Europeia, Índia, Emirados, França, Alemanha, Itália e Estados Unidos (fora do mapa).', 'Israel e Jordânia aparecem no texto só como lugares por onde a carga pode passar. A Palestina não é citada.', 'O memorando diz que não cria direitos nem obrigações pelo direito internacional.', 'Em junho de 2026 faltavam 269 km de trilhos entre al-Ghuwaifat, nos Emirados, e Haradh, na Arábia Saudita, segundo o Middle East Institute. O mesmo texto lista Israel e Jordânia como signatários; o memorando, não.', 'As fronteiras são as da Natural Earth, que mostra quem controla cada área, não quem é reconhecido.'],
          f: ['memo', 'mei', 'ne'], l: ['ziadah', 'harvey'], q: 'Quem assina, quem é só passagem e quem nem é citado?', tag: '#imec' }
    ];
    // ----- mapa mudo -----
    const M = {
        cx: { d: [31.3, 29.2, 36.9, 33.45], m: [31.9, 29.15, 36.4, 33.45] },
        pts: [['gazaMarine', P.gazaMarine], ['leviata', P.leviata], ['arish', P.arish], ['suez', [32.342, 30.745]], ['aqaba', P.aqaba], ['ashdod', P.ashdod]],
        nome: { gazaMarine: 'Gaza Marine', leviata: 'Leviatã', arish: 'el-Arish', suez: 'Canal de Suez', aqaba: 'Aqaba, na Jordânia', ashdod: 'Ashdod' },
        q: [
            { t: 'Toque no campo que foi descoberto em 2000 e nunca produziu.', a: 'gazaMarine', why: 'É o Gaza Marine, a cerca de 36 km da costa de Gaza. Nenhuma linha sai dele.' },
            { t: 'Toque no campo que mais produziu em 2025.', a: 'leviata', why: 'É o Leviatã, com 11,0 bilhões de m³. Os campos em produção ficam ao norte; o campo palestino, ao sul.' },
            { t: 'O gás sai de Ashkelon pelo mar. Onde ele chega?', a: 'arish', why: 'Chega a el-Arish, no Sinai, depois de contornar Gaza.' },
            { t: 'Outra parte vai ao Egito por terra, pela Jordânia. Por qual destes pontos ela passa?', a: 'aqaba', why: 'Passa por Aqaba. O gás entra na Jordânia por Beit She’an, desce a rede jordaniana até Aqaba e segue ao Egito. Israel aprovou essa rota em fevereiro de 2022.' },
            { t: 'Toque na passagem que perdeu mais da metade da receita em 2024.', a: 'suez', why: 'É o Canal de Suez. Passaram 13.213 navios em 2024, contra mais de 26 mil em 2023, e a receita caiu de US$ 10,25 bilhões para US$ 3,99 bilhões.' }
        ]
    };

    const RC = { i: 0, var: '', base: null, tr: 'hoje', pausa: false, ok: false, m: null, ped: null };
    window.RC_DADOS = { fontes: F, quadros: Q, mudo: M, estado: RC };

    // ----- projeção (Mercator) e desenho -----
    const TAM = { d: [840, 600], m: [400, 430] };
    const my = la => Math.log(Math.tan(Math.PI / 4 + la * Math.PI / 360)) * 180 / Math.PI;
    function proj(cx, vk) {
        const [W, H] = TAM[vk], b = cx[vk], y0 = my(b[1]), y1 = my(b[3]);
        const k = Math.min(W / (b[2] - b[0]), H / (y1 - y0)), ox = (W - k * (b[2] - b[0])) / 2, oy = (H - k * (y1 - y0)) / 2;
        const f = p => [ox + (p[0] - b[0]) * k, oy + (y1 - my(p[1])) * k];
        f.k = k; f.W = W; f.H = H; f.km = 111.32 * Math.cos((b[1] + b[3]) / 2 * Math.PI / 180) / k;
        return f;
    }
    const dec = (a, k) => { let x = 0, y = 0; const o = []; for (let i = 0; i < a.length; i += 2) { x += a[i]; y += a[i + 1]; o.push([x / k, y / k]); } return o; };
    function caminho(f, anel, fecha) {
        let s = '', fora = true, ax = 0, ay = 0, n = 0;
        const L = 60;
        const pts = anel.map(f);
        const bx = [Infinity, Infinity, -Infinity, -Infinity];
        pts.forEach(p => { bx[0] = Math.min(bx[0], p[0]); bx[1] = Math.min(bx[1], p[1]); bx[2] = Math.max(bx[2], p[0]); bx[3] = Math.max(bx[3], p[1]); });
        if (bx[2] < -L || bx[0] > f.W + L || bx[3] < -L || bx[1] > f.H + L) return '';
        pts.forEach((p, i) => {
            const x = Math.max(-4000, Math.min(4000, p[0])), y = Math.max(-4000, Math.min(4000, p[1]));
            if (i && Math.abs(x - ax) < .7 && Math.abs(y - ay) < .7 && i < pts.length - 1) return;
            s += (fora ? 'M' : 'L') + r1(x) + ' ' + r1(y); fora = false; ax = x; ay = y; n++;
        });
        return n > 1 ? s + (fecha ? 'Z' : '') : '';
    }
    const reta = p => 'M' + p.map(q => r1(q[0]) + ' ' + r1(q[1])).join('L');
    // traçados publicados: rede em terra, trecho Ashdod–Ashkelon e duto do mar (de el-Arish a Ashkelon)
    const duto = k => RC.base.dutos[k].map(a => dec(a, RC.base.dutos.k));
    const emg = volta => { const g = duto('emg')[0]; return volta ? g : g.slice().reverse(); };
    const rede = f => `<g class="rc-rede">${duto('rede').concat(duto('mar26')).map(g => `<path d="${reta(g.map(f))}"/>`).join('')}</g>`;
    const canal = () => { const S = RC.base.perto.linhas.filter(l => l[0] === 'Suez Canal').flatMap(l => l[1]).map(a => dec(a, 1000)).map(a => (a[0][1] < a[a.length - 1][1] ? a.slice().reverse() : a)).sort((a, b) => b[0][1] - a[0][1]); return S.flat(); };
    // círculo com área proporcional ao volume, em bilhões de m³
    const bola = (p, v, k, cls) => `<circle class="rc-bola ${cls || ''}" data-v="${v}" cx="${r1(p[0])}" cy="${r1(p[1])}" r="${Math.round(k * Math.sqrt(v) * 100) / 100}"/>`;
    // IMEC: quem assina, quem só é passagem
    const ASSINA = ['India', 'Saudi Arabia', 'United Arab Emirates', 'France', 'Germany', 'Italy'], PASSA = ['Israel', 'Jordan'];
    const UE = ['Austria', 'Belgium', 'Bulgaria', 'Croatia', 'Cyprus', 'Czechia', 'Denmark', 'Estonia', 'Finland', 'Greece', 'Hungary', 'Ireland', 'Latvia', 'Lithuania', 'Luxembourg', 'Malta', 'Netherlands', 'Poland', 'Portugal', 'Romania', 'Slovakia', 'Slovenia', 'Spain', 'Sweden', 'Åland'];
    const PAL = ['Gaza', 'Cisjordania'];
    function fundo(f, vk, longe) {
        const B = RC.base[longe ? 'longe' : 'perto'], g = { t: '', p: '', o: '', a: '', u: '', i: '' };
        B.p.forEach(([n, as]) => { const d = as.map(a => caminho(f, dec(a, B.k), true)).join(''); if (d) g[PAL.includes(n) ? 'p' : (n === 'Gola' || n === 'Latrun') ? 'o' : longe && ASSINA.includes(n) ? 'a' : longe && UE.includes(n) ? 'u' : longe && PASSA.includes(n) ? 'i' : 't'] += `<path d="${d}"/>`; });
        let s = `<rect class="rc-mar" width="${f.W}" height="${f.H}"/><g class="rc-terra">${g.t}</g>${longe ? `<g class="rc-ue">${g.u}</g><g class="rc-assina">${g.a}</g><g class="rc-passa">${g.i}</g>` : ''}<g class="rc-ocup">${g.o}</g><g class="rc-pal">${g.p}</g>`;
        if (!longe) {
            s += `<g class="rc-lago">${B.lagos.map(([, as]) => `<path d="${as.map(a => caminho(f, dec(a, B.k), true)).join('')}"/>`).join('')}</g>`;
            s += `<g class="rc-rio">${B.linhas.filter(l => l[0] === 'Jordan').map(([, as]) => `<path d="${as.map(a => caminho(f, dec(a, B.k))).join('')}"/>`).join('')}</g>`;
        }
        return s;
    }
    function escala(f) {
        const ops = [10, 20, 50, 100, 200, 500, 1000, 2000], alvo = f.W * .22 * f.km, km = ops.filter(v => v <= alvo).pop() || 10, w = km / f.km;
        return `<g class="rc-esc"><path d="M14 ${f.H - 20}v6h${r1(w)}v-6"/><text x="${r1(14 + w / 2)}" y="${f.H - 24}" text-anchor="middle">${km.toLocaleString('pt-BR')} km</text></g>`;
    }
    // t(): rótulo; cls muda a cor. dx, dy em px do desenho
    const rot = (p, dx, dy, txt, cls, anc) => `<text class="rc-t ${cls || ''}" x="${r1(p[0] + dx)}" y="${r1(p[1] + dy)}"${anc ? ` text-anchor="${anc}"` : ''}>${txt}</text>`;
    const pais = (f, ll, txt, cls) => { const p = f(ll); return `<text class="rc-pais ${cls || ''}" x="${r1(p[0])}" y="${r1(p[1])}" text-anchor="middle">${txt}</text>`; };
    const cidade = p => `<rect class="rc-cid" x="${r1(p[0] - 3.5)}" y="${r1(p[1] - 3.5)}" width="7" height="7" rx="1.5"/>`;
    const campo = (p, cls) => `<g class="rc-campo ${cls || ''}"><circle cx="${r1(p[0])}" cy="${r1(p[1])}" r="9"/>${/is-parado/.test(cls || '') ? `<path d="M${r1(p[0] - 6.4)} ${r1(p[1] + 6.4)}L${r1(p[0] + 6.4)} ${r1(p[1] - 6.4)}"/>` : `<circle class="rc-miolo" cx="${r1(p[0])}" cy="${r1(p[1])}" r="3.5"/>`}</g>`;
    // fluxo = contorno + cor + brilho que corre + setas; a seta sozinha já diz o sentido quando está pausado
    function fluxo(f, id, g, w, cls, nSetas) {
        const d = reta(g.map(f)), S = [];
        const q = document.createElementNS('http://www.w3.org/2000/svg', 'path'); q.setAttribute('d', d);
        const L = q.getTotalLength(), t = Math.max(8, Math.min(13, w * 1.25 + 2));
        for (let i = 1; i <= nSetas; i++) {
            const at = L * (id === 'emg' ? (nSetas === 1 ? .55 : i === 1 ? .36 : .7) : /is-duplo/.test(cls) ? (i === 1 ? .05 : .95) : i === nSetas ? .93 : i / (nSetas + .1)), a = q.getPointAtLength(Math.max(0, at - 2)), b = q.getPointAtLength(Math.min(L, at + 2)), an = Math.atan2(b.y - a.y, b.x - a.x) * 180 / Math.PI + (/is-duplo/.test(cls) && i === 1 ? 180 : 0);
            S.push(`<path class="rc-seta" transform="translate(${r1((a.x + b.x) / 2)} ${r1((a.y + b.y) / 2)}) rotate(${r1(an)})" d="M${r1(t)} 0L${r1(-t * .75)} ${r1(-t * .85)}L${r1(-t * .35)} 0L${r1(-t * .75)} ${r1(t * .85)}Z"/>`);
        }
        return `<g class="rc-fluxo ${cls || ''}" data-rota="${id}"><path class="rc-borda" d="${d}" stroke-width="${r1(w + 4)}"/><path class="rc-cor" d="${d}" stroke-width="${r1(w)}"/><path class="rc-brilho" d="${d}" stroke-width="${r1(Math.max(1.6, w * .32))}"/>${S.join('')}</g>`;
    }
    function desenho(qd, vk) {
        const so = vk === 'd', f = proj(qd.cx, vk), longe = qd.id === 'imec', p = k => f(P[k]);
        let s = fundo(f, vk, longe), r = '';
        const T = (k, dx, dy, txt, cls, anc) => { r += rot(p(k), dx, dy, txt, cls, anc); };
        if (qd.id === 'parado') {
            const a = p('gazaMarine'), b = p('gaza');
            s += campo(a, 'is-parado is-grande') + cidade(b);
            T('gazaMarine', 0, -34, 'Gaza Marine', 'rc-t-g', 'middle'); T('gazaMarine', 0, -18, 'nunca produziu', '', 'middle');
            r += `<text class="rc-t rc-t-ar" x="${r1(b[0] + (so ? 16 : 10))}" y="${r1(b[1] + 4)}" direction="rtl" lang="ar" text-anchor="end">غزة</text>`;
            T('gaza', so ? 16 : 10, so ? 27 : 23, 'Gaza', 'rc-t-g');
            r += pais(f, so ? [34.8, 31.42] : [34.74, 31.38], 'Israel') + pais(f, so ? [34.05, 31.12] : [34.05, 31.09], 'Egito (Sinai)') + pais(f, so ? [33.88, 31.82] : [33.98, 31.86], 'Mediterrâneo', 'is-mar');
        } else if (qd.id === 'vizinho') {
            const k = so ? 7.6 : 4.9, R = v => k * Math.sqrt(v);
            s += rede(f) + bola(p('leviata'), 11, k) + bola(p('tamar'), 10, k) + bola(p('karish'), 5.8, k) + campo(p('gazaMarine'), 'is-parado') + `<path class="rc-plat" d="M${r1(p('platLev')[0])} ${r1(p('platLev')[1] - 6)}l6 6l-6 6l-6-6z"/>` + cidade(p('haifa')) + cidade(p('ashdod'));
            T('leviata', 0, -R(11) - 8, 'Leviatã 11,0', 'rc-t-gas', 'middle'); T('tamar', so ? R(10) + 6 : 0, so ? 5 : R(10) + 17, 'Tamar 10,0', 'rc-t-gas', so ? '' : 'middle'); T('karish', R(5.8) + 6, 5, 'Karish 5,8', 'rc-t-gas');
            T('platLev', -10, so ? 5 : 18, so ? 'plataforma do Leviatã' : 'plataforma', '', 'end');
            T('gazaMarine', -15, 0, 'Gaza Marine', 'rc-t-g', 'end'); T('gazaMarine', -15, 15, 'parado', '', 'end');
            T('haifa', -9, 1, 'Haifa', '', 'end'); T('ashdod', -9, 4, 'Ashdod', '', 'end');
            r += pais(f, so ? [35.36, 32.86] : [35.16, 32.95], 'Israel') + pais(f, so ? [35.22, 31.95] : [35.13, 31.95], 'Cisjordânia', 'is-pal') + (so ? pais(f, [33.3, 32.2], 'Mediterrâneo', 'is-mar') : '');
            r += `<text class="rc-t rc-t-pal" x="${r1(f([34.36, 31.4])[0] + 8)}" y="${r1(f([34.4, 31.34])[1])}">Gaza</text>`;
        } else if (qd.id === 'venda') {
            const antes = RC.tr === 'antes', k = so ? 6.4 : 5, g = emg(antes), sul = [35.525, 31.14];
            if (!antes) s += rede(f);
            s += fluxo(f, 'emg', g, so ? 4.5 : 4, '', 2);
            if (!antes) s += bola(p('ashkelon'), 5.4, k) + bola(p('betShean'), 6.8, k) + bola(f(sul), .2, k);
            else s += cidade(p('ashkelon'));
            s += cidade(p('arish')); if (!antes) s += cidade(p('aqaba'));
            T('arish', -9, 16, 'el-Arish', '', 'end');
            const m = f([34.15, 31.41]);
            if (antes) { T('ashkelon', 9, -5, 'Ashkelon'); r += rot(m, -14, -8, 'gás do Egito', 'rc-t-gas', 'end') + rot(m, -14, 8, 'para Israel', 'rc-t-gas', 'end'); }
            else {
                T('ashkelon', -4, -k * 2.33 - (so ? 23 : 20), 'Ashkelon', '', 'end'); T('ashkelon', -4, -k * 2.33 - 6, '5,4', 'rc-t-gas', 'end');
                T('betShean', k * 2.61 + 6, -2, 'Beit She’an'); T('betShean', k * 2.61 + 6, 14, '6,8', 'rc-t-gas');
                r += rot(f(sul), 8, 4, so ? 'Mar Morto 0,2' : '0,2', 'rc-t-gas');
                T('aqaba', 9, -4, 'Aqaba'); T('aqaba', 9, 12, so ? 'parte segue ao Egito' : 'segue ao Egito');
            }
            r += pais(f, so ? [34.72, 30.75] : [34.8, 30.7], 'Israel') + pais(f, [33.72, 30.1], 'Egito (Sinai)') + pais(f, so ? [36.4, 31.7] : [36.25, 31.6], 'Jordânia') + (so ? pais(f, [35.25, 32.0], 'Cisjordânia', 'is-pal') : '');
            r += `<text class="rc-t rc-t-pal" x="${r1(f([34.4, 31.38])[0] + 7)}" y="${r1(f([34.4, 31.32])[1])}">Gaza</text>`;
        } else if (qd.id === 'canal') {
            const g = canal();
            s += fluxo(f, 'suez', g, 5, 'is-navio is-duplo', 2);
            ['portSaid', 'ismailia', 'suez', 'cairo', 'gaza', 'arish'].forEach(k => { s += cidade(p(k)); });
            T('portSaid', -10, 0, 'Port Said', '', 'end'); T('ismailia', -10, 4, 'Ismailia', '', 'end'); T('suez', -10, 2, 'Suez', '', 'end'); T('cairo', 9, 4, 'Cairo'); T('arish', 0, 18, 'el-Arish', '', 'middle'); T('gaza', so ? 9 : -9, so ? 12 : -8, 'Gaza', 'rc-t-pal', so ? '' : 'end');
            const m = f([32.32, 30.85]); r += rot(m, 16, 4, 'Canal de Suez', 'rc-t-navio');
            r += pais(f, so ? [33.7, 30.35] : [33.6, 30.3], 'Sinai') + pais(f, so ? [31.2, 30.75] : [31.62, 30.55], so ? 'Delta do Nilo' : '') + pais(f, [33.4, 31.7], 'Mediterrâneo', 'is-mar');
        } else {
            r += pais(f, [78.5, 22], 'Índia', 'is-pal') + pais(f, so ? [44.8, 23.2] : [44.5, 22.4], so ? 'Arábia Saudita' : 'Arábia S.', 'is-pal') + pais(f, so ? [61.4, 23.7] : [61.6, 23.2], 'Emirados') + pais(f, so ? [2.4, 46.4] : [2.6, 45.6], 'França', 'is-pal') + pais(f, so ? [10.3, 51] : [12, 51.4], 'Alemanha', 'is-pal') + pais(f, so ? [13.5, 41.6] : [13, 40.6], 'Itália', 'is-pal');
            const pa = f([35.0, 31.7]); s += `<circle class="rc-ponto-pal" cx="${r1(pa[0])}" cy="${r1(pa[1])}" r="5"/>`; r += rot(pa, -10, so ? 6 : 5, 'Palestina: não citada', 'rc-t-pal', 'end');
            r += rot(f([36.6, 31]), so ? 8 : 6, so ? 4 : 4, 'Jordânia', '') + rot(f([35, 32.7]), 6, so ? -12 : -9, 'Israel', '');
        }
        return moldura(f, s, r, descricao(qd));
    }
    const moldura = (f, s, r, d) => `<svg class="rc-svg" viewBox="0 0 ${f.W} ${f.H}" role="img" aria-label="${e(d)}">${s}<g class="rc-rots">${r}</g>${escala(f)}</svg>`;
    const descricao = q => `Mapa: ${q.h}. ${q.p}`;

    // ----- cartão -----
    const li = a => a.map(x => `<li>${e(x)}</li>`).join('');
    const ref = k => `<li>${e(F[k].t)} Disponível em: <a href="${e(typeof safeUrl === 'function' ? safeUrl(F[k].u) : F[k].u)}" target="_blank" rel="noopener noreferrer">${e(F[k].u.replace(/^https:\/\//, '').slice(0, 58))}${F[k].u.length > 66 ? '…' : ''}</a>. Acesso em: ${ACESSO}.</li>`;
    function cartao(q) {
        const bar = q.bar ? `<div class="rc-barras" role="img" aria-label="${e(q.bar.map(b => b[0] + ': ' + b[2]).join('; '))}">${q.bar.map(b => `<div><span>${b[0]}</span><i style="width:${r1(b[1] / 26000 * 100)}%"></i><b>${b[2]}</b></div>`).join('')}</div>` : '';
        const tr = q.tr ? `<div class="rc-troca" role="group" aria-label="Sentido do duto Ashkelon a el-Arish">${q.tr.map(([k, t]) => `<button type="button" data-rc-tr="${k}" aria-pressed="${RC.tr === k}">${t}</button>`).join('')}</div>` : '';
        return `<h4 class="rc-c-h" id="rc-c-h" tabindex="-1">${e(q.h)}</h4>
            <p class="rc-num"><b>${e(q.n)}</b> <span>${e(q.nl)}</span></p>${tr}${bar}
            <p class="rc-p">${e(q.p)}</p>
            <p class="rc-src">Fontes: ${q.f.map(k => e(F[k].c)).join('; ')}.</p>
            <p class="rc-q"><b>Para pensar</b> ${e(q.q)}</p>
            <button type="button" class="rc-btn" data-rc-grim="${q.id}">${jaGuardada(q) ? 'Guardado no grimório' : 'Guardar no grimório'}</button>
            <details class="rc-det"><summary>Ressalvas, fontes e leituras</summary><ul>${li(q.ps)}</ul><h5>Fontes completas</h5><ul>${q.f.map(ref).join('')}</ul><h5>Para ler</h5><ul>${q.l.map(ref).join('')}</ul></details>`;
    }

    // ----- mapa mudo -----
    function mudoSvg(vk) {
        const f = proj(M.cx, vk), m = RC.m, at = M.q[m.k];
        let s = fundo(f, vk, false);
        if (m.fim || m.r) s += rede(f) + fluxo(f, 'emg', emg(false), 3.6, '', 1);
        let b = '', r = '';
        M.pts.forEach(([k, ll]) => {
            const p = f(ll), certo = m.r && k === at.a, erro = m.r && k === m.r && k !== at.a;
            b += `<g class="rc-alvo${certo ? ' is-certo' : ''}${erro ? ' is-erro' : ''}" ${m.r || m.fim ? '' : `tabindex="0" role="button" data-rc-pt="${k}" aria-label="Ponto ${M.pts.findIndex(x => x[0] === k) + 1}"`}><circle class="rc-alvo-t" cx="${r1(p[0])}" cy="${r1(p[1])}" r="${vk === 'd' ? 22 : 20}"/><circle class="rc-alvo-c" cx="${r1(p[0])}" cy="${r1(p[1])}" r="12"/><text x="${r1(p[0])}" y="${r1(p[1] + 4.5)}" text-anchor="middle">${certo ? '✓' : erro ? '✕' : M.pts.findIndex(x => x[0] === k) + 1}</text></g>`;
            if (m.fim || certo || erro) r += rot(p, 0, k === 'ashdod' ? -18 : 28, e(M.nome[k].replace(', na Jordânia', '')), 'rc-t-g', 'middle');
        });
        return `<svg class="rc-svg" viewBox="0 0 ${f.W} ${f.H}" role="group" aria-label="Mapa sem nomes, com seis pontos numerados">${s}${b}<g class="rc-rots">${r}</g>${escala(f)}</svg>`;
    }
    function mudoCartao() {
        const m = RC.m;
        if (m.fim) {
            const rev = m.er.length ? `<p class="rc-p">Vale rever: ${m.er.map(k => e(M.nome[k])).join(', ')}.</p>` : '<p class="rc-p">Você achou todos na primeira tentativa.</p>';
            return `<h4 class="rc-c-h" id="rc-c-h" tabindex="-1">Mapa mudo: fim</h4><p class="rc-num"><b>${m.ok} de ${M.q.length}</b> <span>pontos achados</span></p>${rev}<p class="rc-q"><b>Para pensar</b> Que lugar da Palestina este mapa mostra e qual ele ainda esconde?</p><button type="button" class="rc-btn" data-rc-mudo="1">Tentar de novo</button>`;
        }
        const q = M.q[m.k], cer = m.r === q.a;
        const seg = m.k + 1 < M.q.length ? 'Próxima pergunta' : 'Ver o resultado';
        return `<h4 class="rc-c-h" id="rc-c-h" tabindex="-1">Mapa mudo</h4><p class="rc-mk">Pergunta ${m.k + 1} de ${M.q.length}</p><p class="rc-perg">${e(q.t)}</p>` + (m.r
            ? `<div class="rc-fb ${cer ? 'is-ok' : 'is-no'}"><p><b>${cer ? 'Certo!' : `Não é esse. Você tocou em ${e(M.nome[m.r])}.`}</b> ${e(q.why)}</p></div><button type="button" class="rc-btn" data-rc-prox="1">${seg}</button>`
            : '<p class="rc-p">Os nomes sumiram. Toque no ponto do mapa.</p>');
    }

    // ----- montagem -----
    const variante = () => { const c = document.getElementById('rc-corpo'); return c && c.clientWidth && c.clientWidth < 640 ? 'm' : 'd'; };
    const nomes = Q.map(q => q.h).concat('Mapa mudo');
    function render(foco) {
        const c = document.getElementById('rc-corpo'); if (!c || !RC.base) return;
        RC.var = variante();
        const mudo = RC.i === Q.length, q = Q[RC.i], corre = !mudo && q.id === 'venda';
        const aberto = c.querySelector('.rc-det[open]') && foco !== 'passo';
        c.innerHTML = `<div class="rc-palco rc-${RC.var}${RC.pausa || parado() ? ' is-pausa' : ''}">
            <div class="rc-mapa">${mudo ? mudoSvg(RC.var) : desenho(q, RC.var)}</div>
            <div class="rc-barra">
                <button type="button" class="rc-seg" data-rc-ir="-1" aria-label="Quadro anterior"${RC.i ? '' : ' disabled'}>‹</button>
                <ol class="rc-passos">${nomes.map((n, i) => `<li><button type="button" data-rc-q="${i}" aria-label="${i + 1}. ${e(n)}"${i === RC.i ? ' aria-current="step"' : ''}><b>${i < Q.length ? i + 1 : '?'}</b><span>${e(n)}</span></button></li>`).join('')}</ol>
                <button type="button" class="rc-seg" data-rc-ir="1" aria-label="Próximo quadro"${RC.i < Q.length ? '' : ' disabled'}>›</button>
            </div>
            <div class="rc-pe">${corre && !parado() ? `<button type="button" class="rc-pausar" data-rc-pausa="1" aria-pressed="${RC.pausa}">${RC.pausa ? 'Soltar o fluxo' : 'Pausar o fluxo'}</button>` : ''}
                <ul class="rc-leg" aria-label="Legenda">${legenda(mudo ? 'mudo' : q.id)}</ul></div>
            <div class="rc-card">${mudo ? mudoCartao() : cartao(q)}</div>
        </div>`;
        c.setAttribute('aria-busy', 'false');
        if (aberto) { const d = c.querySelector('.rc-det'); if (d) d.open = true; }
        if (foco === 'passo') { const s = document.getElementById('rc-status'); if (s) s.textContent = `Quadro ${RC.i + 1} de ${nomes.length}: ${nomes[RC.i]}`; }
        const alvo = foco && foco !== 'passo' ? c.querySelector(foco) : null; if (alvo) alvo.focus({ preventScroll: true });
    }
    function legenda(id) {
        const L = { vol: ['is-vol', 'área do círculo: bilhões de m³ em 2025'], rede: ['is-rede', 'rede de gás de Israel'], gas: ['is-gas', 'duto do mar, com o sentido do gás'], par: ['is-par', 'nunca produziu'], plat: ['is-plat', 'plataforma no mar'], nav: ['is-nav', 'navios nos dois sentidos'], assina: ['is-assina', 'assina o memorando'], ue: ['is-ue', 'assina pela União Europeia'], passa: ['is-passa', 'citado só como passagem'], pal: ['is-pal', 'Palestina'], ocup: ['is-ocup', 'Golã sírio, ocupado por Israel'] };
        return ({ mudo: ['pal', 'ocup'], parado: ['par', 'pal'], vizinho: ['vol', 'rede', 'plat', 'par', 'pal'].concat(RC.var === 'd' ? ['ocup'] : []), venda: RC.tr === 'antes' ? ['gas', 'pal'] : ['gas', 'vol', 'rede', 'pal'], canal: ['nav', 'pal'], imec: ['assina', 'ue', 'passa', 'pal'] }[id]).map(k => `<li class="${L[k][0]}"><i aria-hidden="true"></i>${L[k][1]}</li>`).join('');
    }
    function ir(i, foco) { RC.i = Math.max(0, Math.min(Q.length, i)); if (RC.i === Q.length) RC.m = { k: 0, r: null, ok: 0, er: [], fim: false }; if (RC.i !== 2) RC.tr = 'hoje'; render('passo'); if (foco) { const b = document.querySelector(foco); if (b && !b.disabled) b.focus({ preventScroll: true }); else { const h = document.getElementById('rc-c-h'); if (h) h.focus({ preventScroll: true }); } } }
    function responde(k) { const m = RC.m; if (!m || m.r || m.fim) return; const q = M.q[m.k]; m.r = k; if (k === q.a) m.ok++; else m.er.push(q.a); render('[data-rc-prox]'); const s = document.getElementById('rc-status'); if (s) s.textContent = (k === q.a ? 'Certo. ' : 'Não é esse. ') + q.why; }

    // ----- grimório (mesmo fluxo da Soberania) -----
    const linha = t => String(t || '').replace(/\s+/g, ' ').replace(/={3,}/g, '=').trim();
    const titulo = q => `=== Rotas do capital: ${linha(q.h)} ===`;
    function jaGuardada(q) { const n = document.getElementById('grimoire-notes'); return !!(n && n.value && n.value.includes(titulo(q))); }
    function guardar(id, btn) {
        const q = Q.find(x => x.id === id), n = document.getElementById('grimoire-notes'); if (!q) return;
        const av = t => { if (typeof showToast === 'function') showToast(t); };
        if (!n || typeof saveGrimoireNotes !== 'function') { av('O grimório não abriu nesta página.'); return; }
        if (typeof GRIM !== 'undefined' && !GRIM.loaded && typeof initGrimoireNotes === 'function') { try { initGrimoireNotes(); } catch (er) { /* segue */ } }
        if (n.value.includes(titulo(q))) { av('Este quadro já está no grimório.'); }
        else {
            const L = [`• ${linha(q.n)} ${linha(q.nl)}`, `• ${linha(q.p)}`].concat(q.ps.map(x => `• Ressalva: ${linha(x)}`), ['• Fontes:'], q.f.map(k => `  ◦ ${linha(F[k].t)} ${F[k].u}. Acesso em: ${ACESSO}.`), ['• Para ler:'], q.l.map(k => `  ◦ ${linha(F[k].t)} ${F[k].u}.`), [`• Para pensar: ${linha(q.q)}`, '• Minha leitura: ', `#rotas-do-capital ${q.tag}`]);
            n.value += `\n\n${titulo(q)}\n${L.join('\n')}\n`; saveGrimoireNotes(); av('Quadro guardado no grimório, como uma ficha nova.');
        }
        if (btn) { btn.textContent = 'Guardado no grimório'; }
    }

    function clique(ev) {
        const t = ev.target.closest('[data-rc-q],[data-rc-ir],[data-rc-tr],[data-rc-pausa],[data-rc-grim],[data-rc-pt],[data-rc-prox],[data-rc-mudo],[data-rc-denovo]'); if (!t) return;
        const g = a => t.getAttribute(a);
        if (t.hasAttribute('data-rc-q')) ir(+g('data-rc-q'), `[data-rc-q="${g('data-rc-q')}"]`);
        else if (t.hasAttribute('data-rc-ir')) ir(RC.i + +g('data-rc-ir'), `[data-rc-ir="${g('data-rc-ir')}"]`);
        else if (t.hasAttribute('data-rc-tr')) { RC.tr = g('data-rc-tr'); render(`[data-rc-tr="${RC.tr}"]`); }
        else if (t.hasAttribute('data-rc-pausa')) { RC.pausa = !RC.pausa; render('[data-rc-pausa]'); }
        else if (t.hasAttribute('data-rc-grim')) guardar(g('data-rc-grim'), t);
        else if (t.hasAttribute('data-rc-pt')) responde(g('data-rc-pt'));
        else if (t.hasAttribute('data-rc-prox')) { const m = RC.m; m.r = null; if (m.k + 1 < M.q.length) m.k++; else m.fim = true; render('#rc-c-h'); }
        else if (t.hasAttribute('data-rc-mudo')) ir(Q.length, '#rc-c-h');
        else if (t.hasAttribute('data-rc-denovo')) carrega();
    }
    function tecla(ev) { if ((ev.key === 'Enter' || ev.key === ' ') && ev.target.closest && ev.target.closest('[data-rc-pt]')) { ev.preventDefault(); responde(ev.target.closest('[data-rc-pt]').getAttribute('data-rc-pt')); } }

    function carrega() {
        const c = document.getElementById('rc-corpo'); if (!c || RC.ped) return;
        c.setAttribute('aria-busy', 'true'); c.innerHTML = '<p class="rc-estado" role="status">Preparando o mapa…</p>';
        const ab = 'AbortController' in window ? new AbortController() : null, tm = setTimeout(() => ab && ab.abort(), 15000);
        RC.ped = fetch('data/rotas-base.json?v=' + encodeURIComponent(APP_VERSION.replace(/-.*/, '')), ab ? { signal: ab.signal } : {}).then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
            .then(d => { if (!d || !d.perto || !d.longe || !Array.isArray(d.perto.p) || !d.dutos) throw new Error('formato'); RC.base = d; render(); })
            .catch(() => { c.setAttribute('aria-busy', 'false'); c.innerHTML = `<div class="rc-estado" role="alert"><p>${navigator.onLine ? 'O mapa não chegou.' : 'Sem internet agora: o mapa ainda não foi guardado neste aparelho.'}</p><button type="button" class="rc-btn" data-rc-denovo="1">Tentar de novo</button></div>`; })
            .finally(() => { clearTimeout(tm); RC.ped = null; });
    }
    window.rcInit = function () {
        const c = document.getElementById('rc-corpo'); if (!c || RC.ok) return; RC.ok = true;
        c.addEventListener('click', clique); c.addEventListener('keydown', tecla);
        if ('ResizeObserver' in window) { let tm = 0; new ResizeObserver(() => { clearTimeout(tm); tm = setTimeout(() => { if (RC.base && RC.var && variante() !== RC.var) render(); }, 120); }).observe(c); }
        // fora da tela, o fluxo para
        if ('IntersectionObserver' in window) new IntersectionObserver(es => c.classList.toggle('is-longe', !es[es.length - 1].isIntersecting)).observe(c);
        carrega();
    };
    window.rcQuadro = i => ir(i);
    window.rcInit();
})();
