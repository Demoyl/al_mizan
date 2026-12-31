// Al-Mizan: carregamento das bibliotecas, segurança e utilidades.
// Parte 1 de 18. As partes carregam em ordem pelo index.html e dividem as mesmas variáveis globais.
        // 3.7.0: bibliotecas pesadas sob demanda. Leaflet (mapas) e Chart.js (gráficos) saem do carregamento inicial:
        // a página Hoje aparece primeiro e cada biblioteca é baixada quando uma aba precisa dela.
        // Ordem de busca: cópia no próprio site (vendor/), o mesmo arquivo pelo endereço completo do site e, por último, a CDN.
        // O integrity confere que o arquivo é exatamente o da versão esperada, venha de onde vier.
        const LIB_SITE = 'https://demoyl.github.io/al_mizan/';
        // 3.8.2: a página de teste (/teste/) usa as bibliotecas da raiz (../vendor/), sem cópia duplicada.
        // Na raiz isto vale '' e nada muda, então o mesmo arquivo serve nas duas páginas.
        const SITE_BASE = /\/(?:teste|novo|classico)\/[^/]*$/.test(location.pathname) ? '../' : '';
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
            const srcs = [SITE_BASE + spec.file];   // 3.8.2: ../vendor/ na página de teste
            const abs = LIB_SITE + spec.file;
            if (new URL(SITE_BASE + spec.file, location.href).href !== abs) srcs.push(abs);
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
            // 3.8.2: B07 — a página de teste não registra service worker. Registrar o da raiz daqui fazia o teste ser
            // controlado por ele; e um sw.js próprio do teste teria os caches "almizan-*" apagados pelo activate do sw.js da
            // raiz (e vice-versa). O teste roda sempre pela rede; o modo offline se testa na raiz (.claude/qa/sw_https.py).
            if (SITE_BASE) return;
            navigator.serviceWorker.register('/al_mizan/sw.js', { scope: '/al_mizan/', updateViaCache: 'none' }).catch(() => {});
            // 5.7.1: imagens e áudios baixam por este pedido, depois que o site abriu. Se parar no meio, continua na próxima visita.
            navigator.serviceWorker.ready.then(r => setTimeout(() => { if (r.active && !appSettings.poupaDados) r.active.postMessage({ almizan: 'guardar' }); }, 5000)).catch(() => {});
        }
        async function pwaOfflineText() {
            if (SITE_BASE) return 'Este é o site novo, em construção: aqui o modo sem internet fica desligado de propósito. Ele funciona no site principal.';   // 3.8.2: B07
            if (!('serviceWorker' in navigator) || !('caches' in window)) return 'Este navegador não guarda o site para usar sem internet.';
            try {
                const keys = await caches.keys();
                if (!keys.some(k => k.startsWith('almizan-core-'))) return 'Ainda não guardado. Abra o site com internet e espere um minuto.';
                const n = keys.includes('almizan-audio-v1') ? (await (await caches.open('almizan-audio-v1')).keys()).length : 0;
                return 'Guardado neste aparelho: a página, os mapas e gráficos (sem as imagens de satélite) e ' + n + (n === 1 ? ' áudio' : ' áudios') + '. Os áudios chegam aos poucos, com o site aberto. Notícias, clima e El Niño mostram a última leitura.';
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
        // 3.8.1: quando uma gravação falha (armazenamento cheio ou bloqueado), a chave fica "pendente"
        // e a leitura devolve o valor desta visita, não o antigo do navegador. Assim o backup sai com o
        // que ela acabou de escrever. Texto vazio ("") continua vazio, não vira "nada salvo" (null).
        const SafeStorage = {
            memory: {},
            pending: {},
            get(key) {
                if (this.pending[key] && Object.prototype.hasOwnProperty.call(this.memory, key)) return this.memory[key];
                try {
                    const v = localStorage.getItem(key);
                    if (v !== null) return v;
                } catch (e) {}
                return Object.prototype.hasOwnProperty.call(this.memory, key) ? this.memory[key] : null;
            },
            set(key, val) {
                val = String(val);
                this.memory[key] = val;
                try {
                    localStorage.setItem(key, val);
                    if (this.hasPending()) {
                        // voltou a gravar: tenta de novo o que tinha ficado pendente
                        delete this.pending[key];
                        Object.keys(this.pending).forEach(k => { try { localStorage.setItem(k, this.memory[k]); delete this.pending[k]; } catch (e) {} });
                        storageWarnUpdate();
                    }
                    return true;
                } catch (e) {
                    this.pending[key] = 1;
                    storageWarnUpdate();
                    return false;
                }
            },
            hasPending() { return Object.keys(this.pending).length > 0; }
        };

        // 3.8.1: faixa fixa enquanto alguma coisa não conseguiu ser gravada no navegador.
        function storageWarnUpdate() {
            if (typeof document === 'undefined' || !document.body) return;
            let bar = document.getElementById('storage-warn');
            const on = SafeStorage.hasPending();
            if (!on) { if (bar) bar.hidden = true; return; }
            if (!bar) {
                bar = document.createElement('div');
                bar.id = 'storage-warn';
                bar.setAttribute('role', 'alert');
                bar.innerHTML = '<p><b>O navegador não está conseguindo salvar.</b> O armazenamento está cheio ou bloqueado. O que você fez nesta visita ainda está aqui: baixe o backup antes de fechar a página.</p><button type="button" onclick="exportFullBackup()">Baixar backup agora</button>';
                document.body.appendChild(bar);
            }
            bar.hidden = false;
        }

        // 3.8.1: data local (não a de Londres) para nomes de arquivo e cópias de resgate.
        function localYMD(d) {
            d = d || new Date();
            return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
        }

        // 3.8.1: guarda uma cópia de resgate com a data, sem apagar a anterior.
        // Fica no máximo 3 cópias por chave; a mais antiga sai primeiro.
        function keepRescue(key, raw) {
            if (raw === null || raw === undefined || raw === '') return null;
            raw = String(raw);
            const base = key + '_resgate_';
            const rx = /^(\d{4}-\d{2}-\d{2})(?:-(\d{1,2}))?$/;
            const mine = new Set();
            try {
                for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k && k.startsWith(base)) mine.add(k); }
            } catch (e) {}
            Object.keys(SafeStorage.memory).forEach(k => { if (k.startsWith(base)) mine.add(k); });
            // ordem do tempo: data, depois o número do dia (sem número = 1)
            const list = [...mine].map(k => { const m = k.slice(base.length).match(rx); return m ? { k, d: m[1], n: m[2] ? +m[2] : 1 } : null; })
                .filter(Boolean).sort((a, b) => a.d < b.d ? -1 : a.d > b.d ? 1 : a.n - b.n);
            if (list.some(x => SafeStorage.get(x.k) === raw)) return null;   // essa mesma cópia já existe
            const today = localYMD();
            const nToday = list.filter(x => x.d === today).reduce((m, x) => Math.max(m, x.n), 0);
            if (nToday >= 99) return null;
            const name = base + today + (nToday ? '-' + (nToday + 1) : '');
            // grava a nova primeiro; só apaga a mais antiga depois que a nova ficou guardada de verdade
            // se não deu para gravar (cheio), a cópia fica na memória desta visita e vai no backup;
            // nenhuma cópia antiga é apagada
            if (!SafeStorage.set(name, raw)) return name;
            while (list.length >= 3) {
                const old = list.shift().k;
                try { localStorage.removeItem(old); } catch (e) {}
                delete SafeStorage.memory[old]; delete SafeStorage.pending[old];
            }
            return name;
        }

        // 3.8.1: lê um dado salvo conferindo o tipo. Se estiver estragado, o texto original vira uma
        // cópia de resgate com a data e o site usa o padrão, em vez de quebrar a parte inteira.
        // kind: 'obj' (objeto comum) ou 'arr' (lista).
        function readJSON(key, fallback, kind) {
            const raw = SafeStorage.get(key);
            if (raw === null || raw === '') return fallback;
            let v;
            try { v = JSON.parse(raw); } catch (e) { v = undefined; }
            const ok = kind === 'arr' ? Array.isArray(v) : (v !== null && typeof v === 'object' && !Array.isArray(v));
            if (ok) return v;
            keepRescue(key, raw);
            return fallback;
        }

        // 3.8.1: pede ao navegador para não apagar os dados sozinho (o Safari apaga depois de 7 dias sem uso).
        // Pedido uma vez por visita, depois de uma ação dela (escrever no grimório, revisar um cartão, baixar backup).
        const STORAGE_PERSIST = { asked: false, state: 'unknown' };
        function storagePersistCheck() {
            if (!(navigator.storage && navigator.storage.persisted)) { STORAGE_PERSIST.state = 'unsupported'; return Promise.resolve('unsupported'); }
            return navigator.storage.persisted().then(p => { STORAGE_PERSIST.state = p ? 'yes' : 'no'; return STORAGE_PERSIST.state; }).catch(() => 'unknown');
        }
        function askPersistentStorage() {
            if (STORAGE_PERSIST.asked) return;
            STORAGE_PERSIST.asked = true;
            if (!(navigator.storage && navigator.storage.persist)) { STORAGE_PERSIST.state = 'unsupported'; return; }
            storagePersistCheck().then(st => {
                if (st === 'yes') return;
                return navigator.storage.persist().then(p => { STORAGE_PERSIST.state = p ? 'yes' : 'no'; });
            }).catch(() => {}).then(() => { if (typeof updateStorageUsage === 'function') updateStorageUsage(); });
        }

        // 3.8.1: texto seguro para usar como argumento dentro de onclick="...".
        // JSON põe aspas e barras certas; esc protege o atributo. O navegador decodifica &quot; antes de rodar.
        function jsq(v) { return esc(JSON.stringify(String(v === null || v === undefined ? '' : v))); }

        // 3.8.1: um aviso importante pode segurar a caixa por alguns segundos (lock, em ms),
        // para outro aviso logo depois não esconder o que importa.
        function showToast(msg, lock) {
            const now = Date.now();
            if (!lock && now < (showToast.lockUntil || 0)) return;
            if (lock) showToast.lockUntil = now + lock;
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
        // 5.7.1: hora de Gaza (a do aparelho pode ser a do Brasil). Usada nas leituras do tempo de lá.
        const GAZA_HORA = (() => { try { return new Intl.DateTimeFormat('pt-BR', { timeZone: 'Asia/Gaza', hour: '2-digit', minute: '2-digit' }); } catch (e) { return new Intl.DateTimeFormat('pt-BR', { timeZone: 'Asia/Jerusalem', hour: '2-digit', minute: '2-digit' }); } })();
        function hhmmGaza(d) { return GAZA_HORA.format(d || new Date()); }
        function stampGaza(ms) { return `${new Date(ms).toLocaleDateString('pt-BR', { timeZone: GAZA_HORA.resolvedOptions().timeZone })} ${hhmmGaza(new Date(ms))}`; }
        // pedido com prazo: servidor que não responde não deixa a tela esperando para sempre
        function fetchPrazo(url, ms) { const c = new AbortController(), t = setTimeout(() => c.abort(), ms || 10000); return fetch(url, { signal: c.signal }).finally(() => clearTimeout(t)); }
        const NO_IMAGE_SVG = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="400" height="260" viewBox="0 0 400 260"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#22336e"/><stop offset="1" stop-color="#0d1530"/></linearGradient><radialGradient id="r" cx=".82" cy=".18" r=".6"><stop offset="0" stop-color="#e0a526" stop-opacity=".35"/><stop offset="1" stop-color="#e0a526" stop-opacity="0"/></radialGradient></defs><rect width="400" height="260" fill="url(#g)"/><rect width="400" height="260" fill="url(#r)"/><text x="24" y="222" fill="#f3ecdc" fill-opacity=".9" font-family="Georgia, serif" font-size="26" font-weight="bold">Al-Mizan</text><text x="24" y="244" fill="#b8b19c" font-family="sans-serif" font-size="13">foto não disponível</text></svg>').replace(/'/g, '%27');
        const DATA_ASOF = 'dez/2026';
        function markGlobalSync() {
            const el = document.getElementById('global-sync-badge');
            if (el) el.textContent = `atualizado às ${hhmm()}`;
        }

