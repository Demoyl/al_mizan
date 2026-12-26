/* Al-Mizan novo 5.0: menu das 16 abas em 6 grupos. Os botões das abas são os mesmos de antes; aqui só se escolhe quais aparecem.
   Quem prefere a fila antiga liga "Menu em uma fila só" em Ajustes, Aparência. */
(function () {
    'use strict';
    const G = [['inicio', 'Início', ['hoje', 'biblioteca']], ['lugar', 'Lugar', ['mapa', 'territorio']], ['mundo', 'Mundo', ['timemachine', 'economia', 'capital', 'clemesha']], ['ideias', 'Ideias', ['filosofia', 'estante', 'livros']], ['cultura', 'Cultura', ['arabe', 'artes', 'cozinha']], ['planeta', 'Planeta', ['clima', 'antartida']]];
    const aba = k => document.getElementById('tabbtn-' + k), viva = k => { const b = aba(k); return b && !b.hidden; }, ult = {}; let nav, gr, aberto = '';
    const doGrupo = k => (G.find(g => g[2].includes(k)) || G[0])[0], ativa = () => { const b = nav.querySelector('.atlas-tab.is-active'); return b ? b.id.slice(7) : 'hoje'; };
    const fila = () => typeof appSettings !== 'undefined' && !!appSettings.menuFila;
    function pinta() {
        const k = ativa(); aberto = doGrupo(k); ult[aberto] = k;
        const f = fila(); document.body.classList.toggle('menu-fila', f); gr.hidden = f;
        G.forEach(([id, , L]) => {
            const b = gr.querySelector(`[data-g="${id}"]`), on = id === aberto, novo = !on && L.some(x => viva(x) && aba(x).querySelector('.new-pill, .clem-dot'));
            b.hidden = !L.some(viva); b.classList.toggle('is-on', on); b.classList.toggle('tem-novo', novo); on ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current');
            b.querySelector('.mg-n').textContent = novo ? ' (tem novidade)' : '';
            L.forEach(x => { const t = aba(x); if (t) t.classList.toggle('fora-grupo', !f && !on); });
        });
        requestAnimationFrame(() => { if (typeof motionInk === 'function') motionInk(); nav.dispatchEvent(new Event('scroll')); });
    }
    function monta() {
        nav = document.querySelector('.nav-scroll'); if (!nav || gr) return;
        gr = document.createElement('div'); gr.className = 'mg-gr'; gr.setAttribute('role', 'group'); gr.setAttribute('aria-label', 'Grupos de abas');
        gr.innerHTML = G.map(([id, n, L]) => `<button type="button" data-g="${id}" title="${L.map(x => aba(x) ? aba(x).textContent.trim() : '').join(', ')}">${n}<span class="mg-n so-leitor"></span></button>`).join('');
        const w = nav.closest('.nav-wrap') || nav; w.parentNode.insertBefore(gr, w);
        gr.addEventListener('click', e => { const b = e.target.closest('[data-g]'); if (!b) return; const g = G.find(x => x[0] === b.dataset.g), k = [ult[g[0]], ...g[2]].find(x => x && viva(x)); if (k) switchTab(k); });
        gr.addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d) return; const B = [...gr.children].filter(x => !x.hidden), i = B.indexOf(document.activeElement); if (i < 0) return; e.preventDefault(); B[(i + d + B.length) % B.length].focus(); });
        let raf = 0; new MutationObserver(() => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; pinta(); }); }).observe(nav, { subtree: true, childList: true, attributes: true, attributeFilter: ['aria-current', 'hidden'] });
        pinta(); document.body.classList.remove('menu-vem');
    }
    window.menuPinta = () => { if (gr) pinta(); };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => setTimeout(monta, 30)); else setTimeout(monta, 30);
})();
