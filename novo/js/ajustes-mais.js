/* Al-Mizan 4.1.0: mais ajustes. Uma linha por ajuste em MAIS; o painel, a aplicação e o padrão saem daqui.
   Usa appSettings, saveSetting, setVisualTheme, prefTheme (territorio-noticias-ajustes.js e estudo-backup.js). */
(function () {
    'use strict';
    const R = document.documentElement, B = document.body, S = () => appSettings, on = (c, v) => B.classList.toggle(c, !!v);
    const CLAROS = ['calcario', 'areia', 'light'], hora = () => new Date().getHours(), noite = () => hora() >= 18 || hora() < 6;
    const MAIS = [
        ['aparencia', 'autoTheme', 'Tema que muda sozinho', 'Claro durante o dia e escuro à noite. Escolher um tema à mão desliga.', 'sel', [['', 'Não'], ['hora', 'Pela hora'], ['aparelho', 'Pelo aparelho']]],
        ['aparencia', 'luzQuente', 'Luz quente', 'Puxa a tela para o amarelo, mais macia no escuro.', 'sel', [['', 'Desligada'], ['noite', 'Das 18h às 6h'], ['sempre', 'Sempre']]],
        ['aparencia', 'brilho', 'Escurecer a tela', 'Abaixa mais do que o mínimo do aparelho.', 'reg', [0, 60, 5, 0, v => (v ? v + '%' : 'não')]],
        ['aparencia', 'menuFila', 'Menu em uma fila só', 'As 16 abas lado a lado, como era antes dos grupos.', 'sw'],
        ['aparencia', 'textoForte', 'Texto cinza mais forte', 'Legendas e notas ficam quase da cor do texto principal.', 'sw'],
        ['leitura', 'arZoom', 'Tamanho do árabe', 'Só as palavras árabes crescem.', 'reg', [100, 140, 5, 100, v => v + '%']],
        ['leitura', 'colunaEstreita', 'Coluna estreita', 'Linhas curtas, mais fáceis de seguir no computador.', 'sw'],
        ['leitura', 'tituloLimpo', 'Títulos sem serifa', '', 'sw'],
        ['leitura', 'regua', 'Régua de leitura', 'Uma faixa clara segue o dedo ou o mouse; o resto escurece.', 'sw'],
        ['leitura', 'cabecaSome', 'Esconder o menu ao descer', 'Volta quando você rola para cima.', 'sw'],
        ['leitura', 'caixasAbertas', 'Caixas já abertas', '"Saber mais" e as outras caixas aparecem abertas.', 'sw'],
        ['estudo', 'sons', 'Som ao responder', 'Um toque para acerto, outro para erro.', 'sw'],
        ['estudo', 'vibra', 'Vibrar ao responder', 'Só em celular que permite.', 'sw'],
        ['estudo', 'pausa', 'Lembrete de pausa', 'Conta só o tempo com o site na tela.', 'sel', [['', 'Não'], ['20', 'A cada 20 min'], ['30', 'A cada 30 min'], ['45', 'A cada 45 min']]],
        ['estudo', 'telaAcesa', 'Manter a tela acesa', 'Boa para ler ou cozinhar. Gasta mais bateria.', 'sw'],
        ['dados', 'poupaDados', 'Economizar internet', 'Não busca sozinho as fotos das notícias e os cartazes dos filmes, nem baixa os áudios para usar sem internet.', 'sw']
    ];
    const linha = ([, k, t, d, tipo, o]) => `<div class="pref-row"><div><b>${t}</b>${d ? `<small>${d}</small>` : ''}</div>${tipo === 'sw' ? `<label class="pref-sw"><input type="checkbox" data-mais="${k}" aria-label="${t}"><span></span></label>` : tipo === 'sel' ? `<select data-mais="${k}" aria-label="${t}">${o.map(([v, n]) => `<option value="${v}">${n}</option>`).join('')}</select>` : `<div><input type="range" data-mais="${k}" min="${o[0]}" max="${o[1]}" step="${o[2]}" aria-label="${t}"><output></output></div>`}</div>`;
    const CABECA = { aparencia: 'Luz e cor', leitura: 'Conforto', estudo: 'Ritmo', dados: 'Internet' };
    const some = () => (Array.isArray(S().abasFora) ? S().abasFora : []);

    function painel() {
        Object.keys(CABECA).forEach(sec => { const p = document.getElementById('pref-' + sec); if (!p || p._mais) return; p._mais = true; const h = `<h4>${CABECA[sec]}</h4>` + MAIS.filter(m => m[0] === sec).map(linha).join('') + (sec === 'aparencia' ? `<h4>Abas no menu</h4><p class="mais-nota">Toque para esconder o que você não usa. Nada é apagado.</p><div id="mais-abas"></div>` : ''); const d = document.createElement('div'); d.className = 'mais-bloco'; d.innerHTML = h; p.appendChild(d); });
        document.querySelectorAll('[data-mais]').forEach(e => { const m = MAIS.find(x => x[1] === e.dataset.mais), v = S()[m[1]]; if (e.type === 'checkbox') e.checked = !!v; else if (e.type === 'range') { e.value = v || m[5][3]; e.nextElementSibling.textContent = m[5][4](+e.value); } else e.value = v || ''; });
        const a = document.getElementById('mais-abas'); if (a) a.innerHTML = PREF_TABS.filter(t => t[0] !== 'hoje').map(([k, n]) => `<button type="button" data-aba="${k}" aria-pressed="${!some().includes(k)}">${n}</button>`).join('');
    }
    document.addEventListener('input', e => { const k = e.target.dataset && e.target.dataset.mais; if (!k) return; const v = e.target.type === 'checkbox' ? e.target.checked : e.target.type === 'range' ? +e.target.value : e.target.value; if (k === 'autoTheme') { const t = S().theme || 'default'; if (v && !S().autoTheme) { saveSetting('temaAntes', t); saveSetting(CLAROS.includes(t) ? 'temaClaro' : 'temaEscuro', t); } if (!v && S().temaAntes) setVisualTheme(S().temaAntes, true); } saveSetting(k, v); aplica(k); painel(); });
    document.addEventListener('click', e => {
        const b = e.target.closest && e.target.closest('[data-aba]'); if (b) { const f = new Set(some()); f.has(b.dataset.aba) ? f.delete(b.dataset.aba) : f.add(b.dataset.aba); saveSetting('abasFora', [...f]); abas(); painel(); const n = document.querySelector(`[data-aba="${b.dataset.aba}"]`); if (n) n.focus(); return; }
        if (e.target.closest && e.target.closest('.pref-theme') && S().autoTheme) { saveSetting('autoTheme', ''); painel(); }
    });
    function abas() { const f = some(); PREF_TABS.forEach(([k]) => { const b = document.getElementById('tabbtn-' + k); if (b) b.hidden = f.includes(k); }); }

    // ---------- tema pela hora ----------
    const claro = matchMedia('(prefers-color-scheme: light)');
    function tema() { const a = S().autoTheme; if (!a) return; const quer = (a === 'hora' ? !noite() : claro.matches) ? (S().temaClaro || 'calcario') : (S().temaEscuro || 'default'); if ((S().theme || 'default') !== quer) setVisualTheme(quer, true); }
    claro.addEventListener('change', tema);

    // ---------- luz quente e brilho: um véu por cima da página e o mesmo efeito nas janelas ----------
    function luz() {
        const s = S(), q = s.luzQuente === 'sempre' || (s.luzQuente === 'noite' && noite()), b = Math.min(60, +s.brilho || 0); let v = document.getElementById('veu-luz');
        if (!q && !b) { if (v) v.remove(); on('com-luz', false); return; }
        if (!v) { v = document.createElement('div'); v.id = 'veu-luz'; v.setAttribute('aria-hidden', 'true'); v.innerHTML = '<i></i><i></i>'; B.appendChild(v); }
        v.children[0].style.background = q ? '#ffcf8f' : 'transparent'; v.children[1].style.background = `rgba(0,0,0,${b / 100})`; R.style.setProperty('--luz', `sepia(${q ? .38 : 0}) brightness(${1 - b / 100})`); on('com-luz', true);
    }

    // ---------- régua ----------
    const segue = e => { const r = document.getElementById('regua'); if (r) r.style.top = Math.max(0, e.clientY - 44) + 'px'; };
    function regua() { let r = document.getElementById('regua'); if (!S().regua) { if (r) r.remove(); removeEventListener('pointermove', segue); removeEventListener('pointerdown', segue); return; } if (r) return; r = document.createElement('div'); r.id = 'regua'; r.setAttribute('aria-hidden', 'true'); r.style.top = '38vh'; B.appendChild(r); addEventListener('pointermove', segue, { passive: true }); addEventListener('pointerdown', segue, { passive: true }); }

    // ---------- menu que some ----------
    let y0 = 0; addEventListener('scroll', () => { const y = scrollY; if (!S().cabecaSome) return; if (Math.abs(y - y0) < 12) return; on('cabeca-fora', y > y0 && y > 160); y0 = y; }, { passive: true });
    document.addEventListener('focusin', e => { if (e.target.closest && e.target.closest('.atlas-header')) on('cabeca-fora', false); });

    // ---------- caixas abertas ----------
    let obs = null, esp = 0; const abre = () => document.querySelectorAll('details.hx-cx:not([data-vista])').forEach(d => { d.dataset.vista = '1'; d.open = true; });
    function caixas(mudou) { if (S().caixasAbertas) { abre(); if (!obs) { obs = new MutationObserver(() => { clearTimeout(esp); esp = setTimeout(abre, 80); }); obs.observe(B, { childList: true, subtree: true }); } } else { if (obs) { obs.disconnect(); obs = null; } if (mudou) document.querySelectorAll('details.hx-cx[data-vista]').forEach(d => { delete d.dataset.vista; d.open = false; }); } }

    // ---------- som e vibração: olha o botão tocado depois que a pergunta responde ----------
    const BOM = /(^| )(is-ok|is-certo|is-right)( |$)/, MAU = /(^| )(is-bad|is-no|is-errado|is-wrong)( |$)/; let ac = null;
    function toque(certo) {
        if (S().vibra && navigator.vibrate) navigator.vibrate(certo ? 30 : [40, 60, 40]); if (!S().sons) return;
        try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume(); (certo ? [[587, 0], [880, .09]] : [[233, 0]]).forEach(([f, t]) => { const o = ac.createOscillator(), g = ac.createGain(), z = ac.currentTime + t; o.type = 'triangle'; o.frequency.value = f; g.gain.setValueAtTime(.0001, z); g.gain.exponentialRampToValueAtTime(.16, z + .015); g.gain.exponentialRampToValueAtTime(.0001, z + .28); o.connect(g).connect(ac.destination); o.start(z); o.stop(z + .3); }); } catch (e) {}
    }
    document.addEventListener('click', e => { if (!S().sons && !S().vibra) return; const b = e.target.closest && e.target.closest('button, [role=button]'); if (!b || b.closest('#settings-modal')) return; const era = b.className + ''; if (BOM.test(era) || MAU.test(era)) return; setTimeout(() => { let n = b; if (!b.isConnected) { const p = document.elementFromPoint(e.clientX, e.clientY); n = p && p.closest('button, [role=button]'); } const c = n ? n.className + '' : ''; if (MAU.test(c)) toque(false); else if (BOM.test(c)) toque(true); }, 110); }, true);

    // ---------- pausa, tela acesa ----------
    let min = 0; setInterval(() => { if (document.hidden) return; tema(); luz(); const p = +S().pausa; if (!p) { min = 0; return; } if (++min >= p) { min = 0; showToast(`Já são ${p} minutos de tela. Olhe para longe um pouco e volte.`, 6000); } }, 60000);
    let trava = null; async function acesa() { try { if (S().telaAcesa && 'wakeLock' in navigator && !document.hidden) { if (!trava || trava.released) trava = await navigator.wakeLock.request('screen'); } else if (trava) { await trava.release(); trava = null; } } catch (e) {} }
    document.addEventListener('visibilitychange', () => { if (!document.hidden) { acesa(); tema(); luz(); } });

    function aplica(k) { if (window.menuPinta) menuPinta();
        const s = S(); on('texto-forte', s.textoForte); on('coluna-estreita', s.colunaEstreita); on('titulo-limpo', s.tituloLimpo); on('ar-maior', +s.arZoom > 100); R.style.setProperty('--ar-z', (Math.min(140, +s.arZoom || 100)) / 100);
        if (!s.cabecaSome) on('cabeca-fora', false); tema(); luz(); regua(); caixas(k === 'caixasAbertas'); acesa(); abas();
        if (k === 'telaAcesa' && s.telaAcesa && !('wakeLock' in navigator)) showToast('Este navegador não deixa o site segurar a tela acesa.'); if (k === 'vibra' && s.vibra) { if (navigator.vibrate) navigator.vibrate(30); else showToast('Este aparelho não deixa o site vibrar.'); } if (k === 'sons' && s.sons) toque(true);
    }
    window.AJUSTES_MAIS = { MAIS, aplica, painel, toque };
    const ini = () => { aplica(); painel(); }; if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ini); else ini();
})();
