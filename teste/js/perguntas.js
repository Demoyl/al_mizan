// Al-Mizan: pergunta antes do texto, desafios, registro das respostas e treino misturado.
// Parte 13 de 18. As partes carregam em ordem pelo index.html e dividem as mesmas variáveis globais.
        // ================= 3.6.0: pergunta antes do texto =================
        // Cada resposta está no próprio texto que ela vai ler. Ela escreve um palpite, lê, e a resposta aparece no fim.
        const PQ_KEY = 'almizan_preq_v1';
        const PRE_Q = {
            'cap:kurz': [
                { q: 'Para Robert Kurz, o que acontece com as pessoas que o capital já não consegue explorar como força de trabalho?', a: 'Ficam de fora: tornam-se "não rentáveis" e continuam presas ao dinheiro sem ter como ganhá-lo. O site usa essa ideia para ler o cerco de Gaza. Essa aplicação é do site: quando escreveu sobre Gaza, em 2009, Kurz criticou a esquerda anti-Israel.' },
                { q: 'Por que trocar trabalho humano por máquinas é um problema para o próprio capital, segundo Kurz?', a: 'Porque só o trabalho humano cria mais-valia. Ao substituí-lo no mundo todo com a microeletrônica, o capital seca a fonte do valor e se refugia no capital fictício: dívida pública e bolhas financeiras. Kurz morreu em 2012; estender o argumento à IA é leitura de hoje.' }
            ],
            'cap:meszaros': [
                { q: 'Por que, para Mészáros, a indústria de armas é um negócio tão bom para o capital em crise?', a: 'Porque o Estado compra a arma com dinheiro público e o lucro se realiza na venda, mesmo que ela nunca seja usada. É o ponto extremo da "taxa de utilização decrescente": produzir cada vez mais e usar cada vez menos do que se produz. Quando a arma explode, consumir e destruir viram a mesma coisa, e é preciso comprar outra.' }
            ],
            'cap:harvey_roy': [
                { q: 'O que é "acumulação por espoliação" e onde ela aparece na Cisjordânia?', a: 'É acumular pela força militar e jurídica, e não pela produção (Harvey, 2003). Na Cisjordânia: confisco de terras na Área C, pedreiras exploradas por multinacionais, monopólio da água pela Mekorot e retenção dos impostos palestinos pelo Protocolo de Paris de 1994.' }
            ],
            'cap:loewenstein_robinson': [
                { q: 'O que é o "Laboratório Palestina"?', a: 'É a tese do jornalista Antony Loewenstein (2023): o controle sobre milhões de palestinos sem direitos civis virou mercadoria, com armas e vigilância vendidas como "testadas em combate". O sociólogo William I. Robinson, com outro conceito, o de "Estado policial global", ajuda a ver isso como parte de um mercado mundial da repressão.' }
            ],
            'cap:gas_offshore': [
                { q: 'O que o bloqueio ao campo de gás Gaza Marine tirou dos palestinos?', a: 'A soberania energética e fiscal. O campo foi achado em 2000 e nunca produziu. O texto também mostra a disputa pela Zona G, no mar ao lado: a italiana Eni e a Dana Petroleum saíram do consórcio, e em novembro de 2026 as licenças foram para a Murphy Oil e a Ratio.' }
            ],
            'cap:klein_urbicidio': [
                // 3.8.2: "urbicídio" não é conceito de Naomi Klein; a resposta agora diz de onde vem cada termo
                { q: 'O que é urbicídio, e o que Naomi Klein chama de capitalismo de desastre?', a: 'Urbicídio é destruir de propósito a cidade como lugar de vida coletiva, memória e reprodução social. O termo não é de Klein: circula desde os anos 1960 e ganhou força com arquitetos de Mostar e Sarajevo nos anos 1990 e, depois, com Martin Coward e Stephen Graham. Capitalismo de desastre, este sim de Klein, é quando fundos, empreiteiras e consórcios usam a destruição para impor negócios, de zonas tampão automatizadas a empreendimentos na orla.' }
            ],
            'th:ibnsina': [
                { q: 'O que o "homem voador" de Ibn Sina quer mostrar?', a: 'Que alguém suspenso no ar, de olhos vendados e sem sentir o próprio corpo, ainda saberia que existe: a consciência de si não depende dos sentidos. A ideia antecipa o cogito moderno em mais de 600 anos.' },
                { q: 'Em quem, para Ibn Sina, a essência e a existência são a mesma coisa?', a: 'Só no Necessariamente Existente (Wajib al-Wujud). Em todos os outros seres, o que a coisa é se separa do fato de ela existir.' }
            ],
            'th:ibnkhaldun': [
                { q: 'Como o lugar onde se vive muda a ʿaṣabiyya, a coesão do grupo, para Ibn Khaldun?', a: 'No campo e no deserto (badawa) a coesão é forte. Na cidade (hadara) crescem o luxo, as ciências e os ofícios, mas a coesão política se desgasta: uma dinastia dura em geral três gerações, cerca de 120 anos.' },
                { q: 'Por que é arriscado ler "valor-trabalho" na Muqaddimah?', a: 'Ibn Khaldun diz mesmo que os ganhos vêm, no todo ou em grande parte, do trabalho humano, e há quem veja nisso uma das primeiras teorias do valor-trabalho. O site segue outra leitura: ele descreve riqueza concreta, ofícios e tributo no século XIV, enquanto valor e trabalho abstrato, no sentido de Marx, supõem o capitalismo. Numa prova, apresente os dois lados.' }
            ],
            'th:alfarabi': [
                { q: 'Que outras cidades Al-Farabi opõe à Cidade Virtuosa?', a: 'Várias "cidades ignorantes", entre elas a cidade da dominação (Madina al-Taghallub) e a da acumulação de riqueza (Madina al-Nadhala), além das que buscam só o prazer ou a honra. Na Cidade Virtuosa, os habitantes cooperam para o florescimento intelectual e humano.' }
            ],
            'th:said': [
                { q: 'Para Edward Said, com que armas se trava a luta pela geografia?', a: 'Não só com soldados e canhões, mas com ideias, formas, imagens e imaginários. Por isso ele trata o imperialismo como um ato de violência geográfica.' }
            ],
            'th:darwish': [
                { q: 'No poema de Darwish, o que "merece a vida" sobre esta terra?', a: 'Coisas pequenas e concretas do cotidiano, como o pão de manhã, a primavera e o começo do amor, e até a memória, que assusta quem ocupa a terra.' }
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
            'era:1922': [
                { q: 'O que muda quando a terra passa a ser medida e registrada?', a: 'Ela ganha limite, dono e preço no papel, e pode ser vendida por quem nunca a cultivou. Usos comuns e direitos antigos dos camponeses, que não cabem no registro, ficam sem prova.' }
            ],
            'era:1945': [
                { q: 'Em 1945, que parte da população da Palestina era árabe palestina?', a: 'Cerca de dois terços. A terra de propriedade judaica era por volta de 6% do total, concentrada na planície costeira, no vale de Jezreel e na Galileia oriental.' }
            ],
            'era:1947': [
                { q: 'Por que o Plano de Partilha da ONU pareceu injusto aos palestinos?', a: 'Porque dava 56% do território ao Estado judeu e 43% ao árabe, quando os judeus eram cerca de um terço da população e tinham uns 6% da terra. Jerusalém e Belém ficariam sob regime internacional. O plano nunca foi aplicado.' }
            ],
            'era:1949': [
                { q: 'Quantos palestinos foram expulsos ou fugiram na guerra de 1948?', a: 'Mais de 700 mil: as contas da ONU em 1949 iam de 711 mil a 726 mil, e o número redondo mais usado é 750 mil. Centenas de aldeias foram despovoadas. A Cisjordânia ficou com a Jordânia e Gaza com o Egito.' }
            ],
            'era:1950': [
                { q: 'O que quer dizer "ausente presente"?', a: 'É o palestino que ficou no país depois de 1948, mas foi tratado pela lei como ausente do próprio lugar. Com a Lei da Propriedade dos Ausentes (1950), o Estado pôde tomar casas e terras de quem continuava ali, às vezes a poucos quilômetros.' }
            ],
            'era:1967': [
                { q: 'O que Israel ocupa na guerra de junho de 1967?', a: 'A Cisjordânia, Jerusalém Oriental e Gaza, além do Golã e do Sinai, que foi devolvido ao Egito em 1982. Aldeias como Imwas e Yalu são destruídas e começam os assentamentos.' }
            ],
            'era:1976': [
                { q: 'O que o Dia da Terra mostra sobre a questão da terra?', a: 'Que ela não começa nem termina na ocupação de 1967. Em 1976, dentro das linhas de 1949, o governo decidiu tomar terras na Galileia, e cidadãos palestinos de Israel fizeram greve geral. Seis pessoas foram mortas.' }
            ],
            'era:1995': [
                // 3.8.2: 18/22/60 só vale desde 2000; em 1995 a Área A era cerca de 3%
                { q: 'Como Oslo II dividiu a Cisjordânia?', a: 'Em três áreas. Na A, a Autoridade Palestina tem o controle civil e o da segurança; na B, só o civil, e a segurança fica com Israel; na C, Israel controla tudo. Em 1995 a Área A era só cerca de 3% (as cidades). Depois das retiradas de 1998 a 2000, a A chegou a cerca de 18%, a B a 22% e a C a 60%, cercando as outras duas.' }
            ],
            'era:2007': [
                { q: 'O que muda em Gaza entre 2005 e 2007?', a: 'Israel retira os colonos de Gaza em 2005 e, a partir de 2007, impõe um bloqueio por terra, mar e ar.' }
            ],
            'era:2025': [
                { q: 'O que é a Linha Amarela em Gaza?', a: 'A linha do cessar-fogo de outubro de 2025, que dividiu Gaza: no começo, 53% do território ficava sob controle militar israelense. Três dias depois veio a Linha Laranja, e as duas juntas somavam cerca de 63%. Em junho de 2026, a ONU contava quase 65% com o acesso restrito por Israel.' }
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
            // 3.8.2: B03 — retorno por pergunta (q.fb diz por que é certo e o que a opção marcada tem de diferente); a dica geral só no erro
            const body = typeof q.fb === 'function' ? q.fb(k, right) : q.explain;
            fb.innerHTML = `<p><b>${right ? 'Certo!' : 'Não é essa.'}</b> ${body}</p>${q.tip && !right ? `<details class="qz-tip"><summary>Como separar todas as opções deste tema</summary><p>${q.tip}</p></details>` : ''}${q.carded ? qzCardNote(id) : ''}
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
                // 3.8.2: get.fb(it, opts) opcional, para o retorno dizer o que a opção marcada quer dizer
                return { prompt: get.prompt(it), opts, a: opts.indexOf(right), explain: get.explain(it), card: get.card ? get.card(it) : null,
                    fb: get.fb ? get.fb(it, opts) : undefined };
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
        // Conteúdo tirado do próprio site (Pensamento, Capital, Atlas).
        // 3.8.2: B03 + revisão das perguntas (.claude/relatorios/revisao-perguntas.md). Cada item é { t, a, why }:
        // why diz por que a resposta é aquela; id[nome] diz do que trata cada opção, para explicar a opção errada marcada.
        // Perguntas de compreensão no lugar de número solto; Harvey e Sara Roy separados; Áreas de Oslo com datas certas
        // (em 1995 a Área A era cerca de 3%; 18/22/60 só desde 2000) e com 3 itens por área (chutar C não compensa).
        const MIX_FAMS = [
            { th: 'Pensadores árabes e palestinos', tag: 'Pensadores', ask: 'Quem pensou ou escreveu isto?',
              tip: 'Al-Farabi, a cidade virtuosa. Ibn Sina, essência e existência. Ibn Khaldun, a ʿaṣabiyya e as dinastias. Said, o orientalismo. Kanafani, a resistência e o refugiado. Darwish, a identidade e a aldeia perdida. Barghouti, a volta. Tuqan, a poeta de Nablus. Habibi, a sátira de quem ficou. Shibli, o arquivo apagado.',
              get id() { const m = {}; TH_PEOPLE.forEach(p => { m[p.n] = p.idf; }); return m; },
              items: () => TH_GAME.map(([t, pid, why]) => { const p = TH_PEOPLE.find(x => x.id === pid); return p ? { t, a: p.n, why } : null; }).filter(Boolean) },
            { th: 'Crítica do valor e economia política', tag: 'Crítica do valor', ask: 'De quem é esta ideia?',
              tip: 'Kurz, o trabalho que acaba e as pessoas que "sobram". Mészáros, o desperdício (a arma) como saída da crise. Harvey, tomar terra e água pela força. Sara Roy, a economia de Gaza impedida de crescer. Loewenstein, a ocupação como vitrine de armas. Klein, o desastre como negócio.',
              id: {
                'Robert Kurz': 'o colapso da sociedade do trabalho e as pessoas que "sobram" para o capital',
                'István Mészáros': 'o desperdício como saída da crise: produtos feitos para durar pouco e a indústria de armas',
                'David Harvey': 'a acumulação por espoliação: tomar terras, água e bens comuns pela força',
                'Sara Roy': 'o des-desenvolvimento de Gaza: uma economia impedida de crescer de propósito',
                'Antony Loewenstein': 'a ocupação como laboratório e vitrine da indústria de armas e vigilância',
                'Naomi Klein': 'o capitalismo de desastre: a catástrofe como oportunidade de negócio'
              },
              items: () => [
                { t: 'A automação expulsa o trabalho humano e deixa populações inteiras "sobrando" para o capital.', a: 'Robert Kurz',
                  why: 'Para Kurz, só o trabalho humano cria valor. Quando a máquina o substitui no mundo todo, o capital perde a própria base e passa a tratar milhões de pessoas como sobra, que é preciso conter.' },
                { t: 'Quanto menos trabalho cada mercadoria exige, menos valor ela carrega; quando a produção não cresce o bastante para compensar, a modernização entra em colapso.', a: 'Robert Kurz',
                  why: 'É a tese de "O colapso da modernização" (1991). A crise não é erro de governo: é o limite da própria forma-valor. O capital tenta adiar esse limite com dívida e especulação.' },
                { t: 'O capital em crise prefere produtos que se gastam rápido. A arma, que se "consome" ao explodir, é o caso perfeito.', a: 'István Mészáros',
                  why: 'É a "taxa de utilização decrescente" de Mészáros: o capital cresce usando cada vez menos do que produz. A arma leva isso ao extremo: dá lucro ao ser vendida, usada ou não, e quando explode precisa ser reposta.' },
                { t: 'O Estado compra, com dinheiro público, coisas feitas para serem destruídas, e isso garante lucros que o mercado comum já não dá.', a: 'István Mészáros',
                  why: 'Em "Para Além do Capital" (1995), Mészáros vê o gasto militar como saída para a crise: o desperdício deixa de ser exceção e passa a mover o sistema.' },
                { t: 'Acumular não só produzindo, mas tomando: terras, água e bens comuns passam ao capital pela força militar e pela lei.', a: 'David Harvey',
                  why: 'É a "acumulação por espoliação" de Harvey ("O novo imperialismo", 2003): o roubo que Marx viu na origem do capitalismo continua hoje. O site usa o conceito para ler o confisco de terras na Área C e o controle da água.' },
                { t: 'Quando sobra capital sem onde render, ele avança sobre novos territórios e lucra tomando o que era de outros.', a: 'David Harvey',
                  why: 'Para Harvey, o excesso de capital parado (a sobreacumulação) empurra a busca por terras, recursos e mercados novos. A espoliação é uma das saídas dessa crise.' },
                { t: 'Des-desenvolvimento: uma economia impedida de crescer de propósito, e não apenas atrasada.', a: 'Sara Roy',
                  why: 'Sara Roy criou o termo estudando Gaza (artigo de 1987, livro de 1995). Não é falta de desenvolvimento: é uma política que desmonta a base produtiva, tira terra e água e cria dependência.' },
                { t: 'Gaza não é pobre por acaso: virou mão de obra barata e mercado cativo de Israel, sem poder produzir por conta própria.', a: 'Sara Roy',
                  why: 'É o diagnóstico de Roy: a dependência foi produzida. Gaza virou reserva de trabalho e de consumo para Israel, e a chance de crescer sozinha foi bloqueada.' },
                { t: 'Os territórios ocupados como "laboratório": armas e vigilância vendidas como "testadas em combate".', a: 'Antony Loewenstein',
                  why: 'Em "O Laboratório Palestina" (2023), Loewenstein mostra como drones, programas espiões e câmeras usados contra palestinos são vendidos a governos, fronteiras e polícias do mundo.' },
                { t: 'A "doutrina do choque": guerras e catástrofes viram oportunidade para impor reformas que ninguém aceitaria em tempos normais.', a: 'Naomi Klein',
                  why: 'É a "doutrina do choque" de Naomi Klein (2007), que ela chama de capitalismo de desastre. No meio do caos, fundos e empreiteiras reconstroem do seu jeito, como nos projetos imobiliários para a orla de Gaza.' }
              ] },
            { th: 'Áreas A, B e C (Oslo)', tag: 'Áreas de Oslo', ask: 'Em qual área da Cisjordânia, na divisão criada por Oslo II (1995)?',
              tip: 'A: a AP cuida de tudo, nas cidades. B: a AP cuida da vida civil e Israel da segurança, nas vilas. C: Israel cuida de tudo, inclusive da terra, da água e das licenças, e é a única área contínua. Em 1995 a A era só cerca de 3%; desde 2000 as três ficam em cerca de 18%, 22% e 60%.',
              id: {
                'Área A': 'o controle palestino da vida civil e da segurança, nas cidades',
                'Área B': 'a administração civil palestina com segurança israelense, nas vilas',
                'Área C': 'o controle israelense total da terra, da água, das licenças e dos assentamentos'
              },
              items: () => [
                { t: 'A Autoridade Palestina cuida da administração civil e também da polícia e da segurança.', a: 'Área A',
                  why: 'A Área A é a única em que a AP tem as duas coisas: a vida civil e a segurança. Mesmo assim, o exército israelense entra nela em operações.' },
                { t: 'Aqui ficam as grandes cidades palestinas, como Ramallah, Nablus e Jenin.', a: 'Área A',
                  why: 'Oslo deu à AP o controle pleno onde havia mais gente e menos terra: os centros urbanos. Por isso a Área A tem muita gente e a menor parte do território.' },
                { t: 'Placas vermelhas na entrada avisam que a lei israelense proíbe seus cidadãos de entrar ali.', a: 'Área A',
                  why: 'As placas vermelhas marcam a entrada da Área A, sob controle palestino pleno. A proibição vale para civis israelenses; o exército entra mesmo assim.' },
                { t: 'A AP cuida de escolas, saúde e documentos, mas a segurança fica com Israel.', a: 'Área B',
                  why: 'A Área B é o meio-termo de Oslo: a administração civil é palestina e a segurança é israelense.' },
                { t: 'As vilas em volta das cidades: gente e governo local palestinos, mas o exército israelense manda na segurança.', a: 'Área B',
                  why: 'Na Área B ficam centenas de vilas. Como a segurança é israelense, a polícia palestina precisa combinar com Israel para agir.' },
                { t: 'Uma escola palestina pode ser construída com licença da própria AP, mas quem faz as prisões é o exército israelense.', a: 'Área B',
                  why: 'Na Área B a licença de construção é palestina (na C, é israelense), mas a segurança é de Israel. É um controle dividido.' },
                { t: 'Para construir uma casa ou cavar um poço, o palestino precisa de licença israelense, e quase nunca consegue.', a: 'Área C',
                  why: 'Na Área C, Israel controla também o planejamento. Como as licenças quase nunca saem, construir vira "ilegal" e as demolições se multiplicam.' },
                { t: 'É a única área contínua: as outras duas formam ilhas cercadas por ela.', a: 'Área C',
                  why: 'As Áreas A e B são cerca de 165 manchas separadas, e a Área C as envolve. Quem controla a C controla as estradas entre as cidades palestinas.' },
                { t: 'Aqui fica a maior parte das terras de plantio, das pastagens e da água, quase todo o Vale do Jordão e os assentamentos.', a: 'Área C',
                  why: 'Oslo deixou fora das Áreas A e B quase tudo que não era cidade palestina: a terra produtiva, a água e os assentamentos. É aí que Oslo encontra o des-desenvolvimento.' }
              ] },
            { th: 'Regiões da Palestina', tag: 'Regiões', ask: 'De qual região do Atlas é isto?',
              tip: 'Cisjordânia: as colinas, o Aquífero da Montanha e o mosaico de Oslo. Gaza: a planície no litoral, o aquífero salgado e o bloqueio. Jerusalém: a cidade no divisor de águas, sagrada e anexada. Gaza Marine: o gás no mar que os palestinos não podem explorar. Al-Birwa e a Galileia: as aldeias de 1948 e a terra de Darwish e Kanafani.',
              id: {
                'Cisjordânia': 'as colinas, o Aquífero da Montanha e o mosaico de Oslo',
                'Faixa de Gaza': 'a planície no litoral, o aquífero salgado e o bloqueio',
                'Jerusalém': 'a cidade no divisor de águas, os lugares santos e a anexação que a ONU não reconhece',
                'Gaza Marine e Leviatã': 'o gás no fundo do mar e a disputa pelas fronteiras no mar',
                'Al-Birwa e a Galileia': 'as aldeias perdidas em 1948 e a terra da literatura palestina'
              },
              items: () => [
                { t: 'A chuva que cai nas suas colinas de calcário enche o maior reservatório de água subterrânea da região. Quem controla esse solo controla a água.', a: 'Cisjordânia',
                  why: 'O Aquífero da Montanha se recarrega sobretudo sob as colinas da Cisjordânia. Por isso a Área C pesa tanto: a água nasce em terra palestina e é Israel quem a distribui.' },
                { t: 'Um território picado em ilhas: cidades sob a Autoridade Palestina, cercadas por terra sob controle israelense e por assentamentos.', a: 'Cisjordânia',
                  why: 'A divisão de Oslo em Áreas A, B e C vale só para a Cisjordânia. O resultado é um mosaico de manchas palestinas dentro da Área C.' },
                { t: 'Uma faixa estreita e plana à beira-mar, onde cerca de dois milhões de pessoas vivem cercadas por terra, mar e ar desde 2007.', a: 'Faixa de Gaza',
                  why: 'Gaza é uma planície no litoral e está sob bloqueio desde 2007. Pouco espaço, muita gente e fronteiras fechadas explicam a crise humanitária.' },
                { t: 'Por ser baixa, plana e arenosa, depende de um aquífero no litoral que, bombeado demais, foi invadido pela água do mar.', a: 'Faixa de Gaza',
                  why: 'O Aquífero Costeiro é quase a única fonte de água de Gaza. Tirou-se mais água do que a chuva repõe, o mar entrou, e a maior parte ficou imprópria para beber.' },
                { t: 'Cidade no alto da serra, onde a chuva se divide entre o Mediterrâneo e o Mar Morto, com lugares santos das três religiões.', a: 'Jerusalém',
                  why: 'Jerusalém fica sobre o divisor de águas: logo a leste do Monte das Oliveiras começa o deserto. A posição alta e central ajuda a explicar por que foi, por milênios, lugar de culto e de disputa.' },
                { t: 'A parte oriental foi ocupada em 1967 e anexada por Israel, numa anexação que a ONU declarou nula.', a: 'Jerusalém',
                  why: 'Israel anexou a parte oriental por lei em 1980. O Conselho de Segurança da ONU (Resolução 478) declarou a anexação nula, e essa parte segue tratada como território ocupado.' },
                { t: 'Uma riqueza no fundo do mar, perto da costa, que os palestinos nunca puderam explorar.', a: 'Gaza Marine e Leviatã',
                  why: 'O campo Gaza Marine foi achado por volta de 2000 e nunca começou a produzir. Sem controle do próprio mar, os palestinos perderam essa fonte de energia e de receita.' },
                { t: 'Aqui a guerra também é disputa por fronteiras no mar e por contratos de energia.', a: 'Gaza Marine e Leviatã',
                  why: 'A Bacia do Levante tem grandes campos, como o Leviatã. A Zona G, que Israel ofereceu a empresas em 2023, avança sobre o mar que a Palestina declara seu, e a italiana Eni deixou o consórcio em 2026.' },
                { t: 'Aldeia esvaziada em 1948, onde nasceu um poeta que passou a vida escrevendo sobre a volta.', a: 'Al-Birwa e a Galileia',
                  why: 'Al-Birwa, perto de Acre, foi esvaziada em 1948. Darwish, que nasceu ali, virou "presente ausente" no próprio país, e a aldeia perdida é um centro da sua poesia.' },
                { t: 'A paisagem entre Acre e Haifa que Darwish e Kanafani perderam ainda crianças.', a: 'Al-Birwa e a Galileia',
                  why: 'Kanafani nasceu em Acre e Darwish em Al-Birwa. Os dois saíram em 1948, ainda crianças, e essa Galileia volta sempre nos seus textos.' }
              ] }
        ];
        // 3.8.2: retorno do erro — "Você marcou Y, que é sobre …. Esta frase é sobre …."
        function qzWrongLine(marked, ans, ID) {
            if (!ID || !ID[marked] || !ID[ans] || marked === ans) return '';
            return `<span class="qz-wrong">Você marcou <b>${esc(marked)}</b>, que é sobre ${esc(ID[marked])}. Esta frase é sobre ${esc(ID[ans])}.</span>`;
        }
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
                const it = P.left.pop(), t = it.t, ans = it.a, why = it.why || '';
                const names = [...new Set(P.all.map(x => x.a))];
                const opts = qzShuffle([ans, ...qzShuffle(names.filter(x => x !== ans)).slice(0, 3)]);
                const ID = P.f.id || {};
                out.push({ th: P.f.th, prompt: `<span class="mix-fam">${esc(P.f.tag)}</span><p class="qz-idea"><small>${esc(P.f.ask)}</small><br>${esc(t)}</p>`,
                    opts, a: opts.indexOf(ans), explain: `É <b>${esc(ans)}</b>. ${esc(why)}`, tip: esc(P.f.tip),
                    fb: (k, right) => right ? `É <b>${esc(ans)}</b>. ${esc(why)}`
                        : `A resposta é <b>${esc(ans)}</b>. ${esc(why)}${qzWrongLine(opts[k], ans, ID)}`,
                    card: { f: `${P.f.ask} ${t}`, b: `${ans}. ${why}`, s: 'Treino misturado' } });   // 3.8.2: o cartão leva o porquê, não a dica geral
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
            'تل': 'Tall as-Sulṭān, o sítio da Jericó antiga', 'جبل': 'Jabal al-Mukabbir, em Jerusalém', 'وادي': 'Wādī ʿĀra, entre a planície costeira e o vale de Jezreel', 'كفر': 'Kafr Qāsim', 'مجدل': 'al-Majdal (Asqalan)', 'رأس': 'Raʾs al-ʿĀmūd, em Jerusalém',
            'مرج': 'Marj Ibn ʿĀmir, o vale de Jezreel', 'خان': 'Khān Yūnis', 'طور': 'aṭ-Ṭūr, no Monte das Oliveiras', 'نهر': 'Nahr al-ʿAwjā (Yarkon)', 'قلعة': 'Qalʿat al-Burak, o forte otomano junto às Piscinas de Salomão, perto de Belém' };   // 3.8.2: Wadi ʿAra fora da Galileia; qalʿa com um lugar real
        // 3.8.2: contraste para o retorno de erro do desafio "leia o mapa" (o que quer dizer a palavra que ela marcou)
        const AR_TOPO_DIFF = {
            'بيت': 'bayt é a casa ou o lugar onde se mora: Bayt Laḥm, Beit Sahour.',
            'بئر': 'biʾr é o poço cavado, não a nascente (ʿayn).',
            'عين': 'ʿayn é a nascente, a água que brota sozinha; a mesma palavra quer dizer "olho".',
            'دير': 'dayr é o mosteiro, um lugar religioso, não uma aldeia comum.',
            'خربة': 'khirba é a aldeia em ruína, abandonada; kafr é a aldeia viva.',
            'تل': 'tall é a colina que cresceu com as ruínas empilhadas de cidades antigas; jabal é montanha natural.',
            'جبل': 'jabal é a montanha natural, a palavra comum do árabe.',
            'وادي': 'wādī é o vale ou o leito seco que só enche com a chuva; nahr é rio que corre o ano todo.',
            'كفر': 'kafr é aldeia habitada, palavra que veio do aramaico.',
            'مجدل': 'majdal é a torre de vigia; qalʿa é a fortaleza inteira.',
            'رأس': 'raʾs é cabeça e, na paisagem, o cume ou o cabo que avança no mar.',
            'مرج': 'marj é o prado ou a planície verde, terra baixa e fértil.',
            'خان': 'khān é a pousada de caravanas na estrada: Khān Yūnis nasceu de uma.',
            'طور': 'ṭūr é o monte das palavras antigas e sagradas (aṭ-Ṭūr, o Monte das Oliveiras); jabal é a palavra comum.',
            'نهر': 'nahr é rio que corre; wādī é leito que seca.',
            'قلعة': 'qalʿa é a fortaleza; majdal é só a torre.'
        };
        function langQuizNew() {
            if (!QZ['lang-quiz']) qzRegister('lang-quiz', {
                theme: 'Nomes de lugar em árabe',
                ask: 'Num nome de lugar da Palestina, o que quer dizer esta palavra? Toque na resposta.',
                make: () => qzBuild(AR_TOPO_PARTS, 8, 4, {
                    answer: p => p[2],
                    prompt: p => `<span lang="ar" class="qz-big">${p[0]}</span><small>${esc(p[1])}</small>`,
                    explain: p => `<b lang="ar">${p[0]}</b> (${esc(p[1])}) quer dizer <b>${esc(p[2])}</b>.${AR_TOPO_EX[p[0]] ? ' Exemplo: ' + esc(AR_TOPO_EX[p[0]]) + '.' : ''}`,
                    fb: (p, opts) => (k, right) => {   // 3.8.2: no erro, diz o que quer dizer a palavra marcada
                        const base = `<b lang="ar">${p[0]}</b> (${esc(p[1])}) quer dizer <b>${esc(p[2])}</b>.${AR_TOPO_EX[p[0]] ? ' Exemplo: ' + esc(AR_TOPO_EX[p[0]]) + '.' : ''}`;
                        if (right) return base;
                        const m = AR_TOPO_PARTS.find(x => x[2] === opts[k]);
                        return base + (m && AR_TOPO_DIFF[m[0]] ? `<span class="qz-wrong">Você marcou <b>${esc(opts[k])}</b>: ${esc(AR_TOPO_DIFF[m[0]])}</span>` : '');
                    },
                    card: p => ({ f: `Num nome de lugar, o que quer dizer ${p[0]} (${p[1]})?`, b: `${p[2]}.${AR_TOPO_EX[p[0]] ? ' Exemplo: ' + AR_TOPO_EX[p[0]] + '.' : ''}`, s: 'Desafio dos nomes de lugar' })
                })
            });
            qzStart('lang-quiz');
        }
        function langQuizAns() {}

