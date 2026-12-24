// Al-Mizan: Palestina histórica no tempo, funções para a página e início do site.
// Parte 18 de 18. As partes carregam em ordem pelo index.html e dividem as mesmas variáveis globais.
        // =====================================================================
        // 16. v12: A PALESTINA HISTÓRICA NO TEMPO (MAPA ANIMADO)
        // Contornos reais em data/limites.json (3.12.0); porcentagens das fontes citadas.
        // Sem traçado aberto confiável, nada é desenhado (terras de 1945, Linha Amarela) ou vira ponto (Yafa em 1947, Gush Katif).
        // =====================================================================
        // Cores vivas para aparecer sobre o satélite
        const H_PAL = '#3fd6c4', H_ISR = '#9db2ff', H_OCC = '#ff4f73', H_GOLD = '#f4c24f', H_IVORY = '#fffaf0';

        const H_JAFFA = [32.052, 34.752];
        const H_SETTLEMENTS = [['Ariel', 32.105, 35.17], ['Ma\'ale Adumim', 31.775, 35.30], ['Modi\'in Illit', 31.93, 35.04], ['Beitar Illit', 31.70, 35.11], ['Efrat (Gush Etzion)', 31.66, 35.15], ['Kiryat Arba', 31.53, 35.12], ['Givat Ze\'ev', 31.86, 35.17], ['Karnei Shomron', 32.17, 35.10], ['Ofra', 31.95, 35.26], ['Shilo', 32.05, 35.29], ['Elkana', 32.11, 35.03]];
        const H_KATIF = [31.37, 34.28];
        const H_LABELS = [['Akka', 'عكا', 32.925, 35.075], ['Haifa', 'حيفا', 32.80, 34.99], ['Safad', 'صفد', 32.965, 35.50], ['Nazaré', 'الناصرة', 32.70, 35.30], ['Jenin', 'جنين', 32.46, 35.30], ['Nablus', 'نابلس', 32.22, 35.26], ['Yafa', 'يافا', 32.05, 34.75], ['Al-Lidd', 'اللد', 31.95, 34.89], ['Ramallah', 'رام الله', 31.90, 35.20], ['Al-Quds', 'القدس', 31.78, 35.23], ['Ariha', 'أريحا', 31.86, 35.45], ['Al-Khalil', 'الخليل', 31.53, 35.10], ['Gaza', 'غزة', 31.50, 34.46], ['Bir al-Sab\'', 'بئر السبع', 31.25, 34.79]];

        // Aldeias e cidades despovoadas (posição do gazeteiro Mapping the Nakba)
        const H_VILLAGES = [
            { n: 'Al-Birwa', ar: 'البروة', d: 'Akka', y: 1948, lat: 32.9055, lng: 35.1787, t: 'Aldeia natal de Mahmoud Darwish. Despovoada em 1948; sobre suas terras surgiram os assentamentos agrícolas de Ahihud e Yas\'ur.' },
            { n: 'Saffuriyya', ar: 'صفورية', d: 'Nazaré', y: 1948, lat: 32.7519, lng: 35.2778, t: 'Aldeia do poeta Taha Muhammad Ali. Despovoada em 1948; no lugar, o moshav Tzippori.' },
            { n: 'Deir Yassin', ar: 'دير ياسين', d: 'Al-Quds', y: 1948, lat: 31.7862, lng: 35.1784, t: 'Massacre em 9 de abril de 1948, que acelerou o êxodo palestino.' },
            { n: 'Lifta', ar: 'لفتا', d: 'Al-Quds', y: 1948, lat: 31.7974, lng: 35.1962, t: 'Esvaziada em 1948; é uma das raras aldeias cujas casas de pedra ainda estão de pé, abandonadas.' },
            { n: 'Ayn Karim', ar: 'عين كارم', d: 'Al-Quds', y: 1948, lat: 31.7671, lng: 35.1620, t: 'Esvaziada em 1948; hoje é um bairro de Jerusalém (Ein Karem).' },
            { n: 'Al-Tantura', ar: 'الطنطورة', d: 'Haifa', y: 1948, lat: 32.6094, lng: 34.9174, t: 'Tomada em maio de 1948; alvo de denúncias de massacre e de um longo debate histórico em Israel.' },
            { n: 'Ijzim', ar: 'إجزم', d: 'Haifa', y: 1948, lat: 32.6452, lng: 34.9896, t: 'Uma das "aldeias do triângulo" do Carmelo, tomadas em julho de 1948.' },
            { n: 'Ayn Hawd', ar: 'عين حوض', d: 'Haifa', y: 1948, lat: 32.7015, lng: 34.9802, t: 'Transformada na vila de artistas israelense Ein Hod; parte dos moradores fundou Ein Hawd al-Jadida, a poucos quilômetros.' },
            { n: 'Al-Lidd (Lydda)', ar: 'اللد', d: 'Al-Ramla', y: 1948, lat: 31.9546, lng: 34.9001, t: 'Cidade de onde dezenas de milhares foram expulsos em julho de 1948 (a "marcha de Lydda").' },
            { n: 'Al-Majdal (Asqalan)', ar: 'المجدل', d: 'Gaza', y: 1948, lat: 31.6691, lng: 34.5867, t: 'Os últimos moradores palestinos foram transferidos para Gaza em 1950; hoje é Ashkelon.' },
            { n: 'Iqrit', ar: 'إقرث', d: 'Akka', y: 1948, lat: 33.0756, lng: 35.2756, t: 'Moradores retirados em 1948 com promessa de retorno; mesmo com decisão judicial favorável em 1951, a aldeia foi destruída naquele ano.' },
            { n: 'Kafr Bir\'im', ar: 'كفر برعم', d: 'Safad', y: 1948, lat: 33.0437, lng: 35.4142, t: 'Mesma história de Iqrit: retirada com promessa de volta e destruição em 1953. Restam as ruínas e a igreja.' },
            { n: 'Al-Faluja', ar: 'الفالوجة', d: 'Gaza', y: 1949, lat: 31.6247, lng: 34.7487, t: 'O "bolsão de Faluja" resistiu cercado até o armistício de 1949; depois os moradores partiram.' },
            { n: 'Bayt Jibrin', ar: 'بيت جبرين', d: 'Al-Khalil', y: 1948, lat: 31.6065, lng: 34.8965, t: 'Despovoada em outubro de 1948; as ruínas ficam junto ao kibutz Beit Guvrin.' },
            { n: 'Zir\'in', ar: 'زرعين', d: 'Jenin', y: 1948, lat: 32.5578, lng: 35.3270, t: 'Aldeia no vale de Marj Ibn Amer (Jezreel), despovoada em 1948.' },
            { n: 'Qaqun', ar: 'قاقون', d: 'Tulkarm', y: 1948, lat: 32.3603, lng: 34.9945, t: 'Tomada em junho de 1948, junto à futura linha de armistício.' },
            { n: 'Imwas', ar: 'عمواس', d: 'Al-Ramla', y: 1967, lat: 31.8406, lng: 34.9917, t: 'Destruída em 1967 com Yalu e Bayt Nuba; sobre as três aldeias foi criado o Parque Canadá.' },
            { n: 'Yalu', ar: 'يالو', d: 'Al-Ramla', y: 1967, lat: 31.8419, lng: 35.0233, t: 'Destruída em 1967 junto com Imwas e Bayt Nuba (Parque Canadá).' }
        ];

        const H_ERAS = [
            { year: '1945', short: 'Mandato', title: 'Palestina sob o Mandato Britânico', view: 'all',
              stat: { v: 6, dec: 0, pre: '~', suf: '%' }, statL: 'da terra era de propriedade judaica',
              desc: 'Cerca de dois terços da população eram árabes palestinos. As terras de propriedade judaica se concentravam na planície costeira, no vale de Jezreel e na Galileia oriental; o restante pertencia a proprietários árabes ou era terra pública do Mandato.',
              legend: [['ivory', 'Território do Mandato (sob administração britânica)']],
              src: 'Propriedade judaica em 1945: cerca de 6% da área total (mapa da ONU sobre os dados britânicos). Isto é PROPRIEDADE, não soberania. As terras não estão desenhadas: não achamos os lotes em base aberta.',
              wiki: 'Mandato Britânico da Palestina',
              layers: { mandateNeutral: [0.14, 0.9] } },
            { year: '1947', short: 'Partilha', title: 'Plano de Partilha da ONU (Resolução 181)', view: 'all',
              stat: { v: 56, dec: 0, pre: '', suf: '%' }, statL: 'do território proposto para o Estado judeu',
              desc: 'A ONU propôs um Estado judeu (56,5%), um Estado árabe (42,9%) e Jerusalém-Belém sob regime internacional, quando os judeus eram menos de um terço da população. A liderança árabe rejeitou; o plano nunca foi aplicado.',
              legend: [['isr', 'Estado judeu proposto'], ['pal', 'Estado árabe proposto'], ['goldhatch', 'Jerusalém e Belém: regime internacional']],
              src: 'Áreas oficiais do plano: 56,47% (judeu), 42,88% (árabe), 0,65% (Jerusalém). Isto é uma PROPOSTA, nunca aplicada. Contorno: Mapping the Nakba, com folga de cerca de 1 km. Nele, Bir al-Sab\' fica 1 km fora do Estado árabe, que pelo plano a incluía; o enclave de Yafa aparece só como ponto.',
              wiki: 'Plano da ONU para a partilha da Palestina',
              layers: { mandateNeutral: [0, 0.9], partA: [0.45, 0.8], partJ: [0.5, 0.8], jaffa: [0.95, 0.9], corpus: [0.9, 0.9] } },
            { year: '1949', short: 'Nakba', title: 'Nakba e linhas de armistício', view: 'all',
              stat: { v: 78, dec: 0, pre: '', suf: '%' }, statL: 'da Palestina histórica sob controle israelense',
              desc: 'Na guerra de 1948, cerca de 750 mil palestinos foram expulsos ou fugiram, e centenas de aldeias foram despovoadas (pontos claros no mapa). A Cisjordânia ficou sob a Jordânia e Gaza sob o Egito.',
              legend: [['isr', 'Israel (linhas de armistício de 1949)'], ['pal', 'Cisjordânia (Jordânia) e Gaza (Egito)'], ['dotivory', 'Aldeias e cidades despovoadas (seleção)']],
              src: 'Controle de 78% da Palestina histórica ao fim da guerra (IMEU / historiografia corrente). Isto é CONTROLE MILITAR, depois soberania de fato.',
              wiki: 'Nakba',
              layers: { mandateIsr: [0.4, 0.9], wb: [0.5, 0.9], gaza: [0.5, 0.9], vil48: [1, 1] } },
            { year: '1967', short: 'Ocupação', title: 'Ocupação da Cisjordânia e de Gaza', view: 'all',
              stat: { v: 100, dec: 0, pre: '', suf: '%' }, statL: 'da Palestina histórica sob controle israelense',
              desc: 'Na guerra de junho de 1967, Israel ocupa a Cisjordânia, Jerusalém Oriental e Gaza (além do Golã e do Sinai, devolvido ao Egito em 1982). Aldeias como Imwas e Yalu são destruídas; começam os assentamentos.',
              legend: [['isr', 'Israel (linhas de 1949)'], ['occ', 'Territórios ocupados em 1967'], ['dotivory', 'Aldeias despovoadas (1948 e 1967)']],
              src: 'Ocupação militar desde junho de 1967, reconhecida como tal pela ONU e pela Corte Internacional de Justiça.',
              wiki: 'Guerra dos Seis Dias',
              layers: { mandateIsr: [0.4, 0.9], wbOcc: [1, 0.9], gazaOcc: [1, 0.9], vil48: [1, 1], vil67: [1, 1] } },
            { year: '1995', short: 'Oslo', title: 'Oslo II: Áreas A, B e C', view: 'wb',
              // 3.8.2: os números 18/22/60 só valem desde 2000; em 1995 a Área A era cerca de 3%
              stat: { v: 60, dec: 0, pre: '', suf: '%' }, statL: 'da Cisjordânia na Área C desde 2000, sob controle israelense',
              desc: 'A Cisjordânia é recortada em "ilhas" A (controle palestino) e B (civil palestino, segurança israelense), cercadas pela Área C (controle israelense). Em 1995 a Área A era só cerca de 3%, as cidades. Depois das retiradas de 1998 a 2000, a divisão chegou a cerca de 18% (A), 22% (B) e 60% (C), e segue assim. Em Gaza, a Autoridade Palestina administra quase tudo, mas os assentamentos de Gush Katif permanecem.',
              legend: [['pal', 'Área A: controle palestino'], ['pallight', 'Área B: civil palestino, segurança israelense'], ['occ', 'Área C e Jerusalém Oriental: controle israelense']],
              src: 'Percentuais desde 2000: Área A 18%, B 22%, C 60% (B\'Tselem / OCHA); em 1995, A cerca de 3% e C cerca de 73%. Contornos: camadas do mapa da B\'Tselem, simplificadas em cerca de 60 m. Mostram a divisão desde 2000.',
              wiki: 'Acordos de Oslo',
              layers: { mandateIsr: [0.32, 0.7], wbBorda: [0.28, 0.9], wbC: [1, 0], jeruOr: [1, 1], areaB: [0.5, 0.5], areaA: [0.85, 0.8], gazaPA: [0.5, 0.9], katif: [1, 0.9] } },
            { year: '2007', short: 'Muro', title: 'Muro, assentamentos e bloqueio de Gaza', view: 'wb',
              stat: { v: 712, dec: 0, pre: '~', suf: ' km' }, statL: 'de Muro planejado, cerca de 85% dentro da Cisjordânia',
              desc: 'A partir de 2002, o Muro avança para dentro da Cisjordânia e envolve os grandes blocos de assentamentos. Israel retira os colonos de Gaza em 2005 e, a partir de 2007, impõe um bloqueio por terra, mar e ar.',
              legend: [['occ', 'Área C e Jerusalém Oriental'], ['lineocc', 'Muro: linha cheia, construído; tracejada, em obra ou planejado'], ['dotocc', 'Grandes assentamentos'], ['siege', 'Gaza sob bloqueio']],
              src: 'Extensão do Muro: OCHA. Traçado: base da B\'Tselem de 2016, ou seja, mostra o Muro nove anos depois da data desta fase.',
              wiki: 'Muro da Cisjordânia',
              layers: { mandateIsr: [0.32, 0.7], wbBorda: [0.28, 0.9], wbC: [1, 0], jeruOr: [1, 1], areaB: [0.5, 0.5], areaA: [0.85, 0.8], wall: [0, 1], settle: [1, 1], gazaSiege: [0.5, 1] } },
            { year: '2025', short: 'Linha Amarela', title: 'Gaza dividida pela Linha Amarela', view: 'gaza',
              stat: { v: 65, dec: 0, pre: '~', suf: '%' }, statL: 'de Gaza sob controle militar israelense (ONU, out/2026)',
              desc: 'O cessar-fogo de outubro de 2025 dividiu Gaza pela Linha Amarela, com 53% do território sob controle militar israelense. Desde então, a linha foi empurrada para oeste, e 2,1 milhões de pessoas vivem espremidas na parte restante.',
              legend: [['pal', 'Faixa de Gaza (contorno inteiro)']],
              src: '53% no início do cessar-fogo (out/2025); cerca de 65% segundo a ONU um ano depois. A Linha Amarela não está desenhada: ela muda de lugar e não achamos traçado aberto confiável. Para ver onde passa, use os mapas da OCHA.',
              wiki: 'Yellow Line (Gaza)',
              layers: { mandateIsr: [0.32, 0.7], wbBorda: [0.28, 0.9], wbC: [1, 0], jeruOr: [1, 1], areaB: [0.5, 0.5], areaA: [0.85, 0.8], wall: [0, 1], settle: [1, 1], gaza25: [0.5, 0.9] } }
        ];

        const HIST = { map: null, groups: {}, era: -1, play: null, inited: false, vilOn: true };

        function histReduce() {
            return document.body.classList.contains('reduce-motion') || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
        }

        function histAdd(group, layer, opts) {
            layer.addTo(HIST.map);
            (HIST.groups[group] = HIST.groups[group] || []).push({ layer, pattern: opts && opts.pattern, line: opts && opts.line });
            return layer;
        }
        const hPoly = (latlngs, color, fill, extra) => L.polygon(latlngs, Object.assign({ color, weight: 1.3, fillColor: fill, opacity: 0, fillOpacity: 0, className: 'hist-shape' }, extra || {}));

        function histInjectPatterns() {
            const svg = HIST.map.getPanes().overlayPane.querySelector('svg');
            if (!svg || svg.querySelector('#hatch-occ')) return;
            const ns = 'http://www.w3.org/2000/svg';
            const defs = document.createElementNS(ns, 'defs');
            defs.innerHTML = `
                <pattern id="hatch-occ" patternUnits="userSpaceOnUse" width="7" height="7" patternTransform="rotate(45)"><rect width="7" height="7" fill="${H_OCC}" fill-opacity="0.22"/><line x1="0" y1="0" x2="0" y2="7" stroke="${H_OCC}" stroke-width="2.4"/></pattern>
                <pattern id="hatch-gold" patternUnits="userSpaceOnUse" width="6" height="6" patternTransform="rotate(-45)"><rect width="6" height="6" fill="${H_GOLD}" fill-opacity="0.18"/><line x1="0" y1="0" x2="0" y2="6" stroke="${H_GOLD}" stroke-width="2"/></pattern>`;
            svg.insertBefore(defs, svg.firstChild);
        }

        function histBuildLayers() {
            const D = LIMITES.d, P = (g, k, c, f, dica, extra, op) => { const l = hPoly(D[k], c, f, dica ? extra : { interactive: false }); histAdd(g, dica ? l.bindTooltip(dica, { sticky: true }) : l, op); };
            const occ = { pattern: 'hatch-occ' }, ponto = (ll, cor) => L.circleMarker(ll, { radius: 6, color: H_IVORY, weight: 1.4, fillColor: cor, opacity: 0, fillOpacity: 0, className: 'hist-shape' });
            P('mandateNeutral', 'mandato', H_GOLD, H_GOLD); P('mandateIsr', 'mandato', H_GOLD, H_ISR);
            P('partA', 'p47arabe', H_GOLD, H_PAL, 'Estado árabe proposto (1947)');
            P('partJ', 'p47judeu', H_ISR, H_ISR, 'Estado judeu proposto (1947)');
            P('corpus', 'p47jeru', H_GOLD, H_GOLD, 'Jerusalém e Belém: corpus separatum (regime internacional)', null, { pattern: 'hatch-gold' });
            histAdd('jaffa', ponto(H_JAFFA, H_PAL).bindTooltip('Yafa: enclave do Estado árabe proposto. A base não traz o contorno, só o ponto.', { sticky: true }));
            P('wb', 'cisjordania', H_GOLD, H_PAL, 'Cisjordânia (sob a Jordânia, 1949–1967)');
            P('gaza', 'gaza', H_GOLD, H_PAL, 'Faixa de Gaza (sob o Egito, 1949–1967)');
            P('wbOcc', 'cisjordania', H_OCC, H_OCC, 'Cisjordânia e Jerusalém Oriental: ocupadas desde 1967', null, occ);
            P('gazaOcc', 'gaza', H_OCC, H_OCC, 'Gaza: ocupada desde 1967', null, occ);
            P('wbBorda', 'cisjordania', H_GOLD, H_OCC);
            P('wbC', 'areaC', H_OCC, H_OCC, 'Área C (cerca de 60%): controle israelense', { weight: .6 }, occ);
            P('jeruOr', 'jeruOriental', H_OCC, H_OCC, 'Jerusalém Oriental: ocupada em 1967 e anexada por Israel. Fica fora das Áreas A, B e C.', { weight: 1.6 }, occ);
            P('areaB', 'areaB', H_PAL, H_PAL, 'Área B: civil palestino, segurança israelense', { weight: .6 });
            P('areaA', 'areaA', H_PAL, H_PAL, 'Área A: controle palestino', { weight: .8 });
            P('gazaPA', 'gaza', H_GOLD, H_PAL, 'Gaza: administração da Autoridade Palestina (1994–2005)');
            histAdd('katif', ponto(H_KATIF, H_OCC).bindTooltip('Gush Katif: bloco de assentamentos em Gaza (até 2005). Só o ponto, sem contorno.', { sticky: true }));
            const muro = (k, extra, dica) => histAdd('wall', L.polyline(D[k], Object.assign({ color: H_OCC, weight: 3, opacity: 0, className: 'hist-shape' }, extra)).bindTooltip(dica, { sticky: true }), { line: true });
            muro('muro', {}, 'Muro construído (base da B’Tselem, 2016)'); muro('muroPlano', { weight: 2.4, dashArray: '5 6' }, 'Muro em obra ou planejado (base da B’Tselem, 2016)');
            H_SETTLEMENTS.forEach(s => histAdd('settle', L.circleMarker([s[1], s[2]], { radius: 4.5, color: H_IVORY, weight: 1, fillColor: H_OCC, opacity: 0, fillOpacity: 0, className: 'hist-shape' }).bindTooltip(`Assentamento: ${s[0]}`)));
            P('gazaSiege', 'gaza', H_OCC, H_PAL, 'Gaza sob bloqueio desde 2007', { weight: 4, dashArray: '2 5' });
            P('gaza25', 'gaza', H_GOLD, H_PAL, 'Faixa de Gaza');

            H_VILLAGES.forEach(v => {
                const m = L.circleMarker([v.lat, v.lng], { radius: 5.5, color: H_OCC, weight: 1.6, fillColor: H_IVORY, opacity: 0, fillOpacity: 0, className: 'hist-shape hist-village' });
                m.bindTooltip(`${v.n} · ${v.ar}`, { direction: 'top', offset: [0, -4] });
                m.bindPopup(`<div class="hist-pop"><div class="hist-pop-n">${esc(v.n)} <span lang="ar">${esc(v.ar)}</span></div><div class="hist-pop-m">distrito de ${esc(v.d)} · ${v.y}</div><p>${esc(v.t)}</p><a href="https://pt.wikipedia.org/w/index.php?search=${encodeURIComponent(v.n.replace(/\s*\(.*\)/, ''))}" target="_blank" rel="noopener noreferrer">Buscar na Wikipédia ↗</a><div class="hist-pop-src">Posição da aldeia: gazeteiro Mapping the Nakba. Referência: W. Khalidi, All That Remains (1992).</div></div>`);
                histAdd(v.y >= 1967 ? 'vil67' : 'vil48', m);
            });

            const MAJOR = new Set(['Haifa', 'Safad', 'Yafa', 'Al-Quds', 'Gaza', 'Nablus', 'Al-Khalil', 'Bir al-Sab\'']);
            HIST.labels = H_LABELS.map(l => ({ major: MAJOR.has(l[0]), m: L.marker([l[2], l[3]], { interactive: false, keyboard: false, icon: L.divIcon({ className: '', html: `<span class="hist-label">${l[0]} <b lang="ar">${l[1]}</b></span>`, iconSize: null }) }) }));
            const syncLabels = () => {
                const z = HIST.map.getZoom();
                HIST.labels.forEach(o => { const show = o.major || z >= 9; if (show && !HIST.map.hasLayer(o.m)) o.m.addTo(HIST.map); if (!show && HIST.map.hasLayer(o.m)) HIST.map.removeLayer(o.m); });
            };
            HIST.map.on('zoomend', syncLabels);
            syncLabels();
        }

        function histApply(era) {
            const target = era.layers;
            Object.entries(HIST.groups).forEach(([name, items]) => {
                let [fo, so] = target[name] || [0, 0];
                if ((name === 'vil48' || name === 'vil67') && !HIST.vilOn) { fo = 0; so = 0; }
                items.forEach(it => {
                    const el = it.layer.getElement ? it.layer.getElement() : null;
                    if (!el) return;
                    if (it.pattern) el.style.fill = `url(#${it.pattern})`;
                    el.style.fillOpacity = it.line ? 0 : fo;
                    el.style.strokeOpacity = so;
                    el.style.pointerEvents = (fo > 0 || so > 0) ? 'auto' : 'none';
                });
            });
        }

        const H_VIEWS = { all: [[29.45, 34.15], [33.35, 35.75]], wb: [[31.30, 34.80], [32.60, 35.62]], gaza: [[31.20, 34.17], [31.62, 34.60]] };
        function histFly(view, instant) {
            const b = H_VIEWS[view] || H_VIEWS.all;
            if (instant || histReduce()) HIST.map.fitBounds(b, { padding: [16, 16] });
            else HIST.map.flyToBounds(b, { padding: [16, 16], duration: 1.3 });
        }

        const H_SW = { ivory: 'sw-ivory', gold: 'sw-gold', isr: 'sw-isr', pal: 'sw-pal', pallight: 'sw-pallight', goldhatch: 'sw-goldhatch', occ: 'sw-occ', dotivory: 'sw-dotivory', dotocc: 'sw-dotocc', lineocc: 'sw-lineocc', linegold: 'sw-linegold', siege: 'sw-siege' };

        function histShowEra(i, opts) {
            if (!HIST.inited) return;
            i = Math.max(0, Math.min(H_ERAS.length - 1, i));
            const prev = HIST.era;
            HIST.era = i;
            const e = H_ERAS[i];
            histApply(e);
            if (prev < 0 || H_ERAS[prev].view !== e.view || (opts && opts.instant)) histFly(e.view, opts && opts.instant);

            const panel = document.getElementById('hist-panel');
            if (panel && !(opts && opts.instant) && !histReduce()) { panel.classList.remove('hist-swap'); void panel.offsetWidth; panel.classList.add('hist-swap'); }
            histYear(prev, i);
            histQuizRender(i);
            const ca = document.getElementById('hist-cmp-a'); if (ca) ca.value = i;
            document.getElementById('hist-title').textContent = e.title;
            document.getElementById('hist-desc').textContent = e.desc;
            document.getElementById('hist-stat-l').textContent = e.statL;
            const sv = document.getElementById('hist-stat-v');
            if (sv) { sv.dataset.v = sv.dataset.v || '0'; animateCount(sv, e.stat.v, e.stat.dec, e.stat.suf, e.stat.pre); }
            document.getElementById('hist-legend').innerHTML = e.legend.map(([k, lbl]) => `<li><span class="hist-sw ${H_SW[k]}"></span>${esc(lbl)}</li>`).join('');
            document.getElementById('hist-src').textContent = e.src;
            try { pqMount(document.getElementById('hist-panel'), 'era:' + e.year, `Território, ${e.year}: ${e.title}`, !!(HIST.play || HSTORY.on)); } catch (err) {}
            document.querySelectorAll('.hist-stop').forEach((b, k) => { b.classList.toggle('is-active', k === i); b.classList.toggle('is-past', k < i); b.setAttribute('aria-selected', k === i ? 'true' : 'false'); });
            const prog = document.getElementById('hist-progress');
            if (prog) prog.style.width = `calc((100% - 80px) * ${i / (H_ERAS.length - 1)})`;
        }

        function histSetBase(key) {
            if (!HIST.bases || !HIST.bases[key]) return;
            Object.entries(HIST.bases).forEach(([k, l]) => { if (k !== key && HIST.map.hasLayer(l)) HIST.map.removeLayer(l); });
            if (!HIST.map.hasLayer(HIST.bases[key])) HIST.bases[key].addTo(HIST.map).bringToBack();
            document.querySelectorAll('.hist-base-btn').forEach(b => b.classList.toggle('is-active', b.dataset.base === key));
            document.getElementById('hist-map').classList.toggle('base-osm', key === 'osm');
        }

        function histTogglePlay() {
            const btn = document.getElementById('hist-play');
            if (HIST.play) { clearInterval(HIST.play); HIST.play = null; if (btn) btn.textContent = 'Reproduzir'; return; }
            if (HIST.era >= H_ERAS.length - 1) histShowEra(0);
            if (btn) btn.textContent = 'Pausar';
            HIST.play = setInterval(() => {
                if (HIST.era >= H_ERAS.length - 1) { histTogglePlay(); return; }
                histShowEra(HIST.era + 1);
            }, 4800);
            histPqFree();
        }
        // reprodução e história contada não param na pergunta da fase
        function histPqFree() { try { const e = H_ERAS[HIST.era]; if (e) pqMount(document.getElementById('hist-panel'), 'era:' + e.year, '', true); } catch (err) {} }

        function histToggleVillages() {
            HIST.vilOn = !HIST.vilOn;
            const b = document.getElementById('hist-vil-btn');
            if (b) b.textContent = HIST.vilOn ? 'Ocultar aldeias despovoadas' : 'Mostrar aldeias despovoadas';
            histApply(H_ERAS[HIST.era]);
        }

        function histOpenEraWiki() {
            const e = H_ERAS[HIST.era];
            if (!e) return;
            openDeepDiveModal(`Território no tempo, ${e.year}`, e.title, e.statL, `<p>${esc(e.desc)}</p><p class="text-xs text-gray-300">${esc(e.src)}</p>`, '');
            appendWikiToModal(e.wiki, true);
        }

        function histEraToGrimoire() {
            const e = H_ERAS[HIST.era];
            const notes = document.getElementById('grimoire-notes');
            if (!e || !notes) return;
            notes.value += `\n\n--- TERRITÓRIO NO TEMPO: ${e.year} — ${e.title} ---\n• ${e.stat.pre}${e.stat.v}${e.stat.suf} ${e.statL}\n• ${e.desc}\n• Fonte/nota: ${e.src}\n`;
            saveGrimoireNotes();
            showToast(`Fase ${e.year} guardada no grimório.`);
        }

        function histInit() {
            if (HIST.inited) { HIST.map && HIST.map.invalidateSize(); return; }
            const el = document.getElementById('hist-map');
            if (el && typeof L === 'undefined' && !LIB_FAIL.leaflet) {
                libLoad('leaflet').then(histInit, histInit);
                return;
            }
            if (el && typeof L !== 'undefined' && !LIMITES.d && !LIMITES.falhou) {
                limitesCarregar().catch(() => { LIMITES.falhou = true; }).then(histInit);
                return;
            }
            if (!el || typeof L === 'undefined' || !LIMITES.d) {
                LIMITES.falhou = false; // abrir a aba de novo tenta outra vez
                if (el) el.innerHTML = '<div class="p-6 text-sm text-gray-300">Não foi possível carregar o mapa (sem internet?). Recarregue a página quando estiver online.</div>';
                return;
            }
            el.innerHTML = '';
            HIST.map = L.map('hist-map', { zoomControl: true, attributionControl: true, scrollWheelZoom: true, wheelPxPerZoomLevel: 90, zoomSnap: 0.5, zoomDelta: 0.5, minZoom: 6, maxZoom: 18 });
            // Fundo de "papel antigo": mapa claro sem rótulos + sombreamento de relevo multiplicado por cima
            // Fundos sem chave de acesso: satélite da Esri (padrão) e mapa do OpenStreetMap
            HIST.bases = {
                sat: L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', { maxNativeZoom: 18, maxZoom: 18, className: 'hist-sat', attribution: 'Imagens: Esri, Maxar, Earthstar Geographics' }),
                osm: L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}', { maxNativeZoom: 18, maxZoom: 18, attribution: 'Mapa: Esri, HERE, Garmin, © colaboradores do OpenStreetMap' })
            };
            HIST.bases.sat.addTo(HIST.map);
            mapxEnhance(HIST.map);
            HIST.map.fitBounds(H_VIEWS.all);
            histBuildLayers();
            histInjectPatterns();
            const track = document.getElementById('hist-stops');
            if (track) {
                track.innerHTML = H_ERAS.map((e, k) => `<button class="hist-stop" role="tab" aria-selected="false" onclick="histShowEra(${k})"><span class="hist-dot"></span><span class="hist-yr">${e.year}</span><span class="hist-nm">${esc(e.short)}</span></button>`).join('');
                track.addEventListener('keydown', ev => {
                    if (ev.key === 'ArrowRight') { ev.preventDefault(); histShowEra(HIST.era + 1); track.querySelectorAll('.hist-stop')[HIST.era].focus(); }
                    if (ev.key === 'ArrowLeft') { ev.preventDefault(); histShowEra(HIST.era - 1); track.querySelectorAll('.hist-stop')[HIST.era].focus(); }
                });
            }
            HIST.inited = true;
            histShowEra(0, { instant: true });
            if (appSettings.histBase === 'osm') histSetBase('osm');
        }

        // Exporta todas as funções para o escopo global window (evita ReferenceError no Preview)
        Object.assign(window, {
            switchTab,
            setBasemap,
            toggleMapLayer,
            narrToggle, cineRender, srsSayToggle,
            agInit, agScalePick, agCalc, agCalcInd, agNews, agNewsSave, agPreset, agSearch, agCite, agToGrim,
            qzStart, qzAns, qzNext, qzReveal, qzThink, qzConf, mixStart, numRegOpen, numRegRender, srsGoErr, pqOpen, pqGrade, pqRedo, thPick, thWeb, thToAtlas, thToGrim, nvImgFail,
            histStoryToggle, histStoryStop, histStoryGo, histStoryPause, histCompareToggle, histCmpSetB, histQuizAns,
            nvPane, nvFilter, nvRender, nvToggleManual, nvArchive, nvDelete, nvUndo,
            prefSection, prefTheme, prefSet, prefReset, prefRenderPanel, netBannerClose,
            langInit, langHeroDraw, langOrder, langHighlight, langPick, langForm, traceReset, traceCheck, langWork, langWorkSet, langKey, langWorkToGrim, langPickRoot, langRootToGrim, langToAtlas, langQuizAns, langCalli, langCalliPng, langNum, langSpeak,
            srsDeck, srsTag, srsKey, srsGoReview, srsFlip, srsRate, srsSay, srsAddWord, srsAddRoot, srsReset,
            atelInit, tatColor, tatTool, tatSetMirror, tatMotif, tatUndo, tatClear, tatAuto, tatPng, geoSet, geoDraw, geoRandom, geoSvgDownload,
            artsSide, artsEra, artsCountry, artsSetFilter, artsSearch, artsToggleWL, artsTilt, artsOpenFilm, artsFilmToGrimoire, artsMaqam, artsPlayNote, artsPlayScale, artsDrone, artsIqaPreset, artsIqaCycle, artsIqaToggle, artsBpm, artsPlayInstr, artsSetGenre, artsArtistWiki, artsNews,
            clemFetch, clemSetFilter, clemToGrimoire, clemArchive,
            mapxWiki, mapxToggleFs, nightSetMode,
            heatAttach, heatDetach, heatSetHour, heatTogglePlay,
            flyToZone,
            toggleMeasureTool,
            syncTacticalBordersAndZones,
            selectRegionDossier,
            openRegionStoryModal,
            openJulhaSecretModal,
            openDeepDiveModal,
            closeDeepDiveModal,
            sendModalContentToGrimoire,
            saveCurrentDossierToGrimoire,
            openCapitalPillarModal,
            openCorporateModal,
            filterThinkers,
            openThinkerModal,
            fetchLiveAcademicPapers,
            citeCrossRefByIndex,
            randomDiscoverySearch,
            fetchLiveLevanteWeather,
            changeThermalCameraTarget,
            changeThermalPalette,
            toggleThermalSatelliteLayer,
            resetThermalMapOverview,
            saveCurrentClimateToGrimoire,
            fetchIsolatedElNinoData,
            toggleAutoFreeze,
            archiveNewsToTimeMachine,
            freezeAllCurrentNews,
            addManualTimeMachineEntry,
            openWaybackMachineCheck,
            exportTimeMachineJSON,
            exportTimeMachineTXT,
            exportFullOfflineHTMLArchive,
            captureFullSiteStateSnapshot,
            openVaultSnapshotModal,
            downloadVaultPrintAsPNG,
            downloadSingleVaultItemHTML,
            cleanIrrelevantVaultItems,
            importTimeMachineFromFile,
            deleteVaultItem,
            fetchLiveNewsFeed,
            flipTarotCard,
            shuffleTarotQuestions,
            renderCitationsLibrary,
            openBookDeepDossier,
            addCitationObjToGrimoire,
            addCitationTextToGrimoire,
            searchOpenLibraryCitation,
            saveGrimoireNotes,
            grimAfterEdit, grimSearch, grimSetTag, grimSetMode, grimGoTo, grimEditAt, grimInsert, grimFont, grimToggleFocus, grimToggleMenu,
            grimSnapshot, grimRenderVersions, grimRestore, grimExport, grimCopyText, grimCopySection,
            copyGrimoireNotes,
            downloadGrimoireTxt,
            toggleSettingsModal,
            setVisualTheme,
            setFontScale,
            toggleAccessibleFont,
            setLineSpacing,
            setColorblindMode,
            toggleReduceMotion,
            speakCurrentDossier,
            speakModalText,
            stopSpeech,
            focusGazaSector,
            focusNewsOnMap,
            archiveOnWayback,
            exportFullBackup,
            importFullBackup,
            requestNewsNotifications,
            ecoInit, ecoSetRange, ecoToggleLog, ecoShowDataTable, setEcoYear,
            ecoEditLaborCell, ecoFocusPhase, ecoXrayToGrimoire, openEcoConflictModal,
            loadVerbeteDoDia, renderHoje,
            histInit, histShowEra, histTogglePlay, histSetBase, histToggleVillages, histOpenEraWiki, histEraToGrimoire
        });

        // Fecha modal com ESC e detecta digitação secreta "vitor"
        let secretKeyBuffer = "";
        window.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                closeDeepDiveModal();
                const sm = document.getElementById('settings-modal');
                if (sm && !sm.classList.contains('hidden')) toggleSettingsModal();
            }
            const tag = (e.target && e.target.tagName) || '';
            if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
            if (e.key && e.key.length === 1) {
                secretKeyBuffer = (secretKeyBuffer + e.key.toLowerCase()).slice(-5);
                if (secretKeyBuffer === 'vitor') openJulhaSecretModal();
            }
        });

        // Inicialização Geral Segura + Ciclos Automáticos (5 min Clima/Notícias/Artigos e 15 min Fronteiras/Checkpoints)
        // 3.8.1: cada passo da abertura roda protegido. Se um falhar, os outros continuam
        // e o nome do passo fica em BOOT_FAILS (aparece no console para quem for consertar).
        const BOOT_FAILS = [];
        function bootStep(name, fn) {
            try { fn(); } catch (e) { BOOT_FAILS.push(name); try { console.error('Al-Mizan: falhou ao abrir "' + name + '"', e); } catch (x) {} }
        }

        window.addEventListener('DOMContentLoaded', () => {
            // O grimório abre primeiro: é o dado mais valioso, e nada depois dele pode impedi-lo de carregar.
            bootStep('grimório', initGrimoireNotes);
            bootStep('ajustes', applySavedSettings);
            bootStep('caixa do texto', caseFixInit);
            bootStep('Hoje', renderHoje);
            bootStep('verbete do dia', () => loadVerbeteDoDia(0));
            bootStep('neste dia', loadOnThisDay);
            bootStep('estado do backup', updateBackupStatus);
            bootStep('citações salvas', () => customCitations.slice().reverse().forEach(c => CITATIONS_LIBRARY_DB.unshift(c)));
            bootStep('data da NASA', updateNasaDateBadge);
            bootStep('dossiê', () => selectRegionDossier('cisjordania'));
            bootStep('setores de Gaza', renderGazaLiveSectors);
            bootStep('Capital', renderCapitalTab);
            bootStep('Pensamento', () => renderThinkersTab('all'));
            bootStep('arquivo de notícias', renderNewsAndTimeMachine);
            bootStep('tarô', renderTarotCards);
            bootStep('biblioteca', renderCitationsLibrary);
            bootStep('aviso de armazenamento', storageWarnUpdate);
            // 3.7.0: o mapa principal é montado depois que a página Hoje apareceu, sem atrasar a abertura
            pageIdle(() => bootStep('mapa', () => initRealMap()));
            pageIdle(() => bootStep('modo offline', swInit));
            bootStep('clima', fetchLiveLevanteWeather);
            bootStep('El Niño', () => fetchIsolatedElNinoData(true));
            bootStep('artigos', fetchLiveAcademicPapers);
            bootStep('notícias', () => fetchLiveNewsFeed('all', true));

            // Atualização automática a cada 5 min: clima, mar, El Niño e notícias (silenciosa)
            setInterval(() => {
                if (document.hidden) {
                    // 3.4.2: com a aba escondida, só busca notícias se os avisos de novidade estiverem ligados
                    if (appSettings.notify && 'Notification' in window && Notification.permission === 'granted') fetchLiveNewsFeed(undefined, true);
                    return;
                }
                updateNasaDateBadge();
                fetchLiveLevanteWeather();
                fetchIsolatedElNinoData(true);
                fetchLiveNewsFeed(undefined, true);
            }, NEWS_INTERVAL_MS);

            // Contador "próxima atualização em…"
            setInterval(tickNewsStatus, 1000);

            // Ao voltar para a aba depois de um tempo, atualiza na hora
            document.addEventListener('visibilitychange', () => {
                if (!document.hidden && lastNewsUpdate && Date.now() - lastNewsUpdate.getTime() > 2 * 60 * 1000) {
                    fetchLiveNewsFeed(undefined, true);
                    fetchLiveLevanteWeather();
                    fetchIsolatedElNinoData(true);
                }
                if (!document.hidden && typeof CLEM !== 'undefined' && Date.now() - CLEM.lastFetch > 15 * 60 * 1000) clemFetch(true);
            });

            // Lembrete de backup (uma vez por sessão, se nunca fez ou faz mais de 7 dias)
            setTimeout(() => {
                const last = appSettings.lastBackupTs || 0;
                if ((!appSettings.lastBackup || Date.now() - last > 7 * 86400000) && Date.now() - (appSettings.lastBackupReminder || 0) > 20 * 3600000) {
                    saveSetting('lastBackupReminder', Date.now());
                    showToast('Lembrete: faça um backup completo (Ajustes › Dados e versão) para não perder o grimório e o cofre.');
                }
            }, 9000);
        });
