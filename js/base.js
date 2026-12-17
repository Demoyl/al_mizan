// Al-Mizan: carregamento das bibliotecas, segurança e utilidades.
// Parte 1 de 18. As partes carregam em ordem pelo index.html e dividem as mesmas variáveis globais.
        // 3.7.0: bibliotecas pesadas sob demanda. Leaflet (mapas) e Chart.js (gráficos) saem do carregamento inicial:
        // a página Hoje aparece primeiro e cada biblioteca é baixada quando uma aba precisa dela.
        // Ordem de busca: cópia no próprio site (vendor/), o mesmo arquivo pelo endereço completo do site e, por último, a CDN.
        // O integrity confere que o arquivo é exatamente o da versão esperada, venha de onde vier.
        const LIB_SITE = 'https://demoyl.github.io/al_mizan/';
        const LIBS = {
            leaflet: {
                test: () => typeof window.L !== 'undefined' && typeof window.L.map === 'function',
                css: { file: 'vendor/leaflet/leaflet.css', cdn: 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css', sri: 'sha384-sHL9NAb7lN7rfvG5lfHpm643Xkcjzp4jFvuavGOndn6pjVqS6ny56CAt3nsEVT4H' },
                js: { file: 'vendor/leaflet/leaflet.js', cdn: 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js', sri: 'sha384-cxOPjt7s7Iz04uaHJceBmS+qpjv2JkIHNVcuOrM+YHwZOmJGBXI00mdUXEq65HTH' },
                after: () => { if (typeof netHookLeaflet === 'function') netHookLeaflet(); }
            },
            chart: {
                test: () => typeof window.Chart !== 'undefined',
                js: { file: 'vendor/chart/chart.umd.min.js', cdn: 'https://cdn.jsdelivr.net/npm/chart.js@4.6.3/dist/chart.umd.min.js', sri: 'sha384-15+MaZPOQzB6LgzespevqKOM2SRE6r5627BhWsFOtm0OQQS0adbw35Gsmt3mxPVE' }
            }
        };
        const LIB_P = {}, LIB_FAIL = {};
        function libTag(kind, src, sri) {
            return new Promise((ok, no) => {
                const t = document.createElement(kind === 'css' ? 'link' : 'script');
                if (kind === 'css') { t.rel = 'stylesheet'; t.href = src; } else { t.src = src; t.async = false; }
                t.integrity = sri; t.crossOrigin = 'anonymous'; t.dataset.lib = '1';
                t.onload = () => ok();
                t.onerror = () => { t.remove(); no(new Error(src)); };
                document.head.appendChild(t);
            });
        }
        function libTry(kind, spec) {
            const srcs = [spec.file];
            const abs = LIB_SITE + spec.file;
            if (new URL(spec.file, location.href).href !== abs) srcs.push(abs);
            srcs.push(spec.cdn);
            return srcs.reduce((p, src) => p.catch(() => libTag(kind, src, spec.sri)), Promise.reject());
        }
        function libLoad(name) {
            const lib = LIBS[name];
            if (lib.test()) return Promise.resolve();
            if (LIB_P[name]) return LIB_P[name];
            const parts = [libTry('js', lib.js)];
            if (lib.css) parts.push(libTry('css', lib.css).catch(() => {}));   // sem o CSS o mapa fica feio, mas funciona
            LIB_P[name] = Promise.all(parts).then(() => {
                if (!lib.test()) throw new Error(name);
                delete LIB_FAIL[name];
                try { if (lib.after) lib.after(); } catch (e) {}
            }).catch(e => {
                LIB_FAIL[name] = true;
                delete LIB_P[name];   // a próxima tentativa (por exemplo, quando a internet voltar) começa do zero
                throw e;
            });
            return LIB_P[name];
        }
        // roda depois que a página terminou de carregar e o navegador ficou livre (ou no máximo em 4 s)
        function pageIdle(fn) {
            let done = false;
            const go = () => { if (done) return; done = true; if (window.requestIdleCallback) requestIdleCallback(() => fn(), { timeout: 2500 }); else setTimeout(fn, 200); };
            if (document.readyState === 'complete') go(); else window.addEventListener('load', go, { once: true });
            setTimeout(go, 4000);
        }
        // 3.7.0: modo offline (sw.js) e instalação na tela inicial
        let pwaPrompt = null;
        window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); pwaPrompt = e; pwaRender(); });
        window.addEventListener('appinstalled', () => { pwaPrompt = null; if (typeof showToast === 'function') showToast('Al-Mizan instalado na tela inicial.'); pwaRender(); });
        window.addEventListener('offline', () => { if (typeof showToast === 'function') showToast('Sem internet: o site segue com o que ficou guardado neste aparelho.'); });
        window.addEventListener('online', () => { if (typeof showToast === 'function') showToast('A internet voltou.'); });
        function pwaStandalone() { return !!((window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true); }
        function pwaIOS() { return /iPhone|iPad|iPod/.test(navigator.userAgent || '') || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1); }
        function pwaInstall() {
            if (!pwaPrompt) return;
            const ev = pwaPrompt;
            ev.prompt();
            Promise.resolve(ev.userChoice).catch(() => {}).then(() => { pwaPrompt = null; pwaRender(); });
        }
        function swInit() {
            if (!('serviceWorker' in navigator) || location.protocol !== 'https:' || !location.pathname.startsWith('/al_mizan/')) return;
            navigator.serviceWorker.register('/al_mizan/sw.js', { scope: '/al_mizan/', updateViaCache: 'none' }).catch(() => {});
        }
        async function pwaOfflineText() {
            if (!('serviceWorker' in navigator) || !('caches' in window)) return 'Este navegador não guarda o site para usar sem internet.';
            try {
                const keys = await caches.keys();
                if (!keys.some(k => k.startsWith('almizan-core-'))) return 'Ainda não guardado. Abra o site com internet e espere um minuto.';
                const n = keys.includes('almizan-audio-v1') ? (await (await caches.open('almizan-audio-v1')).keys()).length : 0;
                return 'Guardado neste aparelho: a página, os mapas e gráficos (sem as imagens de satélite) e ' + n + (n === 1 ? ' áudio' : ' áudios') + '. Notícias, clima e El Niño mostram a última leitura.';
            } catch (e) { return 'Não deu para conferir agora.'; }
        }
        function pwaRender() {
            const btn = document.getElementById('pwa-btn'), hint = document.getElementById('pwa-hint'), off = document.getElementById('pwa-off');
            if (btn) btn.hidden = !pwaPrompt || pwaStandalone();
            if (hint) hint.textContent = pwaStandalone() ? 'Já está instalado e aberto como aplicativo.'
                : pwaPrompt ? 'Abre como um aplicativo, com ícone próprio.'
                : pwaIOS() ? 'No iPhone, pelo Safari: toque em Compartilhar e depois em Adicionar à Tela de Início.'
                : 'No Chrome do celular: menu (os três pontinhos) e depois Instalar app ou Adicionar à tela inicial.';
            if (off) pwaOfflineText().then(t => { off.textContent = t; });
        }

        function libFailBox(el, what) {
            if (el) el.innerHTML = '<div class="p-6 text-sm text-gray-300">Não foi possível carregar ' + what + ' (sem internet?). Abra a aba de novo quando a conexão voltar.</div>';
        }

        // Memória segura (funciona com ou sem localStorage)
        const SafeStorage = {
            memory: {},
            get(key) {
                try { return localStorage.getItem(key) || this.memory[key] || null; }
                catch (e) { return this.memory[key] || null; }
            },
            set(key, val) {
                this.memory[key] = val;
                try { localStorage.setItem(key, val); return true; }
                catch (e) {
                    if (!this._warned) {
                        this._warned = true;
                        setTimeout(() => showToast('Armazenamento do navegador cheio ou bloqueado — faça um Backup Completo agora (Ajustes)!'), 600);
                    }
                    return false;
                }
            }
        };

        function showToast(msg) {
            const box = document.getElementById('toast-box');
            if (!box) return;
            box.textContent = msg;
            box.classList.add('show');
            setTimeout(() => box.classList.remove('show'), 3200);
        }

        // ===== v9: utilidades de segurança e formatação =====
        function esc(v) {
            return String(v === null || v === undefined ? '' : v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
        }
        function safeUrl(u) {
            const str = String(u || '');
            if (!/^(https?:|data:image\/)/i.test(str)) return '#';
            return str.replace(/'/g, '%27').replace(/"/g, '%22').replace(/</g, '%3C').replace(/>/g, '%3E').replace(/ /g, '%20');
        }
        function fmtT(v) { return (v === null || v === undefined || v === '') ? 'n/d' : `${v}°C`; }
        function hhmm(d) { return (d || new Date()).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }); }
        const NO_IMAGE_SVG = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="400" height="260" viewBox="0 0 400 260"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#22336e"/><stop offset="1" stop-color="#0d1530"/></linearGradient><radialGradient id="r" cx=".82" cy=".18" r=".6"><stop offset="0" stop-color="#e0a526" stop-opacity=".35"/><stop offset="1" stop-color="#e0a526" stop-opacity="0"/></radialGradient></defs><rect width="400" height="260" fill="url(#g)"/><rect width="400" height="260" fill="url(#r)"/><text x="24" y="222" fill="#f3ecdc" fill-opacity=".9" font-family="Georgia, serif" font-size="26" font-weight="bold">Al-Mizan</text><text x="24" y="244" fill="#b8b19c" font-family="sans-serif" font-size="13">foto não disponível</text></svg>').replace(/'/g, '%27');
        const DATA_ASOF = 'dez/2026';
        function markGlobalSync() {
            const el = document.getElementById('global-sync-badge');
            if (el) el.textContent = `atualizado às ${hhmm()}`;
        }

