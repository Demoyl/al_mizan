// Al-Mizan: página Hoje, verbetes, lua.
// Parte 17 de 18. As partes carregam em ordem pelo index.html e dividem as mesmas variáveis globais.
        // =====================================================================
        // 15. v11: HOJE, VERBETES DA WIKIPÉDIA, LUA E LIMPEZA DE CAIXA-ALTA
        // =====================================================================
        const lastSea = { gaza: null, pac: null };
        let newsSinceLastVisit = null;

        function moonPhase(d) {
            const syn = 29.530588853;
            const ref = Date.UTC(2000, 0, 6, 18, 14);
            let age = ((d.getTime() - ref) / 86400000) % syn;
            if (age < 0) age += syn;
            const names = [[1.85, 'lua nova'], [5.54, 'lua crescente'], [9.23, 'quarto crescente'], [12.92, 'crescente gibosa'], [16.61, 'lua cheia'], [20.3, 'minguante gibosa'], [23.99, 'quarto minguante'], [27.68, 'lua minguante'], [31, 'lua nova']];
            return names.find(n => age < n[0])[1];
        }

        // ---------- Wikipédia (resumos ao vivo, com busca de reserva) ----------
        const WIKI_MAP = {
            regions: { cisjordania: ['Cisjordânia', true], gaza: ['Faixa de Gaza', true], jerusalem: ['Jerusalém Oriental', true], gas_mar: ['Gaza Marine', true], birwa: ['Al-Birwa', true] },
            thinkers: { ibnsina: 'Avicena', ibnkhaldun: 'Ibn Khaldun', alfarabi: 'Al-Farabi', said: 'Edward Said', darwish: 'Mahmoud Darwish', kanafani: 'Ghassan Kanafani', tuqan: 'Fadwa Tuqan', habibi_shibli: 'Emile Habibi' },
            pillars: { kurz: ['Robert Kurz', false], meszaros: ['István Mészáros', false], harvey_roy: ['Acumulação por espoliação', false], loewenstein_robinson: ['Antony Loewenstein', false], gas_offshore: ['Gaza Marine', true], klein_urbicidio: ['Urbicídio', false] },
            conflicts: { '1948': 'Guerra árabe-israelense de 1948', 'Suez': 'Crise de Suez', '1967': 'Guerra dos Seis Dias', 'Atrito': 'Guerra de Desgaste', '1973': 'Guerra do Yom Kipur', 'Líbano': 'Guerra do Líbano de 1982', '1ª Intifada': 'Primeira Intifada', '2ª Intifada': 'Segunda Intifada', '2006': 'Guerra do Líbano de 2006', 'Gaza 08': 'Guerra de Gaza de 2008–2009', 'Gaza 12': 'Operação Pilar Defensivo', 'Gaza 14': 'Guerra de Gaza de 2014', 'Gaza 21': 'Crise Israel-Palestina de 2021', 'Gaza 23–25': 'Guerra Israel-Hamas' }
        };
        // Verbete do dia: lugares e conceitos (sem retratos de pessoas)
        const VERBETES_DIA = ['Nakba', 'Primeira Intifada', 'Acordos de Oslo', 'Faixa de Gaza', 'Cisjordânia', 'Mar Morto', 'Rio Jordão', 'Al-Andalus', 'Casa da Sabedoria', 'Muqaddimah', 'Falsafa', 'Sumud', 'UNRWA', 'Jerusalém', 'Haifa', 'Jafa', 'Nablus', 'Hebron', 'Acre (Israel)', 'Muro da Cisjordânia', 'Deserto do Negev', 'Colinas de Golã', 'Astrolábio', 'Corão Azul', 'Bayt al-Hikma', 'Fetichismo da mercadoria', 'Acumulação primitiva', 'Oliveira'];

        const wikiCache = {};
        async function wikiFetchSummary(lang, title) {
            const r = await fetchPrazo(`https://${lang}.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title.replace(/ /g, '_'))}`);
            if (!r.ok) return null;
            const j = await r.json();
            if (!j || j.type === 'disambiguation' || !j.extract) return null;
            return j;
        }
        async function wikiSummary(query, lang = 'pt') {
            const key = lang + ':' + query;
            if (key in wikiCache) return wikiCache[key];
            let j = null;
            try { j = await wikiFetchSummary(lang, query); } catch (e) { j = null; }
            if (!j) {
                try {
                    const sr = await fetchPrazo(`https://${lang}.wikipedia.org/w/rest.php/v1/search/title?q=${encodeURIComponent(query)}&limit=1`).then(r => r.json());
                    const t = sr && sr.pages && sr.pages[0] && sr.pages[0].key;
                    if (t) j = await wikiFetchSummary(lang, t);
                } catch (e) { j = null; }
            }
            // busca no texto (quando o título exato não existe)
            if (!j) {
                try {
                    const sr = await fetchPrazo(`https://${lang}.wikipedia.org/w/rest.php/v1/search/page?q=${encodeURIComponent(query)}&limit=1`).then(r => r.json());
                    const t = sr && sr.pages && sr.pages[0] && sr.pages[0].key;
                    if (t) j = await wikiFetchSummary(lang, t);
                } catch (e) { j = null; }
            }
            if (!j && lang === 'pt') return wikiSummary(query, 'en');
            const out = j ? { title: j.title, extract: j.extract, url: j.content_urls && j.content_urls.desktop ? j.content_urls.desktop.page : `https://${lang}.wikipedia.org/wiki/${encodeURIComponent(j.title)}`, img: j.thumbnail ? j.thumbnail.source : null, lang } : null;
            if (out) wikiCache[key] = out;   // 5.7.1: falha não fica guardada; com a internet de volta, tenta de novo
            return out;
        }
        function wikiHtml(w, showImg) {
            return `<div class="wiki-head">Na Wikipédia${w.lang === 'en' ? ' (em inglês)' : ''}</div>
                ${showImg && w.img ? `<img src="${safeUrl(w.img)}" alt="${esc(w.title)}" class="wiki-img" loading="lazy">` : ''}
                <p class="wiki-extract">${esc(w.extract)}</p>
                <a href="${safeUrl(w.url)}" target="_blank" rel="noopener noreferrer" class="wiki-link">Ler o verbete completo: ${esc(w.title)} ↗</a>
                <div class="wiki-lic">Texto da Wikipédia (licença CC BY-SA), carregado ao vivo.</div>`;
        }
        let wikiModalToken = 0;
        async function appendWikiToModal(query, showImg, lang = 'pt') {
            const body = document.getElementById('modal-body');
            if (!body || !query) return;
            const token = ++wikiModalToken;
            const box = document.createElement('div');
            box.className = 'wiki-box';
            box.innerHTML = '<div class="wiki-loading">Buscando o verbete na Wikipédia…</div>';
            body.appendChild(box);
            const w = await wikiSummary(query, lang);
            if (token !== wikiModalToken || !box.isConnected) return;
            if (!w) { box.innerHTML = '<div class="wiki-loading">Não achei um verbete na Wikipédia para este título (ou a conexão falhou). Tente os links acima.</div>'; return; }
            box.innerHTML = wikiHtml(w, showImg);
            currentModalPayload.body += `\n\nWikipédia — ${w.title}: ${w.extract}\n${w.url}`;
        }
        let dossierWikiToken = 0;
        async function loadDossierWiki(key) {
            const el = document.getElementById('dossier-wiki');
            const m = WIKI_MAP.regions[key];
            if (!el || !m) return;
            const token = ++dossierWikiToken;
            el.className = 'dossier-wiki no-img';
            el.innerHTML = '<p class="wiki-loading">Abrindo o verbete…</p>';
            const w = await wikiSummary(m[0]);
            if (token !== dossierWikiToken) return;
            if (!w) { el.innerHTML = ''; return; }
            const img = m[1] && w.img;
            el.className = 'dossier-wiki' + (img ? '' : ' no-img');
            el.innerHTML = `${img ? `<img src="${safeUrl(w.img)}" alt="${esc(w.title)}" loading="lazy">` : ''}<div><p>${esc(w.extract)}</p><a href="${safeUrl(w.url)}" target="_blank" rel="noopener noreferrer">Wikipédia: ${esc(w.title)} ↗</a></div>`;
        }

        // ---------- Hoje ----------
        function animateCount(el, to, decimals, suffix, prefix = '') {
            if (!el) return;
            const reduce = document.body.classList.contains('reduce-motion') || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
            const fmt = v => `${prefix}${v.toFixed(decimals).replace('.', ',')}${suffix}`;
            const from = parseFloat((el.dataset.v || '0'));
            if (reduce || el.dataset.v === undefined) { el.textContent = fmt(to); el.dataset.v = to; return; }
            if (from === to) { el.textContent = fmt(to); return; }
            const t0 = performance.now(), dur = 700;
            const step = now => {
                const k = Math.min(1, (now - t0) / dur);
                const e = 1 - Math.pow(1 - k, 3);
                el.textContent = fmt(from + (to - from) * e);
                if (k < 1) requestAnimationFrame(step);
            };
            el.dataset.v = to;
            requestAnimationFrame(step);
        }

        function renderHoje() {
            const now = new Date();
            const dateEl = document.getElementById('hoje-date');
            if (dateEl) dateEl.textContent = `${now.toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })} · ${moonPhase(now)}`;

            const nEl = document.getElementById('hoje-stat-news');
            const nL = document.getElementById('hoje-stat-news-l');
            if (nEl) {
                if (newsSinceLastVisit === null) { nEl.textContent = '—'; }
                else if (newsSinceLastVisit === -1) { animateCount(nEl, liveNewsItems.length, 0, ''); if (nL) nL.textContent = 'matérias carregadas agora'; }
                else { animateCount(nEl, newsSinceLastVisit, 0, ''); if (nL) nL.textContent = newsSinceLastVisit === 1 ? 'notícia nova desde a última visita' : 'notícias novas desde a última visita'; }
            }
            const g = liveStationsData && liveStationsData[0];
            const tEl = document.getElementById('hoje-stat-temp');
            if (tEl && g && g.live) { animateCount(tEl, Number(g.temp), 1, '°'); const l = document.getElementById('hoje-stat-temp-l'); if (l) l.textContent = `Gaza agora, ${g.fetchedAt} na hora de lá`; }
            else if (tEl && g && g.cached) { animateCount(tEl, Number(g.temp), 1, '°'); const l = document.getElementById('hoje-stat-temp-l'); if (l) l.textContent = `Gaza, última leitura: ${g.fetchedAt} na hora de lá`; }
            const sEl = document.getElementById('hoje-stat-sea');
            if (sEl && lastSea.gaza !== null) animateCount(sEl, Number(lastSea.gaza), 1, '°');
            const eEl = document.getElementById('hoje-stat-enso');
            if (eEl && typeof ensoSerie === 'function') {
                const c = classifyEnso(ensoSerie());
                animateCount(eEl, c.last, 1, '', c.last > 0 ? '+' : '');
                const l = document.getElementById('hoje-stat-enso-l');
                if (l) l.textContent = c.label.charAt(0).toUpperCase() + c.label.slice(1) + ` (${ensoIdx().toUpperCase()}, ${ensoSerie()[ensoSerie().length - 1][0]})`;
            }

            const list = document.getElementById('hoje-news');
            if (list && liveNewsItems.length) {
                const items = liveNewsItems.slice().sort((a, b) => (b.ts || 0) - (a.ts || 0)).slice(0, 7);
                list.innerHTML = items.map(n => {
                    const t = n.ts ? new Date(n.ts) : null;
                    const when = t ? (t.toDateString() === now.toDateString() ? hhmm(t) : t.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' })) : '';
                    return `<li><time>${when}</time><div><a class="hn-title" href="${safeUrl(n.url)}" target="_blank" rel="noopener noreferrer">${esc(n.title)}</a>${n.isNew ? ' <span class="new-pill">nova</span>' : ''}<div class="hn-meta">${esc(n.source)}</div></div></li>`;
                }).join('');
                // 3.8.2: B04 — sem conexão, avisar que não são notícias de agora (a aba Notícias já avisava, o Hoje não)
                const st = (typeof newsStale !== 'undefined') ? newsStale : null;
                if (st && st.from === 'ref') list.insertAdjacentHTML('afterbegin', '<li class="hoje-muted hn-stale" role="note">Sem conexão: mostrando matérias de referência, que não são de hoje.</li>');
                else if (st && st.from === 'saved' && st.at) list.insertAdjacentHTML('afterbegin', `<li class="hoje-muted hn-stale" role="note">${newsLoading ? 'Buscando as de agora. Enquanto isso,' : 'Sem conexão:'} estas são as últimas notícias recebidas, em ${esc(new Date(st.at).toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }))}.</li>`);
            }

            const gEl = document.getElementById('hoje-grimoire');
            if (gEl) {
                const txt = (document.getElementById('grimoire-notes')?.value || '').trim();
                const last = txt.split(/\n\s*\n/).filter(Boolean).pop() || '';
                gEl.textContent = last ? (last.length > 260 ? '…' + last.slice(-260) : last) : 'O grimório está vazio. Salve dossiês, boletins e fichas para retomar daqui.';
            }
            try { srsRenderHoje(); } catch (e) { console.warn('cartões na página Hoje:', e); }
            try { saberRender(); } catch (e) { console.warn('painel o que você sabe:', e); }
            try { numRegSummary(); } catch (e) { console.warn('lista de números:', e); }
        }

        let verbeteOffset = 0;
        async function loadVerbeteDoDia(step) {
            const el = document.getElementById('hoje-verbete');
            if (!el) return;
            verbeteOffset += step || 0;
            const now = new Date();
            const doy = Math.floor((now - new Date(now.getFullYear(), 0, 0)) / 86400000);
            const topic = VERBETES_DIA[(doy + verbeteOffset) % VERBETES_DIA.length];
            el.innerHTML = '<p class="hoje-muted">Abrindo a Wikipédia…</p>';
            const w = await wikiSummary(topic);
            if (!w) { el.innerHTML = '<p class="hoje-muted">Não foi possível abrir a Wikipédia agora. Tente "Outro verbete" quando estiver online.</p>'; return; }
            el.innerHTML = `${w.img ? `<img class="verbete-img" src="${safeUrl(w.img)}" alt="${esc(w.title)}" loading="lazy">` : ''}
                <div class="verbete-title">${esc(w.title)}</div>
                <p class="verbete-text">${esc(w.extract)}</p>
                <div class="flex flex-wrap gap-3 mt-2 text-sm">
                    <a href="${safeUrl(w.url)}" target="_blank" rel="noopener noreferrer" class="wiki-link">Ler na Wikipédia ↗</a>
                    <button class="wiki-link" onclick="verbeteToGrimoire()">Guardar no grimório</button>
                </div>
                <div style="clear:both"></div>`;
            el.dataset.title = w.title; el.dataset.extract = w.extract; el.dataset.url = w.url;
        }
        function verbeteToGrimoire() {
            const el = document.getElementById('hoje-verbete');
            const notes = document.getElementById('grimoire-notes');
            if (!el || !notes || !el.dataset.title) return;
            notes.value += `\n\n--- VERBETE: ${el.dataset.title} (Wikipédia) ---\n${el.dataset.extract}\n${el.dataset.url}\n`;
            saveGrimoireNotes();
            renderHoje();
            showToast(`Verbete "${el.dataset.title}" guardado no grimório.`);
        }

        async function loadOnThisDay() {
            const el = document.getElementById('hoje-otd');
            if (!el) return;
            const d = new Date();
            const mm = String(d.getMonth() + 1).padStart(2, '0'), dd = String(d.getDate()).padStart(2, '0');
            try {
                const r = await fetchPrazo(`https://api.wikimedia.org/feed/v1/wikipedia/pt/onthisday/events/${mm}/${dd}`);
                const j = await r.json();
                const evs = (j.events || []);
                const theme = /palestin|israel|gaza|cisjord|jerusal|árabe|arab|líban|egit|síria|jordân|iraqu|(?:^|[^a-zà-ÿ])irã(?![a-zà-ÿ])|otoman|isl[aã]|intifada|oriente médio|beirute|cairo|damasco|bagd|suez|sionis/i;
                const hits = evs.filter(e => theme.test(e.text));
                const chosen = (hits.length ? hits : evs).slice(0, 4);
                if (!chosen.length) throw new Error('vazio');
                el.innerHTML = (hits.length ? '' : '<li class="hoje-muted" style="display:block">Nada do tema nesta data; outros fatos de hoje na história:</li>') +
                    chosen.map(e => {
                        const p = e.pages && e.pages[0];
                        const url = p && p.content_urls && p.content_urls.desktop ? p.content_urls.desktop.page : '';
                        return `<li><span class="otd-y">${esc(e.year)}</span><span>${url ? `<a href="${safeUrl(url)}" target="_blank" rel="noopener noreferrer">${esc(e.text)}</a>` : esc(e.text)}</span></li>`;
                    }).join('');
            } catch (e) {
                el.innerHTML = '<li class="hoje-muted" style="display:block">Não foi possível consultar a Wikipédia agora.</li>';
            }
        }

        // ---------- Rótulos em CAIXA-ALTA → frase normal (mantém siglas e nomes próprios) ----------
        const CASE_KEEP = new Set('ONU OCHA CBS PIB NASA GIBS ENSO ONI ABNT APA IA EUA UE RDNA PCBS USGS SST HTML JSON TXT SOI MODIS UNOSAT UNRWA UNCTAD IMEC SIPRI FMS URL PDF DOI I II III IV V VI VII VIII IX X XI XXI ESLT LMT RTX PLTR CVX CAT AWS OLED URSS MAS PIBA BM NOAA CPC SHA SNAP UV GHRSST WMTS PT'.split(' '));
        const CASE_PROPER = {};
        ('Gaza Palestina Israel Cisjordânia Jerusalém Al-Quds Rafah Khan Younis Jabalia Netzarim Filadélfia Al-Mawasi Deir Al-Balah Ramallah Nablus Hebron Haifa Acre Al-Birwa Jericó Mar Morto Mediterrâneo Levante Oriente Médio Pacífico Niño Niña El Kurz Mészáros Harvey Roy Sara David Robert István Said Edward Darwish Mahmoud Kanafani Ghassan Ibn Sina Khaldun Avicena Al-Farabi Farabi Falsafa Weizman Loewenstein Foster Bellamy John Klein Naomi Marx Leviatã Tamar Marine Banco Mundial Time Machine Wayback Internet Archive Grimório Tarot Al-Mizan Al-Kimiya Kitab Muqaddimah Wertkritik Oslo Nakba Sumud Julha Vitor CrossRef OpenLibrary Open-Meteo Esri Naqab Beersheba Galileia Carmelo Sinai Egito Golfo Kuwait Líbano Síria Jordânia Jordão Allenby Qalandiya Erez Kerem Shalom Wadi Elbit Lockheed Martin Palantir Chevron Google Amazon Caterpillar Hyundai BlackRock Vanguard Nimbus Hermes Lavender Gospel Pegasus Adani Eni Ásia-África Europa-América Ásia África Europa América Área Big Tech Bolsa Paris Wikipédia Kurz/Mészáros Arcano Darwish/Kanafani Said/Darwish/Kanafani Sina/Khaldun Gaza/OM Leviatã/Tamar').split(' ').forEach(w => { CASE_PROPER[w.toLowerCase()] = w; });

        function toSentenceCase(txt) {
            let out = txt.replace(/[A-Za-zÀ-ÖØ-öø-ÿ][A-Za-zÀ-ÖØ-öø-ÿ'’\-\/]*/g, w => {
                if (CASE_KEEP.has(w)) return w;
                const lw = w.toLowerCase();
                if (CASE_PROPER[lw]) return CASE_PROPER[lw];
                // siglas compostas como "ONU/OCHA"
                if (w.includes('/') && w.split('/').every(p => CASE_KEEP.has(p) || CASE_PROPER[p.toLowerCase()])) return w.split('/').map(p => CASE_KEEP.has(p) ? p : CASE_PROPER[p.toLowerCase()]).join('/');
                return lw;
            });
            return out.replace(/^(\s*[^A-Za-zÀ-ÖØ-öø-ÿ]*)([a-zà-öø-ÿ])/, (m, pre, ch) => pre + ch.toUpperCase());
        }
        function caseFixNode(root) {
            if (!root || root.nodeType !== 1) return;
            const targets = root.matches && root.matches('.font-mono-custom, #modal-category') ? [root] : [];
            root.querySelectorAll && root.querySelectorAll('.font-mono-custom, #modal-category').forEach(el => targets.push(el));
            targets.forEach(el => {
                if (el.closest('.logo-title, #coord-display, textarea, script, style, .pt-map-label')) return;
                const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
                let n;
                while ((n = walker.nextNode())) {
                    const t = n.nodeValue;
                    const letters = t.replace(/[^A-Za-zÀ-ÖØ-öø-ÿ]/g, '');
                    if (letters.length < 4 || /[a-zà-öø-ÿ]/.test(letters)) continue;
                    n.nodeValue = toSentenceCase(t);
                }
            });
        }
        function caseFixInit() {
            if (document.body.classList.contains('witch-theme')) return;
            caseFixNode(document.body);
            let pending = new Set(), scheduled = false;
            const mo = new MutationObserver(muts => {
                if (document.body.classList.contains('witch-theme')) return;
                muts.forEach(m => {
                    if (m.type === 'childList') {
                        m.addedNodes.forEach(nd => pending.add(nd.nodeType === 1 ? nd : nd.parentElement));
                        if (m.target && m.target.nodeType === 1) pending.add(m.target);
                    }
                });
                if (!scheduled) {
                    scheduled = true;
                    requestAnimationFrame(() => {
                        scheduled = false;
                        const batch = [...pending]; pending = new Set();
                        mo.disconnect();
                        batch.forEach(el => {
                            if (!el || !el.isConnected) return;
                            const host = el.closest ? (el.closest('.font-mono-custom, #modal-category') || el) : el;
                            caseFixNode(host);
                        });
                        mo.observe(document.body, { childList: true, subtree: true });
                    });
                }
            });
            mo.observe(document.body, { childList: true, subtree: true });
        }

        // Imagens que não carregam viram um quadro neutro (em vez do ícone quebrado)
        window.addEventListener('error', ev => {
            const img = ev.target;
            if (!img || img.tagName !== 'IMG') return;
            if (img.closest && img.closest('.leaflet-container')) { img.style.visibility = 'hidden'; return; }
            const tries = Number(img.dataset.tries || 0) + 1;
            img.dataset.tries = tries;
            if (img.dataset.proprio !== undefined) return;   // 4.9.0: foto que tem o próprio aviso de erro
            if (!img.getAttribute('onerror') || tries >= 2) { if (img.src !== NO_IMAGE_SVG) img.src = NO_IMAGE_SVG; }
        }, true);

