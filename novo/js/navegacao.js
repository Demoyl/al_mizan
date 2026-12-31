// Al-Mizan: troca de abas, Arlene Clemesha agora, versão e movimento.
// Parte 8 de 18. As partes carregam em ordem pelo index.html e dividem as mesmas variáveis globais.
        // =====================================================================
        // 12. NAVEGAÇÃO DE ABAS, CONFIGURAÇÕES E ACESSIBILIDADE
        // =====================================================================
        // 3.9.0: a aba Cozinha baixa o próprio código (js/cozinha.js) só na primeira vez que abre
        function cozinhaAbrir() {
            if (typeof cozInit === 'function') { cozInit(); return; }
            if (document.getElementById('coz-js')) return;
            const t = document.createElement('script');
            t.id = 'coz-js';
            t.src = 'js/cozinha.js?v=' + encodeURIComponent(APP_VERSION.replace(/-.*/, ''));
            t.onerror = () => {
                t.remove();
                const m = document.getElementById('coz-main');
                if (m) m.innerHTML = '<div class="coz-state is-err" role="alert"><h2>A cozinha não abriu</h2><p>' + (navigator.onLine ? 'O código da aba não chegou.' : 'Sem internet agora.') + '</p><button type="button" class="coz-btn is-main" onclick="cozinhaAbrir()">Tentar de novo</button></div>';
            };
            document.body.appendChild(t);
        }
        // 3.12.0: Rotas do capital (Atlas). js/rotas.js e css/rotas.css só baixam quando a seção #rc chega perto da tela.
        // 4.0.0: filme mês a mês e cortina de fotos do mapa do tempo. Baixa quando o mapa histórico abre.
        function tempoCarregar() {
            if (typeof tempoInit === 'function') { tempoInit(); return; }
            if (document.getElementById('tp-js')) return;
            const v = '?v=' + encodeURIComponent(APP_VERSION.replace(/-.*/, ''));
            if (!document.getElementById('tp-css')) { const l = document.createElement('link'); l.id = 'tp-css'; l.rel = 'stylesheet'; l.href = 'css/tempo.css' + v; document.head.appendChild(l); }
            const t = document.createElement('script'); t.id = 'tp-js'; t.src = 'js/tempo.js' + v;
            t.onerror = () => t.remove();   // sem o filme, o mapa por fases segue igual
            document.body.appendChild(t);
        }
        // 4.0.0: lista longa mostra o começo e um botão "ver mais"; nada sai da página, e a busca do navegador e os filtros continuam valendo.
        const LISTAS = [['#arts-films', 6, 9, 'filmes'], ['#cmed-grid', 4, 6, 'filmes do festival'], ['#corporate-stocks-grid', 2, 6, 'empresas'], ['#thinkers-grid', 2, 4, 'autores'], ['#lang-topo-places', 6, 12, 'lugares'], ['#lang-calli', 2, 6, 'estilos'], ['#citations-library-list', 3, 4, 'obras']];
        function listasCurtas() {
            LISTAS.forEach(([q, cel, pc, nome]) => {
                const el = document.querySelector(q); if (!el || el._lc) return; el._lc = true;
                const b = document.createElement('button'); b.type = 'button'; b.className = 'ver-mais'; el.after(b);
                let aberta = false;
                const arruma = () => {
                    const n = innerWidth < 760 ? cel : pc, vis = [...el.children].filter(x => x.style.display !== 'none' && !x.hidden), resto = vis.length - n;
                    vis.forEach((x, k) => x.classList.toggle('lc-fora', !aberta && k >= n && resto > 1)); [...el.children].forEach(x => { if (!vis.includes(x)) x.classList.remove('lc-fora'); });
                    b.hidden = resto <= 1; b.textContent = aberta ? 'Mostrar menos' : `Ver mais ${resto} ${nome}`; b.setAttribute('aria-expanded', aberta);
                };
                b.addEventListener('click', () => { const primeiro = el.querySelector('.lc-fora'); aberta = !aberta; arruma(); if (aberta && primeiro) { const f = primeiro.matches('a,button,[tabindex]') ? primeiro : primeiro.querySelector('a,button,[tabindex]'); if (f) f.focus({ preventScroll: true }); if (window.anime === undefined && primeiro.animate && !document.body.classList.contains('reduce-motion')) [...el.children].slice([...el.children].indexOf(primeiro)).slice(0, 8).forEach((x, k) => x.animate([{ opacity: 0, transform: 'translateY(16px)' }, { opacity: 1, transform: 'none' }], { duration: 360, delay: k * 45, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'backwards' })); } else if (!aberta) el.scrollIntoView({ block: 'nearest' }); });
                new MutationObserver(arruma).observe(el, { childList: true }); addEventListener('resize', arruma, { passive: true }); arruma();
            });
        }
        // mostra um item que está na parte recolhida (chamado por quem leva até ele)
        // 4.0.0: ideias em cena e trilhas de leitura. Baixa quando uma aba que tem peças abre; a animação (vendor/anime) vem junto.
        function pecasArmar(aba) {
            if (!document.querySelector('#sec-' + aba + ' .pc-faixa, #sec-' + aba + ' #lt')) return;
            if (typeof pecasInit === 'function') { pecasInit(); return; }
            if (document.getElementById('pc-css')) return;
            const v = '?v=' + encodeURIComponent(APP_VERSION.replace(/-.*/, ''));
            const l = document.createElement('link'); l.id = 'pc-css'; l.rel = 'stylesheet'; l.href = 'css/pecas.css' + v; document.head.appendChild(l);
            if (!document.getElementById('tp-css')) { const t = document.createElement('link'); t.id = 'tp-css'; t.rel = 'stylesheet'; t.href = 'css/tempo.css' + v; document.head.appendChild(t); }
            const cai = () => { l.remove(); document.querySelectorAll('.pc-script').forEach(s => s.remove()); };
            ['vendor/anime/anime-5.1.0.min.js', 'js/pecas-cenas.js', 'js/pecas.js'].forEach(f => { const s = document.createElement('script'); s.className = 'pc-script'; s.async = false; s.src = f + v; if (f === 'js/pecas.js') s.onerror = cai; document.body.appendChild(s); });
        }
        // 4.1.0: oficinas do Ateliê. Código, estilo e textos baixam na primeira vez que o Ateliê abre.
        function oficinasArmar() {
            if (typeof oficinasInit === 'function') { oficinasInit(); oficinasVolta(); return; }
            if (document.getElementById('of-js')) return;
            const v = '?v=' + encodeURIComponent(APP_VERSION.replace(/-.*/, '')), ls = document.getElementById('of-lista');
            if (ls) ls.innerHTML = '<p>Abrindo as oficinas…</p>';
            const vai = () => { if (document.getElementById('of-js')) return; const t = document.createElement('script'); t.id = 'of-js'; t.src = 'js/oficinas.js' + v; t.onerror = () => { t.remove(); if (ls) ls.innerHTML = '<p>As oficinas não chegaram. <button type="button" class="nv-btn" onclick="oficinasArmar()">Tentar de novo</button></p>'; }; document.body.appendChild(t); };
            if (document.getElementById('of-css')) { vai(); return; }
            const l = document.createElement('link'); l.id = 'of-css'; l.rel = 'stylesheet'; l.href = 'css/oficinas.css' + v; l.onload = vai; l.onerror = () => { l.remove(); vai(); }; document.head.appendChild(l);
        }
        // 4.2.3: Estante. Estilo, textos e cenas baixam na primeira vez que a aba abre.
        // 4.7.0: A terra em bloco (Atlas): baixa quando a seção chega perto
        // abre "A terra em bloco" já no lugar pedido, mesmo se ela ainda não carregou
        function blocoIr(n) { window.TB_QUER = n; switchTab('mapa'); setTimeout(() => { const t = document.getElementById('tb'); if (t) t.scrollIntoView(); if (window.BLOCOS) BLOCOS.vai(n); }, 250); }
        function blocosCarregar() {
            if (typeof blocosInit === 'function') { blocosInit(); return; } if (document.getElementById('tb-js')) return;
            const v = '?v=' + encodeURIComponent(APP_VERSION.replace(/-.*/, '')), l = document.createElement('link'), t = document.createElement('script'); l.rel = 'stylesheet'; l.href = 'css/blocos.css' + v;
            t.id = 'tb-js'; t.src = 'js/blocos.js' + v; t.onload = () => blocosInit(); t.onerror = () => { t.remove(); const c = document.getElementById('tb-corpo'); if (c) c.innerHTML = '<p>O bloco não chegou. <button type="button" class="nv-btn" onclick="blocosCarregar()">Tentar de novo</button></p>'; };
            l.onload = l.onerror = () => document.body.appendChild(t); document.head.appendChild(l);
        }
        document.addEventListener('DOMContentLoaded', () => { const s = document.getElementById('tb'); if (!s) return; if (!('IntersectionObserver' in window)) { blocosCarregar(); return; } const io = new IntersectionObserver(e => { if (e.some(x => x.isIntersecting)) { io.disconnect(); blocosCarregar(); } }, { rootMargin: '500px 0px' }); io.observe(s); });
        // 4.9.0: Visto do céu (Atlas e Antártida) e aba Antártida
        function ceuCarregar(fim) {
            if (window.CEU) { fim(); return; } const v = '?v=' + encodeURIComponent(APP_VERSION.replace(/-.*/, '')), l = document.createElement('link'), t = document.createElement('script'); l.rel = 'stylesheet'; l.href = 'css/ceu.css' + v; document.head.appendChild(l);
            t.src = 'js/ceu.js' + v; t.onload = fim; t.onerror = () => { t.remove(); const c = document.getElementById('vc-corpo'); if (c) c.innerHTML = '<p>As fotos não chegaram. <button type="button" class="nv-btn" onclick="ceuCarregar(ceuInit)">Tentar de novo</button></p>'; }; document.body.appendChild(t);
        }
        document.addEventListener('DOMContentLoaded', () => { const s = document.getElementById('vc'); if (!s) return; const vai = () => ceuCarregar(() => ceuInit()); if (!('IntersectionObserver' in window)) { vai(); return; } const io = new IntersectionObserver(e => { if (e.some(x => x.isIntersecting)) { io.disconnect(); vai(); } }, { rootMargin: '500px 0px' }); io.observe(s); });
        function orbitaCarregar() {
            const v = '?v=' + encodeURIComponent(APP_VERSION.replace(/-.*/, '')), l = document.createElement('link'), pega = u => new Promise((ok, no) => { const t = document.createElement('script'); t.src = u; t.onload = ok; t.onerror = () => { t.remove(); no(); }; document.body.appendChild(t); });
            l.rel = 'stylesheet'; l.href = 'css/orbita.css' + v; document.head.appendChild(l);
            pega('vendor/satellite/satellite-7.2.0.min.js').then(() => pega('js/orbita-conta.js' + v)).then(() => pega('js/orbita.js' + v)).then(() => orbitaInit()).catch(() => { const c = document.getElementById('ob-corpo'); if (c) c.innerHTML = '<p>O globo não chegou. <button type="button" class="nv-btn" onclick="orbitaCarregar()">Tentar de novo</button></p>'; });
        }
        // 5.7: O céu do fellah (Atlas)
        function fellahCarregar() {
            if (window.fellahInit) { fellahInit(); return; } const v = '?v=' + encodeURIComponent(APP_VERSION.replace(/-.*/, '')), l = document.createElement('link'), s = document.createElement('script');
            l.rel = 'stylesheet'; l.href = 'css/fellah.css' + v; document.head.appendChild(l); s.src = 'js/fellah.js' + v; s.onload = () => fellahInit();
            s.onerror = () => { const c = document.getElementById('cf-corpo'); if (c) c.innerHTML = '<p>O céu não chegou. <button type="button" class="nv-btn" onclick="fellahCarregar()">Tentar de novo</button></p>'; }; document.body.appendChild(s);
        }
        document.addEventListener('DOMContentLoaded', () => { const s = document.getElementById('cf'); if (!s) return; if (!('IntersectionObserver' in window)) { fellahCarregar(); return; } const io = new IntersectionObserver(e => { if (e.some(x => x.isIntersecting)) { io.disconnect(); fellahCarregar(); } }, { rootMargin: '400px 0px' }); io.observe(s); });
        document.addEventListener('DOMContentLoaded', () => { const s = document.getElementById('orb'); if (!s) return; if (!('IntersectionObserver' in window)) { orbitaCarregar(); return; } const io = new IntersectionObserver(e => { if (e.some(x => x.isIntersecting)) { io.disconnect(); orbitaCarregar(); } }, { rootMargin: '400px 0px' }); io.observe(s); });
        function antartidaArmar() {
            if (typeof antartidaInit === 'function') { antartidaInit(); return; } if (document.getElementById('an-js')) return;
            const v = '?v=' + encodeURIComponent(APP_VERSION.replace(/-.*/, '')), l = document.createElement('link'), t = document.createElement('script'); l.rel = 'stylesheet'; l.href = 'css/antartida.css' + v; t.id = 'an-js'; t.src = 'js/antartida.js' + v; t.onload = () => antartidaInit();
            t.onerror = () => { t.remove(); const c = document.getElementById('sec-antartida'); if (c) c.innerHTML = '<p>A Antártida não chegou. <button type="button" class="nv-btn" onclick="antartidaArmar()">Tentar de novo</button></p>'; }; l.onload = l.onerror = () => document.body.appendChild(t); document.head.appendChild(l);
        }
        function capitalArmar() {
            if (typeof capitalInit === 'function') { capitalInit(); return; }
            if (document.getElementById('cap-js')) return;
            const v = '?v=' + encodeURIComponent(APP_VERSION.replace(/-.*/, '')), t = document.createElement('script'), vai = () => document.body.appendChild(t);
            t.id = 'cap-js'; t.src = 'js/capital.js' + v; t.onload = () => capitalInit(); t.onerror = () => { t.remove(); const d = document.querySelector('.cp-mais'); if (d) d.open = true; };
            if (document.getElementById('cap-css')) { vai(); return; }
            const l = document.createElement('link'); l.id = 'cap-css'; l.rel = 'stylesheet'; l.href = 'css/capital.css' + v; l.onload = l.onerror = vai; document.head.appendChild(l);
        }
        function livrosArmar() {
            if (typeof livrosInit === 'function') { livrosInit(); return; }
            if (document.getElementById('lv-js')) return;
            const v = '?v=' + encodeURIComponent(APP_VERSION.replace(/-.*/, '')), t = document.createElement('script'), sec = document.getElementById('sec-livros'), falha = () => { document.querySelectorAll('#lv-js, #lv-css').forEach(e => e.remove()); if (sec) sec.innerHTML = '<p>A biblioteca não chegou. <button type="button" class="nv-btn" onclick="livrosArmar()">Tentar de novo</button></p>'; };
            t.id = 'lv-js'; t.src = 'js/livros.js' + v; t.onload = () => livrosInit(); t.onerror = falha;
            const l = document.createElement('link'); l.id = 'lv-css'; l.rel = 'stylesheet'; l.href = 'css/livros.css' + v; l.onload = () => document.body.appendChild(t); l.onerror = falha; document.head.appendChild(l);
        }
        // 4.5.0: que abas ela abriu por último; só fica neste aparelho e serve para as sugestões da aba Livros
        function rastroAba(k) { try { let r = JSON.parse(SafeStorage.get('almizan_rastro_v1') || '[]'); if (!Array.isArray(r)) r = []; r = r.filter(x => Array.isArray(x) && x[0] !== k).slice(-13); r.push([k, Date.now()]); SafeStorage.set('almizan_rastro_v1', JSON.stringify(r)); } catch (e) { /* sem armazenamento: sem sugestão */ } }
        function estanteArmar() {
            if (typeof estanteInit === 'function' && window.ES_CENAS) { estanteInit(); return; }
            if (document.getElementById('es-js')) return;
            const v = '?v=' + encodeURIComponent(APP_VERSION.replace(/-.*/, '')), sec = document.getElementById('sec-estante');
            const falha = () => { document.querySelectorAll('.es-script').forEach(s => s.remove()); if (sec) sec.innerHTML = '<p>A estante não chegou. <button type="button" class="nv-btn" onclick="estanteArmar()">Tentar de novo</button></p>'; };
            const vai = () => ['js/estante-cenas.js', 'js/estante.js'].forEach((f, i) => { const t = document.createElement('script'); t.className = 'es-script'; t.async = false; if (i) { t.id = 'es-js'; t.onload = () => { if (window.ES_CENAS) estanteInit(); }; } t.onerror = falha; t.src = f + v; document.body.appendChild(t); });
            if (document.getElementById('es-css')) { vai(); return; }
            const l = document.createElement('link'); l.id = 'es-css'; l.rel = 'stylesheet'; l.href = 'css/estante.css' + v; l.onload = vai; l.onerror = () => { l.remove(); falha(); }; document.head.appendChild(l);
        }
        // 4.2.0: zoom contínuo "Da órbita à folha". Baixa ao abrir.
        function mergulhoAbrir(k) {
            if (typeof mergulhoInit === 'function') { mergulhoInit(k); return; }
            if (document.getElementById('mg-js')) return;
            const v = '?v=' + encodeURIComponent(APP_VERSION.replace(/-.*/, ''));
            const vai = () => { const t = document.createElement('script'); t.id = 'mg-js'; t.src = 'js/mergulho.js' + v; t.onload = () => mergulhoInit(k); t.onerror = () => { t.remove(); showToast('O zoom não chegou. Confira a internet e toque de novo.'); }; document.body.appendChild(t); };
            if (document.getElementById('mg-css')) { vai(); return; }
            const l = document.createElement('link'); l.id = 'mg-css'; l.rel = 'stylesheet'; l.href = 'css/mergulho.css' + v; l.onload = vai; l.onerror = () => { l.remove(); showToast('O zoom não chegou. Confira a internet e toque de novo.'); }; document.head.appendChild(l);
        }
        function rcCarregar() {
            if (typeof rcInit === 'function') { rcInit(); return; }
            if (document.getElementById('rc-js')) return;
            const v = '?v=' + encodeURIComponent(APP_VERSION.replace(/-.*/, '')), corpo = document.getElementById('rc-corpo');
            if (!document.getElementById('rc-css')) { const l = document.createElement('link'); l.id = 'rc-css'; l.rel = 'stylesheet'; l.href = 'css/rotas.css' + v; document.head.appendChild(l); }
            const t = document.createElement('script');
            t.id = 'rc-js'; t.src = 'js/rotas.js' + v;
            t.onerror = () => {
                t.remove(); const l = document.getElementById('rc-css'); if (l) l.remove();
                if (!corpo) return;
                corpo.setAttribute('aria-busy', 'false');
                corpo.innerHTML = '<div class="sv-estado is-erro" role="alert"><p>' + (navigator.onLine ? 'O código das rotas não chegou.' : 'Sem internet agora: as rotas não foram baixadas.') + '</p><button type="button" class="sv-btn" onclick="rcCarregar()">Tentar de novo</button></div>';
            };
            document.body.appendChild(t);
        }
        function rcArmar() {
            const box = document.getElementById('rc');
            if (!box || rcArmar.ok) return;
            rcArmar.ok = true;
            if (!('IntersectionObserver' in window)) { rcCarregar(); return; }
            const io = new IntersectionObserver(es => { if (es.some(x => x.isIntersecting)) { io.disconnect(); rcCarregar(); } }, { rootMargin: '600px 0px' });
            io.observe(box);
        }
        function rcIr() {
            const box = document.getElementById('rc'); if (!box) return;
            rcCarregar();
            box.scrollIntoView({ block: 'start', behavior: motionOff() ? 'auto' : 'smooth' });
        }
        // 5.5: atalhos do Atlas. As partes baixam no caminho e empurram a página; por isso a mira é refeita até a parte parar no lugar.
        function atlasIr(id) {
            const el = document.getElementById(id); if (!el) return;
            const topo = () => { const h = document.querySelector('.atlas-header'); return (h ? h.getBoundingClientRect().bottom : 0) + 10; };
            const falta = () => el.getBoundingClientRect().top - topo();
            const meu = atlasIr.vez = (atlasIr.vez || 0) + 1; let certo = 0, n = 0, solto = false;
            const solta = () => { solto = true; }; ['wheel', 'touchstart', 'keydown'].forEach(e => addEventListener(e, solta, { once: true, passive: true }));
            if (!motionOff() && Math.abs(falta()) < innerHeight * 2) scrollBy({ top: falta(), behavior: 'smooth' }); else scrollBy(0, falta());
            const mira = () => {
                if (solto || meu !== atlasIr.vez || n++ > 40) return;
                const y = scrollY; setTimeout(() => {
                    if (solto || meu !== atlasIr.vez) return;
                    if (Math.abs(scrollY - y) > 1) { certo = 0; mira(); return; }   // ainda rolando
                    if (Math.abs(falta()) > 3) { scrollBy(0, falta()); certo = 0; } else certo++;
                    if (certo < 8) mira(); else { const h = el.querySelector('h3'); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); } }
                }, 150);
            };
            setTimeout(mira, 60);
        }
        document.addEventListener('click', e => { const b = e.target.closest('.at-ir [data-ir]'); if (b) atlasIr(b.dataset.ir); });
        // 3.11.0: Soberania vertical (Atlas). O código (js/soberania.js) só baixa quando a seção #sv chega perto da tela.
        function svArmar() {
            const box = document.getElementById('sv');
            if (!box || svArmar.ok) return;
            svArmar.ok = true;
            if (!('IntersectionObserver' in window)) { svCarregar(); return; }
            const io = new IntersectionObserver(es => { if (es.some(x => x.isIntersecting)) { io.disconnect(); svCarregar(); } }, { rootMargin: '600px 0px' });
            io.observe(box);
        }
        function svCarregar() {
            if (typeof svInit === 'function') { svInit(); return; }
            if (document.getElementById('sv-js')) return;
            const corpo = document.getElementById('sv-corpo');
            const t = document.createElement('script');
            t.id = 'sv-js';
            t.src = 'js/soberania.js?v=' + encodeURIComponent(APP_VERSION.replace(/-.*/, ''));
            t.onerror = () => {
                t.remove();
                if (!corpo) return;
                corpo.setAttribute('aria-busy', 'false');
                corpo.innerHTML = '<div class="sv-estado is-erro" role="alert"><p>' + (navigator.onLine ? 'O código do corte não chegou.' : 'Sem internet agora: o corte vertical não foi baixado.') + '</p><button type="button" class="sv-btn" id="sv-tentar">Tentar de novo</button></div>';
                const b = document.getElementById('sv-tentar');
                if (b) b.addEventListener('click', () => { corpo.setAttribute('aria-busy', 'true'); corpo.innerHTML = '<p class="sv-estado" role="status">Preparando o corte…</p>'; svCarregar(); });
            };
            document.body.appendChild(t);
        }
        function svIr() {
            const box = document.getElementById('sv');
            if (!box) return;
            const reduce = document.body.classList.contains('reduce-motion') || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
            box.scrollIntoView({ block: 'start', behavior: reduce ? 'auto' : 'smooth' });
            svCarregar();
            const foca = () => { const b = document.getElementById('sv-h'); if (b) b.focus({ preventScroll: true }); };
            if (typeof svInit === 'function') setTimeout(foca, reduce ? 0 : 400);
            else { const t = document.getElementById('sv-js'); if (t) t.addEventListener('load', () => setTimeout(foca, 60), { once: true }); }
        }
        // 4.0.0: mapa, gráfico e lista grande só começam a montar quando a animação da troca de aba termina
        const TROCA = { fim: null };
        function depoisDaTroca(fn, ms) { const ir = () => setTimeout(fn, ms || 0); if (TROCA.fim) TROCA.fim.then(ir); else ir(); }
        if (document.startViewTransition) document.documentElement.classList.add('tem-vt');
        function switchTab(tabKey) {
            const reduce = document.body.classList.contains('reduce-motion') || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
            const current = document.querySelector('.tab-section.active');
            if (current && current.id === 'sec-' + tabKey) { window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }); return; }
            const run = () => { switchTabInner(tabKey); window.scrollTo({ top: 0, behavior: 'instant' }); };
            if (document.startViewTransition && !reduce) {
                const vt = document.startViewTransition(run); [vt.ready, vt.finished, vt.updateCallbackDone].forEach(p => p && p.catch(() => {}));
                TROCA.fim = Promise.race([vt.finished.catch(() => {}), new Promise(r => setTimeout(r, 700))]);
            } else { TROCA.fim = null; run(); }
        }

        // =====================================================================
        // ABA: ARLENE CLEMESHA AGORA (v18)
        // Junta Google Notícias (pt e en) e GDELT, atualiza a cada 15 min,
        // marca o que é novo desde a última visita e mostra os temas do momento.
        // =====================================================================
        const CLEM = {
            items: [], loaded: false, loading: false, timer: null, filter: '', lastFetch: 0,
            seenKey: 'almizan_clem_seen_v18', newCount: 0,
            seeds: [
                { title: 'Who Speaks for Palestine (Alsharq Forum 2026)', source: 'Yeni Şafak', ts: Date.parse('2026-12-04T17:42:00+03:00'), url: 'https://en.yenisafak.com/life/who-speaks-for-palestine-3726318', kind: 'Vídeo', desc: 'No Alsharq Forum 2026, fala sobre as injustiças históricas contra os palestinos e sobre a importância de ouvir a própria narrativa palestina.' },
                { title: 'Especialista revela verdade sobre a adoção do Islã no Irã (corte de entrevista)', source: 'YouTube', ts: Date.parse('2025-12-26T12:00:00Z'), approx: true, url: 'https://www.youtube.com/watch?v=7lTazCuNVI4', kind: 'Vídeo' },
                { title: 'Dando a Real com Leandro Demori: a situação crítica na Faixa de Gaza', source: 'YouTube (DR com Demori)', ts: Date.parse('2025-10-08T12:00:00Z'), approx: true, url: 'https://www.youtube.com/watch?v=9FmLEDP9yIs', kind: 'Entrevista' },
                { title: 'Desfazendo mitos sobre o Irã (Programa 20 Minutos)', source: 'YouTube (Opera Mundi)', ts: Date.parse('2025-07-03T12:00:00Z'), approx: true, url: 'https://www.youtube.com/watch?v=wfZWELfSQzk', kind: 'Entrevista' },
                { title: 'Crescente apoio à Palestina isola Israel do mundo', source: 'Brasil de Fato Entrevista', ts: Date.parse('2024-06-19T12:00:00Z'), approx: true, url: 'https://www.youtube.com/watch?v=T-I_KuO827E', kind: 'Entrevista' }
            ],
            themes: [   // 5.7.1: conferidos no texto sem acento e em minúsculas, para "primeira" não virar Irã
                ['Gaza', /gaza|rafah|khan y|jabalia/i], ['Cisjordânia', /cisjord|west bank|colonos|settler|jenin|nablus/i],
                ['Genocídio', /genoc/i], ['Cessar-fogo', /cessar|ceasefire|tregua|\btruce/], ['Irã', /\bira\b|\biran|\bteera\b|tehran/],
                ['Líbano', /\blibano|\blibanes|lebanon|lebanese|hezbol/], ['Síria', /\bsiri[ao]|syria|damasc/], ['Iêmen', /\biemen|yemen|houthi/],
                ['Direito internacional', /\bonu\b|\bun\b|\bicj\b|\bcij\b|\bhaia\b|\bhague\b|tribunal|direito internacional|international law/],
                ['Sionismo', /sionis|zionis/i], ['Brasil', /brasil|brazil|\blula\b|itamaraty/], ['Mundo árabe', /\barab|\bisla\b|\bislam/],
                ['Narrativa palestina', /narrativ|\bvoz|\bvoice|memoria|nakba/]
            ]
        };

        function clemNorm(t) { return String(t || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim(); }
        function clemSeen() { try { return new Set(JSON.parse(SafeStorage.get(CLEM.seenKey) || '[]')); } catch (e) { return new Set(); } }
        function clemId(it) { return clemNorm(it.title).split(' ').slice(0, 5).join(' '); }

        function clemRel(ts) {
            if (!ts) return 'sem data';
            const d = (Date.now() - ts) / 1000;
            if (d < 3600) return `há ${Math.max(1, Math.round(d / 60))} min`;
            if (d < 86400) return `há ${Math.round(d / 3600)} h`;
            if (d < 86400 * 30) return `há ${Math.round(d / 86400)} dias`;
            return new Date(ts).toLocaleDateString('pt-BR', { month: 'short', year: 'numeric' });
        }

        function clemTimeout(ms) { const c = new AbortController(); setTimeout(() => c.abort(), ms); return c.signal; }

        // Lê um RSS direto (via proxy aberto) para aproveitar imagens; se falhar, usa o rss2json
        // Lê um RSS. O navegador não deixa o site ler Google/Bing direto, então tentamos
        // vários intermediários abertos, um depois do outro, e por fim o rss2json.
        function clemParseRss(text) {
            const xml = new DOMParser().parseFromString(text, 'text/xml');
            const items = [...xml.querySelectorAll('item')];
            if (!items.length) throw new Error('vazio');
            return items.map(it => {
                const g = (sel) => it.getElementsByTagName(sel)[0]?.textContent?.trim() || '';
                let img = g('News:Image') || it.querySelector('enclosure')?.getAttribute('url') || '';
                if (!img) { const mc = it.getElementsByTagNameNS('*', 'content')[0] || it.getElementsByTagNameNS('*', 'thumbnail')[0]; img = mc?.getAttribute('url') || ''; }
                if (img && img.startsWith('/')) img = 'https://www.bing.com' + img;
                if (img && /bing\.com\/th\?/.test(img) && !/&w=/.test(img)) img += '&w=800&h=450&c=7';
                return { title: g('title'), link: g('link'), pubDate: g('pubDate'), source: g('News:Source') || g('source'), desc: g('description').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim(), img };
            });
        }
        const CLEM_PROXIES = [
            u => 'https://api.allorigins.win/raw?url=' + encodeURIComponent(u),
            u => 'https://corsproxy.io/?url=' + encodeURIComponent(u),
            u => 'https://api.codetabs.com/v1/proxy?quest=' + encodeURIComponent(u)
        ];
        async function clemRss(rss) {
            for (const px of CLEM_PROXIES) {
                try {
                    const r = await fetch(px(rss), { signal: clemTimeout(8000) });
                    if (!r.ok) continue;
                    return clemParseRss(await r.text());
                } catch (e) { /* tenta o próximo */ }
            }
            const r = await fetch(`https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(rss)}`, { signal: clemTimeout(9000) });
            const j = await r.json();
            if (!j.items || !j.items.length) throw new Error('vazio');
            return j.items.map(i => ({ title: i.title, link: i.link, pubDate: i.pubDate, source: i.author || '', desc: String(i.description || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim(), img: i.thumbnail || i.enclosure?.link || '' }));
        }

        function clemUnwrap(u) {
            try { const x = new URL(u); const real = x.searchParams.get('url'); if (/bing\.com$/.test(x.hostname) && real) return real; } catch (e) {}
            return u;
        }

        function clemKind(t) { return /youtube|v[ií]deo|tv\b|entrevista|podcast|programa|live\b|ao vivo/i.test(t) ? 'Entrevista' : /artigo|opini[ãa]o|coluna/i.test(t) ? 'Artigo' : 'Notícia'; }

        async function clemGoogle(lang) {
            const p = lang === 'en' ? 'hl=en-US&gl=US&ceid=US:en' : 'hl=pt-BR&gl=BR&ceid=BR:pt-419';
            const items = await clemRss(`https://news.google.com/rss/search?q=%22Arlene+Clemesha%22&${p}`);
            return items.map(i => {
                const m = String(i.title || '').match(/^(.*)\s+-\s+([^-]+)$/);
                const title = m ? m[1].trim() : i.title;
                const source = i.source || (m ? m[2].trim() : 'Google Notícias');
                return { title, source, ts: Date.parse(i.pubDate) || Date.parse(String(i.pubDate || '').replace(' ', 'T') + 'Z') || 0, url: i.link, kind: clemKind(title + ' ' + source), live: true, via: 'Google', img: i.img };
            });
        }

        async function clemBing(lang) {
            const items = await clemRss(`https://www.bing.com/news/search?q=%22Arlene+Clemesha%22&format=rss&setlang=${lang === 'en' ? 'en-US' : 'pt-BR'}`);
            return items.map(i => ({ title: i.title, source: i.source || 'Bing Notícias', ts: Date.parse(i.pubDate) || 0, url: clemUnwrap(i.link), kind: clemKind(i.title), live: true, via: 'Bing', img: i.img, desc: i.desc && i.desc.length > 40 ? i.desc.slice(0, 260) + (i.desc.length > 260 ? '…' : '') : '' }));
        }

        // Vídeos: instâncias abertas do Piped e do Invidious (front-ends livres do YouTube), a primeira que responder
        async function clemYoutube() {
            const q = encodeURIComponent('"Arlene Clemesha"');
            const tries = [
                ['https://pipedapi.kavin.rocks', 'piped'], ['https://pipedapi.adminforge.de', 'piped'],
                ['https://inv.nadeko.net', 'inv'], ['https://invidious.nerdvpn.de', 'inv'], ['https://yewtu.be', 'inv']
            ];
            for (const [base, kind] of tries) {
                try {
                    const url = kind === 'piped' ? `${base}/search?q=${q}&filter=videos` : `${base}/api/v1/search?q=${q}&type=video&sort=upload_date`;
                    const r = await fetch(url, { signal: clemTimeout(7000) });
                    if (!r.ok) continue;
                    const j = await r.json();
                    const arr = kind === 'piped' ? (j.items || []) : (Array.isArray(j) ? j : []);
                    const vids = arr.map(v => kind === 'piped'
                        ? { id: String(v.url || '').split('v=')[1], title: v.title, author: v.uploaderName, ts: v.uploaded > 0 ? v.uploaded : 0, desc: v.shortDescription || '' }
                        : { id: v.videoId, title: v.title, author: v.author, ts: (v.published || 0) * 1000, desc: v.description || '' })
                        .filter(v => v.id && /clemesha/i.test(v.title + ' ' + v.desc + ' ' + v.author));
                    if (!vids.length) continue;
                    return vids.slice(0, 12).map(v => ({ title: v.title, source: `YouTube, ${v.author || 'canal'}`, ts: v.ts, url: `https://www.youtube.com/watch?v=${v.id}`, kind: 'Vídeo', live: true, via: 'YouTube', img: `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg` }));
                } catch (e) { /* tenta a próxima */ }
            }
            throw new Error('youtube');
        }

        async function clemGdelt() {
            const q = encodeURIComponent('"Arlene Clemesha"');
            const r = await gdeltFetch(`https://api.gdeltproject.org/api/v2/doc/doc?query=${q}&mode=artlist&format=json&maxrecords=40&sort=datedesc&timespan=3months`);
            const j = await r.json();
            return (j.articles || []).map(a => {
                const m = String(a.seendate || '').match(/(\d{4})(\d{2})(\d{2})T(\d{2})(\d{2})(\d{2})/);
                return { title: a.title, source: a.domain || 'GDELT', ts: m ? Date.UTC(+m[1], +m[2] - 1, +m[3], +m[4], +m[5], +m[6]) : 0, url: a.url, kind: 'Notícia', live: true, via: 'GDELT', img: a.socialimage || '' };
            });
        }

        async function clemFetch(silent) {
            if (CLEM.loading) return;
            CLEM.loading = true;
            if (!silent) clemStatus('Buscando o que saiu sobre ela agora…');
            const srcs = [['Google', () => clemGoogle('pt')], ['Google', () => clemGoogle('en')], ['Bing', () => clemBing('pt')], ['Bing', () => clemBing('en')], ['YouTube', clemYoutube], ['GDELT', clemGdelt]];
            // 5.7.1: as referências aparecem já, e quem respondeu em 8 segundos não espera pelas fontes lentas
            if (!CLEM.items.length) { CLEM.items = CLEM.seeds.map(s => ({ ...s, seed: true })).sort((a, b) => b.ts - a.ts); clemRender(); }
            const res = srcs.map(() => ({ status: 'pending' }));
            const tudo = Promise.all(srcs.map(([, f], k) => f().then(value => { res[k] = { status: 'fulfilled', value }; }, () => { res[k] = { status: 'rejected' }; })));
            const cedo = await Promise.race([tudo.then(() => false), new Promise(r => setTimeout(() => r(true), 8000))]);
            if (cedo && res.some(r => r.status === 'fulfilled' && r.value.length)) { try { clemJunta(srcs, res, false); } catch (e) { console.warn('Clemesha:', e); } }
            await tudo;
            try { clemJunta(srcs, res, true); } finally { CLEM.loading = false; }
        }
        function clemJunta(srcs, res, fim) {
            const live = res.filter(r => r.status === 'fulfilled').flatMap(r => r.value)
                .filter(i => i && i.title && i.url && (i.via === 'Google' || i.via === 'GDELT' || /clemesha/i.test(i.title + ' ' + (i.desc || '') + ' ' + i.source)));
            const ok = {};
            srcs.forEach(([n], k) => { ok[n] = ok[n] || (res[k].status === 'fulfilled' && res[k].value.length > 0); });
            CLEM.srcOk = ok;
            const all = live.concat(CLEM.seeds.map(s => ({ ...s, seed: true })));
            const seen = new Map();
            all.forEach(it => { let k = clemId(it); const full = clemNorm(it.title); for (const [kk, v] of seen) { const vf = clemNorm(v.title); if (Math.min(vf.length, full.length) >= 15 && (vf.startsWith(full) || full.startsWith(vf))) { k = kk; break; } } const prev = seen.get(k); if (!prev) seen.set(k, it); else if (prev.seed !== it.seed) seen.set(k, { ...(prev.seed ? prev : it), ...(prev.seed ? it : prev), desc: (prev.desc || it.desc), kind: (prev.seed ? prev.kind : it.kind), live: true, seed: false, approx: false }); });
            CLEM.items = [...seen.values()].sort((a, b) => b.ts - a.ts);
            const old = clemSeen();
            const firstVisit = !SafeStorage.get(CLEM.seenKey);
            CLEM.items.forEach(it => { it.isNew = !firstVisit && !it.seed && !old.has(clemId(it)); });
            CLEM.newCount = CLEM.items.filter(i => i.isNew).length;
            if (firstVisit && fim) SafeStorage.set(CLEM.seenKey, JSON.stringify(CLEM.items.map(clemId)));
            if (fim) { CLEM.loaded = true; CLEM.lastFetch = Date.now(); }
            clemBadge();
            const agora = CLEM.items.map(i => i.url + (i.isNew ? '+' : '')).join('|');
            if (agora !== CLEM.naTela) { CLEM.naTela = agora; clemRender(); }
            const n = CLEM.items.filter(i => !i.seed).length;
            if (fim && document.getElementById('sec-clemesha')?.classList.contains('active') && !document.hidden) setTimeout(clemMarkSeen, 4000);   // quem está lendo a aba já viu
            clemStatus(!fim ? `${n} itens ao vivo. Ainda esperando as outras fontes…` : `${n ? n + ' itens ao vivo' : 'Nenhum item ao vivo agora; mostrando as referências fixas'}. Atualizado às ${new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}.`);
            const sc = document.getElementById('clem-sources');
            if (sc) sc.innerHTML = Object.entries(ok).map(([nm, v]) => `<span class="clem-src ${v ? 'is-ok' : 'is-off'}" title="${v ? 'respondeu com resultados' : 'sem resposta ou sem resultados agora'}">${nm}</span>`).join('');
        }

        function clemStatus(t) { const el = document.getElementById('clem-status'); if (el) el.textContent = t; }

        function clemBadge() {
            const b = document.getElementById('tabbtn-clemesha');
            if (!b) return;
            let s = b.querySelector('.clem-dot');
            if (CLEM.newCount > 0) { if (!s) { s = document.createElement('span'); s.className = 'clem-dot'; b.appendChild(s); } s.textContent = CLEM.newCount; }
            else if (s) s.remove();
        }

        function clemThemesOf(it) { return CLEM.themes.filter(([, re]) => re.test(clemNorm(it.title + ' ' + (it.desc || '')))).map(([n]) => n); }

        function clemYtId(u) { const m = String(u || '').match(/(?:v=|youtu\.be\/|embed\/)([\w-]{11})/); return m ? m[1] : ''; }
        function clemImg(it) {
            const yt = clemYtId(it.url);
            if (yt) return `https://i.ytimg.com/vi/${yt}/hqdefault.jpg`;
            if (it.img && /^https?:/.test(it.img)) return it.img;
            if (it.url && !/news\.google\./.test(it.url) && /^https?:/.test(it.url)) return `https://s.wordpress.com/mshots/v1/${encodeURIComponent(it.url)}?w=800&h=450`;
            return '';
        }
        // capa tipográfica para quando não há imagem (ou ela falha)
        function clemCover(it) {
            const hues = { 'Vídeo': '350', 'Entrevista': '38', 'Artigo': '170', 'Notícia': '220' };
            const h = hues[it.kind] || '220';
            return `<div class="clem-cover" style="--h:${h}"><span>${esc(it.source || '')}</span><b>${esc(it.kind)}</b></div>`;
        }
        function clemMedia(it, big) {
            const src = clemImg(it);
            const play = it.kind === 'Vídeo' || clemYtId(it.url) ? '<span class="clem-play" aria-hidden="true"></span>' : '';
            return `<a class="clem-media${big ? ' is-big' : ''}" href="${safeUrl(it.url)}" target="_blank" rel="noopener noreferrer" tabindex="-1" aria-hidden="true">
                ${clemCover(it)}
                ${src ? `<img src="${esc(src)}" alt="" loading="lazy" referrerpolicy="no-referrer" onload="if(this.naturalWidth<40||(/mshots/.test(this.src)&&this.naturalWidth===400&&this.naturalHeight===300))this.remove();" onerror="this.remove()">` : ''}
                ${play}<span class="clem-chip">${it.kind}</span></a>`;
        }

        function clemCard(it, i, big) {
            const idx = CLEM.items.indexOf(it);
            return `<article class="clem-card${big ? ' is-big' : ''}${it.isNew ? ' is-new' : ''}" style="--i:${i}">
                ${clemMedia(it, big)}
                <div class="clem-card-body">
                    <div class="clem-meta"><b>${clemRel(it.ts)}</b><span>${esc(it.source)}</span>${it.isNew ? '<span class="clem-new">novo</span>' : ''}${it.seed ? `<span class="data-badge db-ref">referência fixa${it.approx ? ', data aprox.' : ''}</span>` : ''}</div>
                    <a class="clem-title" href="${safeUrl(it.url)}" target="_blank" rel="noopener noreferrer">${esc(it.title)}</a>
                    ${it.desc ? `<p>${esc(it.desc)}</p>` : ''}
                    <div class="clem-tags">${clemThemesOf(it).map(t => `<button onclick="clemSetFilter('${t}')">${t}</button>`).join('')}</div>
                    <div class="clem-actions">
                        <button onclick="clemToGrimoire(${idx})">Guardar no grimório</button>
                        <button onclick="clemArchive(${idx})">Arquivar</button>
                    </div>
                </div>
            </article>`;
        }

        function clemRender() {
            const list = document.getElementById('clem-feed');
            if (!list) return;
            const recent = CLEM.items.filter(i => Date.now() - i.ts < 1000 * 86400 * 60);
            const counts = {};
            recent.forEach(it => clemThemesOf(it).forEach(t => { counts[t] = (counts[t] || 0) + 1; }));
            const top = Object.entries(counts).sort((a, b) => b[1] - a[1]);
            const max = top.length ? top[0][1] : 1;
            const tbox = document.getElementById('clem-themes');
            if (tbox) tbox.innerHTML = top.length
                ? top.map(([t, n], k) => `<button class="clem-theme${CLEM.filter === t ? ' is-on' : ''}" style="--w:${Math.round(n / max * 100)}%;--i:${k}" onclick="clemSetFilter('${t}')"><span class="clem-theme-n">${t}</span><span class="clem-theme-c">${n}</span></button>`).join('')
                : '<span class="grim-hint">Ainda sem material dos últimos 60 dias para apontar temas.</span>';
            const lead = document.getElementById('clem-lead');
            const last = CLEM.items[0];
            if (lead && last) {
                lead.innerHTML = `${clemMedia(last, true)}
                    <div class="clem-lead-txt">
                        <span class="clem-lead-k">Mais recente, ${clemRel(last.ts)}, ${esc(last.source)}</span>
                        <a href="${safeUrl(last.url)}" target="_blank" rel="noopener noreferrer">${esc(last.title)}</a>
                        ${last.desc ? `<p>${esc(last.desc)}</p>` : ''}
                    </div>`;
            }
            const items = CLEM.items.slice(1).filter(it => !CLEM.filter || clemThemesOf(it).includes(CLEM.filter));
            const chip = document.getElementById('clem-filter-chip');
            if (chip) { chip.hidden = !CLEM.filter; chip.innerHTML = CLEM.filter ? `Só ${esc(CLEM.filter)} <button onclick="clemSetFilter(${jsq(CLEM.filter)})">mostrar tudo</button>` : ''; }
            list.innerHTML = items.length ? items.map((it, i) => clemCard(it, i, i < 2 && !CLEM.filter)).join('') : '<p class="grim-hint">Nada com esse tema.</p>';
            list.classList.remove('is-anim'); void list.offsetWidth; list.classList.add('is-anim');
        }

        function clemArchive(i) {
            const it = CLEM.items[i];
            if (!it || safeUrl(it.url) === '#') return;
            window.open('https://web.archive.org/save/' + it.url, '_blank', 'noopener');
            showToast('Abrindo o Internet Archive para salvar uma cópia permanente da página.');
        }

        function clemSetFilter(t) { CLEM.filter = CLEM.filter === t ? '' : t; clemRender(); }

        function clemMarkSeen() {
            const s = clemSeen();
            CLEM.items.forEach(it => s.add(clemId(it)));
            SafeStorage.set(CLEM.seenKey, JSON.stringify([...s].slice(-400)));
            CLEM.newCount = 0; clemBadge();
        }

        function clemToGrimoire(i) {
            const it = CLEM.items[i];
            const notes = document.getElementById('grimoire-notes');
            if (!it || !notes) return;
            notes.value += `\n\n=== Arlene Clemesha: ${it.title} ===\n• Veículo: ${it.source}\n• Data: ${it.ts ? new Date(it.ts).toLocaleDateString('pt-BR') : 'sem data'}${it.approx ? ' (aproximada)' : ''}\n• Tipo: ${it.kind}\n${it.desc ? '• Resumo: ' + it.desc + '\n' : ''}• Link: ${it.url}\n• Minha leitura: \n#clemesha ${clemThemesOf(it).map(t => '#' + clemNorm(t).replace(/ /g, '-')).join(' ')}\n`;
            saveGrimoireNotes();
            showToast('Guardado no grimório.');
        }

        function clemInit() {
            if (!CLEM.loaded || Date.now() - CLEM.lastFetch > 15 * 60 * 1000) clemFetch();
            else clemRender();
            setTimeout(clemMarkSeen, 4000);
        }

        // busca em segundo plano para o aviso de novidades na aba
        setTimeout(() => clemFetch(true), 9000);
        setInterval(() => { if (!document.hidden) clemFetch(true); }, 15 * 60 * 1000);


        // ===== versão do site (MAIOR.MENOR.CORREÇÃO) =====
        // MAIOR muda quando o site é redesenhado; MENOR quando ganha uma aba ou recurso novo;
        // CORREÇÃO quando só conserta ou ajusta o que já existia.
        const APP_VERSION = '5.9.0-novo';   // 3.8.2: ao publicar, trocar também VERSION no sw.js da raiz (e tirar o -teste)
        const APP_CHANGELOG = [
            ['5.9.0', '31/12/2026', 'A busca agora responde ali mesmo: diz o que é, com a fonte de cada parte, e avisa quando o site não explica. Se quiser, um toque pergunta à Wikipédia.'],
            ['5.8.0', '30/12/2026', 'Busca do site inteiro na barra do topo. Escreva do seu jeito, como "quem foi Darwish" ou "receita com berinjela", e ela mostra pessoas, lugares, livros, receitas, palavras árabes, números com fonte e as suas anotações. Aceita erro de digitação e nome em árabe, e funciona sem internet.'],
            ['5.7.1', '30/12/2026', 'A temperatura de Gaza mostra a hora de Gaza. A primeira abertura depois de uma versão nova não trava mais, e os áudios para usar sem internet baixam até o fim. A aba da Clemesha e as notícias não ficam em branco quando uma fonte demora.'],
            ['5.7.0', '26/12/2026', 'Nova peça no Atlas: "O céu do fellah", o ano do camponês palestino registrado em 1913, sobre o céu de Gaza de cada noite.'],
            // 4º item: por que a versão ganhou destaque (aparece no "?")
            ['5.6.0', '26/12/2026', 'O site novo virou o oficial. O anterior, 4.9.4, continua guardado num endereço próprio.', 'É a maior mudança desde a 4.0. O menu das 16 abas virou seis grupos. A Soberania vertical é uma maquete em 3D. Um globo mostra quais satélites fotografam Gaza. O sol dos blocos é o do lugar, na hora escolhida. E a primeira tela abre mais rápido.'],
            ['5.5.0', '26/12/2026', 'No topo do Atlas, atalhos que levam direto para cada parte. A primeira tela abre mais cedo e não pula mais.'],
            ['5.4.1', '26/12/2026', 'Revisão das 16 abas no celular e no computador: acertos no destaque da Clemesha, nas caixinhas de marcar, nos Livros e num nome em árabe da Cozinha.'],
            ['5.3.0', '26/12/2026', 'Em "A terra em bloco", o sol agora é o do lugar, na hora e no dia escolhidos: hoje, 21 de junho ou 21 de dezembro. Em "Da órbita à folha", quadros mostram o tamanho de um ponto da foto de cada satélite.'],
            ['5.2.0', '26/12/2026', 'A "Soberania vertical" virou maquete em 3D: gire, separe o céu, a terra e a água, pinte as Áreas A, B e C e siga as gotas do aquífero. O desenho antigo continua num botão.'],
            ['5.1.0', '26/12/2026', 'No Atlas, "Quem fotografa Gaza": um globo com os sete satélites de foto aberta, onde estão agora e quando passam. O "Visto do céu" troca sozinho de satélite, porque dois foram aposentados.'],
            ['5.0.0', '26/12/2026', 'Menu em seis grupos. El Niño com os dois índices, o oficial (RONI) e o antigo (ONI), num gráfico de tocar. Esperas com o contorno do que vai chegar. A busca de artigos guarda o último resultado.'],
            ['4.9.4', '26/12/2026', 'O "Visto do céu" troca de satélite sozinho nas datas em que os antigos já estavam aposentados. Nos blocos, o botão "Tentar de novo" não some mais.'],
            ['4.9.3', '26/12/2026', 'Na foto da Antártida em setembro, o escuro do meio agora diz, bem discreto, que é a noite polar.'],
            ['4.9.2', '25/12/2026', 'Limpeza final do código. A aba Livros abre mais leve e sugere leituras também para quem visita a Antártida.'],
            ['4.9.1', '25/12/2026', 'Revisão final: restaurar um backup agora junta livros, perfis e oficinas em vez de perder; o bloco abre no lugar certo; cada empresa mostra de onde vem a informação; desemprego em Gaza com o número de 2025.'],
            ['4.9.0', '25/12/2026', 'Aba nova: Antártida. O gelo em 3D, os sete países que dizem ser donos, o degelo e o que isso faz com a água de Gaza. No Atlas, Visto do céu: fotos de satélite da NASA para comparar duas datas, da noite de Gaza ao Mar Morto que encolhe.'],
            ['4.8.0', '25/12/2026', 'A terra em bloco, refeita: relevo bem mais fino, água com fundo que o corte atravessa e o subsolo de cada lugar tirado de estudos, com um perfil embaixo para tocar em cada camada. Pinça de dois dedos aproxima, aqui e na aba Capital.'],
            ['4.7.0', '25/12/2026', 'Atlas: A terra em bloco. Oito pedaços de chão recortados em 3D, de Jerusalém ao Nilo, com relevo e foto de satélite de verdade. Gire, corte ao meio, mude a hora do sol e veja a altura de cada linha.'],
            ['4.6.0', '25/12/2026', 'Capital: as seis maquetes em 3D refeitas, com textura, luz, relevo real e gente de corpo inteiro. Toque num nome da maquete para saber o que é, e use + e − para chegar perto. Livros: o acervo passou de 135 para 200 livros, com capas originais, arquivos para baixar e o caminho para o Kindle.'],
            ['4.5.1', '25/12/2026', 'Livros: mais nove livros, a maioria de crítica do valor e em português.'],
            ['4.5.0', '25/12/2026', 'Aba Livros: uma biblioteca de livros livres, com prateleiras, A a Z, busca com sugestões e leitura dentro do site quando dá.'],
            ['4.4.0', '25/12/2026', 'Aba Capital nova: seis cenas em 3D para mexer, com o fundo do mar e o relevo da Cisjordânia de verdade. Os ensaios e as empresas continuam lá.'],
            ['4.3.2', '25/12/2026', 'Um "!" no canto de cada função conta para que ela serve e como usar. Na teia do Grimório, dá para ligar duas fichas com um botão.'],
            ['4.3.1', '25/12/2026', 'Estante: cada livro agora mostra onde está o texto inteiro. Quatro são grátis. Também dá para guardar o seu PDF no aparelho e abrir direto da estante.'],
            ['4.3.0', '25/12/2026', 'Grimório refeito: capa, nove papéis, letra, marca-texto, tarefas, tabelas, caixas de ideia e de dúvida, oito modelos de ficha, lado a lado, quadro de cartões e teia que liga uma ficha à outra. O que já estava escrito continua igual.'],
            ['4.3.0', '25/12/2026', 'Ajustes completos: oito perfis prontos, busca, tamanho de cada parte, letra, cores, ouvir, mão e teclado, barra rápida, ordem das abas e perfis seus para guardar ou mandar. Seis temas com cenário e a Terra do zoom em alta definição.'],
            ['4.2.3', '25/12/2026', 'Aba nova: Estante. Oito textos sobre terra, trabalho e capital na Palestina, em Israel e no Brasil, um de cada vez: pergunta antes de abrir, cena para mexer, ideias com a página, números, palavras, discussão e perguntas para responder de cabeça. Também tem autores lado a lado, roteiros, próximas leituras e arquivos abertos para pesquisar.'],
            ['4.2.2', '25/12/2026', 'O zoom Da órbita à folha agora conta por que passa por Battir e por que termina numa oliveira: cada parada tem o nome em árabe, os lugares aparecem escritos no satélite e o botão "Por que importa" traz a água, o Muro, a colheita e as fontes. O visual foi refeito, o ramo ficou mais cheio e as fotos perderam as linhas de emenda. O botão de voltar ao topo só aparece quando você rola para cima.'],
            ['4.2.1', '25/12/2026', 'O relatório de erro agora chega: quem toca em "Contar um erro" e envia manda o print, os últimos 22 cliques e os detalhes para quem cuida do site.'],
            ['4.2.0', '25/12/2026', 'Da órbita à folha: um zoom contínuo que começa na Terra inteira, passa pelas fotos de satélite de Battir e entra numa folha de oliveira, até o átomo de magnésio da clorofila. A escala no canto mostra o tamanho em cada ponto. Fica na aba Território.'],
            ['4.1.0', '24/12/2026', 'O Ateliê virou catorze oficinas: letreiro cúfico, pena de junco, tear de Majdal, sadu, bandeja de palha, vidro e barro, azulejo de Jerusalém, mosaico de Jericó, girih, dabke, sabão de Nablus e pintura com terra, além do tatreez e das estrelas. Cada uma mostra a história, as palavras e as fontes, e o que você faz vai para a parede ou vira imagem. Dezesseis ajustes novos, como tema pela hora, luz quente, régua de leitura, árabe maior e abas escondidas. E um botão para contar um erro, com print e os últimos 22 cliques.'],
            ['4.0.0', '24/12/2026', 'A maior atualização até aqui. Ideias em cena: cartões que abrem em tela própria, com um desenho animado por vez e pouco texto, sobre a Resolução 242, as porcentagens de terra, o valor e a máquina, a terra comum das aldeias (mushāʿ), a mesa de Marx, um poço sob cinco governos, um texto árabe de verdade e outras. Leituras com um fio, no Grimório: cinco trilhas com 55 textos abertos, cada um com o motivo de vir naquela hora e três perguntas. A Palestina no tempo foi refeita: 17 fases, de 1878 a hoje, a Nakba mês a mês, os assentamentos ano a ano e uma cortina com fotos aéreas dos anos 1940. Cara nova: a paleta Anil de Majdal, a paleta clara Calcário e oliveira, bordados em ponto de cruz e trocas de aba mais leves. Textos longos viraram caixas que abrem, e listas compridas mostram o começo. Correções: cerca de 70 trechos revistos com fonte, entre eles o que é de Robert Kurz e o que é leitura do site, frases que estavam entre aspas sem ser do autor, os números do Muro, de Gaza e do El Niño, e a transliteração do árabe. Duas abas abertas não apagam mais as anotações e os cartões uma da outra, e o clima só mostra número quando há leitura.'],
            ['3.12.0', '24/12/2026', 'Rotas do capital, no Atlas: um mapa em cinco quadros sobre o gás que não sai de Gaza, o gás vizinho que corre, para quem ele é vendido, o Canal de Suez e o corredor prometido (IMEC), com números, fontes, ressalvas e leituras. O duto de Ashkelon a el-Arish tem um botão para ver o fluxo antes e depois da inversão. No fim, um mapa mudo para testar a memória, com o porquê de cada resposta. Correções: os textos sobre a Zona G, o Porto de Haifa, o IMEC e a exportação de gás foram conferidos e acertados, e os campos Leviatã e Gaza Marine foram para a posição certa no mapa do Atlas. Os mapas também mudaram de base: Gaza, a Cisjordânia, as Áreas A, B e C, Jerusalém Oriental, o Muro, a Partilha de 1947, o Rio Jordão e os gasodutos agora seguem traçados publicados, e o que não tem traçado aberto (Linha Amarela, terras de 1945, dutos da Jordânia) deixou de ser desenhado, com aviso na tela.'],
            ['3.11.1', '24/12/2026', 'Soberania vertical no Atlas: um corte grande da Cisjordânia, do Mediterrâneo ao Rio Jordão, com a serra, a Linha Verde, as falhas do vale e o aquífero, em três camadas: o céu e as frequências, a terra das Áreas A, B e C e a água do Aquífero da Montanha. Toque numa camada para ver o que diz o Acordo Interino de 1995 (Oslo II), o que as fontes documentam (OCHA, ONU-ESCWA e BGR, Banco Mundial), cada número com fonte e data, uma pergunta para pensar e o botão Guardar no grimório. Na terra, dá para comparar a Área A de 1995 com a de 2000. É um esquema com a altura exagerada, não um mapa de fronteiras.'],
            ['3.10.1', '19/12/2026', 'Darwish e Kanafani no lugar certo: a ficha de Al-Birwa no mapa da Nakba conta que Mahmoud Darwish nasceu ali e leva ao card dele no Pensamento e ao dossiê Al-Birwa & Haifa; no Pensamento, Ver Al-Birwa no Atlas abre direto a ficha da aldeia. O painel Sobre esta camada ganhou uma parte curta sobre a Nakba na literatura. As citações longas de poemas e romances foram encurtadas para um trecho breve, com o resto explicado em palavras nossas e a obra citada.'],
            ['3.10.0', '18/12/2026', 'Contra-cartografia da Nakba no Atlas: a nova camada Aldeias despovoadas mostra 427 aldeias palestinas despovoadas, a partir da Wikidata (domínio público). Cada ponto abre uma ficha com o nome em árabe e a pronúncia, o nome em inglês, o subdistrito do Mandato Britânico, a população de 1945 quando há registro, links para a Wikipédia e a Wikidata e o botão Guardar no grimório. Dá para buscar a aldeia pelo nome em árabe, inglês ou português (sem se preocupar com vogais, hamza ou acentos), filtrar por subdistrito e ligar os nomes em árabe no mapa. O painel Sobre esta camada explica de onde vêm os dados, por que as contagens variam entre as fontes e o que ficou de fora. A lista só é baixada quando a camada é ligada.'],
            ['3.9.0', '18/12/2026', 'Cozinha mais visual: cada prato ganhou foto (do Wikimedia Commons, com autor e licença embaixo) e, quando não há foto, um quadro próprio com o nome em árabe na cor da região. Um botão de alto-falante ao lado do nome árabe toca a pronúncia (gravação do site quando existe, senão a voz do aparelho). No alto das receitas, um mapa do mundo árabe mostra quantos pratos há de cada região e filtra com um toque. A ficha mostra ícones de tempo, dificuldade e porções, o lugar do prato no mapa, o selo da UNESCO quando o prato é patrimônio, e o ícone da técnica em cada passo. O modo cozinhar traz a foto e uma barra com um traço por passo, marcando os que têm timer; o jogo De onde é esse prato? mostra a foto e as regiões no mapa.'],
            ['3.9.0', '18/12/2026', 'Nova aba Cozinha: receitas árabes passo a passo, com a história de cada prato, as palavras da cozinha (com áudio e um toque para virar cartão), a raiz do nome e o lugar no Atlas. Ingredientes em ½, 1, 2 ou 3 vezes a receita; o modo cozinhar mostra um passo por tela, em letra grande, mantém a tela acesa e abre um timer ao tocar na duração. Dois jogos curtos, De onde é esse prato? e Ordene os passos, sem pontos: cada resposta explica o porquê. E o caderno de cozinha (já cozinhei, com data e nota, e quero fazer), que entra no backup completo. As receitas só são baixadas quando a aba abre.'],
            ['3.8.3', '18/12/2026', 'Treine o traço mais justo: pintar por cima da letra não dá mais estrelas. Agora é preciso cobrir a letra e manter o traço dentro dela ao mesmo tempo.'],
            ['3.8.2', '18/12/2026', 'Perguntas que explicam: no Treino misturado e no desafio do Pensamento, cada resposta diz por que está certa e, quando você erra, o que a opção marcada tem de diferente; o cartão que vai para Erros leva essa explicação. Perguntas reescritas para pedir compreensão, não números decorados, e sem a resposta escondida no enunciado. Fatos corrigidos: "des-desenvolvimento" é de Sara Roy (não de Harvey), "urbicídio" não é conceito de Naomi Klein, as Áreas A, B e C de Oslo com as datas certas (em 1995 a Área A era cerca de 3%; 18%, 22% e 60% só desde 2000), o Monte das Oliveiras tem 818 m e Wādī ʿĀra não fica na Galileia. Também: a tela cheia do grimório e dos mapas volta a cobrir a tela toda; um item estragado no cofre de notícias não trava mais o backup; o Hoje avisa quando está sem internet; restaurar recusa arquivo que não é backup do Al-Mizan; mais contraste nos temas claros.'],
            ['3.8.1', '17/12/2026', 'Seus dados mais seguros: restaurar um backup guarda antes uma cópia dos cartões, do bordado e do grimório, e o aviso diz o que é trocado; se o navegador ficar sem espaço, aparece uma faixa com o botão Baixar backup agora e o backup sai com o que você acabou de fazer; o grimório abre primeiro e nunca é gravado vazio; dados estragados viram cópia de resgate em vez de sumir; textos vindos de outros sites não viram código na página; o site pede ao navegador para não apagar seus dados sozinho; e o arquivo do backup leva a data daqui.'],
            ['3.8.0', '17/12/2026', 'Treino que mistura e números com fonte: na página Hoje, o Treino misturado alterna temas parecidos (pensadores, crítica do valor, Áreas A, B e C, regiões) e mostra como separar um do outro; o painel O que você sabe de verdade aponta onde você marca certeza e erra, e onde chuta e acerta. Cada número do Atlas agora mostra fonte e data, e a lista completa fica em Ajustes, Dados e versão; na conferência, quatro foram corrigidos (Gaza tem cerca de 2,1 milhões de pessoas, o Mar Morto está a -440 m, a profundidade das jazidas de gás e a estimativa de valor do Gaza Marine). O botão Instalar só aparece quando funciona, a legenda do mapa do Território não cobre mais o crédito das imagens e o código do site foi dividido em partes menores, sem mudar nada no uso.'],
            ['3.7.0', '17/12/2026', 'Mais rápido e confiável no celular: o site abre bem mais leve (os mapas e os gráficos só carregam quando a aba precisa, e o estilo caiu de 2,9 MB para 17 KB); dá para instalar o Al-Mizan na tela inicial e usá-lo sem internet, com as pronúncias guardadas no aparelho; nas Notícias, cada fonte mostra se respondeu e por onde o feed chegou, e quando nenhuma responde ficam as últimas notícias recebidas, com a data.'],
            ['3.6.1', '17/12/2026', 'Correção: nos desafios, as opções agora ficam escondidas de verdade enquanto você pensa na resposta.'],
            ['3.6.0', '17/12/2026', 'Perguntas que ensinam mais: nos desafios, um momento para pensar antes de ver as opções e, depois de responder, quanta certeza você tinha. Toda pergunta errada, ou acertada no chute, vira cartão no novo baralho Erros e volta no dia seguinte; o teste rápido do Território também. Os ensaios de Capital e Pensamento e as fases do Território agora abrem com uma ou duas perguntas para você arriscar um palpite, e a resposta certa aparece no fim do texto.'],
            ['3.5.0', '17/12/2026', 'Cartões de memória mais espertos: as caixas fixas deram lugar ao FSRS, o agendador usado no Anki, que marca uma data própria para cada cartão. Quatro botões (Errei, Difícil, Bom, Fácil) já mostram quando o cartão volta. Todo o progresso das caixas foi trazido, com as mesmas datas, e a cópia antiga continua guardada. A meta de lembrança (90%) muda em Ajustes, Estudo. A página Hoje mostra quantos cartões estão esperando e abre a rodada num toque. E uma linha "Pergunta :: Resposta" no grimório vira cartão, com um baralho para cada etiqueta da ficha.'],
            ['3.4.3', '17/12/2026', 'Dados confiáveis onde faltava: o índice ONI do El Niño agora vem da NOAA/CPC mesmo quando o navegador bloqueia a leitura direta (e fica guardado com a data); a temperatura do mar no Pacífico e em Gaza usa a análise diária de satélite da NOAA (OISST) quando o Open-Meteo falha, e mostra a anomalia em relação à média de 1971–2000; e, sem conexão, o tempo do Levante mostra a última leitura real com data e hora, em vez de valores de exemplo.'],
            ['3.4.2', '17/12/2026', 'Proteção dos seus dados: um cofre de notícias corrompido não trava mais o site (fica uma cópia de resgate); o backup completo agora leva a lista de filmes, as versões do grimório e as preferências de voz; o salvamento automático lembra se você desligou, guarda no máximo 300 notícias sozinho (as salvas à mão nunca são apagadas), não copia mais o grimório em cada notícia e pausa com a aba escondida; Ajustes mostra o espaço usado; a voz para em toda troca de aba, inclusive indo para o Clima; e o registro do El Niño não grava mais um valor inventado quando o dado não carregou.'],
            ['3.4.1', '10/12/2026', 'Revisão geral: a narração para ao trocar de aba, o mapa rola até a vista quando a história começa no celular, e correções achadas no teste de todos os botões.'],
            ['3.4.0', '10/12/2026', 'Pronúncia gravada para todas as letras e palavras do árabe, que toca em qualquer aparelho. Narração em voz feminina na história do mapa de Território. Cartões de memória explicados passo a passo, com rodadas de 12 e escada de caixas. Mostra Palestina no Cinemamed 2026 na aba Artes. A aba Água e IA virou um bloco resumido dentro do Clima.'],
            ['3.3.0', '10/12/2026', 'Aba Água e IA: falência hídrica da ONU, quem usa a água do mundo, régua das escalas da gota ao planeta, calculadora do próprio uso, água na Palestina, estresse hídrico ao vivo do Banco Mundial, notícias do mês e pesquisa de estudos no OpenAlex. Cada número com fonte, data e link (padrão ALCOA), explicado também nos Ajustes.'],
            ['3.2.0', '10/12/2026', 'Abas com nomes curtos e menu que rola com setas, sempre mostrando a aba aberta; fotos das notícias tiradas da própria matéria; jogo de perguntas novo, com instrução, barra de progresso, explicação e botão de próxima; aba Pensamento nova: linha do tempo de mil anos, fichas animadas, rede de quem conversa com quem, cartões de conceitos e desafio "quem pensou isso?".'],
            ['3.1.0', '10/12/2026', 'Mapas e fotos voltam a carregar mesmo quando o app de arquivos bloqueia imagens; voz online para o árabe no Android; Território no tempo com história contada pelos lugares, cortina para comparar duas fases e teste rápido; Notícias e arquivo redesenhados (ao vivo e meu arquivo, busca, filtros, desfazer); Ajustes novos em seis seções; cinco temas novos (Oliveira, Tatreez, Mar de Gaza, Romã, Areia); fundo vivo, cartões que inclinam, ondinha nos botões e controle de velocidade das animações; GDELT em fila para não ser bloqueado.'],
            ['3.0.0', '10/12/2026', 'Aba Língua árabe: alfabeto vivo com as quatro formas e voz, treino de traço, oficina de palavras com valor abjad, raízes (pátria e colônia, valor e resistência), nomes de lugar da Palestina com quiz e atalho para o Atlas, caligrafia em seis estilos, números e cartões de memória. Ateliê na aba Artes: tatreez em ponto cruz com espelho e motivos, e gerador de estrelas geométricas pelo método de Hankin. Abertura animada; Chart.js 4.6.3.'],
            ['2.8.3', '05/12/2026', 'Cinema: cartazes reais carregados ao vivo da Wikipédia (com o cartaz tipográfico como reserva).'],
            ['2.8.2', '05/12/2026', 'Notícias ao vivo mais robustas (quatro intermediários + GDELT, com atalhos quando nada responde), também na aba Clemesha; glossário não estica mais os cartões vizinhos.'],
            ['2.8.1', '05/12/2026', 'Cinema: links de busca (YouTube, JustWatch, Letterboxd, Wikipédia) usam o título internacional; transliterações duvidosas removidas; From Ground Zero marcado como pré-selecionado ao Oscar.'],
            ['2.8.0', '05/12/2026', 'Aba Cinema e música: linha do tempo do cinema palestino, cinema árabe por país, catálogo com lista de "quero ver", laboratório de maqam com quartos de tom, ritmos tocáveis, instrumentos que soam, vozes da música e notícias ao vivo.'],
            ['2.7.0', '05/12/2026', 'Animações no site todo (entrada dos blocos, cartões, menu, janelas, voltar ao topo); revisão geral de bugs: rótulos dos mapas, perfil do relevo, aviso de backup repetido, textos padronizados, busca do mapa no celular.'],
            ['2.6.0', '05/12/2026', 'Aba Clemesha com imagens, vídeos e animações; chave para desligar animações; versão nos Ajustes.'],
            ['2.5.0', '05/12/2026', 'Aba Arlene Clemesha: o que ela está falando agora, com busca a cada 15 min.'],
            ['2.4.1', '05/12/2026', 'Temperatura no planeta inteiro, luzes noturnas pelos satélites NOAA, caixas do mapa minimizáveis.'],
            ['2.3.1', '05/12/2026', 'Mapa de calor cobrindo o Oriente Médio; fundo noturno de satélite.'],
            ['2.4.0', '05/12/2026', 'Busca de lugares nos mapas, tela cheia, luzes à noite (NASA).'],
            ['2.3.0', '05/12/2026', 'Mapa de calor ao vivo (Open-Meteo) no lugar da imagem térmica parada.'],
            ['2.2.1', '05/12/2026', 'Mapa de ruas sem bloqueio; zoom pela rodinha do mouse.'],
            ['2.2.0', '04/12/2026', 'Grimório redesenhado: caderno de fichamentos com sumário, leitura, versões e exportação.'],
            ['2.1.0', '04/12/2026', 'Aba Território no tempo: a Palestina de 1945 a hoje, em sete momentos.'],
            ['2.0.0', '04/12/2026', 'Redesenho Atlas iluminado e aba Hoje.'],
            ['1.10.0', '', 'Aba Economia: inflação, gasto militar, mão de obra e atividades econômicas.'],
            ['1.9.0', '', 'Correções, dados ao vivo, backup completo e fontes conferidas.'],
            ['1.2.0 a 1.8.0', '', 'Versões do Vitor (arquivos geostrat V2 a V8).'],
            ['0.6.0 a 0.9.0', '', 'Primeiras versões do Vitor, Al-Mizan & Al-Kimiya.']
        ];
        function renderVersionInfo() {
            const box = document.getElementById('ver-card');
            const D = APP_CHANGELOG.find(x => x[3]), raiz = typeof SITE_BASE === 'string' ? SITE_BASE : '';
            const destaque = D ? `<div class="ver-dq"><p class="ver-dq-t"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.500l2.900 6.100 6.600.900-4.800 4.700 1.200 6.700L12 17.700l-5.900 3.200 1.200-6.700L2.500 9.500l6.600-.900z"/></svg><b>${D[0]}</b><span>Versão de destaque</span><button type="button" class="ver-q" aria-expanded="false" aria-controls="ver-pq" aria-label="Por que esta versão tem destaque">?</button></p><p id="ver-pq" hidden>${D[3]}</p><p>${D[2]} <a href="${raiz}classico/">Abrir a 4.9.4</a></p></div>` : '';
            if (box) box.innerHTML = `<h4>Al-Mizan <span>versão ${APP_VERSION}</span></h4>
                <p>Numeração MAIOR.MENOR.CORREÇÃO: o primeiro número muda quando o site é redesenhado, o segundo quando ganha uma aba ou recurso novo, o terceiro quando algo é só consertado.</p>${destaque}
                <details><summary>O que mudou em cada versão</summary><ol>${APP_CHANGELOG.map(([v, d, t, pq]) => `<li${pq ? ' class="is-dq"' : ''}><b>${v}${pq ? ' ★' : ''}</b><span>${t}${d ? ` <em style="color:var(--text-muted);font-style:normal">(${d})</em>` : ''}</span></li>`).join('')}</ol></details>`;
            const q = box && box.querySelector('.ver-q'); if (q) q.onclick = () => { const p = document.getElementById('ver-pq'); p.hidden = !p.hidden; q.setAttribute('aria-expanded', String(!p.hidden)); };
            const f = document.getElementById('ver-foot');
            if (f) f.textContent = 'versão ' + APP_VERSION;
        }
        document.addEventListener('DOMContentLoaded', renderVersionInfo);
        setTimeout(renderVersionInfo, 0);
        // =====================================================================
        // MOVIMENTO NO SITE TODO (2.7.0)
        // Entrada animada dos blocos, cartões que reagem ao mouse, indicador do
        // menu que desliza, barra de leitura e botão de voltar ao topo.
        // Tudo desliga com Ajustes > 6 (ou com a preferência do sistema).
        // =====================================================================
        const MOTION = { io: null, batch: 0, batchTimer: null };
        const RV_SEL = '.ag-stat, .ag-def > div, .root-word, .tp-place, .tat-notes > div, .lang-trace-box, #lang-quiz, .witch-card, .witch-panel, .book-card, .hoje-stat, .hist-stat, .grim-hero, .clem-hero, .grim-shelf-head, .hoje-block, .eco-card, .ver-card, .hoje-news li, .hoje-otd li';
        const RV_SKIP = 'details, .leaflet-container, #deep-dive-modal, #settings-modal, #clem-feed, .tarot-card, .tarot-3d-spin, [class*="tarot"], #grim-book, .mapx-search, .heat-ctrl, .night-ctrl';

        function motionOff() { return document.body.classList.contains('reduce-motion') || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches); }

        function motionObserver() {
            if (MOTION.io || !('IntersectionObserver' in window)) return MOTION.io;
            MOTION.io = new IntersectionObserver(entries => {
                entries.forEach(en => {
                    if (!en.isIntersecting) return;
                    const el = en.target;
                    MOTION.io.unobserve(el);
                    el.style.setProperty('--rv-d', Math.min(MOTION.batch++, 5) * 35 + 'ms');
                    el.classList.add('rv-in');
                    clearTimeout(MOTION.batchTimer);
                    MOTION.batchTimer = setTimeout(() => { MOTION.batch = 0; }, 140);
                });
            }, { rootMargin: '0px 0px -6% 0px', threshold: 0.04 });
            return MOTION.io;
        }

        function motionReveal(root) {
            if (!root || motionOff()) return;
            const io = motionObserver();
            if (!io) return;
            const inScroller = el => { for (let a = el.parentElement; a && a !== root; a = a.parentElement) { const o = getComputedStyle(a).overflowY; if (o === 'auto' || o === 'scroll') return true; } return false; };
            const cands = [...root.querySelectorAll(RV_SEL)].filter(el => !el.closest(RV_SKIP) && el.offsetParent !== null && !inScroller(el));
            // anima as "folhas": um bloco que contém outros blocos animados fica parado e só os de dentro entram
            const leaves = cands.filter(el => !cands.some(o => o !== el && el.contains(o))).slice(0, 80);
            leaves.forEach(el => {
                el.classList.remove('rv-in');
                el.classList.add('rv');
                io.observe(el);
            });
            // proteção: nada que já esteja na tela fica invisível
            clearTimeout(MOTION.safety);
            MOTION.safety = setTimeout(() => {
                root.querySelectorAll('.rv:not(.rv-in)').forEach(el => {
                    const r = el.getBoundingClientRect();
                    if (r.bottom > 0 && r.top < innerHeight) { io.unobserve(el); el.classList.remove('rv'); }
                });
            }, 1500);
        }

        // limpa as classes depois da animação (para não brigar com o efeito de passar o mouse)
        document.addEventListener('animationend', ev => {
            const el = ev.target;
            if (ev.animationName === 'rvIn' && el.classList) { el.classList.remove('rv', 'rv-in'); el.style.removeProperty('--rv-d'); }
        });

        function motionClearAll() {
            document.querySelectorAll('.rv').forEach(el => { el.classList.remove('rv', 'rv-in'); if (MOTION.io) MOTION.io.unobserve(el); });
        }

        // cartões clicáveis ganham resposta ao mouse
        function motionMarkLift(root) {
            (root || document).querySelectorAll('.witch-card[onclick], .witch-panel[onclick], .hoje-stat, .book-card, .grim-jump button, [onclick].cursor-pointer').forEach(el => {
                if (!el.closest('.leaflet-container, #settings-modal, #deep-dive-modal')) el.classList.add('lift');
            });
        }

        // indicador do menu que desliza até a aba ativa
        function motionInk() {
            const nav = document.querySelector('.nav-scroll');
            if (!nav) return;
            let ink = nav.querySelector('.nav-ink');
            if (!ink) { ink = document.createElement('span'); ink.className = 'nav-ink'; ink.setAttribute('aria-hidden', 'true'); nav.appendChild(ink); nav.classList.add('nav-has-ink'); }
            const act = nav.querySelector('.atlas-tab.is-active');
            if (!act) { ink.style.opacity = '0'; return; }
            const pad = parseFloat(getComputedStyle(act).paddingLeft) || 8;
            ink.style.opacity = '1';
            ink.style.width = Math.max(10, act.offsetWidth - pad * 2) + 'px';
            ink.style.transform = `translateX(${act.offsetLeft + pad}px)`;
            // no celular, traz a aba ativa para a vista
            if (nav.scrollWidth > nav.clientWidth) {
                const target = act.offsetLeft - (nav.clientWidth - act.offsetWidth) / 2;
                nav.scrollTo({ left: Math.max(0, target), behavior: motionOff() ? 'auto' : 'smooth' });
            }
            motionNavFade();
        }
        function motionNavFade() {
            const nav = document.querySelector('.nav-scroll');
            if (!nav) return;
            nav.classList.toggle('has-more-right', nav.scrollLeft + nav.clientWidth < nav.scrollWidth - 4);
            nav.classList.toggle('has-more-left', nav.scrollLeft > 4);
        }

        // barra de leitura e botão de voltar ao topo
        function motionScrollUi() {
            const bar = document.getElementById('scroll-prog');
            const top = document.getElementById('to-top');
            const h = document.documentElement.scrollHeight - innerHeight;
            const k = h > 0 ? Math.min(1, scrollY / h) : 0;
            if (bar) bar.style.transform = `scaleX(${k})`;
            // 4.2.2: aparece só ao rolar para cima, para não cobrir os botões das oficinas no celular
            const d = scrollY - (motionScrollUi.y || 0); if (top && (Math.abs(d) > 8 || scrollY <= 900)) top.classList.toggle('is-on', scrollY > 900 && d < 0); if (Math.abs(d) > 8) motionScrollUi.y = scrollY;
        }

        function motionAfterTab(tabKey) {
            const sec = document.getElementById('sec-' + tabKey);
            requestAnimationFrame(() => { motionInk(); motionMarkLift(sec); motionReveal(sec); motionScrollUi(); });
        }

        (function motionInit() {
            const boot = () => {
                const bar = document.createElement('div'); bar.id = 'scroll-prog'; bar.setAttribute('aria-hidden', 'true'); document.body.appendChild(bar);
                const up = document.createElement('button'); up.id = 'to-top'; up.type = 'button'; up.setAttribute('aria-label', 'Voltar ao topo'); up.title = 'Voltar ao topo'; up.textContent = '↑';
                up.addEventListener('click', () => window.scrollTo({ top: 0, behavior: motionOff() ? 'auto' : 'smooth' }));
                document.body.appendChild(up);
                let raf = 0;
                window.addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; motionScrollUi(); }); }, { passive: true });
                window.addEventListener('resize', () => motionInk());
                document.querySelector('.nav-scroll')?.addEventListener('scroll', motionNavFade, { passive: true });
                const act = document.querySelector('.tab-section.active');
                motionInk();
                motionMarkLift(document);
                if (act) motionReveal(act);
            };
            if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else setTimeout(boot, 0);
        })();

