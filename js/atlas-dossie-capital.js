// Al-Mizan: dossiê lateral, lista de números com fonte, abas Capital e Filosofia.
// Parte 4 de 18. As partes carregam em ordem pelo index.html e dividem as mesmas variáveis globais.
        // =====================================================================
        // 7. DOSSIÊ LATERAL, MODAIS E SEGREDO DE VITOR PARA JULHA
        // =====================================================================
        // ================= 3.8.0: registro de fonte e data de cada número (proposta 17) =================
        // st: 'ok' = conferido e bate; 'fix' = corrigido nesta conferência; 'no' = a fonte encontrada não mostra o número.
        const NUM_CHECKED = '17/12/2026';
        const NUMEROS = [
            { id: 'cisjordania-area', onde: 'Atlas: Cisjordânia', o: 'Área', v: '5.655 km²', f: 'PCBS, Indicadores principais', fd: '2016', u: 'https://pcbs.gov.ps/portals/_rainbow/statind/statisticalmainindicators_e.htm', st: 'ok', n: 'O antigo Factbook da CIA dava 5.860 km², contando a parte do Mar Morto.' },
            { id: 'cisjordania-areac', onde: 'Atlas: Cisjordânia', o: 'Parte na Área C', v: '60%', f: 'OCHA, "Area C"', fd: 'página atual', u: 'https://www.ochaopt.org/content/area-c', st: 'ok', n: 'A OCHA diz "mais de 60%".' },
            { id: 'cisjordania-cap', onde: 'Atlas: Cisjordânia', o: 'Perda com as restrições na Área C', v: 'US$ 3,4 bi por ano', f: 'Banco Mundial, "Area C and the Future of the Palestinian Economy"', fd: 'out/2013', u: 'https://unispal.un.org/pdfs/WorldBank_PalAccess-AreaCf.pdf', st: 'ok', n: 'O mesmo estudo fala em até 35% do PIB palestino.' },
            { id: 'cisjordania-elev', onde: 'Atlas: Cisjordânia', o: 'Relevo', v: '+1.022 m a -440 m', f: 'Factbook da CIA (ponto mais alto, Tall Asur) e dados de Israel citados na Wikipédia (Mar Morto, 2025)', fd: '2011 e 2025', u: 'https://en.wikipedia.org/wiki/Dead_Sea', st: 'fix', n: 'Antes: -430 m. O Mar Morto baixa cerca de 1 m por ano; estava a 439,78 m abaixo do mar em 2025.' },
            { id: 'gaza-area', onde: 'Atlas: Faixa de Gaza', o: 'Área', v: '365 km²', f: 'PCBS, Indicadores principais', fd: '2016', u: 'https://pcbs.gov.ps/portals/_rainbow/statind/statisticalmainindicators_e.htm', st: 'ok', n: 'O antigo Factbook da CIA dava 360 km².' },
            { id: 'gaza-pop', onde: 'Atlas: Faixa de Gaza', o: 'População', v: 'cerca de 2,1 milhões', f: 'PCBS, "Palestinians at the end of 2025"', fd: 'fim de 2025', u: 'https://www.pcbs.gov.ps/portals/_pcbs/PressRelease/Press_En_PalPeopleEnd2025E.pdf', st: 'fix', n: 'Antes: 2,3 milhões. O PCBS estima 2,13 milhões, 10,6% a menos que antes da guerra.' },
            { id: 'gaza-cap', onde: 'Atlas: Faixa de Gaza', o: 'Custo da reconstrução', v: 'US$ 71,4 bi em dez anos', f: 'ONU, União Europeia e Banco Mundial, avaliação final de danos e necessidades (RDNA)', fd: '20/04/2026', u: 'https://palestine.un.org/en/node/314095', st: 'ok', n: 'Dos quais US$ 26,3 bi nos primeiros 18 meses; os danos físicos somam US$ 35,2 bi.' },
            { id: 'gaza-elev', onde: 'Atlas: Faixa de Gaza', o: 'Relevo', v: '0 m a +105 m', f: 'Factbook da CIA (Abu Awdah)', fd: '2011', u: 'https://theodora.com/wfb2011/gaza_strip/gaza_strip_geography.html', st: 'ok' },
            { id: 'jerusalem-area', onde: 'Atlas: Jerusalém', o: 'Área do município', v: '125 km²', f: 'Wikipédia, verbete Jerusalem', fd: 'consulta de dez/2026', u: 'https://en.wikipedia.org/wiki/Jerusalem', st: 'ok', n: '125,156 km² (125.156 dunams).' },
            { id: 'jerusalem-elev', onde: 'Atlas: Jerusalém', o: 'Relevo', v: '+754 m; Monte das Oliveiras +818 m', f: 'Wikipédia, verbetes Jerusalem e Mount of Olives', fd: 'consulta de dez/2026', u: 'https://en.wikipedia.org/wiki/Mount_of_Olives', st: 'fix', n: 'Antes: 826 m, que é a altitude do Monte Scopus, ao norte. O ponto mais alto do Monte das Oliveiras (At-Tur) tem 818 m.' },   // 3.8.2
            { id: 'gas_mar-area', onde: 'Atlas: Gaza Marine e Leviatã', o: 'Área da Bacia do Levante', v: 'cerca de 83.000 km²', f: 'USGS, Fact Sheet 2010-3014', fd: '2010', u: 'https://pubs.usgs.gov/fs/2010/3014', st: 'no', n: 'A página do USGS confere os 122 trilhões de pés cúbicos, mas não mostra a área em texto.' },
            { id: 'gas_mar-gas', onde: 'Capital: geopolítica do gás', o: 'Gás na Bacia do Levante', v: '3,4 trilhões de m³', f: 'USGS, Fact Sheet 2010-3014', fd: '2010', u: 'https://pubs.usgs.gov/fs/2010/3014', st: 'ok', n: 'O USGS dá 122 trilhões de pés cúbicos, cerca de 3,45 trilhões de m³.' },
            { id: 'gas_mar-cap', onde: 'Atlas: Gaza Marine e Leviatã', o: 'Valor do Gaza Marine', v: 'cerca de US$ 4 bi', f: 'The National (Tamsin Carlisle)', fd: '26/07/2008', u: 'https://www.thenationalnews.com/business/israel-and-bg-in-talks-over-gaza-s-gas-field-1.231201', st: 'fix', n: 'Antes o site dizia "estimativa da BG, 2000"; a fonte achada é a reportagem de 2008, que não diz quem estimou.' },
            { id: 'gas_mar-elev', onde: 'Atlas: Gaza Marine e Leviatã', o: 'Profundidade', v: 'Gaza Marine 610 m; Leviatã 1.645 m', f: 'Offshore Technology, páginas dos dois campos', fd: 'consulta de dez/2026', u: 'https://www.offshore-technology.com/projects/leviathan-gas-field-levantine-israel/', st: 'fix', n: 'Antes: 1.500 a 1.700 m para os dois. O Gaza Marine fica a cerca de 603 a 610 m.' },
            { id: 'birwa-elev', onde: 'Atlas: Al-Birwa, Acre e Haifa', o: 'Relevo', v: '0 m a +546 m (Monte Carmelo)', f: 'Wikipédia, verbete Mount Carmel', fd: 'consulta de dez/2026', u: 'https://en.wikipedia.org/wiki/Mount_Carmel', st: 'ok', n: 'O próprio verbete também traz 525 m no quadro de dados.' },
            { id: 'oslo-a', onde: 'Território: Oslo II', o: 'Área A', v: 'cerca de 18% (desde 2000)', f: 'Al Jazeera, "What are Areas A, B and C"', fd: '11/09/2019', u: 'https://www.aljazeera.com/news/2019/9/11/what-are-areas-a-b-and-c-of-the-occupied-west-bank', st: 'ok', n: 'Em 1995, na primeira fase de Oslo II, a Área A era cerca de 3%.' },   // 3.8.2
            { id: 'oslo-b', onde: 'Território: Oslo II', o: 'Área B', v: 'cerca de 22% (desde 2000)', f: 'Wikipédia, verbete West Bank areas in the Oslo II Accord (com B\'Tselem e OCHA)', fd: 'consulta de dez/2026', u: 'https://en.wikipedia.org/wiki/West_Bank_areas_in_the_Oslo_II_Accord', st: 'fix', n: 'Antes: 21% (Al Jazeera, 2019). O site passa a usar 22% em todas as telas.' },   // 3.8.2
            { id: 'oslo-c', onde: 'Território: Oslo II', o: 'Área C', v: 'cerca de 60% (desde 2000)', f: 'OCHA, "Area C"', fd: 'página atual', u: 'https://www.ochaopt.org/content/area-c', st: 'ok' }
        ];
        function numStatus(st) {
            return st === 'ok' ? '<span class="num-st is-ok">conferido</span>' : st === 'fix' ? '<span class="num-st is-fix">corrigido</span>' : '<span class="num-st is-no">não conferido</span>';
        }
        function numFor(prefix) { return NUMEROS.filter(x => x.id.startsWith(prefix + '-')); }
        function numDossierSrc(key) {
            const el = document.getElementById('dossier-src'); if (!el) return;
            const L = numFor(key);
            el.innerHTML = L.length ? 'Fontes: ' + L.map(x => `<b>${esc(x.o)}</b>, ${esc(x.f)} (${esc(x.fd)})${numStatus(x.st)}`).join(' · ')
                + ` · <button class="qz-link" onclick="numRegOpen()">ver todas</button>` : '';
        }
        function numRegRender() {
            const body = document.getElementById('num-reg-body'); if (!body) return;
            const by = {};
            NUMEROS.forEach(x => { (by[x.onde] || (by[x.onde] = [])).push(x); });
            body.innerHTML = Object.keys(by).map(k => `<h5>${esc(k)}</h5><ul>${by[k].map(x => `<li><b>${esc(x.o)}: ${esc(x.v)}</b>${numStatus(x.st)}<br>`
                + `Fonte: <a href="${esc(x.u)}" target="_blank" rel="noopener noreferrer">${esc(x.f)}</a>, ${esc(x.fd)}. Conferido em ${NUM_CHECKED}.${x.n ? ' ' + esc(x.n) : ''}</li>`).join('')}</ul>`).join('');
        }
        function numRegSummary() {
            const el = document.getElementById('num-reg-sum'); if (!el) return;
            const n = NUMEROS.length, fix = NUMEROS.filter(x => x.st === 'fix').length, no = NUMEROS.filter(x => x.st === 'no').length;
            el.textContent = `${n} números do Atlas, da Capital e do treino com fonte e data. Na conferência de ${NUM_CHECKED}, ${fix} foram corrigidos e ${no} ${no === 1 ? 'ficou' : 'ficaram'} sem confirmação na fonte.`;
        }
        function numRegOpen() {
            const m = document.getElementById('settings-modal');
            if (m && m.classList.contains('hidden')) toggleSettingsModal();
            prefSection('dados');
            setTimeout(() => { const d = document.getElementById('num-reg'); if (d) { d.open = true; numRegRender(); if (d.scrollIntoView) d.scrollIntoView({ block: 'start' }); } }, 120);
        }

        function selectRegionDossier(key) {
            const d = REGIONS_DB[key];
            if (!d) return;
            currentRegionKey = key;
            document.getElementById('dossier-title').textContent = d.title;
            document.getElementById('dossier-arabic').textContent = d.arabic;
            document.getElementById('dossier-subtitle').textContent = d.subtitle;
            document.getElementById('dossier-area').textContent = d.area;
            document.getElementById('dossier-capital-metric').textContent = d.capitalMetric;
            document.getElementById('dossier-elev').textContent = d.elev;
            numDossierSrc(key);
            document.getElementById('dossier-geo').textContent = d.geoShort;
            document.getElementById('dossier-econ').textContent = d.econShort;
            document.getElementById('dossier-cult').textContent = d.cultShort;
            loadDossierWiki(key);
            const svA = document.getElementById('sv-atalho'); if (svA) svA.hidden = key !== 'cisjordania';   // 3.11.0
            const rcA = document.getElementById('rc-atalho'); if (rcA) rcA.hidden = key !== 'gas_mar';   // 3.12.0
        }

        function openRegionStoryModal(partNumber) {
            const d = REGIONS_DB[currentRegionKey];
            if (!d) return;
            const titles = {
                1: `Geografia Física & Hidropolítica — ${d.title}`,
                2: `Crise do Capital & Valor — ${d.title}`,
                3: `Filosofia, História & Literatura Árabe — ${d.title}`
            };
            const bodies = { 1: d.story1, 2: d.story2, 3: d.story3 };
            openDeepDiveModal("HISTÓRIA COMPLETA DA REGIÃO", titles[partNumber], d.arabic, bodies[partNumber], "");
        }

        function openJulhaSecretModal() {
            const secretBody = `
                <div class="p-4 witch-panel border border-pink-400 space-y-3">
                    <p class="text-base font-serif-custom italic text-pink-200 leading-relaxed">
                        "Julha, construí este grimório pensando em cada detalhe do que você estuda, pesquisa e ama — da crítica radical do valor e da geografia política até a beleza luminosa da filosofia árabe clássica de Ibn Sina e da poesia palestina."
                    </p>
                    <p class="text-sm text-gray-200 leading-relaxed">
                        Que este mapa e este arquivo vivo sirvam como instrumento para as tuas pesquisas, reflexões e descobertas. Cada linha deste código foi feita para estar à altura do teu brilho intelectual e da tua sensibilidade.
                    </p>
                    <div class="text-center pt-3 border-t border-purple-800">
                        <span class="text-sm font-mono-custom font-bold text-acid">Assinado: Vitor, com todo o meu amor </span>
                    </div>
                </div>
            `;
            openDeepDiveModal("ARCANO SECRETO ∞ — A ESTRELA DE JULHA", "De Vitor para Julha ", "Dedicação Especial do Grimório Al-Mizan & Al-Kimiya", secretBody, "");
        }

        // 4.0.0: o foco do teclado entra na janela, dá a volta dentro dela e volta para onde estava
        function janelaFoco(m) {
            if (m._volta === undefined) m._volta = document.activeElement;
            const lista = () => [...m.querySelectorAll('a[href], button, input, select, textarea, summary, [tabindex="0"]')].filter(e => !e.disabled && e.offsetParent !== null);
            if (!m._tab) { m._tab = ev => { if (ev.key !== 'Tab') return; const l = lista(); if (!l.length) return; const a = l[0], z = l[l.length - 1]; if (ev.shiftKey && document.activeElement === a) { ev.preventDefault(); z.focus(); } else if (!ev.shiftKey && document.activeElement === z) { ev.preventDefault(); a.focus(); } }; m.addEventListener('keydown', m._tab); }
            setTimeout(() => { if (m.classList.contains('hidden') || m.contains(document.activeElement)) return; const l = lista(); if (l[0]) l[0].focus({ preventScroll: true }); }, 30);
        }
        function janelaSolta(m) { const v = m._volta; m._volta = undefined; if (v && v.isConnected && v.focus) v.focus({ preventScroll: true }); }

        function openDeepDiveModal(category, title, subtitle, htmlBody, externalUrl, pqKey) {
            document.getElementById('modal-category').textContent = category;
            document.getElementById('modal-title').textContent = title;
            document.getElementById('modal-subtitle').textContent = subtitle || '';
            const mb = document.getElementById('modal-body');
            const hasPq = !!(pqKey && typeof PRE_Q !== 'undefined' && PRE_Q[pqKey]);
            mb.innerHTML = htmlBody + (hasPq ? '<div class="pq-end"></div>' : '');
            mb.classList.remove('pq-locked');
            if (hasPq) { try { pqMount(mb, pqKey, title); } catch (e) { mb.classList.remove('pq-locked'); } }

            const linkEl = document.getElementById('modal-external-link');
            if (externalUrl) {
                linkEl.href = externalUrl;
                linkEl.classList.remove('hidden');
            } else {
                linkEl.classList.add('hidden');
            }

            currentModalPayload = { title, body: htmlBody.replace(/<[^>]+>/g, '\n') };
            const modal = document.getElementById('deep-dive-modal');
            modal.classList.remove('hidden');
            modal.classList.add('flex');
            janelaFoco(modal);
        }

        function closeDeepDiveModal() {
            const modal = document.getElementById('deep-dive-modal');
            modal.classList.add('hidden');
            modal.classList.remove('flex');
            janelaSolta(modal);
            stopSpeech();
        }

        function sendModalContentToGrimoire() {
            const notes = document.getElementById('grimoire-notes');
            notes.value += `\n\n=== ${currentModalPayload.title.toUpperCase()} ===\n${currentModalPayload.body.trim()}\n`;
            saveGrimoireNotes();
            showToast("Conteúdo completo enviado para o Grimório!");
        }

        function saveCurrentDossierToGrimoire() {
            const d = REGIONS_DB[currentRegionKey];
            if (!d) return;
            const notes = document.getElementById('grimoire-notes');
            notes.value += `\n\n--- FICHAMENTO CARTOGRÁFICO: ${d.title.toUpperCase()} ---\n• Geografia: ${d.geoShort}\n• Capital & Valor: ${d.econShort}\n• Cultura Árabe: ${d.cultShort}\n`;
            saveGrimoireNotes();
            showToast(`Dossiê "${d.title}" salvo no Grimório!`);
        }

        // =====================================================================
        // 8. RENDERIZAÇÃO DAS ABAS 2 E 3 (CAPITAL & FILOSOFIA)
        // =====================================================================
        function renderCapitalTab() {
            const grid = document.getElementById('capital-pillars-grid');
            if (grid) {
                grid.innerHTML = CAPITAL_PILLARS_DB.map((p, idx) => `
                    <div onclick="openCapitalPillarModal(${idx})" class="witch-panel p-4 cursor-pointer hover:border-green-400 transition-all flex flex-col justify-between">
                        <div>
                            <span class="text-xs font-mono-custom text-acid">${p.badge}</span>
                            <h4 class="text-base font-witch font-bold text-white mt-1">${p.title}</h4>
                            <p class="text-xs font-serif-custom italic text-purple-300 mt-0.5">${p.subtitle}</p>
                            <p class="text-xs text-gray-200 mt-2.5 leading-relaxed">${p.summary}</p>
                        </div>
                        <div class="mt-3 pt-2 border-t border-purple-800 flex justify-between items-center">
                            <span class="text-xs font-mono-custom text-pixie">Abrir ensaio completo ↗</span>
                        </div>
                    </div>
                `).join('');
            }

            const stocksGrid = document.getElementById('corporate-stocks-grid');
            if (stocksGrid) {
                stocksGrid.innerHTML = CORPORATE_STOCKS_DB.map((c, idx) => `
                    <div onclick="openCorporateModal(${idx})" class="witch-panel p-4 cursor-pointer hover:border-pink-400 transition-all space-y-2">
                        <div class="flex items-center justify-between">
                            <span class="text-sm font-mono-custom font-bold text-white">${c.name}</span>
                            <a href="${c.quoteUrl}" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation()" class="text-xs font-mono-custom px-2 py-0.5 rounded bg-green-900 text-acid whitespace-nowrap">cotação ao vivo ↗</a>
                        </div>
                        <div class="text-xs text-purple-300">${c.sector}</div>
                        <p class="text-xs text-gray-300 leading-relaxed">${c.details}</p>
                        <div class="text-xs font-mono-custom text-gray-300">${c.backlog}</div>
                        <div class="text-xs font-mono-custom text-gold pt-1">${c.funds}</div>
                        <div>${c.verified ? `<span class="data-badge db-real">${c.verified}</span>` : '<span class="data-badge db-verify">acionistas e valores mudam — conferir 13F / relatório da empresa</span>'}</div>
                    </div>
                `).join('');
            }
        }

        function openCapitalPillarModal(idx) {
            const p = CAPITAL_PILLARS_DB[idx];
            if (!p) return;
            openDeepDiveModal(p.badge, p.title, p.subtitle, p.deepDive, "", 'cap:' + p.id);
            const wq = WIKI_MAP.pillars[p.id];
            if (wq) appendWikiToModal(wq[0], wq[1]);
        }

        function openCorporateModal(idx) {
            const c = CORPORATE_STOCKS_DB[idx];
            if (!c) return;
            const body = `<p><strong>Setor Estratégico:</strong> ${c.sector}</p>
                          <p><strong>Carteira / contratos:</strong> ${c.backlog}</p>
                          <p><a href="${c.quoteUrl}" target="_blank" rel="noopener noreferrer" class="underline text-acid">Ver cotação ao vivo ↗</a></p>
                          <p><strong>Fundos Gestores & Acionistas:</strong> ${c.funds}</p>
                          <p>${c.details}</p>
                          <p><strong>Fontes:</strong> ${(c.fontes || []).map(s => `<a href="${s[1]}" target="_blank" rel="noopener noreferrer" class="underline text-acid">${s[0]} ↗</a>`).join('; ')}</p>`;
            openDeepDiveModal("FRAÇÕES DO CAPITAL NA GUERRA", c.name, c.sector, body, "");
        }

        function renderThinkersTab(filter = 'all') {
            const grid = document.getElementById('thinkers-grid');
            if (!grid) return;
            const list = filter === 'all' ? THINKERS_DB : THINKERS_DB.filter(t => t.category === filter);
            grid.innerHTML = list.map(t => `
                <div class="witch-panel p-4 flex flex-col justify-between space-y-3 hover:border-yellow-400 transition-all">
                    <div>
                        <div class="flex items-center justify-between">
                            <span class="text-xs font-mono-custom text-acid">${t.era}</span>
                            <span lang="ar" dir="rtl" class="ar text-base text-gold">${t.arabic}</span>
                        </div>
                        <h4 class="text-lg font-witch font-bold text-white mt-1">${t.name}</h4>
                        <p class="text-xs font-mono-custom text-purple-300 mt-0.5">Obras: ${t.works}</p>
                        <p class="text-xs text-gray-200 mt-2 leading-relaxed">${t.summary}</p>
                    </div>
                    <div class="flex flex-wrap gap-2 pt-2 border-t border-purple-800">
                        <button onclick="openThinkerModal('${t.id}')" class="btn-acid px-3 py-1 rounded text-xs font-mono-custom">Ler estudo completo ↗</button>
                        <a href="${t.fullTextUrl}" target="_blank" rel="noopener noreferrer" class="witch-card px-3 py-1 rounded text-xs font-mono-custom text-pixie border border-pink-500">Obra ou fonte ↗</a>
                    </div>
                </div>
            `).join('');
        }

        function filterThinkers(cat) {
            renderThinkersTab(cat);
        }

        function openThinkerModal(id) {
            const t = THINKERS_DB.find(x => x.id === id);
            if (!t) return;
            openDeepDiveModal(t.era, t.name, t.works, t.deepDive, t.fullTextUrl, 'th:' + t.id);
            appendWikiToModal(WIKI_MAP.thinkers[t.id], false);
        }

        let lastCrossRefCitations = [];
        const MESES_ABNT = ['jan.', 'fev.', 'mar.', 'abr.', 'maio', 'jun.', 'jul.', 'ago.', 'set.', 'out.', 'nov.', 'dez.'];
        function hojeABNT() { const d = new Date(); return `${d.getDate()} ${MESES_ABNT[d.getMonth()]} ${d.getFullYear()}`; }
        function crossrefToABNT(item) {
            const authors = (item.author || []).filter(a => a.family);
            let autores;
            if (!authors.length) autores = '[AUTORIA NÃO INFORMADA]';
            else if (authors.length > 3) autores = `${authors[0].family.toUpperCase()}${authors[0].given ? ', ' + authors[0].given : ''} et al.`;
            else autores = authors.map(a => `${a.family.toUpperCase()}${a.given ? ', ' + a.given : ''}`).join('; ');
            const title = (item.title && item.title[0]) || '[sem título]';
            const journal = item['container-title'] && item['container-title'][0];
            const year = (item.published && item.published['date-parts'] && item.published['date-parts'][0][0]) || 's.d.';
            const parts = [];
            if (item.volume) parts.push(`v. ${item.volume}`);
            if (item.issue) parts.push(`n. ${item.issue}`);
            if (item.page) parts.push(`p. ${item.page}`);
            parts.push(String(year));
            const url = item.URL || (item.DOI ? `https://doi.org/${item.DOI}` : '');
            const doi = item.DOI ? ` DOI: ${item.DOI}.` : '';
            const where = journal ? ` ${journal}, ${parts.join(', ')}.` : ` ${item.publisher ? item.publisher + ', ' : ''}${year}.`;
            const text = `${autores.replace(/\.$/, '')}. ${title}.${where}${doi} Disponível em: ${url}. Acesso em: ${hojeABNT()}.`;
            return { text, autores, title, journal, year, url };
        }

        async function fetchLiveAcademicPapers() {
            const input = document.getElementById('live-discovery-input');
            const container = document.getElementById('live-papers-container');
            if (!input || !container) return;
            const query = input.value.trim() || "Ibn Sina Arabic philosophy";
            container.innerHTML = `<div class="osso p-3" role="status"><span class="so-leitor">Buscando artigos sobre ${esc(query)}</span><i></i><i></i><i></i><i></i></div>`;
            const corta = new AbortController(), relogio = setTimeout(() => corta.abort(), 15000);
            try {
                const res = await fetch(`https://api.crossref.org/works?query=${encodeURIComponent(query)}&rows=6&sort=relevance&select=title,author,published,URL,DOI,container-title,volume,issue,page,publisher,type`, { signal: corta.signal });
                if (!res.ok) throw new Error('HTTP ' + res.status);
                const data = await res.json();
                const items = (data.message && data.message.items) || [];
                if (!items.length) { container.innerHTML = `<div class="witch-panel p-3">Nenhum artigo com "${esc(query)}". Tente menos palavras, ou em inglês.</div>`; return; }
                crossrefMostra(container, items, query, 0);
                SafeStorage.set('almizan_crossref_ult_v1', JSON.stringify({ q: query, em: Date.now(), items }));
            } catch (err) {
                const m = /HTTP (\d+)/.exec(err.message || ''), motivo = navigator.onLine === false ? 'Sem internet agora.' : err.name === 'AbortError' ? 'A Crossref demorou demais.' : m && m[1] === '429' ? 'A Crossref pediu para esperar um pouco (erro 429).' : m ? `A Crossref respondeu com erro ${m[1]}.` : 'A Crossref não respondeu.';
                let g = null; try { g = JSON.parse(SafeStorage.get('almizan_crossref_ult_v1') || 'null'); } catch (e) {}
                const ok = g && Array.isArray(g.items) && g.items.length;
                if (ok) crossrefMostra(container, g.items, g.q, g.em); else container.innerHTML = '';
                container.insertAdjacentHTML('afterbegin', `<div class="witch-panel p-3" role="alert">${motivo}${ok ? ` Abaixo, a sua última busca que deu certo: "${esc(g.q)}".` : ''} <button type="button" class="nv-btn" onclick="fetchLiveAcademicPapers()">Tentar de novo</button></div>`);
            } finally { clearTimeout(relogio); }
        }
        function crossrefMostra(container, items, q, em) {
                lastCrossRefCitations = [];
                container.innerHTML = items.map((item, idx) => {
                    const ref = crossrefToABNT(item);
                    lastCrossRefCitations.push(ref.text);
                    return `
                        <div class="witch-panel p-3 flex flex-col justify-between space-y-2">
                            <div class="space-y-1">
                                <div class="text-xs font-mono-custom text-gold">${esc(ref.autores)} (${esc(ref.year)})</div>
                                <h5 class="text-sm font-bold text-white">${esc(ref.title)}</h5>
                                ${ref.journal ? `<div class="text-xs italic text-purple-300">${esc(ref.journal)}</div>` : ''}
                                <span class="data-badge db-real">metadados reais CrossRef</span>
                            </div>
                            <div class="flex flex-wrap gap-2 pt-2">
                                <a href="${safeUrl(ref.url)}" target="_blank" rel="noopener noreferrer" class="btn-pixie px-2.5 py-1 rounded text-xs font-mono-custom">Abrir Artigo ↗</a>
                                <button onclick="citeCrossRefByIndex(${idx})" class="witch-card px-2.5 py-1 rounded text-xs font-mono-custom text-acid border border-green-400">+ Referência ABNT no Grimório</button>
                            </div>
                        </div>`;
                }).join('') + `<p class="text-xs text-gray-300">Crossref, ${em ? 'busca guardada de ' + fmtStamp(em) : 'consultada em ' + fmtStamp(Date.now())}.</p>`;
        }

        function citeCrossRefByIndex(idx) {
            if (lastCrossRefCitations[idx]) {
                addCitationTextToGrimoire(lastCrossRefCitations[idx]);
            }
        }

        function randomDiscoverySearch() {
            const themes = [
                "Ibn Sina Avicenna metaphysics",
                "Mahmoud Darwish poetics space",
                "Ghassan Kanafani resistance literature",
                "Palestine political economy Harvey",
                "Ibn Khaldun Muqaddimah history",
                "Edward Said Orientalism geography"
            ];
            const pick = themes[Math.floor(Math.random() * themes.length)];
            document.getElementById('live-discovery-input').value = pick;
            fetchLiveAcademicPapers();
        }

