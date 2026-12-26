// Al-Mizan: Território no tempo, notícias redesenhadas, Ajustes e fotos.
// Parte 12 de 18. As partes carregam em ordem pelo index.html e dividem as mesmas variáveis globais.
        // ================= Território no tempo: história contada, comparação e teste (3.1.0) =================
        // Passos da narração por fase. at: [lat, lng, zoom]; sem at, a câmera fica na vista da fase.
        const H_STORY = {
            1878: [{ t: 'No fim do século XIX, a Palestina é parte do Império Otomano. Nablus vive do sabão de azeite; Yafa, das laranjas; Jerusalém, dos peregrinos.' },
             { t: 'O registro otomano conta gente para cobrar imposto e recrutar soldados. Quem escapa da conta, como muitos beduínos, também some dos mapas feitos depois.', at: [31.25, 34.79, 9.5], pin: 'Naqab' }],
            1917: [{ t: 'Em novembro de 1917, uma carta britânica promete apoio a um lar nacional judaico na Palestina. A maioria árabe aparece nela só como as "comunidades não judaicas existentes".' }],
            1922: [{ t: 'Em 1922, o Mandato conta 757 mil habitantes: quase oito em cada dez são muçulmanos.' }],
            1936: [{ t: 'Em 1936, uma greve geral de seis meses para portos, transportes e comércio. Ela vira revolta, com base nas aldeias.', at: [32.22, 35.26, 9.5], pin: 'Nablus' }],
            1945: [{ t: 'Em 1945 viviam na Palestina cerca de 1,8 milhão de pessoas; dois terços eram árabes palestinos, muçulmanos e cristãos.' },
             { t: 'Yafa era a maior cidade árabe da Palestina e o porto da laranja de Jaffa, exportada para a Europa.', at: [32.05, 34.76, 10.5] },
             { t: 'No vale de Marj Ibn Amer (Jezreel), terras vendidas nos anos 1920 por proprietários ausentes, como a família Sursock, de Beirute, levaram à expulsão dos camponeses arrendatários.', at: [32.60, 35.25, 10], pin: 'Marj Ibn Amer' }],
            1947: [{ t: 'Em 29 de novembro de 1947, a Assembleia Geral da ONU aprova a Resolução 181, por 33 votos a 13, com 10 abstenções.' },
             { t: 'Yafa ficaria como um enclave do Estado árabe, cercado pelo território proposto para o Estado judeu.', at: [32.03, 34.80, 10] },
             { t: 'Jerusalém e Belém formariam um corpus separatum, sob regime internacional.', at: [31.74, 35.21, 10.5] }],
            1949: [{ t: 'Em 9 de abril de 1948, o massacre de Deir Yassin, nos arredores de Jerusalém, espalha o medo pelas aldeias.', at: [31.786, 35.18, 12], pin: 'Deir Yassin' },
             { t: 'Em julho de 1948, dezenas de milhares de moradores de al-Lidd e al-Ramla são expulsos e obrigados a partir a pé, em pleno verão.', at: [31.94, 34.88, 11], pin: 'Al-Lidd' },
             { t: 'A pequena Faixa de Gaza recebe cerca de 200 mil refugiados, e sua população mais que triplica.', at: [31.42, 34.38, 10] }],
            1950: [{ t: 'De 1948 a 1966, palestinos com cidadania israelense precisam de licença militar para sair da própria aldeia.', at: [32.70, 35.30, 10], pin: 'Nazaré' }],
            1967: [{ t: 'Junho de 1967: em seis dias, Israel ocupa a Cisjordânia, Jerusalém Oriental e Gaza, além do Golã e do Sinai.' },
             { t: 'Em Jerusalém, dias depois da conquista, o Bairro Magrebino, junto ao Muro das Lamentações, é demolido e seus moradores expulsos.', at: [31.776, 35.234, 15], pin: 'Bairro Magrebino' },
             { t: 'Imwas, Yalu e Bayt Nuba, no saliente de Latrun, são destruídas; sobre elas é criado o Parque Canadá.', at: [31.84, 35.01, 12], pin: 'Imwas' },
             { t: 'Em novembro, a Resolução 242 do Conselho de Segurança pede a retirada de territórios ocupados no conflito.' }],
            1976: [{ t: 'Em 30 de março de 1976, uma greve contra a tomada de terras na Galileia termina com seis mortos. A data virou o Dia da Terra.', at: [32.86, 35.33, 11.5], pin: 'Sakhnin, Arraba e Deir Hanna' }],
            1987: [{ t: 'Em dezembro de 1987, o levante começa no campo de Jabalia, em Gaza, e em poucos dias chega à Cisjordânia.', at: [31.53, 34.48, 11.5], pin: 'Jabalia' }],
            1995: [{ t: 'Em setembro de 1995, Oslo II divide a Cisjordânia em Áreas A, B e C. A divisão deveria durar só cinco anos.' },
             { t: 'Em Hebron, o protocolo de 1997 divide a cidade em H1, sob a Autoridade Palestina, e H2, sob controle israelense, com colonos no centro histórico.', at: [31.525, 35.11, 13], pin: 'Centro histórico de Hebron' },
             { t: 'A Área C, 60% da Cisjordânia, concentra a maior parte das terras agrícolas, das pastagens e da água.', at: [31.90, 35.35, 9] }],
            2002: [{ t: 'Em 2002 começa a construção do Muro. Em 2004, a Corte Internacional de Justiça conclui que o trecho dentro da Cisjordânia é contrário ao direito internacional.', at: [31.86, 35.17, 11] }],
            2007: [{ t: 'Em 2005, Israel retira cerca de 8 mil colonos de Gaza (Gush Katif), mas mantém o controle das fronteiras, do mar e do espaço aéreo.', at: [31.37, 34.28, 11], pin: 'Gush Katif' },
             { t: 'A partir de 2007, o bloqueio restringe a entrada de bens e a saída de pessoas de Gaza.' }],
            2024: [{ t: 'Desde outubro de 2023, cerca de 2 milhões de pessoas foram deslocadas dentro de Gaza, muitas delas várias vezes.', at: [31.42, 34.38, 10.5] },
             { t: 'Em julho de 2024, a Corte Internacional de Justiça conclui que a presença de Israel nos territórios ocupados é ilegal e deve acabar o mais rápido possível.' }],
            2025: [{ t: 'O cessar-fogo de outubro de 2025 traça a Linha Amarela; a população se espreme na faixa a oeste da linha.', at: [31.42, 34.38, 11], pin: 'Faixa de Gaza' }],
            2026: [{ t: 'Em dezembro de 2026, a ONU conta cerca de 65% de Gaza com acesso restrito. Mais de 2 milhões de pessoas vivem no terço que sobra.', at: [31.42, 34.38, 11] }]
        };
        // 3.8.2: explicações que dão consequência e contexto (antes só repetiam a frase); Oslo com as datas certas
        const H_QUIZ = {
            1878: ['No fim do período otomano existia uma província chamada Palestina, com fronteira própria.', false, 'Falso: a região se dividia nos distritos de Jerusalém, Nablus e Acre. O nome Palestina era usado, mas a fronteira que conhecemos nasce com o Mandato britânico.'],
            1917: ['Quando Balfour escreveu a carta, os britânicos já governavam toda a Palestina.', false, 'Falso: em 2 de novembro de 1917 a terra ainda era otomana. As tropas britânicas só tomaram Jerusalém em dezembro.'],
            1922: ['No censo de 1922, os judeus eram cerca de 11% da população.', true, 'Verdadeiro: 83.794 em 757.182. Os muçulmanos eram 78% e os cristãos, quase 10%.'],
            1936: ['A Comissão Peel, em 1937, foi a primeira proposta oficial britânica de dividir a Palestina.', true, 'Verdadeiro: dez anos antes da Partilha da ONU. A proposta não saiu do papel.'],
            1945: ['Em 1945, a maior parte da terra da Palestina era de propriedade judaica.', false, 'Falso: eram cerca de 6% da área total. O resto era de donos árabes ou terra pública do Mandato. Por isso a Partilha de 1947, que deu 56% ao Estado judeu, pareceu injusta aos palestinos.'],
            1947: ['O Plano de Partilha da ONU chegou a ser aplicado.', false, 'Falso: a liderança árabe rejeitou o plano e ele nunca foi aplicado. As fronteiras de fato saíram da guerra de 1948 e das linhas de armistício de 1949.'],
            1949: ['Mais de 700 mil palestinos foram expulsos ou fugiram na guerra de 1948.', true, 'Verdadeiro: é a Nakba, a "catástrofe". Quase nenhum refugiado pôde voltar, e por isso o direito de retorno segue no centro da questão.'],
            1950: ['Depois de 1948, os palestinos que ficaram em Israel podiam circular livremente, porque eram cidadãos.', false, 'Falso: até dezembro de 1966 viveram sob governo militar e precisavam de licença para sair da aldeia, mesmo com cidadania.'],
            1967: ['A ONU e a Corte Internacional de Justiça tratam a Cisjordânia e Gaza como territórios ocupados.', true, 'Verdadeiro: desde 1967. A Corte reafirmou isso em 2004 (no parecer sobre o Muro) e em 2024, quando concluiu que a presença de Israel é ilegal. Sobre Gaza, disse que a retirada de 2005 não acabou com todas as obrigações, porque o controle das fronteiras, do mar e do ar continuou.'],
            1976: ['O Dia da Terra lembra uma expropriação de terras na Cisjordânia.', false, 'Falso: foi na Galileia, dentro das linhas de 1949, contra cidadãos palestinos de Israel.'],
            1987: ['A Primeira Intifada mudou as linhas do mapa.', false, 'Falso: nenhuma fronteira mudou. O que mudou foi a vida no território, com greves e boicotes, e a política que levou a Oslo.'],
            1995: ['Pelos Acordos de Oslo, a Área A, de controle palestino, cobria a maior parte da Cisjordânia.', false, 'Falso: a Área A é a menor e reúne só as cidades. Em 1995 era cerca de 3%; desde 2000, cerca de 18%. A Área C, sob controle israelense, ficou com cerca de 60% e é a única contínua.'],
            2002: ['A maior parte do Muro segue a Linha Verde.', false, 'Falso: pela medida da OCHA de 2022, cerca de 85% do traçado passa por dentro da Cisjordânia.'],
            2007: ['Israel retirou os colonos de Gaza em 2005.', true, 'Verdadeiro, mas não foi o fim do controle: Israel manteve as fronteiras, o mar e o espaço aéreo, e a partir de 2007 veio o bloqueio.'],
            2024: ['O parecer da Corte de julho de 2024 julgou a guerra que começou em 7 de outubro de 2023.', false, 'Falso: o parecer trata da ocupação desde 1967. A conduta depois de 7 de outubro ficou fora dele.'],
            2025: ['A Linha Amarela foi traçada no cessar-fogo de outubro de 2025.', true, 'Verdadeiro: no início, cerca de 53% de Gaza ficou do lado israelense da linha, e a população foi empurrada para a faixa a oeste dela.'],
            2026: ['Entre o cessar-fogo e dezembro de 2026, a área de Gaza com acesso restrito diminuiu.', false, 'Falso: cresceu. A Linha Amarela deixava cerca de 53% com as tropas. Três dias depois veio a Linha Laranja, e a área restrita foi a cerca de 63%. Em junho de 2026 eram quase 65%, segundo a ONU.']
        };
        const HSTORY = { on: false, i: 0, flat: [], timer: null, pin: null, paused: false };
        const HCMP = { on: false, map: null, groups: {}, labels: null, b: 0, x: 50 };

        // ano que gira de uma fase para a outra
        function histYear(prev, i) {
            const el = document.getElementById('hist-year'); if (!el) return;
            const to = +H_ERAS[i].year, from = prev >= 0 ? +H_ERAS[prev].year : to;
            const fim = hRot(H_ERAS[i]); cancelAnimationFrame(el._raf);
            if (from === to || histReduce()) { el.textContent = fim; return; }
            const t0 = performance.now(), dur = 900;
            cancelAnimationFrame(el._raf);
            const step = now => {
                const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3);
                el.textContent = Math.round(from + (to - from) * e);
                if (k < 1) el._raf = requestAnimationFrame(step); else el.textContent = fim;
            };
            el._raf = requestAnimationFrame(step);
        }

        // ---------- teste rápido ----------
        function histQuizRender(i) {
            const box = document.getElementById('hist-quiz'); if (!box) return;
            const q = H_QUIZ[H_ERAS[i].year]; if (!q) { box.innerHTML = ''; return; }
            box.innerHTML = `<div class="hq-h">Teste rápido</div><p>${esc(q[0])}</p>
                <div class="hq-b"><button onclick="histQuizAns(true)">Verdadeiro</button><button onclick="histQuizAns(false)">Falso</button></div><p class="hq-r" id="hist-quiz-r"></p>`;
        }
        function histQuizAns(v) {
            const q = H_QUIZ[H_ERAS[HIST.era].year], r = document.getElementById('hist-quiz-r'); if (!q || !r) return;
            const ok = v === q[1];
            r.className = 'hq-r ' + (ok ? 'is-ok' : 'is-bad');
            r.textContent = (ok ? 'Isso! ' : 'Não. ') + q[2];   // 3.8.2: num verdadeiro ou falso não existe "quase"
            if (!ok && srsAddErr(`${q[0]} Verdadeiro ou falso?`, q[2], `Território no tempo, ${H_ERAS[HIST.era] ? H_ERAS[HIST.era].year : ''}`)) r.textContent += ' Virou cartão em Erros e volta amanhã.';
            document.querySelectorAll('#hist-quiz .hq-b button').forEach(b => b.disabled = true);
        }

        // ---------- história contada ----------
        function histStoryToggle() { HSTORY.on ? histStoryStop() : histStoryStart(); }
        function histStoryStart() {
            if (!HIST.inited) return;
            if (HCMP.on) histCompareToggle();
            if (HIST.play) histTogglePlay();
            HSTORY.flat = [];
            H_ERAS.forEach((e, era) => { const steps = H_STORY[e.year] || []; steps.forEach((s, k) => HSTORY.flat.push(Object.assign({ era, k, n: steps.length }, s))); });
            HSTORY.on = true; HSTORY.i = 0; HSTORY.paused = false;
            histPqFree();
            const b = document.getElementById('hist-story-btn'); if (b) { b.textContent = 'Parar a história'; b.classList.add('is-on'); }
            const mw = document.querySelector('.hist-mapwrap'); mw.classList.add('is-story');
            const r = mw.getBoundingClientRect(); if (r.top < 60 || r.bottom > innerHeight) mw.scrollIntoView({ behavior: histReduce() ? 'auto' : 'smooth', block: 'center' });
            histStoryGo(0);
        }
        function histStoryStop() {
            HSTORY.on = false; clearTimeout(HSTORY.timer); narrHalt();
            if (HSTORY.pin) { HIST.map.removeLayer(HSTORY.pin); HSTORY.pin = null; }
            const c = document.getElementById('hist-cap'); if (c) c.remove();
            const b = document.getElementById('hist-story-btn'); if (b) { b.textContent = 'Contar a história'; b.classList.remove('is-on'); }
            const w = document.querySelector('.hist-mapwrap'); if (w) w.classList.remove('is-story');
            if (HIST.era >= 0) histFly(H_ERAS[HIST.era].view);
        }
        function histStoryGo(i) {
            if (!HSTORY.on) return;
            if (i < 0) i = 0;
            if (i >= HSTORY.flat.length) { histStoryStop(); showToast('Fim da história. Você pode explorar cada fase na linha do tempo.'); return; }
            HSTORY.i = i;
            const s = HSTORY.flat[i];
            if (HIST.era !== s.era) histShowEra(s.era);
            if (HSTORY.pin) { HIST.map.removeLayer(HSTORY.pin); HSTORY.pin = null; }
            if (s.at) {
                const go = () => {
                    if (histReduce()) HIST.map.setView([s.at[0], s.at[1]], s.at[2]); else HIST.map.flyTo([s.at[0], s.at[1]], s.at[2], { duration: 1.6 });
                    if (s.pin) HSTORY.pin = L.marker([s.at[0], s.at[1]], { interactive: false, icon: L.divIcon({ className: 'hist-pin', html: `<i></i><span>${esc(s.pin)}</span>`, iconSize: [18, 18], iconAnchor: [9, 9] }) }).addTo(HIST.map);
                };
                setTimeout(go, s.k === 0 ? 700 : 0);
            } else if (s.k > 0) histFly(H_ERAS[s.era].view);
            let cap = document.getElementById('hist-cap');
            if (!cap) {
                cap = document.createElement('div'); cap.id = 'hist-cap'; cap.setAttribute('aria-live', 'polite');
                document.querySelector('.hist-mapwrap').appendChild(cap);
            }
            cap.innerHTML = `<div class="hc-top"><b>${hRot(H_ERAS[s.era])}</b><span>${esc(H_ERAS[s.era].short)} · ${s.k + 1} de ${s.n}</span><button onclick="histStoryStop()" aria-label="Fechar a história">×</button></div>
                <p>${esc(s.t)}</p>
                <div class="hc-bot"><button onclick="histStoryGo(${i - 1})" ${i ? '' : 'disabled'} aria-label="Passo anterior">‹</button>
                <div class="hc-bar"><i style="width:${((i + 1) / HSTORY.flat.length * 100).toFixed(1)}%"></i><em id="hist-cap-vbar"></em></div>
                <button onclick="narrToggle()" id="hist-cap-voice" class="hc-voice" aria-pressed="false"><span class="hc-eq" aria-hidden="true"><i></i><i></i><i></i></span><span>Narração</span></button>
                <button onclick="histStoryPause()" id="hist-cap-pause">${HSTORY.paused ? 'Continuar' : 'Pausar'}</button>
                <button onclick="histStoryGo(${i + 1})" aria-label="Próximo passo">›</button></div>`;
            cap.classList.remove('is-in'); void cap.offsetWidth; cap.classList.add('is-in');
            histNarrate(s);
        }
        function histStoryPause() {
            HSTORY.paused = !HSTORY.paused;
            const b = document.getElementById('hist-cap-pause'); if (b) b.textContent = HSTORY.paused ? 'Continuar' : 'Pausar';
            clearTimeout(HSTORY.timer);
            if (HSTORY.paused) narrHalt(); else histNarrate(HSTORY.flat[HSTORY.i]);
        }

        // ---------- comparar duas fases (cortina) ----------
        function histInCtx(fn) {
            const m = HIST.map, g = HIST.groups, lb = HIST.labels;
            HIST.map = HCMP.map; HIST.groups = HCMP.groups; HIST.labels = HCMP.labels;
            try { fn(); } finally { HCMP.labels = HIST.labels; HIST.map = m; HIST.groups = g; HIST.labels = lb; }
        }
        function histCompareToggle() {
            if (!HIST.inited) return;
            const wrap = document.querySelector('.hist-mapwrap');
            const btn = document.getElementById('hist-cmp-btn');
            if (HCMP.on) {
                HCMP.on = false;
                HIST.map.off('move zoom', histCmpSync);
                if (HCMP.map) { HCMP.map.remove(); HCMP.map = null; HCMP.groups = {}; HCMP.labels = null; }
                ['hist-map-b', 'hist-cmp-handle', 'hist-cmp-bar'].forEach(id => { const e = document.getElementById(id); if (e) e.remove(); });
                wrap.classList.remove('is-cmp');
                if (btn) { btn.textContent = 'Comparar duas fases'; btn.classList.remove('is-on'); }
                return;
            }
            if (HSTORY.on) histStoryStop();
            if (HIST.play) histTogglePlay();
            HCMP.on = true;
            if (HIST.era === H_ERAS.length - 1) histShowEra(H_ERAS.findIndex(e => e.year === '1949'));
            HCMP.b = H_ERAS.length - 1;
            const el = document.createElement('div'); el.id = 'hist-map-b'; wrap.appendChild(el);
            HCMP.map = L.map(el, { zoomControl: false, attributionControl: false, dragging: false, scrollWheelZoom: false, doubleClickZoom: false, boxZoom: false, keyboard: false, touchZoom: false, zoomSnap: 0, inertia: false });
            const baseKey = document.getElementById('hist-map').classList.contains('base-osm') ? 'osm' : 'sat';
            L.tileLayer(HIST.bases[baseKey]._url, { maxNativeZoom: 18, maxZoom: 18, className: baseKey === 'sat' ? 'hist-sat' : '' }).addTo(HCMP.map);
            HCMP.map.setView(HIST.map.getCenter(), HIST.map.getZoom(), { animate: false });
            histInCtx(() => { histBuildLayers(); });
            histInCtx(() => histApply(H_ERAS[HCMP.b]));
            HIST.map.on('move zoom', histCmpSync);
            const h = document.createElement('div'); h.id = 'hist-cmp-handle'; h.setAttribute('role', 'slider'); h.setAttribute('aria-label', 'Mover a cortina'); h.tabIndex = 0;
            h.innerHTML = '<span>‹ ›</span>';
            wrap.appendChild(h);
            const opts = H_ERAS.map((e, k) => `<option value="${k}">${hRot(e)} · ${esc(e.short)}</option>`).join('');
            const bar = document.createElement('div'); bar.id = 'hist-cmp-bar';
            bar.innerHTML = `<label>À esquerda <select onchange="histShowEra(+this.value)" id="hist-cmp-a">${opts}</select></label><label>À direita <select onchange="histCmpSetB(+this.value)" id="hist-cmp-b">${opts}</select></label>`;
            wrap.appendChild(bar);
            document.getElementById('hist-cmp-a').value = HIST.era;
            document.getElementById('hist-cmp-b').value = HCMP.b;
            wrap.classList.add('is-cmp');
            if (btn) { btn.textContent = 'Sair da comparação'; btn.classList.add('is-on'); }
            const move = x => {
                const r = wrap.getBoundingClientRect();
                HCMP.x = Math.max(4, Math.min(96, (x - r.left) / r.width * 100));
                histCmpClip();
            };
            h.addEventListener('pointerdown', ev => { h.setPointerCapture(ev.pointerId); h.dataset.drag = '1'; });
            h.addEventListener('pointermove', ev => { if (h.dataset.drag) move(ev.clientX); });
            h.addEventListener('pointerup', () => { delete h.dataset.drag; });
            h.addEventListener('keydown', ev => { if (ev.key === 'ArrowLeft') { HCMP.x = Math.max(4, HCMP.x - 4); histCmpClip(); } if (ev.key === 'ArrowRight') { HCMP.x = Math.min(96, HCMP.x + 4); histCmpClip(); } });
            HCMP.x = 50; histCmpClip();
            if (!histReduce()) { HCMP.x = 92; histCmpClip(); setTimeout(() => { el.style.transition = h.style.transition = 'clip-path .9s cubic-bezier(.2,.7,.2,1), left .9s cubic-bezier(.2,.7,.2,1)'; HCMP.x = 50; histCmpClip(); setTimeout(() => { el.style.transition = h.style.transition = ''; }, 950); }, 60); }
        }
        function histCmpClip() {
            const el = document.getElementById('hist-map-b'), h = document.getElementById('hist-cmp-handle');
            if (el) el.style.clipPath = `inset(0 0 0 ${HCMP.x}%)`;
            if (h) { h.style.left = HCMP.x + '%'; h.setAttribute('aria-valuenow', Math.round(HCMP.x)); }
        }
        function histCmpSync() { if (HCMP.map) HCMP.map.setView(HIST.map.getCenter(), HIST.map.getZoom(), { animate: false }); }
        function histCmpSetB(i) { HCMP.b = i; histInCtx(() => histApply(H_ERAS[i])); }

        // ================= Notícias e arquivo, redesenhado (3.1.0) =================
        const NV = { pane: 'live', filter: 'all', undo: null, undoTimer: null };
        const NV_MONTHS = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];

        function nvTs(v) {
            const m = String(v.savedAt || '').match(/(\d{1,2})\/(\d{1,2})\/(\d{4})(?:[^\d]+(\d{1,2}):(\d{2}))?/);
            return m ? new Date(+m[3], +m[2] - 1, +m[1], +(m[4] || 0), +(m[5] || 0)).getTime() : 0;
        }
        function nvPane(p) {
            NV.pane = p;
            try { sessionStorage.setItem('almizan_nv_pane', p); } catch (e) {}
            document.querySelectorAll('[data-nv]').forEach(b => { const on = b.dataset.nv === p; b.classList.toggle('is-on', on); b.setAttribute('aria-selected', on); });
            const a = document.getElementById('nv-live'), b = document.getElementById('nv-vault');
            if (a) a.hidden = p !== 'live';
            if (b) b.hidden = p !== 'vault';
            const sw = document.querySelector('.nv-switch'); if (sw) sw.dataset.pane = p;
            if (typeof motionReveal === 'function') motionReveal(document.getElementById(p === 'live' ? 'nv-live' : 'nv-vault'));
        }
        function nvFilter(f) { NV.filter = f; document.querySelectorAll('[data-nvf]').forEach(b => b.classList.toggle('is-on', b.dataset.nvf === f)); nvRender(); }
        function nvToggleManual() { const b = document.getElementById('manual-archive-box'); if (b) { b.classList.toggle('hidden'); if (!b.classList.contains('hidden')) { const i = document.getElementById('tm-input-title'); if (i) i.focus(); } } }
        function nvSaved(title) { return timeMachineVault.some(v => v.title === title); }

        function renderNewsAndTimeMachine() {
            saveTimeMachineToStorage();
            nvRenderLive();
            nvRender();
        }

        function nvRenderLive() {
            const el = document.getElementById('live-news-list'); if (!el) return;
            const n = document.getElementById('nv-live-n'); if (n) n.textContent = liveNewsItems.length || '';
            if (!liveNewsItems.length) { el.innerHTML = `<div class="nv-empty"><p>Nenhuma notícia carregada ainda.</p><button class="nv-btn is-main" onclick="fetchLiveNewsFeed()">Buscar agora</button></div>`; return; }
            el.innerHTML = liveNewsItems.map((it, idx) => {
                const saved = nvSaved(it.title);
                return `<article class="nv-card" style="--i:${Math.min(idx, 12)}">
                    ${nvThumbHtml(it.articlePhotoUrl || it.imageUrl, it.url, 'div')}
                    <div class="nv-body">
                        <div class="nv-meta"><span>${esc(it.source)}</span>${it.via && it.via !== 'rss2json' && it.via !== 'direto' ? `<span title="serviço que trouxe o feed">via ${esc(it.via)}</span>` : ''}<span>${esc(it.date)}</span>${it.isNew ? '<span class="nv-new">nova</span>' : ''}</div>
                        <h4><a href="${safeUrl(it.url)}" target="_blank" rel="noopener noreferrer">${esc(it.title)}</a></h4>
                        ${it.summary && it.summary !== it.title ? `<p>${esc(it.summary)}</p>` : ''}
                        <div class="nv-act">
                            <button class="nv-btn ${saved ? 'is-done' : 'is-main'}" onclick="${saved ? `nvPane('vault')` : `nvArchive(${idx}, this)`}">${saved ? 'Guardado, ver no arquivo' : 'Guardar no arquivo'}</button>
                            ${it.coords ? `<button class="nv-btn" onclick="focusNewsOnMap(${idx})">Ver no mapa</button>` : ''}
                            <a class="nv-btn" href="${safeUrl(it.url)}" target="_blank" rel="noopener noreferrer">Abrir a matéria</a>
                        </div>
                    </div></article>`;
            }).join('');
            nvOgObserve(el);
        }
        function nvGoodPhoto(u) { return u && /^https?:/.test(u) && !/thum\.io|microlink|screenshot|data:image\/svg/.test(u); }
        function nvThumbHtml(photo, url, tag, click) {
            const a = click ? ` onclick="${click}" aria-label="Ver detalhes"` : '';
            if (nvGoodPhoto(photo)) return `<${tag} class="nv-thumb"${a}><img src="${safeUrl(photo)}" data-src="${safeUrl(url || '')}" loading="lazy" alt="" onerror="nvImgFail(this)"></${tag}>`;
            if (url && /^https?:/.test(url)) return `<${tag} class="nv-thumb is-wait"${a}><img data-og="${safeUrl(url)}" alt=""></${tag}>`;
            return `<${tag} class="nv-thumb is-empty"${a}></${tag}>`;
        }
        function nvArchive(idx, btn) {
            archiveNewsToTimeMachine(idx);
            if (btn) { btn.classList.add('is-pop'); }
        }

        function nvRender() {
            const el = document.getElementById('timemachine-vault-list'); if (!el) return;
            const q = (document.getElementById('tm-search-filter') || {}).value || '';
            const qs = q.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
            const norm = s => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
            const weekAgo = Date.now() - 7 * 864e5;
            let list = timeMachineVault.filter(v => {
                if (NV.filter === 'mine' && v.autoSaved) return false;
                if (NV.filter === 'auto' && !v.autoSaved) return false;
                if (NV.filter === 'week' && nvTs(v) < weekAgo) return false;
                if (!qs) return true;
                return norm(v.title + ' ' + v.source + ' ' + v.body + ' ' + (v.fullContent || '')).includes(qs);
            });
            const sort = (document.getElementById('nv-sort') || {}).value || 'new';
            if (sort === 'new') list.sort((a, b) => nvTs(b) - nvTs(a));
            else if (sort === 'old') list.sort((a, b) => nvTs(a) - nvTs(b));
            else list.sort((a, b) => String(a.source).localeCompare(String(b.source)));
            const st = document.getElementById('nv-vault-stats');
            if (st) {
                const mine = timeMachineVault.filter(v => !v.autoSaved).length;
                const srcs = new Set(timeMachineVault.map(v => v.source)).size;
                st.innerHTML = `<span><b>${timeMachineVault.length}</b> no arquivo</span><span><b>${mine}</b> guardadas por você</span><span><b>${timeMachineVault.length - mine}</b> automáticas</span><span><b>${srcs}</b> fontes</span>${q ? `<span class="nv-q">${list.length} com "${esc(q)}"</span>` : ''}`;
            }
            if (!list.length) {
                el.innerHTML = `<div class="nv-empty"><p>${q ? 'Nada no arquivo com esse termo.' : 'O arquivo está vazio neste filtro.'}</p>${q ? '<button class="nv-btn" onclick="document.getElementById(\'tm-search-filter\').value=\'\';nvRender()">Limpar a busca</button>' : '<button class="nv-btn is-main" onclick="nvPane(\'live\')">Ver as notícias ao vivo</button>'}</div>`;
                return;
            }
            let last = null, html = '';
            list.forEach((v, k) => {
                const ts = nvTs(v);
                const grp = sort === 'source' ? v.source : ts ? `${NV_MONTHS[new Date(ts).getMonth()].replace(/^./, c => c.toUpperCase())} de ${new Date(ts).getFullYear()}` : 'Arquivo inicial';
                if (grp !== last) { html += `<h4 class="nv-group">${esc(grp)}</h4>`; last = grp; }
                html += `<article class="nv-item" style="--i:${Math.min(k, 12)}">
                    ${nvThumbHtml(v.articlePhotoUrl, v.url, 'button', `openVaultSnapshotModal(${jsq(v.id)})`)}
                    <div class="nv-body">
                        <div class="nv-meta"><span>${esc(v.source)}</span><span>${esc(ts ? new Date(ts).toLocaleDateString('pt-BR') : v.savedAt)}</span><span class="nv-tag ${v.autoSaved ? 'is-auto' : 'is-mine'}">${v.autoSaved ? 'automática' : 'guardada por você'}</span>${v.archivedAt ? '<span class="nv-tag is-wb">no Wayback</span>' : ''}</div>
                        <h4><button onclick="openVaultSnapshotModal(${jsq(v.id)})">${esc(v.title)}</button></h4>
                        <p>${esc(v.body)}</p>
                        <div class="nv-act">
                            <button class="nv-btn" onclick="openVaultSnapshotModal(${jsq(v.id)})">Ler e ver capturas</button>
                            ${v.url ? `<a class="nv-btn" href="${safeUrl(v.url)}" target="_blank" rel="noopener noreferrer">Original</a>` : ''}
                            <button class="nv-btn" onclick="downloadSingleVaultItemHTML(${jsq(v.id)})">Baixar</button>
                            ${v.url && !v.archivedAt ? `<button class="nv-btn" onclick="archiveOnWayback(${jsq(v.id)})" title="Pede ao Internet Archive uma cópia permanente da página">Arquivar na web</button>` : ''}
                            <button class="nv-btn is-del" onclick="nvDelete(${jsq(v.id)})">Apagar</button>
                        </div>
                    </div></article>`;
            });
            el.innerHTML = html;
            nvOgObserve(el);
        }

        function nvDelete(id) {
            const i = timeMachineVault.findIndex(v => v.id === id); if (i < 0) return;
            NV.undo = { item: timeMachineVault[i], i };
            timeMachineVault.splice(i, 1);
            renderNewsAndTimeMachine();
            let bar = document.getElementById('nv-undo');
            if (!bar) { bar = document.createElement('div'); bar.id = 'nv-undo'; document.body.appendChild(bar); }
            bar.innerHTML = `<span>Matéria apagada do arquivo.</span><button onclick="nvUndo()">Desfazer</button>`;
            bar.classList.add('is-on');
            clearTimeout(NV.undoTimer);
            NV.undoTimer = setTimeout(() => { bar.classList.remove('is-on'); NV.undo = null; }, 7000);
        }
        function nvUndo() {
            if (!NV.undo) return;
            timeMachineVault.splice(Math.min(NV.undo.i, timeMachineVault.length), 0, NV.undo.item);
            NV.undo = null;
            renderNewsAndTimeMachine();
            const bar = document.getElementById('nv-undo'); if (bar) bar.classList.remove('is-on');
            showToast('Matéria de volta ao arquivo.');
        }
        function nvInit() {
            let p = 'live'; try { p = sessionStorage.getItem('almizan_nv_pane') || 'live'; } catch (e) {}
            nvPane(p);
        }
        document.addEventListener('DOMContentLoaded', () => setTimeout(nvInit, 50));

        // ================= Ajustes ampliados e temas (3.1.0) =================
        const PREF_THEMES = [
            ['default', 'Anil de Majdal', ['#0a1828', '#1c3048', '#e87868', '#f8f0e0']],
            ['noite', 'Atlas iluminado (antigo)', ['#101a3f', '#1b2a5c', '#e0a526', '#f3ecdc']],
            ['calcario', 'Calcário e oliveira (claro)', ['#f0e8d8', '#e8e0c8', '#a02830', '#281810']],
            ['oliveira', 'Oliveira', ['#141a10', '#24301c', '#c8b45a', '#eef0e2']],
            ['tatreez', 'Tatreez', ['#1d0b10', '#35151e', '#e05a6c', '#f6eadf']],
            ['mediterraneo', 'Mar de Gaza', ['#062026', '#0f3a44', '#5fd4c4', '#e9f6f4']],
            ['roma', 'Romã', ['#1a0c1e', '#2f1636', '#e4718f', '#f5e8f2']],
            ['areia', 'Areia (claro)', ['#f4ead6', '#e8d8b8', '#9a5b12', '#2a2116']],
            ['light', 'Pergaminho (claro)', ['#faf5ff', '#ede9fe', '#7c3aed', '#1e1b4b']],
            ['druid', 'Floresta', ['#06140b', '#13331f', '#fde047', '#ecfdf5']],
            ['gothic', 'Catedral', ['#07050a', '#1a1424', '#e11d48', '#e2e8f0']],
            ['angelic', 'Celeste', ['#0d1b3d', '#1c2f63', '#fcd34d', '#f8fafc']],
            ['demonic', 'Brasa', ['#0a0303', '#250909', '#f97316', '#fee2e2']],
            ['amber', 'Âmbar noturno', ['#120c04', '#291c0b', '#fcd34d', '#fef3c7']],
            ['oled', 'Preto total (OLED)', ['#000000', '#0e061a', '#a3e635', '#f5f3ff']],
            ['high-contrast', 'Alto contraste', ['#000000', '#111111', '#ffff00', '#ffffff']],
            ['witch', 'Witchcore (antigo)', ['#090411', '#1b0e30', '#a3e635', '#f3e8ff']]
        ];
        const PREF_ACCENTS = [['', 'Do tema'], ['#e0a526', 'Ouro'], ['#4dbdb0', 'Turquesa'], ['#e3707f', 'Coral'], ['#b99cf0', 'Lilás'], ['#9cc46a', 'Oliva'], ['#f08a4b', 'Laranja'], ['#6fa8ff', 'Azul']];
        const PREF_TABS = [['hoje', 'Hoje'], ['mapa', 'Atlas'], ['territorio', 'Território no tempo'], ['timemachine', 'Notícias e arquivo'], ['economia', 'Economia'], ['capital', 'Capital'], ['estante', 'Estante'], ['livros', 'Livros'], ['filosofia', 'Pensamento'], ['arabe', 'Árabe'], ['artes', 'Artes'], ['cozinha', 'Cozinha'], ['clemesha', 'Clemesha'], ['clima', 'Clima'], ['antartida', 'Antártida'], ['biblioteca', 'Grimório']];
        const PREF_EXTRA_THEMES = ['oliveira-theme', 'tatreez-theme', 'mediterraneo-theme', 'roma-theme', 'areia-theme', 'anil-theme', 'calcario-theme'];

        function prefRenderPanel() {
            pwaRender();
            const s = appSettings;
            const th = document.getElementById('pref-themes');
            if (th) th.innerHTML = PREF_THEMES.map(([k, n, c]) => `<button class="pref-theme${(s.theme || 'default') === k ? ' is-on' : ''}" data-theme="${k}" onclick="prefTheme('${k}')" style="--a:${c[0]};--b:${c[1]};--c:${c[2]};--d:${c[3]}"><span class="pt-sw"><i></i><i></i><i></i></span>${esc(n)}</button>`).join('');
            const ac = document.getElementById('pref-accents');
            if (ac) ac.innerHTML = PREF_ACCENTS.map(([c, n]) => `<button class="pref-acc${(s.accent || '') === c ? ' is-on' : ''}" onclick="prefSet('accent','${c}')" style="--c:${c || 'conic-gradient(#e0a526,#4dbdb0,#e3707f,#e0a526)'}" title="${n}" aria-label="Cor de destaque: ${n}"><span></span>${n}</button>`).join('');
            const st = document.getElementById('pref-start');
            if (st && !st.options.length) st.innerHTML = '<option value="">Hoje (padrão)</option>' + PREF_TABS.map(([k, n]) => `<option value="${k}">${n}</option>`).join('');
            const set = (id, v) => { const e = document.getElementById(id); if (!e) return; if (e.type === 'checkbox') e.checked = !!v; else e.value = v; };
            set('pref-start', s.startTab || '');
            set('pref-font', parseFloat(s.fontScale) || 16);
            set('pref-line', parseFloat(s.lineSpacing) || 1.6);
            set('pref-letter', parseFloat(s.letterSpacing) || 0);
            set('acc-font-toggle', s.accessibleFont);
            set('pref-arfont', s.arFont || 'Amiri');
            set('reduce-motion-toggle', s.reduceMotion);
            set('pref-speed', s.animSpeed || 1);
            set('pref-ambient', s.ambient !== false);
            set('pref-tilt', s.tilt !== false);
            set('pref-ripple', s.ripple !== false);
            set('pref-intro', s.intro !== false);
            set('pref-pattern', s.pattern !== false);
            set('pref-histbase', s.histBase || 'sat');
            set('pref-arrate', s.arRate || 0.8);
            set('pref-arvoice', s.arVoice || 'auto');
            set('pref-translit', s.translit !== false);
            set('pref-srsret', +s.srsRetention || 0.9);
            set('cb-select', s.colorblind || 'none');
            set('pref-underline', s.underline);
            set('pref-focus', s.focusStrong);
            set('pref-bigtouch', s.bigTouch);
            prefLabels();
            if (window.AJUSTES_MAIS) AJUSTES_MAIS.painel();
        }
        function prefLabels() {
            const s = appSettings;
            const l = (id, t) => { const e = document.getElementById(id); if (e) e.textContent = t; };
            l('pref-font-l', (parseFloat(s.fontScale) || 16) + 'px');
            l('pref-line-l', (parseFloat(s.lineSpacing) || 1.6).toFixed(2));
            l('pref-letter-l', (parseFloat(s.letterSpacing) || 0).toFixed(1) + 'px');
            l('pref-speed-l', (+s.animSpeed || 1).toFixed(2).replace(/0$/, '') + '×');
            l('pref-arrate-l', (+s.arRate || 0.8).toFixed(2));
            l('pref-srsret-l', Math.round((+s.srsRetention || 0.9) * 100) + '%');
        }
        function prefSection(k) {
            document.querySelectorAll('[data-pref-sec]').forEach(b => b.classList.toggle('is-on', b.dataset.prefSec === k));
            document.querySelectorAll('.pref-sec').forEach(s => s.hidden = s.id !== 'pref-' + k);
            if (k === 'dados' && typeof updateStorageUsage === 'function') updateStorageUsage();
        }
        function prefTheme(k) {
            if (document.startViewTransition && !motionOff() && !prefTheme.vt) { prefTheme.vt = true; const t = document.startViewTransition(() => prefTheme(k)); [t.ready, t.finished].forEach(p => p.catch(() => {})); t.finished.catch(() => {}).then(() => { prefTheme.vt = false; }); return; }
            setVisualTheme(k, true);
            const sel = document.getElementById('theme-select-control'); if (sel) sel.value = k;
            prefApply();
            document.querySelectorAll('.pref-theme').forEach(b => b.classList.toggle('is-on', b.dataset.theme === k));
        }
        function prefSet(k, v, silent) {
            if (k === 'fontScale') { setFontScale(v + 'px', true); }
            else if (k === 'lineSpacing') { setLineSpacing(String(v), true); }
            else if (k === 'accessibleFont') { toggleAccessibleFont(!!v, true); }
            else if (k === 'reduceMotion') { toggleReduceMotion(!!v, true); }
            else if (k === 'colorblind') { setColorblindMode(v, true); }
            else saveSetting(k, v);
            if (k === 'srsRetention' && typeof srsRenderBoxes === 'function' && typeof LANG !== 'undefined' && LANG.inited) {
                srsSched = null;
                const el = document.getElementById('srs-card');
                if (el && el.classList.contains('is-flip')) srsRateUI(true);
                srsRenderBoxes();
            }
            prefApply();
            prefLabels();
            if (k === 'accent') document.querySelectorAll('.pref-acc').forEach(b => b.classList.toggle('is-on', b.getAttribute('onclick') === `prefSet('accent','${v}')`));
            if (!silent && ['ambient', 'tilt', 'ripple', 'intro'].includes(k)) showToast(v ? 'Ligado.' : 'Desligado.');
        }
        function prefApply() {
            const s = appSettings, b = document.body, r = document.documentElement;
            b.classList.remove(...PREF_EXTRA_THEMES);
            if (!s.theme || s.theme === 'default' || s.theme === 'anil') b.classList.add('anil-theme');   // 4.0.0: cara padrão
            if (PREF_EXTRA_THEMES.includes((s.theme || '') + '-theme')) {
                b.classList.add(s.theme + '-theme');
                if (s.theme === 'areia' || s.theme === 'calcario') b.classList.add('light-theme');
            }
            if (s.accent) { b.style.setProperty('--gold-alchemy', s.accent); b.style.setProperty('--border-strong', s.accent + '88'); }
            else { b.style.removeProperty('--gold-alchemy'); b.style.removeProperty('--border-strong'); }
            b.style.setProperty('--letter-spacing', (parseFloat(s.letterSpacing) || 0) + 'px');
            r.style.setProperty('--ar-font', `'${(s.arFont || 'Amiri').replace(/'/g, '')}'`);
            if (s.arFont && s.arFont !== 'Amiri' && s.arFont !== 'IBM Plex Sans Arabic' && typeof langLoadFonts === 'function') langLoadFonts();
            b.classList.toggle('no-pattern', s.pattern === false);
            b.classList.toggle('no-translit', s.translit === false);
            b.classList.toggle('links-underline', !!s.underline);
            b.classList.toggle('focus-strong', !!s.focusStrong);
            b.classList.toggle('big-touch', !!s.bigTouch);
            prefAmbient(s.ambient !== false && !s.reduceMotion);
        }
        function prefReset() {
            if (!confirm('Voltar todos os ajustes ao padrão? O grimório, o arquivo e os estudos não são apagados.')) return;
            const keep = { lastBackup: appSettings.lastBackup, lastBackupTs: appSettings.lastBackupTs, notify: appSettings.notify };
            appSettings = keep;
            SafeStorage.set(SETTINGS_KEY, JSON.stringify(appSettings));
            location.reload();
        }

        // fundo vivo: manchas de luz que derivam devagar
        function prefAmbient(on) {
            let a = document.getElementById('ambient');
            if (!on) { if (a) a.remove(); return; }
            if (a) return;
            a = document.createElement('div'); a.id = 'ambient'; a.setAttribute('aria-hidden', 'true');
            a.innerHTML = '<i></i><i></i><i></i>';
            document.body.prepend(a);
        }

        // velocidade de todas as animações CSS
        function prefSpeedHook(ev) {
            // 3.8.2: animações que começam antes de estudo-backup.js carregar disparavam ReferenceError (appSettings ainda não existe)
            const sp = (typeof appSettings !== 'undefined' && appSettings) ? (+appSettings.animSpeed || 1) : 1;
            if (sp === 1 || !ev.target || !ev.target.getAnimations) return;
            try { ev.target.getAnimations().forEach(an => { an.playbackRate = sp; }); } catch (e) {}
        }
        document.addEventListener('animationstart', prefSpeedHook, true);
        document.addEventListener('transitionrun', prefSpeedHook, true);

        // cartões que inclinam com o mouse
        const PREF_TILT_SEL = '.hoje-stat, .tp-place, .root-word, .eco-card, .book-card, .nv-card, .nv-item, .num-k, .pref-theme';
        const PREF_TILT = { last: null };
        document.addEventListener('pointermove', ev => {
            if (appSettings.tilt === false || ev.pointerType !== 'mouse' || motionOff()) return;
            const el = ev.target.closest && ev.target.closest(PREF_TILT_SEL);
            if (PREF_TILT.last && PREF_TILT.last !== el) { PREF_TILT.last.style.transform = ''; }
            if (!el) { PREF_TILT.last = null; return; }
            const r = el.getBoundingClientRect(), x = (ev.clientX - r.left) / r.width - .5, y = (ev.clientY - r.top) / r.height - .5;
            const k = r.width > 360 ? 2.5 : 6;
            el.style.transform = `perspective(700px) rotateX(${(-y * k).toFixed(2)}deg) rotateY(${(x * k).toFixed(2)}deg) translateY(-2px)`;
            PREF_TILT.last = el;
        }, { passive: true });
        document.addEventListener('pointerleave', () => { if (PREF_TILT.last) { PREF_TILT.last.style.transform = ''; PREF_TILT.last = null; } }, true);

        // ondinha nos botões ao tocar
        document.addEventListener('pointerdown', ev => {
            if (appSettings.ripple === false || motionOff()) return;
            const btn = ev.target.closest && ev.target.closest('button, .nv-btn, .lang-btn');
            if (!btn || btn.closest('.leaflet-container') || btn.disabled) return;
            const r = btn.getBoundingClientRect(), d = Math.max(r.width, r.height) * 2.2;
            const box = document.createElement('span'); box.className = 'ripple-box';
            const w = document.createElement('span'); w.className = 'ripple';
            w.style.cssText = `width:${d}px;height:${d}px;left:${ev.clientX - r.left - d / 2}px;top:${ev.clientY - r.top - d / 2}px`;
            if (getComputedStyle(btn).position === 'static') btn.style.position = 'relative';
            box.appendChild(w); btn.appendChild(box);
            setTimeout(() => box.remove(), 650);
        }, { passive: true });

        function prefBoot() {
            prefApply();
            const st = appSettings.startTab;
            if (st && st !== 'hoje' && document.getElementById('sec-' + st)) setTimeout(() => switchTab(st), 60);
        }
        document.addEventListener('DOMContentLoaded', () => setTimeout(prefBoot, 30));

        // ================= 3.2.0: fotos das notícias e menu de abas =================
        // As fontes RSS raramente trazem foto. A foto vem da própria página da matéria (og:image),
        // lida por um intermediário, uma de cada vez, só quando o cartão aparece na tela.
        const NV_OG_KEY = 'almizan_og_v1';
        const NVOG = { map: readJSON(NV_OG_KEY, {}, 'obj'), q: [], busy: 0, io: null };
        const NV_PROXIES = [
            u => 'https://api.allorigins.win/raw?url=' + encodeURIComponent(u),
            u => 'https://corsproxy.io/?url=' + encodeURIComponent(u),
            u => 'https://api.codetabs.com/v1/proxy?quest=' + encodeURIComponent(u)
        ];
        function nvOgSave() {
            const keys = Object.keys(NVOG.map);
            if (keys.length > 400) keys.slice(0, keys.length - 400).forEach(k => delete NVOG.map[k]);
            try { localStorage.setItem(NV_OG_KEY, JSON.stringify(NVOG.map)); } catch (e) {}
        }
        async function nvOgFetch(url) {
            if (NVOG.map[url] !== undefined) return NVOG.map[url];
            for (const px of NV_PROXIES) {
                try {
                    const ctl = new AbortController(), to = setTimeout(() => ctl.abort(), 9000);
                    const r = await fetch(px(url), { signal: ctl.signal }); clearTimeout(to);
                    if (!r.ok) continue;
                    const html = (await r.text()).slice(0, 250000);
                    const m = html.match(/<meta[^>]+(?:property|name)=["'](?:og:image(?::secure_url)?|twitter:image(?::src)?)["'][^>]*content=["']([^"']+)["']/i)
                        || html.match(/<meta[^>]+content=["']([^"']+)["'][^>]*(?:property|name)=["'](?:og:image|twitter:image)["']/i);
                    let img = m ? m[1].replace(/&amp;/g, '&').trim() : '';
                    if (img) { try { img = new URL(img, url).href; } catch (e) { img = ''; } }
                    if (img && !/^https?:/.test(img)) img = '';
                    NVOG.map[url] = img; nvOgSave();
                    return img;
                } catch (e) { /* tenta o próximo intermediário */ }
            }
            return '';
        }
        function nvOgPump() {
            if (appSettings.poupaDados) { NVOG.q.length = 0; return; }   // 4.1.0: economizar internet
            while (NVOG.busy < 3 && NVOG.q.length) {
                const img = NVOG.q.shift(), url = img.dataset.og;
                if (!url || !img.isConnected) continue;
                NVOG.busy++;
                nvOgFetch(url).then(src => {
                    if (src && img.isConnected) {
                        img.onerror = () => img.parentElement.classList.add('is-empty');
                        img.src = src;
                        img.parentElement.classList.remove('is-empty', 'is-wait');
                        const it = (typeof liveNewsItems !== 'undefined') && liveNewsItems.find(n => n.url === url);
                        if (it && !it.articlePhotoUrl) it.articlePhotoUrl = src;
                        const v = timeMachineVault.find(x => x.url === url);
                        if (v && (!v.articlePhotoUrl || /thum\.io|microlink|data:image\/svg/.test(v.articlePhotoUrl))) { v.articlePhotoUrl = src; v.snapshotImage = src; saveTimeMachineToStorage(); }
                    } else if (img.isConnected) { img.parentElement.classList.remove('is-wait'); img.parentElement.classList.add('is-empty'); }
                }).finally(() => { NVOG.busy--; nvOgPump(); });
            }
        }
        function nvOgObserve(root) {
            if (!('IntersectionObserver' in window)) { root.querySelectorAll('img[data-og]').forEach(i => NVOG.q.push(i)); nvOgPump(); return; }
            if (!NVOG.io) NVOG.io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { NVOG.io.unobserve(e.target); NVOG.q.push(e.target); nvOgPump(); } }), { rootMargin: '300px' });
            root.querySelectorAll('img[data-og]').forEach(i => {
                const known = NVOG.map[i.dataset.og];
                if (known) { i.src = known; i.parentElement.classList.remove('is-wait'); i.onerror = () => i.parentElement.classList.add('is-empty'); }
                else if (known === '') i.parentElement.classList.add('is-empty');
                else NVOG.io.observe(i);
            });
        }
        // usada pelos cartões quando a foto salva falha
        function nvImgFail(img) {
            const url = img.dataset.src || '';
            img.onerror = null;
            if (!url || img.dataset.tried) { img.parentElement.classList.add('is-empty'); return; }
            img.dataset.tried = '1'; img.dataset.og = url; img.removeAttribute('src');
            img.parentElement.classList.add('is-wait');
            nvOgObserve(img.parentElement);
        }

        // ---------- menu de abas: rolagem com setas e aba ativa sempre à vista ----------
        function navSetup() {
            const nav = document.querySelector('.nav-scroll'); if (!nav || nav.dataset.ready) return;
            nav.dataset.ready = '1';
            const wrap = document.createElement('div'); wrap.className = 'nav-wrap';
            nav.parentNode.insertBefore(wrap, nav); wrap.appendChild(nav);
            const mk = (dir, lbl) => { const b = document.createElement('button'); b.className = 'nav-arrow nav-' + dir; b.setAttribute('aria-label', lbl); b.textContent = dir === 'l' ? '‹' : '›'; b.onclick = () => nav.scrollBy({ left: (dir === 'l' ? -1 : 1) * nav.clientWidth * .7, behavior: 'smooth' }); return b; };
            wrap.appendChild(mk('l', 'Abas anteriores')); wrap.appendChild(mk('r', 'Mais abas'));
            const upd = () => {
                const max = nav.scrollWidth - nav.clientWidth - 2;
                wrap.classList.toggle('can-l', nav.scrollLeft > 2);
                wrap.classList.toggle('can-r', nav.scrollLeft < max);
            };
            nav.addEventListener('scroll', upd, { passive: true });
            window.addEventListener('resize', upd);
            nav.addEventListener('wheel', e => { if (Math.abs(e.deltaY) > Math.abs(e.deltaX) && nav.scrollWidth > nav.clientWidth) { nav.scrollLeft += e.deltaY; e.preventDefault(); } }, { passive: false });
            setTimeout(upd, 100); setTimeout(upd, 1200);
            navShowActive(true);
        }
        function navShowActive(instant) {
            const nav = document.querySelector('.nav-scroll'), b = nav && nav.querySelector('.atlas-tab.is-active');
            if (!nav || !b) return;
            const target = b.offsetLeft - (nav.clientWidth - b.offsetWidth) / 2;
            nav.scrollTo({ left: Math.max(0, target), behavior: instant || motionOff() ? 'auto' : 'smooth' });
        }
        document.addEventListener('DOMContentLoaded', () => setTimeout(navSetup, 20));


