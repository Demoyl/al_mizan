/* Al-Mizan 4.3.0: ajustes completos. Perfis prontos, cenários com imagem, tamanho de tudo, letra, cores, ouvir, toque, atalhos e CSS próprio.
   Cada ajuste é uma linha em G. Guarda em appSettings (saveSetting); perfis em almizan_perfis_v1. Estilo em css/god.css. */
(function () {
    'use strict';
    const R = document.documentElement, B = document.body, $ = (s, e) => (e || document).querySelector(s), $$ = (s, e) => [...(e || document).querySelectorAll(s)], S = () => appSettings, V = '?v=' + encodeURIComponent(APP_VERSION.replace(/-.*/, '')), PERF = 'almizan_perfis_v1';
    const pc = v => v + '%', px = v => v + ' px', quieto = () => typeof motionOff === 'function' && motionOff();

    // ---------- cenários: imagem nossa, feita em 3D (scripts em .claude/cenarios) ----------
    const CENAS = {
        battir: ['Terraços de Battir', 'Oliveiras e muros de pedra no fim da tarde', 'oliveira', 'folhas', '50% 62%'],
        mar: ['Mar de Gaza', 'Barcos de pesca ao amanhecer', 'mediterraneo', 'brilho', '50% 70%'],
        deserto: ['Noite no deserto', 'Uma fogueira entre paredões de arenito', 'default', 'estrelas', '50% 60%'],
        levante: ['O Levante visto do alto', 'Relevo real (GEBCO, NASA), do Nilo ao Eufrates', 'default', 'nuvens', '50% 45%'],
        bordado: ['Pano bordado', 'Ponto de cruz de cima a baixo', 'tatreez', '', 'tile'],
        pergaminho: ['Folha de papel', 'Claro, com fibras e margem', 'calcario', '', 'tile']
    };
    const FONTES = { '': ['Do site'], 'Atkinson Hyperlegible': ['Atkinson, para baixa visão', 'Atkinson+Hyperlegible:ital,wght@0,400;0,700;1,400'], Lexend: ['Lexend, para ler mais rápido', 'Lexend:wght@300..700'], Literata: ['Literata, de livro', 'Literata:ital,opsz,wght@0,7..72,300..700;1,7..72,400'], 'Source Serif 4': ['Source Serif, de artigo', 'Source+Serif+4:ital,wght@0,300..700;1,400'], Vollkorn: ['Vollkorn, encorpada', 'Vollkorn:ital,wght@0,400..700;1,400'], 'Comic Neue': ['Comic Neue, informal', 'Comic+Neue:wght@400;700'], Verdana: ['Verdana, do aparelho'], Georgia: ['Georgia, do aparelho'], 'ui-monospace': ['Máquina de escrever'] };
    const TIT = { '': ['Do site'], Marcellus: ['Marcellus', 'Marcellus'], 'Cormorant Garamond': ['Cormorant', 'Cormorant+Garamond:wght@600;700'], 'Playfair Display': ['Playfair', 'Playfair+Display:wght@600;800'], 'Aref Ruqaa': ['Aref Ruqaa, de pena', 'Aref+Ruqaa:wght@400;700'], Lexend: ['Lexend', 'Lexend:wght@300..700'], Oswald: ['Oswald, estreita', 'Oswald:wght@500;700'] };
    const op = o => Object.entries(o).map(([k, v]) => [k, v[0]]);
    // [chave, nome, explicação, tipo, opções, (variável css, unidade)]
    const G = [
        ['cenario', 'Cenário', [
            ['cenaForca', 'Força da imagem', 'Mais alto mostra mais o fundo; mais baixo facilita a leitura.', 'reg', [5, 80, 5, 40, pc]],
            ['cenaCartao', 'Cartões transparentes', 'Quanto da imagem passa por trás dos cartões.', 'reg', [0, 60, 5, 15, pc]],
            ['cenaBlur', 'Desfocar a imagem', '', 'reg', [0, 24, 1, 0, px]],
            ['cenaVida', 'Cenário que se mexe', 'Folhas, brilho na água, estrelas. Para quando as animações estão desligadas.', 'sel', [['', 'Sim'], ['nao', 'Parado']]],
            ['cenaTroca', 'Trocar de cenário', 'Um diferente sem você precisar escolher.', 'sel', [['', 'Não'], ['dia', 'Um por dia'], ['aba', 'Um por aba']]]]],
        ['tamanhos', 'Tamanhos', [
            ['zTudo', 'Tudo', 'Aumenta ou diminui a página inteira.', 'reg', [70, 200, 5, 100, pc], '--zt', '%'],
            ['zMenu', 'Menu do alto', '', 'reg', [80, 170, 5, 100, pc], '--zm', '%'],
            ['zTit', 'Títulos', '', 'reg', [70, 170, 5, 100, pc], '--zi', '%'],
            ['zBot', 'Botões e campos', '', 'reg', [90, 180, 5, 100, pc], '--zb', '%'],
            ['zNota', 'Menor letra permitida', 'Legendas e notas nunca ficam menores que isso.', 'reg', [0, 22, 1, 0, v => v ? px(v) : 'livre'], '--zn', 'px'],
            ['zJan', 'Janelas e ajustes', 'Esta janela e as outras que abrem por cima.', 'reg', [90, 170, 5, 100, pc], '--zj', '%'],
            ['larg', 'Largura da página', 'No computador. Mais larga cabe mais coisa por linha.', 'reg', [800, 2400, 50, 0, v => v ? px(v) : 'do site'], '--lg', 'px'],
            ['vao', 'Espaço entre os blocos', '', 'reg', [0, 120, 4, 0, v => v ? px(v) : 'do site'], '--vao', 'px'],
            ['raio', 'Cantos', 'De retos a bem redondos.', 'reg', [-1, 32, 1, -1, v => v < 0 ? 'do site' : px(v)], '--raio', 'px'],
            ['borda', 'Grossura das bordas', '', 'reg', [0, 4, 1, 0, v => v ? px(v) : 'do site'], '--bd', 'px'],
            ['cursor', 'Seta do mouse', '', 'sel', [['', 'Normal'], ['g', 'Grande'], ['gg', 'Gigante']]]]],
        ['letra', 'Letra e texto', [
            ['fTexto', 'Letra do texto', '', 'sel', op(FONTES)], ['fTit', 'Letra dos títulos', '', 'sel', op(TIT)],
            ['peso', 'Grossura do texto', '', 'reg', [0, 700, 100, 0, v => v ? v : 'do site'], '--peso', ''],
            ['palavra', 'Espaço entre palavras', '', 'reg', [0, 12, 1, 0, px], '--pal', 'px'],
            ['paragrafo', 'Espaço entre parágrafos', '', 'reg', [0, 40, 2, 0, v => v ? px(v) : 'do site'], '--par', 'px'],
            ['alinha', 'Alinhar o texto', '', 'sel', [['', 'À esquerda'], ['justify', 'Nas duas margens']]],
            ['foco1', 'Um parágrafo por vez', 'O que está sob o dedo ou o mouse fica claro; os outros, apagados.', 'sw'],
            ['semItalico', 'Sem itálico', 'Itálico cansa quem tem dislexia.', 'sw'], ['semMaius', 'Sem palavras todas em maiúsculas', '', 'sw'],
            ['numerado', 'Numerar os parágrafos', 'Bom para citar e para discutir um texto em grupo.', 'sw']]],
        ['cores', 'Cores e luz', [
            ['corFundo', 'Cor do fundo', '', 'cor'], ['corTexto', 'Cor do texto', '', 'cor'], ['corCartao', 'Cor dos cartões', '', 'cor'], ['corForte', 'Cor de destaque', '', 'cor'], ['corSel', 'Cor do texto selecionado', '', 'cor'],
            ['contr', 'Contraste', '', 'reg', [60, 180, 5, 100, pc]], ['satur', 'Força das cores', '', 'reg', [0, 200, 10, 100, pc]], ['matiz', 'Girar as cores', 'Muda todas de uma vez, como uma roda.', 'reg', [0, 350, 10, 0, v => v + '°']],
            ['cinza', 'Tons de cinza', '', 'sw'], ['inverte', 'Inverter as cores', 'Claro vira escuro e escuro vira claro.', 'sw'], ['semSombra', 'Sem sombras e brilhos', '', 'sw'], ['fotoCalma', 'Escurecer as fotos', 'Elas voltam ao normal quando você toca.', 'sw']]],
        ['ouvir', 'Ouvir', [
            ['vozSel', 'Ouvir o que eu selecionar', 'Selecione um texto e aparece um botão para escutar.', 'sw'], ['vozToque', 'Ler o parágrafo que eu tocar', 'Toque duas vezes num parágrafo.', 'sw'],
            ['vozVel', 'Velocidade da voz', '', 'reg', [50, 200, 10, 100, pc]], ['vozTom', 'Tom da voz', '', 'reg', [50, 150, 10, 100, pc]], ['vozQual', 'Voz em português', 'As que este aparelho tem.', 'sel', [['', 'A do aparelho']]],
            ['vozPinta', 'Acender a palavra lida', 'O parágrafo acende enquanto a voz fala.', 'sw']]],
        ['toque', 'Mão, mouse e teclado', [
            ['barra', 'Barra rápida', 'Uma coluna de botões sempre à mão: letra, contraste, ouvir, rolar, sumário.', 'sel', [['', 'Não'], ['d', 'À direita'], ['e', 'À esquerda']]],
            ['espera', 'Ignorar toque repetido', 'Para mão trêmula: um segundo toque logo depois não conta.', 'reg', [0, 1500, 100, 0, v => v ? (v / 1000).toFixed(1).replace('.', ',') + ' s' : 'não']],
            ['rolaVel', 'Rolagem automática', 'Velocidade do botão "rolar sozinho" da barra rápida.', 'reg', [1, 10, 1, 3, v => v]],
            ['atalhos', 'Atalhos do teclado', 'Alt + 1 a 9 abre as abas, Alt + ↑ e ↓ muda a letra, Alt + L lê, Alt + S mostra o sumário, Alt + A abre os ajustes.', 'sw'],
            ['halo', 'Luz em volta do mouse', 'Ajuda a achar a seta na tela.', 'sw'], ['semGrude', 'Menu solto', 'O menu do alto sobe junto com a página.', 'sw'], ['barraRol', 'Barra de rolagem grossa', '', 'sw']]],
        ['livre', 'Do seu jeito', [
            ['ajudaOff', 'Esconder os "!" de explicação', 'As bolinhas no canto de cada função, que contam como ela funciona.', 'sw'],
            ['ordem', 'Ordem das abas', 'Toque nas setas para mudar.', 'ordem'], ['css', 'CSS próprio', 'Para quem sabe: escreva regras e veja na hora. Endereços externos são ignorados.', 'css'],
            ['perfis', 'Meus perfis', 'Guarde estes ajustes com um nome, mande para outra pessoa ou para outro aparelho.', 'perfis']]]
    ];
    const T = G.flatMap(g => g[2]), def = m => m[3] === 'reg' ? m[4][3] : m[3] === 'sw' ? false : '', val = k => { const m = T.find(x => x[0] === k), v = S()[k]; return v === undefined || v === null ? def(m) : v; }, mudou = m => { const v = S()[m[0]]; return v !== undefined && v !== null && v !== def(m) && !(Array.isArray(v) && !v.length); };
    // perfis prontos: cada um só liga ajustes que já existem
    const PRONTOS = [
        ['Baixa visão', 'Letra grande, contraste alto, botões grandes', { fontScale: '20px', fTexto: 'Atkinson Hyperlegible', zNota: 18, zBot: 120, contr: 120, textoForte: true, focusStrong: true, bigTouch: true, barra: 'd', lineSpacing: '1.8', cenaForca: 15 }],
        ['Dislexia', 'Letra limpa, mais espaço, sem itálico', { fTexto: 'Lexend', fTit: 'Lexend', letterSpacing: .6, palavra: 4, lineSpacing: '1.9', paragrafo: 22, semItalico: true, semMaius: true, colunaEstreita: true, regua: true }],
        ['Foco', 'Um parágrafo por vez, sem distração', { foco1: true, reduceMotion: true, colunaEstreita: true, cabecaSome: true, cenaVida: 'nao', pausa: '20', satur: 70 }],
        ['Olhos cansados', 'Luz quente, menos brilho e cor', { luzQuente: 'sempre', brilho: 15, satur: 70, contr: 90, reduceMotion: true, fotoCalma: true }],
        ['Mão trêmula', 'Alvos grandes, toque repetido ignorado', { zBot: 135, bigTouch: true, espera: 600, barra: 'd', zMenu: 120, barraRol: true }],
        ['Ouvir em vez de ler', 'Tocou, leu em voz alta', { vozSel: true, vozToque: true, vozPinta: true, barra: 'd' }],
        ['Livro à noite', 'Papel escuro, letra de livro', { theme: 'amber', fTexto: 'Literata', fTit: 'Cormorant Garamond', lineSpacing: '1.8', luzQuente: 'sempre', colunaEstreita: true, cena: '' }],
        ['Tudo pequeno', 'Cabe mais na tela do computador', { zTudo: 85, vao: 12, raio: 6, larg: 1900 }]
    ];

    const linhaDe = m => { const [k, n, d, t, o] = m, id = `data-god="${k}"`, c = t === 'sw' ? `<label class="pref-sw"><input type="checkbox" ${id} aria-label="${n}"><span></span></label>` : t === 'sel' ? `<select ${id} aria-label="${n}">${o.map(([v, x]) => `<option value="${esc(v)}">${esc(x)}</option>`).join('')}</select>` : t === 'reg' ? `<div class="gd-reg"><input type="range" ${id} min="${o[0]}" max="${o[1]}" step="${o[2]}" aria-label="${n}"><output></output></div>` : t === 'cor' ? `<input type="color" ${id} aria-label="${n}">` : '';
        return `<div class="pref-row gd-row${c ? '' : ' gd-largo'}" data-k="${k}"><div><b>${n}</b>${d ? `<small>${d}</small>` : ''}</div><div class="gd-lado">${c}<button type="button" class="gd-volta" data-volta="${k}" aria-label="Voltar ${n} ao padrão" title="Voltar ao padrão">↺</button></div>${c ? '' : `<div class="gd-${t}"></div>`}</div>`; };
    function cenaCartoes() { const a = S().cena || ''; return `<div class="gd-cenas"><button type="button" class="gd-cena" data-cena="" aria-pressed="${!a}"><i class="gd-nada"></i><b>Sem imagem</b><small>Só as cores do tema</small></button>${Object.entries(CENAS).map(([k, c]) => `<button type="button" class="gd-cena" data-cena="${k}" aria-pressed="${a === k}"><i style="background-image:url(data/cenarios/${k}_p.webp${V})"></i><b>${c[0]}</b><small>${c[1]}</small></button>`).join('')}</div>`; }
    function monta() {
        const nav = $('.pref-nav'), main = $('.pref-main'), top = $('.pref-top'); if (!nav || $('#pref-perfil')) return;
        const cria = (id, h) => { const s = document.createElement('section'); s.id = 'pref-' + id; s.className = 'pref-sec'; s.hidden = true; s.innerHTML = h; main.appendChild(s); }, bot = (id, n, antes) => { const b = document.createElement('button'); b.dataset.prefSec = id; b.textContent = n; b.onclick = () => { busca(''); $('#gd-q').value = ''; prefSection(id); }; antes ? nav.insertBefore(b, antes) : nav.appendChild(b); };
        cria('perfil', `<h4>Comece por um perfil</h4><p class="mais-nota">Um toque liga vários ajustes de uma vez. Depois você muda o que quiser.</p><div class="gd-prontos">${PRONTOS.map((p, i) => `<button type="button" data-pronto="${i}"><b>${p[0]}</b><small>${p[1]}</small></button>`).join('')}</div><div class="pref-row gd-row"><div><b id="gd-conta"></b><small>Só o que é diferente do padrão.</small></div><button type="button" class="nv-btn" data-mudei>Ver o que eu mudei</button></div>`);
        bot('perfil', 'Perfis prontos', nav.firstElementChild);
        G.forEach(([id, n, l]) => { cria(id, `<h4>${n}</h4>${id === 'cenario' ? '<div id="gd-cen2"></div>' : ''}<div class="mais-bloco">${l.map(linhaDe).join('')}</div>`); bot(id, n, id === 'cenario' ? $('[data-pref-sec=leitura]', nav) : id === 'livre' ? null : $('[data-pref-sec=dados]', nav)); });
        const ap = $('#pref-themes'); if (ap) { const d = document.createElement('div'); d.innerHTML = '<h4>Temas com cenário</h4><div id="gd-cen1"></div>'; ap.previousElementSibling.before(d); ap.previousElementSibling.textContent = 'Só as cores'; }
        const q = document.createElement('div'); q.className = 'gd-busca'; q.innerHTML = '<input id="gd-q" type="search" placeholder="Procurar um ajuste: letra, contraste, voz…" aria-label="Procurar um ajuste" autocomplete="off"><p role="status"></p>'; top.after(q); $('#gd-q').addEventListener('input', e => busca(e.target.value)); $$('[data-pref-sec]', nav).forEach(b => b.addEventListener('click', () => { if ($('#gd-q').value) { $('#gd-q').value = ''; busca(''); } }));
        main.addEventListener('input', e => { const k = e.target.dataset.god; if (k) poe(k, e.target.type === 'checkbox' ? e.target.checked : e.target.type === 'range' ? +e.target.value : e.target.value, true); });
        main.addEventListener('click', clique); painel();
    }
    const limpo = t => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    function busca(t, so) { const box = $('.pref-box'), p = $('.gd-busca p'), q = limpo(t.trim()).split(/\s+/).filter(Boolean); box.classList.toggle('gd-busc', !!q.length || !!so); let n = 0; $$('.pref-main .pref-row').forEach(r => { const ok = so ? r.classList.contains('is-mud') : q.every(w => limpo(r.textContent).includes(w)); r.classList.toggle('gd-fora', (!!q.length || !!so) && !ok); if (ok) n++; }); p.textContent = q.length || so ? (n ? `${n} ${n === 1 ? 'ajuste' : 'ajustes'}` : 'Nada com esse nome. Tente "letra", "cor" ou "som".') : ''; }
    function clique(e) {
        const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
        if (d.volta) { poe(d.volta, undefined); painel(); }
        if (d.cena !== undefined) { cenaEscolhe(d.cena); }
        if (d.pronto) { aplicaConj(PRONTOS[d.pronto][2]); showToast(`Perfil "${PRONTOS[d.pronto][0]}" ligado. Mude o que quiser.`, 3500); }
        if ('mudei' in d) busca('', true);
        if (d.sobe !== undefined) { const o = ordem(), i = +d.sobe, j = i + +d.d; if (j >= 0 && j < o.length) { [o[i], o[j]] = [o[j], o[i]]; poe('ordem', o); painel(); const f = $(`[data-sobe="${j}"][data-d="${d.d}"]`); if (f) f.focus(); } }
        if ('pguarda' in d) { const n = $('#gd-pn').value.trim(); if (!n) { $('#gd-pn').focus(); return; } const L = lePerf().filter(p => p.n !== n); L.unshift({ n: n.slice(0, 40), s: pacote() }); SafeStorage.set(PERF, JSON.stringify(L.slice(0, 20))); painel(); showToast('Perfil guardado.'); }
        if (d.pusa) { const p = lePerf()[+d.pusa]; if (p) { aplicaConj(p.s, true); showToast(`Perfil "${p.n}" ligado.`); } }
        if (d.ptira) { const L = lePerf(); L.splice(+d.ptira, 1); SafeStorage.set(PERF, JSON.stringify(L)); painel(); }
        if ('pcopia' in d) { const t = 'mizan:' + btoa(unescape(encodeURIComponent(JSON.stringify(pacote())))); navigator.clipboard.writeText(t).then(() => showToast('Código copiado. Cole no outro aparelho.'), () => { $('#gd-pc').value = t; $('#gd-pc').select(); }); }
        if ('pcola' in d) { try { const o = JSON.parse(decodeURIComponent(escape(atob($('#gd-pc').value.trim().replace(/^mizan:/, ''))))); if (!o || typeof o !== 'object' || Array.isArray(o)) throw 0; aplicaConj(o, true); showToast('Ajustes recebidos.'); } catch (x) { showToast('Esse código não abriu. Copie de novo, inteiro.'); } }
    }
    const FORA = ['lastBackup', 'lastBackupTs', 'notify'], CONH = () => new Set([...T.map(m => m[0]), 'cena', 'theme', 'accent', 'fontScale', 'lineSpacing', 'letterSpacing', 'accessibleFont', 'arFont', 'reduceMotion', 'animSpeed', 'ambient', 'tilt', 'ripple', 'intro', 'pattern', 'startTab', 'translit', 'colorblind', 'underline', 'focusStrong', 'bigTouch', 'arRate', 'arVoice', 'srsRetention', 'histBase', 'abasFora', ...(window.AJUSTES_MAIS ? AJUSTES_MAIS.MAIS.map(m => m[1]) : [])]);
    const lePerf = () => { try { const j = JSON.parse(localStorage.getItem(PERF)); return Array.isArray(j) ? j.filter(p => p && typeof p.n === 'string' && p.s && typeof p.s === 'object') : []; } catch (e) { return []; } }, pacote = () => { const o = {}; Object.keys(S()).forEach(k => { if (!FORA.includes(k)) o[k] = S()[k]; }); return o; };
    function aplicaConj(o, limpa) { const c = CONH(); if (limpa) c.forEach(k => { if (S()[k] !== undefined && !(k in o)) saveSetting(k, null); }); Object.keys(o).forEach(k => { if (!c.has(k)) return; const v = o[k]; if (v !== null && !['string', 'number', 'boolean'].includes(typeof v) && !(Array.isArray(v) && v.every(x => typeof x === 'string'))) return; if (k === 'fontScale') setFontScale(/^\d{1,2}(\.\d+)?px$/.test(v) ? v : '16px', true); else if (k === 'lineSpacing') setLineSpacing(String(parseFloat(v) || 1.6), true); else if (k === 'reduceMotion') toggleReduceMotion(!!v, true); else if (k === 'theme') setVisualTheme(v || 'default', true); else if (k === 'colorblind') setColorblindMode(v || 'none', true); else if (k === 'accessibleFont') toggleAccessibleFont(!!v, true); else saveSetting(k, v); }); prefApply(); if (window.AJUSTES_MAIS) AJUSTES_MAIS.aplica(); aplica(); prefRenderPanel(); }
    function poe(k, v) { saveSetting(k, v === undefined ? null : v); aplica(k); linhas(); }
    function linhas() { let n = 0; T.forEach(m => { const r = $(`.gd-row[data-k="${m[0]}"]`); if (!r) return; const mu = mudou(m); r.classList.toggle('is-mud', mu); if (mu) n++; const e = $('[data-god]', r); if (e && e.type === 'range') e.nextElementSibling.textContent = m[4][4](val(m[0])); }); const c = $('#gd-conta'); if (c) c.textContent = n ? `Você mudou ${n} ${n === 1 ? 'ajuste' : 'ajustes'} desta parte` : 'Tudo no padrão por aqui'; }
    function painel() {
        ['#gd-cen1', '#gd-cen2'].forEach(s => { const e = $(s); if (e) e.innerHTML = cenaCartoes(); });
        T.forEach(m => { const e = $(`[data-god="${m[0]}"]`); if (!e) return; const v = val(m[0]); if (e.type === 'checkbox') e.checked = !!v; else if (m[3] === 'cor') e.value = v || corAgora(m[0]); else if (m[0] === 'vozQual') vozes(e, v); else e.value = v; }); linhas();
        const o = $('.gd-ordem'); if (o) o.innerHTML = ordem().map((k, i, a) => `<div><span>${esc((PREF_TABS.find(t => t[0] === k) || [k, k])[1])}</span><button type="button" data-sobe="${i}" data-d="-1" ${i ? '' : 'disabled'} aria-label="Subir">↑</button><button type="button" data-sobe="${i}" data-d="1" ${i < a.length - 1 ? '' : 'disabled'} aria-label="Descer">↓</button></div>`).join('');
        const c = $('.gd-css'); if (c && !c.firstChild) { c.innerHTML = '<textarea id="gd-csst" rows="6" spellcheck="false" aria-label="CSS próprio" placeholder=".witch-card { border-style: dashed; }"></textarea><p class="mais-nota">Errou e a página ficou ruim? Abra o site com #semcss no fim do endereço.</p>'; let t = 0; $('#gd-csst').addEventListener('input', e => { clearTimeout(t); t = setTimeout(() => poe('css', e.target.value.slice(0, 20000)), 400); }); } if (c && document.activeElement !== $('#gd-csst')) $('#gd-csst').value = val('css') || '';
        const p = $('.gd-perfis'); if (p) p.innerHTML = `<div class="gd-pl"><input id="gd-pn" maxlength="40" placeholder="Nome do perfil" aria-label="Nome do perfil"><button type="button" class="nv-btn is-main" data-pguarda>Guardar</button></div>${lePerf().map((x, i) => `<div class="gd-pl"><b>${esc(x.n)}</b><button type="button" class="nv-btn" data-pusa="${i}">Usar</button><button type="button" class="nv-btn is-del" data-ptira="${i}">Apagar</button></div>`).join('')}<div class="gd-pl"><input id="gd-pc" placeholder="Cole aqui um código recebido" aria-label="Código de ajustes"><button type="button" class="nv-btn" data-pcola>Receber</button><button type="button" class="nv-btn" data-pcopia>Copiar o meu código</button></div>`;
    }
    const corAgora = k => { const n = { corFundo: '--bg-main', corTexto: '--text-main', corCartao: '--bg-card-solid', corForte: '--gold-alchemy', corSel: '--gold-alchemy' }[k], v = getComputedStyle(B).getPropertyValue(n).trim() || getComputedStyle(B).getPropertyValue('--bg-card').trim(); return /^#[0-9a-f]{6}$/i.test(v) ? v : '#888888'; };
    const ordem = () => { const t = PREF_TABS.map(x => x[0]), o = (Array.isArray(S().ordem) ? S().ordem : []).filter(k => t.includes(k)); return [...o, ...t.filter(k => !o.includes(k))]; };

    // ---------- aplicar ----------
    const carregadas = new Set(); function fonte(o, n) { const f = o[n]; if (!f || !f[1] || carregadas.has(n)) return; carregadas.add(n); const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = `https://fonts.googleapis.com/css2?family=${f[1]}&display=swap`; document.head.appendChild(l); }
    function aplica(k) {
        T.forEach(m => { const mu = mudou(m), c = 'aj-' + m[0]; if (m[5]) { mu ? R.style.setProperty(m[5], val(m[0]) + m[6]) : R.style.removeProperty(m[5]); } if (m[3] === 'sw' || m[5]) B.classList.toggle(c, mu); });
        const f = FONTES[val('fTexto')] ? val('fTexto') : '', t = TIT[val('fTit')] ? val('fTit') : ''; fonte(FONTES, f); fonte(TIT, t); B.classList.toggle('aj-fTexto', !!f); B.classList.toggle('aj-fTit', !!t); if (f) R.style.setProperty('--ft', `'${f}', sans-serif`); if (t) R.style.setProperty('--fi', `'${t}', serif`);
        B.classList.toggle('aj-just', val('alinha') === 'justify'); B.dataset.cur = val('cursor');
        const cor = (v, p) => { const c = val(v); /^#[0-9a-f]{6}$/i.test(c) ? p.forEach(x => B.style.setProperty(x, c)) : p.forEach(x => B.style.removeProperty(x)); };
        cor('corFundo', ['--bg-main']); cor('corTexto', ['--text-main', '--text-body']); if (/^#[0-9a-f]{6}$/i.test(val('corForte'))) B.style.setProperty('--gold-alchemy', val('corForte')); else if (k === 'corForte' && !S().accent) B.style.removeProperty('--gold-alchemy'); cor('corSel', ['--sel']); B.classList.toggle('aj-corSel', !!val('corSel'));
        let x = $('#lente'); const L = [val('contr') !== 100 && `contrast(${val('contr')}%)`, val('satur') !== 100 && `saturate(${val('satur')}%)`, val('matiz') && `hue-rotate(${val('matiz')}deg)`, val('cinza') && 'grayscale(1)', val('inverte') && 'invert(1) hue-rotate(180deg)'].filter(Boolean).join(' ');
        if (L) { if (!x) { x = document.createElement('div'); x.id = 'lente'; x.setAttribute('aria-hidden', 'true'); B.appendChild(x); } x.style.backdropFilter = x.style.webkitBackdropFilter = L; R.style.setProperty('--lente', L); } else { if (x) x.remove(); R.style.removeProperty('--lente'); } B.classList.toggle('com-lente', !!L);
        let st = $('#css-meu'); const cs = location.hash === '#semcss' ? '' : String(val('css') || '').replace(/@import[^;]*;?/gi, '').replace(/url\s*\([^)]*\)/gi, 'none').replace(/<\/?style/gi, ''); if (cs) { if (!st) { st = document.createElement('style'); st.id = 'css-meu'; document.head.appendChild(st); } st.textContent = cs; } else if (st) st.remove();
        const o = ordem(), livre = mudou(['ordem', 0, 0, 'ordem']); o.forEach((a, i) => { const b = document.getElementById('tabbtn-' + a); if (b) b.style.order = livre ? i : ''; });
        barra(); cena(); escuta();
    }

    // ---------- cenário ----------
    let cv = null, cx = null, an = 0, P = [], tipo = '', ult = 0;
    const atual = () => { const c = S().cena; if (!CENAS[c]) return ''; const t = val('cenaTroca'), l = Object.keys(CENAS).filter(k => CENAS[k][4] !== 'tile'); if (t === 'dia') return l[Math.floor(Date.now() / 864e5) % l.length]; if (t === 'aba') { const a = $('.tab-section.active'), i = PREF_TABS.findIndex(x => a && 'sec-' + x[0] === a.id); return l[(i < 0 ? 0 : i) % l.length]; } return c; };
    function cenaEscolhe(k) { saveSetting('cena', k); if (k) { const t = CENAS[k][2]; if (typeof prefTheme === 'function') prefTheme(t); } aplica(); painel(); }
    function cena() {
        const k = atual(); let d = $('#cena'); B.style.removeProperty('--bg-card'); const base = /^#[0-9a-f]{6}$/i.test(val('corCartao')) ? val('corCartao') : getComputedStyle(B).getPropertyValue('--bg-card').trim(); B.style.setProperty('--bg-card-solid', base); if (val('corCartao') && !k) B.style.setProperty('--bg-card', base);
        B.classList.toggle('com-cena', !!k); if (!k) { if (d) d.remove(); para(); return; }
        const c = CENAS[k], tile = c[4] === 'tile'; if (!d) { d = document.createElement('div'); d.id = 'cena'; d.setAttribute('aria-hidden', 'true'); d.innerHTML = '<i></i><canvas></canvas><u></u>'; B.appendChild(d); }
        if (d.dataset.k !== k) { d.dataset.k = k; d.classList.toggle('is-tile', tile); const i = d.firstChild; i.style.backgroundImage = `url(data/cenarios/${k}${!tile && Math.max(innerWidth, innerHeight * 1.6) < 700 ? '_m' : ''}.webp${V})`; i.style.backgroundPosition = tile ? '0 0' : c[4]; }
        d.style.setProperty('--cb', val('cenaBlur') + 'px'); d.style.setProperty('--cv', (tile && k === 'bordado' ? 100 - val('cenaForca') * .42 : 100 - val('cenaForca')) + '%'); B.style.setProperty('--bg-card', `color-mix(in srgb, ${base} ${100 - val('cenaCartao')}%, transparent)`);
        const vivo = val('cenaVida') !== 'nao' && !quieto(); d.classList.toggle('is-viva', vivo && !tile); if (vivo && c[3]) anima(c[3], d); else para();
    }
    function para() { cancelAnimationFrame(an); an = 0; tipo = ''; if (cx) cx.clearRect(0, 0, cv.width, cv.height); }
    function anima(t, d) { cv = $('canvas', d); cx = cv.getContext('2d'); if (tipo === t && an) return; tipo = t; const n = { folhas: 16, brilho: 70, estrelas: 80, nuvens: 5 }[t]; P = Array.from({ length: n }, () => ({ x: Math.random(), y: Math.random(), r: Math.random(), v: Math.random(), f: Math.random() * 6.28 })); cancelAnimationFrame(an); an = requestAnimationFrame(quadro); }
    function quadro(t) {
        an = requestAnimationFrame(quadro); if (document.hidden || t - ult < 42) return; const dt = Math.min(90, t - ult) / 1000; ult = t; const w = cv.width = innerWidth, h = cv.height = innerHeight; P.forEach(p => {
            if (tipo === 'folhas') { p.y += dt * (.018 + p.v * .02); p.x += dt * (.012 + Math.sin(t / 1400 + p.f) * .016); if (p.y > 1.04) { p.y = -.04; p.x = Math.random(); } if (p.x > 1.04) p.x = -.03; cx.save(); cx.translate(p.x * w, p.y * h); cx.rotate(t / 1700 * (p.v - .5) * 2 + p.f); cx.scale(1, .35 + .65 * Math.abs(Math.sin(t / 900 + p.f))); cx.fillStyle = p.r > .5 ? 'rgba(150,172,110,.75)' : 'rgba(205,212,190,.7)'; const s = 7 + p.r * 8; cx.beginPath(); cx.moveTo(-s, 0); cx.quadraticCurveTo(0, -s * .34, s, 0); cx.quadraticCurveTo(0, s * .34, -s, 0); cx.fill(); cx.restore(); }
            if (tipo === 'brilho') { const b = Math.max(0, Math.sin(t / (500 + p.v * 900) + p.f)) ** 6, y = .6 + p.y * .4, x = .56 + (p.x - .5) * (.12 + (y - .6) * 1.4); cx.fillStyle = `rgba(255,226,180,${b * .7})`; cx.fillRect(x * w, y * h, 5 + p.r * 22 * (y - .5) * 2, 1.6); }
            if (tipo === 'estrelas') { const b = .25 + .75 * Math.max(0, Math.sin(t / (900 + p.v * 1600) + p.f)); cx.fillStyle = `rgba(235,240,255,${b * .8})`; cx.beginPath(); cx.arc(p.x * w, p.y * h * .42, .5 + p.r * 1.1, 0, 7); cx.fill(); }
            if (tipo === 'nuvens') { p.x += dt * (.004 + p.v * .004); if (p.x > 1.4) p.x = -.4; const R0 = (.18 + p.r * .22) * w, g = cx.createRadialGradient(p.x * w, p.y * h, 0, p.x * w, p.y * h, R0); g.addColorStop(0, 'rgba(255,255,255,.13)'); g.addColorStop(1, 'rgba(255,255,255,0)'); cx.fillStyle = g; cx.fillRect(p.x * w - R0, p.y * h - R0, R0 * 2, R0 * 2); }
        });
        if (tipo === 'estrelas') { const c = (t / 1000) % 17; if (c < .9) { const k = c / .9, sx = (.2 + ((t / 17000 | 0) * .37 % .6)) * w, sy = h * .08; cx.strokeStyle = `rgba(255,255,255,${(1 - k) * .8})`; cx.lineWidth = 1.6; cx.beginPath(); cx.moveTo(sx + k * 260, sy + k * 90); cx.lineTo(sx + k * 260 - 70, sy + k * 90 - 24); cx.stroke(); } }
    }

    // ---------- voz ----------
    const PT = () => (window.speechSynthesis ? speechSynthesis.getVoices().filter(v => /^pt/i.test(v.lang)) : []); let lendo = null;
    function vozes(e, v) { e.innerHTML = '<option value="">A do aparelho</option>' + PT().map(x => `<option value="${esc(x.voiceURI)}">${esc(x.name)}</option>`).join(''); e.value = v || ''; }
    function cala() { if (window.speechSynthesis) speechSynthesis.cancel(); if (lendo) lendo.classList.remove('gd-lendo'); lendo = null; const b = $('#gd-bar [data-q=ler]'); if (b) b.setAttribute('aria-pressed', 'false'); }
    function fala(txt, el, fim) { if (!window.speechSynthesis) { showToast('Este navegador não tem voz.'); return; } cala(); const u = new SpeechSynthesisUtterance(txt.replace(/\s+/g, ' ').slice(0, 3000)); u.lang = 'pt-BR'; u.rate = val('vozVel') / 100; u.pitch = val('vozTom') / 100; const v = PT().find(x => x.voiceURI === val('vozQual')) || PT().find(x => /BR/i.test(x.lang)); if (v) u.voice = v; if (el) { lendo = el; if (val('vozPinta') || fim) el.classList.add('gd-lendo'); } u.onend = () => { if (el) el.classList.remove('gd-lendo'); if (fim) fim(); }; speechSynthesis.speak(u); }
    const paragrafos = () => $$('.tab-section.active :is(p, h2, h3, li, blockquote)').filter(e => e.offsetParent && !e.closest('button, nav, [aria-hidden=true]') && e.textContent.trim().length > 3 && !e.querySelector('p, li'));
    function leTudo() { const L = paragrafos(); let i = L.findIndex(e => e.getBoundingClientRect().bottom > 110); if (i < 0) return; const b = $('#gd-bar [data-q=ler]'); const vai = () => { const e = L[i++]; if (!e || !e.isConnected) { cala(); return; } fala(e.textContent, e, vai); if (b) b.setAttribute('aria-pressed', 'true'); e.scrollIntoView({ block: 'center', behavior: quieto() ? 'auto' : 'smooth' }); }; vai(); }
    let sel = null; function escuta() { if (!val('vozSel') && sel) { sel.remove(); sel = null; } }
    document.addEventListener('selectionchange', () => { if (!val('vozSel')) return; clearTimeout(escuta.t); escuta.t = setTimeout(() => { const s = getSelection(), t = String(s).trim(); if (t.length < 2 || !s.rangeCount) { if (sel) { sel.remove(); sel = null; } return; } const r = s.getRangeAt(0).getBoundingClientRect(); if (!sel) { sel = document.createElement('button'); sel.id = 'gd-sel'; sel.type = 'button'; sel.textContent = 'Ouvir'; sel.onpointerdown = e => { e.preventDefault(); fala(String(getSelection())); }; B.appendChild(sel); } sel.style.left = Math.min(innerWidth - 100, Math.max(8, r.left)) + 'px'; sel.style.top = Math.min(innerHeight - 60, r.bottom + 10) + 'px'; }, 250); });
    document.addEventListener('dblclick', e => { if (!val('vozToque')) return; const p = e.target.closest('p, li, h2, h3, blockquote'); if (p && !e.target.closest('button, a, input, textarea')) { if (lendo === p) cala(); else fala(p.textContent, p); } });

    // ---------- barra rápida ----------
    let rola = 0, ry = 0; function rolar() { if (rola) { cancelAnimationFrame(rola); rola = 0; } else { let u = 0; ry = scrollY; const vai = t => { const dt = u ? t - u : 0; u = t; ry += dt * val('rolaVel') * .012; scrollTo(0, ry); if (innerHeight + scrollY >= R.scrollHeight - 2) { rola = 0; barra(); return; } rola = requestAnimationFrame(vai); }; rola = requestAnimationFrame(vai); } const b = $('#gd-bar [data-q=rola]'); if (b) b.setAttribute('aria-pressed', !!rola); }
    ['wheel', 'touchstart', 'keydown'].forEach(n => addEventListener(n, e => { if (rola && !(e.target.closest && e.target.closest('#gd-bar'))) rolar(); }, { passive: true }));
    function letra(d) { const v = Math.max(11, Math.min(30, (parseFloat(S().fontScale) || 16) + d)); setFontScale(v + 'px', true); showToast('Letra: ' + v + ' px', 900); }
    function sumario() { let d = $('#gd-sum'); if (!d) { d = document.createElement('dialog'); d.id = 'gd-sum'; d.setAttribute('aria-label', 'Sumário da página'); B.appendChild(d); d.addEventListener('click', e => { if (e.target === d) d.close(); const b = e.target.closest('[data-i]'); if (b) { d.close(); const h = d._l[+b.dataset.i]; h.scrollIntoView({ block: 'start', behavior: quieto() ? 'auto' : 'smooth' }); setTimeout(() => scrollBy(0, -80), quieto() ? 0 : 500); } }); } d._l = $$('.tab-section.active :is(h1, h2, h3)').filter(h => h.offsetParent); d.innerHTML = `<div class="gd-st"><h2>Nesta página</h2><button type="button" class="pref-x" aria-label="Fechar" onclick="this.closest('dialog').close()">×</button></div>${d._l.map((h, i) => `<button type="button" data-i="${i}" class="n-${h.tagName.toLowerCase()}">${esc(h.textContent.trim().slice(0, 90))}</button>`).join('') || '<p>Esta página não tem títulos.</p>'}`; d.showModal(); }
    const Q = { mais: ['A+', 'Aumentar a letra', () => letra(1)], menos: ['A−', 'Diminuir a letra', () => letra(-1)], cont: ['◐', 'Contraste forte', () => { poe('contr', val('contr') > 100 ? undefined : 130); }], ler: ['Ler', 'Ler esta página em voz alta', () => { if (lendo) cala(); else leTudo(); }], rola: ['⇣', 'Rolar sozinho', rolar], sum: ['≡', 'Sumário da página', sumario], topo: ['↑', 'Voltar ao topo', () => scrollTo({ top: 0, behavior: quieto() ? 'auto' : 'smooth' })], aj: ['⚙', 'Ajustes', () => toggleSettingsModal()] };
    function barra() { const v = val('barra'); let b = $('#gd-bar'); if (!v) { if (b) b.remove(); return; } if (!b) { b = document.createElement('div'); b.id = 'gd-bar'; b.setAttribute('role', 'toolbar'); b.setAttribute('aria-label', 'Barra rápida'); b.innerHTML = Object.entries(Q).map(([k, q]) => `<button type="button" data-q="${k}" aria-label="${q[1]}" title="${q[1]}">${q[0]}</button>`).join(''); b.addEventListener('click', e => { const t = e.target.closest('[data-q]'); if (t) Q[t.dataset.q][2](); }); B.appendChild(b); } b.className = 'is-' + v; $('[data-q=cont]', b).setAttribute('aria-pressed', val('contr') > 100); $('[data-q=rola]', b).setAttribute('aria-pressed', !!rola); }

    // ---------- toque repetido, foco, halo, teclas ----------
    let tu = 0, eu = null; document.addEventListener('click', e => { const m = val('espera'); if (!m || !e.isTrusted) return; const b = e.target.closest('button, a, [role=button], summary, label'); if (!b) return; if (b === eu && e.timeStamp - tu < m) { e.preventDefault(); e.stopImmediatePropagation(); return; } tu = e.timeStamp; eu = b; }, true);
    let fp = null; const foca = e => { if (val('halo')) { R.style.setProperty('--mx', e.clientX + 'px'); R.style.setProperty('--my', e.clientY + 'px'); } if (!val('foco1')) return; const p = e.target.closest && e.target.closest('main :is(p, li, blockquote)'); if (p && p !== fp) { if (fp) fp.classList.remove('gd-foco'); fp = p; p.classList.add('gd-foco'); } }; addEventListener('pointermove', foca, { passive: true }); addEventListener('pointerdown', foca, { passive: true });
    addEventListener('keydown', e => { if (!val('atalhos') || !e.altKey || e.ctrlKey || e.metaKey) return; const vis = ordem().filter(k => { const b = document.getElementById('tabbtn-' + k); return b && !b.hidden; }), f = /^Digit[1-9]$/.test(e.code) ? () => { const k = vis[+e.code[5] - 1]; if (k) switchTab(k); } : { ArrowUp: () => letra(1), ArrowDown: () => letra(-1), KeyL: () => Q.ler[2](), KeyS: sumario, KeyA: () => toggleSettingsModal() }[e.code]; if (f) { e.preventDefault(); f(); } });

    // o tema muda por fora: o cenário refaz a cor dos cartões
    const pa = window.prefApply; if (typeof pa === 'function') window.prefApply = function () { pa.apply(this, arguments); B.style.removeProperty('--bg-card'); aplica(); };
    const st0 = window.switchTab; if (typeof st0 === 'function') window.switchTab = function () { const r = st0.apply(this, arguments); if (val('cenaTroca') === 'aba') setTimeout(cena, 60); return r; };
    window.GOD = { G, T, aplica, painel, busca, CENAS, PRONTOS, aplicaConj, cenaEscolhe, val, poe, pacote };
    const ini = () => { monta(); aplica(); }; if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ini); else ini();
})();
