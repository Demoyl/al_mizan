// Al-Mizan: notícias e arquivo (cofre).
// Parte 6 de 18. As partes carregam em ordem pelo index.html e dividem as mesmas variáveis globais.
        // =====================================================================
        // 10. TIME MACHINE DE NOTÍCIAS (COM PRINT VISUAL, FOTOS E FILTRO GAZA)
        // =====================================================================

        // 1. Captura otimizada para focar na matéria e no corpo da página do site original
        function getLiveWebsiteScreenshotUrl(targetUrl) {
            if (!targetUrl || !targetUrl.startsWith('http')) {
                return NO_IMAGE_SVG;
            }
            // Força o renderizador a focar o miolo do artigo/página
            return `https://image.thum.io/get/width/1200/crop/1200x800/noanimate/${targetUrl}`;
        }

        // 2. Extrai a FOTO JORNALÍSTICA REAL de dentro do HTML/RSS da matéria
        function extractRealArticlePhoto(item, fallbackUrl) {
            if (item.thumbnail && item.thumbnail.startsWith('http')) return item.thumbnail;
            if (item.enclosure && item.enclosure.link && item.enclosure.link.startsWith('http')) return item.enclosure.link;
            const rawHtml = (item.content || '') + ' ' + (item.description || '');
            const imgMatch = rawHtml.match(/<img[^>]+src=["']([^"']+)["']/i);
            if (imgMatch && imgMatch[1] && imgMatch[1].startsWith('http')) {
                return imgMatch[1];
            }
            return getLiveWebsiteScreenshotUrl(fallbackUrl || item.link);
        }

        // 3. Busca metadados reais (Foto original da matéria + Print real da página web) via Microlink API com fallback
        async function enrichVaultItemWithRealWebCapture(vaultId, targetUrl) {
            if (!targetUrl || !targetUrl.startsWith('http')) return;
            try {
                const apiUrl = `https://api.microlink.io/?url=${encodeURIComponent(targetUrl)}&screenshot=true&meta=true`;
                const res = await fetch(apiUrl);
                const json = await res.json();
                if (json && json.status === 'success' && json.data) {
                    const v = timeMachineVault.find(x => x.id === vaultId);
                    if (!v) return;
                    if (json.data.screenshot && json.data.screenshot.url) {
                        v.webPagePrintUrl = json.data.screenshot.url;
                    }
                    if (json.data.image && json.data.image.url) {
                        v.articlePhotoUrl = json.data.image.url;
                        v.snapshotImage = json.data.image.url;
                    }
                    if (json.data.description && (!v.fullContent || v.fullContent.length < 300)) {
                        v.fullContent = `${v.title}\n\n${json.data.description}\n\n${v.fullContent || ''}`;
                    }
                    saveTimeMachineToStorage();
                    renderNewsAndTimeMachine();
                }
            } catch (e) {}
        }

        const DEFAULT_NEWS_FEED = [
            {
                title: "RDNA final (ONU, UE e Banco Mundial): Gaza precisa de US$ 71,4 bilhões em 10 anos para recuperação e reconstrução",
                source: "ONU / UE / Banco Mundial (RDNA)",
                date: "Abr/2026",
                coords: [31.50, 34.46],
                articlePhotoUrl: getLiveWebsiteScreenshotUrl("https://news.un.org/en/story/2026/04/1167336"),
                webPagePrintUrl: getLiveWebsiteScreenshotUrl("https://news.un.org/en/story/2026/04/1167336"),
                imageUrl: getLiveWebsiteScreenshotUrl("https://news.un.org/en/story/2026/04/1167336"),
                summary: "Avaliação final de danos e necessidades (RDNA): danos físicos de US$ 35,2 bi, perdas econômicas e sociais de US$ 22,7 bi e necessidade de US$ 71,4 bi em uma década (US$ 26,3 bi nos primeiros 18 meses). Segundo ONU e UE, o desenvolvimento humano recuou 77 anos.",
                fullContent: "SÍNTESE (paráfrase — confira o relatório original):\n1. Período avaliado: out/2023 a out/2025.\n2. Danos à infraestrutura física: US$ 35,2 bilhões; perdas econômicas e sociais: US$ 22,7 bilhões.\n3. Necessidades de recuperação e reconstrução: US$ 71,4 bilhões em 10 anos, sendo US$ 26,3 bilhões nos primeiros 18 meses.\n4. Segundo ONU e UE, o desenvolvimento humano em Gaza recuou cerca de 77 anos.\n5. A avaliação interina de out/2025 estimava ~US$ 70 bilhões.\nLeitura crítica: dialoga com Urbicídio e Des-desenvolvimento (Sara Roy).",
                url: "https://news.un.org/en/story/2026/04/1167336"
            },
            {
                title: "Relatório OCHA/ONU: Crise hídrica aguda e destruição de infraestrutura civil em Gaza e norte da Cisjordânia",
                source: "ONU OCHA / ReliefWeb",
                date: "Página institucional",
                coords: [31.50, 34.46],
                articlePhotoUrl: "https://image.thum.io/get/width/1200/crop/800/noanimate/https://www.ochaopt.org/",
                webPagePrintUrl: "https://image.thum.io/get/width/1200/crop/800/noanimate/https://www.ochaopt.org/",
                imageUrl: "https://image.thum.io/get/width/1200/crop/800/noanimate/https://www.ochaopt.org/",
                summary: "A OCHA publica boletins e mapas sobre água, hospitais e restrições de movimento em Gaza e na Cisjordânia. O Aquífero Costeiro já era ~97% impróprio para consumo antes de 2023.",
                fullContent: "SÍNTESE (paráfrase, não é texto da OCHA — confira em ochaopt.org):\n1. Hidropolítica e Falha Metabólica: já antes de 2023, a ONU estimava ~96–97% da água do Aquífero Costeiro imprópria para consumo; a falta de energia para dessalinização e a destruição de redes agravaram o quadro.\n2. Fragmentação Territorial: O seccionamento físico pelos corredores Netzarim (ao sul da Cidade de Gaza) e Filadélfia (fronteira com o Egito em Rafah) impede a circulação de comboios médicos e insumos básicos.\n3. Cisjordânia (Área C): Aumento recorde de demolições e bloqueios viários em Jenin, Tulkarem, Nablus e Vale do Jordão.",
                url: "https://www.ochaopt.org/"
            },
            {
                title: "Investigação +972 Magazine: Como os sistemas de IA 'Lavender' e 'The Gospel' transformaram Gaza em laboratório bélico",
                source: "+972 Magazine / Local Call",
                date: "Abr/2024",
                coords: [31.42, 34.38],
                articlePhotoUrl: "https://image.thum.io/get/width/1200/crop/800/noanimate/https://www.972mag.com/lavender-ai-israeli-army-gaza/",
                webPagePrintUrl: "https://image.thum.io/get/width/1200/crop/800/noanimate/https://www.972mag.com/lavender-ai-israeli-army-gaza/",
                imageUrl: "https://image.thum.io/get/width/1200/crop/800/noanimate/https://www.972mag.com/lavender-ai-israeli-army-gaza/",
                summary: "Oficiais de inteligência revelam como algoritmos de aprendizado de máquina e vigilância em massa foram usados para gerar dezenas de milhares de alvos automatizados em ritmo industrial.",
                fullContent: "DOSSIÊ INTELIGÊNCIA ARTIFICIAL LETAL E CAPITALISMO DE VIGILÂNCIA:\nConfirmando a tese de Antony Loewenstein ('Laboratório Palestina') e uma leitura do site inspirada na teoria da crise de Robert Kurz, sistemas como 'Lavender', 'The Gospel' (Habsora) e 'Where's Daddy?' substituíram a análise humana pela geração massiva de alvos em Gaza, impulsionando a valorização de empresas de defesa e Big Techs na bolsa.",
                url: "https://www.972mag.com/lavender-ai-israeli-army-gaza/"
            },
            {
                title: "Banco Mundial (2013): restrições na Área C custam cerca de US$ 3,4 bilhões por ano à economia palestina (~35% do PIB)",
                source: "Banco Mundial — 'Area C and the Future of the Palestinian Economy'",
                date: "Out/2013",
                coords: [32.05, 35.25],
                articlePhotoUrl: "https://image.thum.io/get/width/1200/crop/800/noanimate/https://www.btselem.org/",
                webPagePrintUrl: "https://image.thum.io/get/width/1200/crop/800/noanimate/https://www.btselem.org/",
                imageUrl: "https://image.thum.io/get/width/1200/crop/800/noanimate/https://www.btselem.org/",
                summary: "O cercamento das terras agrícolas do Vale do Jordão, o monopólio do Aquífero da Montanha e a retenção fiscal sob o Protocolo de Paris exemplificam a 'Acumulação por Espoliação' (David Harvey).",
                fullContent: "RELATÓRIO DE ECONOMIA POLÍTICA DA CISJORDÂNIA (ÁREA C):\nO Acordo de Oslo II (1995) dividiu a Cisjordânia em Áreas A, B e C; desde 2000, as Áreas A e B formam 165 enclaves cercados pela Área C (cerca de 60% da Cisjordânia). O controle exclusivo sobre as terras férteis do Vale do Jordão, pedreiras e minerais do Mar Morto, somado à união aduaneira assimétrica do Protocolo de Paris (1994), impede a soberania produtiva e monetária palestina.",
                url: "https://www.btselem.org/"
            }
        ];

        // 3.4.2: a escolha de ligar/desligar fica gravada (antes voltava ligada a cada visita)
        let autoFreezeEnabled = SafeStorage.get('almizan_autofreeze') !== '0';
        // 3.4.2: limite de notícias guardadas AUTOMATICAMENTE; as guardadas à mão nunca são apagadas
        const AUTO_VAULT_LIMIT = 300;
        {
            const afBox = document.getElementById('auto-freeze-toggle');
            if (afBox) afBox.checked = autoFreezeEnabled;
        }

        // Apaga as notícias automáticas mais antigas que passarem do limite (o cofre é guardado do mais novo ao mais antigo)
        function pruneAutoSavedVault() {
            let autoSeen = 0, removed = 0;
            timeMachineVault = timeMachineVault.filter(v => {
                if (!v || !v.autoSaved) return true;
                autoSeen++;
                if (autoSeen > AUTO_VAULT_LIMIT) { removed++; return false; }
                return true;
            });
            return removed;
        }
        let liveNewsItems = [];

        // Palavras-chave estritas dos estudos da Julha (Gaza, Palestina, Oriente Médio, Economia Política, Filosofia Árabe)
        const STRICT_PALESTINE_KEYWORDS = [
            'palestin', 'gaza', 'israel', 'west bank', 'cisjord', 'jerusalem', 'al-quds',
            'rafah', 'khan younis', 'jabalia', 'nablus', 'jenin', 'ramallah', 'hebron',
            'lebanon', 'beirut', 'syria', 'middle east', 'oriente médio', 'levante',
            'unrwa', 'ocha', 'unctad', 'icj', 'icc', 'occupation', 'ocupação', 'ceasefire', 'nakba',
            'arab', 'árabe', 'kurz', 'harvey', 'darwish', 'kanafani', 'edward said', 'mészáros', 'meszaros', 'avicena', 'avicenna', 'ibn sina', 'khaldun', 'weizman', 'loewenstein', 'sumud', 'oslo', 'west bank', 'naqab', 'negev'
        ];

        function isRelevantToPalestineStudies(title, desc) {
            const text = ((title || '') + ' ' + (desc || '')).toLowerCase();
            // 5.7.1: palavra curta só vale inteira ou no começo ("relevante" não é Levante, "rocha" não é OCHA)
            const solta = ' ' + clemNorm(text) + ' ';
            return STRICT_PALESTINE_KEYWORDS.some(k => ['ocha', 'icj', 'icc', 'oslo', 'levante'].includes(k) ? solta.includes(' ' + k + ' ') : ['arab', 'árabe'].includes(k) ? solta.includes(' arab') : text.includes(k));
        }

        const INITIAL_CLEAN_VAULT = [
            {
                id: "SHA-RDNA26",
                savedAt: "Arquivo inicial (abr/2026)",
                title: "RDNA final (ONU, UE e Banco Mundial): Gaza precisa de US$ 71,4 bilhões em 10 anos para recuperação e reconstrução",
                source: "ONU / UE / Banco Mundial (RDNA)",
                body: "Danos físicos de US$ 35,2 bi, perdas econômicas e sociais de US$ 22,7 bi e necessidade de US$ 71,4 bi em 10 anos. Desenvolvimento humano recuou 77 anos, segundo ONU e UE.",
                fullContent: "SÍNTESE (paráfrase — confira o relatório original):\nDanos à infraestrutura física: US$ 35,2 bilhões. Perdas econômicas e sociais: US$ 22,7 bilhões. Necessidades de recuperação e reconstrução: US$ 71,4 bilhões em 10 anos (US$ 26,3 bilhões nos primeiros 18 meses). Período avaliado: out/2023 a out/2025.",
                snapshotImage: getLiveWebsiteScreenshotUrl("https://news.un.org/en/story/2026/04/1167336"),
                webPagePrintUrl: getLiveWebsiteScreenshotUrl("https://news.un.org/en/story/2026/04/1167336"),
                articlePhotoUrl: getLiveWebsiteScreenshotUrl("https://news.un.org/en/story/2026/04/1167336"),
                url: "https://news.un.org/en/story/2026/04/1167336"
            },
            {
                id: "SHA-4C19E7",
                savedAt: "Arquivo Permanente Oficial",
                title: "Investigação +972 Magazine & Local Call: O uso dos sistemas de IA 'Lavender' e 'The Gospel' em Gaza",
                source: "+972 Magazine (Yuval Abraham)",
                body: "Depoimentos de oficiais de inteligência revelam como sistemas automatizados de Inteligência Artificial foram utilizados para gerar dezenas de milhares de alvos em ritmo industrial em Gaza.",
                fullContent: "SÍNTESE DA INVESTIGAÇÃO (abr/2024, paráfrase — leia a original):\nOficiais de inteligência descrevem a operação do sistema de IA 'Lavender' (que atribuiu notas de 1 a 100 para 37 mil palestinos em Gaza) e do sistema 'The Gospel' (geração automatizada de edifícios-alvo). A reportagem confirma na prática as teses de Antony Loewenstein ('Laboratório Palestina') e de István Mészáros sobre a produção destrutiva tecnológica.",
                snapshotImage: "https://image.thum.io/get/width/1200/crop/800/noanimate/https://www.972mag.com/lavender-ai-israeli-army-gaza/",
                webPagePrintUrl: "https://image.thum.io/get/width/1200/crop/800/noanimate/https://www.972mag.com/lavender-ai-israeli-army-gaza/",
                articlePhotoUrl: "https://image.thum.io/get/width/1200/crop/800/noanimate/https://www.972mag.com/lavender-ai-israeli-army-gaza/",
                url: "https://www.972mag.com/lavender-ai-israeli-army-gaza/"
            }
        ];

        // 3.4.2: leitura protegida do cofre. Se o texto salvo estiver estragado, guarda uma cópia
        // numa chave de resgate (sem apagar nada), abre o cofre inicial e avisa, em vez de travar o site.
        let rawSavedVault = null;
        {
            const vaultText = SafeStorage.get('almizan_tm_vault_v9') || SafeStorage.get('almizan_tm_vault_v8') || 'null';
            try {
                rawSavedVault = JSON.parse(vaultText);
            } catch (e) {
                rawSavedVault = null;
                try {
                    if (!SafeStorage.get('almizan_tm_vault_rescue')) SafeStorage.set('almizan_tm_vault_rescue', vaultText);
                } catch (e2) {}
                setTimeout(() => showToast('O cofre de notícias salvo estava corrompido. Guardei uma cópia de resgate e abri o cofre inicial.'), 1200);
            }
        }
        // 3.8.2: B01 — item que não é objeto (null, número, texto, lista) derrubava este arquivo inteiro e o backup.
        // Agora ele é deixado de fora; a lista original vai para a cópia de resgate (que entra no backup) antes de qualquer gravação.
        if (Array.isArray(rawSavedVault)) {
            const okItem = v => v && typeof v === 'object' && !Array.isArray(v);
            const bad = rawSavedVault.filter(v => !okItem(v)).length;
            if (bad) {
                try {
                    if (!SafeStorage.get('almizan_tm_vault_rescue')) SafeStorage.set('almizan_tm_vault_rescue', JSON.stringify(rawSavedVault));
                } catch (e) {}
                rawSavedVault = rawSavedVault.filter(okItem);
                setTimeout(() => { try { showToast(bad === 1 ? 'Um item estragado do cofre de notícias foi deixado de fora. Guardei uma cópia de resgate.' : bad + ' itens estragados do cofre de notícias foram deixados de fora. Guardei uma cópia de resgate.'); } catch (e) {} }, 1200);
            }
            rawSavedVault = rawSavedVault.map(v => {
                const o = { ...v };
                ['url', 'webPagePrintUrl', 'articlePhotoUrl', 'snapshotImage'].forEach(k => { if (o[k] != null && typeof o[k] !== 'string') delete o[k]; });
                return o;
            });
        }
        let timeMachineVault = Array.isArray(rawSavedVault)
            ? rawSavedVault.map(v => ({
                ...v,
                webPagePrintUrl: v.webPagePrintUrl || getLiveWebsiteScreenshotUrl(v.url),
                articlePhotoUrl: (v.articlePhotoUrl && !v.articlePhotoUrl.startsWith('data:image/svg')) ? v.articlePhotoUrl : getLiveWebsiteScreenshotUrl(v.url),
                snapshotImage: (v.snapshotImage && !v.snapshotImage.startsWith('data:image/svg')) ? v.snapshotImage : getLiveWebsiteScreenshotUrl(v.url)
            }))
            : [];
        if (timeMachineVault.length === 0) {
            timeMachineVault = [...INITIAL_CLEAN_VAULT];
        }
        // v9: troca o item antigo com número incorreto (US$ 71,5 bi atribuído à UNCTAD) pelo RDNA conferido
        timeMachineVault = timeMachineVault.map(v => v && v.id === 'SHA-UNCTAD1' ? { ...INITIAL_CLEAN_VAULT[0] } : v);

        function cleanIrrelevantVaultItems() {
            const toRemove = timeMachineVault.filter(v => v.autoSaved && !isRelevantToPalestineStudies(v.title, v.body));
            if (!toRemove.length) {
                showToast('Nada para limpar (só notícias salvas AUTOMATICAMENTE e fora do tema seriam removidas).');
                return;
            }
            if (!confirm(`Remover ${toRemove.length} notícia(s) salvas automaticamente que não tratam de Palestina/Oriente Médio?\n\nO que você salvou à mão nunca é removido.`)) return;
            const ids = new Set(toRemove.map(v => v.id));
            timeMachineVault = timeMachineVault.filter(v => !ids.has(v.id));
            renderNewsAndTimeMachine();
            showToast(`${toRemove.length} item(ns) removido(s).`);
        }

        function toggleAutoFreeze(checked) {
            autoFreezeEnabled = checked;
            SafeStorage.set('almizan_autofreeze', checked ? '1' : '0');
            showToast(checked ? "Auto-Salvar Ativo: Novas notícias da Palestina serão salvas com Foto + Print do Site!" : "Auto-Salvar pausado.");
        }

        function saveTimeMachineToStorage() {
            SafeStorage.set('almizan_tm_vault_v9', JSON.stringify(timeMachineVault));
            const badge = document.getElementById('vault-counter-badge');
            if (badge) badge.textContent = timeMachineVault.length || '';
        }

        function buildCurrentSiteSnapshotMeta(includeGrimoire = false) {
            const gazaStation = liveStationsData[0] || { temp: 'n/d', surface: null, hum: 'n/d' };
            // 3.4.2 (ALCOA): só grava o que foi medido. Sem dado carregado ('…', vazio ou 'indisponível agora'),
            // grava o aviso, nunca um número fixo (antes caía em '27.8°C (Anomalia +1.4°C)', que não vinha de medição).
            const ninoRaw = (document.getElementById('enso-nino34-temp')?.textContent || '').trim();
            const ninoText = /\d/.test(ninoRaw) ? ninoRaw : 'não disponível no momento do registro';
            const regionObj = REGIONS_DB[currentRegionKey] || REGIONS_DB.cisjordania;
            const grimoireText = document.getElementById('grimoire-notes')?.value || '';
            return {
                capturedAt: new Date().toLocaleString('pt-BR'),
                gazaTemp: !(gazaStation.live || gazaStation.cached) ? 'sem leitura' : `${gazaStation.temp}°C (Solo: ${fmtT(gazaStation.surface)}, Umidade: ${gazaStation.hum}%)${gazaStation.live ? '' : gazaStation.cached ? ` [última leitura real, ${gazaStation.fetchedAt}]` : ' [exemplo, sem conexão]'}`,
                ninoTemp: ninoText,
                activeRegion: regionObj.title,
                regionGeo: regionObj.geoShort,
                regionEcon: regionObj.econShort,
                regionCult: regionObj.cultShort,
                allStationsSummary: liveStationsData.filter(s => s.live || s.cached).map(s => `${s.name}: Ar ${s.temp}°C / Solo ${fmtT(s.surface)}`).join(' | '),
                ...(includeGrimoire ? { grimoireExcerpt: grimoireText.substring(0, 1500) } : {})
            };
        }

        // Abre o Modal mostrando TANTO a Foto Jornalística da Matéria QUANTO o Print Real da Página do Site Original + Visor Ao Vivo
        function openVaultSnapshotModal(id) {
            const v = timeMachineVault.find(item => item.id === id);
            if (!v) return;
            const snap = v.siteSnapshot || buildCurrentSiteSnapshotMeta();
            const sitePrintUrl = safeUrl(v.webPagePrintUrl || getLiveWebsiteScreenshotUrl(v.url));
            const articlePhotoUrl = safeUrl((v.articlePhotoUrl && !v.articlePhotoUrl.startsWith('data:image/svg')) ? v.articlePhotoUrl : sitePrintUrl);
            const fullTextHtml = esc(v.fullContent || v.body || '').replace(/\n/g, '<br>');

            const modalHtml = `
                <div class="space-y-4" data-privado>
                    <!-- Bloco Duplo: 1. Foto Principal da Reportagem + 2. Print Real da Página Inteira do Site -->
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <div class="witch-panel p-3 border-2 border-green-400 space-y-2">
                            <div class="flex items-center justify-between">
                                <span class="text-xs font-mono-custom text-acid font-bold">1. FOTO DA MATÉRIA NO SITE</span>
                                <a href="${articlePhotoUrl}" target="_blank" rel="noopener noreferrer" class="text-xs font-mono-custom text-gold underline">Abrir Foto ↗</a>
                            </div>
                            <img src="${articlePhotoUrl}" onerror="this.onerror=null;this.src='${sitePrintUrl}';" alt="Foto da Matéria" class="w-full h-56 object-cover object-top rounded-lg border border-purple-500 shadow-lg bg-black">
                        </div>

                        <div class="witch-panel p-3 border-2 border-pink-400 space-y-2">
                            <div class="flex items-center justify-between">
                                <span class="text-xs font-mono-custom text-pixie font-bold">2. PRINT REAL DA PÁGINA DO SITE</span>
                                <a href="${sitePrintUrl}" target="_blank" rel="noopener noreferrer" class="text-xs font-mono-custom text-gold underline">Ampliar Tela ↗</a>
                            </div>
                            <img src="${sitePrintUrl}" alt="Print Real da Página Web" class="w-full h-56 object-cover object-top rounded-lg border border-purple-500 shadow-lg bg-black">
                        </div>
                    </div>

                    <!-- Barra de Ações Diretas de Download -->
                    <div class="witch-panel p-3 flex flex-wrap items-center justify-between gap-2">
                        <span class="text-xs font-mono-custom text-gray-200">Salve esta matéria com a Foto e o Print Real da Página no seu disco:</span>
                        <div class="flex flex-wrap gap-2">
                            <button onclick="downloadSingleVaultItemHTML(${jsq(v.id)})" class="btn-acid px-3 py-1.5 rounded-lg text-xs font-mono-custom">Baixar Matéria + Foto & Print do Site (.HTML)</button>
                            ${v.url ? `<button onclick="archiveOnWayback(${jsq(v.id)})" class="btn-pixie px-3 py-1.5 rounded-lg text-xs font-mono-custom">Arquivar Agora no Internet Archive</button>
                            <a href="https://web.archive.org/web/*/${safeUrl(v.url)}" target="_blank" rel="noopener noreferrer" class="witch-card px-3 py-1.5 rounded-lg text-xs font-mono-custom text-blue-300 border border-blue-400">Ver todas as cópias ↗</a>` : ''}
                        </div>
                    </div>

                    <!-- Texto Integral Salvo -->
                    <div class="witch-panel p-4 border-l-4 border-green-400 space-y-2">
                        <div class="text-xs font-mono-custom text-acid font-bold">TEXTO E CONTEÚDO PRESERVADO DA REPORTAGEM</div>
                        <div class="text-xs text-purple-300">Congelado em: ${esc(v.savedAt)} | Fonte: ${esc(v.source)} | Link: ${esc(v.url || 'Local')}</div>
                        <div class="text-sm text-gray-100 pt-1 leading-relaxed">${fullTextHtml}</div>
                    </div>

                    <!-- Contexto Climático e Cartográfico do Grimório no Momento -->
                    <div class="witch-panel p-3.5 border-l-4 border-blue-400 space-y-1">
                        <div class="text-xs font-mono-custom text-blue-300 font-bold">TELEMETRIA CLIMÁTICA E CARTOGRÁFICA NO MOMENTO DO ARQUIVAMENTO</div>
                        <p class="text-xs text-gray-200"><strong>• Clima em Gaza:</strong> ${esc(snap.gazaTemp)} | <strong>El Niño:</strong> ${esc(snap.ninoTemp)}</p>
                        <p class="text-xs text-gray-200"><strong>• Estações do Levante:</strong> ${esc(snap.allStationsSummary)}</p>
                    </div>
                </div>
            `;
            openDeepDiveModal(`ARQUIVO TIME MACHINE — ${v.source}`, v.title, `Preservado em ${v.savedAt}`, modalHtml, v.url ? safeUrl(v.url) : "");
        }

        function downloadVaultPrintAsPNG(id) {
            const v = timeMachineVault.find(item => item.id === id);
            if (!v) return;
            const targetImg = v.webPagePrintUrl || getLiveWebsiteScreenshotUrl(v.url);
            window.open(targetImg, '_blank', 'noopener');
            showToast("Print real da página aberto em alta resolução!");
        }

        // Baixa a reportagem em um arquivo .HTML completo com a Foto da Matéria e o Print Real da Página do Site
        // v9: converte imagem em base64 para o arquivo baixado funcionar mesmo se o serviço de print sair do ar
        async function toDataUrl(url) {
            if (!url || url.startsWith('data:')) return url || NO_IMAGE_SVG;
            try {
                const ctrl = new AbortController();
                setTimeout(() => ctrl.abort(), 10000);
                const r = await fetch(url, { mode: 'cors', signal: ctrl.signal });
                if (!r.ok) return url;
                const blob = await r.blob();
                if (!blob.type.startsWith('image/') || blob.size > 4 * 1024 * 1024) return url;
                return await new Promise(res => {
                    const fr = new FileReader();
                    fr.onload = () => res(fr.result);
                    fr.onerror = () => res(url);
                    fr.readAsDataURL(blob);
                });
            } catch (e) { return url; }
        }

        function downloadBlob(content, type, filename) {
            const blob = new Blob([content], { type });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = filename;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            setTimeout(() => URL.revokeObjectURL(url), 4000);
        }

        function vaultItemHtmlBlock(v, photoSrc, printSrc, snap) {
            return `
                <div style="background:#140a24;border:2px solid #a3e635;border-radius:14px;padding:22px;margin-bottom:24px;">
                    <div style="color:#a3e635;font-family:monospace;font-weight:bold;font-size:13px;">${esc(v.id)} | ${esc(v.source)} | Salvo em: ${esc(v.savedAt)}</div>
                    <h2 style="color:#ffffff;font-size:21px;margin:10px 0;">${esc(v.title)}</h2>
                    ${v.url ? `<p style="font-family:monospace;font-size:12px;color:#c4b5fd;">Link original: <a href="${safeUrl(v.url)}" style="color:#f472b6;">${esc(v.url)}</a>${v.archivedAt ? ` · Cópia no Internet Archive: <a href="https://web.archive.org/web/${safeUrl(v.url)}" style="color:#a3e635;">abrir</a>` : ''}</p>` : ''}
                    <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;margin:14px 0;">
                        <div><div style="color:#a3e635;font-family:monospace;font-size:11px;margin-bottom:4px;">FOTO DA MATÉRIA</div><img src="${safeUrl(photoSrc)}" alt="Foto da matéria" style="width:100%;border-radius:8px;border:1px solid #a3e635;"></div>
                        <div><div style="color:#f472b6;font-family:monospace;font-size:11px;margin-bottom:4px;">PRINT DA PÁGINA</div><img src="${safeUrl(printSrc)}" alt="Print da página" style="width:100%;border-radius:8px;border:1px solid #f472b6;"></div>
                    </div>
                    <div style="background:#1b0e30;padding:16px;border-radius:10px;line-height:1.75;white-space:pre-wrap;font-size:15px;color:#f3e8ff;">${esc(v.fullContent || v.body)}</div>
                    ${snap ? `<div style="margin-top:12px;background:#1b0e30;padding:12px;border-radius:10px;font-family:monospace;font-size:12px;color:#bae6fd;line-height:1.6;">• Clima Gaza: ${esc(snap.gazaTemp)}<br>• El Niño: ${esc(snap.ninoTemp)}<br>• Estações: ${esc(snap.allStationsSummary)}</div>` : ''}
                </div>`;
        }

        async function downloadSingleVaultItemHTML(id) {
            const v = timeMachineVault.find(item => item.id === id);
            if (!v) return;
            showToast('Embutindo as imagens no arquivo…');
            const snap = v.siteSnapshot || buildCurrentSiteSnapshotMeta();
            const sitePrintUrl = v.webPagePrintUrl || getLiveWebsiteScreenshotUrl(v.url);
            const articlePhotoUrl = (v.articlePhotoUrl && !v.articlePhotoUrl.startsWith('data:image/svg')) ? v.articlePhotoUrl : sitePrintUrl;
            const [photo, print] = await Promise.all([toDataUrl(articlePhotoUrl), toDataUrl(sitePrintUrl)]);
            const htmlDoc = `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="UTF-8"><title>${esc(v.title)} — Arquivo Time Machine</title></head>
            <body style="background:#090411;color:#f3e8ff;font-family:sans-serif;max-width:920px;margin:0 auto;padding:28px;">
                ${vaultItemHtmlBlock(v, photo, print, snap)}
                <p style="font-size:11px;color:#c4b5fd;font-family:monospace;">Imagens embutidas no arquivo quando o servidor permitiu; nas demais, fica o link. Exportado em ${new Date().toLocaleString('pt-BR')}.</p>
            </body></html>`;
            downloadBlob(htmlDoc, 'text/html;charset=utf-8', `materia_${v.id.toLowerCase()}.html`);
            showToast(`Matéria ${v.id} baixada!`);
        }

        function captureFullSiteStateSnapshot() {
            const snap = buildCurrentSiteSnapshotMeta(true);
            const hash = "SNAP-" + Math.random().toString(16).substring(2, 8).toUpperCase();
            const title = `Estado Completo do Grimório: Gaza ${snap.gazaTemp.split(' ')[0]} & Dossiê ${snap.activeRegion}`;
            const siteUrl = "";
            const fullReport = `SNAPSHOT COMPLETO DO SISTEMA AL-MIZAN & AL-KIMIYA\n` +
                `• Data/Hora: ${snap.capturedAt}\n` +
                `• Telemetria Gaza: ${snap.gazaTemp}\n` +
                `• Telemetria El Niño (Niño 3.4): ${snap.ninoTemp}\n` +
                `• Estações do Levante: ${snap.allStationsSummary}\n` +
                `• Dossiê em Foco (${snap.activeRegion}):\n  - Geografia: ${snap.regionGeo}\n  - Capital & Valor: ${snap.regionEcon}\n  - Cultura & Literatura: ${snap.regionCult}\n` +
                `• Caderno do Grimório:\n${snap.grimoireExcerpt}`;

            timeMachineVault.unshift({
                id: hash,
                savedAt: snap.capturedAt,
                title: title,
                source: "Snapshot Geral do Grimório",
                body: `Fotografia completa salva: Gaza ${snap.gazaTemp} | El Niño ${snap.ninoTemp} | Dossiê ${snap.activeRegion}.`,
                fullContent: fullReport,
                snapshotImage: getLiveWebsiteScreenshotUrl(siteUrl),
                webPagePrintUrl: getLiveWebsiteScreenshotUrl(siteUrl),
                articlePhotoUrl: getLiveWebsiteScreenshotUrl(siteUrl),
                siteSnapshot: snap,
                url: siteUrl
            });
            renderNewsAndTimeMachine();
            openVaultSnapshotModal(hash);
            showToast(`Snapshot gerado e aberto (${hash})!`);
        }

        async function exportFullOfflineHTMLArchive() {
            const snap = buildCurrentSiteSnapshotMeta();
            showToast(`Montando o cofre (${timeMachineVault.length} itens) e embutindo imagens… pode levar alguns segundos.`);
            const blocks = await Promise.all(timeMachineVault.map(async v => {
                const sitePrintUrl = v.webPagePrintUrl || getLiveWebsiteScreenshotUrl(v.url);
                const articlePhotoUrl = (v.articlePhotoUrl && !v.articlePhotoUrl.startsWith('data:image/svg')) ? v.articlePhotoUrl : sitePrintUrl;
                const [photo, print] = await Promise.all([toDataUrl(articlePhotoUrl), toDataUrl(sitePrintUrl)]);
                return vaultItemHtmlBlock(v, photo, print, null);
            }));
            const docHtml = `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="UTF-8"><title>Cofre Completo — Al-Mizan & Al-Kimiya</title></head>
            <body style="background:#090411;color:#f3e8ff;font-family:sans-serif;max-width:980px;margin:0 auto;padding:24px;">
                <h1 style="color:#a3e635;">AL-MIZAN & AL-KIMIYA — COFRE COMPLETO</h1>
                <p style="color:#c4b5fd;">Exportado em: ${esc(snap.capturedAt)} | Clima Gaza: ${esc(snap.gazaTemp)} | El Niño: ${esc(snap.ninoTemp)}</p>
                <hr style="border-color:#4c1d95;margin:16px 0;">
                <h2 style="color:#fbbf24;">1. Caderno de Fichamentos do Grimório</h2>
                <pre style="background:#140a24;padding:16px;border-radius:10px;border:1px solid #c084fc;white-space:pre-wrap;color:#f3e8ff;">${esc(document.getElementById('grimoire-notes')?.value || '')}</pre>
                <h2 style="color:#a3e635;">2. Reportagens Salvas (${timeMachineVault.length})</h2>
                ${blocks.join('')}
            </body></html>`;
            downloadBlob(docHtml, 'text/html;charset=utf-8', `cofre_completo_${localYMD()}.html`);
            showToast("Cofre completo baixado em .HTML!");
        }

        function archiveOnWayback(id) {
            const v = timeMachineVault.find(x => x.id === id);
            if (!v || !v.url || !v.url.startsWith('http')) { showToast('Esta entrada não tem link (URL) para arquivar.'); return; }
            window.open('https://web.archive.org/save/' + v.url, '_blank', 'noopener');
            v.archivedAt = new Date().toLocaleString('pt-BR');
            renderNewsAndTimeMachine();
            showToast('Enviado ao Internet Archive — confirme na aba que abriu. A cópia fica no link "arquivado".');
        }

        function deleteVaultItem(id) {
            nvDelete(id);
        }

        function importTimeMachineFromFile(event) {
            const file = event.target.files[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = function(e) {
                try {
                    const imported = JSON.parse(e.target.result);
                    if (Array.isArray(imported)) {
                        const added = mergeVaultItems(imported);   // 5.7.1: mesma conferência do backup completo
                        showToast(`${added} reportagens restauradas do seu disco!`);
                    }
                } catch (err) {
                    showToast("Arquivo inválido. Selecione um backup .JSON exportado pelo cofre.");
                }
            };
            reader.readAsText(file);
        }

        function focusNewsOnMap(idx) {
            const n = liveNewsItems[idx];
            if (!n) return;
            switchTab('mapa');
            if (map && n.coords) map.flyTo([n.coords[0], n.coords[1]], 11);
        }

        function archiveNewsToTimeMachine(idx, silent = false, auto = false) {
            const item = liveNewsItems[idx];
            if (!item) return;
            const exists = timeMachineVault.some(v => v.title === item.title);
            if (exists) {
                if (!silent) showToast("Esta reportagem já está salva no seu Cofre!");
                return;
            }
            const hash = "SHA-" + Math.random().toString(16).substring(2, 8).toUpperCase();
            const snap = buildCurrentSiteSnapshotMeta();
            const nowStr = new Date().toLocaleString('pt-BR');
            const webPrint = item.webPagePrintUrl || getLiveWebsiteScreenshotUrl(item.url);
            const artPhoto = item.articlePhotoUrl || item.imageUrl || webPrint;

            timeMachineVault.unshift({
                id: hash,
                savedAt: nowStr,
                title: item.title,
                source: item.source,
                body: item.summary,
                fullContent: item.fullContent || item.summary,
                snapshotImage: artPhoto,
                articlePhotoUrl: artPhoto,
                webPagePrintUrl: webPrint,
                siteSnapshot: snap,
                autoSaved: !!auto,
                url: item.url || ""
            });
            if (auto) pruneAutoSavedVault();
            renderNewsAndTimeMachine();
            // Busca em segundo plano o screenshot de alta resolução e foto via Microlink API
            if (item.url) enrichVaultItemWithRealWebCapture(hash, item.url);
            if (!silent) showToast('Guardada no arquivo, com foto e captura da página.');
        }

        function freezeAllCurrentNews() {
            liveNewsItems.forEach((_, idx) => archiveNewsToTimeMachine(idx, true));
            showToast(`Todas as notícias atuais foram salvas com Foto e Print do Site!`);
        }

        function addManualTimeMachineEntry() {
            const title = document.getElementById('tm-input-title').value.trim();
            const source = document.getElementById('tm-input-source').value.trim() || "Inserção manual";
            const body = document.getElementById('tm-input-body').value.trim();
            if (!title || !body) {
                showToast("Preencha o título e o texto (ou URL) da reportagem.");
                return;
            }
            const hash = "SHA-" + Math.random().toString(16).substring(2, 8).toUpperCase();
            const snap = buildCurrentSiteSnapshotMeta();
            const nowStr = new Date().toLocaleString('pt-BR');
            const isUrl = safeUrl(source) !== '#' && (() => { try { return !!new URL(source).hostname; } catch (e) { return false; } })();
            const webPrint = getLiveWebsiteScreenshotUrl(isUrl ? source : '');

            timeMachineVault.unshift({
                id: hash,
                savedAt: nowStr,
                title,
                source: isUrl ? new URL(source).hostname : source,
                body: body.length > 240 ? body.substring(0, 240) + "..." : body,
                fullContent: body,
                snapshotImage: webPrint,
                articlePhotoUrl: webPrint,
                webPagePrintUrl: webPrint,
                siteSnapshot: snap,
                url: isUrl ? source : ''
            });
            if (isUrl) enrichVaultItemWithRealWebCapture(hash, source);
            document.getElementById('tm-input-title').value = '';
            document.getElementById('tm-input-source').value = '';
            document.getElementById('tm-input-body').value = '';
            document.getElementById('manual-archive-box')?.classList.add('hidden');
            renderNewsAndTimeMachine();
            showToast(`Reportagem + Print Real da Página salvos no Cofre (${hash})!`);
        }

        function openWaybackMachineCheck() {
            const url = document.getElementById('tm-input-source').value.trim();
            const target = url ? `https://web.archive.org/web/*/${url}` : `https://web.archive.org/`;
            window.open(target, '_blank', 'noopener');
        }

        function exportTimeMachineJSON() {
            const blob = new Blob([JSON.stringify(timeMachineVault, null, 2)], { type: 'application/json;charset=utf-8' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = 'cofre_timemachine_palestina.json';
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            showToast("Backup (.JSON) salvo no seu disco!");
        }

        function exportTimeMachineTXT() {
            const txt = timeMachineVault.map(v => {
                const snapInfo = v.siteSnapshot
                    ? `\n[Fotografia do Site no Salvamento] Gaza: ${v.siteSnapshot.gazaTemp} | El Niño: ${v.siteSnapshot.ninoTemp} | Estações: ${v.siteSnapshot.allStationsSummary} | Dossiê Ativo: ${v.siteSnapshot.activeRegion}`
                    : '';
                return `[${v.id}] Salvo em: ${v.savedAt}\nFonte: ${v.source}\nTítulo: ${v.title}\nFoto da Matéria: ${v.articlePhotoUrl || ''}\nPrint da Página Web: ${v.webPagePrintUrl || ''}\nTexto Integral Preservado:\n${v.fullContent || v.body}${snapInfo}\nURL Original: ${v.url || 'N/A'}\n========================================`;
            }).join('\n\n');
            const blob = new Blob([txt], { type: 'text/plain;charset=utf-8' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = 'cofre_timemachine_palestina.txt';
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            showToast("Arquivo (.TXT) com textos integrais salvo no disco!");
        }

        const NEWS_INTERVAL_MS = 5 * 60 * 1000;
        const NEWS_SOURCES = {
            palestine: { label: 'Al Jazeera', rss: 'https://www.aljazeera.com/xml/rss/all.xml', filter: true },
            mag972: { label: '+972 Magazine', rss: 'https://www.972mag.com/feed/', filter: false },
            mee: { label: 'Middle East Eye', rss: 'https://www.middleeasteye.net/rss', filter: true },
            un: { label: 'ReliefWeb (ONU)', rss: 'https://reliefweb.int/updates/rss.xml', filter: true },
            lemonde: { label: 'Le Monde Diplomatique Brasil', rss: 'https://diplomatique.org.br/feed/', filter: true }
        };
        let currentNewsChannel = 'all';
        let seenNewsKeys = new Set(readJSON('almizan_seen_news_v9', [], 'arr'));
        let unseenNewsCount = 0;
        let lastNewsUpdate = null;
        let nextNewsUpdateAt = Date.now() + NEWS_INTERVAL_MS;
        let newsLoading = false;

        function fmtNewsDate(ts) {
            if (!ts) return 'sem data';
            return new Date(ts).toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' });
        }

        // Proposta 15: cada fonte guarda por onde chegou (via) e se respondeu, e o
        // painel mostra isso. Se o rss2json cair, tenta os mesmos 3 intermediários
        // que o Clemente já usa, lendo o RSS original da fonte.
        const NEWS_HEALTH = {};
        const NEWS_LAST_KEY = 'almizan_news_last_v1';
        function newsHealthSet(key, label, ok, via, count) {
            NEWS_HEALTH[key] = { label, ok, via: via || '', count: count || 0, at: Date.now() };
        }
        function newsViaName(i) { return ['allorigins', 'corsproxy.io', 'codetabs'][i] || 'intermediário'; }
        async function newsRawItems(rss) {
            try {
                const res = await fetch(`https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(rss)}`, { signal: clemTimeout(9000) });
                const data = await res.json();
                if (data && Array.isArray(data.items) && data.items.length) return { items: data.items, via: 'rss2json' };
            } catch (e) { /* tenta os intermediários */ }
            for (let i = 0; i < CLEM_PROXIES.length; i++) {
                try {
                    const r = await fetch(CLEM_PROXIES[i](rss), { signal: clemTimeout(8000) });
                    if (!r.ok) continue;
                    const items = clemParseRss(await r.text()).map(x => ({
                        title: x.title, link: x.link, pubDate: x.pubDate,
                        description: x.desc || '', content: '', thumbnail: x.img || ''
                    }));
                    if (items.length) return { items, via: newsViaName(i) };
                } catch (e) { /* tenta o próximo */ }
            }
            throw new Error('fonte sem resposta');
        }
        function newsParseTs(raw) {
            const s = String(raw || '').trim();
            if (!s) return 0;   // 5.7.1: sem data na fonte fica "sem data", em vez de parecer de agora
            if (/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}/.test(s)) return Date.parse(s.replace(' ', 'T') + 'Z') || 0;
            return Date.parse(s) || 0;
        }

        async function fetchRssSource(key) {
            const src = NEWS_SOURCES[key];
            let got;
            try { got = await newsRawItems(src.rss); }
            catch (e) { newsHealthSet(key, src.label, false); throw e; }
            const out = got.items
                .filter(i => !src.filter || isRelevantToPalestineStudies(i.title, (i.description || '') + ' ' + (i.content || '')))
                .slice(0, 8)
                .map(i => {
                    const rawFull = ((i.content || '') + '\n\n' + (i.description || '')).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
                    const ts = newsParseTs(i.pubDate);
                    const linkUrl = i.link || '';
                    const photo = extractRealArticlePhoto(i, linkUrl);
                    return {
                        title: i.title,
                        source: src.label,
                        date: fmtNewsDate(ts),
                        ts,
                        coords: [31.50, 34.46],
                        summary: rawFull.substring(0, 240) + (rawFull.length > 240 ? '…' : ''),
                        fullContent: rawFull.length > 80 ? rawFull : `${i.title}\n\n${rawFull}`,
                        imageUrl: photo,
                        articlePhotoUrl: photo,
                        webPagePrintUrl: getLiveWebsiteScreenshotUrl(linkUrl),
                        url: linkUrl,
                        via: got.via
                    };
                });
            newsHealthSet(key, src.label, true, got.via, out.length);
            return out;
        }

        async function fetchGdeltNews() {
            const q = encodeURIComponent('(gaza OR palestine OR palestinian OR "west bank")');
            const res = await gdeltFetch(`https://api.gdeltproject.org/api/v2/doc/doc?query=${q}&mode=artlist&format=json&maxrecords=15&sort=datedesc&timespan=24h`);
            const data = await res.json();
            return (data.articles || []).map(a => {
                const m = String(a.seendate || '').match(/(\d{4})(\d{2})(\d{2})T(\d{2})(\d{2})(\d{2})/);
                const ts = m ? Date.UTC(+m[1], +m[2] - 1, +m[3], +m[4], +m[5], +m[6]) : 0;
                return {
                    title: a.title,
                    source: `GDELT · ${a.domain || ''}`,
                    date: fmtNewsDate(ts),
                    ts,
                    coords: [31.50, 34.46],
                    summary: `Indexado pelo GDELT${a.language ? ' (' + a.language + (a.sourcecountry ? ', ' + a.sourcecountry : '') + ')' : ''}. Abra o link para ler a matéria completa.`,
                    fullContent: a.title,
                    imageUrl: a.socialimage || '',
                    articlePhotoUrl: a.socialimage || getLiveWebsiteScreenshotUrl(a.url),
                    webPagePrintUrl: getLiveWebsiteScreenshotUrl(a.url),
                    url: a.url,
                    isGdelt: true
                };
            });
        }

        function setNewsStatus(txt) {
            const el = document.getElementById('news-live-status');
            if (el) el.textContent = txt;
        }

        function tickNewsStatus() {
            if (newsLoading || !lastNewsUpdate) return;
            const rem = Math.max(0, nextNewsUpdateAt - Date.now());
            const mm = Math.floor(rem / 60000), ss = String(Math.floor((rem % 60000) / 1000)).padStart(2, '0');
            setNewsStatus(`ao vivo${newsHealthShort()} · atualizado às ${hhmm(lastNewsUpdate)} · próxima em ${mm}:${ss}`);
        }

        // Saúde das fontes (proposta 15)
        let newsStale = null; // { at, from } quando estamos mostrando algo que não é de agora
        function newsHealthShort() {
            const v = Object.values(NEWS_HEALTH);
            if (!v.length) return '';
            return ` · ${v.filter(h => h.ok).length} de ${v.length} fontes`;
        }
        function renderNewsHealth() {
            const el = document.getElementById('news-health');
            if (!el) return;
            const v = Object.values(NEWS_HEALTH);
            if (!v.length) { el.hidden = true; el.innerHTML = ''; return; }
            const ok = v.filter(h => h.ok).length;
            const rows = v.map(h => `<li class="${h.ok ? 'is-ok' : 'is-off'}"><b>${esc(h.label)}</b>: ${h.ok
                ? `${h.count} matéria${h.count === 1 ? '' : 's'} · via ${esc(h.via)}`
                : 'não respondeu agora'}</li>`).join('');
            el.hidden = false;
            el.innerHTML = `<details><summary>${ok} de ${v.length} fontes responderam${ok < v.length ? ' · ver quais caíram' : ''}</summary><ul>${rows}</ul>
                <p>“via” é o serviço que trouxe o feed da fonte até aqui. Ele só repassa o RSS que o próprio site publica.</p></details>`;
        }
        function newsSaveLast(items) {
            try {
                const keep = items.slice(0, 30).map(n => ({
                    title: n.title, source: n.source, date: n.date, ts: n.ts, coords: n.coords,
                    summary: n.summary, fullContent: String(n.fullContent || '').slice(0, 800),
                    imageUrl: n.imageUrl, articlePhotoUrl: n.articlePhotoUrl, webPagePrintUrl: n.webPagePrintUrl,
                    url: n.url, via: n.via, isGdelt: n.isGdelt
                }));
                SafeStorage.set(NEWS_LAST_KEY, JSON.stringify({ at: Date.now(), items: keep }));
            } catch (e) { /* sem espaço: segue sem guardar */ }
        }
        function newsLoadLast() {
            try {
                const o = JSON.parse(SafeStorage.get(NEWS_LAST_KEY) || 'null');
                if (o && Array.isArray(o.items) && o.items.length && o.at) return o;
            } catch (e) { /* ignora */ }
            return null;
        }
        function newsShowFallback() {
            if (!liveNewsItems.length || (newsStale && newsStale.from === 'ref')) {
                const last = newsLoadLast();
                if (last) { liveNewsItems = last.items.map(n => ({ ...n, isNew: false })); newsStale = { at: last.at, from: 'saved' }; }
                else if (!liveNewsItems.length) { liveNewsItems = [...DEFAULT_NEWS_FEED]; newsStale = { at: 0, from: 'ref' }; }
            } else if (!newsStale) {
                newsStale = { at: lastNewsUpdate ? lastNewsUpdate.getTime() : Date.now(), from: 'screen' };
            }
            const quando = newsStale && newsStale.at ? new Date(newsStale.at).toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }) : '';
            setNewsStatus(newsStale && newsStale.from === 'ref'
                ? 'nenhuma fonte respondeu e não há notícias guardadas: abaixo, matérias de referência (não são de hoje) · nova tentativa em 5 min'
                : `nenhuma fonte respondeu agora · mostrando as últimas recebidas em ${quando} · nova tentativa em 5 min`);
            renderNewsAndTimeMachine();
            try { if (typeof renderHoje === 'function') renderHoje(); } catch (e) {}   // 3.8.2: B04 — o Hoje também mostra o aviso de sem conexão
        }

        function highlightNewsSourceButton() {
            document.querySelectorAll('.news-src-btn').forEach(b => {
                b.style.outline = b.dataset.src === currentNewsChannel ? '2px solid var(--acid-lime)' : '';
            });
        }

        function updateNewsTabBadge() {
            const btn = document.getElementById('tabbtn-timemachine');
            if (btn) btn.innerHTML = `Notícias${unseenNewsCount ? `<span class="new-pill">${unseenNewsCount}</span>` : ''}`;
            document.title = (unseenNewsCount ? `(${unseenNewsCount}) ` : '') + 'Al-Mizan — Atlas de Estudos';
        }

        function notifyNewNews(fresh) {
            if (!appSettings.notify || !('Notification' in window) || Notification.permission !== 'granted') return;
            try {
                new Notification(`${fresh.length} notícia(s) nova(s) sobre Palestina`, { body: fresh[0].title });
            } catch (e) {}
        }

        function requestNewsNotifications() {
            if (!('Notification' in window)) { showToast('Este navegador não suporta notificações.'); return; }
            Notification.requestPermission().then(p => {
                saveSetting('notify', p === 'granted');
                updateNotifyButton();
                showToast(p === 'granted' ? 'Pronto! Você será avisada quando chegar notícia nova (com o site aberto em alguma aba).' : 'Notificações não autorizadas no navegador.');
            });
        }

        function updateNotifyButton() {
            const b = document.getElementById('notify-btn');
            if (b) b.textContent = appSettings.notify ? 'Avisos Ligados' : 'Avisar novidades';
        }

        async function fetchLiveNewsFeed(channel, silent = false) {
            if (channel) currentNewsChannel = channel;
            const vez = fetchLiveNewsFeed.vez = (fetchLiveNewsFeed.vez || 0) + 1;   // 5.7.1: resposta atrasada de outra fonte não troca a lista
            highlightNewsSourceButton();
            newsLoading = true;
            if (!liveNewsItems.length) { const last = newsLoadLast(); if (last) { liveNewsItems = last.items.map(n => ({ ...n, isNew: false })); newsStale = { at: last.at, from: 'saved' }; renderNewsAndTimeMachine(); renderHoje(); } }
            setNewsStatus('buscando nas fontes…');
            const keys = currentNewsChannel === 'all' ? Object.keys(NEWS_SOURCES) : (NEWS_SOURCES[currentNewsChannel] ? [currentNewsChannel] : []);
            const tasks = keys.map(k => fetchRssSource(k).catch(() => []));
            if (currentNewsChannel === 'all' || currentNewsChannel === 'gdelt') tasks.push(
                fetchGdeltNews()
                    .then(r => { newsHealthSet('gdelt', 'GDELT', true, 'direto', r.length); return r; })
                    .catch(() => { newsHealthSet('gdelt', 'GDELT', false); return []; }));
            const asked = keys.concat(currentNewsChannel === 'all' || currentNewsChannel === 'gdelt' ? ['gdelt'] : []);
            Object.keys(NEWS_HEALTH).forEach(k => { if (!asked.includes(k)) delete NEWS_HEALTH[k]; });
            const results = (await Promise.all(tasks)).flat().filter(n => n.title);
            if (vez !== fetchLiveNewsFeed.vez) return;
            newsLoading = false;
            nextNewsUpdateAt = Date.now() + NEWS_INTERVAL_MS;
            renderNewsHealth();

            if (!results.length) {
                newsShowFallback();
                return;
            }

            const seenUrl = new Set();
            const merged = [];
            results.sort((a, b) => b.ts - a.ts).forEach(n => {
                const k = n.url || n.title;
                if (!seenUrl.has(k)) { seenUrl.add(k); merged.push(n); }
            });
            const firstEver = seenNewsKeys.size === 0;
            const fresh = merged.filter(n => !seenNewsKeys.has(n.url || n.title));
            if (!firstEver) fresh.forEach(n => { n.isNew = true; });
            merged.forEach(n => seenNewsKeys.add(n.url || n.title));
            SafeStorage.set('almizan_seen_news_v9', JSON.stringify([...seenNewsKeys].slice(-600)));

            liveNewsItems = merged.slice(0, 30);
            newsStale = null;
            newsSaveLast(liveNewsItems);
            if (!firstEver && fresh.length) {
                const onNewsTab = document.getElementById('sec-timemachine')?.classList.contains('active');
                if (!onNewsTab || document.hidden) { unseenNewsCount += fresh.length; updateNewsTabBadge(); }
                notifyNewNews(fresh);
            }
            if (autoFreezeEnabled) {
                liveNewsItems.forEach((n, idx) => { if (fresh.includes(n) && !n.isGdelt) archiveNewsToTimeMachine(idx, true, true); });
            }
            lastNewsUpdate = new Date();
            markGlobalSync();
            tickNewsStatus();
            renderNewsAndTimeMachine();
            if (newsSinceLastVisit === null) newsSinceLastVisit = firstEver ? -1 : fresh.length;
            renderHoje();
            if (!silent) showToast(`${liveNewsItems.length} matérias carregadas (${firstEver ? liveNewsItems.length : fresh.length} novas).`);
        }

