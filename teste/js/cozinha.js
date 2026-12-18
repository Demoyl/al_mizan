// Al-Mizan: aba Cozinha (3.9.0). Receitas árabes passo a passo, modo cozinhar, jogos curtos e caderno.
// Este arquivo NÃO entra no carregamento inicial: cozinhaAbrir() (navegacao.js) o busca quando a aba abre.
// Os dados vêm de cozinha/indice.json (lista leve) e de cozinha/lotes/AAAA-MM.json (receitas completas),
// também só quando a aba abre, e ficam guardados na memória da visita.
// Regras: nada de onclick no HTML gerado (tudo por delegação com data-coz); todo texto do JSON passa por esc();
// o estado da pessoa fica só na chave almizan_cozinha_v1 (funções cozStore* em estudo-backup.js, que entram no backup).
(function () {
    'use strict';

    const C = {
        inited: false, idx: null, loading: false, erro: null,
        lotes: {}, lotesP: {},
        view: 'grade', f: { regiao: '', ocasiao: '', dif: '', tempo: '', veg: false, q: '', novas: false },
        fichaId: null, fator: 1, novas: new Set(), novasLote: '',
        ck: null, jogo: null, jcFocus: null
    };
    const ID_RX = /^[a-z0-9][a-z0-9-]{0,79}$/;
    const LOTE_RX = /^\d{4}-\d{2}$/;
    const DIF = { 1: 'fácil', 2: 'média', 3: 'trabalhosa' };
    const OCASIOES = {
        'ramada': 'Ramadã', 'ramadan': 'Ramadã', 'iftar': 'Iftar (Ramadã)', 'eid': 'Eid', 'eid-al-fitr': 'Eid al-Fitr', 'eid-al-adha': 'Eid al-Adha',
        'natal-eid': 'Natal e Eid', 'natal': 'Natal', 'pascoa': 'Páscoa', 'colheita': 'Colheita', 'colheita-oliva': 'Colheita da oliva',
        'casamento': 'Casamento', 'dia-a-dia': 'Dia a dia', 'sexta-familia': 'Sexta em família', 'cafe-da-manha': 'Café da manhã',
        'festa': 'Festa', 'luto': 'Luto', 'visita': 'Visita', 'inverno': 'Inverno', 'verao': 'Verão', 'rua': 'Comida de rua'
    };
    const DIETAS = { 'vegano': 'vegano', 'vegetariano': 'vegetariano', 'sem-lactose': 'sem lactose', 'sem-gluten': 'sem glúten' };
    const TEMPOS = [['30', 'até 30 min'], ['60', 'até 1 h'], ['120', 'até 2 h'], ['mais', 'mais de 2 h']];
    const MES_ABNT = ['jan.', 'fev.', 'mar.', 'abr.', 'maio', 'jun.', 'jul.', 'ago.', 'set.', 'out.', 'nov.', 'dez.'];

    const $ = id => document.getElementById(id);
    const e = v => esc(v);
    const str = v => (typeof v === 'string' ? v : (typeof v === 'number' && isFinite(v) ? String(v) : ''));
    const reduce = () => (typeof motionOff === 'function' ? motionOff() : false);

    // ---------------------------------------------------------------- dados
    function cozVersao() { return (typeof APP_VERSION === 'string' ? APP_VERSION : '').replace(/-.*/, ''); }
    async function getJSON(url, ms) {
        const ctl = new AbortController();
        const t = setTimeout(() => ctl.abort(), ms || 12000);
        try {
            const r = await fetch(url, { signal: ctl.signal, cache: 'no-cache' });
            if (!r.ok) { const er = new Error('http ' + r.status); er.status = r.status; throw er; }
            const txt = await r.text();
            try { return JSON.parse(txt); } catch (x) { const er = new Error('json'); er.kind = 'json'; throw er; }
        } finally { clearTimeout(t); }
    }
    function erroTipo(er) {
        if (!navigator.onLine) return 'offline';
        if (er && er.name === 'AbortError') return 'lento';
        if (er && er.status === 404) return 'vazio';
        if (er && (er.kind === 'json' || er.kind === 'formato')) return 'defeito';
        if (er && er.status) return 'servidor';
        return 'rede';
    }
    function limpaNome(n) {
        n = n && typeof n === 'object' ? n : {};
        return { pt: str(n.pt).slice(0, 160), ar: str(n.ar).slice(0, 160), translit: str(n.translit).slice(0, 160) };
    }
    function limpaIdx(j) {
        if (!j || typeof j !== 'object' || !Array.isArray(j.receitas)) { const er = new Error('formato'); er.kind = 'formato'; throw er; }
        const regioes = (Array.isArray(j.regioes) ? j.regioes : []).filter(r => r && ID_RX.test(str(r.id))).map(r => ({ id: r.id, pt: str(r.pt) || r.id }));
        const vistos = new Set();
        const receitas = j.receitas.filter(r => r && r.status === 'publicado' && ID_RX.test(str(r.id)) && LOTE_RX.test(str(r.lote)) && !vistos.has(r.id) && vistos.add(r.id)).map(r => ({
            id: r.id, lote: r.lote, nome: limpaNome(r.nome), regiao: str(r.regiao), dificuldade: [1, 2, 3].includes(+r.dificuldade) ? +r.dificuldade : 0,
            min: isoMin(r.totalTime), dieta: arrStr(r.dieta), ocasioes: arrStr(r.ocasioes), vegetariano: r.vegetariano === true
        }));
        receitas.forEach(r => { if (r.regiao && !regioes.some(x => x.id === r.regiao)) regioes.push({ id: r.regiao, pt: rotulo(r.regiao) }); });
        return { ultimo: LOTE_RX.test(str(j.ultimo_lote)) ? j.ultimo_lote : '', atualizado: str(j.atualizado_em), regioes, receitas };
    }
    function arrStr(a) { return Array.isArray(a) ? a.filter(x => typeof x === 'string' && x.length < 60) : []; }
    function rotulo(id) { id = str(id); return id ? id.charAt(0).toUpperCase() + id.slice(1).replace(/-/g, ' ') : ''; }
    function regiaoPt(id) { const r = C.idx && C.idx.regioes.find(x => x.id === id); return r ? r.pt : rotulo(id); }
    // "é da Palestina", "é do Levante", "é de Gaza": a preposição certa antes do nome da região
    const DA = { palestina: 'da', gaza: 'de', levante: 'do', egito: 'do', iraque: 'do', golfo: 'do', iemen: 'do', magreb: 'do', siria: 'da', libano: 'do', jordania: 'da', marrocos: 'do', tunisia: 'da', argelia: 'da', libia: 'da', sudao: 'do' };
    function daRegiao(id) { const k = norm(id).replace(/[^a-z]/g, ''); return (DA[k] || 'de') + ' ' + regiaoPt(id); }
    function ocasiaoPt(id) { return OCASIOES[id] || rotulo(id); }
    function isoMin(s) {
        const m = /^P(?:(\d+)D)?(?:T(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?)?$/.exec(str(s));
        if (!m || s === 'P' || s === 'PT') return null;
        return (+m[1] || 0) * 1440 + (+m[2] || 0) * 60 + (+m[3] || 0) + Math.round((+m[4] || 0) / 60);
    }
    function fmtMin(n) {
        if (n == null) return '';
        if (n < 60) return n + ' min';
        const h = Math.floor(n / 60), m = n % 60;
        return h + ' h' + (m ? ' ' + m + ' min' : '');
    }
    function fmtSeg(s) {
        s = Math.max(0, Math.round(s));
        const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), x = s % 60;
        return h ? `${h}:${String(m).padStart(2, '0')}:${String(x).padStart(2, '0')}` : `${m}:${String(x).padStart(2, '0')}`;
    }
    function fmtDur(s) {
        s = Math.round(+s || 0);
        if (s < 60) return s + ' s';
        const m = Math.round(s / 60);
        return m < 60 ? m + ' min' : fmtMin(m);
    }

    function limpaReceita(r) {
        if (!r || typeof r !== 'object' || r.status !== 'publicado' || !ID_RX.test(str(r.id))) return null;
        const ing = (Array.isArray(r.recipeIngredient) ? r.recipeIngredient : []).filter(i => i && typeof i === 'object' && str(i.item)).slice(0, 80);
        const passos = (Array.isArray(r.recipeInstructions) ? r.recipeInstructions : []).filter(p => p && str(p.texto)).slice(0, 60)
            .map((p, k) => ({ n: k + 1, texto: str(p.texto), timer_s: (+p.timer_s > 0 && +p.timer_s < 86400 * 2) ? Math.round(+p.timer_s) : null, tecnica: str(p.tecnica) }));
        const lugares = (Array.isArray(r.lugares) ? r.lugares : []).filter(l => l && typeof l === 'object').map(l => ({
            nome: str(l.nome), lat: (typeof l.lat === 'number' && Math.abs(l.lat) <= 90) ? l.lat : null, lng: (typeof l.lng === 'number' && Math.abs(l.lng) <= 180) ? l.lng : null
        }));
        const palavras = (Array.isArray(r.palavras) ? r.palavras : []).filter(p => p && str(p.ar) && str(p.pt)).map(p => ({ ar: str(p.ar), translit: str(p.translit), pt: str(p.pt), audio: str(p.audio) }));
        return {
            id: r.id, lote: str(r.lote), nome: limpaNome(r.nome), regiao: str(r.regiao), raiz: (r.raiz && typeof r.raiz === 'object') ? r.raiz : null,
            lugares, cozinha: str(r.recipeCuisine), categoria: str(r.recipeCategory), ocasioes: arrStr(r.ocasioes), dificuldade: [1, 2, 3].includes(+r.dificuldade) ? +r.dificuldade : 0,
            prep: isoMin(r.prepTime), cook: isoMin(r.cookTime), total: isoMin(r.totalTime),
            porcoes: (r.recipeYield && +r.recipeYield.porcoes > 0) ? +r.recipeYield.porcoes : null, dieta: arrStr(r.dieta), unesco: str(r.unesco),
            ing, passos, palavras, historia: str(r.historia_md), fontes: (Array.isArray(r.fontes) ? r.fontes : []).filter(f => f && str(f.ref)), licenca: str(r.licenca_texto)
        };
    }
    function carregaLote(lote) {
        if (!LOTE_RX.test(lote)) return Promise.reject(Object.assign(new Error('formato'), { kind: 'formato' }));
        if (C.lotes[lote]) return Promise.resolve(C.lotes[lote]);
        if (C.lotesP[lote]) return C.lotesP[lote];
        C.lotesP[lote] = getJSON('cozinha/lotes/' + lote + '.json?v=' + encodeURIComponent(cozVersao())).then(j => {
            if (!j || typeof j !== 'object' || !Array.isArray(j.receitas)) throw Object.assign(new Error('formato'), { kind: 'formato' });
            const map = {};
            j.receitas.forEach(r => { const x = limpaReceita(r); if (x && !map[x.id]) map[x.id] = x; });
            C.lotes[lote] = map;
            return map;
        }).finally(() => { delete C.lotesP[lote]; });
        return C.lotesP[lote];
    }
    async function receita(id) {
        const meta = C.idx && C.idx.receitas.find(r => r.id === id);
        if (!meta) return null;
        const map = await carregaLote(meta.lote);
        return map[id] || null;
    }
    async function todasReceitas() {
        const lotes = [...new Set(C.idx.receitas.map(r => r.lote))];
        const res = await Promise.allSettled(lotes.map(carregaLote));
        const out = [];
        C.idx.receitas.forEach(m => { const map = C.lotes[m.lote]; if (map && map[m.id]) out.push(map[m.id]); });
        if (!out.length && res.length && res.every(x => x.status === 'rejected')) throw res[0].reason;
        return out;
    }

    // ---------------------------------------------------------------- caderno (almizan_cozinha_v1)
    function store() { return cozStoreRead(); }
    function storeSave(s) {
        const ok = cozStoreWrite(s);
        if (!ok) showToast('Não deu para gravar no navegador agora. Baixe o backup em Ajustes para não perder o caderno.');
        if (typeof askPersistentStorage === 'function') askPersistentStorage();
        return ok;
    }
    function hojeYMD() { return typeof localYMD === 'function' ? localYMD() : new Date().toISOString().slice(0, 10); }

    // ---------------------------------------------------------------- estrutura
    function status(msg) { const s = $('coz-status'); if (s) { s.textContent = ''; setTimeout(() => { s.textContent = msg; }, 30); } }
    function main() { return $('coz-main'); }
    function estado(tipo, extra) {
        const m = main(); if (!m) return;
        const txt = {
            carregando: ['Abrindo a cozinha…', 'Buscando a lista de receitas.'],
            offline: ['Sem internet agora', 'As receitas vêm do site e ainda não ficam guardadas no aparelho. Quando a conexão voltar, toque em Tentar de novo.'],
            lento: ['A conexão demorou demais', 'O arquivo das receitas não chegou a tempo. Tente de novo em instantes.'],
            vazio: ['Ainda não há receitas publicadas', 'O primeiro lote está sendo preparado. Volte em breve.'],
            defeito: ['O arquivo de receitas veio com defeito', 'Nada do seu caderno foi mexido. Tente de novo mais tarde.'],
            servidor: ['O site não entregou as receitas', 'Tente de novo em instantes.'],
            rede: ['Não deu para buscar as receitas', 'Confira a conexão e tente de novo.']
        }[tipo] || ['Algo saiu errado', ''];
        const busy = tipo === 'carregando';
        m.setAttribute('aria-busy', busy ? 'true' : 'false');
        m.innerHTML = `<div class="coz-state${busy ? ' is-busy' : ' is-err'}" role="${busy ? 'status' : 'alert'}">
            ${busy ? '<span class="coz-spin" aria-hidden="true"></span>' : ''}
            <h2>${e(txt[0])}</h2><p>${e(txt[1])}${extra ? ' ' + e(extra) : ''}</p>
            ${busy ? '' : '<button type="button" class="coz-btn is-main" data-coz="recarregar">Tentar de novo</button>'}</div>
            ${busy ? '<div class="coz-grid coz-skel" aria-hidden="true">' + '<div class="coz-card is-skel"></div>'.repeat(6) + '</div>' : ''}`;
    }
    function navUI() {
        document.querySelectorAll('#sec-cozinha [data-coz="view"]').forEach(b => {
            const on = b.dataset.v === C.view || (b.dataset.v === 'grade' && C.view === 'ficha') || (b.dataset.v === 'jogos' && C.view === 'jogo');
            b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
    }
    function seloNovas() {
        const el = $('coz-novas'); if (!el) return;
        const n = C.novas.size;
        el.hidden = !n;
        if (n) {
            el.textContent = n === 1 ? '1 receita nova' : `${n} receitas novas`;
            el.title = 'Do lote ' + C.novasLote + '. Toque para ver só as novas.';
            el.setAttribute('aria-pressed', C.f.novas ? 'true' : 'false');
        }
    }

    async function carregar() {
        if (C.loading) return;
        C.loading = true; C.erro = null;
        estado('carregando');
        try {
            const j = await getJSON('cozinha/indice.json?v=' + encodeURIComponent(cozVersao()));
            C.idx = limpaIdx(j);
            const s = store();
            const visto = s.vistos_lote || '';
            C.novas = new Set(C.idx.receitas.filter(r => r.lote > visto).map(r => r.id));
            C.novasLote = C.idx.ultimo || '';
            if (C.idx.ultimo && C.idx.ultimo !== s.vistos_lote) { s.vistos_lote = C.idx.ultimo; storeSave(s); }   // o selo fica até o fim desta visita
            seloNovas();
            if (!C.idx.receitas.length) { estado('vazio'); return; }
            render();
        } catch (er) {
            C.erro = er; C.idx = null;
            estado(erroTipo(er));
        } finally { C.loading = false; }
    }

    function render() {
        navUI();
        if (!C.idx) { if (!C.loading) carregar(); return; }
        if (C.view === 'ficha' && C.fichaId) return renderFicha(C.fichaId);
        if (C.view === 'jogos') return renderJogos();
        if (C.view === 'jogo' && C.jogo) return renderJogo();
        if (C.view === 'caderno') return renderCaderno();
        C.view = 'grade'; navUI();
        renderGrade();
    }

    // ---------------------------------------------------------------- grade e filtros
    function norm(t) { return str(t).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[\u064B-\u0652\u0670\u0640]/g, '').replace(/[إأآ]/g, 'ا').trim(); }
    function filtra() {
        const f = C.f, q = norm(f.q), s = store();
        return C.idx.receitas.filter(r => {
            if (f.regiao && r.regiao !== f.regiao) return false;
            if (f.ocasiao && !r.ocasioes.includes(f.ocasiao)) return false;
            if (f.dif && r.dificuldade !== +f.dif) return false;
            if (f.tempo) { if (r.min == null) return false; if (f.tempo === 'mais' ? r.min <= 120 : r.min > +f.tempo) return false; }
            if (f.veg && !r.vegetariano) return false;
            if (f.novas && !C.novas.has(r.id)) return false;
            if (q && ![r.nome.pt, r.nome.translit, r.nome.ar].some(x => norm(x).includes(q))) return false;
            return true;
        }).map(r => ({ r, quero: s.quero.includes(r.id), feito: s.cozinhei.some(c => c.id === r.id) }));
    }
    function opt(v, label, cur) { return `<option value="${e(v)}"${v === cur ? ' selected' : ''}>${e(label)}</option>`; }
    function renderGrade() {
        const m = main(); if (!m) return;
        m.setAttribute('aria-busy', 'false');
        const R = C.idx.receitas, f = C.f;
        const cnt = (k, v) => R.filter(r => (k === 'regiao' ? r.regiao === v : r.ocasioes.includes(v))).length;
        const ocs = [...new Set(R.flatMap(r => r.ocasioes))].sort((a, b) => ocasiaoPt(a).localeCompare(ocasiaoPt(b), 'pt'));
        const regs = C.idx.regioes.filter(x => cnt('regiao', x.id));
        m.innerHTML = `<form class="coz-filtros" role="search" aria-label="Filtrar receitas" data-coz-form="filtros">
                <label class="coz-f coz-f-q"><span>Buscar</span><input id="coz-q" type="search" value="${e(f.q)}" placeholder="Nome em português, transliterado ou árabe" autocomplete="off" enterkeyhint="search"></label>
                <label class="coz-f"><span>Região</span><select id="coz-f-regiao">${opt('', 'Todas', f.regiao)}${regs.map(x => opt(x.id, `${x.pt} (${cnt('regiao', x.id)})`, f.regiao)).join('')}</select></label>
                <label class="coz-f"><span>Ocasião</span><select id="coz-f-ocasiao">${opt('', 'Todas', f.ocasiao)}${ocs.map(o => opt(o, `${ocasiaoPt(o)} (${cnt('ocasiao', o)})`, f.ocasiao)).join('')}</select></label>
                <label class="coz-f"><span>Dificuldade</span><select id="coz-f-dif">${opt('', 'Todas', f.dif)}${[1, 2, 3].map(d => opt(String(d), DIF[d], f.dif)).join('')}</select></label>
                <label class="coz-f"><span>Tempo total</span><select id="coz-f-tempo">${opt('', 'Qualquer', f.tempo)}${TEMPOS.map(([v, l]) => opt(v, l, f.tempo)).join('')}</select></label>
                <label class="coz-f coz-f-chk"><input id="coz-f-veg" type="checkbox"${f.veg ? ' checked' : ''}><span>Só vegetarianas</span></label>
                <button type="button" class="coz-btn is-ghost" data-coz="limpar">Limpar filtros</button>
            </form>
            <p class="coz-count" id="coz-count" role="status"></p>
            <div class="coz-grid" id="coz-grid"></div>`;
        renderCartoes();
    }
    function renderCartoes() {
        const g = $('coz-grid'), c = $('coz-count'); if (!g) return;
        const list = filtra();
        const tot = C.idx.receitas.length;
        if (c) c.textContent = list.length === tot ? `${tot} ${tot === 1 ? 'receita' : 'receitas'}` : `${list.length} de ${tot} receitas`;
        if (!list.length) {
            g.innerHTML = `<div class="coz-vazio"><p>Nenhuma receita com esses filtros.</p><button type="button" class="coz-btn" data-coz="limpar">Limpar filtros</button></div>`;
            return;
        }
        g.innerHTML = list.map(({ r, quero, feito }) => `<article class="coz-card">
            <button type="button" class="coz-card-btn" data-coz="abrir" data-id="${e(r.id)}" aria-label="${e(r.nome.pt)}${r.nome.translit ? ', ' + e(r.nome.translit) : ''}: abrir a ficha">
                ${r.nome.ar ? `<span class="coz-card-ar" lang="ar" dir="rtl">${e(r.nome.ar)}</span>` : ''}
                <span class="coz-card-h">${e(r.nome.pt)}</span>
                ${r.nome.translit ? `<span class="coz-card-tr">${e(r.nome.translit)}</span>` : ''}
                <span class="coz-card-meta">${e(regiaoPt(r.regiao))}${r.min != null ? ' · ' + e(fmtMin(r.min)) : ''}${r.dificuldade ? ' · ' + e(DIF[r.dificuldade]) : ''}</span>
                <span class="coz-tags">${C.novas.has(r.id) ? '<span class="coz-tag is-new">nova</span>' : ''}${r.vegetariano ? '<span class="coz-tag">vegetariana</span>' : ''}${quero ? '<span class="coz-tag">quero fazer</span>' : ''}${feito ? '<span class="coz-tag">já cozinhei</span>' : ''}</span>
            </button></article>`).join('');
    }

    // ---------------------------------------------------------------- quantidades
    const FR = [[0, ''], [0.25, '¼'], [1 / 3, '⅓'], [0.5, '½'], [2 / 3, '⅔'], [0.75, '¾'], [1, '']];
    function fracao(x) {
        if (!(x > 0)) return '';
        let w = Math.floor(x + 1e-9), r = x - w, best = FR[0], bd = 9;
        FR.forEach(f => { const d = Math.abs(r - f[0]); if (d < bd - 1e-9) { bd = d; best = f; } });
        if (best[0] === 1) { w += 1; best = FR[0]; }
        if (!w && !best[1]) return '¼';
        return (w ? String(w) : '') + best[1];
    }
    function decimal(x, casas) { return x.toLocaleString('pt-BR', { maximumFractionDigits: casas }); }
    function metrico(v, base) {   // base: 'g' ou 'ml'; v já na unidade base
        if (v >= 1000) { const big = base === 'g' ? 'kg' : 'l'; return decimal(Math.round(v / 50) * 50 / 1000, 2) + ' ' + big; }
        if (v >= 100) return decimal(Math.round(v / 5) * 5, 0) + ' ' + base;
        if (v >= 10) return decimal(Math.round(v), 0) + ' ' + base;
        return decimal(Math.round(v * 2) / 2 || 0.5, 1) + ' ' + base;
    }
    function aGosto(i) { return i.qtd === null || i.qtd === undefined || i.qtd === '' || /gosto|q\.?\s*b\.?/i.test(str(i.unid)); }
    function qtdTxt(i, fator) {
        if (aGosto(i)) return 'a gosto';
        const u = str(i.unid).trim(), ul = u.toLowerCase();
        let q = i.qtd;
        if (typeof q === 'string') {
            const m = q.trim().replace(/,/g, '.').match(/^(\d+(?:\.\d+)?)(?:\s*[-–a]\s*(\d+(?:\.\d+)?))?$/);
            if (!m) return q.trim().slice(0, 40) + (u && ul !== 'un' ? ' ' + u : '');
            if (m[2]) { const a = +m[1] * fator, b = +m[2] * fator; return fmtQ(a, ul, u, true) + '–' + fmtQ(b, ul, u); }
            q = +m[1];
        }
        if (typeof q !== 'number' || !isFinite(q) || q < 0) return u;
        return fmtQ(q * fator, ul, u);
    }
    function fmtQ(v, ul, u, semUnid) {
        if (ul === 'g' || ul === 'ml') return semUnid ? metrico(v, ul).replace(/\s\S+$/, '') : metrico(v, ul);
        if (ul === 'kg' || ul === 'l') { const t = metrico(v * 1000, ul === 'kg' ? 'g' : 'ml'); return semUnid ? t.replace(/\s\S+$/, '') : t; }
        const colher = /colher|xíc|xic|copo|c\.\s*(sopa|chá|cha)|pitada|punhado|dente|maço|maco|ramo|folha/.test(ul);
        let txt;
        if (colher) txt = fracao(Math.max(0.25, Math.round(v * 4) / 4));
        else if (!ul || ul === 'un' || ul === 'unidade' || ul === 'unidades') txt = fracao(Math.max(0.5, Math.round(v * 2) / 2));
        else txt = v >= 10 ? decimal(Math.round(v), 0) : fracao(Math.max(0.25, Math.round(v * 4) / 4));
        if (semUnid || !u || ul === 'un' || ul === 'unidade' || ul === 'unidades') return txt;
        return txt + ' ' + u;
    }

    // ---------------------------------------------------------------- ficha
    function abntData(s) {
        const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(str(s));
        return m ? `${+m[3]} ${MES_ABNT[+m[2] - 1] || ''} ${m[1]}` : '';
    }
    function fonteTxt(f) {
        let t = str(f.ref).trim();
        const url = /^https:\/\//i.test(str(f.url)) ? str(f.url) : '';
        if (url) t += ` Disponível em: ${url}.`;
        if (url && abntData(f.acesso)) t += ` Acesso em: ${abntData(f.acesso)}.`;
        if (str(f.pagina) && !/conferir/i.test(f.pagina)) t += ` p. ${str(f.pagina)}.`;
        return t.replace(/\.\./g, '.');
    }
    function fonteHTML(f) {
        const url = /^https:\/\//i.test(str(f.url)) ? str(f.url) : '';
        let h = e(str(f.ref).trim());
        if (url) h += ` Disponível em: <a href="${safeUrl(url)}" target="_blank" rel="noopener noreferrer">${e(url)}</a>.`;
        if (url && abntData(f.acesso)) h += ` Acesso em: ${e(abntData(f.acesso))}.`;
        if (str(f.pagina) && !/conferir/i.test(f.pagina)) h += ` p. ${e(f.pagina)}.`;
        if (str(f.uso)) h += ` <small>(${e(f.uso)})</small>`;
        return h.replace(/\.\./g, '.');
    }
    // história: só texto. Parágrafos separados por linha em branco; **negrito** e *itálico* viram tags montadas aqui, nunca vindas do JSON.
    function historiaHTML(t) {
        return str(t).split(/\n\s*\n/).map(p => p.trim()).filter(Boolean).map(p => {
            let h = e(p.replace(/\s*\n\s*/g, ' '));
            h = h.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>').replace(/(^|[\s(])\*([^*\s][^*]*)\*/g, '$1<em>$2</em>');
            return `<p>${h}</p>`;
        }).join('');
    }
    function primeirasFrases(t, n) {
        const txt = str(t).replace(/\*\*?/g, '').replace(/\s+/g, ' ').trim();
        const fr = txt.match(/[^.!?]+[.!?]+(\s|$)/g) || [txt];
        return fr.slice(0, n).join('').trim();
    }
    function raizIdx(r) {
        if (!r || r.verificado !== true || typeof AR_ROOTS === 'undefined') return -1;
        const k = str(r.letras).replace(/[\s\u200c\u200d-]/g, '');
        return k ? AR_ROOTS.findIndex(R => R.r.replace(/[\s\u200c\u200d-]/g, '') === k) : -1;
    }
    function palavrasDe(rc) {
        const out = [], seen = new Set();
        rc.palavras.forEach(p => { if (!seen.has(p.ar)) { seen.add(p.ar); out.push(p); } });
        rc.ing.forEach(i => { if (i.glossario && str(i.ar) && !seen.has(i.ar)) { seen.add(i.ar); out.push({ ar: i.ar, translit: str(i.translit), pt: str(i.item), audio: '' }); } });
        return out;
    }
    function cartaoTem(ar) {
        try {
            if (typeof srsData !== 'function') return false;
            if (srsData().own.some(o => o && o[0] === ar)) return true;
            return typeof srsDeckCards === 'function' && srsDeckCards('palavras', '').some(c => c.id === 'W' + ar);
        } catch (x) { return false; }
    }
    function lugarAtlas(rc) { return rc.lugares.find(l => l.lat !== null && l.lng !== null) || null; }

    async function abrirFicha(id, foco) {
        if (!ID_RX.test(str(id))) return;
        C.view = 'ficha'; C.fichaId = id; C.fator = 1; navUI();
        const m = main(); if (!m) return;
        if (!C.lotes[(C.idx.receitas.find(r => r.id === id) || {}).lote]) {
            m.setAttribute('aria-busy', 'true');
            m.innerHTML = `<div class="coz-state is-busy" role="status"><span class="coz-spin" aria-hidden="true"></span><h2>Abrindo a ficha…</h2></div>`;
        }
        renderFicha(id, foco);
    }
    async function renderFicha(id, foco) {
        const m = main(); if (!m) return;
        let rc;
        try { rc = await receita(id); }
        catch (er) {
            if (C.view !== 'ficha' || C.fichaId !== id) return;
            const t = erroTipo(er);
            m.setAttribute('aria-busy', 'false');
            m.innerHTML = `<div class="coz-state is-err" role="alert"><h2>${t === 'offline' ? 'Sem internet agora' : 'Não deu para abrir a ficha'}</h2>
                <p>${t === 'offline' ? 'A receita completa vem do site. Quando a conexão voltar, toque em Tentar de novo.' : 'O arquivo desta receita não chegou. Tente de novo em instantes.'}</p>
                <div class="coz-acts"><button type="button" class="coz-btn is-main" data-coz="abrir" data-id="${e(id)}">Tentar de novo</button><button type="button" class="coz-btn" data-coz="voltar">Voltar às receitas</button></div></div>`;
            return;
        }
        if (C.view !== 'ficha' || C.fichaId !== id) return;
        m.setAttribute('aria-busy', 'false');
        if (!rc) { m.innerHTML = `<div class="coz-state is-err" role="alert"><h2>Receita não encontrada</h2><p>Ela pode ter saído do lote.</p><button type="button" class="coz-btn" data-coz="voltar">Voltar às receitas</button></div>`; return; }
        const s = store(), quero = s.quero.includes(id), feitos = s.cozinhei.filter(c => c.id === id);
        const lug = lugarAtlas(rc), ri = raizIdx(rc.raiz), pal = palavrasDe(rc);
        const tempos = [rc.prep != null ? 'preparo ' + fmtMin(rc.prep) : '', rc.cook != null ? 'fogo ' + fmtMin(rc.cook) : '', rc.total != null ? 'total ' + fmtMin(rc.total) : ''].filter(Boolean).join(', ');
        const grupos = []; rc.ing.forEach(i => { const g = str(i.grupo); let G = grupos.find(x => x.g === g); if (!G) grupos.push(G = { g, l: [] }); G.l.push(i); });
        m.innerHTML = `<article class="coz-ficha" aria-labelledby="coz-ficha-h">
            <button type="button" class="coz-btn is-ghost coz-back" data-coz="voltar">← Todas as receitas</button>
            <header class="coz-ficha-head">
                ${rc.nome.ar ? `<p class="coz-ficha-ar" lang="ar" dir="rtl">${e(rc.nome.ar)}</p>` : ''}
                <h2 id="coz-ficha-h" tabindex="-1">${e(rc.nome.pt)}</h2>
                ${rc.nome.translit ? `<p class="coz-ficha-tr">${e(rc.nome.translit)}</p>` : ''}
                <ul class="coz-ficha-meta">
                    <li><b>Região</b> ${e(regiaoPt(rc.regiao))}${rc.cozinha ? ` <small>(${e(rc.cozinha)})</small>` : ''}</li>
                    ${tempos ? `<li><b>Tempo</b> ${e(tempos)}</li>` : ''}
                    ${rc.dificuldade ? `<li><b>Dificuldade</b> ${e(DIF[rc.dificuldade])}</li>` : ''}
                    ${rc.ocasioes.length ? `<li><b>Ocasião</b> ${rc.ocasioes.map(o => e(ocasiaoPt(o))).join(', ')}</li>` : ''}
                    ${rc.dieta.length ? `<li><b>Dieta</b> ${rc.dieta.map(d => e(DIETAS[d] || rotulo(d))).join(', ')}</li>` : ''}
                    ${rc.unesco ? `<li><b>UNESCO</b> ${e(rc.unesco)}</li>` : ''}
                </ul>
                <div class="coz-acts">
                    <button type="button" class="coz-btn is-main" data-coz="cozinhar">Cozinhar agora</button>
                    <button type="button" class="coz-btn" data-coz="quero" aria-pressed="${quero}">${quero ? 'Na lista quero fazer' : 'Quero fazer'}</button>
                    <button type="button" class="coz-btn" data-coz="feito-form" aria-expanded="false" aria-controls="coz-feito">Já cozinhei</button>
                    <button type="button" class="coz-btn" data-coz="grimorio">Guardar no grimório</button>
                    ${lug ? `<button type="button" class="coz-btn" data-coz="atlas">No Atlas: ${e(lug.nome || regiaoPt(rc.regiao))}</button>` : ''}
                </div>
                <form id="coz-feito" class="coz-feito" hidden data-coz-form="feito">
                    <label><span>Quando</span><input type="date" id="coz-feito-data" value="${hojeYMD()}" max="${hojeYMD()}" required></label>
                    <label class="coz-feito-nota"><span>Nota (o que deu certo, o que mudaria)</span><textarea id="coz-feito-nota" rows="3" maxlength="2000"></textarea></label>
                    <div class="coz-acts"><button type="submit" class="coz-btn is-main">Anotar no caderno</button><button type="button" class="coz-btn is-ghost" data-coz="feito-form">Cancelar</button></div>
                </form>
                ${feitos.length ? `<p class="coz-muted">Você já cozinhou este prato ${feitos.length === 1 ? 'uma vez' : feitos.length + ' vezes'}; a última em ${e(feitos.map(x => x.data).sort().pop().split('-').reverse().join('/'))}.</p>` : ''}
            </header>

            <section class="coz-bloco" aria-labelledby="coz-ing-h">
                <div class="coz-bloco-h"><h3 id="coz-ing-h">Ingredientes</h3>
                    <div class="coz-seg" role="group" aria-label="Escala da receita">${[[0.5, '½×'], [1, '1×'], [2, '2×'], [3, '3×']].map(([v, l]) => `<button type="button" data-coz="fator" data-v="${v}" aria-pressed="${C.fator === v}" aria-label="${v === 0.5 ? 'metade' : v + ' vezes'}">${l}</button>`).join('')}</div></div>
                <p class="coz-muted" id="coz-rende">${rc.porcoes ? `Rende ${e(decimal(rc.porcoes * C.fator, 1))} porções.` : ''}</p>
                <div id="coz-ing">${ingHTML(grupos, C.fator)}</div>
            </section>

            <section class="coz-bloco" aria-labelledby="coz-passos-h">
                <h3 id="coz-passos-h">Modo de preparo</h3>
                <ol class="coz-passos">${rc.passos.map(p => `<li><p>${e(p.texto)}</p>${p.timer_s ? `<span class="coz-dur">${e(fmtDur(p.timer_s))}</span>` : ''}</li>`).join('')}</ol>
            </section>

            ${rc.historia ? `<section class="coz-bloco coz-hist" aria-labelledby="coz-hist-h"><h3 id="coz-hist-h">História</h3>${historiaHTML(rc.historia)}</section>` : ''}

            ${rc.raiz && rc.raiz.verificado === true && str(rc.raiz.letras) ? `<section class="coz-bloco" aria-labelledby="coz-raiz-h"><h3 id="coz-raiz-h">O nome por dentro</h3>
                <p><span class="coz-raiz" lang="ar" dir="rtl">${e(rc.raiz.letras)}</span> ${rc.raiz.translit ? `<b>${e(rc.raiz.translit)}</b>` : ''}${rc.raiz.sentido ? `: ${e(rc.raiz.sentido)}` : ''}</p>
                ${ri >= 0 ? `<button type="button" class="coz-btn" data-coz="raiz" data-i="${ri}">Ver esta raiz na oficina de raízes</button>` : ''}</section>` : ''}

            ${pal.length ? `<section class="coz-bloco" aria-labelledby="coz-pal-h"><h3 id="coz-pal-h">Palavras da cozinha</h3>
                <ul class="coz-pal">${pal.map((p, k) => { const tem = cartaoTem(p.ar); return `<li>
                    <span class="coz-pal-ar" lang="ar" dir="rtl">${e(p.ar)}</span>
                    <span class="coz-pal-tx">${p.translit ? `<b>${e(p.translit)}</b> ` : ''}${e(p.pt)}</span>
                    <span class="coz-pal-act"><button type="button" class="coz-btn is-sm" data-coz="ouvir" data-k="${k}" aria-label="Ouvir ${e(p.translit || p.pt)}">▶ Ouvir</button>
                    <button type="button" class="coz-btn is-sm" data-coz="cartao" data-k="${k}"${tem ? ' disabled aria-disabled="true"' : ''}>${tem ? 'Já nos cartões' : 'Levar para os cartões'}</button></span></li>`; }).join('')}</ul>
                ${pal.length > 1 ? '<button type="button" class="coz-btn is-ghost" data-coz="cartao-todos">Levar todas para os cartões</button>' : ''}
                <p class="coz-muted">Os cartões entram no baralho Palavras, na aba Árabe, marcados com "cozinha".</p></section>` : ''}

            ${rc.fontes.length ? `<section class="coz-bloco" aria-labelledby="coz-fontes-h"><h3 id="coz-fontes-h">Fontes</h3>
                <ol class="coz-fontes">${rc.fontes.map(f => `<li>${fonteHTML(f)}</li>`).join('')}</ol>
                ${rc.licenca ? `<p class="coz-muted">${e(rc.licenca)}.</p>` : ''}</section>` : ''}
        </article>`;
        C.ficha = rc; C.fichaPal = pal; C.fichaGrupos = grupos;
        if (foco !== false) { const h = $('coz-ficha-h'); if (h) h.focus({ preventScroll: true }); window.scrollTo({ top: Math.max(0, (m.getBoundingClientRect().top + window.scrollY) - 80), behavior: 'auto' }); }
    }
    function ingHTML(grupos, fator, marcavel) {
        return grupos.map((G, gi) => `${G.g && grupos.length > 1 ? `<h4 class="coz-grupo">${e(rotulo(G.g))}</h4>` : ''}<ul class="coz-ing${marcavel ? ' is-check' : ''}">${G.l.map((i, k) => {
            const q = qtdTxt(i, fator), nome = `${e(i.item)}${str(i.ar) ? ` <span class="coz-ing-ar" lang="ar" dir="rtl">${e(i.ar)}</span>` : ''}`;
            if (marcavel) { const key = gi + '-' + k; return `<li><label><input type="checkbox" data-coz-ing="${key}"${C.ck && C.ck.ing[key] ? ' checked' : ''}><span class="coz-q">${e(q)}</span><span class="coz-i">${nome}</span></label></li>`; }
            return `<li><span class="coz-q">${e(q)}</span><span class="coz-i">${nome}</span></li>`;
        }).join('')}</ul>`).join('');
    }
    function setFator(v) {
        if (![0.5, 1, 2, 3].includes(v) || !C.ficha) return;
        C.fator = v;
        const box = $('coz-ing'); if (box) box.innerHTML = ingHTML(C.fichaGrupos, v);
        const r = $('coz-rende'); if (r && C.ficha.porcoes) r.textContent = `Rende ${decimal(C.ficha.porcoes * v, 1)} porções.`;
        document.querySelectorAll('#coz-main [data-coz="fator"]').forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.v === v)));
        status(v === 1 ? 'Receita na quantidade original.' : `Quantidades ajustadas para ${v === 0.5 ? 'metade' : v + ' vezes'}.`);
    }

    // ---------------------------------------------------------------- ações da ficha
    function linha(t) { return str(t).replace(/\s+/g, ' ').replace(/={3,}/g, '=').trim(); }
    function paraGrimorio() {
        const rc = C.ficha; if (!rc) return;
        const n = document.getElementById('grimoire-notes');
        if (!n || typeof saveGrimoireNotes !== 'function') { showToast('O grimório não abriu nesta página.'); return; }
        if (typeof GRIM !== 'undefined' && !GRIM.loaded && typeof initGrimoireNotes === 'function') { try { initGrimoireNotes(); } catch (x) {} }
        const nome = [rc.nome.pt, rc.nome.ar, rc.nome.translit].filter(Boolean).map(linha);
        const tag = '#' + norm(rc.regiao || 'cozinha').replace(/[^a-z0-9]+/g, '-');
        const ing = rc.ing.map(i => `  ◦ ${linha(qtdTxt(i, C.fator))} ${linha(i.item)}`).join('\n');
        const fontes = rc.fontes.map(f => `  ◦ ${linha(fonteTxt(f))}`).join('\n');
        n.value += `\n\n=== Cozinha: ${nome[0]}${nome.length > 1 ? ' (' + nome.slice(1).join(', ') + ')' : ''} ===\n`
            + `• Região: ${linha(regiaoPt(rc.regiao))}${rc.cozinha ? ' · ' + linha(rc.cozinha) : ''}\n`
            + (rc.total != null ? `• Tempo total: ${fmtMin(rc.total)}\n` : '')
            + (rc.ing.length ? `• Ingredientes${rc.porcoes ? ' (' + decimal(rc.porcoes * C.fator, 1) + ' porções)' : ''}:\n${ing}\n` : '')
            + (rc.historia ? `• Contexto: ${linha(primeirasFrases(rc.historia, 2))}\n` : '')
            + (fontes ? `• Fontes:\n${fontes}\n` : '')
            + `• Minha leitura: \n#cozinha ${tag}\n`;
        saveGrimoireNotes();
        showToast('Receita guardada no grimório, como uma ficha nova.');
        status('Receita guardada no grimório.');
    }
    function alternaQuero() {
        const rc = C.ficha; if (!rc) return;
        const s = store(), on = !s.quero.includes(rc.id);
        s.quero = on ? [rc.id].concat(s.quero) : s.quero.filter(x => x !== rc.id);
        if (!storeSave(s)) return;
        const b = document.querySelector('#coz-main [data-coz="quero"]');
        if (b) { b.setAttribute('aria-pressed', String(on)); b.textContent = on ? 'Na lista quero fazer' : 'Quero fazer'; }
        showToast(on ? 'Na lista "quero fazer" do seu caderno.' : 'Saiu da lista "quero fazer".');
    }
    function abreFeito(forcar) {
        const f = $('coz-feito'), b = document.querySelector('#coz-main .coz-ficha-head [data-coz="feito-form"]');
        if (!f) return;
        const abrir = forcar !== undefined ? forcar : f.hidden;
        f.hidden = !abrir;
        if (b) b.setAttribute('aria-expanded', String(abrir));
        if (abrir) { const d = $('coz-feito-data'); if (d) d.focus(); }
    }
    function salvaFeito(id, data, nota) {
        if (!ID_RX.test(str(id))) return false;
        if (!/^\d{4}-\d{2}-\d{2}$/.test(str(data))) data = hojeYMD();
        const s = store();
        s.cozinhei.unshift({ id, data, nota: str(nota).slice(0, 2000), t: Date.now() });
        if (!storeSave(s)) return false;
        showToast('Anotado no seu caderno de cozinha.');
        status('Anotado no caderno.');
        return true;
    }
    function paraCartao(k) {
        const p = (C.fichaPal || [])[k]; if (!p) return false;
        if (typeof srsData !== 'function' || typeof srsSave !== 'function') { showToast('Os cartões não abriram nesta página.'); return false; }
        if (typeof SRS_READONLY !== 'undefined' && SRS_READONLY) { showToast('Seus cartões foram salvos por uma versão mais nova do site. Recarregue a página.'); return false; }
        if (cartaoTem(p.ar)) return false;
        const D = srsData();
        D.own.unshift([p.ar, p.translit || p.pt, p.pt + ' · cozinha', 'cozinha']);
        srsSave();
        try { if (typeof srsRenderHoje === 'function') srsRenderHoje(); } catch (x) {}
        try { if (typeof LANG !== 'undefined' && LANG.inited && LANG.srsDeck === 'palavras' && typeof srsStart === 'function') srsStart(); } catch (x) {}
        return true;
    }
    function marcaCartoes() {
        (C.fichaPal || []).forEach((p, k) => {
            const b = document.querySelector(`#coz-main [data-coz="cartao"][data-k="${k}"]`);
            if (b && cartaoTem(p.ar)) { b.disabled = true; b.setAttribute('aria-disabled', 'true'); b.textContent = 'Já nos cartões'; }
        });
    }
    function ouvir(k) {
        const p = (C.fichaPal || [])[k]; if (!p) return;
        const falar = () => { if (typeof langSpeak === 'function') { try { langSpeak(p.ar); } catch (x) {} } };
        const m = /^audio\/(ar\/[A-Za-z0-9_-]+)\.mp3$/.exec(p.audio || '');
        if (m && typeof AUDIO_BASE === 'string') {
            if (typeof audioStop === 'function') audioStop();
            const a = new Audio(AUDIO_BASE + m[1] + '.mp3');
            if (typeof AUD !== 'undefined') AUD.a = a;
            let caiu = false; const cai = () => { if (!caiu) { caiu = true; falar(); } };
            a.addEventListener('error', cai, { once: true });
            const pr = a.play(); if (pr && pr.catch) pr.catch(cai);
            return;
        }
        falar();
    }
    function irAtlas() {
        const rc = C.ficha, l = rc && lugarAtlas(rc); if (!l) return;
        switchTab('mapa');
        let n = 0;
        const tenta = () => {
            n++;
            try {
                if (typeof map !== 'undefined' && map) {
                    if (typeof mapxGoTo === 'function' && typeof MAPX !== 'undefined' && MAPX.ctrl && MAPX.ctrl.get(map)) {
                        mapxGoTo(map, { lat: l.lat, lng: l.lng, name: l.nome || regiaoPt(rc.regiao), ar: rc.nome.ar, kind: 'Cozinha: ' + rc.nome.pt, desc: primeirasFrases(rc.historia, 1) });
                    } else map.flyTo([l.lat, l.lng], 10);
                    return;
                }
            } catch (x) { try { map.setView([l.lat, l.lng], 10); } catch (y) {} return; }
            if (n < 20) setTimeout(tenta, 300);
        };
        setTimeout(tenta, 450);
    }
    function irRaiz(i) {
        if (typeof AR_ROOTS === 'undefined' || !AR_ROOTS[i]) return;
        switchTab('arabe');
        setTimeout(() => {
            try { if (typeof langInit === 'function') langInit(); if (typeof langPickRoot === 'function') langPickRoot(i); } catch (x) {}
            const s = document.getElementById('lang-raizes');
            if (s && s.scrollIntoView) s.scrollIntoView({ behavior: reduce() ? 'auto' : 'smooth', block: 'start' });
        }, 160);
    }

    // ---------------------------------------------------------------- modo cozinhar
    async function wlPede() {
        const ck = C.ck; if (!ck || !('wakeLock' in navigator) || document.visibilityState !== 'visible') return;
        try {
            const w = await navigator.wakeLock.request('screen');
            if (C.ck !== ck) { w.release().catch(() => {}); return; }
            ck.wl = w;
            ck.wlTxt = 'A tela fica acesa enquanto você cozinha.';
            w.addEventListener('release', () => { if (C.ck === ck) { ck.wlTxt = ''; wlUI(); } });
        } catch (x) { ck.wlTxt = ''; }   // sem permissão, sem suporte ou sem bateria: segue sem avisar
        wlUI();
    }
    function wlUI() { const el = $('coz-ck-wl'); if (el && C.ck) el.textContent = C.ck.wlTxt || ''; }
    function wlVis() { if (C.ck && document.visibilityState === 'visible' && (!C.ck.wl || C.ck.wl.released)) wlPede(); }
    document.addEventListener('visibilitychange', wlVis);

    function cozinhar() {
        const rc = C.ficha; if (!rc || !rc.passos.length || C.ck) return;
        const ov = document.createElement('div');
        ov.id = 'coz-ck'; ov.className = 'coz-ck';
        ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-labelledby', 'coz-ck-h');
        C.ck = { rc, i: 0, ing: {}, timers: {}, tick: null, wl: null, wlTxt: '', volta: document.activeElement, ov, painel: false, inertes: [] };
        document.body.appendChild(ov);
        document.body.classList.add('coz-ck-open');
        ['header.atlas-header', 'main', 'footer'].forEach(sel => document.querySelectorAll(sel).forEach(el => { if (!el.inert) { el.inert = true; C.ck.inertes.push(el); } }));
        ov.addEventListener('click', ckClique);
        ov.addEventListener('change', ev => { const k = ev.target && ev.target.dataset && ev.target.dataset.cozIng; if (k && C.ck) C.ck.ing[k] = ev.target.checked; });
        document.addEventListener('keydown', ckTecla, true);
        ckRender(true);
        wlPede();
    }
    function ckRender(foco) {
        const ck = C.ck; if (!ck) return;
        const rc = ck.rc, n = rc.passos.length, fim = ck.i >= n, p = rc.passos[ck.i];
        const t = p && ck.timers[ck.i];
        ck.ov.innerHTML = `<div class="coz-ck-top">
                <div><p class="coz-ck-k">Modo cozinhar</p><h2 id="coz-ck-h">${e(rc.nome.pt)}${rc.nome.ar ? ` <span lang="ar" dir="rtl">${e(rc.nome.ar)}</span>` : ''}</h2></div>
                <div class="coz-ck-topb"><button type="button" class="coz-btn" data-ck="painel" aria-expanded="${ck.painel}" aria-controls="coz-ck-ing">Ingredientes</button><button type="button" class="coz-btn" data-ck="sair">Sair <small>(Esc)</small></button></div>
            </div>
            <p class="coz-ck-wl" id="coz-ck-wl" aria-live="polite">${e(ck.wlTxt || '')}</p>
            <div class="coz-ck-prog" role="progressbar" aria-label="Progresso da receita" aria-valuemin="0" aria-valuemax="${n}" aria-valuenow="${Math.min(ck.i + 1, n)}"><i style="width:${Math.round(Math.min(ck.i + (fim ? 0 : 1), n) / n * 100)}%"></i></div>
            <div class="coz-ck-ing" id="coz-ck-ing" ${ck.painel ? '' : 'hidden'}><h3>Ingredientes${rc.porcoes ? ` <small>(${e(decimal(rc.porcoes * C.fator, 1))} porções)</small>` : ''}</h3><p class="coz-muted">Marque o que já separou.</p>${ingHTML(C.fichaGrupos, C.fator, true)}</div>
            <div class="coz-ck-body" id="coz-ck-body" tabindex="-1" aria-live="polite">
                ${fim ? `<p class="coz-ck-n">Pronto</p><p class="coz-ck-txt">Bom apetite! <span lang="ar" dir="rtl">بالهنا والشفا</span> <small>(bil-hanā wa-sh-shifā)</small></p>
                    <div class="coz-acts"><button type="button" class="coz-btn is-main is-big" data-ck="anotar">Anotar no caderno: já cozinhei</button></div>`
                : `<p class="coz-ck-n">Passo ${ck.i + 1} <small>de ${n}</small></p>
                    <p class="coz-ck-txt">${e(p.texto)}</p>
                    ${p.timer_s ? `<div class="coz-ck-timer"><button type="button" class="coz-btn is-big${t ? (t.pausa != null ? ' is-pause' : ' is-run') : ''}" data-ck="timer" aria-describedby="coz-ck-tdesc">${t ? (t.fim && !t.pausa && t.ate <= Date.now() ? 'Tempo esgotado' : `<span class="coz-ck-tt" data-ck-t="${ck.i}">${fmtSeg(t.pausa != null ? t.pausa : (t.ate - Date.now()) / 1000)}</span> ${t.pausa != null ? '· continuar' : '· pausar'}`) : `Iniciar timer de ${e(fmtDur(p.timer_s))}`}</button>
                        ${t ? '<button type="button" class="coz-btn" data-ck="timer-zera">Zerar timer</button>' : ''}<span id="coz-ck-tdesc" class="coz-sr">Toque para iniciar ou pausar a contagem deste passo.</span></div>` : ''}`}
            </div>
            <div class="coz-ck-outros" id="coz-ck-outros">${ckOutros()}</div>
            <div class="coz-ck-nav">
                <button type="button" class="coz-btn is-big" data-ck="ant"${ck.i === 0 ? ' disabled' : ''}>← Anterior</button>
                ${fim ? '<button type="button" class="coz-btn is-big is-main" data-ck="sair">Sair do modo cozinhar</button>' : `<button type="button" class="coz-btn is-big is-main" data-ck="prox">${ck.i === n - 1 ? 'Terminar' : 'Próximo →'}</button>`}
            </div>
            <p class="coz-ck-dica">Setas ← e → trocam de passo. Esc sai.</p>`;
        if (foco) { const b = $('coz-ck-body'); if (b) b.focus({ preventScroll: true }); }
    }
    function ckOutros() {
        const ck = C.ck; if (!ck) return '';
        const ks = Object.keys(ck.timers).map(Number).filter(k => k !== ck.i);
        if (!ks.length) return '';
        return '<span class="coz-muted">Timers:</span> ' + ks.map(k => { const t = ck.timers[k]; const r = t.pausa != null ? t.pausa : Math.max(0, (t.ate - Date.now()) / 1000); return `<button type="button" class="coz-btn is-sm${r <= 0 ? ' is-alarm' : ''}" data-ck="ir" data-i="${k}">Passo ${k + 1}: <span data-ck-t="${k}">${r <= 0 ? 'esgotado' : fmtSeg(r)}</span></button>`; }).join(' ');
    }
    function ckTimer(i) {
        const ck = C.ck, p = ck && ck.rc.passos[i]; if (!p || !p.timer_s) return;
        const t = ck.timers[i], agora = Date.now();
        if (!t) ck.timers[i] = { ate: agora + p.timer_s * 1000, pausa: null, fim: false };
        else if (t.ate <= agora && t.pausa == null) ck.timers[i] = { ate: agora + p.timer_s * 1000, pausa: null, fim: false };
        else if (t.pausa != null) { t.ate = agora + t.pausa * 1000; t.pausa = null; }
        else t.pausa = Math.max(0, (t.ate - agora) / 1000);
        ckTickLiga();
        ckRender(false);
        const b = document.querySelector('#coz-ck [data-ck="timer"]'); if (b) b.focus();
    }
    function ckTickLiga() {
        const ck = C.ck; if (!ck || ck.tick) return;
        ck.tick = setInterval(ckTick, 500);
    }
    function ckTick() {
        const ck = C.ck; if (!ck) return;
        const agora = Date.now(); let algum = false;
        Object.entries(ck.timers).forEach(([k, t]) => {
            if (t.pausa != null) return;
            const r = (t.ate - agora) / 1000;
            if (r > 0) algum = true;
            else if (!t.fim) { t.fim = true; ckAlarme(+k); }
            document.querySelectorAll(`#coz-ck [data-ck-t="${k}"]`).forEach(el => { el.textContent = r <= 0 ? 'esgotado' : fmtSeg(r); });
        });
        if (!algum) { clearInterval(ck.tick); ck.tick = null; }
    }
    function ckAlarme(k) {
        const msg = `Timer do passo ${k + 1} terminou.`;
        showToast(msg); status(msg);
        try { if (navigator.vibrate) navigator.vibrate([250, 120, 250]); } catch (x) {}
        try {
            const AC = window.AudioContext || window.webkitAudioContext;
            if (AC) {
                const ac = new AC(), o = ac.createOscillator(), g = ac.createGain();
                o.frequency.value = 880; g.gain.value = 0.0001;
                o.connect(g); g.connect(ac.destination); o.start();
                [0, 0.35, 0.7].forEach(d => { g.gain.setValueAtTime(0.18, ac.currentTime + d); g.gain.setValueAtTime(0.0001, ac.currentTime + d + 0.2); });
                o.stop(ac.currentTime + 1); o.onended = () => ac.close().catch(() => {});
            }
        } catch (x) {}
        if (C.ck) { if (C.ck.i === k) ckRender(false); else { const o = $('coz-ck-outros'); if (o) o.innerHTML = ckOutros(); } }
    }
    function ckIr(i) {
        const ck = C.ck; if (!ck) return;
        i = Math.max(0, Math.min(ck.rc.passos.length, i));
        if (i === ck.i) return;
        ck.i = i; ckRender(true);
    }
    function ckClique(ev) {
        const b = ev.target.closest('[data-ck]'); if (!b || !C.ck) return;
        const a = b.dataset.ck;
        if (a === 'prox') ckIr(C.ck.i + 1);
        else if (a === 'ant') ckIr(C.ck.i - 1);
        else if (a === 'sair') ckSair();
        else if (a === 'timer') ckTimer(C.ck.i);
        else if (a === 'timer-zera') { delete C.ck.timers[C.ck.i]; ckRender(false); }
        else if (a === 'ir') ckIr(+b.dataset.i);
        else if (a === 'painel') { C.ck.painel = !C.ck.painel; const p = $('coz-ck-ing'); if (p) p.hidden = !C.ck.painel; b.setAttribute('aria-expanded', String(C.ck.painel)); }
        else if (a === 'anotar') { const id = C.ck.rc.id; ckSair(); if (salvaFeito(id, hojeYMD(), '')) { abreFeito(false); renderFicha(id, false); } }
    }
    function ckTecla(ev) {
        const ck = C.ck; if (!ck) return;
        if (ev.key === 'Escape') { ev.preventDefault(); ckSair(); return; }
        const tg = ev.target, campo = tg && (tg.tagName === 'TEXTAREA' || (tg.tagName === 'INPUT' && tg.type !== 'checkbox'));
        if (!campo && (ev.key === 'ArrowRight' || ev.key === 'PageDown')) { ev.preventDefault(); ckIr(ck.i + 1); return; }
        if (!campo && (ev.key === 'ArrowLeft' || ev.key === 'PageUp')) { ev.preventDefault(); ckIr(ck.i - 1); return; }
        if (ev.key === 'Tab') {   // o foco fica dentro do modo cozinhar
            const f = [...ck.ov.querySelectorAll('button:not([disabled]), input, [tabindex="-1"]#coz-ck-body')].filter(x => x.offsetParent !== null || x.id === 'coz-ck-body');
            if (!f.length) return;
            const i = f.indexOf(document.activeElement);
            if (ev.shiftKey && i <= 0) { ev.preventDefault(); f[f.length - 1].focus(); }
            else if (!ev.shiftKey && i === f.length - 1) { ev.preventDefault(); f[0].focus(); }
        }
    }
    function ckSair() {
        const ck = C.ck; if (!ck) return;
        C.ck = null;
        if (ck.tick) clearInterval(ck.tick);
        if (ck.wl) { try { ck.wl.release().catch(() => {}); } catch (x) {} }
        document.removeEventListener('keydown', ckTecla, true);
        ck.inertes.forEach(el => { el.inert = false; });
        document.body.classList.remove('coz-ck-open');
        ck.ov.remove();
        const v = ck.volta && document.contains(ck.volta) ? ck.volta : document.querySelector('#coz-main [data-coz="cozinhar"]');
        if (v) v.focus();
    }

    // ---------------------------------------------------------------- jogos
    function embaralha(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
    function renderJogos() {
        const m = main(); if (!m) return;
        m.setAttribute('aria-busy', 'false');
        m.innerHTML = `<div class="coz-jogos">
            <article class="coz-jcard"><h2>De onde é esse prato?</h2><p>Aparece um prato; você escolhe a região entre quatro, diz quanta certeza tem e só então vê a resposta, com o porquê. Rodadas de até 5 pratos.</p>
                <button type="button" class="coz-btn is-main" data-coz="jogo" data-j="regiao">Começar</button></article>
            <article class="coz-jcard"><h2>Ordene os passos</h2><p>De 4 a 6 passos de uma receita, fora de ordem. Ponha na sequência com Subir e Descer (ou Alt + setas) e confira.</p>
                <button type="button" class="coz-btn is-main" data-coz="jogo" data-j="ordem">Começar</button></article>
            <p class="coz-muted">Aqui não tem pontos nem placar: o que vale é a explicação depois de cada resposta.</p>
        </div>`;
    }
    async function novoJogo(tipo, mesmo) {
        const m = main(); if (!m) return;
        C.view = 'jogo'; navUI();
        m.setAttribute('aria-busy', 'true');
        m.innerHTML = '<div class="coz-state is-busy" role="status"><span class="coz-spin" aria-hidden="true"></span><h2>Separando os pratos…</h2></div>';
        let todas;
        try { todas = await todasReceitas(); }
        catch (er) {
            m.setAttribute('aria-busy', 'false');
            m.innerHTML = `<div class="coz-state is-err" role="alert"><h2>${erroTipo(er) === 'offline' ? 'Sem internet agora' : 'Não deu para abrir o jogo'}</h2><p>Os jogos usam as receitas completas, que vêm do site.</p><div class="coz-acts"><button type="button" class="coz-btn is-main" data-coz="jogo" data-j="${tipo}">Tentar de novo</button><button type="button" class="coz-btn" data-coz="view" data-v="jogos">Voltar aos jogos</button></div></div>`;
            return;
        }
        m.setAttribute('aria-busy', 'false');
        if (tipo === 'regiao') {
            const regs = [...new Set(C.idx.regioes.map(r => r.id))];
            const ok = todas.filter(r => r.regiao && regs.includes(r.regiao));
            if (!ok.length || regs.length < 2) { m.innerHTML = '<div class="coz-state" role="status"><h2>Ainda faltam pratos para este jogo</h2><p>Ele precisa de pratos de pelo menos duas regiões.</p><button type="button" class="coz-btn" data-coz="view" data-v="jogos">Voltar aos jogos</button></div>'; return; }
            C.jogo = { tipo, fila: embaralha(ok).slice(0, 5).map(r => r.id), i: 0, fase: 'escolher', res: [] };
            regiaoOpcoes();
        } else {
            const ok = todas.filter(r => r.passos.length >= 4);
            if (!ok.length) { m.innerHTML = '<div class="coz-state" role="status"><h2>Ainda faltam receitas para este jogo</h2><p>Ele precisa de uma receita com pelo menos 4 passos.</p><button type="button" class="coz-btn" data-coz="view" data-v="jogos">Voltar aos jogos</button></div>'; return; }
            let rc = mesmo && C.jogo && C.jogo.tipo === 'ordem' ? ok.find(r => r.id === C.jogo.id) : null;
            if (!rc) { const outros = ok.filter(r => !C.jogo || r.id !== C.jogo.id); rc = embaralha(outros.length ? outros : ok)[0]; }
            const n = Math.min(6, rc.passos.length), ini = Math.floor(Math.random() * (rc.passos.length - n + 1));
            const certos = rc.passos.slice(ini, ini + n);
            let ordem = embaralha(certos.map((_, k) => k)), tent = 0;
            while (ordem.every((v, k) => v === k) && tent++ < 10) ordem = embaralha(ordem);
            C.jogo = { tipo, id: rc.id, certos, ordem, conferido: false };
        }
        renderJogo(true);
    }
    function receitaMem(id) { const meta = C.idx.receitas.find(r => r.id === id); return meta && C.lotes[meta.lote] ? C.lotes[meta.lote][id] : null; }
    function regiaoOpcoes() {
        const J = C.jogo, rc = receitaMem(J.fila[J.i]);
        const outras = embaralha(C.idx.regioes.map(r => r.id).filter(id => id !== rc.regiao)).slice(0, 3);
        J.opcoes = embaralha([rc.regiao].concat(outras));
        J.fase = 'escolher'; J.escolha = null; J.certeza = null;
    }
    function renderJogo(foco) {
        const m = main(), J = C.jogo; if (!m || !J) return;
        if (J.tipo === 'regiao') renderRegiao(m, J); else renderOrdem(m, J);
        if (foco) { const h = $('coz-jogo-h'); if (h) h.focus({ preventScroll: true }); }
    }
    function renderRegiao(m, J) {
        if (J.i >= J.fila.length) {
            m.innerHTML = `<section class="coz-jogo" aria-labelledby="coz-jogo-h"><h2 id="coz-jogo-h" tabindex="-1">Fim da rodada</h2>
                <ul class="coz-res">${J.res.map(x => { const rc = receitaMem(x.id); return `<li class="${x.ok ? 'is-ok' : 'is-no'}"><b>${e(rc ? rc.nome.pt : x.id)}</b> é ${e(daRegiao(rc ? rc.regiao : ''))}${x.ok ? '; você acertou' : `; você marcou ${e(regiaoPt(x.escolha))}`}${x.c === 2 && !x.ok ? ', com certeza: vale reler a história deste' : ''}. <button type="button" class="coz-btn is-sm" data-coz="abrir" data-id="${e(x.id)}">Abrir a ficha</button></li>`; }).join('')}</ul>
                <p class="coz-muted">Errar com certeza e depois ver o porquê é um dos jeitos mais fortes de fixar a resposta certa.</p>
                <div class="coz-acts"><button type="button" class="coz-btn is-main" data-coz="jogo" data-j="regiao">Outra rodada</button><button type="button" class="coz-btn" data-coz="view" data-v="jogos">Voltar aos jogos</button></div></section>`;
            return;
        }
        const rc = receitaMem(J.fila[J.i]);
        const cab = `<p class="coz-muted">Prato ${J.i + 1} de ${J.fila.length}</p>
            <h2 id="coz-jogo-h" tabindex="-1">De onde é esse prato?</h2>
            <div class="coz-jprato">${rc.nome.ar ? `<span class="coz-card-ar" lang="ar" dir="rtl">${e(rc.nome.ar)}</span>` : ''}<b>${e(rc.nome.pt)}</b>${rc.nome.translit ? `<span class="coz-card-tr">${e(rc.nome.translit)}</span>` : ''}</div>`;
        let corpo = '';
        if (J.fase === 'escolher') {
            corpo = `<div class="coz-opcoes" role="group" aria-label="Regiões">${J.opcoes.map(o => `<button type="button" class="coz-btn is-opt" data-coz="j-reg" data-v="${e(o)}">${e(regiaoPt(o))}</button>`).join('')}</div>`;
        } else if (J.fase === 'certeza') {
            corpo = `<p>Você marcou <b>${e(regiaoPt(J.escolha))}</b>. Quanta certeza você tem?</p>
                <div class="coz-opcoes" role="group" aria-label="Certeza">${[[0, 'Chutei'], [1, 'Acho que sim'], [2, 'Tenho certeza']].map(([v, l]) => `<button type="button" class="coz-btn is-opt" data-coz="j-cert" data-v="${v}">${l}</button>`).join('')}</div>
                <button type="button" class="coz-btn is-ghost" data-coz="j-troca">Trocar a região</button>`;
        } else {
            const ok = J.escolha === rc.regiao;
            const lug = rc.lugares.map(l => l.nome).filter(Boolean);
            const porque = primeirasFrases(rc.historia, 2);
            corpo = `<div class="coz-reveal ${ok ? 'is-ok' : 'is-no'}" role="status">
                    <p class="coz-reveal-h">${ok ? `Isso: é ${e(daRegiao(rc.regiao))}.` : `Não é ${e(daRegiao(J.escolha))}: é ${e(daRegiao(rc.regiao))}.`}</p>
                    <p><b>Por quê:</b> ${rc.cozinha ? `cozinha ${e(rc.cozinha)}` : `região ${e(regiaoPt(rc.regiao))}`}${lug.length ? `; ${lug.length === 1 ? 'lugar' : 'lugares'}: ${e(lug.join(', '))}` : ''}.${porque ? ' ' + e(porque) : ''}</p>
                    ${!ok && J.certeza === 2 ? '<p>Você tinha certeza: erro com certeza alta costuma ser o mais bem lembrado depois de corrigido. Vale abrir a ficha.</p>' : ''}
                    ${ok && J.certeza === 0 ? '<p>Acertou no chute: a explicação acima ajuda a acertar da próxima vez sabendo.</p>' : ''}
                </div>
                <div class="coz-acts"><button type="button" class="coz-btn is-main" data-coz="j-prox">${J.i + 1 < J.fila.length ? 'Próximo prato' : 'Ver o resumo'}</button><button type="button" class="coz-btn" data-coz="abrir" data-id="${e(rc.id)}">Abrir a ficha</button></div>`;
        }
        m.innerHTML = `<section class="coz-jogo" aria-labelledby="coz-jogo-h">${cab}${corpo}<button type="button" class="coz-btn is-ghost coz-jsair" data-coz="view" data-v="jogos">Sair do jogo</button></section>`;
    }
    function regiaoResponde(v) {
        const J = C.jogo; if (!J || J.tipo !== 'regiao') return;
        const rc = receitaMem(J.fila[J.i]); if (!rc) return;
        if (J.fase === 'escolher' && J.opcoes.includes(v)) { J.escolha = v; J.fase = 'certeza'; }
        renderJogo(false);
        const b = document.querySelector('#coz-main [data-coz="j-cert"]'); if (b) b.focus();
    }
    function regiaoCerteza(c) {
        const J = C.jogo; if (!J || J.fase !== 'certeza') return;
        const rc = receitaMem(J.fila[J.i]);
        J.certeza = c; J.fase = 'revelado';
        const ok = J.escolha === rc.regiao;
        J.res.push({ id: rc.id, ok, c, escolha: J.escolha });
        const s = store(); s.quiz_hist.push({ d: Date.now(), j: 'regiao', id: rc.id, ok: ok ? 1 : 0, c }); storeSave(s);
        renderJogo(false);
        const b = document.querySelector('#coz-main [data-coz="j-prox"]'); if (b) b.focus();
    }
    function renderOrdem(m, J) {
        const rc = receitaMem(J.id);
        const certo = J.ordem.map((v, k) => v === k);
        m.innerHTML = `<section class="coz-jogo" aria-labelledby="coz-jogo-h">
            <p class="coz-muted">${e(rc.nome.pt)}${rc.nome.ar ? ` · <span lang="ar" dir="rtl">${e(rc.nome.ar)}</span>` : ''}</p>
            <h2 id="coz-jogo-h" tabindex="-1">Ordene os passos</h2>
            <p class="coz-muted">${J.conferido ? 'Veja o que estava no lugar.' : 'Use Subir e Descer, ou Alt + seta para cima e para baixo com o passo em foco.'}</p>
            <ol class="coz-ordem" id="coz-ordem">${J.ordem.map((v, k) => `<li tabindex="0" data-k="${k}" class="${J.conferido ? (certo[k] ? 'is-ok' : 'is-no') : ''}" aria-label="Posição ${k + 1}: ${e(J.certos[v].texto)}">
                <span class="coz-ordem-n" aria-hidden="true">${k + 1}</span><span class="coz-ordem-t">${e(J.certos[v].texto)}${J.conferido && !certo[k] ? `<small>Este é o ${v + 1}º destes passos.</small>` : ''}</span>
                ${J.conferido ? `<span class="coz-ordem-m">${certo[k] ? 'no lugar' : 'fora do lugar'}</span>` : `<span class="coz-ordem-b"><button type="button" class="coz-btn is-sm" data-coz="o-sobe" data-k="${k}"${k === 0 ? ' disabled' : ''} aria-label="Subir: ${e(J.certos[v].texto.slice(0, 60))}">↑ Subir</button><button type="button" class="coz-btn is-sm" data-coz="o-desce" data-k="${k}"${k === J.ordem.length - 1 ? ' disabled' : ''} aria-label="Descer: ${e(J.certos[v].texto.slice(0, 60))}">↓ Descer</button></span>`}
            </li>`).join('')}</ol>
            ${J.conferido ? `<div class="coz-reveal ${certo.every(Boolean) ? 'is-ok' : 'is-no'}" role="status"><p class="coz-reveal-h">${certo.every(Boolean) ? 'Tudo na ordem.' : `${certo.filter(Boolean).length} de ${certo.length} passos no lugar.`}</p>
                <p><b>A ordem da receita:</b></p><ol class="coz-ordem-ok">${J.certos.map(p => `<li>${e(p.texto)}${p.tecnica ? ` <small>(${e(p.tecnica)})</small>` : ''}</li>`).join('')}</ol>
                <p class="coz-muted">Repare no que cada passo prepara para o seguinte: é essa lógica que ajuda a lembrar na hora de cozinhar.</p></div>
                <div class="coz-acts"><button type="button" class="coz-btn is-main" data-coz="jogo" data-j="ordem">Outra receita</button><button type="button" class="coz-btn" data-coz="o-denovo">Tentar de novo esta</button><button type="button" class="coz-btn" data-coz="abrir" data-id="${e(rc.id)}">Abrir a ficha</button></div>`
            : '<div class="coz-acts"><button type="button" class="coz-btn is-main" data-coz="o-confere">Conferir a ordem</button></div>'}
            <button type="button" class="coz-btn is-ghost coz-jsair" data-coz="view" data-v="jogos">Sair do jogo</button></section>`;
    }
    function ordemMove(k, d) {
        const J = C.jogo; if (!J || J.tipo !== 'ordem' || J.conferido) return;
        const j = k + d; if (j < 0 || j >= J.ordem.length) return;
        [J.ordem[k], J.ordem[j]] = [J.ordem[j], J.ordem[k]];
        renderJogo(false);
        status(`Passo movido para a posição ${j + 1}.`);
        const li = document.querySelector(`#coz-ordem li[data-k="${j}"]`);
        const b = li && li.querySelector(`[data-coz="${d < 0 ? 'o-sobe' : 'o-desce'}"]:not([disabled])`);
        (C.jcFocus === 'li' ? li : (b || li))?.focus();
        C.jcFocus = null;
    }
    function ordemConfere() {
        const J = C.jogo; if (!J || J.tipo !== 'ordem') return;
        J.conferido = true;
        const ok = J.ordem.every((v, k) => v === k);
        const s = store(); s.quiz_hist.push({ d: Date.now(), j: 'ordem', id: J.id, ok: ok ? 1 : 0, c: null }); storeSave(s);
        renderJogo(false);
        const r = document.querySelector('#coz-main .coz-reveal'); if (r) { r.setAttribute('tabindex', '-1'); r.focus(); }
    }

    // ---------------------------------------------------------------- caderno
    function renderCaderno() {
        const m = main(); if (!m) return;
        m.setAttribute('aria-busy', 'false');
        const s = store(), meta = id => C.idx.receitas.find(r => r.id === id);
        const nome = id => { const r = meta(id); return r ? r.nome.pt : id; };
        const porReg = {};
        s.cozinhei.forEach(c => { const r = meta(c.id); const k = r ? daRegiao(r.regiao) : 'de outras regiões'; (porReg[k] = porReg[k] || new Set()).add(c.id); });
        const resumo = Object.entries(porReg).sort((a, b) => b[1].size - a[1].size).map(([k, v]) => `${v.size} ${v.size === 1 ? 'prato' : 'pratos'} ${k}`);
        m.innerHTML = `<section class="coz-caderno" aria-labelledby="coz-cad-h">
            <h2 id="coz-cad-h" tabindex="-1">Meu caderno de cozinha</h2>
            <p class="coz-muted">Fica só neste navegador e entra no backup completo (Ajustes, Dados).${resumo.length ? ' Você já cozinhou ' + e(resumo.join(', ')) + '.' : ''}</p>
            <div class="coz-cad-cols">
                <div><h3>Já cozinhei</h3>${s.cozinhei.length ? `<ul class="coz-cad">${s.cozinhei.map((c, k) => `<li>
                    <div><b>${e(nome(c.id))}</b> <span class="coz-muted">${e(c.data.split('-').reverse().join('/'))}</span>${c.nota ? `<p>${e(c.nota)}</p>` : ''}</div>
                    <div class="coz-acts">${meta(c.id) ? `<button type="button" class="coz-btn is-sm" data-coz="abrir" data-id="${e(c.id)}">Abrir</button>` : ''}<button type="button" class="coz-btn is-sm is-ghost" data-coz="cad-del" data-k="${k}" aria-label="Apagar a anotação de ${e(nome(c.id))} em ${e(c.data)}">Apagar</button></div></li>`).join('')}</ul>`
                    : '<p class="coz-vazio-t">Nada anotado ainda. Na ficha de um prato, toque em "Já cozinhei" para guardar a data e uma nota.</p>'}</div>
                <div><h3>Quero fazer</h3>${s.quero.length ? `<ul class="coz-cad">${s.quero.map(id => `<li><div><b>${e(nome(id))}</b>${meta(id) ? ` <span class="coz-muted">${e(regiaoPt(meta(id).regiao))}</span>` : ''}</div>
                    <div class="coz-acts">${meta(id) ? `<button type="button" class="coz-btn is-sm" data-coz="abrir" data-id="${e(id)}">Abrir</button>` : ''}<button type="button" class="coz-btn is-sm is-ghost" data-coz="quero-del" data-id="${e(id)}" aria-label="Tirar ${e(nome(id))} da lista">Tirar da lista</button></div></li>`).join('')}</ul>`
                    : '<p class="coz-vazio-t">A lista está vazia. Na ficha, toque em "Quero fazer".</p>'}</div>
            </div></section>`;
    }

    // ---------------------------------------------------------------- eventos (delegação)
    function clique(ev) {
        const b = ev.target.closest('[data-coz]'); if (!b || b.disabled) return;
        const a = b.dataset.coz;
        if (a === 'view') { C.view = b.dataset.v; if (C.view !== 'ficha') C.fichaId = null; render(); const h = document.querySelector('#coz-main h2'); if (h && C.view === 'caderno') { h.focus({ preventScroll: true }); } return; }
        if (a === 'recarregar') { C.idx = null; carregar(); return; }
        if (!C.idx) return;
        if (a === 'abrir') abrirFicha(b.dataset.id);
        else if (a === 'voltar') { const id = C.fichaId; C.view = 'grade'; C.fichaId = null; render(); const c = id && document.querySelector(`#coz-grid [data-id="${CSS.escape(id)}"]`); if (c) c.focus(); }
        else if (a === 'limpar') { C.f = { regiao: '', ocasiao: '', dif: '', tempo: '', veg: false, q: '', novas: false }; seloNovas(); renderGrade(); }
        else if (a === 'novas') { C.f.novas = !C.f.novas; seloNovas(); C.view = 'grade'; C.fichaId = null; render(); }
        else if (a === 'fator') setFator(+b.dataset.v);
        else if (a === 'cozinhar') cozinhar();
        else if (a === 'quero') alternaQuero();
        else if (a === 'feito-form') abreFeito();
        else if (a === 'grimorio') paraGrimorio();
        else if (a === 'atlas') irAtlas();
        else if (a === 'raiz') irRaiz(+b.dataset.i);
        else if (a === 'ouvir') ouvir(+b.dataset.k);
        else if (a === 'cartao') { if (paraCartao(+b.dataset.k)) { showToast('Cartão criado no baralho Palavras (cozinha).'); status('Cartão criado.'); } marcaCartoes(); }
        else if (a === 'cartao-todos') { let n = 0; (C.fichaPal || []).forEach((_, k) => { if (paraCartao(k)) n++; }); marcaCartoes(); showToast(n ? `${n} ${n === 1 ? 'cartão criado' : 'cartões criados'} no baralho Palavras (cozinha).` : 'Todas estas palavras já estão nos cartões.'); }
        else if (a === 'jogo') novoJogo(b.dataset.j);
        else if (a === 'j-reg') regiaoResponde(b.dataset.v);
        else if (a === 'j-cert') regiaoCerteza(+b.dataset.v);
        else if (a === 'j-troca') { if (C.jogo) { C.jogo.fase = 'escolher'; C.jogo.escolha = null; renderJogo(false); const o = document.querySelector('#coz-main [data-coz="j-reg"]'); if (o) o.focus(); } }
        else if (a === 'j-prox') { const J = C.jogo; if (J) { J.i++; if (J.i < J.fila.length) regiaoOpcoes(); renderJogo(true); } }
        else if (a === 'o-sobe') ordemMove(+b.dataset.k, -1);
        else if (a === 'o-desce') ordemMove(+b.dataset.k, 1);
        else if (a === 'o-confere') ordemConfere();
        else if (a === 'o-denovo') novoJogo('ordem', true);
        else if (a === 'cad-del') {
            const s = store(), k = +b.dataset.k, it = s.cozinhei[k]; if (!it) return;
            if (!confirm('Apagar esta anotação do caderno?')) return;
            s.cozinhei.splice(k, 1); storeSave(s); renderCaderno(); status('Anotação apagada.');
        }
        else if (a === 'quero-del') { const s = store(); s.quero = s.quero.filter(x => x !== b.dataset.id); storeSave(s); renderCaderno(); status('Tirado da lista.'); }
    }
    function mudanca(ev) {
        const t = ev.target; if (!t || !C.idx) return;
        const map = { 'coz-f-regiao': 'regiao', 'coz-f-ocasiao': 'ocasiao', 'coz-f-dif': 'dif', 'coz-f-tempo': 'tempo' };
        if (map[t.id]) { C.f[map[t.id]] = t.value; renderCartoes(); }
        else if (t.id === 'coz-f-veg') { C.f.veg = t.checked; renderCartoes(); }
    }
    function digita(ev) { if (ev.target && ev.target.id === 'coz-q' && C.idx) { C.f.q = ev.target.value.slice(0, 80); renderCartoes(); } }
    function envia(ev) {
        const f = ev.target; if (!f || !f.dataset) return;
        if (f.dataset.cozForm === 'filtros') { ev.preventDefault(); const q = $('coz-q'); if (q) q.blur(); return; }
        if (f.dataset.cozForm === 'feito') {
            ev.preventDefault();
            const id = C.fichaId, d = ($('coz-feito-data') || {}).value, n = ($('coz-feito-nota') || {}).value;
            if (salvaFeito(id, d, n)) renderFicha(id, false);
        }
    }
    function teclaSec(ev) {   // Alt + setas move o passo em foco no jogo de ordem
        const li = ev.target && ev.target.closest && ev.target.closest('#coz-ordem li');
        if (!li || !ev.altKey || (ev.key !== 'ArrowUp' && ev.key !== 'ArrowDown')) return;
        ev.preventDefault(); C.jcFocus = ev.target === li ? 'li' : null;
        ordemMove(+li.dataset.k, ev.key === 'ArrowUp' ? -1 : 1);
    }

    function init() {
        const sec = $('sec-cozinha'); if (!sec) return;
        if (!C.inited) {
            C.inited = true;
            sec.addEventListener('click', clique);
            sec.addEventListener('change', mudanca);
            sec.addEventListener('input', digita);
            sec.addEventListener('submit', envia);
            sec.addEventListener('keydown', teclaSec);
        }
        if (!C.idx && !C.loading) carregar();
        else if (C.idx) render();
    }

    window.cozInit = init;
    // depois de restaurar um backup: o caderno pode ter mudado
    window.cozAfterRestore = function () { if (C.inited && C.idx && (C.view === 'caderno' || C.view === 'grade')) render(); };
    // para testes e para o Hoje no futuro: só leitura
    window.cozEstado = function () { return { carregado: !!C.idx, view: C.view, receitas: C.idx ? C.idx.receitas.length : 0, novas: C.novas.size, cozinhando: !!C.ck }; };
    init();
})();
