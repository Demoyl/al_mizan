// Al-Mizan: áudio, narração, cartões (FSRS) e backup completo.
// Parte 15 de 18. As partes carregam em ordem pelo index.html e dividem as mesmas variáveis globais.
        // ================= 3.4.0: áudio gravado, narração, cartões, cinema =================
        // Gravações em MP3 feitas com vozes neurais (árabe: ar-SA-Zariyah; português: pt-BR-Francisca),
        // hospedadas no próprio site. Funcionam em qualquer aparelho com internet, sem voz instalada.
        const AUDIO_BASE = 'https://demoyl.github.io/al_mizan/audio/';
        const AUDIO_MAP = {"أَلِف": "ar/cc810578151c", "أَرْض": "ar/fb62b10cdf7b", "بَاء": "ar/ba13b0f8ad6a", "بَيْت": "ar/8af01f585a2d", "تَاء": "ar/69171989adbf", "تِين": "ar/efc57ba41059", "ثَاء": "ar/ba84c565afaf", "ثَوْرَة": "ar/bca8ddcf8df3", "جِيم": "ar/99ef7f98b34d", "جَبَل": "ar/adbdd000ab7d", "حَاء": "ar/73f724dcc674", "حُرِّيَّة": "ar/98537ac35c72", "خَاء": "ar/c38c24514397", "خُبْز": "ar/5d6bdcb54c0c", "دَال": "ar/21153ab95fc8", "دَار": "ar/9e435cb232e6", "ذَال": "ar/6b212eae2b53", "ذَاكِرَة": "ar/d48b68f5f65a", "رَاء": "ar/185dfb4ff646", "رُمَّان": "ar/ddeee03d3050", "زَاي": "ar/2dcf2343a377", "زَيْتُون": "ar/308c3755bd58", "سِين": "ar/d6d2992d2838", "سَلَام": "ar/3dc971ab22c0", "شِين": "ar/ef877713f61f", "شَمْس": "ar/a4631752ea08", "صَاد": "ar/2a46ee17a3ad", "صُمُود": "ar/4db78185d64a", "ضَاد": "ar/a2b742b5609a", "ضَوْء": "ar/b417bf67e64b", "طَاء": "ar/dd4742d108c5", "طَرِيق": "ar/6d3d3b178443", "ظَاء": "ar/e5a36b506e2b", "ظِلّ": "ar/b0e581fd7cc4", "عَيْن": "ar/965143345867", "غَيْن": "ar/9b95b48cee18", "غَزَّة": "ar/1530d7de9b75", "فَاء": "ar/727ba51a1214", "فِلَسْطِين": "ar/675c135f49d7", "قَاف": "ar/ac0acdb056ea", "قُدْس": "ar/1618accbd2b9", "كَاف": "ar/b5f21763f1a5", "كِتَاب": "ar/6a1dbd2b6617", "لَام": "ar/738b3a0066fc", "لَيْمُون": "ar/45a5bd12479c", "مِيم": "ar/ccac3fc47ac2", "مَاء": "ar/c3daec4c69c0", "نُون": "ar/65beecb0197f", "نَخْلَة": "ar/adc741788769", "هَاء": "ar/fb14b28122a2", "هُوِيَّة": "ar/babc1ca573b2", "وَاو": "ar/bc4941befc5e", "وَطَن": "ar/37d51a406fff", "يَاء": "ar/249ad34274e9", "يَافَا": "ar/5683e5729545", "نَكْبَة": "ar/0075711940b1", "مَنْكُوب": "ar/62c62753d88e", "مَنْكِب": "ar/81b619b3f914", "صَامِد": "ar/ef7fbba9a3a7", "الصَّمَد": "ar/60fff9b7020f", "اِنْتِفَاضَة": "ar/670b2e3d079d", "نَفَضَ": "ar/2a7cd9e9664a", "نَفْض": "ar/aa5bf9ba6f5e", "عَوْدَة": "ar/29f13491653d", "عَادَ": "ar/7e025f631008", "عِيد": "ar/4688632e1716", "عَادَة": "ar/fe0f09360d79", "مُوَاطِن": "ar/f61319f2fa8e", "مُسْتَوْطَنَة": "ar/9f6a44f7d56c", "اِسْتِيطَان": "ar/ad4f56813f10", "اِحْتِلَال": "ar/141b3eaae249", "حَلّ": "ar/61e464225857", "مَحَلّ": "ar/816ccf43eda4", "حَلَال": "ar/40312f887310", "خَيْمَة": "ar/bbad3a9deb11", "مُخَيَّم": "ar/eb5c5c94ab41", "غُرْبَة": "ar/045c2dacfeb7", "غَرِيب": "ar/993cae5024ba", "غَرْب": "ar/ffbad917cfaa", "مَغْرِب": "ar/468ea857b4b2", "قِيمَة": "ar/161e358f877d", "مُقَاوَمَة": "ar/8ac6c0f6ddd9", "قَوْم": "ar/b4bc20bc6598", "إِقَامَة": "ar/23b08cc8c0b4", "عَمَل": "ar/f32d74a1c474", "عَامِل": "ar/bddaf54d4905", "عُمْلَة": "ar/b5432dd89821", "مَعْمَل": "ar/8fb55c048df9", "نَقْد": "ar/266651745f55", "نَاقِد": "ar/a358efb4df13", "نُقُود": "ar/89a9a2000a7a", "سِلْعَة": "ar/8771d33bcb4c", "سِلَع": "ar/765f431d2836", "رَأْس": "ar/e9c9e0467d4e", "رَأْسُمَالِيَّة": "ar/af701fcda320", "رَئِيس": "ar/6583d109a5be", "كَاتِب": "ar/f582f4c16b43", "مَكْتَبَة": "ar/a3aa3e45f3f0", "مَكْتُوب": "ar/45186edade7a", "القدس": "ar/86b7d5a8c121", "بيت لحم": "ar/4d31afab64d7", "رام الله": "ar/5a8db81de957", "نابلس": "ar/455346bb8da7", "الخليل": "ar/a0948fcdda80", "أريحا": "ar/262c21de21f2", "طولكرم": "ar/c33ba78ac02d", "جنين": "ar/b897d812fb5a", "غزة": "ar/6d66dcb4c151", "خان يونس": "ar/dea00db09134", "دير البلح": "ar/c377e67293d0", "رفح": "ar/05db434ac885", "بئر السبع": "ar/da2d34cc9677", "الرملة": "ar/293a9fb8b1cf", "يافا": "ar/62011f793a64", "عكا": "ar/7398cfd60476", "بيت": "ar/61922e933789", "بئر": "ar/ec962bded132", "عين": "ar/255340755850", "دير": "ar/2692f57cff01", "خربة": "ar/1c43f2ad4308", "تل": "ar/ff0c86253176", "جبل": "ar/aed3c1df39ba", "وادي": "ar/704c2ac5c288", "كفر": "ar/10808053fb89", "مجدل": "ar/606da014a163", "رأس": "ar/fbca81f53916", "مرج": "ar/0481ebb516e7", "خان": "ar/aedbed257ddd", "طور": "ar/73b377761190", "نهر": "ar/dcf37e2e9bc5", "قلعة": "ar/7c99502201d7", "حرف": "ar/430b4133be15", "صمود": "ar/914fda71bb34", "زيتون": "ar/9d9ca114980b", "ذاكرة": "ar/d1aa35a66708", "عودة": "ar/43987f9b5140", "حرية": "ar/1b792478d171", "قيمة": "ar/a4bafa950576", "صفر": "ar/2e87e10e7fc2", "واحد": "ar/85f2587df988", "اثنان": "ar/9750da6e3814", "ثلاثة": "ar/5a212cb534bd", "أربعة": "ar/5bf05f9581cf", "خمسة": "ar/983f215904d7", "ستة": "ar/c56504fbb296", "سبعة": "ar/7c67be66b8f1", "ثمانية": "ar/92b51e1ddce4", "تسعة": "ar/b03f60c0d524", "Em 1945 viviam na Palestina cerca de 1,8 milhão de pessoas; dois terços eram árabes palestinos, muçulmanos e cristãos.": "pt/3db57f96170e", "Yafa era a maior cidade árabe da Palestina e o porto da laranja de Jaffa, exportada para a Europa.": "pt/0b27b62c3677", "No vale de Marj Ibn Amer (Jezreel), terras vendidas nos anos 1920 por proprietários ausentes, como a família Sursock, de Beirute, levaram à expulsão dos camponeses arrendatários.": "pt/ded6bb4af244", "Em 29 de novembro de 1947, a Assembleia Geral da ONU aprova a Resolução 181, por 33 votos a 13, com 10 abstenções.": "pt/1144c6d72cb9", "Yafa ficaria como um enclave do Estado árabe, cercado pelo território proposto para o Estado judeu.": "pt/f67bcb3db7ff", "Jerusalém e Belém formariam um corpus separatum, sob regime internacional.": "pt/e9c91d1282b4", "Em 9 de abril de 1948, o massacre de Deir Yassin, nos arredores de Jerusalém, espalha o medo pelas aldeias.": "pt/ff2dfcb8417f", "Em julho de 1948, dezenas de milhares de moradores de al-Lidd e al-Ramla são expulsos e obrigados a partir a pé, em pleno verão.": "pt/62d80a771fae", "A pequena Faixa de Gaza recebe cerca de 200 mil refugiados, e sua população mais que triplica.": "pt/2330a127d2db", "Junho de 1967: em seis dias, Israel ocupa a Cisjordânia, Jerusalém Oriental e Gaza, além do Golã e do Sinai.": "pt/aa6891af32b0", "Em Jerusalém, dias depois da conquista, o Bairro Magrebino, junto ao Muro das Lamentações, é demolido e seus moradores expulsos.": "pt/f6e19047dbda", "Imwas, Yalu e Bayt Nuba, no saliente de Latrun, são destruídas; sobre elas é criado o Parque Canadá.": "pt/fb9c6260dfb2", "Em novembro, a Resolução 242 do Conselho de Segurança pede a retirada de territórios ocupados no conflito.": "pt/43898c16d379", "Em setembro de 1995, Oslo II divide a Cisjordânia em Áreas A, B e C. A divisão deveria durar só cinco anos.": "pt/0bc55054d472", "Em Hebron, o protocolo de 1997 divide a cidade em H1, sob a Autoridade Palestina, e H2, sob controle israelense, com colonos no centro histórico.": "pt/b1a9275ae8c3", "A Área C, 60% da Cisjordânia, concentra a maior parte das terras agrícolas, das pastagens e da água.": "pt/9f4559582b08", "Em 2002 começa a construção do Muro. Em 2004, a Corte Internacional de Justiça conclui que o trecho dentro da Cisjordânia é contrário ao direito internacional.": "pt/b4ce71a72942", "Em 2005, Israel retira cerca de 8 mil colonos de Gaza (Gush Katif), mas mantém o controle das fronteiras, do mar e do espaço aéreo.": "pt/9ae1dfcb77df", "A partir de 2007, o bloqueio restringe a entrada de bens e a saída de pessoas de Gaza.": "pt/5f2f7aa78b1d", "Em julho de 2024, a Corte Internacional de Justiça declara ilegal a ocupação dos territórios palestinos e pede seu fim o mais rápido possível.": "pt/abb9c984a1b2", "O cessar-fogo de outubro de 2025 traça a Linha Amarela; a população se espreme na faixa a oeste da linha.": "pt/516fc60e50a8"};
        const AUDIO_BARE = {};
        Object.keys(AUDIO_MAP).forEach(k => { if (AUDIO_MAP[k].startsWith('ar/')) { const b = k.replace(/[ً-ْٰـ]/g, ''); if (!(b in AUDIO_BARE)) AUDIO_BARE[b] = AUDIO_MAP[k]; else if (AUDIO_BARE[b] !== AUDIO_MAP[k]) AUDIO_BARE[b] = null; } });
        const AUD = { a: null };
        function audioFile(text) {
            const t = String(text || '').normalize('NFC').trim();
            if (AUDIO_MAP[t]) return AUDIO_MAP[t];
            const b = t.replace(/[ً-ْٰـ]/g, '');
            return AUDIO_BARE[b] || null;
        }
        // toca a gravação; devolve false se não houver gravação para o texto
        function audioPlay(text, opts) {
            opts = opts || {};
            const f = audioFile(text); if (!f) return false;
            audioStop();
            const a = new Audio(AUDIO_BASE + f + '.mp3');
            a.preload = 'auto';
            if (opts.rate) a.playbackRate = opts.rate;
            AUD.a = a;
            let failed = false;
            const fail = () => { if (failed || AUD.a !== a) return; failed = true; if (opts.onfail) opts.onfail(); };
            a.addEventListener('error', fail, { once: true });
            if (opts.onend) a.addEventListener('ended', () => { if (AUD.a === a) opts.onend(); }, { once: true });
            if (opts.ontime) a.addEventListener('timeupdate', () => { if (a.duration) opts.ontime(a.currentTime / a.duration); });
            const p = a.play();
            if (p && p.catch) p.catch(err => { if (err && err.name === 'NotAllowedError') { showToast('Toque de novo para liberar o som.'); if (opts.onblock) opts.onblock(); } else fail(); });
            return true;
        }
        function audioStop() { if (AUD.a) { try { AUD.a.pause(); } catch (e) {} AUD.a = null; } }

        // árabe: gravação do site primeiro; depois a voz do aparelho; depois a voz online
        function langSpeak(text, fallbackWord) {
            if ('speechSynthesis' in window) speechSynthesis.cancel();
            if (audioPlay(text, { rate: langRate() / .8, onfail: () => langSpeakTTS(text, fallbackWord) })) return;
            langSpeakTTS(text, fallbackWord);
        }

        // ---------- narração da história (voz feminina em português) ----------
        const NARR = { on: SafeStorage.get('almizan_narr') !== '0', tok: 0 };
        function narrPtVoice() {
            if (!('speechSynthesis' in window)) return null;
            const vs = (speechSynthesis.getVoices() || []).filter(v => /^pt/i.test(v.lang));
            const fem = /francisca|maria|luciana|vit[oó]ria|thalita|helo[ií]sa|fernanda|female|feminina|joana|raquel/i;
            return vs.find(v => /pt[-_]BR/i.test(v.lang) && fem.test(v.name)) || vs.find(v => fem.test(v.name)) || vs.find(v => /pt[-_]BR/i.test(v.lang)) || vs[0] || null;
        }
        function narrUI(state) {
            const b = document.getElementById('hist-cap-voice'); if (!b) return;
            b.classList.toggle('is-on', NARR.on);
            b.classList.toggle('is-talk', state === 'talk');
            b.setAttribute('aria-pressed', NARR.on ? 'true' : 'false');
            b.title = NARR.on ? 'Narração ligada: toque para desligar' : 'Narração desligada: toque para ligar';
        }
        function narrProg(k) { const i = document.getElementById('hist-cap-vbar'); if (i) i.style.width = (k * 100).toFixed(1) + '%'; }
        function histNarrate(s) {
            clearTimeout(HSTORY.timer); audioStop();
            if ('speechSynthesis' in window) speechSynthesis.cancel();
            const tok = ++NARR.tok;
            narrProg(0);
            if (HSTORY.paused || !HSTORY.on) { narrUI(); return; }
            const timed = () => { HSTORY.timer = setTimeout(() => { if (tok === NARR.tok) histStoryGo(HSTORY.i + 1); }, Math.max(6500, s.t.length * 70)); };
            if (!NARR.on) { narrUI(); timed(); return; }
            const next = () => { if (tok !== NARR.tok || !HSTORY.on || HSTORY.paused) return; narrUI(); narrProg(1); HSTORY.timer = setTimeout(() => { if (tok === NARR.tok) histStoryGo(HSTORY.i + 1); }, 1200); };
            const tts = () => {
                if (tok !== NARR.tok) return;
                const v = narrPtVoice();
                if (!v) { narrUI(); timed(); return; }
                const u = new SpeechSynthesisUtterance(s.t); u.voice = v; u.lang = v.lang; u.rate = 1;
                u.onend = next; u.onerror = () => { if (tok === NARR.tok) { narrUI(); timed(); } };
                speechSynthesis.speak(u);
            };
            narrUI('talk');
            if (!audioPlay(s.t, { onend: next, onfail: tts, ontime: narrProg, onblock: () => { narrUI(); timed(); } })) tts();
            // rede de segurança: se o áudio travar, a história continua sozinha
            HSTORY.timer = setTimeout(() => { if (tok === NARR.tok && HSTORY.on && !HSTORY.paused) histStoryGo(HSTORY.i + 1); }, Math.max(14000, s.t.length * 120));
        }
        function narrToggle() {
            NARR.on = !NARR.on; SafeStorage.set('almizan_narr', NARR.on ? '1' : '0');
            if (HSTORY.on) histNarrate(HSTORY.flat[HSTORY.i]); else narrUI();
            showToast(NARR.on ? 'Narração ligada.' : 'Narração desligada: os passos avançam sozinhos.');
        }
        function narrHalt() { NARR.tok++; audioStop(); if ('speechSynthesis' in window) speechSynthesis.cancel(); narrUI(); }

        // ---------- cartões de memória: a rodada ----------
        function srsStart() {
            const D = srsData(), cards = srsDeckCards(LANG.srsDeck, LANG.srsTag), now = Date.now();
            const due = cards.filter(c => D.cards[c.id] && D.cards[c.id].due <= now).sort(() => Math.random() - .5);
            const fresh = cards.filter(c => !D.cards[c.id]);
            LANG.srsQ = due.concat(fresh).slice(0, SRS_ROUND);
            LANG.srsRound = { total: LANG.srsQ.length, done: 0, ok: 0 };
            LANG.srsPrev = null;
            srsRenderTags();
            srsRenderBoxes(cards);
            srsNext();
        }
        function srsRenderTags() {
            const el = document.getElementById('srs-tags'); if (!el) return;
            if (LANG.srsDeck !== 'fichas') { el.hidden = true; el.innerHTML = ''; return; }
            const all = srsGrimCards(), cnt = {};
            all.forEach(c => c.tags.forEach(t => { cnt[t] = (cnt[t] || 0) + 1; }));
            if (LANG.srsTag && !cnt[LANG.srsTag]) LANG.srsTag = '';
            const chip = (t, n, label) => `<button class="srs-tag${(LANG.srsTag || '') === t ? ' is-on' : ''}" data-tag="${esc(t)}" onclick="srsTag(this.dataset.tag)">${esc(label)} <small>${n}</small></button>`;
            el.hidden = !all.length;
            el.innerHTML = all.length ? chip('', all.length, 'Todas as fichas') + Object.keys(cnt).sort().map(t => chip(t, cnt[t], '#' + t)).join('') : '';
        }
        function srsRenderBoxes(cards) {
            const el = document.getElementById('srs-boxes'); if (!el) return;
            const D = srsData(); cards = cards || srsDeckCards(LANG.srsDeck, LANG.srsTag);
            const now = Date.now(), day = 864e5, t0 = new Date().setHours(0, 0, 0, 0);
            let nNew = 0, nLearn = 0, nDue = 0, nOk = 0; const fc = [0, 0, 0, 0, 0, 0, 0];
            cards.forEach(c => {
                const x = D.cards[c.id];
                if (!x) { nNew++; return; }
                if (x.due <= now) { nDue++; return; }
                if (x.st === 1 || x.st === 3) nLearn++; else nOk++;
                const k = Math.floor((x.due - t0) / day); if (k >= 0 && k < 7) fc[k]++;
            });
            const max = Math.max(1, ...fc);
            const lbl = k => k === 0 ? 'hoje' : k === 1 ? 'amanhã' : new Date(t0 + k * day + 36e5 * 12).toLocaleDateString('pt-BR', { weekday: 'short' }).replace('.', '');
            el.innerHTML = `<div class="srs-sum">
                    <div class="is-due"><b>${nDue}</b><span>para revisar agora</span></div>
                    <div><b>${nNew}</b><span>nunca vistos</span></div>
                    <div><b>${nLearn}</b><span>voltam daqui a pouco</span></div>
                    <div><b>${nOk}</b><span>em dia</span></div></div>
                <p class="srs-fc-h">Revisões marcadas para os próximos 7 dias</p>
                <div class="srs-fc">${fc.map((n, k) => `<div><b>${n}</b><i style="height:${Math.round(n / max * 100)}%"></i><small>${lbl(k)}</small></div>`).join('')}</div>
                <p class="srs-legend">Cada cartão tem a própria data. O que você acerta com facilidade demora mais a voltar; o que erra volta logo. A meta é lembrar ${Math.round(srsRet() * 100)}% dos cartões na hora da revisão, e ela muda em Ajustes, na parte de Estudo.${D.from === 'leitner' ? ' O progresso das caixas antigas veio junto, cartão por cartão, com as mesmas datas.' : ''}</p>`;
        }
        function srsProgress() {
            const r = LANG.srsRound || { total: 0, done: 0 };
            const p = document.getElementById('srs-prog'); if (!p) return;
            p.innerHTML = r.total ? `<span>Rodada: cartão <b>${Math.min(r.done + 1, r.total)}</b> de <b>${r.total}</b></span><div><i style="width:${(r.done / r.total * 100).toFixed(1)}%"></i></div>` : '';
        }
        function srsNext() {
            const el = document.getElementById('srs-card'); if (!el) return;
            const c = LANG.srsQ.shift();
            LANG.srsCard = c; LANG.srsPrev = null;
            el.classList.remove('is-flip');
            srsRateUI(false);
            srsProgress();
            if (!c) {
                const r = LANG.srsRound || { total: 0, ok: 0 };
                const D = srsData(), cards = srsDeckCards(LANG.srsDeck, LANG.srsTag), now = Date.now();
                if (LANG.srsDeck === 'erros' && !cards.length) {
                    el.innerHTML = `<div class="srs-done srs-empty"><b>Nenhum erro guardado ainda</b>
                        <p>Quando você erra uma pergunta nos desafios (nomes de lugar, quem pensou isso, teste rápido do Território) ou marca que errou a pergunta antes de um texto, ela vira cartão aqui e volta no dia seguinte.</p>
                        <p>Acertar no chute também guarda o cartão, para fixar de verdade.</p></div>`;
                    return;
                }
                if (LANG.srsDeck === 'fichas' && !cards.length) {
                    el.innerHTML = `<div class="srs-done srs-empty"><b>Nenhum cartão de ficha ainda</b>
                        <p>No grimório, escreva uma linha com a pergunta, dois-pontos duplos e a resposta:</p>
                        <code>Quem escreveu O Colapso da Modernização? :: Robert Kurz</code>
                        <p>A linha vira um cartão aqui, e as etiquetas da ficha (#kurz, #gaza) viram baralhos. Mudar a resposta no grimório muda o cartão; apagar a linha tira o cartão.</p>
                        <button class="lang-btn" onclick="event.stopPropagation();switchTab('biblioteca')">Abrir o grimório</button></div>`;
                    return;
                }
                const more = cards.some(x => !D.cards[x.id] || D.cards[x.id].due <= now);
                const next = cards.reduce((m, x) => { const y = D.cards[x.id]; return y && y.due > now ? Math.min(m, y.due) : m; }, Infinity);
                el.innerHTML = `<div class="srs-done"><span lang="ar">أحسنتِ</span><b>aḥsanti, "muito bem"</b>
                    <p>${r.total ? `Rodada concluída: ${r.ok} de ${r.total} você já sabia.` : 'Nada para revisar agora neste baralho.'} ${more ? 'Ainda há cartões esperando.' : (isFinite(next) ? 'O próximo volta ' + srsWhen(next - now) + '.' : '')}</p>
                    ${more ? '<button class="lang-btn is-main" onclick="event.stopPropagation();srsStart()">Fazer outra rodada</button>' : ''}</div>`;
                return;
            }
            const x = srsData().cards[c.id];
            const tag = x ? (SRS_STATE[x.st] || 'Revisão') : 'Nova';
            if (c.txt) {
                el.innerHTML = `<div class="srs-in">
                    <div class="srs-face srs-front srs-txt"><em>${tag}</em><p class="srs-q">${esc(c.f)}</p><small>Pense na resposta e toque no cartão para conferir.</small></div>
                    <div class="srs-face srs-back srs-txt"><p class="srs-q2">${esc(c.f)}</p><b>${esc(c.b)}</b><p>${esc(c.s)}</p><small>Agora diga com sinceridade como foi, nos botões abaixo.</small></div></div>`;
            } else {
                const ask = LANG.srsDeck === 'letras' ? 'Qual é o nome desta letra e que som ela tem?' : 'O que esta palavra quer dizer e como se lê?';
                el.innerHTML = `<div class="srs-in">
                    <div class="srs-face srs-front"><em>${tag}</em><span lang="ar" dir="rtl">${esc(c.f)}</span><p>${ask}</p><small>Pense na resposta e toque no cartão para conferir.</small></div>
                    <div class="srs-face srs-back"><span lang="ar" dir="rtl">${esc(c.f)}</span><b>${esc(c.b)}</b><p>${esc(c.s)}</p><small>Agora diga com sinceridade como foi, nos botões abaixo.</small></div></div>`;
            }
            srsRenderBoxes();
        }
        // calcula agora as quatro respostas possíveis; o botão apertado usa exatamente a data que mostrou
        function srsPreview() {
            const c = LANG.srsCard, f = srsF(); if (!c || !f) return null;
            const now = new Date(), x = srsData().cards[c.id];
            const card = x ? srsToLib(x) : srsLib().createEmptyCard(now);
            LANG.srsPrev = { id: c.id, at: +now, res: f.repeat(card, now) };
            return LANG.srsPrev;
        }
        function srsRateUI(on) {
            const w = document.getElementById('srs-rate'); if (!w) return;
            w.classList.toggle('is-open', !!on);
            const c = LANG.srsCard; if (!c || !on) return;
            const p = srsPreview();
            if (!p) srsEnsureLib();
            for (let g = 1; g <= 4; g++) {
                const e = document.getElementById('srs-r' + g);
                if (e) e.textContent = p ? 'volta ' + srsWhen(+p.res[g].card.due - p.at) : 'calculando…';
            }
        }
        function srsFlip() {
            const el = document.getElementById('srs-card'); if (!el || !LANG.srsCard) return;
            const on = !el.classList.contains('is-flip');
            el.classList.toggle('is-flip', on);
            srsRateUI(on);
            if (on && SafeStorage.get('almizan_srs_say') !== '0') srsSay();
        }
        function srsKey(e) {
            if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); srsFlip(); return; }
            const g = '1234'.indexOf(e.key) + 1;
            const el = document.getElementById('srs-card');
            if (g && el && el.classList.contains('is-flip')) { e.preventDefault(); srsRate(g); }
        }
        function srsRate(g) {
            const c = LANG.srsCard; if (!c) return;
            const el = document.getElementById('srs-card');
            if (el && !el.classList.contains('is-flip')) { srsFlip(); return; }
            let p = LANG.srsPrev && LANG.srsPrev.id === c.id ? LANG.srsPrev : srsPreview();
            if (p && Date.now() - p.at > 30 * 6e4) p = srsPreview();   // cartão ficou virado por muito tempo: recalcula
            if (!p) { srsEnsureLib(); showToast('O agendador dos cartões ainda está carregando. Tente de novo em um instante.'); return; }
            g = Math.min(4, Math.max(1, Math.round(+g) || 3));
            const nx = p.res[g].card, D = srsData();
            D.cards[c.id] = srsFromLib(nx);
            const dk = srsDayKey(); D.days[dk] = (D.days[dk] || 0) + 1;
            const ks = Object.keys(D.days).sort(); while (ks.length > 400) delete D.days[ks.shift()];
            srsSave();
            LANG.srsPrev = null;
            LANG.srsRound.done++;
            if (g >= 3) LANG.srsRound.ok++;
            const wait = +nx.due - Date.now();
            let msg;
            if (wait < 60 * 6e4) {
                LANG.srsQ.splice(Math.min(3, LANG.srsQ.length), 0, c); LANG.srsRound.total++;
                msg = g === 1 ? 'Volta daqui a pouco, nesta mesma rodada.' : 'Ainda está fixando: volta daqui a pouco, nesta rodada.';
            } else msg = 'Volta ' + srsWhen(wait) + '.';
            const f = document.getElementById('srs-flash'); if (f) { f.textContent = msg; f.classList.remove('is-in'); void f.offsetWidth; f.classList.add('is-in'); }
            srsRenderBoxes();
            srsNext();
            srsRenderHoje();
        }
        function srsSayToggle(on) { SafeStorage.set('almizan_srs_say', on ? '1' : '0'); }

        // ---------- cinema: Palestina no Cinemamed 2026 ----------
        const CMED_SRC = 'https://www.palestinefilminstitute.org/en/cinemamed-2026';
        const CMED_IMG = 'https://images.squarespace-cdn.com/content/v1/5ae96502f793926d929a527e/';
        const CMED = [
            { g: 'gaza', t: 'On the Sea Road', d: 'Fitnat Waked', f: 'Documentário longo · 75 min · em pós-produção', i: '66c428ea-ad50-49fc-8f2e-15abb0624dd4/ON+THE+SEA+ROAD+STILL2+-+Fitnat+Waked.jpg', u: CMED_SRC + '/on-the-sea-road',
              s: 'Durante a guerra, uma palestina com cidadania israelense, em Yafa, e Nour, em Khan Yunis, viram amigas num programa online de jornalismo cidadão. As duas filmam a própria vida e trocam tudo pelo WhatsApp; com o cansaço, as conversas vão ficando mais curtas.' },
            { g: 'gaza', t: '+477 Nights', d: 'Aisha Adle', f: 'Documentário longo · 90 min · em pós-produção', i: '0d8a6317-804c-455c-9f66-d65cd85a0719/%2B477Nights_projectstil.png', u: CMED_SRC + '/477-nights',
              s: 'A diretora registra os próprios três anos de deslocamento, desde outubro de 2023, num filme rodado só à noite. Quatro mulheres, Ghalia, Faiza, Farah e Hadeel, contam a guerra ao lado dela.' },
            { g: 'gaza', t: 'Where the Light Rests', d: 'Islam Tuaima', f: 'Documentário curto · 15 min · em pós-produção', i: 'dcc23b47-45b8-43ef-9442-e465e9a3816b/%D8%AD%D9%8A%D8%AB+%D9%8A%D9%86%D8%A7%D9%85+%D8%A7%D9%84%D9%86%D9%88%D8%B1+2+-+%D8%A7%D9%95%D8%B3%D9%84%D8%A7%D9%85+%D8%B7%D8%B9%D9%8A%D9%85%D8%A9Where+TheLightRests_IslamTuaima.jpg', u: CMED_SRC + '/where-the-light-rests',
              s: 'Acompanha a rotina de Asmaa El-Masri, entre leitura, escrita, dança sufi e boxe, e a sua recuperação depois de uma crise de saúde mental, com imagens de arquivo e vozes de crianças.' },
            { g: 'gaza', t: 'Zanana', d: 'Bisan Owda', f: 'Documentário longo · 60 min · em pós-produção', i: '1795476832828-QA5INO4W5SF7MMSZ5E18/Still_Zanana.png', u: CMED_SRC + '/zanana',
              s: 'Famílias deslocadas em Gaza vivem sob o zumbido constante do drone que dá nome ao filme. Um dia inteiro, que inclui o ataque a um carro num campo de deslocados e o enterro das vítimas.' },
            { g: 'fest', t: 'Citizen Osama', d: 'Ahmed Hassouna', f: 'Documentário · Palestina, 2026 · 69 min', i: '1793591770833-81TNDGX3BSC1GBVDH5ZS/citizen+osama.webp', u: 'https://cinemamed.be/film/citizen-osama/',
              s: 'No norte de Gaza, o ex-fotógrafo Osama vira documentarista da guerra enquanto tenta proteger a mulher e o filho recém-nascido, filmando a destruição em meio à fome e ao luto.' },
            { g: 'fest', t: 'Coyotes', d: 'Said Zagha', f: 'Ficção, curta · Jordânia e Palestina, 2025 · 20 min', i: '1795535868422-2D1OHQ72CLEUZKVUC6XP/COYOTES_Still-1.jpg', u: 'https://cinemamed.be/film/coyotes/',
              s: 'Uma cirurgiã palestina volta para casa de madrugada, depois de um plantão, por uma estrada isolada da Cisjordânia, e o que acontece no caminho vira a sua vida do avesso.' },
            { g: 'fest', t: 'Summer Meadow', o: "L'estive", d: 'Naël Khleifi e Lisa Debauche', f: 'Entre ficção e documentário · França, 2026 · 65 min', i: '1795535910932-8BOUN833A98AW4I97HWO/Screenshot+2026-11-24+at+10.58.23%E2%80%AFAM.png', u: 'https://cinemamed.be/film/lestive/',
              s: 'Hana, aprendiz de pastora isolada nos Alpes, longe do Líbano onde nasceu, é tirada da solidão por Lisa, que chega para ajudar com os animais e a leva a reencontrar a própria história.' },
            { g: 'fest', t: 'Revolutionaries Never Die', d: 'Mohanad Yaqubi', f: 'Documentário · Bélgica, Líbano e Palestina, 2026 · 81 min', i: '1793591481973-86RHT0EK968PUEH2Z51A/rnd.webp', u: 'https://cinemamed.be/film/les-revolutionnaires-ne-meurent-jamais/',
              s: 'Um cineasta tenta entender o convite que a diretora libanesa Jocelyne Saab lhe fez dois meses antes de morrer, e que ele nunca respondeu. O filme vira um retrato da vida, da política e da arte dela.' },
            { g: 'fest', t: 'Survive', o: 'Survivre', d: 'Delphine Noels, com Ahmed Almoghrabi', f: 'Documentário · 2026 · 102 min', i: '1795535999958-K9X8BEWXUFYVC9U4JJ0Y/Screenshot+2026-11-24+at+10.59.51%E2%80%AFAM.png', u: 'https://cinemamed.be/film/survivre/',
              s: 'Ao saber que tem uma doença terminal, a cineasta decide deixar um registro para as filhas. O filme conta o encontro dela com Ahmed Almoghrabi, chefe de cirurgia do Hospital Nasser, em Gaza, durante os bombardeios.' },
            { g: 'fest', t: "Yesterday the Eye Didn't Sleep", o: 'Une disparition', d: 'Rakan Mayasi', f: 'Ficção · Líbano, 2026 · 100 min', i: '1795535700656-KHBXF7PY0AYF2A30FLCE/Yesterday-The-Eye-Did-Not-Sleep.jpg', u: 'https://cinemamed.be/film/une-disparition/',
              s: 'Uma jovem desaparece numa aldeia beduína do vale do Bekaa, perto da fronteira síria. Na busca, o primo Yasser mata sem querer um homem de um clã rival, e as irmãs dele são oferecidas como reparação para evitar a vingança.' }
        ];
        const CINE = { g: 'todos' };
        function cineRender(g) {
            if (g) CINE.g = g;
            const box = document.getElementById('cmed-grid'); if (!box) return;
            document.querySelectorAll('[data-cmed]').forEach(b => b.classList.toggle('is-on', b.dataset.cmed === CINE.g));
            const list = CMED.filter(m => CINE.g === 'todos' || m.g === CINE.g);
            box.innerHTML = list.map((m, k) => `<a class="cmed-card" href="${m.u}" target="_blank" rel="noopener noreferrer" style="--i:${k}">
                    <div class="cmed-img"><img src="${CMED_IMG + m.i}" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.parentNode.classList.add('is-noimg')"><span class="cmed-tag">${m.g === 'gaza' ? 'Feito em Gaza' : 'No festival'}</span><span class="cmed-ttl">${esc(m.t)}</span></div>
                    <div class="cmed-body"><h4>${esc(m.t)}${m.o ? ` <small>(${esc(m.o)})</small>` : ''}</h4><p class="cmed-dir">${esc(m.d)}</p><p class="cmed-f">${esc(m.f)}</p><p class="cmed-s">${esc(m.s)}</p><span class="cmed-go">Abrir a página do filme</span></div></a>`).join('');
        }

        function switchTabInner(tabKey) {
            if (tabKey === 'agua') tabKey = 'clima';
            if (tabKey !== 'territorio' && typeof HSTORY !== 'undefined' && HSTORY.on) histStoryStop();
            if (typeof audioStop === 'function') audioStop();
            // 3.4.2: cala a voz do aparelho e para o timer das letras em TODA troca de aba
            // (antes ficava num else e não acontecia indo para o Clima)
            if (typeof LANG !== 'undefined') clearInterval(LANG.formTimer);
            if ('speechSynthesis' in window) speechSynthesis.cancel();
            setTimeout(() => { if (typeof navShowActive === 'function') navShowActive(); }, 30);
            document.querySelectorAll('.tab-section').forEach(s => s.classList.remove('active'));
            const targetSec = document.getElementById('sec-' + tabKey);
            if (targetSec) targetSec.classList.add('active');

            ['hoje', 'mapa', 'territorio', 'capital', 'estante', 'livros', 'filosofia', 'arabe', 'artes', 'cozinha', 'clemesha', 'clima', 'antartida', 'timemachine', 'biblioteca', 'economia'].forEach(k => {
                const btn = document.getElementById('tabbtn-' + k);
                if (!btn) return;
                btn.classList.toggle('is-active', k === tabKey);
                btn.setAttribute('aria-current', k === tabKey ? 'page' : 'false');
            });

            if (tabKey === 'timemachine') { unseenNewsCount = 0; updateNewsTabBadge(); }
            motionAfterTab(tabKey);
            if (typeof pecasArmar === 'function') depoisDaTroca(() => { pecasArmar(tabKey); listasCurtas(); }, 60);
            if (tabKey === 'economia') depoisDaTroca(ecoInit, 20);
            if (tabKey === 'clemesha') depoisDaTroca(clemInit, 20);
            if (tabKey === 'arabe') depoisDaTroca(langInit, 20);
            if (tabKey === 'estante') depoisDaTroca(estanteArmar, 20);
            if (tabKey === 'capital') depoisDaTroca(capitalArmar, 20);
            if (tabKey === 'antartida') depoisDaTroca(antartidaArmar, 20);
            if (tabKey === 'livros') depoisDaTroca(livrosArmar, 20); else rastroAba(tabKey);
            if (tabKey === 'filosofia') depoisDaTroca(thInit, 20);
            if (tabKey === 'clima') depoisDaTroca(() => { agInit(); setTimeout(agFill, 300); }, 20);
            if (tabKey === 'cozinha') depoisDaTroca(cozinhaAbrir, 20);   // 3.9.0: script e receitas só agora
            if (tabKey === 'artes') depoisDaTroca(artsInit, 20);
            else if (typeof artsStopAll === 'function' && typeof ARTS !== 'undefined' && ARTS.inited) { artsStopAll(); if (typeof oficinasPausa === 'function') oficinasPausa(); }
            if (tabKey === 'territorio') depoisDaTroca(histInit, 20);
            else { if (typeof HIST !== 'undefined' && HIST.play) histTogglePlay(); if (typeof HSTORY !== 'undefined' && HSTORY.on) histStoryStop(); }
            if (tabKey === 'mapa') depoisDaTroca(() => { if (typeof svArmar === 'function') svArmar(); if (typeof rcArmar === 'function') rcArmar(); }, 120);   // 3.11.0: soberania vertical
            if (tabKey === 'mapa' && map) {
                depoisDaTroca(() => map.invalidateSize(), 0);
            } else if (tabKey === 'mapa') {
                initRealMap();
            }
            if (tabKey === 'clima') {
                depoisDaTroca(() => {
                    initThermalSectorMap();
                    if (thermalMap) thermalMap.invalidateSize();
                    drawElNinoChart();
                }, 40);
            }
        }

        function toggleSettingsModal() {
            const m = document.getElementById('settings-modal');
            if (!m) return;
            if (m.classList.contains('hidden') && typeof prefRenderPanel === 'function') prefRenderPanel();
            m.classList.toggle('hidden');
            m.classList.toggle('flex');
            if (m.classList.contains('hidden')) janelaSolta(m); else janelaFoco(m);
        }

        const SETTINGS_KEY = 'almizan_settings_v9';
        let appSettings = readJSON(SETTINGS_KEY, {}, 'obj');   // 3.8.1: tipo conferido, estragado vira resgate
        function saveSetting(k, v) { try { Object.assign(appSettings, JSON.parse(localStorage.getItem(SETTINGS_KEY)) || {}); } catch (e) {} appSettings[k] = v; SafeStorage.set(SETTINGS_KEY, JSON.stringify(appSettings)); }

        function setVisualTheme(theme, silent = false) {
            document.body.classList.remove('oliveira-theme', 'tatreez-theme', 'mediterraneo-theme', 'roma-theme', 'areia-theme', 'anil-theme', 'calcario-theme', 'witch-theme', 'light-theme', 'high-contrast-theme', 'oled-theme', 'amber-theme', 'druid-theme', 'gothic-theme', 'angelic-theme', 'demonic-theme');
            const map = { witch: 'witch-theme', light: 'light-theme', 'high-contrast': 'high-contrast-theme', oled: 'oled-theme', amber: 'amber-theme', druid: 'druid-theme', gothic: 'gothic-theme', angelic: 'angelic-theme', demonic: 'demonic-theme' };
            if (map[theme]) document.body.classList.add(map[theme]);
            else if (theme !== 'noite' && !PREF_EXTRA_THEMES.includes(theme + '-theme')) document.body.classList.add('anil-theme');   // 4.0.0: a cara padrão é o Anil de Majdal
            saveSetting('theme', theme);
            if (typeof ecoOnThemeChange === 'function') ecoOnThemeChange();
            if (typeof prefApply === 'function') prefApply();
            if (!silent) showToast('Tema alterado.');
        }

        function setFontScale(px, silent = false) {
            document.documentElement.style.fontSize = px;
            saveSetting('fontScale', px);
            if (!silent) showToast("Escala tipográfica ajustada!");
        }

        function toggleAccessibleFont(enabled, silent = false) {
            document.body.classList.toggle('accessible-font', enabled);
            saveSetting('accessibleFont', !!enabled);
            if (!silent) showToast(enabled ? "Fonte de alta legibilidade ativada!" : "Fonte clássica restaurada.");
        }

        function setLineSpacing(val, silent = false) {
            document.documentElement.style.setProperty('--line-spacing', val);
            saveSetting('lineSpacing', val);
            if (!silent) showToast("Espaçamento entre linhas atualizado!");
        }

        function setColorblindMode(cls, silent = false) {
            document.body.classList.remove('cb-protanopia', 'cb-deuteranopia', 'cb-tritanopia');
            if (cls && cls !== 'none') document.body.classList.add(cls);
            saveSetting('colorblind', cls || 'none');
            if (!silent) showToast("Filtro cromático de acessibilidade atualizado!");
        }

        function toggleReduceMotion(enabled, silent = false) {
            document.body.classList.toggle('reduce-motion', enabled);
            saveSetting('reduceMotion', !!enabled);
            if (enabled) motionClearAll();
            if (typeof prefApply === 'function') prefApply();
            if (!silent) showToast(enabled ? "Animações pausadas para conforto visual." : "▶ Animações suaves ativadas.");
        }

        function applySavedSettings() {
            const theme = appSettings.theme || SafeStorage.get('almizan_visual_theme_v8') || 'default';
            setVisualTheme(theme, true);
            const sel = document.getElementById('theme-select-control');
            if (sel) sel.value = theme;
            if (appSettings.fontScale) setFontScale(appSettings.fontScale, true);
            if (appSettings.lineSpacing) setLineSpacing(appSettings.lineSpacing, true);
            if (appSettings.accessibleFont) {
                toggleAccessibleFont(true, true);
                const c = document.getElementById('acc-font-toggle'); if (c) c.checked = true;
            }
            if (appSettings.reduceMotion) {
                toggleReduceMotion(true, true);
                const c = document.getElementById('reduce-motion-toggle'); if (c) c.checked = true;
            }
            if (appSettings.colorblind && appSettings.colorblind !== 'none') {
                setColorblindMode(appSettings.colorblind, true);
                const c = document.getElementById('cb-select'); if (c) c.value = appSettings.colorblind;
            }
            updateNotifyButton();
        }

        // ===== Backup completo =====
        // 3.4.2: chaves que entram no backup como texto puro, além das que já tinham campo próprio.
        // Chave nova que guarde algo da pessoa deve entrar aqui para nunca ficar de fora do backup.
        const BACKUP_EXTRA_KEYS = {
            watchlist: 'almizan_watchlist_v28',          // lista de filmes
            grimoireVersions: 'almizan_grimoire_versions_v13',
            grimoirePrefs: 'almizan_grimoire_prefs_v13',
            srsSay: 'almizan_srs_say',                   // voz nos cartões
            narr: 'almizan_narr',                        // narração
            autoFreeze: 'almizan_autofreeze',            // salvamento automático ligado/desligado
            vaultRescue: 'almizan_tm_vault_rescue',      // cópia de resgate de um cofre corrompido
            preQ: 'almizan_preq_v1',                     // palpites e respostas das perguntas antes do texto
            qzThink: 'almizan_qz_think',                 // pensar antes das opções ligado/desligado
            qzLog: 'almizan_qz_log_v1',                  // acertos e certeza de cada resposta (painel O que você sabe)
            grimVisual: 'almizan_grimorio_visual_v1',    // 4.3.0: capa, papel e letra do caderno
            perfis: 'almizan_perfis_v1',                 // 4.3.0: perfis de ajustes guardados
            estante: 'almizan_estante_v1',               // 4.2.3: o que já foi lido na Estante
            livros: 'almizan_livros_v1',                 // 4.5.0: quero ler, já li e onde parou em cada livro
            pecas: 'almizan_pecas_v1',                   // 4.2.3: onde parou em cada Ideia em cena
            leituras: 'almizan_leituras_v1',             // 4.2.3: onde parou nas trilhas
            oficinas: 'almizan_oficinas_v1',             // 4.1.0: parede das oficinas do Ateliê
            cozinha: 'almizan_cozinha_v1'                // 3.9.0: caderno da aba Cozinha (já cozinhei, quero fazer, jogos)
        };

        // 3.9.0: caderno da aba Cozinha. Ficam aqui (e não em cozinha.js, que só carrega quando a aba abre)
        // para o backup e a restauração funcionarem mesmo sem a aba ter sido aberta.
        // Formato: { cozinhei: [{id, data, nota, t}], quero: [ids], vistos_lote: 'AAAA-MM' | null, quiz_hist: [{d, j, id, ok, c}] }
        const COZ_KEY = 'almizan_cozinha_v1';
        const COZ_ID_RX = /^[a-z0-9][a-z0-9-]{0,79}$/;
        function cozStoreClean(v) {
            v = v && typeof v === 'object' && !Array.isArray(v) ? v : {};
            const out = { cozinhei: [], quero: [], vistos_lote: null, quiz_hist: [] };
            (Array.isArray(v.cozinhei) ? v.cozinhei : []).forEach(c => {
                if (!c || typeof c !== 'object' || !COZ_ID_RX.test(String(c.id)) || !/^\d{4}-\d{2}-\d{2}$/.test(String(c.data))) return;
                const x = { id: c.id, data: c.data, nota: typeof c.nota === 'string' ? c.nota.slice(0, 2000) : '' };
                if (typeof c.t === 'number' && isFinite(c.t)) x.t = c.t;
                out.cozinhei.push(x);
            });
            out.cozinhei = out.cozinhei.slice(0, 1000);
            const q = new Set();
            (Array.isArray(v.quero) ? v.quero : []).forEach(id => { if (typeof id === 'string' && COZ_ID_RX.test(id)) q.add(id); });
            out.quero = [...q].slice(0, 500);
            if (typeof v.vistos_lote === 'string' && /^\d{4}-\d{2}$/.test(v.vistos_lote)) out.vistos_lote = v.vistos_lote;
            (Array.isArray(v.quiz_hist) ? v.quiz_hist : []).forEach(h => {
                if (!h || typeof h !== 'object' || typeof h.d !== 'number' || !isFinite(h.d) || !COZ_ID_RX.test(String(h.id))) return;
                out.quiz_hist.push({ d: h.d, j: h.j === 'ordem' ? 'ordem' : 'regiao', id: h.id, ok: h.ok ? 1 : 0, c: [0, 1, 2].includes(h.c) ? h.c : null });
            });
            out.quiz_hist = out.quiz_hist.slice(-500);
            return out;
        }
        function cozStoreRead() {
            const raw = SafeStorage.get(COZ_KEY);
            if (raw === null || raw === '') return cozStoreClean(null);
            let v;
            try { v = JSON.parse(raw); } catch (e) { v = undefined; }
            if (!v || typeof v !== 'object' || Array.isArray(v)) { keepRescue(COZ_KEY, raw); return cozStoreClean(null); }   // estragado vira cópia de resgate
            return cozStoreClean(v);
        }
        function cozStoreWrite(s) {
            try { return SafeStorage.set(COZ_KEY, JSON.stringify(cozStoreClean(s))); } catch (e) { return false; }
        }
        // junta dois cadernos sem perder nada: anotações sem repetir, listas unidas, o lote visto mais recente
        function cozStoreMerge(cur, inc) {
            cur = cozStoreClean(cur); inc = cozStoreClean(inc);
            const key = c => c.id + '|' + c.data + '|' + c.nota;
            const seen = new Set(cur.cozinhei.map(key));
            inc.cozinhei.forEach(c => { if (!seen.has(key(c))) { cur.cozinhei.push(c); seen.add(key(c)); } });
            cur.cozinhei.sort((a, b) => (b.data > a.data ? 1 : b.data < a.data ? -1 : (b.t || 0) - (a.t || 0)));
            cur.quero = [...new Set(cur.quero.concat(inc.quero))];
            if (inc.vistos_lote && (!cur.vistos_lote || inc.vistos_lote > cur.vistos_lote)) cur.vistos_lote = inc.vistos_lote;
            const ds = new Set(cur.quiz_hist.map(h => h.d));
            inc.quiz_hist.forEach(h => { if (!ds.has(h.d)) { cur.quiz_hist.push(h); ds.add(h.d); } });
            cur.quiz_hist.sort((a, b) => a.d - b.d);
            return cozStoreClean(cur);
        }

        // 3.8.2: B01 — o backup é o caminho de fuga: se uma parte do site não carregou (variável que não existe)
        // ou tem dado ruim, ele usa o que está guardado no navegador em vez de parar com erro.
        function bkPart(get, key, fallback) {
            try { const v = get(); if (v !== undefined) return v; } catch (e) {}
            if (key) { const raw = SafeStorage.get(key); if (raw) { try { return JSON.parse(raw); } catch (e) { return raw; } } }
            return fallback;
        }
        function exportFullBackup() {
            const extras = {};
            Object.entries(BACKUP_EXTRA_KEYS).forEach(([name, key]) => {
                const v = SafeStorage.get(key);
                if (v !== null && v !== '') extras[name] = v;
            });
            // 3.8.1: cópias de resgate (dados que estavam estragados) também vão no backup, para nunca se perderem
            const known = new Set(Object.values(BACKUP_EXTRA_KEYS));
            const resgates = {};
            backupRescueKeys().forEach(k => { if (!known.has(k)) { const v = SafeStorage.get(k); if (v) resgates[k] = v; } });
            // 3.8.1: o grimório vem do campo só se ele já abriu com o texto salvo; senão, do que está guardado
            const grimNow = (typeof GRIM !== 'undefined' && GRIM.loaded)
                ? (document.getElementById('grimoire-notes')?.value || '')
                : (SafeStorage.get(GRIM_KEY) || '');
            const data = {
                app: 'Al-Mizan',
                version: 10,
                siteVersion: (typeof APP_VERSION !== 'undefined' ? APP_VERSION : ''),
                exportedAt: new Date().toISOString(),
                grimoire: grimNow,
                vault: bkPart(() => timeMachineVault.filter(v => v && typeof v === 'object'), 'almizan_tm_vault_v9', []),   // 3.8.2
                customCitations: bkPart(() => customCitations, 'almizan_custom_citations_v9', []),
                laborEdits: bkPart(() => ecoLaborEdits, 'almizan_labor_edits_v10', {}),
                settings: bkPart(() => appSettings, SETTINGS_KEY, {}),
                estudosArabe: SafeStorage.get('almizan_srs_v1') || '',   // progresso antigo (caixas), guardado como resgate
                cartoesFsrs: SafeStorage.get('almizan_srs_v2') || '',   // progresso atual dos cartões (3.5.0+)
                tatreez: SafeStorage.get('almizan_tatreez_v1') || '',
                extras: extras,
                resgates: resgates
            };
            downloadBlob(JSON.stringify(data, null, 2), 'application/json;charset=utf-8', `almizan_backup_completo_${localYMD()}.json`);
            askPersistentStorage();
            saveSetting('lastBackup', new Date().toLocaleString('pt-BR'));
            saveSetting('lastBackupTs', Date.now());
            updateBackupStatus();
            showToast('Backup completo salvo: grimório e versões, cofre, citações, cartões, tatreez, lista de filmes e preferências.');
        }

        // 3.8.1: chaves de resgate que existem neste navegador (dados que um dia estavam estragados)
        const RESCUE_KEY_RX = /^almizan_[a-z0-9_]+_(resgate|rescue)(_[0-9]{4}-[0-9]{2}-[0-9]{2}(-[0-9]{1,2})?)?$/;
        function backupRescueKeys() {
            const out = new Set();
            try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k && RESCUE_KEY_RX.test(k)) out.add(k); } } catch (e) {}
            Object.keys(SafeStorage.memory).forEach(k => { if (RESCUE_KEY_RX.test(k)) out.add(k); });
            return [...out];
        }

        // 3.8.1: o que vem de um arquivo de backup é conferido antes de entrar no cofre:
        // id só com letras, números e - _ . : ; links só http/https; campos só texto, número ou sim/não.
        const VAULT_ID_RX = /^[A-Za-z0-9_.:-]{1,120}$/;
        function vaultSanitize(it) {
            if (!it || typeof it !== 'object' || Array.isArray(it) || typeof it.title !== 'string' || !it.title.trim()) return null;
            const out = {};
            Object.entries(it).forEach(([k, v]) => {
                if (!/^[A-Za-z0-9_]{1,40}$/.test(k)) return;
                if (typeof v === 'string') out[k] = v.slice(0, 200000);
                else if (typeof v === 'number' && Number.isFinite(v)) out[k] = v;
                else if (typeof v === 'boolean') out[k] = v;
                else if (k === 'siteSnapshot' && v && typeof v === 'object' && !Array.isArray(v)) {
                    const snap = {};
                    Object.entries(v).forEach(([sk, sv]) => { if (/^[A-Za-z0-9_]{1,40}$/.test(sk) && (typeof sv === 'string' || typeof sv === 'number' || typeof sv === 'boolean')) snap[sk] = typeof sv === 'string' ? sv.slice(0, 20000) : sv; });
                    out[k] = snap;
                }
            });
            if (typeof out.id !== 'string' || !VAULT_ID_RX.test(out.id)) out.id = 'imp_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 8);
            ['url', 'articlePhotoUrl', 'webPagePrintUrl', 'snapshotImage'].forEach(k => {
                if (typeof out[k] === 'string' && out[k] && !/^https?:\/\//i.test(out[k]) && !(k !== 'url' && /^data:image\/(png|jpe?g|webp|gif|svg\+xml)[;,]/i.test(out[k]))) delete out[k];
            });
            return out;
        }

        function mergeVaultItems(items) {
            const ids = new Set(timeMachineVault.map(v => v.id));
            const titles = new Set(timeMachineVault.map(v => v.title));
            let added = 0;
            items = (Array.isArray(items) ? items : []).map(vaultSanitize).filter(Boolean);
            items.forEach(it => {
                if (it && it.title && !ids.has(it.id) && !titles.has(it.title)) {
                    timeMachineVault.push(it); ids.add(it.id); titles.add(it.title); added++;
                }
            });
            renderNewsAndTimeMachine();
            return added;
        }

        // 3.4.2: restaura as chaves extras. Lista de filmes e versões do grimório são MESCLADAS;
        // preferências pequenas (voz, narração, salvamento automático) são substituídas pelas do arquivo.
        function restoreBackupExtras(extras) {
            const K = BACKUP_EXTRA_KEYS;
            const str = v => typeof v === 'string' ? v : null;
            const parse = (v, fb) => { try { const x = JSON.parse(v); return x == null ? fb : x; } catch (e) { return fb; } };
            if (str(extras.watchlist)) {
                const cur = parse(SafeStorage.get(K.watchlist) || '[]', []);
                const inc = parse(extras.watchlist, []);
                if (Array.isArray(cur) && Array.isArray(inc)) {
                    SafeStorage.set(K.watchlist, JSON.stringify([...new Set([...cur, ...inc])]));
                    if (typeof ARTS !== 'undefined' && ARTS.inited && typeof artsRenderFilms === 'function') artsRenderFilms();
                }
            }
            if (str(extras.grimoireVersions)) {
                const cur = parse(SafeStorage.get(K.grimoireVersions) || '[]', []);
                const inc = parse(extras.grimoireVersions, []);
                if (Array.isArray(cur) && Array.isArray(inc)) {
                    const byT = new Map();
                    [...cur, ...inc].forEach(v => { if (v && typeof v.t === 'number' && typeof v.text === 'string' && !byT.has(v.t)) byT.set(v.t, { t: v.t, text: v.text, words: Number(v.words) || 0 }); });
                    const all = [...byT.values()].sort((a, b) => b.t - a.t);
                    SafeStorage.set(K.grimoireVersions, JSON.stringify(typeof grimPruneVersions === 'function' ? grimPruneVersions(all) : all.slice(0, 15)));
                }
            }
            if (str(extras.grimoirePrefs)) {
                const inc = parse(extras.grimoirePrefs, null);
                if (inc && typeof inc === 'object') {
                    SafeStorage.set(K.grimoirePrefs, JSON.stringify(inc));
                    if (typeof GRIM !== 'undefined') Object.assign(GRIM.prefs, inc);
                }
            }
            if (extras.srsSay === '0' || extras.srsSay === '1') SafeStorage.set(K.srsSay, extras.srsSay);
            if (extras.qzThink === '0' || extras.qzThink === '1') SafeStorage.set(K.qzThink, extras.qzThink);
            if (str(extras.preQ)) {
                const cur = parse(SafeStorage.get(K.preQ) || '{}', {});
                const inc = parse(extras.preQ, null);
                if (inc && typeof inc === 'object' && !Array.isArray(inc)) {
                    SafeStorage.set(K.preQ, JSON.stringify({ ...(cur && typeof cur === 'object' && !Array.isArray(cur) ? cur : {}), ...inc }));
                    if (typeof PQD !== 'undefined') PQD = null;
                }
            }
            if (extras.narr === '0' || extras.narr === '1') {
                SafeStorage.set(K.narr, extras.narr);
                if (typeof NARR !== 'undefined') NARR.on = extras.narr !== '0';
            }
            if (extras.autoFreeze === '0' || extras.autoFreeze === '1') {
                SafeStorage.set(K.autoFreeze, extras.autoFreeze);
                autoFreezeEnabled = extras.autoFreeze !== '0';
                const cb = document.getElementById('auto-freeze-toggle');
                if (cb) cb.checked = autoFreezeEnabled;
            }
            if (str(extras.vaultRescue) && !SafeStorage.get(K.vaultRescue)) SafeStorage.set(K.vaultRescue, extras.vaultRescue);
            if (str(extras.qzLog)) {
                // junta as respostas dos dois aparelhos, sem repetir, na ordem do tempo
                const inc = parse(extras.qzLog, null);
                if (Array.isArray(inc)) {
                    const cur = qzLogData(), seen = new Set(cur.map(x => x.d));
                    inc.forEach(x => { if (x && typeof x === 'object' && typeof x.th === 'string' && typeof x.d === 'number' && !seen.has(x.d)) { cur.push({ d: x.d, th: x.th.slice(0, 80), r: x.r ? 1 : 0, c: [0, 1, 2].includes(x.c) ? x.c : null }); seen.add(x.d); } });
                    cur.sort((a, b) => a.d - b.d);
                    qzLogSave();
                }
            }
            // 4.2.3: a Estante, juntada livro por livro; o que já está neste aparelho vale mais
            if (str(extras.estante)) {
                const inc = parse(extras.estante, null), cur = parse(SafeStorage.get(K.estante) || '{}', {}), ob = v => v && typeof v === 'object' && !Array.isArray(v);
                if (ob(inc) && ob(inc.l)) {
                    const a = ob(cur) ? cur : {}, l = ob(a.l) ? a.l : {};
                    Object.keys(inc.l).forEach(id => {
                        const n = inc.l[id], o = ob(l[id]) ? l[id] : {}; if (!ob(n) || !/^[a-z0-9]{2,30}$/.test(id)) return;
                        l[id] = { p: o.p || n.p, v: [...new Set([...(Array.isArray(n.v) ? n.v : []), ...(Array.isArray(o.v) ? o.v : [])])], palpite: o.palpite || (typeof n.palpite === 'string' ? n.palpite : ''), r: { ...(ob(n.r) ? n.r : {}), ...(ob(o.r) ? o.r : {}) }, t: { ...(ob(n.t) ? n.t : {}), ...(ob(o.t) ? o.t : {}) } };
                    });
                    SafeStorage.set(K.estante, JSON.stringify({ l, d: { ...(ob(inc.d) ? inc.d : {}), ...(ob(a.d) ? a.d : {}) } }));
                }
            }
            // o que só cabe um valor (trilha aberta, aparência do caderno): o deste aparelho fica
            // o caderno grava a aparência de fábrica sozinho na primeira abertura: isso não conta como escolha
            const vis = parse(SafeStorage.get(K.grimVisual) || 'null', null), FAB = { papel: 'pautado', capa: 'battir', titulo: 'Caderno de pesquisa', sub: '', letra: 'amiri', tinta: '', enfeite: 'estrela', meta: 0 };
            if (vis && str(extras.grimVisual) && Object.keys(FAB).every(k => vis[k] === undefined || vis[k] === FAB[k])) { const n = parse(extras.grimVisual, null); if (n && typeof n === 'object' && !Array.isArray(n)) SafeStorage.set(K.grimVisual, JSON.stringify({ ...n, dia: vis.dia })); }
            ['leituras', 'grimVisual'].forEach(k => { if (str(extras[k]) && !SafeStorage.get(K[k]) && parse(extras[k], null)) SafeStorage.set(K[k], extras[k]); });
            // 4.9.1: Livros, Ideias em cena, perfis e parede das oficinas são JUNTADOS. Antes, se aqui já houvesse algo, o do arquivo sumia.
            const ob = v => v && typeof v === 'object' && !Array.isArray(v), li = v => Array.isArray(v) ? v : [];
            const junta = (k, f) => { if (!str(extras[k])) return; const inc = parse(extras[k], null), cur = parse(SafeStorage.get(K[k]) || 'null', null); if (inc && typeof inc === 'object') SafeStorage.set(K[k], JSON.stringify(cur && typeof cur === 'object' ? f(cur, inc) : inc)); };
            const semRepetir = a => { const v = new Set(); return a.filter(x => { const c = JSON.stringify(x); return v.has(c) ? false : v.add(c); }); };
            junta('livros', (c, n) => ({ ...n, ...c, quero: semRepetir([...li(c.quero), ...li(n.quero)]), lidos: semRepetir([...li(c.lidos), ...li(n.lidos)]), onde: { ...(ob(n.onde) ? n.onde : {}), ...(ob(c.onde) ? c.onde : {}) } }));
            junta('pecas', (c, n) => { const r = { ...n, ...c }; Object.keys(n).forEach(i => { if (typeof n[i] === 'number' && typeof c[i] === 'number') r[i] = Math.max(n[i], c[i]); }); return r; });
            junta('perfis', (c, n) => [...li(c), ...li(n).filter(x => x && !li(c).some(y => y && y.n === x.n))].slice(0, 20));
            junta('oficinas', (c, n) => ({ ...n, ...c, w: semRepetir([...li(c.w), ...li(n.w)]).slice(0, 12) }));
            document.dispatchEvent(new Event('almizan:restaurado'));   // quem guarda cópia na memória relê
            // 3.9.0: caderno da Cozinha, JUNTADO com o daqui (backup antigo sem a chave não mexe em nada)
            if (str(extras.cozinha)) {
                const inc = parse(extras.cozinha, null);
                if (inc && typeof inc === 'object' && !Array.isArray(inc)) {
                    cozStoreWrite(cozStoreMerge(cozStoreRead(), inc));
                    if (typeof cozAfterRestore === 'function') { try { cozAfterRestore(); } catch (e) {} }
                }
            }
        }

        // 3.8.2: B09 — é um backup do Al-Mizan? Os de hoje têm app: 'Al-Mizan'; os antigos, pelo menos uma das partes conhecidas.
        function bkLooksLikeBackup(d) {
            if (!d || typeof d !== 'object' || Array.isArray(d)) return false;
            if (d.app === 'Al-Mizan') return true;
            return ['grimoire', 'vault', 'customCitations', 'cartoesFsrs', 'estudosArabe', 'tatreez', 'extras', 'settings'].some(k => k in d);
        }
        function importFullBackup(event) {
            const input = event.target;
            const file = input.files && input.files[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = (e) => {
                try {
                    const data = JSON.parse(e.target.result);
                    if (Array.isArray(data)) {
                        const n = mergeVaultItems(data);
                        showToast(`${n} ${n === 1 ? 'reportagem restaurada' : 'reportagens restauradas'} (backup antigo, só do cofre).`);
                    } else if (!bkLooksLikeBackup(data)) {
                        // 3.8.2: B09 — "42", {"foo":1} e outros JSON que não são backup não pedem confirmação nem dizem "restaurado"
                        showToast('Este arquivo não é um backup do Al-Mizan. Nada foi mudado.');
                    } else {
                        // 3.8.1: confere os cartões do arquivo antes de perguntar
                        let cardsOk = null, cardsNewer = false;
                        if (typeof data.cartoesFsrs === 'string' && data.cartoesFsrs) {
                            try {
                                const cd = JSON.parse(data.cartoesFsrs);
                                if (cd && typeof cd === 'object' && cd.v === 2 && cd.cards && typeof cd.cards === 'object' && !Array.isArray(cd.cards)) cardsOk = data.cartoesFsrs;
                                else if (cd && typeof cd === 'object' && typeof cd.v === 'number' && cd.v > 2) cardsNewer = true;
                            } catch (e) {}
                        }
                        const cardsBad = typeof data.cartoesFsrs === 'string' && !!data.cartoesFsrs && !cardsOk && !cardsNewer;
                        const willCards = !!cardsOk || (!data.cartoesFsrs && typeof data.estudosArabe === 'string' && !!data.estudosArabe);
                        let tatGrid = null;
                        if (typeof data.tatreez === 'string' && data.tatreez) { try { const g = JSON.parse(data.tatreez); if (Array.isArray(g) && g.length && g.every(x => Number.isInteger(x))) tatGrid = g; } catch (e) {} }
                        const tatBad = typeof data.tatreez === 'string' && !!data.tatreez && !tatGrid;
                        const willTat = !!tatGrid;
                        const willGrim = typeof data.grimoire === 'string';
                        const swaps = [willGrim ? 'grimório' : '', willCards ? 'cartões de estudo (o progresso das revisões)' : '', willTat ? 'bordado tatreez' : ''].filter(Boolean);
                        const msg = 'Restaurar este backup?\n\n'
                            + (swaps.length ? `• SUBSTITUI pelo do arquivo: ${swaps.join(', ')}. O que está aqui agora fica guardado como cópia de resgate (e o grimório, como versão do caderno), então dá para voltar.\n` : '')
                            + '• JUNTA sem apagar nada: cofre de notícias, citações, lista de filmes, versões do grimório, respostas das perguntas e caderno da cozinha.\n'
                            + '• Ajustes e preferências do arquivo substituem os daqui.'
                            + (cardsNewer ? '\n\nOs cartões deste arquivo são de uma versão mais nova do site e NÃO serão restaurados: atualize a página primeiro.' : '')
                            + (cardsBad ? '\n\nOs cartões deste arquivo estão estragados e NÃO serão restaurados; os daqui ficam como estão.' : '')
                            + (tatBad ? '\n\nO bordado deste arquivo está estragado e NÃO será restaurado; o daqui fica como está.' : '');
                        if (!confirm(msg)) { input.value = ''; return; }
                        if (typeof data.grimoire === 'string') {
                            if (typeof GRIM !== 'undefined' && !GRIM.loaded && typeof initGrimoireNotes === 'function') { try { initGrimoireNotes(); } catch (e) {} }
                            if (typeof grimSnapshot === 'function') grimSnapshot(true);   // o texto atual vira uma versão antes de ser trocado
                            document.getElementById('grimoire-notes').value = data.grimoire;
                            saveGrimoireNotes();
                        }
                        const n = Array.isArray(data.vault) ? mergeVaultItems(data.vault) : 0;
                        if (Array.isArray(data.customCitations)) {
                            data.customCitations.forEach(c => {
                                if (!c || typeof c !== 'object' || Array.isArray(c) || typeof c.title !== 'string') return;
                                const clean = {};
                                Object.entries(c).forEach(([k, v]) => { if (/^[A-Za-z0-9_]{1,40}$/.test(k) && (typeof v === 'string' || typeof v === 'number')) clean[k] = typeof v === 'string' ? v.slice(0, 20000) : v; });
                                if (!customCitations.some(x => x.title === clean.title && x.author === clean.author)) {
                                    customCitations.push(clean);
                                    CITATIONS_LIBRARY_DB.unshift(clean);
                                }
                            });
                            saveCustomCitations();
                            renderCitationsLibrary();
                        }
                        if (data.laborEdits && typeof data.laborEdits === 'object' && !Array.isArray(data.laborEdits)) {
                            Object.entries(data.laborEdits).forEach(([yr, cols]) => {
                                if (!/^\d{4}$/.test(yr) || !cols || typeof cols !== 'object' || Array.isArray(cols)) return;
                                const clean = {};
                                Object.entries(cols).forEach(([k, cell]) => {
                                    if (!/^[A-Za-z0-9_]{1,30}$/.test(k)) return;
                                    if (cell === null) { clean[k] = null; return; }
                                    if (!cell || typeof cell !== 'object' || !Number.isFinite(+cell.v)) return;
                                    const c2 = { v: +cell.v };
                                    if (Number.isInteger(+cell.ano)) c2.ano = +cell.ano;
                                    if (typeof cell.src === 'string') c2.src = cell.src.slice(0, 300);
                                    if (cell.user) c2.user = true;
                                    clean[k] = c2;
                                });
                                ecoLaborEdits[yr] = { ...(ecoLaborEdits[yr] || {}), ...clean };
                            });
                            ecoSaveLaborEdits();
                            renderEcoLaborTable();
                        }
                        if (cardsOk) {
                            // 3.8.1: o progresso atual vira cópia de resgate com a data antes de ser trocado
                            keepRescue(SRS2_KEY, SafeStorage.get(SRS2_KEY));
                            if (typeof data.estudosArabe === 'string' && data.estudosArabe) SafeStorage.set(SRS_KEY, data.estudosArabe);
                            SafeStorage.set(SRS2_KEY, cardsOk);
                            srsReload();
                        } else if (!data.cartoesFsrs && typeof data.estudosArabe === 'string' && data.estudosArabe) {
                            // backup de antes da 3.5.0: guarda o progresso atual como resgate e refaz a migração a partir do arquivo
                            const cur = SafeStorage.get(SRS2_KEY); if (cur) { SafeStorage.set(SRS2_RESCUE_KEY, cur); keepRescue(SRS2_KEY, cur); }
                            SafeStorage.set(SRS_KEY, data.estudosArabe);
                            try { localStorage.removeItem(SRS2_KEY); } catch (e) {}
                            delete SafeStorage.memory[SRS2_KEY]; delete SafeStorage.pending[SRS2_KEY];
                            srsReload();
                        }
                        if (willTat) {
                            {
                                keepRescue('almizan_tatreez_v1', SafeStorage.get('almizan_tatreez_v1'));
                                SafeStorage.set('almizan_tatreez_v1', data.tatreez);
                                if (typeof ATEL !== 'undefined' && ATEL.inited) { try { ATEL.grid = Int8Array.from(JSON.parse(data.tatreez)); tatDraw(); } catch (e) {} }
                            }
                        }
                        if (data.resgates && typeof data.resgates === 'object' && !Array.isArray(data.resgates)) {
                            // cópias de resgate do arquivo entram só se não existirem aqui (nunca sobrescreve)
                            // no máximo 3 por chave, contando as que já existem aqui
                            const have = backupRescueKeys(), baseOf = k => k.replace(/_[0-9]{4}-[0-9]{2}-[0-9]{2}(-[0-9]{1,2})?$/, '');
                            Object.entries(data.resgates).forEach(([k, v]) => {
                                if (!RESCUE_KEY_RX.test(k) || typeof v !== 'string' || !v || SafeStorage.get(k) !== null) return;
                                if (have.filter(h => baseOf(h) === baseOf(k)).length >= 3) return;
                                SafeStorage.set(k, v); have.push(k);   // se o navegador estiver cheio, fica na memória e no próximo backup
                            });
                        }
                        if (data.extras && typeof data.extras === 'object') restoreBackupExtras(data.extras);
                        if (data.settings && typeof data.settings === 'object' && !Array.isArray(data.settings)) {
                            appSettings = { ...appSettings, ...data.settings };
                            SafeStorage.set(SETTINGS_KEY, JSON.stringify(appSettings));
                            applySavedSettings();
                        }
                        const skipped = [(cardsNewer || cardsBad) ? 'os cartões' : '', tatBad ? 'o bordado' : ''].filter(Boolean);
                        showToast(`Backup restaurado (${n} ${n === 1 ? 'reportagem nova' : 'reportagens novas'} no cofre).` + (skipped.length ? ` Não foram trocados: ${skipped.join(' e ')}.` : ''));
                    }
                } catch (err) {
                    showToast('Arquivo inválido. Use um backup .JSON exportado por este site.');
                }
                input.value = '';
            };
            reader.readAsText(file);
        }

        function updateBackupStatus() {
            const el = document.getElementById('backup-status');
            if (el) el.textContent = appSettings.lastBackup ? `Último backup: ${appSettings.lastBackup}` : 'Nenhum backup feito ainda neste navegador.';
            updateStorageUsage();
        }

        // 3.4.2: mostra quanto o site ocupa no navegador. Conta os caracteres guardados
        // (o navegador usa 2 bytes por caractere); a maioria dos navegadores dá cerca de 5 MB por site.
        function updateStorageUsage() {
            const el = document.getElementById('storage-usage');
            if (!el) return;
            let total = 0, vault = 0, grim = 0, autoN = 0;
            try {
                for (let i = 0; i < localStorage.length; i++) {
                    const k = localStorage.key(i);
                    if (!k || !k.startsWith('almizan_')) continue;
                    const n = (k.length + (localStorage.getItem(k) || '').length) * 2;
                    total += n;
                    if (k.startsWith('almizan_tm_vault')) vault += n;
                    if (k.startsWith('almizan_grimoire')) grim += n;
                }
            } catch (e) { el.textContent = 'Não foi possível medir o espaço usado neste navegador.'; return; }
            try { autoN = timeMachineVault.filter(v => v && v.autoSaved).length; } catch (e) { autoN = 0; }   // 3.8.2: B01
            const kb = b => (b / 1024).toLocaleString('pt-BR', { maximumFractionDigits: 0 }) + ' KB';
            el.textContent = `Espaço usado neste navegador: ${kb(total)} (cofre ${kb(vault)}, grimório e versões ${kb(grim)}). Notícias guardadas sozinhas: ${autoN} de no máximo ${AUTO_VAULT_LIMIT}.`;
            updatePersistNote();
        }

        // 3.8.1: mostra se o navegador prometeu não apagar os dados sozinho
        function updatePersistNote() {
            const el = document.getElementById('storage-persist');
            if (!el || typeof storagePersistCheck !== 'function') return;
            storagePersistCheck().then(st => {
                el.textContent = st === 'yes' ? 'Protegido: o navegador não apaga estes dados sozinho.'
                    : st === 'no' ? 'Ainda sem proteção: o navegador pode apagar estes dados se faltar espaço ou, no iPhone, depois de 7 dias sem abrir. Instalar na tela inicial e baixar o backup de vez em quando evita isso.'
                    : st === 'unsupported' ? 'Este navegador não diz se protege os dados. Baixe o backup de vez em quando.'
                    : '';
            });
        }

        function speakCurrentDossier() {
            const d = REGIONS_DB[currentRegionKey];
            if (!d || !('speechSynthesis' in window)) {
                showToast("Leitor de voz não disponível neste navegador.");
                return;
            }
            window.speechSynthesis.cancel();
            const text = `${d.title}. ${d.geoShort} ${d.econShort} ${d.cultShort}`;
            const u = new SpeechSynthesisUtterance(text);
            u.lang = 'pt-BR';
            window.speechSynthesis.speak(u);
            showToast("Lendo dossiê em voz alta...");
        }

        function speakModalText() {
            if (!('speechSynthesis' in window)) return;
            window.speechSynthesis.cancel();
            const u = new SpeechSynthesisUtterance(`${currentModalPayload.title}. ${currentModalPayload.body}`);
            u.lang = 'pt-BR';
            window.speechSynthesis.speak(u);
            showToast("Lendo estudo completo em voz alta...");
        }

        function stopSpeech() {
            if ('speechSynthesis' in window) window.speechSynthesis.cancel();
        }

