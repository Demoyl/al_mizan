/* Al-Mizan: Estante. Oito textos sobre terra, trabalho e capital, um de cada vez.
   Baixa quando a aba abre (estanteArmar, em navegacao.js). Conteúdo: data/estante.json. Cenas: js/estante-cenas.js.
   Guarda só em almizan_estante_v1: { l: {id: {p, v:[passos vistos], palpite, r:{i:0|1|2}, t:{i:resposta}}}, d: {i: texto do lado a lado} } */
(function () {
    'use strict';
    const CH = 'almizan_estante_v1', $ = (s, e) => (e || document).querySelector(s), $$ = (s, e) => [...(e || document).querySelectorAll(s)];
    const parado = () => typeof motionOff === 'function' && motionOff();
    const ES = { d: null, a: null, k: 0, cena: null, i: 0 };
    const ler = () => { try { const v = JSON.parse(SafeStorage.get(CH) || '{}'); return v && typeof v === 'object' && v.l && typeof v.l === 'object' && !Array.isArray(v.l) ? v : { l: {} }; } catch (e) { return { l: {} }; } };
    const doLivro = (id, f) => { const v = ler(), o = v.l[id] && typeof v.l[id] === 'object' ? v.l[id] : (v.l[id] = {}); if (!Array.isArray(o.v)) o.v = []; if (!o.r || typeof o.r !== 'object') o.r = {}; if (!o.t || typeof o.t !== 'object') o.t = {}; if (typeof o.palpite !== 'string') o.palpite = ''; if (f) { f(o); SafeStorage.set(CH, JSON.stringify(v)); } return o; };
    // *destaque* e árabe com a direção certa; o resto é texto puro
    const tx = t => esc(String(t || '')).replace(/\*([^*]+)\*/g, '<em>$1</em>').replace(/([\u0600-\u06ff][\u0600-\u06ff\s]*[\u0600-\u06ff])/g, '<span lang="ar" dir="rtl">$1</span>');
    const pg = p => p ? `<small class="es-pg">p. ${esc(String(p))}</small>` : '';
    const cx = (t, h, a) => `<details class="hx-cx"${a ? ' open' : ''}><summary><span>${t}</span></summary><div>${h}</div></details>`;
    const entra = (l, o) => { if (parado() || !l) return; [...l].forEach((x, i) => x.animate([{ opacity: 0, transform: `translate(${(o && o.x) || 0}px, ${(o && o.x) ? 0 : 16}px)` }, { opacity: 1, transform: 'none' }], { duration: 420, delay: i * 55, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'backwards' })); };
    const troca = f => { if (document.startViewTransition && !parado()) { const t = document.startViewTransition(f); [t.ready, t.finished, t.updateCallbackDone].forEach(p => p.catch(() => {})); return t.updateCallbackDone.catch(() => {}); } f(); return Promise.resolve(); };
    const sec = () => $('#sec-estante');

    // ---------- a estante ----------
    const PASSOS = [['antes', 'Antes de abrir'], ['cena', 'Ver acontecer'], ['ideias', 'Ideias'], ['numeros', 'Números'], ['palavras', 'Palavras'], ['debate', 'Discussão'], ['teste', 'Sem olhar'], ['ler', 'Ir ao livro']];
    const passosDe = b => PASSOS.filter(([k]) => k !== 'numeros' || b.serie || (b.numeros || []).length);
    function inicio() {
        const D = ES.d, L = D.livros;
        sec().innerHTML = `<header class="es-topo"><h1>Estante <span lang="ar" dir="rtl">رفّ الكتب</span></h1><p>${tx(D.abertura)}</p></header>
            <div class="es-movel" role="group" aria-label="Os oito textos">${L.map((b, i) => { const n = doLivro(b.id).v.length, t = passosDe(b).length; return `<button type="button" class="es-lv" data-abre="${b.id}" style="--c:${b.cor};--h:${b.alt};--w:${b.larg}" aria-label="${esc(b.curto)}, de ${esc(b.autor)}, ${b.ano}. ${n ? `${Math.min(n, t)} de ${t} partes vistas` : 'Ainda não aberto'}"><span class="es-lomb"><i></i><b>${esc(b.curto)}</b><small>${esc(b.lomb || b.sobrenome)}</small><u style="height:${Math.min(1, n / t) * 100}%"></u></span><span class="es-capa" aria-hidden="true">${pontos(b.motivo)}<b>${esc(b.curto)}</b><small>${esc(b.sobrenome)}, ${b.ano}</small></span></button>`; }).join('')}</div>
            <p class="es-dica">Toque num livro. Dá para parar no meio: a estante lembra onde você ficou.</p>
            <section class="es-bl"><h2>De que anos cada um fala</h2><p>Toque numa barra para abrir. A faixa de cima mostra o que acontecia.</p><div id="es-tempo"></div></section>
            <section class="es-bl"><h2>Lado a lado</h2><p>Dois autores, a mesma pergunta, respostas que não combinam.</p><div class="es-duelos">${D.duelos.map((d, i) => `<button type="button" class="es-du" data-duelo="${i}"><b>${tx(d.pergunta)}</b><span>${esc(d.a.nome)} e ${esc(d.b.nome)}</span></button>`).join('')}</div><div id="es-duelo" aria-live="polite"></div></section>
            <section class="es-bl" id="es-fundo"><h2>Ir mais fundo</h2><p>Roteiros curtos, o que ler depois e onde achar dados para pesquisar por conta própria.</p><div class="es-abas" role="group">${[['rot', 'Roteiros'], ['lei', 'Próximas leituras'], ['ouv', 'Ouvir os autores'], ['bas', 'Dados e arquivos'], ['per', 'Perguntas de pesquisa']].map(([k, n], i) => `<button type="button" data-fundo="${k}" aria-pressed="${!i}">${n}</button>`).join('')}</div><div id="es-fd"></div></section>`;
        tempo(); fundo('rot');
        if (!parado()) $$('.es-lv', sec()).forEach((b, i) => b.animate([{ opacity: 0, transform: 'translateY(40px) rotateZ(4deg)' }, { opacity: 1, transform: 'none' }], { duration: 620, delay: i * 60, easing: 'cubic-bezier(.2,1.2,.3,1)', fill: 'backwards' }));
    }
    // ponto de cruz simples; motivo geométrico nosso, sorteado uma vez por livro (não é motivo de aldeia)
    function pontos(s) { let r = s, a = () => (r = r * 16807 % 2147483647) / 2147483647, d = ''; a(); for (let y = 0; y < 7; y++) for (let x = 0; x <= y; x++) if (a() < .5 || x === y) [[x, y], [y, x]].forEach(([p, q]) => [[p, q], [13 - p, q], [p, 13 - q], [13 - p, 13 - q]].forEach(([u, v]) => { d += `M${u + .15} ${v + .15}l.7.7M${u + .85} ${v + .15}l-.7.7`; })); return `<svg viewBox="0 0 14 14"><path d="${d}"/></svg>`; }
    function tempo() {
        const D = ES.d, A = 1875, Z = 2020, x = a => (a - A) / (Z - A) * 100, el = $('#es-tempo');
        el.innerHTML = `<div class="es-ev">${D.marcos.map(m => `<button type="button" style="left:${x(m.ano)}%" data-marco="${esc(m.o_que)}"><span>${m.ano}</span></button>`).join('')}</div><p class="es-evt" id="es-evt" aria-live="polite">${tx(D.marcos[0].ano + ': ' + D.marcos[0].o_que)}</p>${D.livros.filter(b => b.de).map(b => `<button type="button" class="es-tb" data-abre="${b.id}" style="--c:${b.cor};--a:${x(b.de)}%;--z:${100 - x(b.ate)}%"><i></i><span>${esc(b.lomb || b.sobrenome)}</span><small>${esc(b.curto)}, ${b.de} a ${b.ate}</small></button>`).join('')}`;
        if (!parado()) { const o = new IntersectionObserver(e => { if (!e[0].isIntersecting) return; o.disconnect(); $$('.es-tb i', el).forEach((i, k) => i.animate([{ transform: 'scaleX(0)' }, { transform: 'none' }], { duration: 800, delay: k * 90, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' })); }, { threshold: .3 }); o.observe(el); }
    }
    function duelo(i) {
        const d = ES.d.duelos[i], el = $('#es-duelo'); $$('.es-du').forEach((b, k) => b.setAttribute('aria-expanded', k === i));
        const lado = (s, c) => `<div class="es-ld ${c}"><h3>${esc(s.nome)}</h3>${s.pontos.map(p => `<p>${tx(p.t)} ${pg(p.pag)}</p>`).join('')}</div>`;
        el.innerHTML = `<div class="es-ring">${lado(d.a, 'e')}${lado(d.b, 'd')}</div><p class="es-jogo"><b>O que está em jogo.</b> ${tx(d.jogo)}</p>${d.como ? cx('Como ler os dois', `<p>${tx(d.como)}</p>`) : ''}<div class="es-voce"><label for="es-du-t">E você, fica com quem? Escreva o porquê em uma frase.</label><textarea id="es-du-t" rows="2" maxlength="600" data-du="${i}">${esc(String((ler().d || {})[i] || ''))}</textarea><button type="button" class="es-bt" data-duelo-g="${i}">Guardar no grimório</button></div>`;
        entra($$('.es-ld.e p, .es-ld.e h3', el), { x: -30 }); entra($$('.es-ld.d p, .es-ld.d h3', el), { x: 30 }); el.scrollIntoView({ block: 'nearest', behavior: parado() ? 'auto' : 'smooth' });
    }
    const lk = (u, t) => u ? `<a href="${safeUrl(u)}" target="_blank" rel="noopener noreferrer">${t}</a>` : t;
    function fundo(k) {
        const F = ES.d.fundo, el = $('#es-fd'); $$('[data-fundo]').forEach(b => b.setAttribute('aria-pressed', b.dataset.fundo === k));
        el.innerHTML = k === 'rot' ? F.roteiros.map((r, i) => cx(tx(r.titulo) + (r.tempo ? ` <small>${esc(r.tempo)}</small>` : ''), `<p>${tx(r.para)}</p><ol class="es-rot">${r.passos.map(p => `<li><b>${tx(p.o_que)}</b><span>${tx(p.por_que)}</span></li>`).join('')}</ol>`, !i)).join('')
            : k === 'lei' ? `<div class="es-gr">${F.leituras.map(l => `<article><b>${lk(l.url, tx(l.titulo))}</b><small>${esc(l.autor)}, ${esc(String(l.ano))}. ${esc(l.acesso || '')}</small><p>${tx(l.acrescenta)}</p>${l.responde ? `<small>Conversa com ${esc(l.responde)}</small>` : ''}</article>`).join('')}</div>`
            : k === 'bas' || k === 'ouv' ? `<div class="es-gr">${(k === 'bas' ? F.bases : F.ouvir).map(l => `<article><b>${lk(l.url, tx(l.nome))}</b><p>${tx(l.tem)}</p>${l.uso ? `<small>${tx(l.uso)}</small>` : ''}</article>`).join('')}</div>`
            : F.perguntas.map(p => cx(tx(p.pergunta), `<p>${tx(p.explica)}</p>${p.textos ? `<p><small>Textos: ${tx(p.textos)}</small></p>` : ''}<button type="button" class="es-bt" data-perg="${esc(p.pergunta)}">Levar para o grimório</button>`)).join('');
        entra(el.querySelectorAll('.hx-cx, article'));
    }

    // ---------- um livro aberto ----------
    function abre(id, de) {
        const b = ES.d.livros.find(x => x.id === id); if (!b) return; const s = doLivro(id), P = passosDe(b);
        ES.volta = scrollY; ES.a = b; ES.k = Math.max(0, P.findIndex(p => p[0] === s.p)); if (s.v.length >= P.length) ES.k = 0;
        try { history.pushState({ es: id }, ''); ES.hist = id; } catch (e) { ES.hist = null; }
        const alvo = de && de.classList.contains('es-lv') ? de : null; if (alvo && !parado()) alvo.style.viewTransitionName = 'es-voo';
        troca(() => { if (alvo) alvo.style.viewTransitionName = ''; livro(); scrollTo({ top: 0, behavior: 'instant' }); }).then(() => { const h = $('#es-h'); if (h) h.focus({ preventScroll: true }); });
    }
    function livro() {
        const b = ES.a, P = passosDe(b); limpa();
        sec().innerHTML = `<article class="es-ab" style="--c:${b.cor}"><header class="es-cab"><button type="button" class="es-volta" data-f="sai">‹ Estante</button><div class="es-mini" aria-hidden="true">${pontos(b.motivo)}</div><div><h1 id="es-h" tabindex="-1">${esc(b.titulo_pt)}</h1><p>${esc(b.autor)}, ${b.ano}. ${b.traduzido ? `<span lang="${b.lingua || 'en'}">${esc(b.titulo_original)}</span>. Título em português: tradução nossa.` : ''}</p><button type="button" class="es-int" data-f="inteiro">${b.inteiro.g ? 'Ler inteiro, grátis' : 'Onde achar inteiro'}</button></div></header>
            <nav class="es-ps" aria-label="Partes">${P.map(([k, n], i) => `<button type="button" data-passo="${i}"><i></i>${n}</button>`).join('')}</nav><div class="es-corpo" id="es-corpo"></div>
            <footer class="es-pe"><button type="button" data-f="ant">‹ Voltar</button><button type="button" class="es-seg" data-f="seg"></button></footer></article>`;
        passo(ES.k, true);
    }
    // 4.3.1: caminho para o texto inteiro e o PDF da própria pessoa, que fica só neste aparelho (IndexedDB)
    const cofre = (modo, f) => new Promise((ok, no) => { let q; try { q = indexedDB.open('almizan_estante_pdf', 1); } catch (e) { no(e); return; } q.onupgradeneeded = () => q.result.createObjectStore('pdf'); q.onerror = () => no(q.error); q.onsuccess = () => { const db = q.result, t = db.transaction('pdf', modo), r = f(t.objectStore('pdf')); t.oncomplete = () => { db.close(); ok(r.result); }; t.onerror = t.onabort = () => { db.close(); no(t.error); }; }; });
    function inteiro(b) {
        const o = b.inteiro, a = (u, t) => `<a class="es-bt" href="${safeUrl(u)}" target="_blank" rel="noopener noreferrer">${esc(t)} ↗</a>`;
        cofre('readonly', s => s.get(b.id)).then(v => { if (v && ES.a === b) temPdf(v); }).catch(() => {});
        return `<section class="es-todo"><h2>O texto inteiro${o.g ? ' <span>grátis</span>' : ''}</h2><p>${tx(o.t)}</p><div class="es-ac">${a(o.u, o.b)}${o.u2 ? a(o.u2, o.b2) : ''}</div><p>Já tem o PDF? Guarde aqui e abra direto da estante. Ele fica só neste aparelho e não entra no backup.</p><div class="es-ac" id="es-pdf"><label class="es-arq">Escolher meu PDF<input type="file" accept="application/pdf,.pdf" data-pdf></label></div><p id="es-pdf-av" role="status"></p></section>`;
    }
    function temPdf(f) { const p = $('#es-pdf'); if (!p) return; if (ES.url) URL.revokeObjectURL(ES.url); ES.url = URL.createObjectURL(f); p.innerHTML = `<a class="es-bt" href="${ES.url}" target="_blank" rel="noopener">Abrir meu PDF</a><button type="button" class="es-arq" data-f="tiraPdf">Tirar daqui</button>`; }
    function poePdf(i) {
        const f = i.files[0], b = ES.a, av = t => { const p = $('#es-pdf-av'); if (p) p.textContent = t; }; if (!f) return;
        f.slice(0, 1024).text().then(c => { if (!c.includes('%PDF')) { av('Esse arquivo não é um PDF.'); i.value = ''; return; } av('Guardando…'); return cofre('readwrite', s => s.put(new Blob([f], { type: 'application/pdf' }), b.id)).then(() => cofre('readonly', s => s.get(b.id))).then(v => { if (ES.a !== b) return; temPdf(v); av('Guardado neste aparelho.'); }); }).catch(() => av('Não coube ou o navegador não deixou guardar. O PDF continua na sua pasta.'));
    }
    function tiraPdf() { const b = ES.a; cofre('readwrite', s => s.delete(b.id)).then(() => { if (ES.a === b) passo(ES.k, true); }).catch(() => {}); }
    function limpa() { if (ES.cena && ES.cena.fim) try { ES.cena.fim(); } catch (e) {} ES.cena = null; }
    function passo(k, ja) {
        const b = ES.a, P = passosDe(b); if (k < 0) return; if (k >= P.length) { sai(); return; }
        const vai = k >= ES.k ? 1 : -1; ES.k = k; ES.i = 0; const [q] = P[k]; limpa(); doLivro(b.id, o => { o.p = q; if (!o.v.includes(q)) o.v.push(q); });
        const v = doLivro(b.id).v; $$('.es-ps button').forEach((x, i) => { x.classList.toggle('is-ja', v.includes(P[i][0])); i === k ? x.setAttribute('aria-current', 'step') : x.removeAttribute('aria-current'); });
        const at = $('.es-ps [aria-current]'); if (at) at.parentElement.scrollTo({ left: at.offsetLeft - at.parentElement.offsetWidth / 2 + at.offsetWidth / 2, behavior: ja || parado() ? 'auto' : 'smooth' });
        const c = $('#es-corpo'); c.className = 'es-corpo p-' + q; PARTE[q](c, b); entra(c.children, { x: 26 * vai });
        $('.es-pe [data-f=ant]').disabled = k === 0; $('.es-seg').textContent = k === P.length - 1 ? 'Fechar o livro' : P[k + 1][1] + ' ›';
        if (!ja) { const t = $('.es-ps').getBoundingClientRect().top + scrollY - 90; if (scrollY > t) scrollTo({ top: t, behavior: parado() ? 'auto' : 'smooth' }); }
    }
    const PARTE = {
        antes(c, b) {
            const s = doLivro(b.id);
            c.innerHTML = `<div class="es-q"><p class="es-gde">${tx(b.pergunta_antes)}</p><label for="es-palp">Chute antes de ver. Errar aqui ajuda a lembrar depois.</label><textarea id="es-palp" rows="3" maxlength="800">${esc(s.palpite || '')}</textarea><button type="button" class="es-bt" data-f="mostra">Ver a resposta do livro</button></div><div class="es-res" id="es-res"${s.palpite ? '' : ' hidden'}><h2>Em uma frase</h2><p class="es-gde2">${tx(b.em_uma_frase)}</p><div class="es-pal"><h3>E a Palestina nisso?</h3><p>${tx(b.ponte_palestina)}</p></div>${cx('Quem escreveu', `<p>${tx(b.quem_e)}</p>`)}${cx('A pergunta do livro', `<p>${tx(b.pergunta)}</p>`)}</div>`;
        },
        cena(c, b) {
            c.innerHTML = `<div class="es-cena"><div class="es-palco" id="es-palco"></div><div class="es-leg"><div id="es-ct" aria-live="polite"></div><div class="es-cn"><button type="button" data-cena="-1" aria-label="Cena anterior">‹</button><span class="es-pts">${b.cena.map(() => '<i></i>').join('')}</span><button type="button" data-cena="1" aria-label="Próxima cena">›</button></div></div></div><small class="es-nota">${tx(b.cena_nota || 'Desenho nosso, esquema. O que é número traz a página do livro.')}</small>`;
            const C = (window.ES_CENAS || {})[b.id]; if (C) try { ES.cena = C($('#es-palco'), b, { parado, esc, tx, $, $$ }); } catch (e) { console.error('estante', b.id, e); } cena(0, true);
        },
        ideias(c, b) { c.innerHTML = `<div class="es-id" id="es-id" tabindex="0" role="group" aria-label="Ideias, role para o lado">${b.ideias.map((d, i) => `<article class="es-ic" data-i="${i}"><span class="es-n" aria-hidden="true">${i + 1}</span><h2>${tx(d.titulo)}</h2><p>${tx(d.explica)} ${pg(d.pag)}</p>${d.exemplo ? `<div class="es-ex"><b>No livro</b><p>${tx(d.exemplo)}</p></div>` : ''}</article>`).join('')}</div><div class="es-cn"><button type="button" data-ideia="-1" aria-label="Ideia anterior">‹</button><span class="es-pts">${b.ideias.map(() => '<i></i>').join('')}</span><button type="button" data-ideia="1" aria-label="Próxima ideia">›</button></div>`;
            const l = $('#es-id'), m = () => { const n = Math.round(l.scrollLeft / Math.max(1, l.firstElementChild.offsetWidth + 16)); $$('.p-ideias .es-pts i').forEach((x, i) => x.classList.toggle('is-ja', i <= n)); $('[data-ideia="-1"]').disabled = l.scrollLeft < 8; $('[data-ideia="1"]').disabled = l.scrollLeft + l.clientWidth > l.scrollWidth - 8; }; l.addEventListener('scroll', m, { passive: true }); requestAnimationFrame(m); },
        numeros(c, b) {
            c.innerHTML = `${b.serie ? `<section class="es-gf"><h2>${tx(b.serie.titulo)}</h2><div id="es-gf"></div><p class="es-lei" id="es-lei" aria-live="polite"></p><small class="es-nota">${tx(b.serie.fonte)} ${pg(b.serie.pag)}</small>${b.serie.cuidado ? cx('Cuidado com estes números', `<p>${tx(b.serie.cuidado)}</p>`) : ''}${cx('Ver a tabela', tabela(b.serie))}</section>` : ''}<div class="es-nums">${(b.numeros || []).map(n => `<div><b>${tx(n.valor)}</b><p>${tx(n.o_que)}</p><small>${esc(String(n.ano || ''))}${n.ano ? ', ' : ''}p. ${esc(String(n.pag))}</small></div>`).join('')}</div>`;
            if (b.serie) grafico(b.serie, b.cor);
        },
        palavras(c, b) { c.innerHTML = `<p class="es-in">Tente explicar cada palavra em voz alta. Depois vire.</p><div class="es-fl">${b.conceitos.map((q, i) => `<button type="button" class="es-vr" aria-pressed="false"><span class="fr"><b>${tx(q.termo)}</b>${q.original && q.original.toLowerCase() !== q.termo.toLowerCase() ? `<small lang="${b.lingua || 'en'}">${esc(q.original)}</small>` : ''}</span><span class="ve"><span>${tx(q.explica)}</span><small>p. ${esc(String(q.pag))}</small></span></button>`).join('')}</div>${b.arabe && b.arabe.length ? `<h2>Em árabe</h2><ul class="es-ar">${b.arabe.map(a => `<li><b lang="ar" dir="rtl">${esc(a.ar)}</b><i>${esc(a.tr)}</i><span>${tx(a.pt)}</span></li>`).join('')}</ul>` : ''}`; },
        debate(c, b) { c.innerHTML = `<div class="es-crs">${b.criticas.map(q => `<blockquote><p>${tx(q.diz)}</p><footer>${lk(q.url, esc(q.quem))}${q.fonte ? `, ${esc(q.fonte)}` : ''}</footer></blockquote>`).join('')}</div>${cx('O que o texto não vê ou ficou velho', `<p>${tx(b.limites)}</p>`, true)}${(b.atualizacao || []).length ? cx('O que mudou depois do livro', `<ul class="es-li">${b.atualizacao.map(q => `<li>${tx(q.o_que)} <small>${lk(q.url, esc(q.fonte))}, ${esc(String(q.data))}</small></li>`).join('')}</ul>`) : ''}${cx('E a crítica do valor?', `<p>${tx(b.ponte_valor)}</p>`)}${cx('Fáceis de confundir', `<ul class="es-li">${b.confusoes.map(x => `<li>${tx(x)}</li>`).join('')}</ul>`)}${(b.linha_do_tempo || []).length ? cx('Linha do tempo do livro', `<ol class="es-lt">${b.linha_do_tempo.map(x => `<li><b>${esc(String(x.ano))}</b><span>${tx(x.o_que)} ${pg(x.pag)}</span></li>`).join('')}</ol>`) : ''}${(b.nao_confirmado || []).length ? cx('O que não conseguimos conferir', `<ul class="es-li">${b.nao_confirmado.map(x => `<li>${tx(x)}</li>`).join('')}</ul>`) : ''}`; },
        teste(c, b) { const s = doLivro(b.id); c.innerHTML = `<p class="es-in">Responda de cabeça, sem voltar atrás. É a parte que mais fixa.</p>${b.perguntas_depois.map((q, i) => `<section class="es-tq" data-q="${i}"><h2>${tx(q.p)}</h2><textarea rows="3" aria-label="Sua resposta" data-resp="${i}">${esc(String(s.t[i] || ''))}</textarea><button type="button" class="es-bt" data-conf="${i}">Conferir</button><div class="es-tr" hidden><p>${tx(q.r)} ${pg(q.pag)}</p><div class="es-op" role="group" aria-label="Como foi">${['Não lembrei', 'Quase', 'Lembrei'].map((n, v) => `<button type="button" data-nota="${i}:${v}" aria-pressed="${s.r[i] === v}">${n}</button>`).join('')}</div></div></section>`).join('')}<button type="button" class="es-bt" data-f="cartoes">Virar cartões de revisão</button>`; },
        ler(c, b) { c.innerHTML = `${inteiro(b)}<h2>Por onde começar no livro</h2><ol class="es-rot">${b.por_onde_ler.map(p => `<li><b>${tx(p.parte)} ${pg(p.pag)}</b><span>${tx(p.por_que)}</span></li>`).join('')}</ol>${b.citacao ? `<blockquote class="es-cit"><p lang="${b.lingua || 'en'}">“${esc(b.citacao.original)}”</p>${b.citacao.traducao ? `<p>${tx(b.citacao.traducao)}</p>` : ''}<footer>${esc(b.sobrenome)}, ${b.ano}, p. ${esc(String(b.citacao.pag))}${b.citacao.traducao ? '. Tradução nossa.' : ''}${b.citacao.nota ? ` ${tx(b.citacao.nota)}` : ''}</footer></blockquote>` : ''}<h2>Para citar</h2><p class="es-abnt" id="es-abnt">${tx(b.abnt)}</p><div class="es-ac"><button type="button" class="es-bt" data-f="copia">Copiar referência</button><button type="button" class="es-bt" data-f="grim">Guardar a ficha no grimório</button></div><small class="es-nota">${b.aviso_pag ? tx(b.aviso_pag) : 'As páginas são as impressas da edição que lemos. Confira na sua antes de citar.'}</small>`; }
    };
    function cena(d, ja) {
        const b = ES.a, n = b.cena.length, k = Math.max(0, Math.min(n - 1, ES.i + d)); if (k === ES.i && !ja) return; ES.i = k; const s = b.cena[k], t = $('#es-ct');
        t.innerHTML = `<h2>${tx(s.t)}</h2><p>${tx(s.p)} ${pg(s.pag)}</p>${s.faz ? `<p class="es-faz">${tx(s.faz)}</p>` : ''}`; entra(t.children, { x: 20 * (d || 1) });
        $$('.p-cena .es-pts i').forEach((x, i) => x.classList.toggle('is-ja', i <= k)); $('[data-cena="-1"]').disabled = !k; $('[data-cena="1"]').disabled = k === n - 1;
        if (ES.cena && ES.cena.passo) try { ES.cena.passo(k, !!ja); } catch (e) { console.error('estante', b.id, k, e); }
    }
    // ---------- gráfico de barras ou linhas, com dedo, mouse e teclado ----------
    const num = (v, u) => v === null || v === undefined ? 'sem dado' : (Math.abs(v) >= 10000 ? Math.round(v) : v).toLocaleString('pt-BR') + (u ? (u === '%' ? '%' : ' ' + u) : '');
    const tabela = s => `<div class="es-tw"><table><thead><tr><th>${esc(s.eixo || 'Ano')}</th>${s.series.map(x => `<th>${esc(x.nome)}</th>`).join('')}</tr></thead><tbody>${s.x.map((a, i) => `<tr><th>${esc(String(a))}</th>${s.series.map(q => `<td>${num(q.v[i], s.unidade)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
    const CORES = ['var(--gold-alchemy)', 'var(--pixie-pink)', 'var(--acid-lime)', 'var(--witch-purple)'];
    function deitado(s) {
        const el = $('#es-gf'), q = s.series[0], mx = Math.max(...q.v); el.innerHTML = `<div class="es-dt" role="group" aria-label="${esc(s.titulo)}">${s.x.map((n, i) => `<button type="button" data-dt="${i}"><span>${esc(n)}</span><i style="--v:${q.v[i] / mx}"></i><b>${num(q.v[i], '%')}</b></button>`).join('')}</div>`;
        const vai = i => { $$('.es-dt button', el).forEach((b, k) => b.classList.toggle('is-on', k === i)); $('#es-lei').innerHTML = `<b>${num(q.v[i], '%')}</b> ${esc(s.x[i])}${s.notas && s.notas[i] ? `. ${tx(s.notas[i])}` : ''}`; }; $$('.es-dt button', el).forEach((b, i) => { b.addEventListener('click', () => vai(i)); b.addEventListener('pointerenter', () => vai(i)); }); vai(0);
        if (!parado()) $$('.es-dt i', el).forEach((b, i) => b.animate([{ transform: 'scaleX(0)' }, { transform: `scaleX(${q.v[i] / mx})` }], { duration: 700, delay: i * 45, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' }));
    }
    function grafico(s) {
        if (s.deitado) { deitado(s); return; }
        const el = $('#es-gf'), W = Math.max(300, el.clientWidth), H = Math.min(340, W * .62), m = { l: 10, r: 10, t: 14, b: 30 }, n = s.x.length, mx = Math.max(...s.series.flatMap(q => q.v.filter(v => v !== null))) * 1.08, barra = s.tipo !== 'linha', passoX = (W - m.l - m.r) / n, X = i => m.l + passoX * (i + .5), Y = v => H - m.b - v / mx * (H - m.t - m.b); let g = '';
        for (let k = 1; k <= 3; k++) { const p = Math.pow(10, Math.floor(Math.log10(mx / 3))), v = Math.ceil(mx / 3 / p) * p * k; if (v < mx) g += `<line class="gr" x1="${m.l}" x2="${W - m.r}" y1="${Y(v)}" y2="${Y(v)}"/><text class="ey" x="${m.l}" y="${Y(v) - 4}">${num(v)}</text>`; }
        s.series.forEach((q, j) => { if (barra) { const w = Math.min(46, passoX * .78 / s.series.length); q.v.forEach((v, i) => { if (v === null) return; const x = X(i) - w * s.series.length / 2 + j * w; g += `<rect class="ba" data-i="${i}" x="${x + 1}" y="${Y(v)}" width="${w - 2}" height="${H - m.b - Y(v)}" rx="3" style="fill:${CORES[j]}"/>`; }); } else { let d = '', on = false; q.v.forEach((v, i) => { if (v === null) { on = false; return; } d += `${on ? 'L' : 'M'}${X(i)} ${Y(v)}`; on = true; }); g += `<path class="li" pathLength="1" d="${d}" style="stroke:${CORES[j]}"/>${q.v.map((v, i) => v === null ? '' : `<circle class="po" data-i="${i}" cx="${X(i)}" cy="${Y(v)}" r="4" style="fill:${CORES[j]}"/>`).join('')}`; } });
        const cada = Math.ceil(46 / passoX); s.x.forEach((a, i) => { if (i % cada === 0) g += `<text class="ex" x="${X(i)}" y="${H - 8}">${esc(String(a))}</text>`; });
        el.innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="slider" tabindex="0" aria-label="${esc(s.titulo)}" aria-valuemin="0" aria-valuemax="${n - 1}"><line class="cu" y1="${m.t}" y2="${H - m.b}"/>${g}</svg>${s.series.length > 1 ? `<ul class="es-lg">${s.series.map((q, j) => `<li><i style="background:${CORES[j]}"></i>${esc(q.nome)}</li>`).join('')}</ul>` : ''}`;
        const sv = $('svg', el); let at = -1; const vai = i => { i = Math.max(0, Math.min(n - 1, i)); if (i === at) return; at = i; $('.cu', sv).setAttribute('x1', X(i)); $('.cu', sv).setAttribute('x2', X(i)); $$('[data-i]', sv).forEach(e => e.classList.toggle('is-on', +e.dataset.i === i)); const t = `<b>${esc(String(s.x[i]))}</b> ${s.series.map(q => `${s.series.length > 1 ? esc(q.nome) + ': ' : ''}${num(q.v[i], s.unidade)}`).join(' · ').replace(/ · /g, '; ')}${s.notas && s.notas[i] ? `. ${tx(s.notas[i])}` : ''}`; $('#es-lei').innerHTML = t; sv.setAttribute('aria-valuenow', i); sv.setAttribute('aria-valuetext', $('#es-lei').textContent); };
        const px = e => { const r = sv.getBoundingClientRect(); vai(Math.floor(((e.clientX - r.left) / r.width * W - m.l) / passoX)); }; sv.addEventListener('pointermove', px); sv.addEventListener('pointerdown', px); sv.addEventListener('keydown', e => { const k = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1, Home: -at, End: n - 1 - at }[e.key]; if (k) { e.preventDefault(); vai(at + k); } }); vai(s.foco === undefined ? n - 1 : s.foco);
        if (!parado()) { $$('.ba', sv).forEach((r, i) => { r.style.transformOrigin = `0 ${H - m.b}px`; r.animate([{ transform: 'scaleY(0)' }, { transform: 'none' }], { duration: 640, delay: +r.dataset.i * 40, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' }); }); $$('.li', sv).forEach(p => p.animate([{ strokeDasharray: '0 1' }, { strokeDasharray: '1 0' }], { duration: 1200, easing: 'ease-out', fill: 'backwards' })); }
    }

    // ---------- guardar ----------
    const limpo = t => String(t || '').replace(/\*/g, '').replace(/\s+/g, ' ').trim();
    function poeGrim(titulo, corpo, bt) { const n = document.getElementById('grimoire-notes'); if (!n) return; const cab = `=== ${titulo} ===`, at = n.value.indexOf(cab); if (at >= 0) { if (n.value.includes(cab + '\n' + corpo)) { bt.textContent = 'Já está no grimório'; return; } let k = 2, t = `${titulo} (${k})`; while (n.value.includes(`=== ${t} ===`)) { if (n.value.includes(`=== ${t} ===\n${corpo}`)) { bt.textContent = 'Já está no grimório'; return; } t = `${titulo} (${++k})`; } n.value += `\n\n=== ${t} ===\n${corpo}\n`; saveGrimoireNotes(); bt.textContent = 'Versão nova guardada'; return; } n.value += `\n\n=== ${titulo} ===\n${corpo}\n`; saveGrimoireNotes(); bt.textContent = 'Guardado no grimório'; }
    function ficha(bt) { const b = ES.a, s = doLivro(b.id); poeGrim(`${b.sobrenome}: ${b.titulo_pt}`, `• ABNT: ${limpo(b.abnt)}\n• Em uma frase: ${limpo(b.em_uma_frase)}\n${b.ideias.map(i => `• ${limpo(i.titulo)}: ${limpo(i.explica)} (p. ${i.pag})`).join('\n')}\n• Limites: ${limpo(b.limites)}${s.palpite ? `\n• Meu chute antes de ler: ${limpo(s.palpite)}` : ''}\n#${b.sobrenome.toLowerCase().normalize('NFD').replace(/[^a-z]/g, '')} #estante`, bt); }
    function cartoes(bt) { const b = ES.a; let n = 0; const tem = typeof srsData === 'function' ? new Set(srsData().err.map(e => e.f)) : new Set(); b.perguntas_depois.forEach(q => { if (tem.has(limpo(q.p).slice(0, 400))) return; if (typeof srsAddErr === 'function' && srsAddErr(limpo(q.p), limpo(q.r) + ` (${b.sobrenome}, p. ${q.pag})`, 'Estante: ' + b.curto)) n++; }); bt.textContent = n ? `${n} ${n === 1 ? 'cartão novo' : 'cartões novos'} na revisão` : 'Já estão na revisão'; }
    let saindo = 0; function sai() { if (Date.now() - saindo < 700) return; saindo = Date.now(); if (ES.a && history.state && history.state.es === ES.a.id && ES.hist === ES.a.id) { ES.hist = null; history.back(); } else fecha(); }
    function fecha(quieto) { if (!ES.a) return; const id = ES.a.id; limpa(); ES.a = null; if (quieto === true) { inicio(); return; } troca(() => { inicio(); scrollTo({ top: ES.volta || 0, behavior: 'instant' }); }).then(() => { const b = $(`.es-lv[data-abre="${id}"]`); if (b) b.focus({ preventScroll: true }); }); }

    function liga() {
        const s = sec();
        s.addEventListener('click', e => {
            const x = e.target.closest('button'); if (!x) return; const D = x.dataset;
            if (D.abre) abre(D.abre, x); else if (D.passo) passo(+D.passo); else if (D.cena) cena(+D.cena); else if (D.duelo) duelo(+D.duelo); else if (D.fundo) fundo(D.fundo);
            else if (D.ideia) { const l = $('#es-id'); l.scrollBy({ left: +D.ideia * (l.firstElementChild.offsetWidth + 16), behavior: parado() ? 'auto' : 'smooth' }); }
            else if (D.marco) { $('#es-evt').innerHTML = tx(x.textContent + ': ' + D.marco); $$('.es-ev button').forEach(b => b.classList.toggle('is-on', b === x)); }
            else if (x.classList.contains('es-vr')) x.setAttribute('aria-pressed', x.getAttribute('aria-pressed') !== 'true');
            else if (D.conf) { const q = x.closest('.es-tq'), r = $('.es-tr', q); r.hidden = false; x.hidden = true; entra(r.children); }
            else if (D.nota) { const [i, v] = D.nota.split(':').map(Number); doLivro(ES.a.id, o => { o.r[i] = v; }); $$('button', x.parentElement).forEach(b => b.setAttribute('aria-pressed', b === x)); }
            else if (D.dueloG && !limpo($('#es-du-t').value)) { x.textContent = 'Escreva uma frase antes'; $('#es-du-t').focus(); setTimeout(() => { x.textContent = 'Guardar no grimório'; }, 2200); } else if (D.dueloG) { const d = ES.d.duelos[+D.dueloG]; poeGrim('Lado a lado: ' + limpo(d.pergunta), [d.a, d.b].map(l => `• ${l.nome}: ${l.pontos.map(p => limpo(p.t) + (p.pag ? ` (p. ${p.pag})` : '')).join(' ')}`).join('\n') + `\n• O que está em jogo: ${limpo(d.jogo)}\n• O que eu acho: ${limpo($('#es-du-t').value)}\n#estante`, x); }
            else if (D.perg) poeGrim('Pergunta de pesquisa: ' + limpo(D.perg).slice(0, 90), `${limpo(D.perg)}\n• O que já sei: \n• Onde procurar: \n#pesquisa #estante`, x);
            else ({ sai, tiraPdf, inteiro: () => { passo(passosDe(ES.a).findIndex(p => p[0] === 'ler')); const t = $('.es-todo'); if (t) t.scrollIntoView({ block: 'center', behavior: parado() ? 'auto' : 'smooth' }); }, ant: () => passo(ES.k - 1), seg: () => passo(ES.k + 1), mostra: () => { const r = $('#es-res'); r.hidden = false; entra(r.children); r.scrollIntoView({ block: 'nearest', behavior: parado() ? 'auto' : 'smooth' }); }, grim: () => ficha(x), cartoes: () => cartoes(x), copia: () => { const t = $('#es-abnt').textContent; if (navigator.clipboard) navigator.clipboard.writeText(t).then(() => { x.textContent = 'Copiada'; }, () => { x.textContent = 'Não deu para copiar'; }); } }[D.f] || (() => {}))();
        });
        s.addEventListener('change', e => { if (e.target.dataset.pdf !== undefined) poePdf(e.target); });
        s.addEventListener('input', e => { const t = e.target; if (t.id === 'es-palp') doLivro(ES.a.id, o => { o.palpite = t.value; }); else if (t.dataset.resp) doLivro(ES.a.id, o => { o.t[t.dataset.resp] = t.value.slice(0, 2000); }); else if (t.dataset.du) { const g = $('[data-duelo-g]'); if (g) g.textContent = 'Guardar no grimório'; const v = ler(); if (!v.d || typeof v.d !== 'object') v.d = {}; v.d[t.dataset.du] = t.value; SafeStorage.set(CH, JSON.stringify(v)); } });
        addEventListener('popstate', () => { ES.hist = null; if (ES.a && !(history.state && history.state.es === ES.a.id)) fecha(!sec().classList.contains('active')); });
        let w = innerWidth, q = 0; addEventListener('resize', () => { if (innerWidth === w) return; w = innerWidth; clearTimeout(q); q = setTimeout(() => { if (ES.a && ES.a.serie && $('#es-gf')) grafico(ES.a.serie); }, 200); }, { passive: true });
    }
    let indo = null; window.ESTANTE = ES;
    window.estanteInit = function () {
        if (ES.d) return Promise.resolve(); if (indo) return indo;
        const corta = new AbortController(), tl = setTimeout(() => corta.abort(), 20000); indo = fetch('data/estante.json?v=' + encodeURIComponent(APP_VERSION.replace(/-.*/, '')), { signal: corta.signal }).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); }).then(j => { clearTimeout(tl); if (!j || !Array.isArray(j.livros)) throw new Error('formato'); ES.d = j; if (history.state && history.state.es) try { history.replaceState(null, ''); } catch (e) {} liga(); inicio(); }).catch(e => { clearTimeout(tl); indo = null; console.warn('estante', e); sec().innerHTML = '<p class="es-dica">A estante não chegou. <button type="button" class="nv-btn" onclick="estanteArmar()">Tentar de novo</button></p>'; });
        return indo;
    };
    window.estanteAbre = id => estanteInit().then(() => abre(id));
})();
