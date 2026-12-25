/* Al-Mizan 4.0.0: peças (uma ideia por cena, desenho grande e texto curto) e trilhas de leitura.
   Baixa quando uma aba com peças abre (pecasArmar, em navegacao.js). Conteúdo: data/pecas.json e data/leituras.json. Cenas: js/pecas-cenas.js.
   Só grava em chaves novas: almizan_pecas_v1 (onde parou) e almizan_leituras_v1 (trilha e texto abertos). */
(function () {
    'use strict';
    const V = '?v=' + encodeURIComponent(APP_VERSION.replace(/-.*/, ''));
    const PC = { d: null, a: null, i: 0, cena: null, tl: [], cartao: null, L: null };
    const $ = (q, r) => (r || document).querySelector(q);
    const parado = () => document.body.classList.contains('reduce-motion') || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
    const ler = (k, d) => { try { return JSON.parse(SafeStorage.get(k)) || d; } catch (e) { return d; } };
    const gravar = (k, v) => { try { SafeStorage.set(k, JSON.stringify(v)); } catch (e) {} };
    const ARS = /[\u0600-\u06FF\u0750-\u077F\uFB50-\uFDFF\uFE70-\uFEFF](?:[\u0600-\u06FF\u0750-\u077F\uFB50-\uFDFF\uFE70-\uFEFF\s،؛]*[\u0600-\u06FF\u0750-\u077F\uFB50-\uFDFF\uFE70-\uFEFF])?/g;
    // texto simples: *itálico*, **forte** e árabe marcado sozinho
    const tx = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\*(.+?)\*/g, '<em>$1</em>').replace(ARS, m => `<span lang="ar" dir="rtl">${m}</span>`);

    // ---------- ponto de cruz: um só traço por cor ----------
    const MOT = {
        sarw: ['.....#.....', '....###....', '...##.##...', '....###....', '...#####...', '..##.#.##..', '...#####...', '..#######..', '.##.###.##.', '..#######..', '.#########.', '##.#####.##', '.....#.....', '....###....', '...#####...'],
        qamar: ['...#.#####.#...', '..#.#.###.#.#..', '.###.#.#.#.###.', '#.###.###.###.#', '.#.#.#...#.#.#.', '#.#.#.###.#.#.#', '##.#.##.##.#.##', '####.#.#.#.####', '##.#.##.##.#.##', '#.#.#.###.#.#.#', '.#.#.#...#.#.#.', '#.###.###.###.#', '.###.#.#.#.###.', '..#.#.###.#.#..', '...#.#####.#...'],
        najma: ['...#.......#...', '...##.....##...', '...###...###...', '###.###.###.###', '.###.##.##.###.', '..###.#.#.###..', '...###...###...', '.......#.......', '...###...###...', '..###.#.#.###..', '.###.##.##.###.', '###.###.###.###', '...###...###...', '...##.....##...', '...#.......#...'],
        nakhla: ['.....#.#.....', '..##.###.##..', '.####.#.####.', '##..#####..##', '#..##.#.##..#', '..##..#..##..', '.##..###..##.', '.#....#....#.', '.....###.....', '......#......', '.....###.....', '......#......', '.....###.....', '....#####....', '..#########..'],
        basha: ['##..#######..##', '###..#####..###', '.#.#..###..#.#.', '..#.##...##.#..', '#..####.####..#', '##.###.#.###.##', '###.#..#..#.###', '###..#####..###', '###.#..#..#.###', '##.###.#.###.##', '#..####.####..#', '..#.##...##.#..', '.#.#..###..#.#.', '###..#####..###', '##..#######..##'],
        burtuqal: ['.#.........#.', '#.#...#...#.#', '.###.###.###.', '..##.###.##..', '......#......', '..##.#.#.##..', '.####.#.####.', '..##.#.#.##..', '......#......', '..##.###.##..', '.###.###.###.', '#.#...#...#.#', '.#.........#.']
    };
    const ponto = (m, cls) => { const P = MOT[m]; let d = ''; P.forEach((l, y) => [...l].forEach((c, x) => { if (c === '#') d += `M${x + .16} ${y + .16}l.68.68M${x + .84} ${y + .16}l-.68.68`; })); return `<svg class="${cls || 'pc-tat'}" viewBox="0 0 ${P[0].length} ${P.length}" aria-hidden="true"><path d="${d}"/></svg>`; };
    const DA = { territorio: ['najma', 'Da terra'], mapa: ['nakhla', 'Do lugar'], capital: ['basha', 'Do valor'], pensamento: ['qamar', 'Das ideias'], lingua: ['burtuqal', 'Da língua'], economia: ['sarw', 'Do dinheiro'] };
    window.pcPonto = ponto;

    // ---------- cartões fechados na aba ----------
    function faixas() {
        document.querySelectorAll('.pc-faixa').forEach(f => {
            const l = PC.d.filter(p => p.aba === f.dataset.aba); if (!l.length) { f.hidden = true; return; }
            const m = DA[f.dataset.aba] || DA.territorio, v = ler('almizan_pecas_v1', {});
            f.innerHTML = `<div class="pc-fh"><h2>Ideias em cena</h2><p>Uma ideia por vez, para mexer e entender. Toque para abrir.</p></div><div class="pc-lista">${l.map(p => `<button type="button" class="pc-card" data-id="${p.id}">${ponto(m[0])}<b>${esc(p.titulo)}</b><span>${tx(p.gancho)}</span><small>${v[p.id] ? (v[p.id] >= p.passos.length ? 'Abrir de novo' : `Continuar da cena ${v[p.id] + 1}`) : `${p.min} min`}</small></button>`).join('')}</div>`;
            f.querySelectorAll('.pc-card').forEach(b => b.addEventListener('click', () => abrir(b.dataset.id, b)));
        });
    }

    // ---------- a peça aberta ----------
    function molde() {
        let d = $('#pc'); if (d) return d;
        d = document.createElement('dialog'); d.id = 'pc'; d.setAttribute('aria-labelledby', 'pc-tit');
        d.innerHTML = `<header class="pc-top"><button type="button" class="pc-x" data-f="fechar" aria-label="Fechar">×</button><h2 id="pc-tit"></h2><span class="pc-cont" id="pc-cont" aria-live="polite"></span></header>
            <div class="pc-corpo"><div class="pc-palco" id="pc-palco"></div><div class="pc-lado"><article class="pc-tx" id="pc-tx" tabindex="-1"></article>
            <nav class="pc-nav" aria-label="Cenas"><button type="button" data-f="ant" aria-label="Cena anterior">‹</button><div class="pc-fio" id="pc-fio" aria-hidden="true"></div><button type="button" class="pc-seg" data-f="seg">Continuar</button></nav></div></div>`;
        document.body.appendChild(d);
        d.addEventListener('click', e => { const f = e.target.closest('[data-f]'); if (!f) return; ({ fechar, ant: () => ir(PC.i - 1), seg: () => (PC.i >= PC.a.passos.length ? fechar() : ir(PC.i + 1)), grim: guardar, cartoes, fala: () => typeof langSpeak === 'function' && langSpeak(f.dataset.t || f.textContent) }[f.dataset.f] || (() => {}))(f); });
        d.addEventListener('cancel', e => { e.preventDefault(); fechar(); });
        d.addEventListener('keydown', e => { if (/^(input|textarea|select)$/i.test(e.target.tagName) || e.target.getAttribute('role') === 'slider') return; if (e.key === 'ArrowRight') ir(PC.i + 1); if (e.key === 'ArrowLeft') ir(PC.i - 1); });
        // passar com o dedo no texto; o desenho fica livre para mexer
        let x0 = null, y0 = 0; const t = $('#pc-tx', d);
        t.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
        t.addEventListener('touchend', e => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null; if (Math.abs(dx) > 60 && Math.abs(dx) > 2 * Math.abs(dy)) ir(PC.i + (dx < 0 ? 1 : -1)); }, { passive: true });
        window.addEventListener('popstate', () => { if (PC.a) sair(); });
        return d;
    }
    function abrir(id, de) {
        const p = PC.d.find(x => x.id === id); if (!p) return;
        const d = molde(), v = ler('almizan_pecas_v1', {});
        PC.cartao = de || null;
        const mostra = () => {
            PC.a = p; PC.i = -1; $('#pc-tit').textContent = p.titulo; $('#pc-palco').innerHTML = ''; $('#pc-palco').className = 'pc-palco cena-' + p.id;
            $('#pc-fio').innerHTML = p.passos.concat(1).map(() => '<svg viewBox="0 0 12 12"><path pathLength="1" d="M2 2L10 10"/><path pathLength="1" d="M10 2L2 10"/></svg>').join('');
            d.showModal(); document.documentElement.classList.add('pc-aberta');
            const k = v[p.id] || 0; ir(k >= p.passos.length ? 0 : k, true);
        };
        try { history.pushState({ pc: id }, ''); } catch (e) {}
        if (document.startViewTransition && !parado() && de) {
            de.style.viewTransitionName = 'pc-voo';
            const t = document.startViewTransition(() => { de.style.viewTransitionName = ''; mostra(); d.style.viewTransitionName = 'pc-voo'; });
            [t.ready, t.finished, t.updateCallbackDone].forEach(x => x && x.catch(() => {})); t.finished.catch(() => {}).then(() => { d.style.viewTransitionName = ''; });
        } else mostra();
    }
    // avisa quando o desenho continua para baixo
    function rolagem() {
        const pc = $('#pc-palco'), f = pc && pc.firstElementChild; if (!f) return;
        if (!pc._ro) { pc._ro = new ResizeObserver(() => rolagem()); pc._ro.observe(pc); pc._mo = new MutationObserver(() => requestAnimationFrame(rolagem)); pc._mo.observe(pc, { childList: true, subtree: true, attributes: true, attributeFilter: ['hidden', 'open'] }); pc.addEventListener('scroll', rolagem, true); }
        const mais = f.scrollHeight - f.clientHeight - f.scrollTop > 12 && !f.classList.contains('pc-mais');
        if (mais !== pc.classList.contains('tem-mais')) pc.classList.toggle('tem-mais', mais);
        if (mais && !pc.querySelector('.pc-mais')) { const b = document.createElement('button'); b.type = 'button'; b.className = 'pc-mais'; b.textContent = 'tem mais ↓'; b.addEventListener('click', () => pc.firstElementChild.scrollBy({ top: pc.clientHeight * .75, behavior: parado() ? 'auto' : 'smooth' })); pc.appendChild(b); }
    }
    function limpaCena() { PC.tl.forEach(t => { try { t.pause && t.pause(); } catch (e) {} }); PC.tl = []; if (PC.cena && PC.cena.fim) try { PC.cena.fim(); } catch (e) {} PC.cena = null; }
    function sair() {
        const d = $('#pc'), de = PC.cartao; if (!d || !d.open) return;
        limpaCena(); PC.a = null;
        const some = () => { d.close(); document.documentElement.classList.remove('pc-aberta'); faixas(); };
        const alvo = () => de && document.querySelector(`.pc-card[data-id="${de.dataset.id}"]`);
        if (document.startViewTransition && !parado() && de) {
            d.style.viewTransitionName = 'pc-voo';
            const t = document.startViewTransition(() => { d.style.viewTransitionName = ''; some(); const a = alvo(); if (a) a.style.viewTransitionName = 'pc-voo'; });
            [t.ready, t.finished, t.updateCallbackDone].forEach(x => x && x.catch(() => {})); t.finished.catch(() => {}).then(() => { const a = alvo(); if (a) { a.style.viewTransitionName = ''; a.focus({ preventScroll: true }); } });
        } else { some(); const a = alvo(); if (a) a.focus({ preventScroll: true }); }
    }
    function fechar() { if (history.state && history.state.pc) history.back(); else sair(); }

    function ir(i, ja) {
        const p = PC.a; if (!p) return; const N = p.passos.length;
        i = Math.max(0, Math.min(N, i)); if (i === PC.i) return;
        const vai = i > PC.i ? 1 : -1; PC.i = i;
        const v = ler('almizan_pecas_v1', {}); v[p.id] = Math.max(i, v[p.id] >= N ? N : 0); gravar('almizan_pecas_v1', v);
        const fim = i === N, d = $('#pc'), t = $('#pc-tx'); d.classList.toggle('is-fim', fim);
        $('#pc-cont').textContent = fim ? 'Fechamento' : `${i + 1} de ${N}`;
        document.querySelectorAll('#pc-fio svg').forEach((s, k) => s.classList.toggle('is-ja', k <= i));
        $('.pc-nav [data-f=ant]').disabled = i === 0; $('.pc-seg').textContent = fim ? 'Voltar para a aba' : i === N - 1 ? 'Fechar a ideia' : 'Continuar';
        if (fim) t.innerHTML = fecho(p);
        else { const s = p.passos[i]; t.innerHTML = `<h3>${tx(s.t)}</h3><p>${tx(s.p[0])}</p>${s.p.length > 1 ? `<details class="hx-cx"><summary>Saber mais</summary><div>${s.p.slice(1).map(x => `<p>${tx(x)}</p>`).join('')}</div></details>` : ''}`; }
        t.scrollTop = 0; t.focus({ preventScroll: true });
        if (window.anime && !parado()) anime.animate(t.children, { opacity: [0, 1], x: [vai * 24, 0], duration: 380, delay: anime.stagger(55), ease: 'outQuart' });
        if (fim) return;
        const C = (window.PC_CENAS || {})[p.id];
        if (!PC.cena && C) try { PC.cena = C($('#pc-palco'), p, AJ); } catch (e) { console.error('peça', p.id, e); }
        if (PC.cena && PC.cena.passo) try { PC.cena.passo(i, vai, !!ja); } catch (e) { console.error('peça', p.id, i, e); }
        const pc = $('#pc-palco'); if (pc.firstElementChild) pc.firstElementChild.scrollTop = 0; rolagem();
    }
    // o que as cenas usam: animar respeitando "desligar animações", texto com árabe e o conjunto de ferramentas
    const AJ = {
        tx, esc, parado, ponto,
        anima(alvo, o) { const l = typeof alvo === 'string' ? [...document.querySelectorAll('#pc-palco ' + alvo)] : alvo; if (!l || l.length === 0) return null; if (!window.anime) return null; const t = anime.animate(l, parado() ? Object.assign({}, o, { duration: 1, delay: 0 }) : o); PC.tl.push(t); return t; },
        traca(alvo, o) { const l = [...document.querySelectorAll('#pc-palco ' + alvo)]; if (!l.length || !window.anime) return null; return AJ.anima(anime.svg.createDrawable(l), Object.assign({ draw: ['0 0', '0 1'], duration: 900, ease: 'inOutQuart' }, o)); },
        onda: (n, o) => (parado() || !window.anime ? 0 : anime.stagger(n, o)),
        proximo: () => ir(PC.i + 1), indice: () => PC.i
    };
    function fecho(p) {
        const cx = (t, h) => `<details class="hx-cx"><summary><span>${t}</span></summary><div>${h}</div></details>`;
        return `<h3>O que fica</h3>${(p.perguntas || []).map(q => cx(tx(q.q), `<p>${tx(q.a)}</p>`)).join('')}
            ${((PC.cena && PC.cena.caixas) || []).map(c => cx(tx(c.t), c.h)).join('')}
            ${(p.caixas || []).map(c => cx(tx(c.t), c.p.map(x => `<p>${tx(x)}</p>`).join(''))).join('')}
            ${p.limite ? cx('Onde esta explicação deixa de valer', `<p>${tx(p.limite)}</p>`) : ''}
            ${cx('Fontes', `<ul class="pc-fontes">${p.fontes.map(f => `<li><a href="${safeUrl(f.u)}" target="_blank" rel="noopener noreferrer">${tx(f.t)} ↗</a>${f.b ? ' <small>vista só em trecho</small>' : ''}</li>`).join('')}</ul>${p.fontes.some(f => f.b) ? '<p><small>"Vista só em trecho": lemos o resumo ou um pedaço, não o texto inteiro. Abra antes de citar.</small></p>' : ''}`)}
            <div class="pc-acoes"><button type="button" data-f="cartoes">Virar cartões de revisão</button><button type="button" data-f="grim">Guardar no grimório</button></div>`;
    }
    // o aviso do site fica atrás da janela aberta; aqui a resposta sai no próprio botão
    function responde(b, t) { if (b) { b.textContent = t; b.setAttribute('role', 'status'); } else showToast(t); }
    function cartoes(b) { let n = 0; (PC.a.perguntas || []).forEach(q => { if (typeof srsAddErr === 'function' && srsAddErr(q.q.replace(/\*/g, ''), q.a.replace(/\*/g, ''), 'Ideias em cena: ' + PC.a.titulo)) n++; }); responde(b, n ? `${n} ${n === 1 ? 'cartão novo' : 'cartões novos'} na revisão.` : 'Estes cartões já estão na revisão.'); }
    function guardar(b) {
        const n = document.getElementById('grimoire-notes'), p = PC.a; if (!n) return;
        n.value += `\n\n=== IDEIA EM CENA: ${p.titulo} ===\n${p.passos.map(s => `• ${s.t}: ${s.p[0]}`).join('\n').replace(/\*/g, '')}\n${p.limite ? 'Limite: ' + p.limite + '\n' : ''}Fontes:\n${p.fontes.map(f => `- ${f.t}: ${f.u}`).join('\n')}\n`;
        saveGrimoireNotes(); responde(b, 'Guardada no grimório');
    }

    // ---------- trilhas de leitura ----------
    const SELO = { cc: ['pode copiar', 'Licença Creative Commons: dá para copiar, com crédito e dentro dos termos.'], pd: ['domínio público', 'Pode copiar e distribuir.'], link: ['só ler na página', 'Aberto para ler. Cite com crédito, sem copiar o texto inteiro.'] };
    const NIV = ['', 'entrada', 'médio', 'difícil'];
    function leituras() {
        const box = $('#lt'); if (!box || !PC.L) return;
        const g = ler('almizan_leituras_v1', { t: PC.L.t[0].id, i: 0 }), tr = PC.L.t.find(x => x.id === g.t) || PC.L.t[0], i = Math.min(g.i || 0, tr.e.length - 1), e = tr.e[i];
        const salva = (t, k) => { const antes = $('#lt-pan'); gravar('almizan_leituras_v1', { t, i: k }); leituras(); if (antes && window.anime && !parado()) anime.animate('#lt-pan > *', { opacity: [0, 1], y: [14, 0], delay: anime.stagger(60), duration: 380, ease: 'outQuart' }); };
        box.innerHTML = `<div class="lt-tr" role="group" aria-label="Trilhas">${PC.L.t.map(t => `<button type="button" data-t="${t.id}" aria-pressed="${t === tr}"><b>${esc(t.n)}</b><small>${t.e.length} paradas, ${esc(t.h)}</small></button>`).join('')}</div>
            <p class="lt-s">${esc(tr.s)}</p>
            <ol class="lt-fio">${tr.e.map((x, k) => `<li class="${k < i ? 'is-ja' : k === i ? 'is-aqui' : ''}"><button type="button" data-i="${k}" aria-label="Parada ${k + 1}: ${esc(PC.L.f[x.f[0] - 1].t)}" ${k === i ? 'aria-current="step"' : ''}>${k + 1}</button></li>`).join('')}</ol>
            <div id="lt-pan"><p class="lt-pq"><b>Por que agora.</b> ${tx(e.p)}${e.pare ? ' Dá para parar aqui: a ideia principal já está completa.' : ''}</p>
            ${e.f.map(n => { const f = PC.L.f[n - 1]; return `<article class="lt-f"><h3>${tx(f.t)}</h3><p class="lt-a">${esc(f.a)}</p><ul class="lt-m"><li>${esc(f.l)}</li><li>${esc(f.k)}</li><li>${esc(f.d)}</li><li class="n${f.v}">${NIV[f.v]}</li><li title="${esc(SELO[f.s][1])}">${SELO[f.s][0]}</li></ul><p>${tx(f.r)}</p>
                <details class="hx-cx"><summary>Três perguntas para levar na leitura</summary><div><ol>${f.q.map(q => `<li>${tx(q)}</li>`).join('')}</ol></div></details>
                <div class="pc-acoes"><a href="${safeUrl(f.u)}" target="_blank" rel="noopener noreferrer">Abrir o texto ↗</a><button type="button" data-g="${n}">Abrir ficha no grimório</button></div></article>`; }).join('')}
            <div class="lt-pass"><button type="button" data-i="${i - 1}" ${i ? '' : 'disabled'}>‹ Anterior</button><button type="button" data-i="${i + 1}" ${i < tr.e.length - 1 ? '' : 'disabled'}>Próxima parada ›</button></div></div>`;
        box.querySelectorAll('[data-t]').forEach(b => b.addEventListener('click', () => salva(b.dataset.t, 0)));
        box.querySelectorAll('[data-i]').forEach(b => b.addEventListener('click', () => { const de = b.closest('.lt-pass'); salva(tr.id, +b.dataset.i); if (de) box.scrollIntoView({ behavior: parado() ? 'auto' : 'smooth', block: 'start' }); }));
        box.querySelectorAll('[data-g]').forEach(b => b.addEventListener('click', () => { const f = PC.L.f[b.dataset.g - 1], n = document.getElementById('grimoire-notes'); n.value += `\n\n=== LEITURA: ${f.t} ===\n${f.a}\n${f.u}\nConceitos: ${f.c}\n\n${f.q.map((q, k) => `${k + 1}. ${q}\nMinha resposta: `).join('\n\n')}\n`; saveGrimoireNotes(); showToast('Ficha aberta no caderno, com as três perguntas.'); const l = document.getElementById('grim-book'); if (l) l.scrollIntoView({ behavior: parado() ? 'auto' : 'smooth' }); }));
        const tb = box.querySelector('.lt-tr [aria-pressed=true]'), tb2 = box.querySelector('.lt-tr'); if (tb && tb2) tb2.scrollLeft = tb.offsetLeft - 16;
        const aq = box.querySelector('.lt-fio .is-aqui'), fio = box.querySelector('.lt-fio'); if (aq && fio) fio.scrollLeft = aq.offsetLeft - fio.clientWidth / 2;
    }

    const pega = f => fetch('data/' + f + V).then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); });
    window.pecasInit = function () {
        if (!PC.d && !PC.pd) PC.pd = pega('pecas.json').then(j => { if (!Array.isArray(j)) throw new Error('formato'); PC.d = j; }).catch(() => { document.querySelectorAll('.pc-faixa').forEach(f => { f.innerHTML = '<p class="pc-erro">As ideias em cena não chegaram. <button type="button" onclick="pecasInit()">Tentar de novo</button></p>'; }); }).finally(() => { PC.pd = null; if (PC.d) faixas(); });
        if (!PC.L && !PC.pl) PC.pl = pega('leituras.json').then(j => { if (!j.f || !j.t) throw new Error('formato'); PC.L = j; }).catch(() => { const b = $('#lt'); if (b) b.innerHTML = '<p class="pc-erro">As leituras não chegaram. <button type="button" onclick="pecasInit()">Tentar de novo</button></p>'; }).finally(() => { PC.pl = null; if (PC.L) leituras(); });
    };
    window.PECAS = { estado: PC, abrir, ir, fechar };
    window.pecasInit();
})();
