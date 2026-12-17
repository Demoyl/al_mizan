// Al-Mizan: pergunta antes do texto, desafios, registro das respostas e treino misturado.
// Parte 13 de 18. As partes carregam em ordem pelo index.html e dividem as mesmas variáveis globais.
        // ================= 3.6.0: pergunta antes do texto =================
        // Cada resposta está no próprio texto que ela vai ler. Ela escreve um palpite, lê, e a resposta aparece no fim.
        const PQ_KEY = 'almizan_preq_v1';
        const PRE_Q = {
            'cap:kurz': [
                { q: 'Para Robert Kurz, o que acontece com as pessoas que o capital já não consegue explorar como força de trabalho?', a: 'Viram "humanidade monetariamente supérflua". Em vez de serem absorvidas pela economia, passam a ser contidas em zonas de cerco, com controle securitário, biométrico e letal. O texto dá Gaza como o caso extremo.' },
                { q: 'Por que trocar trabalho humano por máquinas e IA é um problema para o próprio capital, segundo Kurz?', a: 'Porque só o trabalho humano cria mais-valia. Ao substituí-lo em escala planetária, o capital seca a própria fonte do valor e se refugia no capital fictício: dívida pública, bolhas financeiras e complexo militar.' }
            ],
            'cap:meszaros': [
                { q: 'Por que, para Mészáros, a indústria de armas é um negócio tão bom para o capital em crise?', a: 'Porque a arma se "consome" na hora em que explode, o que exige repor o estoque logo depois. É a "taxa decrescente de utilização": o Estado paga com fundo público e as fábricas lucram sem depender de mercados civis já saturados.' }
            ],
            'cap:harvey_roy': [
                { q: 'O que é "acumulação por espoliação" e onde ela aparece na Cisjordânia?', a: 'É acumular pela força militar e jurídica, e não pela produção (Harvey, 2003). Na Cisjordânia: confisco de terras na Área C, pedreiras exploradas por multinacionais, monopólio da água pela Mekorot e retenção dos impostos palestinos pelo Protocolo de Paris de 1994.' }
            ],
            'cap:loewenstein_robinson': [
                { q: 'O que é o "Laboratório Palestina"?', a: 'É a tese de Loewenstein e Robinson de que o controle sobre milhões de palestinos sem direitos civis virou mercadoria: tecnologia vendida como "testada em combate" para governos, fronteiras (EUA e México, União Europeia) e polícias do mundo todo.' }
            ],
            'cap:gas_offshore': [
                { q: 'O que o bloqueio ao campo de gás Gaza Marine tirou dos palestinos?', a: 'A soberania energética e fiscal. O texto liga a guerra à disputa pelo gás da Bacia do Levante e pelos corredores de comércio, e cita a saída da italiana Eni do consórcio da Zona G em março de 2026.' }
            ],
            'cap:klein_urbicidio': [
                { q: 'O que é urbicídio, e o que Naomi Klein chama de capitalismo de desastre?', a: 'Urbicídio é destruir de propósito a cidade como lugar de vida coletiva, memória e reprodução social. Capitalismo de desastre é quando fundos, empreiteiras e consórcios usam a destruição para projetar negócios, de zonas tampão automatizadas a empreendimentos na orla.' }
            ],
            'th:ibnsina': [
                { q: 'O que o "homem voador" de Ibn Sina quer mostrar?', a: 'Que alguém suspenso no ar, de olhos vendados e sem sentir o próprio corpo, ainda saberia que existe: a consciência de si não depende dos sentidos. A ideia antecipa o cogito moderno em mais de 600 anos.' },
                { q: 'Em quem, para Ibn Sina, a essência e a existência são a mesma coisa?', a: 'Só no Necessariamente Existente (Wajib al-Wujud). Em todos os outros seres, o que a coisa é se separa do fato de ela existir.' }
            ],
            'th:ibnkhaldun': [
                { q: 'Como o lugar onde se vive muda a ʿaṣabiyya, a coesão do grupo, para Ibn Khaldun?', a: 'No campo e no deserto (badawa) a coesão é forte. Na cidade (hadara) crescem o luxo, as ciências e os ofícios, mas a coesão política se desgasta em três a quatro gerações.' },
                { q: 'Por que é um erro ler "valor-trabalho" na Muqaddimah?', a: 'Porque Ibn Khaldun descreve riqueza concreta e tributo numa economia mercantil-tributária do século XIV. Valor-trabalho, capital e trabalho abstrato são conceitos da modernidade capitalista dos séculos XVIII e XIX.' }
            ],
            'th:alfarabi': [
                { q: 'Que outras cidades Al-Farabi opõe à Cidade Virtuosa?', a: 'A cidade da conquista militar (Madina al-Taghallub) e a cidade da acumulação de riqueza (Madina al-Nadhala). Na virtuosa, os habitantes cooperam para o florescimento intelectual e humano.' }
            ],
            'th:said': [
                { q: 'Para Edward Said, com que armas se trava a luta pela geografia?', a: 'Não só com soldados e canhões, mas com ideias, formas, imagens e imaginários. Por isso ele trata o imperialismo como um ato de violência geográfica.' }
            ],
            'th:darwish': [
                { q: 'No poema de Darwish, o que "merece a vida" sobre esta terra?', a: 'Coisas pequenas e concretas: a hesitação de abril, o cheiro do pão na alvorada, o começo do amor, a erva sobre a pedra, e até o medo que os invasores têm das lembranças.' }
            ],
            'th:kanafani': [
                { q: 'Em "Homens ao sol", onde os três refugiados se escondem para cruzar a fronteira?', a: 'Dentro de um caminhão-pipa vazio, sob o sol de agosto, tentando passar do Iraque para o Kuwait. O caminhão fica preso na burocracia da fronteira, e a história termina com o grito de Abul Khaizuran: "Por que vocês não bateram nas paredes do tanque?!"' }
            ],
            'th:tuqan': [
                { q: 'Em "Eu vi Ramallah", de Mourid Barghouti, o que a Ponte sobre o rio Jordão vira?', a: 'Deixa de ser uma estrutura de madeira e ferro e vira um purgatório onde um carimbo militar decide a identidade de milhões de pessoas.' }
            ],
            'th:habibi_shibli': [
                { q: 'Quais são as duas partes de "Um detalhe menor", de Adania Shibli?', a: 'A primeira segue uma unidade militar no deserto do Naqab em agosto de 1949, demarcando a fronteira e apagando a presença beduína. A segunda segue uma pesquisadora em Ramallah que pega emprestada uma identidade para cruzar zonas proibidas atrás dos arquivos daquele crime.' }
            ],
            'era:1945': [
                { q: 'Em 1945, que parte da população da Palestina era árabe palestina?', a: 'Cerca de dois terços. A terra de propriedade judaica era por volta de 6% do total, concentrada na planície costeira, no vale de Jezreel e na Galileia oriental.' }
            ],
            'era:1947': [
                { q: 'Quanto do território o Plano de Partilha da ONU dava a cada Estado?', a: '56,5% ao Estado judeu e 42,9% ao Estado árabe, com Jerusalém e Belém sob regime internacional, quando os judeus eram menos de um terço da população. O plano nunca foi aplicado.' }
            ],
            'era:1949': [
                { q: 'Quantos palestinos foram expulsos ou fugiram na guerra de 1948?', a: 'Cerca de 750 mil, e centenas de aldeias foram despovoadas. A Cisjordânia ficou com a Jordânia e Gaza com o Egito.' }
            ],
            'era:1967': [
                { q: 'O que Israel ocupa na guerra de junho de 1967?', a: 'A Cisjordânia, Jerusalém Oriental e Gaza, além do Golã e do Sinai, que foi devolvido ao Egito em 1982. Aldeias como Imwas e Yalu são destruídas e começam os assentamentos.' }
            ],
            'era:1995': [
                { q: 'Como Oslo II dividiu a Cisjordânia?', a: 'Área A, 18%, sob controle palestino; Área B, 22%, controle compartilhado; e Área C, 60%, cercando as outras duas.' }
            ],
            'era:2007': [
                { q: 'O que muda em Gaza entre 2005 e 2007?', a: 'Israel retira os colonos de Gaza em 2005 e, a partir de 2007, impõe um bloqueio por terra, mar e ar.' }
            ],
            'era:2025': [
                { q: 'O que é a Linha Amarela em Gaza?', a: 'A linha do cessar-fogo de outubro de 2025 que dividiu Gaza, com 53% do território sob controle militar israelense. Depois disso, ela foi empurrada para oeste.' }
            ]
        };
        const PQ_TITLE = {};
        let PQD = null;
        function pqData() {
            if (PQD) return PQD;
            const raw = SafeStorage.get(PQ_KEY);
            let d = {};
            if (raw) { try { d = JSON.parse(raw); } catch (e) { SafeStorage.set(PQ_KEY + '_resgate', raw); d = {}; } }
            if (!d || typeof d !== 'object' || Array.isArray(d)) d = {};
            PQD = d; return d;
        }
        function pqSave() { SafeStorage.set(PQ_KEY, JSON.stringify(pqData())); }
        function pqGateHtml(key) {
            return `<div class="pq-gate" data-pq="${esc(key)}"><div class="pq-h">Antes de ler</div>
                <p class="pq-sub">Tente responder com o que você já sabe, mesmo que seja um chute. A resposta certa aparece no fim do texto.</p>
                ${PRE_Q[key].map((x, k) => `<label class="pq-q"><b>${esc(x.q)}</b><textarea data-k="${k}" rows="2" maxlength="1000" placeholder="Seu palpite, pode ser curto"></textarea></label>`).join('')}
                <div class="pq-act"><button class="nv-btn is-main" onclick="pqOpen(this)">Ler o texto</button><button class="nv-btn" onclick="pqOpen(this, true)">Pular a pergunta</button></div></div>`;
        }
        function pqEndHtml(key) {
            const r = pqData()[key] || { t: [], g: [] }, t = r.t || [], g = r.g || [];
            return `<div class="pq-h">De volta à pergunta do começo</div>` + PRE_Q[key].map((x, k) => `<div class="pq-item"><b>${esc(x.q)}</b>
                    <p class="pq-mine">${t[k] ? 'Você escreveu: ' + esc(t[k]) : 'Você não escreveu um palpite.'}</p>
                    <p class="pq-ans"><span>Resposta:</span> ${esc(x.a)}</p>
                    <div class="pq-grade">${g[k] === 1 ? '<span class="pq-ok">Você marcou que acertou.</span>' : g[k] === 0 ? '<span class="pq-bad">Virou cartão em Erros e volta amanhã.</span> <button class="qz-link" onclick="srsGoErr()">Ver meus erros</button>'
                        : `<span>Como foi?</span><button onclick="pqGrade(this, ${k}, 1)">Acertei</button><button onclick="pqGrade(this, ${k}, 0)">Errei ou não sabia</button>`}</div></div>`).join('')
                + `<div><button class="qz-link" onclick="pqRedo(this)">Responder de novo antes de reler</button></div>`;
        }
        // host: o elemento que tem o texto; ele precisa ter um filho .pq-end, onde a resposta aparece no fim
        function pqMount(host, key, title, noGate) {
            if (!host) return;
            host.querySelectorAll(':scope > .pq-gate').forEach(n => n.remove());
            const end = host.querySelector('.pq-end');
            if (!key || !PRE_Q[key]) { host.classList.remove('pq-locked'); if (end) end.innerHTML = ''; return; }
            if (title) PQ_TITLE[key] = title;
            if (end) end.dataset.pq = key;
            if (pqData()[key]) { host.classList.remove('pq-locked'); if (end) end.innerHTML = pqEndHtml(key); return; }
            if (end) end.innerHTML = '';
            if (noGate) { host.classList.remove('pq-locked'); return; }
            host.classList.add('pq-locked');
            const keep = host.querySelectorAll(':scope > .pq-keep');
            if (keep.length) keep[keep.length - 1].insertAdjacentHTML('afterend', pqGateHtml(key));
            else host.insertAdjacentHTML('afterbegin', pqGateHtml(key));
        }
        function pqOpen(btn, skip) {
            const gate = btn && btn.closest('.pq-gate'); if (!gate) return;
            const key = gate.dataset.pq, host = gate.parentElement; if (!PRE_Q[key]) return;
            const t = [];
            gate.querySelectorAll('textarea').forEach(a => { t[+a.dataset.k] = skip ? '' : String(a.value || '').trim().slice(0, 1000); });
            pqData()[key] = { t, g: [], at: Date.now() };
            pqSave();
            pqMount(host, key);
            if (host.id === 'modal-body') host.scrollTop = 0;
            const sc = host.closest('.overflow-y-auto'); if (sc) sc.scrollTop = 0;
        }
        function pqGrade(btn, k, v) {
            const end = btn && btn.closest('.pq-end'); if (!end) return;
            const key = end.dataset.pq, x = PRE_Q[key] && PRE_Q[key][k]; if (!x) return;
            const D = pqData(), r = D[key] || (D[key] = { t: [], g: [], at: Date.now() });
            if (!Array.isArray(r.g)) r.g = [];
            r.g[k] = v; pqSave();
            if (v === 0) srsAddErr(x.q, x.a, 'Pergunta antes do texto: ' + (PQ_TITLE[key] || key));
            end.innerHTML = pqEndHtml(key);
        }
        function pqRedo(btn) {
            const end = btn && btn.closest('.pq-end'); if (!end) return;
            const key = end.dataset.pq, host = end.parentElement && end.closest('#modal-body, #hist-panel');
            delete pqData()[key]; pqSave();
            pqMount(host || end.parentElement, key);
            const sc = (host || end).closest('.overflow-y-auto'); if (sc) sc.scrollTop = 0;
            if (host && host.id === 'modal-body') host.scrollTop = 0;
        }

        // ================= 3.2.0: jogo de perguntas reutilizável =================
        const QZ = {};
        function qzRegister(id, cfg) { QZ[id] = Object.assign({ i: 0, ok: 0, qs: [], lock: false }, cfg); }
        const QZ_THINK_KEY = 'almizan_qz_think';
        function qzThinkOn() { return SafeStorage.get(QZ_THINK_KEY) !== '0'; }
        function qzThink(on, id) {
            SafeStorage.set(QZ_THINK_KEY, on ? '1' : '0');
            if (!on && id) qzReveal(id);
            showToast(on ? 'Antes das opções, aparece um momento para pensar na resposta.' : 'As opções aparecem direto. Dá para voltar no fim da rodada.');
            const c = QZ[id]; if (c && !c.qs[c.i]) qzShow(id);
        }
        function qzReveal(id) {
            const box = document.getElementById(id); if (!box) return;
            const t = box.querySelector('.qz-think'); if (t) t.remove();
            const o = box.querySelector('.qz-options'); if (!o) return;
            o.hidden = false;
            const b = o.querySelector('button'); if (b) b.focus({ preventScroll: true });
        }
        function qzCardNote(id) {
            return `<p class="qz-card">Virou cartão em Erros e volta amanhã. <button class="qz-link" onclick="srsGoErr()">Ver meus erros</button></p>`;
        }
        function qzConf(id, v) {
            const c = QZ[id], box = document.getElementById(id); if (!c || !box) return;
            const q = c.qs[c.i]; if (!q || !c.lock || q.conf !== undefined) return;
            q.conf = v;
            qzLogConf(q, v);
            box.querySelectorAll('.qz-conf button').forEach((b, j) => { b.disabled = true; b.classList.toggle('is-on', 2 - j === v); });
            if (q.right && v === 0 && q.card && !q.carded) {
                q.carded = !!srsAddErr(q.card.f, q.card.b, q.card.s);
                const conf = box.querySelector('.qz-conf');
                if (q.carded && conf) conf.insertAdjacentHTML('afterend', `<p class="qz-card">Acertou no chute: virou cartão também, para fixar. Volta amanhã.</p>`);
            }
        }
        function qzStart(id) {
            const c = QZ[id]; if (!c) return;
            c.qs = c.make(); c.i = 0; c.ok = 0; c.lock = false;
            qzShow(id);
        }
        function qzShow(id) {
            const c = QZ[id], box = document.getElementById(id); if (!c || !box) return;
            const q = c.qs[c.i];
            if (!q) {
                const n = c.qs.length, st = c.ok >= n * .85 ? 3 : c.ok >= n * .6 ? 2 : c.ok >= n * .35 ? 1 : 0;
                const nCard = c.qs.filter(x => x.carded).length, nSure = c.qs.filter(x => !x.right && x.conf === 2).length;
                const sum = (nCard ? `<p class="qz-sum">${nCard === 1 ? '1 pergunta virou cartão' : nCard + ' perguntas viraram cartões'} em Erros e ${nCard === 1 ? 'volta' : 'voltam'} amanhã.${nSure ? ` Em ${nSure === 1 ? '1 delas' : nSure} você tinha certeza e errou: vale reler a explicação quando ${nSure === 1 ? 'ela voltar' : 'elas voltarem'}.` : ''}</p><button class="nv-btn" onclick="srsGoErr()">Ver meus erros</button>` : '')
                    + `<button class="qz-link" onclick="qzThink(${qzThinkOn() ? 'false' : 'true'}, '${id}')">${qzThinkOn() ? 'Pensar antes das opções está ligado. Desligar' : 'Pensar antes das opções está desligado. Ligar'}</button>`;
                box.innerHTML = `<div class="qz-end"><div class="qz-stars">${'★'.repeat(st)}<span>${'★'.repeat(3 - st)}</span></div>
                    <b>${c.ok} de ${n} certas</b><p>${esc(['Vale jogar de novo: cada rodada sorteia outras perguntas.', 'Bom começo! Mais uma rodada fixa o que faltou.', 'Muito bem, quase tudo certo.', 'Perfeito. Pode passar para a próxima matéria.'][st])}</p>
                    <button class="nv-btn is-main" onclick="qzStart('${id}')">Jogar de novo</button>${sum}</div>`;
                return;
            }
            c.lock = false;
            const think = qzThinkOn();
            box.innerHTML = `<div class="qz-head"><span>Pergunta ${c.i + 1} de ${c.qs.length}</span>
                    <div class="qz-dots">${c.qs.map((x, k) => `<i class="${k < c.i ? (x.right ? 'is-ok' : 'is-bad') : k === c.i ? 'is-now' : ''}"></i>`).join('')}</div>
                    <span>${c.ok} certa${c.ok === 1 ? '' : 's'}</span></div>
                <p class="qz-ask">${esc(c.ask)}</p>
                <div class="qz-prompt">${q.prompt}</div>
                ${think ? `<div class="qz-think"><p>Pense na resposta antes de ver as opções. Tentar lembrar sozinha fixa mais do que reconhecer na lista.</p><div><button class="nv-btn is-main" onclick="qzReveal('${id}')">Já pensei, mostrar as opções</button><button class="qz-link" onclick="qzThink(false, '${id}')">Não pensar antes</button></div></div>` : ''}
                <div class="qz-options"${think ? ' hidden' : ''}>${q.opts.map((o, k) => `<button onclick="qzAns('${id}', ${k})"><span>${String.fromCharCode(65 + k)}</span>${esc(o)}</button>`).join('')}</div>
                <div class="qz-fb" aria-live="polite"></div>`;
            box.classList.remove('is-in'); void box.offsetWidth; box.classList.add('is-in');
        }
        function qzAns(id, k) {
            const c = QZ[id], box = document.getElementById(id); if (!c || !box || c.lock) return;
            c.lock = true;
            const q = c.qs[c.i], right = k === q.a;
            q.right = right; if (right) c.ok++;
            if (!right && q.card && !q.carded) q.carded = !!srsAddErr(q.card.f, q.card.b, q.card.s);
            qzLogAdd(c, q);
            const bs = box.querySelectorAll('.qz-options button');
            bs.forEach((b, j) => { b.disabled = true; if (j === q.a) b.classList.add('is-ok'); else if (j === k) b.classList.add('is-bad'); });
            const fb = box.querySelector('.qz-fb');
            fb.className = 'qz-fb ' + (right ? 'is-ok' : 'is-bad');
            fb.innerHTML = `<p><b>${right ? 'Certo!' : 'Não é essa.'}</b> ${q.explain}</p>${q.tip ? `<p class="qz-tip">${q.tip}</p>` : ''}${q.carded ? qzCardNote(id) : ''}
                <div class="qz-conf"><span>Quanta certeza você tinha?</span><button onclick="qzConf('${id}', 2)">Certeza</button><button onclick="qzConf('${id}', 1)">Acho</button><button onclick="qzConf('${id}', 0)">Chutei</button></div>
                <button class="nv-btn is-main" onclick="qzNext('${id}')">${c.i + 1 < c.qs.length ? 'Próxima pergunta' : 'Ver resultado'}</button>`;
            const nb = fb.querySelector('button'); if (nb) nb.focus({ preventScroll: true });
        }
        function qzNext(id) { const c = QZ[id]; if (!c) return; c.i++; qzShow(id); }
        function qzShuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
        function qzBuild(items, n, nOpts, get) {
            return qzShuffle(items).slice(0, n).map(it => {
                const right = get.answer(it);
                const wrong = qzShuffle(items.filter(x => get.answer(x) !== right)).slice(0, nOpts - 1).map(get.answer);
                const opts = qzShuffle([right, ...wrong]);
                return { prompt: get.prompt(it), opts, a: opts.indexOf(right), explain: get.explain(it), card: get.card ? get.card(it) : null };
            });
        }

        // ================= 3.8.0: registro das respostas (proposta 13) =================
        const QZ_LOG_KEY = 'almizan_qz_log_v1';
        let QZLOG = null;
        function qzLogData() {
            if (QZLOG) return QZLOG;
            const raw = SafeStorage.get(QZ_LOG_KEY);
            let d = [];
            if (raw) { try { d = JSON.parse(raw); } catch (e) { SafeStorage.set(QZ_LOG_KEY + '_resgate', raw); d = []; } }
            if (!Array.isArray(d)) d = [];
            QZLOG = d.filter(x => x && typeof x === 'object' && typeof x.th === 'string');
            return QZLOG;
        }
        function qzLogSave() {
            const d = qzLogData();
            if (d.length > 600) d.splice(0, d.length - 600);
            SafeStorage.set(QZ_LOG_KEY, JSON.stringify(d));
            try { saberRender(); } catch (e) {}
        }
        function qzLogAdd(c, q) {
            const th = q.th || c.theme; if (!th || q.logAt) return;
            q.logAt = Date.now() + Math.random();
            qzLogData().push({ d: q.logAt, th, r: q.right ? 1 : 0, c: null });
            qzLogSave();
        }
        function qzLogConf(q, v) {
            if (!q.logAt) return;
            const d = qzLogData();
            for (let i = d.length - 1; i >= 0; i--) if (d[i].d === q.logAt) { d[i].c = v; break; }
            qzLogSave();
        }
        const SABER_GO = {
            'Nomes de lugar em árabe': ["switchTab('arabe')", 'Abrir o desafio'],
            'Pensadores árabes e palestinos': ["switchTab('filosofia')", 'Abrir Pensamento']
        };
        function saberStats(days) {
            const since = Date.now() - (days || 90) * 864e5, by = {};
            qzLogData().forEach(x => {
                if (!(x.d >= since)) return;
                const b = by[x.th] || (by[x.th] = { n: 0, ok: 0, sure: 0, sureOk: 0, guess: 0, guessOk: 0 });
                b.n++; if (x.r) b.ok++;
                if (x.c === 2) { b.sure++; if (x.r) b.sureOk++; }
                if (x.c === 0) { b.guess++; if (x.r) b.guessOk++; }
            });
            return by;
        }
        function saberRender() {
            const el = document.getElementById('hoje-saber'); if (!el) return;
            const by = saberStats(90), ths = Object.keys(by).filter(k => by[k].n >= 5);
            if (!ths.length) {
                const tot = Object.values(by).reduce((a, b) => a + b.n, 0);
                el.innerHTML = `<p class="hoje-muted">${tot ? `Você respondeu ${tot} ${tot === 1 ? 'pergunta' : 'perguntas'} até agora.` : 'Ainda não há respostas.'} Depois de 5 perguntas de um tema, aparece aqui quanto você acerta e quanto acerta quando marca que tinha certeza.</p>`;
                return;
            }
            ths.sort((a, b) => {
                const wa = by[a].sure ? by[a].sureOk / by[a].sure : 1, wb = by[b].sure ? by[b].sureOk / by[b].sure : 1;
                return (wa - wb) || (by[a].ok / by[a].n - by[b].ok / by[b].n);
            });
            el.innerHTML = `<ul>${ths.map(k => {
                const b = by[k], pct = Math.round(b.ok / b.n * 100);
                let note, cls = '';
                if (b.sure >= 3 && b.sureOk / b.sure < 0.7) {
                    cls = 'is-warn';
                    note = `Você marcou certeza ${b.sure} vezes e acertou ${b.sureOk}. Vale revisar: é aqui que a memória engana.`;
                } else if (b.guess >= 3 && b.guessOk / b.guess >= 0.6) {
                    cls = 'is-good';
                    note = `Nas ${b.guess} vezes em que chutou, acertou ${b.guessOk}. Você sabe mais do que acha.`;
                } else if (b.sure >= 3) {
                    note = `Quando marca certeza, acerta ${b.sureOk} de ${b.sure}.`;
                } else {
                    note = 'Marque quanta certeza tinha depois de cada resposta para ver se ela bate com o acerto.';
                }
                const go = SABER_GO[k] || ['mixStart(true)', 'Treinar'];
                return `<li><div class="sab-top"><b>${esc(k)}</b><span>${b.ok} de ${b.n} certas</span></div>
                    <div class="sab-bar" role="img" aria-label="${pct}% de acertos"><i style="width:${pct}%"></i></div>
                    <p class="sab-note ${cls}">${esc(note)}${cls === 'is-warn' ? ` <button class="qz-link" onclick="${go[0]}">${go[1]}</button>` : ''}</p></li>`;
            }).join('')}</ul><p class="hoje-muted" style="margin-top:8px;font-size:.8rem">Últimos 90 dias, só os temas com 5 respostas ou mais.</p>`;
        }

        // ================= 3.8.0: treino misturado (proposta 12) =================
        // Conteúdo tirado do próprio site (Pensamento, Capital, Atlas). Áreas de Oslo: Acordo de Oslo II (1995), proporções da OCHA.
        const MIX_FAMS = [
            { th: 'Pensadores árabes e palestinos', tag: 'Pensadores', ask: 'Quem pensou ou escreveu isto?',
              tip: 'Para separar: Al-Farabi, a cidade virtuosa; Ibn Sina, essência e existência; Ibn Khaldun, a ʿaṣabiyya e as dinastias. Kanafani deu nome à literatura de resistência; Darwish e Barghouti escrevem o exílio; Said, o orientalismo.',
              items: () => TH_GAME.map(([t, id]) => { const p = TH_PEOPLE.find(x => x.id === id); return p ? [t, p.n] : null; }).filter(Boolean) },
            { th: 'Crítica do valor e economia política', tag: 'Crítica do valor', ask: 'De quem é esta ideia?',
              tip: 'Para separar: Kurz, o colapso do trabalho e as massas supérfluas; Mészáros, o desperdício militar como saída da crise; Harvey e Roy, o roubo de terras e água; Loewenstein, a ocupação como vitrine de armas; Klein, a destruição da cidade como negócio.',
              items: () => [
                ['A automação expulsa o trabalho vivo e deixa populações inteiras supérfluas para o capital.', 'Robert Kurz'],
                ['O colapso da modernização: o valor-trabalho chega ao seu limite histórico.', 'Robert Kurz'],
                ['O capital troca o consumo produtivo pelo desperdício: a guerra e a indústria militar escoam a superacumulação.', 'István Mészáros'],
                ['A "taxa decrescente de utilização" dos produtos, em "Para Além do Capital" (1995).', 'István Mészáros'],
                ['A acumulação primitiva continua hoje: cercamento de terras no Vale do Jordão e controle dos aquíferos.', 'David Harvey e Sara Roy'],
                ['Des-desenvolvimento: uma economia impedida de crescer de propósito.', 'David Harvey e Sara Roy'],
                ['Os territórios ocupados como "laboratório": armas e vigilância vendidas como testadas em combate.', 'Antony Loewenstein'],
                ['Capitalismo de desastre: a destruição da cidade (urbicídio) abre espaço para reconstrução e especulação.', 'Naomi Klein']
              ] },
            { th: 'Áreas A, B e C (Oslo)', tag: 'Áreas de Oslo', ask: 'Em qual área da Cisjordânia, pelo Acordo de Oslo II (1995)?',
              tip: 'Para separar: na Área A, a Autoridade Palestina cuida de tudo; na B, cuida da administração civil e Israel da segurança; na C, Israel controla tudo. Proporções: cerca de 18%, 21% e 60%.',
              items: () => [
                ['A Autoridade Palestina tem o controle civil e o da segurança.', 'Área A'],
                ['Cerca de 18% da Cisjordânia, com as maiores cidades palestinas.', 'Área A'],
                ['Administração civil palestina, mas a segurança fica com Israel.', 'Área B'],
                ['Cerca de 21% da Cisjordânia, quase sempre vilas em volta das cidades.', 'Área B'],
                ['Israel tem o controle civil e militar, inclusive das licenças de construção.', 'Área C'],
                ['Cerca de 60% da Cisjordânia, com a maior parte das terras agrícolas e da água.', 'Área C'],
                ['Onde fica quase todo o Vale do Jordão e os assentamentos.', 'Área C']
              ] },
            { th: 'Regiões da Palestina', tag: 'Regiões', ask: 'De qual região do Atlas é isto?',
              tip: 'Para separar: Cisjordânia, as montanhas e o aquífero; Gaza, a planície costeira; Jerusalém, o divisor de águas e o sagrado; Gaza Marine, o gás no fundo do mar; Al-Birwa, as aldeias de 1948 na Galileia.',
              items: () => [
                ['5.655 km², 60% na Área C.', 'Cisjordânia'],
                ['Montanhas calcárias que recarregam o Aquífero da Montanha.', 'Cisjordânia'],
                ['365 km² e cerca de 2,1 milhões de pessoas no fim de 2025.', 'Faixa de Gaza'],
                ['Planície costeira, quase toda entre 0 e 105 m de altitude.', 'Faixa de Gaza'],
                ['Divisor de águas da Judeia, a 754 m; o Monte das Oliveiras chega a 826 m.', 'Jerusalém'],
                ['Campos de gás no fundo do mar: Gaza Marine a 610 m, Leviatã a 1.645 m.', 'Gaza Marine e Leviatã'],
                ['Aldeia despovoada em 1948, onde nasceu Mahmoud Darwish.', 'Al-Birwa e a Galileia'],
                ['Geografia literária: os lugares de Darwish e Kanafani entre Acre e Haifa.', 'Al-Birwa e a Galileia']
              ] }
        ];
        // Intercala os temas: nunca duas perguntas seguidas do mesmo tema; opções só do mesmo tema (as que se confundem).
        function mixMake(n) {
            n = n || 10;
            const pools = MIX_FAMS.map(f => ({ f, all: f.items(), left: qzShuffle(f.items()) }));
            const out = []; let last = -1;
            while (out.length < n) {
                const cand = pools.map((p, i) => i).filter(i => i !== last && pools[i].all.length >= 2);
                if (!cand.length) break;
                const i = cand[Math.floor(Math.random() * cand.length)], P = pools[i];
                if (!P.left.length) P.left = qzShuffle(P.all);
                const [t, ans] = P.left.pop();
                const names = [...new Set(P.all.map(x => x[1]))];
                const opts = qzShuffle([ans, ...qzShuffle(names.filter(x => x !== ans)).slice(0, 3)]);
                out.push({ th: P.f.th, prompt: `<span class="mix-fam">${esc(P.f.tag)}</span><p class="qz-idea"><small>${esc(P.f.ask)}</small><br>${esc(t)}</p>`,
                    opts, a: opts.indexOf(ans), explain: `É <b>${esc(ans)}</b>.`, tip: esc(P.f.tip),
                    card: { f: `${P.f.ask} ${t}`, b: `${ans}. ${P.f.tip}`, s: 'Treino misturado' } });
                last = i;
            }
            return out;
        }
        function mixStart(scroll) {
            if (!QZ['mix-quiz']) qzRegister('mix-quiz', { ask: 'Cada pergunta é de um tema diferente. Toque na resposta.', make: () => mixMake(10) });
            if (scroll) {
                switchTab('hoje');
                setTimeout(() => { const b = document.getElementById('mix-quiz'); if (b && b.scrollIntoView) b.scrollIntoView({ behavior: motionOff() ? 'auto' : 'smooth', block: 'center' }); }, 120);
            }
            qzStart('mix-quiz');
        }

        // exemplos reais para cada palavra dos nomes de lugar
        const AR_TOPO_EX = { 'بيت': 'Bayt Laḥm (Belém)', 'بئر': 'Biʾr as-Sabʿ (Beersheba)', 'عين': 'ʿAyn Kārim, perto de Jerusalém', 'دير': 'Dayr al-Balaḥ, em Gaza', 'خربة': 'Khirbat al-Mafjar, o palácio de Hisham em Jericó',
            'تل': 'Tall as-Sulṭān, o sítio da Jericó antiga', 'جبل': 'Jabal al-Mukabbir, em Jerusalém', 'وادي': 'Wādī ʿĀra, na Galileia', 'كفر': 'Kafr Qāsim', 'مجدل': 'al-Majdal (Asqalan)', 'رأس': 'Raʾs al-ʿAmūd, em Jerusalém',
            'مرج': 'Marj Ibn ʿĀmir, o vale de Jezreel', 'خان': 'Khān Yūnis', 'طور': 'aṭ-Ṭūr, no Monte das Oliveiras', 'نهر': 'Nahr al-ʿAwjā (Yarkon)', 'قلعة': 'as fortalezas das cidades antigas' };
        function langQuizNew() {
            if (!QZ['lang-quiz']) qzRegister('lang-quiz', {
                theme: 'Nomes de lugar em árabe',
                ask: 'Num nome de lugar da Palestina, o que quer dizer esta palavra? Toque na resposta.',
                make: () => qzBuild(AR_TOPO_PARTS, 8, 4, {
                    answer: p => p[2],
                    prompt: p => `<span lang="ar" class="qz-big">${p[0]}</span><small>${esc(p[1])}</small>`,
                    explain: p => `<b lang="ar">${p[0]}</b> (${esc(p[1])}) quer dizer <b>${esc(p[2])}</b>.${AR_TOPO_EX[p[0]] ? ' Exemplo: ' + esc(AR_TOPO_EX[p[0]]) + '.' : ''}`,
                    card: p => ({ f: `Num nome de lugar, o que quer dizer ${p[0]} (${p[1]})?`, b: `${p[2]}.${AR_TOPO_EX[p[0]] ? ' Exemplo: ' + AR_TOPO_EX[p[0]] + '.' : ''}`, s: 'Desafio dos nomes de lugar' })
                })
            });
            qzStart('lang-quiz');
        }
        function langQuizAns() {}

