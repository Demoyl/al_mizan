// Al-Mizan: Palestina histórica no tempo, funções para a página e início do site.
// Parte 18 de 18. As partes carregam em ordem pelo index.html e dividem as mesmas variáveis globais.
        // =====================================================================
        // 16. v12: A PALESTINA HISTÓRICA NO TEMPO (MAPA ANIMADO)
        // Contornos ESQUEMÁTICOS desenhados à mão; porcentagens das fontes citadas.
        // =====================================================================
        // Cores vivas para aparecer sobre o satélite
        const H_PAL = '#3fd6c4', H_ISR = '#9db2ff', H_OCC = '#ff4f73', H_GOLD = '#f4c24f', H_IVORY = '#fffaf0';

        const H_MANDATE = [[33.09,35.10],[32.93,35.07],[32.82,34.96],[32.69,34.94],[32.50,34.89],[32.33,34.85],[32.05,34.75],[31.80,34.63],[31.67,34.55],[31.52,34.43],[31.32,34.215],[31.0,34.34],[30.60,34.50],[29.98,34.71],[29.49,34.90],[29.55,34.97],[30.10,35.15],[30.60,35.25],[31.00,35.40],[31.40,35.50],[31.76,35.55],[32.00,35.54],[32.33,35.56],[32.63,35.57],[32.70,35.64],[32.88,35.65],[33.00,35.62],[33.25,35.63],[33.28,35.58],[33.10,35.50],[33.08,35.20]];
        const H_WB = [[32.55,35.30],[32.53,35.17],[32.42,35.05],[32.30,35.02],[32.19,34.97],[32.08,35.00],[31.98,35.00],[31.88,34.99],[31.84,34.97],[31.82,35.10],[31.78,35.22],[31.72,35.10],[31.60,35.00],[31.50,34.90],[31.40,34.95],[31.35,35.10],[31.35,35.30],[31.40,35.40],[31.55,35.46],[31.76,35.55],[32.00,35.54],[32.33,35.56],[32.40,35.55],[32.45,35.45],[32.53,35.40]];
        const H_GAZA = [[31.595,34.485],[31.585,34.56],[31.535,34.545],[31.46,34.49],[31.38,34.40],[31.30,34.33],[31.22,34.27],[31.32,34.215],[31.40,34.30],[31.47,34.38],[31.52,34.43]];
        const H_PART_JN = [[32.83,35.00],[32.69,34.94],[32.50,34.89],[32.33,34.85],[32.10,34.77],[32.07,34.76],[32.07,34.85],[32.15,34.92],[32.30,34.98],[32.42,35.07],[32.52,35.18],[32.58,35.30],[32.52,35.45],[32.45,35.55],[32.63,35.57],[32.70,35.64],[32.88,35.65],[33.00,35.62],[33.25,35.63],[33.28,35.58],[33.10,35.50],[32.92,35.47],[32.78,35.42],[32.72,35.36],[32.64,35.24],[32.74,35.10],[32.80,35.08]];
        const H_PART_JS = [[31.96,34.745],[31.95,34.93],[31.75,34.90],[31.55,34.85],[31.35,34.90],[31.25,34.75],[31.20,34.95],[31.30,35.15],[31.25,35.38],[31.00,35.40],[30.60,35.25],[30.10,35.15],[29.55,34.97],[29.49,34.90],[29.98,34.71],[30.60,34.50],[31.0,34.40],[31.10,34.50],[31.28,34.56],[31.45,34.68],[31.62,34.72],[31.78,34.71],[31.85,34.66]];
        const H_JAFFA = [[32.07,34.74],[32.07,34.79],[32.02,34.79],[32.02,34.745]];
        const H_CORPUS = [[31.84,35.14],[31.85,35.27],[31.72,35.29],[31.68,35.20],[31.73,35.11]];
        const H_JEWISH_LAND_1945 = [[32.30,34.88,11],[32.62,35.28,9],[33.10,35.60,5],[32.80,35.06,5],[32.10,34.84,5],[31.88,34.80,6],[32.75,35.46,5]];
        const H_AREA_A = [[32.46,35.30,3.5],[32.31,35.04,2.5],[32.19,34.98,2],[32.22,35.26,4.5],[31.90,35.20,4.5],[31.86,35.45,3.5],[31.70,35.20,3.5],[31.53,35.10,4.5],[32.08,35.18,2]];
        const H_AREA_B = [[32.40,35.25,9],[32.22,35.30,10],[31.96,35.17,10],[31.50,35.05,10],[31.66,35.14,7],[32.30,35.10,6]];
        const H_WALL = [[32.55,35.25],[32.50,35.12],[32.36,35.05],[32.30,35.06],[32.22,35.00],[32.21,34.965],[32.17,34.99],[32.12,35.05],[32.10,35.08],[32.105,35.19],[32.085,35.19],[32.06,35.08],[31.95,35.05],[31.92,35.03],[31.88,35.10],[31.85,35.17],[31.86,35.25],[31.81,35.34],[31.76,35.31],[31.74,35.24],[31.68,35.18],[31.63,35.10],[31.66,35.06],[31.60,35.01],[31.45,34.95],[31.40,35.00],[31.36,35.10],[31.38,35.25]];
        const H_SETTLEMENTS = [['Ariel', 32.105, 35.17], ['Ma\'ale Adumim', 31.775, 35.30], ['Modi\'in Illit', 31.93, 35.04], ['Beitar Illit', 31.70, 35.11], ['Efrat (Gush Etzion)', 31.66, 35.15], ['Kiryat Arba', 31.53, 35.12], ['Givat Ze\'ev', 31.86, 35.17], ['Karnei Shomron', 32.17, 35.10], ['Ofra', 31.95, 35.26], ['Shilo', 32.05, 35.29], ['Elkana', 32.11, 35.03]];
        const H_KATIF = [31.37, 34.28, 6];
        const H_YELLOW_ZONE = [[31.585,34.56],[31.535,34.545],[31.46,34.49],[31.38,34.40],[31.30,34.33],[31.22,34.27],[31.28,34.22],[31.30,34.25],[31.33,34.30],[31.38,34.35],[31.45,34.44],[31.52,34.47],[31.59,34.52]];
        const H_YELLOW_LINE = [[31.59,34.52],[31.52,34.47],[31.45,34.44],[31.38,34.35],[31.33,34.30],[31.30,34.25],[31.28,34.22]];
        const H_LABELS = [['Akka', 'عكا', 32.925, 35.075], ['Haifa', 'حيفا', 32.80, 34.99], ['Safad', 'صفد', 32.965, 35.50], ['Nazaré', 'الناصرة', 32.70, 35.30], ['Jenin', 'جنين', 32.46, 35.30], ['Nablus', 'نابلس', 32.22, 35.26], ['Yafa', 'يافا', 32.05, 34.75], ['Al-Lidd', 'اللد', 31.95, 34.89], ['Ramallah', 'رام الله', 31.90, 35.20], ['Al-Quds', 'القدس', 31.78, 35.23], ['Ariha', 'أريحا', 31.86, 35.45], ['Al-Khalil', 'الخليل', 31.53, 35.10], ['Gaza', 'غزة', 31.50, 34.46], ['Bir al-Sab\'', 'بئر السبع', 31.25, 34.79]];

        // Aldeias e cidades despovoadas (localização aproximada)
        const H_VILLAGES = [
            { n: 'Al-Birwa', ar: 'البروة', d: 'Akka', y: 1948, lat: 32.905, lng: 35.180, t: 'Aldeia natal de Mahmoud Darwish. Despovoada em 1948; sobre suas terras surgiram os assentamentos agrícolas de Ahihud e Yas\'ur.' },
            { n: 'Saffuriyya', ar: 'صفورية', d: 'Nazaré', y: 1948, lat: 32.753, lng: 35.282, t: 'Aldeia do poeta Taha Muhammad Ali. Despovoada em 1948; no lugar, o moshav Tzippori.' },
            { n: 'Deir Yassin', ar: 'دير ياسين', d: 'Al-Quds', y: 1948, lat: 31.786, lng: 35.180, t: 'Massacre em 9 de abril de 1948, que acelerou o êxodo palestino.' },
            { n: 'Lifta', ar: 'لفتا', d: 'Al-Quds', y: 1948, lat: 31.795, lng: 35.197, t: 'Esvaziada em 1948; é uma das raras aldeias cujas casas de pedra ainda estão de pé, abandonadas.' },
            { n: 'Ayn Karim', ar: 'عين كارم', d: 'Al-Quds', y: 1948, lat: 31.768, lng: 35.160, t: 'Esvaziada em 1948; hoje é um bairro de Jerusalém (Ein Karem).' },
            { n: 'Al-Tantura', ar: 'الطنطورة', d: 'Haifa', y: 1948, lat: 32.606, lng: 34.919, t: 'Tomada em maio de 1948; alvo de denúncias de massacre e de um longo debate histórico em Israel.' },
            { n: 'Ijzim', ar: 'إجزم', d: 'Haifa', y: 1948, lat: 32.640, lng: 34.980, t: 'Uma das "aldeias do triângulo" do Carmelo, tomadas em julho de 1948.' },
            { n: 'Ayn Hawd', ar: 'عين حوض', d: 'Haifa', y: 1948, lat: 32.700, lng: 34.982, t: 'Transformada na vila de artistas israelense Ein Hod; parte dos moradores fundou Ein Hawd al-Jadida, a poucos quilômetros.' },
            { n: 'Al-Lidd (Lydda)', ar: 'اللد', d: 'Al-Ramla', y: 1948, lat: 31.950, lng: 34.890, t: 'Cidade de onde dezenas de milhares foram expulsos em julho de 1948 (a "marcha de Lydda").' },
            { n: 'Al-Majdal (Asqalan)', ar: 'المجدل', d: 'Gaza', y: 1948, lat: 31.668, lng: 34.585, t: 'Os últimos moradores palestinos foram transferidos para Gaza em 1950; hoje é Ashkelon.' },
            { n: 'Iqrit', ar: 'إقرث', d: 'Akka', y: 1948, lat: 33.070, lng: 35.270, t: 'Moradores retirados em 1948 com promessa de retorno; mesmo com decisão judicial favorável em 1951, a aldeia foi destruída naquele ano.' },
            { n: 'Kafr Bir\'im', ar: 'كفر برعم', d: 'Safad', y: 1948, lat: 33.045, lng: 35.410, t: 'Mesma história de Iqrit: retirada com promessa de volta e destruição em 1953. Restam as ruínas e a igreja.' },
            { n: 'Al-Faluja', ar: 'الفالوجة', d: 'Gaza', y: 1949, lat: 31.620, lng: 34.750, t: 'O "bolsão de Faluja" resistiu cercado até o armistício de 1949; depois os moradores partiram.' },
            { n: 'Bayt Jibrin', ar: 'بيت جبرين', d: 'Al-Khalil', y: 1948, lat: 31.600, lng: 34.900, t: 'Despovoada em outubro de 1948; as ruínas ficam junto ao kibutz Beit Guvrin.' },
            { n: 'Zir\'in', ar: 'زرعين', d: 'Jenin', y: 1948, lat: 32.557, lng: 35.330, t: 'Aldeia no vale de Marj Ibn Amer (Jezreel), despovoada em 1948.' },
            { n: 'Qaqun', ar: 'قاقون', d: 'Tulkarm', y: 1948, lat: 32.360, lng: 34.990, t: 'Tomada em junho de 1948, junto à futura linha de armistício.' },
            { n: 'Imwas', ar: 'عمواس', d: 'Al-Ramla', y: 1967, lat: 31.838, lng: 35.000, t: 'Destruída em 1967 com Yalu e Bayt Nuba; sobre as três aldeias foi criado o Parque Canadá.' },
            { n: 'Yalu', ar: 'يالو', d: 'Al-Ramla', y: 1967, lat: 31.842, lng: 35.030, t: 'Destruída em 1967 junto com Imwas e Bayt Nuba (Parque Canadá).' }
        ];

        const H_ERAS = [
            { year: '1945', short: 'Mandato', title: 'Palestina sob o Mandato Britânico', view: 'all',
              stat: { v: 6, dec: 0, pre: '~', suf: '%' }, statL: 'da terra era de propriedade judaica',
              desc: 'Cerca de dois terços da população eram árabes palestinos. As terras de propriedade judaica se concentravam na planície costeira, no vale de Jezreel e na Galileia oriental; o restante pertencia a proprietários árabes ou era terra pública do Mandato.',
              legend: [['ivory', 'Território do Mandato (sob administração britânica)'], ['gold', 'Concentrações de terra de propriedade judaica (aproximadas)']],
              src: 'Propriedade judaica em 1945: cerca de 6% da área total (mapa da ONU sobre os dados britânicos). Isto é PROPRIEDADE, não soberania.',
              wiki: 'Mandato Britânico da Palestina',
              layers: { mandateNeutral: [0.14, 0.9], jewLand: [0.6, 0] } },
            { year: '1947', short: 'Partilha', title: 'Plano de Partilha da ONU (Resolução 181)', view: 'all',
              stat: { v: 56, dec: 0, pre: '', suf: '%' }, statL: 'do território proposto para o Estado judeu',
              desc: 'A ONU propôs um Estado judeu (56,5%), um Estado árabe (42,9%) e Jerusalém-Belém sob regime internacional, quando os judeus eram menos de um terço da população. A liderança árabe rejeitou; o plano nunca foi aplicado.',
              legend: [['isr', 'Estado judeu proposto'], ['pal', 'Estado árabe proposto'], ['goldhatch', 'Jerusalém e Belém: regime internacional']],
              src: 'Áreas oficiais do plano: 56,47% (judeu), 42,88% (árabe), 0,65% (Jerusalém). Isto é uma PROPOSTA, nunca aplicada.',
              wiki: 'Plano da ONU para a partilha da Palestina',
              layers: { mandatePal: [0.45, 0.9], partJ: [0.5, 0.8], jaffa: [0.45, 0.6], corpus: [0.9, 0.9] } },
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
              legend: [['pal', 'Área A: controle palestino'], ['pallight', 'Área B: civil palestino, segurança israelense'], ['occ', 'Área C e assentamentos: controle israelense']],
              src: 'Percentuais desde 2000: Área A 18%, B 22%, C 60% (B\'Tselem / OCHA); em 1995, A cerca de 3% e C cerca de 73%. Formas das áreas: ESQUEMÁTICAS (na realidade são mais de 160 fragmentos).',
              wiki: 'Acordos de Oslo',
              layers: { mandateIsr: [0.32, 0.7], wbC: [1, 0.9], areaB: [0.5, 0], areaA: [0.85, 0], gazaPA: [0.5, 0.9], katif: [1, 0.9] } },
            { year: '2007', short: 'Muro', title: 'Muro, assentamentos e bloqueio de Gaza', view: 'wb',
              stat: { v: 712, dec: 0, pre: '~', suf: ' km' }, statL: 'de Muro planejado, cerca de 85% dentro da Cisjordânia',
              desc: 'A partir de 2002, o Muro avança para dentro da Cisjordânia e envolve os grandes blocos de assentamentos. Israel retira os colonos de Gaza em 2005 e, a partir de 2007, impõe um bloqueio por terra, mar e ar.',
              legend: [['occ', 'Área C'], ['lineocc', 'Traçado do Muro (aproximado)'], ['dotocc', 'Grandes assentamentos'], ['siege', 'Gaza sob bloqueio']],
              src: 'Extensão e traçado do Muro: OCHA. Traçado e localização: APROXIMADOS.',
              wiki: 'Muro da Cisjordânia',
              layers: { mandateIsr: [0.32, 0.7], wbC: [1, 0.9], areaB: [0.5, 0], areaA: [0.85, 0], wall: [0, 1], settle: [1, 1], gazaSiege: [0.5, 1] } },
            { year: '2025', short: 'Linha Amarela', title: 'Gaza dividida pela Linha Amarela', view: 'gaza',
              stat: { v: 65, dec: 0, pre: '~', suf: '%' }, statL: 'de Gaza sob controle militar israelense (ONU, out/2026)',
              desc: 'O cessar-fogo de outubro de 2025 dividiu Gaza pela Linha Amarela, com 53% do território sob controle militar israelense. Desde então, a linha foi empurrada para oeste, e 2,1 milhões de pessoas vivem espremidas na parte restante.',
              legend: [['occ', 'Zona sob controle militar israelense (esquemática)'], ['linegold', 'Linha Amarela (aproximada)'], ['pal', 'Área onde vive a população de Gaza']],
              src: '53% no início do cessar-fogo (out/2025); cerca de 65% segundo a ONU um ano depois. Traçado: ESQUEMÁTICO — para o traçado exato, veja os mapas da OCHA.',
              wiki: 'Yellow Line (Gaza)',
              layers: { mandateIsr: [0.32, 0.7], wbC: [1, 0.9], areaB: [0.5, 0], areaA: [0.85, 0], wall: [0, 1], settle: [1, 1], gaza25: [0.5, 0.9], yellowZone: [1, 0.9], yellowLine: [0, 1] } }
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
        const hCirc = (c, color, fill) => L.circle([c[0], c[1]], { radius: c[2] * 1000, color, weight: 0.8, fillColor: fill, opacity: 0, fillOpacity: 0, className: 'hist-shape' });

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
            histAdd('mandateNeutral', hPoly(H_MANDATE, H_GOLD, H_GOLD, { interactive: false }));
            histAdd('mandatePal', hPoly(H_MANDATE, H_GOLD, H_PAL, { interactive: false }));
            histAdd('mandateIsr', hPoly(H_MANDATE, H_GOLD, H_ISR, { interactive: false }));
            H_JEWISH_LAND_1945.forEach(c => histAdd('jewLand', hCirc(c, H_GOLD, H_GOLD).bindTooltip('Concentração de terras de propriedade judaica (aproximada)', { sticky: true })));
            histAdd('partJ', hPoly(H_PART_JN, H_ISR, H_ISR).bindTooltip('Estado judeu proposto (1947)', { sticky: true }));
            histAdd('partJ', hPoly(H_PART_JS, H_ISR, H_ISR).bindTooltip('Estado judeu proposto (1947)', { sticky: true }));
            histAdd('jaffa', hPoly(H_JAFFA, H_PAL, H_PAL).bindTooltip('Yafa: enclave do Estado árabe proposto', { sticky: true }));
            histAdd('corpus', hPoly(H_CORPUS, H_GOLD, H_GOLD).bindTooltip('Jerusalém e Belém: corpus separatum (regime internacional)', { sticky: true }), { pattern: 'hatch-gold' });
            histAdd('wb', hPoly(H_WB, H_GOLD, H_PAL).bindTooltip('Cisjordânia (sob a Jordânia, 1949–1967)', { sticky: true }));
            histAdd('gaza', hPoly(H_GAZA, H_GOLD, H_PAL).bindTooltip('Faixa de Gaza (sob o Egito, 1949–1967)', { sticky: true }));
            histAdd('wbOcc', hPoly(H_WB, H_OCC, H_OCC).bindTooltip('Cisjordânia e Jerusalém Oriental: ocupadas desde 1967', { sticky: true }), { pattern: 'hatch-occ' });
            histAdd('gazaOcc', hPoly(H_GAZA, H_OCC, H_OCC).bindTooltip('Gaza: ocupada desde 1967', { sticky: true }), { pattern: 'hatch-occ' });
            histAdd('wbC', hPoly(H_WB, H_OCC, H_OCC).bindTooltip('Área C (60%): controle israelense', { sticky: true }), { pattern: 'hatch-occ' });
            H_AREA_B.forEach(c => histAdd('areaB', hCirc(c, H_PAL, H_PAL).bindTooltip('Área B (esquemática)', { sticky: true })));
            H_AREA_A.forEach(c => histAdd('areaA', hCirc(c, H_PAL, H_PAL).bindTooltip('Área A (esquemática)', { sticky: true })));
            histAdd('gazaPA', hPoly(H_GAZA, H_GOLD, H_PAL).bindTooltip('Gaza: administração da Autoridade Palestina (1994–2005)', { sticky: true }));
            histAdd('katif', hCirc(H_KATIF, H_OCC, H_OCC).bindTooltip('Bloco de assentamentos de Gush Katif (até 2005)', { sticky: true }), { pattern: 'hatch-occ' });
            histAdd('wall', L.polyline(H_WALL, { color: H_OCC, weight: 3.2, opacity: 0, className: 'hist-shape' }).bindTooltip('Muro (traçado aproximado)', { sticky: true }), { line: true });
            H_SETTLEMENTS.forEach(s => histAdd('settle', L.circleMarker([s[1], s[2]], { radius: 4.5, color: H_IVORY, weight: 1, fillColor: H_OCC, opacity: 0, fillOpacity: 0, className: 'hist-shape' }).bindTooltip(`Assentamento: ${s[0]}`)));
            histAdd('gazaSiege', hPoly(H_GAZA, H_OCC, H_PAL, { weight: 4, dashArray: '2 5' }).bindTooltip('Gaza sob bloqueio desde 2007', { sticky: true }));
            histAdd('gaza25', hPoly(H_GAZA, H_GOLD, H_PAL).bindTooltip('Faixa de Gaza', { sticky: true }));
            histAdd('yellowZone', hPoly(H_YELLOW_ZONE, H_OCC, H_OCC).bindTooltip('Zona sob controle militar israelense (esquemática)', { sticky: true }), { pattern: 'hatch-occ' });
            histAdd('yellowLine', L.polyline(H_YELLOW_LINE, { color: H_GOLD, weight: 3.5, dashArray: '7 6', opacity: 0, className: 'hist-shape' }).bindTooltip('Linha Amarela (aproximada)', { sticky: true }), { line: true });

            H_VILLAGES.forEach(v => {
                const m = L.circleMarker([v.lat, v.lng], { radius: 5.5, color: H_OCC, weight: 1.6, fillColor: H_IVORY, opacity: 0, fillOpacity: 0, className: 'hist-shape hist-village' });
                m.bindTooltip(`${v.n} · ${v.ar}`, { direction: 'top', offset: [0, -4] });
                m.bindPopup(`<div class="hist-pop"><div class="hist-pop-n">${esc(v.n)} <span lang="ar">${esc(v.ar)}</span></div><div class="hist-pop-m">distrito de ${esc(v.d)} · ${v.y}</div><p>${esc(v.t)}</p><a href="https://pt.wikipedia.org/w/index.php?search=${encodeURIComponent(v.n.replace(/\s*\(.*\)/, ''))}" target="_blank" rel="noopener noreferrer">Buscar na Wikipédia ↗</a><div class="hist-pop-src">Localização aproximada. Referência: W. Khalidi, All That Remains (1992).</div></div>`);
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
            if (!el || typeof L === 'undefined') {
                if (el) el.innerHTML = '<div class="p-6 text-sm text-gray-300">Não foi possível carregar o mapa (sem internet?). Recarregue a página quando estiver online.</div>';
                return;
            }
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
