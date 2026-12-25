// Al-Mizan: tarot, biblioteca e grimório.
// Parte 7 de 18. As partes carregam em ordem pelo index.html e dividem as mesmas variáveis globais.
        // =====================================================================
        // 11. TAROT ACADÊMICO DINÂMICO, BIBLIOTECA PROFUNDA E GRIMÓRIO (ABA 6)
        // =====================================================================
        const tarotFlippedState = {};
        let cardQuestionIndex = TAROT_CARDS_DB.map(() => 0);

        function renderTarotCards() {
            const grid = document.getElementById('tarot-cards-grid');
            if (!grid) return;
            grid.innerHTML = TAROT_CARDS_DB.map((c, idx) => {
                const qIdx = cardQuestionIndex[idx] % c.qPool.length;
                const qa = c.qPool[qIdx];
                const flipped = !!tarotFlippedState[idx];
                const numeral = c.arcano.replace(/^ARCANO\s+/i, '');
                return `
                    <div id="tarot-${idx}" class="tarot-flip ${flipped ? 'is-flipped' : ''}" role="button" tabindex="0" aria-pressed="${flipped}" aria-label="Arcano ${numeral}: ${esc(c.title)}" onclick="flipTarotCard(${idx})" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();flipTarotCard(${idx});}">
                        <div class="tarot-inner">
                            <div class="tarot-face tarot-front">
                                <div class="tarot-numeral">${numeral}</div>
                                <div class="tarot-name">${esc(c.title)}</div>
                                <p class="tarot-q">${esc(qa.q)}</p>
                                <div class="tarot-hint">pergunta ${qIdx + 1} de ${c.qPool.length} · toque para virar</div>
                            </div>
                            <div class="tarot-face tarot-back">
                                <div class="tarot-numeral">${numeral}</div>
                                <div class="tarot-name">Resposta</div>
                                <p class="tarot-a">${esc(qa.a)}</p>
                                <div class="tarot-hint">toque para voltar</div>
                            </div>
                        </div>
                    </div>`;
            }).join('');
        }

        function flipTarotCard(idx) {
            tarotFlippedState[idx] = !tarotFlippedState[idx];
            const el = document.getElementById('tarot-' + idx);
            if (!el) return;
            el.classList.toggle('is-flipped', tarotFlippedState[idx]);
            el.setAttribute('aria-pressed', String(tarotFlippedState[idx]));
        }

        function shuffleTarotQuestions() {
            currentTarotRound++;
            cardQuestionIndex = TAROT_CARDS_DB.map((c, idx) => (cardQuestionIndex[idx] + 1) % c.qPool.length);
            for (let k in tarotFlippedState) tarotFlippedState[k] = false;
            renderTarotCards();
            const badge = document.getElementById('tarot-pool-badge');
            if (badge) {
                badge.textContent = `Rodada ${(currentTarotRound % 4) + 1} de 4`;
            }
            showToast("Novas perguntas acadêmicas sorteadas nas 10 cartas do Tarot!");
        }

        // 3.8.1: só as obras fixas do site podem ter HTML (itálico, links). Obras vindas da OpenLibrary
        // ou de um backup são escapadas: o texto aparece como texto e nunca vira código na página.
        const SITE_CITES = new WeakSet(CITATIONS_LIBRARY_DB);
        function citeHtml(c, field) { const v = c[field]; return SITE_CITES.has(c) ? (v === null || v === undefined ? '' : String(v)) : esc(v); }
        function citeUrl(c) { return SITE_CITES.has(c) ? c.url : safeUrl(c.url); }

        function renderCitationsLibrary() {
            const listEl = document.getElementById('citations-library-list');
            const filterVal = (document.getElementById('citation-filter-input')?.value || '').toLowerCase();
            if (!listEl) return;
            const filtered = CITATIONS_LIBRARY_DB.map((c, originalIdx) => ({ ...c, originalIdx })).filter(c =>
                [c.author, c.title, c.excerpt, c.context].some(v => (v || '').toLowerCase().includes(filterVal)));
            if (!filtered.length) { listEl.innerHTML = '<p class="grim-hint">Nenhuma obra com esse filtro. Use a busca ao lado para gerar a referência de outro livro.</p>'; return; }
            listEl.innerHTML = filtered.map(f => { const c = CITATIONS_LIBRARY_DB[f.originalIdx]; const h = k => citeHtml(c, k); return `
                <article class="book-card">
                    <div class="bc-author">${h('author')} <span>${h('year')}</span></div>
                    <div class="bc-title">${esc(c.title)}</div>
                    <div>${refBadge(c)}</div>
                    ${c.context ? `<p class="bc-ctx">${h('context')}</p>` : ''}
                    <details>
                        <summary>Capítulos, trechos e referência</summary>
                        <div class="bc-more">
                            ${c.chapters ? `<p><b>Estrutura.</b> ${h('chapters')}</p>` : ''}
                            ${c.excerpt ? `<div><span class="data-badge db-verify">paráfrase ou tradução livre, confira a página antes de citar</span></div><blockquote>${h('excerpt')}</blockquote>` : ''}
                            <div class="bc-ref"><span>ABNT</span><div>${h('abnt')}</div><button onclick="grimCopyText(this)">Copiar</button></div>
                            ${c.apa ? `<div class="bc-ref"><span>APA</span><div>${h('apa')}</div><button onclick="grimCopyText(this)">Copiar</button></div>` : ''}
                        </div>
                    </details>
                    <div class="bc-actions">
                        <button class="bc-keep" onclick="addCitationObjToGrimoire(${f.originalIdx})">Guardar no caderno</button>
                        <button onclick="openBookDeepDossier(${f.originalIdx})">Ficha completa</button>
                        <a href="${citeUrl(c)}" target="_blank" rel="noopener noreferrer">Ver a obra</a>
                    </div>
                </article>`; }).join('');
        }

        function openBookDeepDossier(idx) {
            const c = CITATIONS_LIBRARY_DB[idx];
            if (!c) return;
            const h = k => citeHtml(c, k), trusted = SITE_CITES.has(c);
            const extraQuotesHtml = (Array.isArray(c.extraExcerpts) && c.extraExcerpts.length)
                ? c.extraExcerpts.map(q => `<blockquote class="border-l-2 border-pink-400 pl-3 py-1 italic text-purple-200 my-2">${trusted ? q : esc(q)}</blockquote>`).join('')
                : '';
            const htmlBody = `
                <div class="space-y-3">
                    <div class="witch-panel p-3">
                        <div class="text-xs font-mono-custom text-gold font-bold">1. CONTEXTO HISTÓRICO E EPISTEMOLÓGICO DA OBRA</div>
                        <p class="text-xs text-gray-200 mt-1 leading-relaxed">${h('context') || 'Obra de referência fundamental nos estudos críticos.'}</p>
                    </div>
                    <div class="witch-panel p-3">
                        <div class="text-xs font-mono-custom text-acid font-bold">2. ESTRUTURA DE CAPÍTULOS E TESES CENTRAIS</div>
                        <p class="text-xs text-gray-200 mt-1 leading-relaxed">${h('chapters') || 'Texto integral estruturado.'}</p>
                    </div>
                    <div class="witch-panel p-3">
                        <div class="text-xs font-mono-custom text-pixie font-bold">3. TRECHOS E SÍNTESES — CONFERIR NO ORIGINAL ANTES DE CITAR ENTRE ASPAS</div>
                        ${c.excerpt ? `<blockquote class="border-l-2 border-green-400 pl-3 py-1 italic text-white my-2">${h('excerpt')}</blockquote>` : '<p class="text-xs text-gray-300">Sem trechos cadastrados.</p>'}
                        ${extraQuotesHtml}
                    </div>
                    <div class="witch-panel p-3">
                        <div class="text-xs font-mono-custom text-blue-300 font-bold">4. APLICAÇÃO DIRETA À GEOGRAFIA DA PALESTINA E CRÍTICA DO VALOR</div>
                        <p class="text-xs text-gray-200 mt-1 leading-relaxed">${h('application') || 'Aplicação direta aos estudos da questão palestina.'}</p>
                    </div>
                    <div class="witch-card p-3 font-mono-custom text-xs space-y-1 border border-purple-700">
                        <div>${refBadge(c)}</div>
                        <div><strong class="text-acid">Referência ABNT:</strong> ${h('abnt')}</div>
                        <div><strong class="text-gold">Referência APA:</strong> ${h('apa')}</div>
                    </div>
                </div>
            `;
            openDeepDiveModal(`FICHA BIBLIOGRÁFICA COMPLETA (${c.year})`, `${c.author} — ${c.title}`, c.abnt, htmlBody, citeUrl(c));
        }

        function addCitationObjToGrimoire(idx) {
            const c = CITATIONS_LIBRARY_DB[idx];
            if (!c) return;
            const notes = document.getElementById('grimoire-notes');
            const extras = (c.extraExcerpts || []).join('\n');
            notes.value += `\n\n=== FICHA DE OBRA: ${c.author} (${c.year}) — ${c.title} ===\n• Contexto: ${c.context || ''}\n• Capítulos: ${c.chapters || ''}\n• Aplicação Geográfica/Crítica: ${c.application || ''}\n• Trechos/sínteses (conferir no original antes de citar):\n${c.excerpt}\n${extras}\n• ABNT: ${c.abnt}\n• APA: ${c.apa || ''}\n• Link: ${c.url}\n`;
            saveGrimoireNotes();
            showToast(`Ficha completa de ${c.author} adicionada ao Grimório!`);
        }

        function addCitationTextToGrimoire(abntStr) {
            const notes = document.getElementById('grimoire-notes');
            notes.value += `\n\n=== Referência ===\n• ABNT: ${abntStr}\n`;
            saveGrimoireNotes();
            showToast("Referência ABNT adicionada ao Grimório!");
        }

        let customCitations = readJSON('almizan_custom_citations_v9', [], 'arr').filter(c => c && typeof c === 'object' && !Array.isArray(c));
        function saveCustomCitations() { SafeStorage.set('almizan_custom_citations_v9', JSON.stringify(customCitations)); }

        function abntName(full) {
            const parts = String(full || '').trim().split(/\s+/).filter(Boolean);
            if (!parts.length) return 'AUTOR NÃO INFORMADO';
            if (parts.length === 1) return parts[0].toUpperCase();
            const last = parts.pop();
            return `${last.toUpperCase()}, ${parts.join(' ')}`;
        }

        async function searchOpenLibraryCitation() {
            const q = document.getElementById('openlib-search-input').value.trim();
            if (!q) return;
            showToast(`Buscando "${q}" na OpenLibrary...`);
            try {
                const res = await fetch(`https://openlibrary.org/search.json?q=${encodeURIComponent(q)}&limit=1&fields=key,title,subtitle,author_name,first_publish_year,publisher,publish_place`);
                const data = await res.json();
                if (!data.docs || !data.docs.length) { showToast('Nenhuma obra encontrada.'); return; }
                const b = data.docs[0];
                const authorFull = (b.author_name && b.author_name[0]) || '';
                const year = b.first_publish_year || 's.d.';
                const publisher = (b.publisher && b.publisher[0]) || '[s. n.]';
                const place = (b.publish_place && b.publish_place[0]) || '[S. l.]';
                const title = b.subtitle ? `${b.title}: ${b.subtitle}` : b.title;
                const workUrl = b.key ? `https://openlibrary.org${b.key}` : 'https://openlibrary.org';
                const entry = {
                    author: abntName(authorFull),
                    title: title,
                    year: String(year),
                    abnt: `${abntName(authorFull)}. ${title}. ${place}: ${publisher}, ${year}.`,
                    apa: `${authorFull} (${year}). ${title}. ${publisher}.`,
                    excerpt: '',
                    context: 'Metadados automáticos da OpenLibrary: o ano é o da 1ª publicação e a editora/local podem ser de outra edição. Confira na edição que você leu antes de usar.',
                    refStatus: 'auto',
                    url: workUrl
                };
                customCitations.unshift(entry);
                saveCustomCitations();
                CITATIONS_LIBRARY_DB.unshift(entry);
                renderCitationsLibrary();
                showToast('Referência gerada no topo da lista (confira a edição).');
            } catch (e) {
                showToast("Não foi possível consultar a OpenLibrary neste momento.");
            }
        }

        // =====================================================================
        // GRIMÓRIO: CADERNO DE FICHAMENTOS (v13)
        // O texto continua sendo um único documento (compatível com tudo que
        // "envia para o grimório"); o caderno lê os títulos e monta o sumário.
        // =====================================================================
        const GRIM_KEY = 'almizan_grimoire_notes_v6';
        const GRIM_VERS_KEY = 'almizan_grimoire_versions_v13';
        const GRIM_PREF_KEY = 'almizan_grimoire_prefs_v13';
        const GRIM = { mode: 'write', query: '', tag: '', sections: [], outlineTimer: null, verTimer: null, lastSaved: null, prefs: { size: 18 }, loaded: false };
        try { Object.assign(GRIM.prefs, JSON.parse(SafeStorage.get(GRIM_PREF_KEY) || '{}')); } catch (e) {}

        const GRIM_DEFAULT_TEXT = `# Grimório de pesquisa: geografia, crise do capital e pensamento árabe

=== Crítica do valor e economia política ===
• Robert Kurz (O Colapso da Modernização): crise do valor e pessoas que o capital já não consegue explorar.
• István Mészáros (Para Além do Capital): produção destrutiva e complexo industrial-militar.
• David Harvey (acumulação por espoliação) e Sara Roy (des-desenvolvimento de Gaza).
#kurz #meszaros #gaza

=== Falsafa e literatura árabe ===
• Ibn Sina / Avicena (séc. X–XI): distinção entre essência (mahiyya) e existência (wujud); o argumento do "homem voador".
• Ibn Khaldun (Al-Muqaddimah, 1377): ciência da sociedade ('ilm al-'umran) e a dialética badawa × hadara. Cuidado para não projetar categorias capitalistas modernas sobre os ofícios (sina'a) do século XIV.
• Edward Said (geografia imaginativa), Mahmoud Darwish (Al-Birwa) e Ghassan Kanafani (Retorno a Haifa; Homens ao Sol).
#falsafa #said #darwish`;

        const GRIM_KINDS = [
            { k: 'obra', label: 'Obra', re: /ficha de obra|refer[eê]ncia|abnt/i },
            { k: 'dossie', label: 'Dossiê', re: /fichamento cartogr|dossi[eê]/i },
            { k: 'terra', label: 'Território', re: /territ[oó]rio no tempo/i },
            { k: 'clima', label: 'Clima', re: /boletim|clim[aá]/i },
            { k: 'eco', label: 'Economia', re: /raio-x|econom|infla/i },
            { k: 'verbete', label: 'Verbete', re: /verbete|wikip/i },
            { k: 'noticia', label: 'Notícia', re: /not[ií]cia|reportagem|mat[eé]ria/i }
        ];

        function grimEl() { return document.getElementById('grimoire-notes'); }
        function grimText() { const n = grimEl(); return n ? n.value : ''; }

        function grimPrettyTitle(t) {
            t = String(t || '').trim().replace(/^[#=\-\s]+|[=\-\s]+$/g, '');
            const letters = t.replace(/[^A-Za-zÀ-ÖØ-öø-ÿ]/g, '');
            const isCaps = x => { const l = x.replace(/[^A-Za-zÀ-ÖØ-öø-ÿ]/g, ''); return l.length >= 4 && !/[a-zà-öø-ÿ]/.test(l); };
            if (typeof toSentenceCase === 'function') {
                if (isCaps(t)) t = toSentenceCase(t);
                else { const i = t.indexOf(':'); if (i > 3 && isCaps(t.slice(0, i))) t = toSentenceCase(t.slice(0, i)) + t.slice(i); }
            }
            t = t.replace(/(^|\s)(Áreas?|áreas?)\s+([abc])\b/g, (m, sp, w, l) => `${sp}${w} ${l.toUpperCase()}`)
                 .replace(/\b([abc]) e ([abc])\b/g, (m, x, y) => `${x.toUpperCase()} e ${y.toUpperCase()}`)
                 .replace(/\bwest bank\b/gi, 'West Bank');
            return t || 'Sem título';
        }

        // Divide o texto em fichas a partir de "=== título ===", "--- título ---" ou "# título"
        function grimParse(text) {
            const lines = text.split('\n');
            const out = [];
            let cur = null, pos = 0;
            const push = () => { if (cur) { cur.end = pos; cur.body = text.slice(cur.bodyStart, cur.end).replace(/\s+$/, ''); out.push(cur); } };
            lines.forEach((line, i) => {
                let m, title = null, level = 2;
                if ((m = line.match(/^\s*={3,}\s*(.+?)\s*={3,}\s*$/))) title = m[1];
                else if ((m = line.match(/^\s*-{3,}\s*(.+?)\s*-{3,}\s*$/))) title = m[1];
                else if ((m = line.match(/^(#{1,3})\s+(.+)$/))) { title = m[2]; level = m[1].length; }
                if (title !== null) {
                    push();
                    cur = { title: grimPrettyTitle(title), raw: title, level, start: pos, bodyStart: pos + line.length + 1 };
                } else if (!cur && line.trim() && !/^\s*[=\-]{5,}\s*$/.test(line)) {
                    cur = { title: 'Abertura', raw: '', level: 2, start: pos, bodyStart: pos };
                }
                pos += line.length + 1;
            });
            pos = text.length;
            push();
            out.forEach(s => {
                const hay = s.raw + ' ' + s.body.slice(0, 300);
                const kind = GRIM_KINDS.find(k => k.re.test(s.raw)) || GRIM_KINDS.find(k => k.re.test(hay) && k.k === 'obra' && /abnt/i.test(s.body)) || { k: 'nota', label: 'Nota' };
                s.kind = kind.k; s.kindLabel = kind.label;
                s.words = (s.body.match(/[\p{L}\d]+/gu) || []).length;
                s.tags = [...new Set((s.body.match(/(?:^|\s)#([\p{L}\d_\-]{2,})/gu) || []).map(t => t.trim().slice(1).toLowerCase()))];
            });
            return out;
        }

        function grimMatches(s) {
            if (GRIM.tag && !s.tags.includes(GRIM.tag)) return false;
            if (GRIM.query) {
                const q = GRIM.query.toLowerCase();
                return (s.title + '\n' + s.body).toLowerCase().includes(q);
            }
            return true;
        }

        function grimRefresh() {
            const text = grimText();
            GRIM.sections = grimParse(text);
            grimRenderOutline();
            grimRenderTags();
            grimRenderStats();
            if (GRIM.mode === 'read') grimRenderRead();
        }

        function grimRenderOutline() {
            const ul = document.getElementById('grim-outline');
            if (!ul) return;
            const list = GRIM.sections.map((s, i) => ({ s, i })).filter(o => grimMatches(o.s));
            if (!GRIM.sections.length) { ul.innerHTML = '<li class="grim-empty">O caderno está vazio. Crie uma ficha ou envie algo de outra aba.</li>'; return; }
            if (!list.length) { ul.innerHTML = '<li class="grim-empty">Nenhuma ficha com esse filtro.</li>'; return; }
            ul.innerHTML = list.map(({ s, i }) => `
                <li><button class="grim-toc-item k-${s.kind}${s.level === 1 ? ' is-top' : ''}" onclick="grimGoTo(${i})" title="Ir para esta ficha">
                    <span class="grim-toc-title">${esc(s.title)}</span>
                    <span class="grim-toc-meta">${s.kindLabel}, ${s.words} palavras</span>
                </button></li>`).join('');
        }

        function grimRenderTags() {
            const box = document.getElementById('grim-tags');
            if (!box) return;
            const counts = {};
            GRIM.sections.forEach(s => s.tags.forEach(t => { counts[t] = (counts[t] || 0) + 1; }));
            const tags = Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 24);
            box.innerHTML = tags.length
                ? tags.map(([t, n]) => `<button class="grim-tag${GRIM.tag === t ? ' is-on' : ''}" onclick="grimSetTag(${jsq(t)})">#${esc(t)} <span>${n}</span></button>`).join('')
                : '<span class="grim-hint">Escreva #tema numa ficha (ex.: #kurz, #nakba) para filtrar por assunto.</span>';
        }

        function grimRenderStats() {
            const el = document.getElementById('grim-stats');
            if (!el) return;
            const words = (grimText().match(/[\p{L}\d]+/gu) || []).length;
            const fichas = GRIM.sections.filter(s => s.title !== 'Abertura').length;
            const mins = Math.max(1, Math.round(words / 200));
            const when = GRIM.lastSaved ? `salvo às ${GRIM.lastSaved.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}` : 'salvo neste navegador';
            el.textContent = `${fichas} fichas, ${words.toLocaleString('pt-BR')} palavras, cerca de ${mins} min de leitura. ${when[0].toUpperCase() + when.slice(1)}.`;
            const st = document.getElementById('grimoire-save-status');
            if (st) st.textContent = when[0].toUpperCase() + when.slice(1);
        }

        // ----- modo leitura -----
        function grimInline(str) {
            let h = esc(str);
            h = h.replace(/(https?:\/\/[^\s<]+[^\s<.,;:)])/g, u => `<a href="${u}" target="_blank" rel="noopener noreferrer">${u.length > 60 ? u.slice(0, 57) + '…' : u}</a>`);
            h = h.replace(/(^|\s)#([\p{L}\d_\-]{2,})/gu, (m, sp, t) => `${sp}<button class="grim-tag grim-tag-inline" onclick="grimSetTag('${t.toLowerCase()}')">#${t}</button>`);
            h = h.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>').replace(/(^|[\s(])_([^_]+)_/g, '$1<em>$2</em>');
            if (GRIM.query && GRIM.query.length > 1) {
                const q = GRIM.query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
                h = h.replace(new RegExp(`(?![^<]*>)(${esc(q)})`, 'gi'), '<mark>$1</mark>');
            }
            return h;
        }

        function grimBodyHtml(body) {
            const lines = body.split('\n');
            let html = '', list = false, para = [];
            const flushP = () => { if (para.length) { html += `<p>${para.map(grimInline).join('<br>')}</p>`; para = []; } };
            const closeL = () => { if (list) { html += '</ul>'; list = false; } };
            lines.forEach(raw => {
                const line = raw.replace(/\s+$/, '');
                if (/^\s*[=\-]{5,}\s*$/.test(line)) { flushP(); closeL(); return; }
                if (!line.trim()) { flushP(); closeL(); return; }
                let m;
                if ((m = line.match(/^\s*(?:•\s*)?(?:Referência\s+)?(ABNT|APA)\s*:\s*(.+)$/i))) {
                    flushP(); closeL();
                    html += `<div class="grim-ref"><span>${m[1].toUpperCase()}</span><div>${grimInline(m[2])}</div><button onclick="grimCopyText(this)" title="Copiar referência">Copiar</button></div>`;
                } else if ((m = line.match(/^\s*>\s?(.*)$/))) {
                    flushP(); closeL();
                    html += `<blockquote>${grimInline(m[1])}</blockquote>`;
                } else if ((m = line.match(/^\s*(?:[•\-\*]|\d+[.)])\s+(.*)$/))) {
                    flushP();
                    if (!list) { html += '<ul>'; list = true; }
                    const lab = m[1].match(/^([^:()]{2,32}):\s+(.*)$/);
                    html += lab ? `<li><span class="grim-lab">${esc(lab[1])}:</span> ${grimInline(lab[2])}</li>` : `<li>${grimInline(m[1])}</li>`;
                } else {
                    closeL();
                    para.push(line.trim());
                }
            });
            flushP(); closeL();
            return html || '<p class="grim-hint">Ficha vazia.</p>';
        }

        function grimRenderRead() {
            const box = document.getElementById('grim-read');
            if (!box) return;
            const list = GRIM.sections.map((s, i) => ({ s, i })).filter(o => grimMatches(o.s));
            if (!list.length) { box.innerHTML = `<p class="grim-hint">${GRIM.sections.length ? 'Nenhuma ficha com esse filtro.' : 'O caderno está vazio.'}</p>`; return; }
            box.innerHTML = list.map(({ s, i }) => `
                <article class="grim-entry k-${s.kind}" id="grim-entry-${i}">
                    <header>
                        <span class="grim-kind">${s.kindLabel}</span>
                        ${s.level === 1 ? `<h2>${esc(s.title)}</h2>` : `<h3>${esc(s.title)}</h3>`}
                        <div class="grim-entry-actions">
                            <button onclick="grimEditAt(${i})">Editar</button>
                            <button onclick="grimCopySection(${i})">Copiar</button>
                        </div>
                    </header>
                    ${grimBodyHtml(s.body)}
                </article>`).join('');
        }

        // ----- navegação -----
        function grimScrollTextareaTo(pos) {
            const ta = grimEl();
            if (!ta) return;
            const mirror = document.createElement('div');
            const cs = getComputedStyle(ta);
            ['fontFamily', 'fontSize', 'lineHeight', 'letterSpacing', 'paddingLeft', 'paddingRight', 'paddingTop', 'borderLeftWidth', 'borderRightWidth', 'boxSizing'].forEach(p => mirror.style[p] = cs[p]);
            mirror.style.cssText += `position:absolute;visibility:hidden;white-space:pre-wrap;word-wrap:break-word;overflow-wrap:break-word;width:${ta.clientWidth}px;top:0;left:-9999px;`;
            mirror.textContent = ta.value.slice(0, pos) || '.';
            document.body.appendChild(mirror);
            const y = mirror.scrollHeight;
            mirror.remove();
            ta.scrollTop = Math.max(0, y - parseFloat(cs.lineHeight || 28) * 2);
        }

        function grimEditAt(i) {
            const s = GRIM.sections[i];
            if (!s) return;
            grimSetMode('write');
            const ta = grimEl();
            ta.focus({ preventScroll: true });
            ta.setSelectionRange(s.bodyStart, s.bodyStart);
            grimScrollTextareaTo(s.start);
            const page = document.getElementById('grim-page');
            if (page && page.getBoundingClientRect().top < 0) page.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }

        function grimGoTo(i) {
            if (GRIM.mode === 'read') {
                const el = document.getElementById('grim-entry-' + i);
                if (el) { el.scrollIntoView({ behavior: 'smooth', block: 'start' }); el.classList.add('is-flash'); setTimeout(() => el.classList.remove('is-flash'), 1200); }
            } else grimEditAt(i);
            document.getElementById('grim-book')?.classList.remove('toc-open');
        }

        function grimSetMode(mode) {
            GRIM.mode = mode;
            const book = document.getElementById('grim-book');
            if (book) book.dataset.mode = mode;
            document.querySelectorAll('.grim-mode-btn').forEach(b => { const on = b.dataset.mode === mode; b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', on); });
            if (mode === 'read') grimRenderRead();
        }

        function grimSearch(v) {
            GRIM.query = (v || '').trim();
            grimRenderOutline();
            if (GRIM.query && GRIM.mode === 'write') grimSetMode('read');
            else if (GRIM.mode === 'read') grimRenderRead();
        }

        function grimSetTag(t) {
            GRIM.tag = GRIM.tag === t ? '' : t;
            grimRenderTags(); grimRenderOutline();
            if (GRIM.tag) grimSetMode('read'); else if (GRIM.mode === 'read') grimRenderRead();
            const chip = document.getElementById('grim-filter-chip');
            if (chip) { chip.hidden = !GRIM.tag; chip.innerHTML = GRIM.tag ? `Mostrando só #${esc(GRIM.tag)} <button onclick="grimSetTag(${jsq(GRIM.tag)})">limpar</button>` : ''; }
        }

        // ----- escrita -----
        function grimInsert(kind) {
            const ta = grimEl();
            if (!ta) return;
            grimSetMode('write');
            const today = new Date().toLocaleDateString('pt-BR', { day: '2-digit', month: 'short', year: 'numeric' });
            const start = ta.selectionStart ?? ta.value.length, end = ta.selectionEnd ?? start;
            const sel = ta.value.slice(start, end);
            const atLineStart = start === 0 || ta.value[start - 1] === '\n';
            const nl = atLineStart ? '' : '\n';
            let snippet = '', selFrom = 0, selTo = 0;
            if (kind === 'ficha') {
                const base = ta.value.replace(/\s+$/, '');
                const title = 'Título da ficha';
                const block = `\n\n=== ${title} ===\n• Obra / fonte: \n• Ideia central: \n• Trecho (com página): \n• Minha leitura: \n${today}  #`;
                ta.value = base + block + '\n';
                const tpos = base.length + 6;
                grimAfterEdit();
                ta.focus(); ta.setSelectionRange(tpos, tpos + title.length);
                grimScrollTextareaTo(tpos);
                return;
            }
            if (kind === 'titulo') { snippet = `${nl}\n=== ${sel || 'Novo título'} ===\n`; selFrom = nl.length + 5; selTo = selFrom + (sel || 'Novo título').length; }
            if (kind === 'citacao') { snippet = `${nl}> ${sel || 'trecho citado (autor, ano, p. 00)'}\n`; selFrom = nl.length + 2; selTo = selFrom + (sel || 'trecho citado (autor, ano, p. 00)').length; }
            if (kind === 'lista') { const items = (sel || 'item').split('\n').map(l => `• ${l.replace(/^\s*[•\-]\s*/, '')}`).join('\n'); snippet = `${nl}${items}\n`; selFrom = nl.length + 2; selTo = snippet.length - 1; }
            if (kind === 'data') { snippet = today; selFrom = selTo = snippet.length; }
            if (kind === 'destaque') { snippet = `**${sel || 'destaque'}**`; selFrom = 2; selTo = snippet.length - 2; }
            ta.setRangeText(snippet, start, end, 'end');
            ta.focus();
            ta.setSelectionRange(start + selFrom, start + selTo);
            grimAfterEdit();
        }

        function grimAfterEdit() {
            // 3.8.1: enquanto o caderno não abriu com o texto salvo, nada no campo é gravado,
            // para um campo vazio nunca apagar o grimório.
            if (!GRIM.loaded) {
                // segura a caixa de aviso, para o "adicionado ao grimório" de quem chamou não aparecer por cima
                showToast('O caderno ainda não abriu direito e nada foi salvo. Recarregue a página antes de escrever.', 3500);
                return;
            }
            // 4.0.0: outra aba do navegador pode ter gravado neste meio-tempo; o texto dela vai para Versões antes
            let disco = null; try { disco = localStorage.getItem(GRIM_KEY); } catch (e) {}
            const agora = grimText();
            if (disco !== null && GRIM.visto !== undefined && disco !== GRIM.visto && disco !== agora) {
                const vers = grimGetVersions();
                if (!vers.some(v => v.text === disco)) { vers.unshift({ t: Date.now(), text: disco, words: (disco.match(/[\p{L}\d]+/gu) || []).length }); SafeStorage.set(GRIM_VERS_KEY, JSON.stringify(grimPruneVersions(vers))); }
                showToast('Você escreveu no grimório em outra aba. Aquele texto foi guardado em Versões.', 4500);
            }
            SafeStorage.set(GRIM_KEY, agora); GRIM.visto = agora;
            askPersistentStorage();
            GRIM.lastSaved = new Date();
            clearTimeout(GRIM.outlineTimer);
            GRIM.outlineTimer = setTimeout(grimRefresh, 350);
            clearTimeout(GRIM.verTimer);
            GRIM.verTimer = setTimeout(grimSnapshot, 20000);
            grimRenderStats();
        }

        function grimKeydown(ev) {
            const ta = ev.target;
            if (ev.key === 'Enter' && !ev.shiftKey && !ev.ctrlKey && !ev.metaKey) {
                const ls = ta.value.lastIndexOf('\n', ta.selectionStart - 1) + 1;
                const line = ta.value.slice(ls, ta.selectionStart);
                const m = line.match(/^(\s*)(•|-|>)\s(.*)$/);
                if (m) {
                    ev.preventDefault();
                    if (!m[3].trim()) { ta.setRangeText('', ls, ta.selectionStart, 'end'); }
                    else ta.setRangeText(`\n${m[1]}${m[2]} `, ta.selectionStart, ta.selectionEnd, 'end');
                    grimAfterEdit();
                }
            }
            if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === 'b') { ev.preventDefault(); grimInsert('destaque'); }
            if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === 's') { ev.preventDefault(); grimSnapshot(true); }
        }

        function grimFont(delta) {
            GRIM.prefs.size = Math.min(24, Math.max(14, (GRIM.prefs.size || 18) + delta));
            SafeStorage.set(GRIM_PREF_KEY, JSON.stringify(GRIM.prefs));
            document.getElementById('grim-book')?.style.setProperty('--grim-size', GRIM.prefs.size + 'px');
        }

        function grimToggleFocus(force) {
            const book = document.getElementById('grim-book');
            if (!book) return;
            const on = typeof force === 'boolean' ? force : !book.classList.contains('is-focus');
            book.classList.toggle('is-focus', on);
            document.body.classList.toggle('grim-focus-lock', on);
            const b = document.getElementById('grim-focus-btn');
            if (b) b.textContent = on ? 'Sair da tela cheia' : 'Tela cheia';
            if (on && GRIM.mode === 'write') grimEl()?.focus();
        }

        function grimToggleMenu(id) {
            document.querySelectorAll('.grim-pop').forEach(p => { if (p.id !== id) p.hidden = true; });
            const p = document.getElementById(id);
            if (!p) return;
            p.hidden = !p.hidden;
            if (id === 'grim-versions' && !p.hidden) grimRenderVersions();
        }

        // ----- versões -----
        function grimGetVersions() { return readJSON(GRIM_VERS_KEY, [], 'arr').filter(v => v && typeof v.t === 'number' && typeof v.text === 'string'); }
        // 3.4.2: antes guardava 15 cópias inteiras seguidas. Agora: as 5 mais novas e, além delas,
        // a mais nova de cada semana das últimas 12 semanas (no máximo 17 cópias, cobrindo 3 meses).
        function grimPruneVersions(vers) {
            const WEEK = 7 * 24 * 60 * 60 * 1000;
            const sorted = vers.filter(v => v && typeof v.t === 'number').sort((a, b) => b.t - a.t);
            const keep = sorted.slice(0, 5);
            const weeks = new Set();
            const now = Date.now();
            sorted.slice(5).forEach(v => {
                const w = Math.floor((now - v.t) / WEEK);
                if (w < 12 && !weeks.has(w)) { weeks.add(w); keep.push(v); }
            });
            return keep;
        }
        function grimSnapshot(manual) {
            if (!GRIM.loaded) return;
            const text = grimText();
            const vers = grimGetVersions();
            const last = vers[0];
            if (last && last.text === text) { if (manual) showToast('Nada mudou desde a última versão.'); return; }
            if (!manual && last && Date.now() - last.t < 15 * 60 * 1000) return;
            vers.unshift({ t: Date.now(), text, words: (text.match(/[\p{L}\d]+/gu) || []).length });
            SafeStorage.set(GRIM_VERS_KEY, JSON.stringify(grimPruneVersions(vers)));
            if (manual) showToast('Versão do caderno guardada.');
        }
        function grimRenderVersions() {
            const box = document.getElementById('grim-versions-list');
            if (!box) return;
            const vers = grimGetVersions();
            box.innerHTML = vers.length ? vers.map((v, i) => `
                <li><span>${new Date(v.t).toLocaleString('pt-BR', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' })}<small>${Number(v.words) || 0} palavras</small></span>
                <button onclick="grimRestore(${i})">Restaurar</button></li>`).join('')
                : '<li class="grim-hint">Ainda não há versões. Elas são guardadas sozinhas a cada 15 min de escrita, ou com Ctrl+S.</li>';
        }
        function grimRestore(i) {
            const v = grimGetVersions()[i];
            if (!v) return;
            if (!confirm(`Restaurar a versão de ${new Date(v.t).toLocaleString('pt-BR')}?\n\nO texto atual vira uma versão antes, então dá para voltar.`)) return;
            grimSnapshot(true);
            grimEl().value = v.text;
            grimAfterEdit(); grimRefresh();
            grimToggleMenu('grim-versions');
            showToast('Versão restaurada.');
        }

        // ----- copiar / exportar -----
        function grimClip(text, msg) {
            const done = () => showToast(msg);
            if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(done).catch(() => fallback());
            else fallback();
            function fallback() { const t = document.createElement('textarea'); t.value = text; document.body.appendChild(t); t.select(); document.execCommand('copy'); t.remove(); done(); }
        }
        function grimCopyText(btn) { grimClip(btn.previousElementSibling.textContent.trim(), 'Referência copiada.'); }
        function grimCopySection(i) { const s = GRIM.sections[i]; if (s) grimClip(`${s.title}\n\n${s.body}`, `Ficha "${s.title}" copiada.`); }
        function grimDownload(content, name, type) {
            const url = URL.createObjectURL(new Blob([content], { type }));
            const a = document.createElement('a'); a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove();
            setTimeout(() => URL.revokeObjectURL(url), 2000);
        }
        function grimToMarkdown(text) {
            return text.split('\n').map(l => {
                let m;
                if ((m = l.match(/^\s*={3,}\s*(.+?)\s*={3,}\s*$/)) || (m = l.match(/^\s*-{3,}\s*(.+?)\s*-{3,}\s*$/))) return `## ${grimPrettyTitle(m[1])}`;
                if (/^\s*[=\-]{5,}\s*$/.test(l)) return '';
                return l.replace(/^(\s*)•\s/, '$1- ');
            }).join('\n');
        }
        function grimExport(kind) {
            const stamp = new Date().toISOString().slice(0, 10);
            if (kind === 'txt') grimDownload(grimText(), `grimorio-${stamp}.txt`, 'text/plain;charset=utf-8');
            if (kind === 'md') grimDownload(grimToMarkdown(grimText()), `grimorio-${stamp}.md`, 'text/markdown;charset=utf-8');
            if (kind === 'copy') grimClip(grimText(), 'Caderno inteiro copiado.');
            if (kind === 'backup') exportFullBackup();
            if (kind === 'print') grimPrint();
            document.querySelectorAll('.grim-pop').forEach(p => p.hidden = true);
            if (kind === 'txt' || kind === 'md') showToast('Caderno baixado.');
        }
        function grimPrint() {
            const saved = { q: GRIM.query, t: GRIM.tag };
            GRIM.query = ''; GRIM.tag = '';
            const html = GRIM.sections.map(s => `<article><h3>${esc(s.title)}</h3>${grimBodyHtml(s.body)}</article>`).join('');
            GRIM.query = saved.q; GRIM.tag = saved.t;
            const w = window.open('', '_blank');
            if (!w) { showToast('O navegador bloqueou a janela de impressão. Permita pop-ups para este site.'); return; }
            w.document.write(`<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><title>Grimório de fichamentos</title>
                <link href="https://fonts.googleapis.com/css2?family=Amiri:ital,wght@0,400;0,700;1,400&display=swap" rel="stylesheet">
                <style>body{font-family:Amiri,Georgia,serif;color:#1c2240;max-width:680px;margin:40px auto;padding:0 24px;font-size:13pt;line-height:1.6}
                h1{font-size:24pt;margin:0 0 4px}h3{font-size:15pt;color:#8c2b36;margin:28px 0 6px;border-bottom:1px solid #c9a24a;padding-bottom:3px}
                ul{padding-left:20px}li{margin:3px 0}.grim-lab{font-weight:700}blockquote{border-left:3px solid #c9a24a;margin:8px 0;padding:2px 12px;font-style:italic}
                .grim-ref{font-size:11pt;margin:6px 0;display:flex;gap:8px}.grim-ref span{font-weight:700;color:#8c2b36}.grim-ref button,.grim-tag{display:none}
                a{color:#1c2240}article{break-inside:avoid-page}.sub{color:#666;font-size:11pt;margin-bottom:20px}</style></head>
                <body><h1>Grimório de fichamentos</h1><div class="sub">${new Date().toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' })}</div>${html}
                <script>setTimeout(function(){window.print()},600)<\/script></body></html>`);
            w.document.close();
        }

        // ----- compatibilidade com o restante do site -----
        function initGrimoireNotes() {
            const ta = grimEl();
            if (!ta) return;
            const saved = SafeStorage.get(GRIM_KEY);
            // 3.8.1: caderno apagado de propósito ("") continua vazio; só quem nunca escreveu ganha o texto de exemplo
            ta.value = saved !== null ? saved : GRIM_DEFAULT_TEXT;
            if (saved === null) SafeStorage.set(GRIM_KEY, ta.value);
            GRIM.loaded = true; GRIM.visto = ta.value;
            window.addEventListener('storage', ev => {
                if (ev.key !== GRIM_KEY || ev.newValue === null || ta.value !== GRIM.visto) return;   // com texto ainda não gravado aqui, grimAfterEdit cuida
                const a = ta.selectionStart, b = ta.selectionEnd;
                ta.value = ev.newValue; GRIM.visto = ev.newValue;
                try { ta.setSelectionRange(Math.min(a, ta.value.length), Math.min(b, ta.value.length)); } catch (e) {}
                grimRefresh();
            });
            ta.addEventListener('keydown', grimKeydown);
            document.getElementById('grim-book')?.style.setProperty('--grim-size', (GRIM.prefs.size || 18) + 'px');
            document.addEventListener('keydown', e => { if (e.key === 'Escape' && document.getElementById('grim-book')?.classList.contains('is-focus')) grimToggleFocus(false); });
            document.addEventListener('click', e => { if (!e.target.closest('.grim-pop, .grim-pop-btn')) document.querySelectorAll('.grim-pop').forEach(p => p.hidden = true); });
            grimSnapshot(false);
            grimRefresh();
        }

        // Chamada por tudo que "envia para o grimório": salva e atualiza o sumário
        function saveGrimoireNotes() { grimAfterEdit(); grimRefresh(); }
        function copyGrimoireNotes() { grimExport('copy'); }
        function downloadGrimoireTxt() { grimExport('txt'); }


