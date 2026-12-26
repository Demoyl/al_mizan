// Al-Mizan: Economia política em linha do tempo.
// Parte 16 de 18. As partes carregam em ordem pelo index.html e dividem as mesmas variáveis globais.
        // =====================================================================
        // 14. v10: ECONOMIA POLÍTICA EM LINHA DO TEMPO (ISRAEL × PALESTINA)
        // =====================================================================
        // Cores validadas (fundo escuro, daltonismo): Israel azul, Palestina laranja, estrangeiros água.
        const ECO_C = { isr: '#338ced', pse: '#e76624', est: '#00a888', aa: '#d28e05', ea: '#e24d8b', ar: '#0aac23', agr: '#0aac23', ind: '#9887ef', srv: '#e24d8b' };

        // Séries do Banco Mundial (conferidas em dez/2026); o site tenta atualizar ao vivo.
        let ECO_INFL = {
            ISR: {1960:2.23,1961:6.79,1962:9.41,1963:6.58,1964:5.17,1965:7.71,1966:7.93,1967:1.71,1968:2.08,1969:2.46,1970:6.11,1971:11.97,1972:12.88,1973:20.03,1974:39.68,1975:39.31,1976:31.31,1977:34.62,1978:50.55,1979:78.31,1980:131.03,1981:116.8,1982:120.36,1983:145.95,1984:373.22,1985:307.16,1986:47.64,1987:19.08,1988:16.38,1989:20.32,1990:17.26,1991:19.11,1992:12.07,1993:10.88,1994:12.25,1995:9.93,1996:11.46,1997:8.95,1998:5.49,1999:5.19,2000:1.03,2001:1.12,2002:5.8,2003:0.71,2004:-0.42,2005:1.34,2006:2.05,2007:0.47,2008:4.53,2009:3.37,2010:2.7,2011:3.49,2012:1.68,2013:1.59,2014:0.47,2015:-0.62,2016:-0.54,2017:0.25,2018:0.81,2019:0.82,2020:-0.58,2021:1.48,2022:4.41,2023:4.23,2024:3.07,2025:3.04},
            PSE: {1997:7.09,1998:5.58,1999:5.54,2000:2.8,2001:1.22,2002:5.71,2003:4.4,2004:3.0,2005:4.11,2006:3.84,2007:1.86,2008:9.89,2009:2.75,2010:3.75,2011:2.88,2012:2.78,2013:1.72,2014:1.73,2015:1.43,2016:-0.22,2017:0.21,2018:-0.2,2019:1.58,2020:-0.74,2021:1.24,2022:3.74,2023:5.87,2024:53.67,2025:9.81}
        };
        let ECO_MIL = {1960:7.46,1961:7.87,1962:9.16,1963:9.75,1964:8.98,1965:8.57,1966:9.43,1967:15.44,1968:17.43,1969:19.09,1970:23.45,1971:22.8,1972:20.37,1973:27.86,1974:27.66,1975:30.46,1976:29.25,1977:23.09,1978:22.89,1979:19.38,1980:18.92,1981:20.26,1982:18.39,1983:15.55,1984:16.18,1985:16.6,1986:14.77,1987:16.9,1988:15.95,1989:12.45,1990:12.36,1991:15.59,1992:10.93,1993:11.52,1994:10.12,1995:7.43,1996:7.28,1997:7.08,1998:6.62,1999:6.22,2000:6.02,2001:6.21,2002:6.32,2003:6.2,2004:6.12,2005:5.98,2006:5.81,2007:6.09,2008:6.17,2009:5.92,2010:5.71,2011:5.43,2012:5.31,2013:5.28,2014:5.46,2015:5.28,2016:5.17,2017:5.27,2018:5.13,2019:4.96,2020:5.12,2021:4.81,2022:4.34,2023:5.28,2024:8.47,2025:7.81};
        let ECO_SECT = {
            agr: {1995:2.1,2000:1.5,2005:1.9,2010:1.8,2015:1.4,2020:1.4,2024:1.3},
            ind: {1995:23.6,2000:23.0,2005:21.3,2010:20.9,2015:20.0,2020:19.5,2024:17.2},
            srv: {1995:62.9,2000:65.2,2005:66.4,2010:66.7,2015:68.3,2020:70.3,2024:72.8}
        };

        const ECO_WORKERS = {
            pal: [
                { x: 1970, y: 20.6, src: 'estatísticas oficiais israelenses (citadas por T. Shelley)', nota: '1º ano de entrada legal' },
                { x: 1972, y: 50, src: 'fontes israelenses (compilação Wikipedia)' },
                { x: 1974, y: 68.7, src: 'estatísticas oficiais israelenses (T. Shelley)' },
                { x: 1982, y: 75, src: 'fontes israelenses (compilação Wikipedia)' },
                { x: 1984, y: 90.3, src: 'estatísticas oficiais israelenses (T. Shelley)' },
                { x: 1992, y: 115.6, src: 'L. Farsakh, MEEA, vol. 4', nota: 'pico antes dos fechamentos' },
                { x: 1996, y: 40, src: 'CBS, via Relatório Anual do Banco de Israel 1996', nota: 'ano de fechamentos; outras fontes vão de 36 a 63 mil' },
                { x: 1998, y: 140, src: 'PalQuest / Institute for Palestine Studies', nota: 'aproximado' },
                { x: 2010, y: 78, src: 'PCBS (fim de 2010)' },
                { x: 2018, y: 94.3, src: 'PalQuest (94.254 trabalhadores)' },
                { x: 2022, y: 193, src: 'PCBS, via MAS (fim de 2022)', nota: 'inclui sem permissão' },
                { x: 2023, y: 150, src: 'estimativa antes de 7/out/2023 (compilação Wikipedia)', nota: 'definição diferente da PCBS' },
                { x: 2024, y: 10, src: '+972 Magazine (estimativa)', nota: 'só sem permissão: permissões suspensas' },
                { x: 2025, y: 44, src: 'PCBS (3º tri/2025)', nota: 'da Cisjordânia, em Israel e nos assentamentos' },
                { x: 2026, y: 53, src: 'PCBS (2º tri/2026), via Jerusalem Post', nota: 'em Israel e nos assentamentos; 35 mil só em Israel' }
            ],
            est: [
                { x: 1993, y: 10, src: 'Manpower Planning Authority', nota: 'permissões, não total' },
                { x: 1995, y: 70, src: 'Manpower Planning Authority', nota: 'permissões' },
                { x: 1996, y: 125, src: 'CBS, via Relatório Anual do Banco de Israel 1996', nota: 'total estimado, ~1/3 ilegais' },
                { x: 1998, y: 80, src: 'Manpower Planning Authority', nota: 'permissões' },
                { x: 2000, y: 70, src: 'Manpower Planning Authority', nota: 'permissões' },
                { x: 2025, y: 227.0, src: 'Autoridade de População e Imigração (PIBA), via imprensa', nota: 'total: 227.044' },
                { x: 2026, y: 250, src: 'PIBA, via Globes (ago/2026)', nota: 'com e sem permissão, aproximado' }
            ]
        };

        const ECO_CONFLICTS = [
            { from: 1948, to: 1949, short: '1948', name: 'Guerra de 1948 / Nakba', desc: 'Fundação de Israel e expulsão ou fuga de mais de 700 mil palestinos (711 a 726 mil nas contas da ONU); centenas de aldeias despovoadas e terras transferidas ao Estado pela Lei da Propriedade dos Ausentes (1950).' },
            { from: 1956, to: 1956, short: 'Suez', name: 'Crise de Suez', desc: 'Depois que o Egito nacionaliza o Canal de Suez, Israel invade o Sinai (29 de outubro) e, dias depois, Reino Unido e França desembarcam em Port Said para tomar a zona do canal, num plano combinado em segredo.' },
            { from: 1967, to: 1967, short: '1967', name: 'Guerra de 1967 (Seis Dias)', desc: 'Ocupação da Cisjordânia, Gaza, Jerusalém Oriental, Golã e Sinai. Começa a integração dependente da economia palestina e a entrada de trabalhadores palestinos em Israel.' },
            { from: 1968, to: 1970, short: 'Atrito', name: 'Guerra de Atrito', desc: 'Conflito prolongado com o Egito no Canal de Suez; o gasto militar israelense passa de 9% (1966) para 23% do PIB (1970), segundo o Banco Mundial.' },
            { from: 1973, to: 1973, short: '1973', name: 'Guerra de 1973 (Yom Kippur / Outubro)', desc: 'Choque militar seguido do choque do petróleo. O gasto militar chega a 27,9% do PIB em 1973 e 30,5% em 1975 (Banco Mundial); a inflação dobra em 1974.' },
            { from: 1982, to: 1985, short: 'Líbano', name: 'Invasão do Líbano', desc: 'Cerco de Beirute e massacre de Sabra e Chatila (1982); ocupação do sul do Líbano até 2000. Coincide com o auge da hiperinflação (373% em 1984).' },
            { from: 1987, to: 1993, short: '1ª Intifada', name: 'Primeira Intifada', desc: 'Levante popular nos territórios ocupados: greves, boicote a produtos israelenses e recusa ao trabalho em Israel. Em 1991, a Guerra do Golfo leva à expulsão de palestinos do Kuwait e à queda das remessas.' },
            { from: 2000, to: 2005, short: '2ª Intifada', name: 'Segunda Intifada', desc: 'Fechamentos, construção do Muro (a partir de 2002) e queda abrupta do emprego palestino em Israel; recessão israelense em 2001–2003.' },
            { from: 2006, to: 2006, short: '2006', name: 'Guerra do Líbano (2006)', desc: 'Guerra de 34 dias com o Hezbollah.' },
            { from: 2008, to: 2009, short: 'Gaza 08', name: 'Gaza: Chumbo Fundido', desc: 'Ofensiva sobre Gaza, já sob bloqueio desde 2007.' },
            { from: 2012, to: 2012, short: 'Gaza 12', name: 'Gaza: Pilar Defensivo', desc: 'Ofensiva de oito dias sobre Gaza.' },
            { from: 2014, to: 2014, short: 'Gaza 14', name: 'Gaza: Margem Protetora', desc: 'Ofensiva de 51 dias sobre Gaza.' },
            { from: 2021, to: 2021, short: 'Gaza 21', name: 'Gaza: maio de 2021', desc: 'Ofensiva sobre Gaza após as tensões em Jerusalém (Sheikh Jarrah, Al-Aqsa).' },
            { from: 2023, to: 2025, short: 'Gaza 23–25', name: 'Guerra em Gaza (2023–2025)', desc: 'Ofensiva após 7 de outubro de 2023; cessar-fogo em out/2025. O RDNA (ONU, UE e Banco Mundial) estima US$ 71,4 bi para reconstrução; o gasto militar sobe a 8,5% do PIB em 2024 e a inflação palestina chega a 53,7% (Banco Mundial).' },
            { from: 2024, to: 2024, short: 'Líbano 24', name: 'Guerra no Líbano (2024)', desc: 'Israel invade o sul do Líbano na guerra com o Hezbollah; cessar-fogo em novembro de 2024.' },
            { from: 2025, to: 2025, short: 'Irã 25', name: 'Ataques ao Irã (junho de 2025)', desc: 'Operação israelense contra o Irã em junho de 2025.' }
        ];

        const ECO_PHASES = [
            { from: 1948, to: 1954, title: 'Guerra, Nakba e austeridade',
              motor: 'Absorção da imigração em massa; racionamento (regime de austeridade, 1949–1959); agricultura e cítricos. As reparações alemãs (Acordo de Luxemburgo, 1952) financiam infraestrutura.',
              trabalho: 'Imigrantes da Europa e, cada vez mais, de países árabes (Ásia-África), alojados em campos de trânsito (ma\'abarot) e "cidades de desenvolvimento" na periferia. Árabes cidadãos sob governo militar (1948–1966).',
              palestina: 'Nakba: mais de 700 mil refugiados (711 a 726 mil nas contas da ONU). Lei da Propriedade dos Ausentes (1950) transfere terras e imóveis ao Estado.',
              guerras: '1948–49', leitura: 'Harvey (espoliação da terra), Walid Khalidi, Darwish (Al-Birwa)' },
            { from: 1955, to: 1966, title: 'Industrialização e Estado desenvolvimentista',
              motor: 'Têxteis, diamantes lapidados e cítricos; a Histadrut é ao mesmo tempo central sindical e grande empregadora e dona de empresas. Crescimento alto até a recessão de 1966–67.',
              trabalho: 'Divisão étnica do trabalho: judeus da Ásia-África concentrados na indústria e na periferia; os de origem europeia em cargos qualificados e no aparelho de Estado.',
              palestina: 'Gaza sob administração egípcia, Cisjordânia sob a Jordânia; refugiados em campos da UNRWA.',
              guerras: 'Suez (1956)', leitura: 'Shlomo Swirski, Ella Shohat (Mizrahim)' },
            { from: 1967, to: 1973, title: 'Ocupação e boom',
              motor: 'Os territórios viram mercado cativo para produtos israelenses; expansão da indústria bélica estatal e da construção.',
              trabalho: 'Entrada de trabalhadores palestinos dos territórios (20,6 mil em 1970), sobretudo na construção e agricultura — o que abre mobilidade para trabalhadores judeus.',
              palestina: 'Integração dependente: comércio cativo, circulação da moeda israelense, licenças restritivas para produzir.',
              guerras: '1967; Atrito (1968–70); 1973', leitura: 'Sara Roy (des-desenvolvimento), E. Farjoun (exército industrial de reserva)' },
            { from: 1974, to: 1985, title: 'Economia de guerra, estagflação e hiperinflação',
              motor: 'Gasto militar chega a 30,5% do PIB (1975); choques do petróleo; indexação generalizada de preços e salários; crise das ações bancárias (1983). Inflação de 373% em 1984 (Banco Mundial).',
              trabalho: 'Palestinos dos territórios chegam a ~90 mil (1984), concentrados nos piores empregos.',
              palestina: 'Remessas de trabalhadores no Golfo e em Israel sustentam a renda; a produção local é travada.',
              guerras: 'Líbano (1982–85)', leitura: 'Mészáros (produção destrutiva), Kurz (capital fictício)' },
            { from: 1986, to: 1992, title: 'Plano de Estabilização e virada neoliberal',
              motor: 'Plano de 1985: corte do déficit, câmbio fixo e pacto salarial entre governo, Histadrut e empresários. A inflação cai para 48% em 1986 (Banco Mundial). Privatizações e declínio da Histadrut; chegada da imigração da ex-URSS (cerca de 1 milhão nos anos 1990).',
              trabalho: 'Pico de palestinos dos territórios (115,6 mil em 1992). Imigrantes soviéticos qualificados entram no mercado.',
              palestina: 'Intifada: greves e boicote. Guerra do Golfo (1991): expulsão de palestinos do Kuwait e queda das remessas.',
              guerras: '1ª Intifada (1987–93)', leitura: 'Harvey (neoliberalismo), Michael Shalev' },
            { from: 1993, to: 1999, title: 'Oslo, fechamentos e alta tecnologia',
              motor: 'Programa Yozma (1993) cria o setor de capital de risco; startups e listagens na Nasdaq. Protocolo de Paris (1994) sela a união aduaneira assimétrica.',
              trabalho: 'Fechamentos derrubam o número de palestinos (~40 mil em 1996) e Israel importa trabalhadores estrangeiros (125 mil em 1996, segundo o CBS).',
              palestina: 'Áreas A/B/C, envelope alfandegário e dependência fiscal (receitas recolhidas por Israel).',
              guerras: '—', leitura: 'Sara Roy, Neve Gordon (Israel\'s Occupation)' },
            { from: 2000, to: 2013, title: 'Segunda Intifada, Muro e economia de segurança',
              motor: 'Recessão de 2001–03; alta tecnologia, cibersegurança e vigilância viram setores exportadores. Descoberta do campo de gás Tamar (2009), em produção a partir de 2013.',
              trabalho: 'O emprego palestino em Israel despenca e só se recupera parcialmente; estrangeiros ocupam construção, agricultura e cuidado.',
              palestina: 'Muro, fragmentação da Cisjordânia e bloqueio de Gaza (2007).',
              guerras: '2ª Intifada; Líbano 2006; Gaza 2008–09 e 2012', leitura: 'Loewenstein, Weizman, Naomi Klein (A Doutrina do Choque)' },
            { from: 2014, to: 2026, title: 'Gás, armas e guerra prolongada',
              motor: 'Leviatã em produção (2019) e exportação de gás para Egito e Jordânia. Gasto militar volta a 8,5% do PIB em 2024 (Banco Mundial); exportações militares batem recorde de US$ 19,2 bi em 2025 (Ministério da Defesa).',
              trabalho: 'Palestinos chegam a ~193 mil (2022, PCBS) e são excluídos após 7/out/2023; estrangeiros chegam a 227 mil (2025).',
              palestina: 'Urbicídio em Gaza (RDNA: US$ 71,4 bi para reconstruir); inflação palestina de 53,7% em 2024 (Banco Mundial).',
              guerras: 'Gaza 2014, 2021, 2023–25; Líbano 2024 e 2026; Irã 2025 e 2026', leitura: 'Kurz (teoria da crise, aplicação do site), Mészáros, Loewenstein' }
        ];

        // ---------- Tabela de mão de obra (preenchível) ----------
        const ECO_LABOR_COLS = [
            { k: 'il', label: 'Judeus nascidos em Israel', color: ECO_C.isr },
            { k: 'aa', label: 'Judeus nascidos na Ásia-África', color: ECO_C.aa },
            { k: 'ea', label: 'Judeus nascidos na Europa-América', color: ECO_C.ea },
            { k: 'ar', label: 'Árabes cidadãos e outros', color: ECO_C.ar },
            { k: 'pal', label: 'Palestinos dos territórios', color: ECO_C.pse },
            { k: 'est', label: 'Trabalhadores estrangeiros', color: ECO_C.est }
        ];
        // ordem de empilhamento validada para daltonismo (vizinhos distinguíveis)
        const ECO_STACK_ORDER = ['il', 'pal', 'est', 'aa', 'ea', 'ar'];
        const ECO_LABOR_YEARS = [1955, 1960, 1965, 1970, 1975, 1980, 1985, 1990, 1995, 2000, 2005, 2010, 2015, 2020, 2025];
        const UN_REP = 'CBS, Pesquisa de Força de Trabalho — via relatório de Israel ao Comitê da ONU (E/1990/5/Add.39)';
        const ECO_LABOR_DEFAULT = {
            1970: { pal: { v: 20.6, ano: 1970, src: 'estatísticas oficiais israelenses (T. Shelley)' } },
            1975: { pal: { v: 68.7, ano: 1974, src: 'estatísticas oficiais israelenses (T. Shelley)' } },
            1985: { pal: { v: 90.3, ano: 1984, src: 'estatísticas oficiais israelenses (T. Shelley)' } },
            1990: { pal: { v: 115.6, ano: 1992, src: 'L. Farsakh, MEEA, vol. 4' } },
            1995: {
                il: { v: 945.5, ano: 1995, src: UN_REP }, aa: { v: 267.3, ano: 1995, src: UN_REP }, ea: { v: 496.4, ano: 1995, src: UN_REP },
                ar: { v: 259.5, ano: 1996, src: UN_REP }, pal: { v: 40, ano: 1996, src: 'CBS, via Banco de Israel 1996' }, est: { v: 125, ano: 1996, src: 'CBS, via Banco de Israel 1996 (total estimado)' }
            },
            2000: { pal: { v: 140, ano: 1998, src: 'PalQuest (aproximado)' }, est: { v: 70, ano: 2000, src: 'Manpower Planning Authority (permissões)' } },
            2010: { pal: { v: 78, ano: 2010, src: 'PCBS' } },
            2020: { pal: { v: 94.3, ano: 2018, src: 'PalQuest' } },
            2025: { pal: { v: 44, ano: 2025, src: 'PCBS, 3º tri/2025 (Israel e assentamentos)' }, est: { v: 227.0, ano: 2025, src: 'PIBA, via imprensa' } }
        };
        let ecoLaborEdits = readJSON('almizan_labor_edits_v10', {}, 'obj');
        function ecoSaveLaborEdits() { SafeStorage.set('almizan_labor_edits_v10', JSON.stringify(ecoLaborEdits)); }
        function ecoLaborCell(year, col) {
            const ed = ecoLaborEdits[year] && ecoLaborEdits[year][col];
            if (ed === null) return null; // apagado pelo usuário
            if (ed) return ed;
            return (ECO_LABOR_DEFAULT[year] && ECO_LABOR_DEFAULT[year][col]) || null;
        }

        function renderEcoLaborTable() {
            const t = document.getElementById('eco-labor-table');
            if (!t) return;
            const head = `<thead><tr><th>Ano</th>${ECO_LABOR_COLS.map(c => `<th><span class="eco-legend-chip" style="background:${c.color}"></span>${esc(c.label)}</th>`).join('')}</tr></thead>`;
            const rows = ECO_LABOR_YEARS.map(y => `<tr><td class="font-mono-custom text-acid">${y}</td>${ECO_LABOR_COLS.map(c => {
                const cell = ecoLaborCell(y, c.k);
                if (!cell) return `<td class="eco-cell empty" onclick="ecoEditLaborCell(${y}, '${c.k}')" title="Clique para preencher">＋</td>`;
                const yrNote = cell.ano && cell.ano !== y ? ` <span class="text-gray-400" style="font-size:10px;">(${esc(cell.ano)})</span>` : '';
                const mark = cell.user ? ' ' : '';
                return `<td class="eco-cell" onclick="ecoEditLaborCell(${y}, '${c.k}')" title="Fonte: ${esc(cell.src || 'não informada')}">${esc(String(cell.v).replace('.', ','))}${yrNote}${mark}</td>`;
            }).join('')}</tr>`).join('');
            t.innerHTML = head + `<tbody>${rows}</tbody>`;
            renderEcoCompChart();
        }

        function ecoEditLaborCell(year, col) {
            const meta = ECO_LABOR_COLS.find(c => c.k === col);
            const cur = ecoLaborCell(year, col);
            const v = prompt(`${meta.label} — linha ${year}\n\nValor em MILHARES de pessoas ocupadas.\n(Deixe vazio e confirme para apagar.)`, cur ? cur.v : '');
            if (v === null) return;
            if (v.trim() === '') {
                ecoLaborEdits[year] = ecoLaborEdits[year] || {};
                ecoLaborEdits[year][col] = null;
                ecoSaveLaborEdits();
                renderEcoLaborTable();
                showToast('Célula apagada.');
                return;
            }
            const num = parseFloat(v.replace(/\./g, '').replace(',', '.'));
            if (isNaN(num) || num < 0) { showToast('Digite um número (milhares), ex.: 312,5'); return; }
            const ano = prompt('Ano exato do dado (se for diferente da linha):', cur ? cur.ano : year);
            const src = prompt('Fonte (ex.: CBS, Statistical Abstract 1976, tabela 12.x):', cur && cur.user ? cur.src : '');
            ecoLaborEdits[year] = ecoLaborEdits[year] || {};
            ecoLaborEdits[year][col] = { v: num, ano: parseInt(ano, 10) || year, src: (src || '').trim() || 'fonte não informada', user: true };
            ecoSaveLaborEdits();
            renderEcoLaborTable();
            showToast(`${meta.label} (${year}) salvo.`);
        }

        // ---------- Tabela de fases ----------
        function renderEcoPhaseTable() {
            const t = document.getElementById('eco-phase-table');
            if (!t) return;
            t.innerHTML = `<thead><tr><th>Fase</th><th>Motor econômico e setores</th><th>Trabalho</th><th>Palestina</th><th>Guerras e crises</th><th>Leitura crítica</th></tr></thead><tbody>${ECO_PHASES.map((p, i) => `
                <tr>
                    <td style="min-width:150px;"><div class="font-mono-custom text-acid font-bold">${p.from}–${p.to >= 2026 ? 'hoje' : p.to}</div><div class="text-white font-bold">${esc(p.title)}</div><button onclick="ecoFocusPhase(${i})" class="mt-1 witch-card px-2 py-0.5 rounded text-pixie border border-pink-500" style="font-size:10px;">ver no gráfico</button></td>
                    <td style="min-width:220px;">${esc(p.motor)}</td>
                    <td style="min-width:200px;">${esc(p.trabalho)}</td>
                    <td style="min-width:190px;">${esc(p.palestina)}</td>
                    <td class="text-red-300" style="min-width:110px;">${esc(p.guerras)}</td>
                    <td class="text-gold" style="min-width:150px;">${esc(p.leitura)}</td>
                </tr>`).join('')}</tbody>`;
        }

        function ecoFocusPhase(i) {
            const p = ECO_PHASES[i];
            if (!p) return;
            ecoSetRange(Math.max(1948, p.from - 2), Math.min(2026, p.to + 2));
            setEcoYear(Math.min(p.from + 1, 2025));
            document.getElementById('eco-chart-infl')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }

        // ---------- Estado e plugins de gráfico ----------
        let ecoInited = false;
        let ecoCharts = {};
        const ecoState = { year: 2023, range: [1948, 2026], log: true };

        function ecoTheme() {
            const cs = getComputedStyle(document.body);
            return {
                text: cs.getPropertyValue('--text-main').trim() || '#f3e8ff',
                muted: cs.getPropertyValue('--text-muted').trim() || '#c4b5fd',
                grid: 'rgba(148,130,180,0.16)',
                surface: cs.getPropertyValue('--bg-panel').trim() || '#1b0e30'
            };
        }

        const ecoWarBandsPlugin = {
            id: 'ecoWarBands',
            beforeDatasetsDraw(chart, args, opts) {
                const { ctx, chartArea: a, scales: { x } } = chart;
                ctx.save();
                ECO_CONFLICTS.forEach(cf => {
                    const x1 = Math.max(x.getPixelForValue(cf.from - 0.45), a.left);
                    const x2 = Math.min(x.getPixelForValue(cf.to + 0.45), a.right);
                    if (x2 <= a.left || x1 >= a.right || x2 <= x1) return;
                    ctx.fillStyle = 'rgba(239, 68, 68, 0.15)';
                    ctx.fillRect(x1, a.top, x2 - x1, a.bottom - a.top);
                    if (opts && opts.labels) {
                        ctx.save();
                        ctx.fillStyle = 'rgba(252, 165, 165, 0.95)';
                        ctx.font = '9px "Space Mono", monospace';
                        ctx.translate(x1 + 2, a.top + 4);
                        ctx.rotate(Math.PI / 2);
                        ctx.fillText(cf.short, 0, -1);
                        ctx.restore();
                    }
                });
                ctx.restore();
            }
        };

        const ecoCrosshairPlugin = {
            id: 'ecoCrosshair',
            afterDatasetsDraw(chart) {
                if (ecoState.year == null) return;
                const { ctx, chartArea: a, scales: { x } } = chart;
                if (!x || chart.config.type === 'bar') return;
                const px = x.getPixelForValue(ecoState.year);
                if (px < a.left || px > a.right) return;
                ctx.save();
                ctx.strokeStyle = 'rgba(163, 230, 53, 0.85)';
                ctx.lineWidth = 1;
                ctx.setLineDash([3, 3]);
                ctx.beginPath(); ctx.moveTo(px, a.top); ctx.lineTo(px, a.bottom); ctx.stroke();
                ctx.restore();
            }
        };

        function ecoSeries(obj, logMode) {
            return Object.keys(obj).map(Number).sort((a, b) => a - b).map(k => ({ x: k, y: (logMode && obj[k] <= 0) ? null : obj[k] }));
        }

        function ecoTimelineOptions(yTitle, yExtra, tooltipLabel, showLegend, bandLabels) {
            const c = ecoTheme();
            return {
                responsive: true, maintainAspectRatio: false, animation: false,
                interaction: { mode: 'nearest', axis: 'x', intersect: false },
                scales: {
                    x: { type: 'linear', min: ecoState.range[0], max: ecoState.range[1], ticks: { color: c.muted, stepSize: 5, maxRotation: 0, callback: v => String(v) }, grid: { color: c.grid } },
                    y: Object.assign({ ticks: { color: c.muted }, grid: { color: c.grid }, title: { display: true, text: yTitle, color: c.muted, font: { size: 10 } } }, yExtra || {})
                },
                plugins: {
                    legend: { display: !!showLegend, labels: { color: c.text, usePointStyle: true, boxWidth: 8, font: { size: 11 } } },
                    tooltip: { callbacks: { title: items => items.length ? String(Math.round(items[0].parsed.x)) : '', label: tooltipLabel } },
                    ecoWarBands: { labels: !!bandLabels }
                },
                onHover: (evt, els, chart) => {
                    const v = chart.scales.x.getValueForPixel(evt.x);
                    if (v) setEcoYear(Math.round(v));
                },
                onClick: (evt, els, chart) => {
                    const yr = Math.round(chart.scales.x.getValueForPixel(evt.x));
                    const cf = ECO_CONFLICTS.find(k => yr >= k.from && yr <= k.to);
                    if (cf) openEcoConflictModal(cf);
                }
            };
        }

        const fmtPct = v => (v === null || v === undefined) ? 'sem dado' : `${String(Number(v).toFixed(1)).replace('.', ',')}%`;

        function ecoBuildCharts() {
            Object.values(ecoCharts).forEach(ch => ch && ch.destroy());
            ecoCharts = {};
            const plugins = [ecoWarBandsPlugin, ecoCrosshairPlugin];

            // A) Inflação
            const logY = ecoState.log
                ? { type: 'logarithmic', min: 0.1, ticks: { color: ecoTheme().muted, callback: v => ([0.1, 1, 10, 100, 1000].includes(Number(v)) ? `${v}%` : '') } }
                : { type: 'linear', ticks: { color: ecoTheme().muted, callback: v => `${v}%` } };
            ecoCharts.infl = new Chart(document.getElementById('eco-chart-infl'), {
                type: 'line',
                data: { datasets: [
                    { label: 'Israel', data: ecoSeries(ECO_INFL.ISR, ecoState.log), borderColor: ECO_C.isr, backgroundColor: ECO_C.isr, borderWidth: 2, pointRadius: 0, pointHoverRadius: 4, spanGaps: false },
                    { label: 'Palestina (Cisjordânia e Gaza)', data: ecoSeries(ECO_INFL.PSE, ecoState.log), borderColor: ECO_C.pse, backgroundColor: ECO_C.pse, borderWidth: 2, pointRadius: 0, pointHoverRadius: 4, spanGaps: false }
                ] },
                options: ecoTimelineOptions('% ao ano', logY, ctx => `${ctx.dataset.label}: ${fmtPct(ctx.parsed.y)}`, true, true),
                plugins
            });

            // B) Gasto militar
            ecoCharts.mil = new Chart(document.getElementById('eco-chart-mil'), {
                type: 'line',
                data: { datasets: [
                    { label: 'Israel — gasto militar', data: ecoSeries(ECO_MIL, false), borderColor: ECO_C.isr, backgroundColor: 'rgba(51,140,237,0.12)', fill: true, borderWidth: 2, pointRadius: 0, pointHoverRadius: 4 }
                ] },
                options: ecoTimelineOptions('% do PIB', { min: 0, ticks: { color: ecoTheme().muted, callback: v => `${v}%` } }, ctx => `Gasto militar: ${fmtPct(ctx.parsed.y)} do PIB`, false, false),
                plugins
            });

            // C) Trabalho não cidadão
            const ptStyle = { borderWidth: 1.5, borderDash: [4, 4], pointRadius: 4.5, pointHoverRadius: 7, showLine: true, spanGaps: false };
            // intervalos longos sem dado (> 6 anos) ficam em branco, para não sugerir tendência inventada
            const withGaps = arr => { const out = []; arr.forEach((pt, i) => { if (i > 0 && pt.x - arr[i - 1].x > 6) out.push({ x: (pt.x + arr[i - 1].x) / 2, y: null }); out.push(pt); }); return out; };
            ecoCharts.labor = new Chart(document.getElementById('eco-chart-labor'), {
                type: 'line',
                data: { datasets: [
                    Object.assign({ label: 'Palestinos dos territórios', data: withGaps(ECO_WORKERS.pal), borderColor: ECO_C.pse, backgroundColor: ECO_C.pse }, ptStyle),
                    Object.assign({ label: 'Trabalhadores estrangeiros', data: withGaps(ECO_WORKERS.est), borderColor: ECO_C.est, backgroundColor: ECO_C.est, pointStyle: 'rectRot' }, ptStyle)
                ] },
                options: ecoTimelineOptions('milhares', { min: 0, ticks: { color: ecoTheme().muted } },
                    ctx => `${ctx.dataset.label}: ${String(ctx.raw.y).replace('.', ',')} mil (${ctx.raw.x}) — ${ctx.raw.src}${ctx.raw.nota ? ' · ' + ctx.raw.nota : ''}`, true, false),
                plugins
            });
            ecoCharts.labor.options.interaction = { mode: 'nearest', intersect: false };

            // D) Setores (barras empilhadas)
            const c = ecoTheme();
            const yrs = Object.keys(ECO_SECT.srv).map(Number).sort((a, b) => a - b);
            const mk = (key, label, color) => ({ label, data: yrs.map(y => ECO_SECT[key][y] ?? null), backgroundColor: color, borderColor: c.surface, borderWidth: 2, borderRadius: 3, borderSkipped: false });
            ecoCharts.sect = new Chart(document.getElementById('eco-chart-sect'), {
                type: 'bar',
                data: { labels: yrs.map(String), datasets: [mk('agr', 'Agropecuária', ECO_C.agr), mk('ind', 'Indústria (inclui construção)', ECO_C.ind), mk('srv', 'Serviços', ECO_C.srv)] },
                options: {
                    responsive: true, maintainAspectRatio: false, animation: false,
                    scales: {
                        x: { stacked: true, ticks: { color: c.muted }, grid: { display: false } },
                        y: { stacked: true, min: 0, max: 100, ticks: { color: c.muted, callback: v => `${v}%` }, grid: { color: c.grid } }
                    },
                    plugins: {
                        legend: { labels: { color: c.text, usePointStyle: true, boxWidth: 8, font: { size: 11 } } },
                        tooltip: { callbacks: { label: ctx => `${ctx.dataset.label}: ${fmtPct(ctx.parsed.y)} do PIB` } }
                    }
                }
            });
            renderEcoCompChart();
        }

        function renderEcoCompChart() {
            if (typeof Chart === 'undefined' || !ecoInited) return;
            if (ecoCharts.comp) { ecoCharts.comp.destroy(); ecoCharts.comp = null; }
            const full = ECO_LABOR_YEARS.filter(y => ['il', 'aa', 'ea', 'ar'].every(k => ecoLaborCell(y, k)));
            const box = document.getElementById('eco-comp-box');
            if (box) box.style.height = `${Math.max(200, 150 + full.length * 42)}px`;
            const c = ecoTheme();
            ecoCharts.comp = new Chart(document.getElementById('eco-chart-comp'), {
                type: 'bar',
                data: {
                    labels: full.map(String),
                    datasets: ECO_STACK_ORDER.map(k => {
                        const meta = ECO_LABOR_COLS.find(cc => cc.k === k);
                        return {
                            label: meta.label,
                            data: full.map(y => { const cell = ecoLaborCell(y, k); return cell ? cell.v : null; }),
                            backgroundColor: meta.color, borderColor: c.surface, borderWidth: 2, borderRadius: 3, borderSkipped: false
                        };
                    })
                },
                options: {
                    indexAxis: 'y', responsive: true, maintainAspectRatio: false, animation: false,
                    scales: {
                        x: { stacked: true, ticks: { color: c.muted, callback: v => `${v} mil` }, grid: { color: c.grid } },
                        y: { stacked: true, ticks: { color: c.muted }, grid: { display: false } }
                    },
                    plugins: {
                        legend: { position: 'bottom', labels: { color: c.text, usePointStyle: true, boxWidth: 8, font: { size: 10 } } },
                        tooltip: { callbacks: { label: ctx => {
                            const k = ECO_STACK_ORDER[ctx.datasetIndex];
                            const cell = ecoLaborCell(Number(ctx.label), k);
                            return `${ctx.dataset.label}: ${String(ctx.parsed.x).replace('.', ',')} mil${cell && cell.ano !== Number(ctx.label) ? ' (' + cell.ano + ')' : ''} — ${cell ? cell.src : ''}`;
                        } } }
                    }
                }
            });
        }

        // ---------- Raio-x do ano ----------
        function ecoNearest(series, y, maxGap) {
            let best = null;
            series.forEach(p => { if (p.x <= y && y - p.x <= maxGap && (!best || p.x > best.x)) best = p; });
            return best;
        }

        function ecoXrayData(y) {
            return {
                y,
                inflIsr: ECO_INFL.ISR[y], inflPse: ECO_INFL.PSE[y], mil: ECO_MIL[y],
                pal: ecoNearest(ECO_WORKERS.pal, y, 5), est: ecoNearest(ECO_WORKERS.est, y, 5),
                phase: ECO_PHASES.find(p => y >= p.from && y <= p.to),
                wars: ECO_CONFLICTS.filter(c => y >= c.from && y <= c.to)
            };
        }

        function renderEcoXray() {
            const el = document.getElementById('eco-xray');
            if (!el) return;
            const d = ecoXrayData(ecoState.year);
            const wk = p => p ? `${String(p.y).replace('.', ',')} mil <span class="text-gray-400">(${p.x}${p.nota ? ', ' + esc(p.nota) : ''})</span>` : '<span class="text-gray-400">sem dado próximo</span>';
            el.innerHTML = `
                <div class="flex items-center justify-between">
                    <span class="text-xs font-mono-custom text-pixie">RAIO-X DO ANO</span>
                    <span class="text-2xl font-witch font-bold text-acid">${d.y}</span>
                </div>
                ${d.wars.length ? d.wars.map(w => `<button onclick="openEcoConflictModal(ECO_CONFLICTS[${ECO_CONFLICTS.indexOf(w)}])" class="w-full text-left witch-card p-2 border border-red-500 text-red-300 text-xs"><strong>${esc(w.name)}</strong> — abrir dossiê ↗</button>`).join('') : '<div class="text-xs text-gray-400">Sem guerra ou levante marcado neste ano.</div>'}
                <div class="grid grid-cols-2 gap-2 text-xs">
                    <div class="witch-card p-2"><div class="text-purple-300 font-mono-custom" style="font-size:10px;"><span class="eco-legend-chip" style="background:${ECO_C.isr}"></span>INFLAÇÃO ISRAEL</div><div class="text-base font-bold text-white">${fmtPct(d.inflIsr)}</div></div>
                    <div class="witch-card p-2"><div class="text-purple-300 font-mono-custom" style="font-size:10px;"><span class="eco-legend-chip" style="background:${ECO_C.pse}"></span>INFLAÇÃO PALESTINA</div><div class="text-base font-bold text-white">${fmtPct(d.inflPse)}</div></div>
                    <div class="witch-card p-2 col-span-2"><div class="text-purple-300 font-mono-custom" style="font-size:10px;">GASTO MILITAR DE ISRAEL</div><div class="text-base font-bold text-white">${d.mil === undefined ? 'sem dado' : fmtPct(d.mil) + ' do PIB'}</div></div>
                    <div class="witch-card p-2 col-span-2"><div class="text-purple-300 font-mono-custom" style="font-size:10px;"><span class="eco-legend-chip" style="background:${ECO_C.pse}"></span>PALESTINOS DOS TERRITÓRIOS EM ISRAEL</div><div class="text-white">${wk(d.pal)}</div></div>
                    <div class="witch-card p-2 col-span-2"><div class="text-purple-300 font-mono-custom" style="font-size:10px;"><span class="eco-legend-chip" style="background:${ECO_C.est}"></span>TRABALHADORES ESTRANGEIROS</div><div class="text-white">${wk(d.est)}</div></div>
                </div>
                ${d.phase ? `<div class="witch-card p-2.5 border-l-2 border-yellow-400 text-xs space-y-1">
                    <div class="font-mono-custom text-gold" style="font-size:10px;">FASE: ${d.phase.from}–${d.phase.to >= 2026 ? 'hoje' : d.phase.to}</div>
                    <div class="text-white font-bold">${esc(d.phase.title)}</div>
                    <div class="text-gray-200">${esc(d.phase.motor)}</div>
                </div>` : '<div class="text-xs text-gray-400">Antes de 1948: fora do recorte.</div>'}
                <button onclick="ecoXrayToGrimoire()" class="btn-acid w-full py-1.5 rounded-lg text-xs font-mono-custom">Guardar este raio-x no grimório</button>`;
        }

        function setEcoYear(y) {
            if (!y || isNaN(y)) return;
            y = Math.max(1948, Math.min(2025, y));
            if (y === ecoState.year && document.getElementById('eco-xray')?.innerHTML) return;
            ecoState.year = y;
            const sl = document.getElementById('eco-year-slider'); if (sl && Number(sl.value) !== y) sl.value = y;
            const lb = document.getElementById('eco-year-label'); if (lb) lb.textContent = y;
            renderEcoXray();
            ['infl', 'mil', 'labor'].forEach(k => ecoCharts[k] && ecoCharts[k].draw());
        }

        function ecoXrayToGrimoire() {
            const d = ecoXrayData(ecoState.year);
            const notes = document.getElementById('grimoire-notes');
            if (!notes) return;
            const wk = p => p ? `${p.y} mil (${p.x}; fonte: ${p.src})` : 'sem dado próximo';
            notes.value += `\n\n--- RAIO-X ECONÔMICO: ${d.y} ---\n• Inflação Israel: ${fmtPct(d.inflIsr)} | Palestina: ${fmtPct(d.inflPse)} (Banco Mundial)\n• Gasto militar de Israel: ${d.mil === undefined ? 'sem dado' : fmtPct(d.mil) + ' do PIB'} (Banco Mundial/SIPRI)\n• Palestinos dos territórios em Israel: ${wk(d.pal)}\n• Trabalhadores estrangeiros: ${wk(d.est)}\n• Guerras/levantes: ${d.wars.map(w => w.name).join('; ') || 'nenhum marcado'}\n• Fase: ${d.phase ? d.phase.title + ' — ' + d.phase.motor : '—'}\n`;
            saveGrimoireNotes();
            showToast(`Raio-x de ${d.y} salvo no Grimório!`);
        }

        function openEcoConflictModal(cf) {
            if (!cf) return;
            const before = cf.from - 1;
            const row = (lbl, a, b) => `<tr><td class="text-purple-300 pr-3">${lbl}</td><td class="pr-3">${a}</td><td>${b}</td></tr>`;
            const body = `
                <p>${esc(cf.desc)}</p>
                <h4>Indicadores: ano anterior × início do conflito</h4>
                <table class="eco-table">
                    <thead><tr><th>Indicador</th><th>${before}</th><th>${cf.from}</th></tr></thead>
                    <tbody>
                        ${row('Inflação Israel', fmtPct(ECO_INFL.ISR[before]), fmtPct(ECO_INFL.ISR[cf.from]))}
                        ${row('Inflação Palestina', fmtPct(ECO_INFL.PSE[before]), fmtPct(ECO_INFL.PSE[cf.from]))}
                        ${row('Gasto militar Israel (% PIB)', fmtPct(ECO_MIL[before]), fmtPct(ECO_MIL[cf.from]))}
                    </tbody>
                </table>
                <p class="text-xs text-gray-300 mt-2">Fonte dos indicadores: Banco Mundial. "sem dado" = série ainda não começa nesse ano.</p>`;
            openDeepDiveModal(`Conflito e economia, ${cf.from}${cf.to !== cf.from ? '–' + cf.to : ''}`, cf.name, 'Economia política em linha do tempo', body, '');
            appendWikiToModal(WIKI_MAP.conflicts[cf.short] || cf.name, false);
        }

        function ecoShowDataTable() {
            const years = [];
            for (let y = 1948; y <= 2025; y++) years.push(y);
            const rows = years.filter(y => ECO_INFL.ISR[y] !== undefined || ECO_MIL[y] !== undefined || ECO_INFL.PSE[y] !== undefined)
                .map(y => `<tr><td class="text-acid">${y}</td><td>${fmtPct(ECO_INFL.ISR[y])}</td><td>${fmtPct(ECO_INFL.PSE[y])}</td><td>${fmtPct(ECO_MIL[y])}</td></tr>`).join('');
            const wrows = ['pal', 'est'].map(k => ECO_WORKERS[k].map(p => `<tr><td>${k === 'pal' ? 'Palestinos dos territórios' : 'Estrangeiros'}</td><td class="text-acid">${p.x}</td><td>${String(p.y).replace('.', ',')} mil</td><td>${esc(p.src)}${p.nota ? ' · ' + esc(p.nota) : ''}</td></tr>`).join('')).join('');
            const body = `
                <h4>Inflação e gasto militar (Banco Mundial)</h4>
                <div style="max-height:320px;overflow:auto;"><table class="eco-table"><thead><tr><th>Ano</th><th>Inflação Israel</th><th>Inflação Palestina</th><th>Gasto militar Israel (% PIB)</th></tr></thead><tbody>${rows}</tbody></table></div>
                <h4 class="mt-4">Trabalho não cidadão em Israel</h4>
                <table class="eco-table"><thead><tr><th>Grupo</th><th>Ano</th><th>Valor</th><th>Fonte</th></tr></thead><tbody>${wrows}</tbody></table>`;
            openDeepDiveModal('DADOS EM TABELA', 'Economia Política — séries usadas nos gráficos', ecoLive.any ? 'Banco Mundial atualizado ao vivo' : 'Séries conferidas em dez/2026', body, 'https://data.worldbank.org/');
        }

        // ---------- Controles ----------
        function ecoSetRange(a, b) {
            ecoState.range = [a, b];
            document.querySelectorAll('.eco-range-btn').forEach(btn => btn.classList.toggle('active', btn.dataset.range === `${a}-${b}`));
            ['infl', 'mil', 'labor'].forEach(k => {
                const ch = ecoCharts[k];
                if (!ch) return;
                ch.options.scales.x.min = a;
                ch.options.scales.x.max = b;
                ch.options.scales.x.ticks.stepSize = (b - a) > 40 ? 5 : 2;
                ch.update('none');
            });
        }

        function ecoToggleLog() {
            ecoState.log = !ecoState.log;
            const btn = document.getElementById('eco-log-btn');
            if (btn) btn.textContent = `Escala: ${ecoState.log ? 'log' : 'linear'}`;
            if (ecoInited) { ecoBuildCharts(); ecoSetRange(ecoState.range[0], ecoState.range[1]); }
        }

        function ecoOnThemeChange() {
            if (ecoInited && typeof Chart !== 'undefined') { ecoBuildCharts(); ecoSetRange(ecoState.range[0], ecoState.range[1]); }
        }

        // ---------- Dados ao vivo (Banco Mundial) ----------
        const ecoLive = { any: false };
        async function ecoFetchWB(country, indicator) {
            const ctrl = new AbortController();
            setTimeout(() => ctrl.abort(), 12000);
            const r = await fetch(`https://api.worldbank.org/v2/country/${country}/indicator/${indicator}?format=json&per_page=200`, { signal: ctrl.signal });
            const j = await r.json();
            const rows = Array.isArray(j) && Array.isArray(j[1]) ? j[1] : [];
            const out = {};
            rows.forEach(d => { if (d.value !== null && d.value !== undefined) out[Number(d.date)] = Math.round(d.value * 100) / 100; });
            return Object.keys(out).length > 5 ? out : null;
        }

        async function ecoLoadLive() {
            const jobs = [['ISR', 'FP.CPI.TOTL.ZG'], ['PSE', 'FP.CPI.TOTL.ZG'], ['ISR', 'MS.MIL.XPND.GD.ZS'], ['ISR', 'NV.AGR.TOTL.ZS'], ['ISR', 'NV.IND.TOTL.ZS'], ['ISR', 'NV.SRV.TOTL.ZS']];
            const res = await Promise.all(jobs.map(j => ecoFetchWB(j[0], j[1]).catch(() => null)));
            if (res[0]) ECO_INFL.ISR = res[0];
            if (res[1]) ECO_INFL.PSE = res[1];
            if (res[2]) ECO_MIL = res[2];
            if (res[3] && res[4] && res[5]) {
                const pick = obj => { const ks = Object.keys(obj).map(Number); const last = Math.max(...ks); const o = {}; [1995, 2000, 2005, 2010, 2015, 2020].forEach(y => { if (obj[y] !== undefined) o[y] = obj[y]; }); o[last] = obj[last]; return o; };
                ECO_SECT = { agr: pick(res[3]), ind: pick(res[4]), srv: pick(res[5]) };
            }
            ecoLive.any = res.some(Boolean);
            const badge = document.getElementById('eco-data-badge');
            if (badge) {
                badge.className = 'data-badge ' + (ecoLive.any ? 'db-real' : 'db-ref');
                badge.textContent = ecoLive.any ? `Banco Mundial ao vivo (${hhmm()}) — séries anuais` : 'séries do Banco Mundial conferidas em dez/2026 (sem conexão com a API agora)';
            }
            if (ecoLive.any && ecoInited && typeof Chart !== 'undefined') { ecoBuildCharts(); ecoSetRange(ecoState.range[0], ecoState.range[1]); renderEcoXray(); }
        }

        function ecoInit() {
            renderEcoLaborTable();
            renderEcoPhaseTable();
            if (ecoInited) { Object.values(ecoCharts).forEach(ch => ch && ch.resize()); return; }
            if (typeof Chart === 'undefined' && !LIB_FAIL.chart) {
                libLoad('chart').then(ecoInit, ecoInit);
                return;
            }
            if (typeof Chart === 'undefined') {
                ['eco-chart-infl', 'eco-chart-mil', 'eco-chart-labor', 'eco-chart-sect', 'eco-chart-comp'].forEach(id => {
                    const cv = document.getElementById(id);
                    if (cv && cv.parentElement) cv.parentElement.innerHTML = '<div class="text-xs text-gray-300 p-4">Não foi possível carregar a biblioteca de gráficos (sem internet?). As tabelas abaixo continuam funcionando; recarregue a página quando estiver online.</div>';
                });
                ecoInited = true;
                setEcoYear(ecoState.year);
                return;
            }
            ecoInited = true;
            Chart.defaults.font.family = "'IBM Plex Sans Arabic', system-ui, sans-serif";
            ecoBuildCharts();
            ecoSetRange(1948, 2026);
            ecoState.year = null;
            setEcoYear(2023);
            ecoLoadLive();
        }

