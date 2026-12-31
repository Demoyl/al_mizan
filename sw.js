// Al-Mizan: modo offline (desde a 3.7.0; partes do site em css/, js/ e data/ desde a 3.8.0).
// A página abre sempre pela internet quando há conexão (nunca fica presa numa versão velha) e, sem internet,
// usa a última cópia guardada. Bibliotecas, ícones e áudios ficam guardados neste aparelho.
// Ao publicar uma versão nova, troque VERSION abaixo junto com APP_VERSION em js/navegacao.js.
// Para desligar o modo offline de vez: publique um sw.js que só chama self.registration.unregister().
const VERSION = '5.9.0';
const SITE = '/al_mizan/';
const CORE_CACHE = 'almizan-core-' + VERSION;   // página e bibliotecas desta versão
const AUDIO_CACHE = 'almizan-audio-v1';          // áudios têm nome único por conteúdo, então valem entre versões
const EXTRA_CACHE = 'almizan-extra-v1';          // fontes do Google e cópias da CDN
const CORE = ["", "cozinha/fotos.json", "cozinha/indice.json", "cozinha/lotes/2026-12.json", "css/ajuda.css", "css/antartida.css", "css/app.css", "css/blocos.css", "css/busca.css", "css/capital.css", "css/ceu.css", "css/estante.css", "css/fellah.css", "css/god.css", "css/grimorio-mais.css", "css/livros.css", "css/mais.css", "css/mergulho.css", "css/novo.css", "css/oficinas.css", "css/orbita.css", "css/pecas.css", "css/rotas.css", "css/soberania-3d.css", "css/tailwind.css", "css/tempo.css", "data/capital-terra.json", "data/capital.json", "data/dados-base.js", "data/estante.json", "data/leituras.json", "data/limites.json", "data/livros.json", "data/nakba-aldeias.geojson", "data/oficinas.json", "data/pecas.json", "data/rotas-base.json", "data/tempo.json", "js/ajuda.js", "js/ajustes-god.js", "js/ajustes-mais.js", "js/antartida.js", "js/atelie-rede.js", "js/atlas-dossie-capital.js", "js/atlas-mapas.js", "js/base.js", "js/blocos.js", "js/capital-cenas.js", "js/busca.js", "js/capital.js", "js/ceu.js", "js/cinema-musica.js", "js/clima-elnino.js", "js/cozinha.js", "js/economia.js", "js/estante-cenas.js", "js/estante.js", "js/estudo-backup.js", "js/fellah.js", "js/grimorio-mais.js", "js/hoje.js", "js/lingua-arabe.js", "js/livros.js", "js/menu.js", "js/mergulho.js", "js/navegacao.js", "js/noticias-arquivo.js", "js/oficinas-3d.js", "js/oficinas.js", "js/orbita-conta.js", "js/orbita.js", "js/pecas-cenas.js", "js/pecas.js", "js/pensamento-agua.js", "js/perguntas.js", "js/relato.js", "js/rotas.js", "js/soberania-3d.js", "js/soberania.js", "js/subsolo.js", "js/tarot-grimorio.js", "js/tempo.js", "js/territorio-noticias-ajustes.js", "js/territorio-tempo-inicio.js", "vendor/anime/LICENSE.txt", "vendor/anime/anime-5.1.0.min.js", "vendor/captura/LICENCA.txt", "vendor/captura/modern-screenshot-4.7.0.js", "vendor/satellite/satellite-7.2.0.min.js", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png", "icons/icon-maskable-512.png", "icons/apple-touch-icon.png", "vendor/ts-fsrs.umd.js", "vendor/chart/chart.umd.min.js", "vendor/leaflet/leaflet.js", "vendor/leaflet/leaflet.css", "vendor/leaflet/images/layers-2x.png", "vendor/leaflet/images/layers.png", "vendor/leaflet/images/marker-icon-2x.png", "vendor/leaflet/images/marker-icon.png", "vendor/leaflet/images/marker-shadow.png"];
const MAIS = ["vendor/three/LICENCA.txt", "vendor/three/three-0.188.0.min.js", "data/antartida.png", "data/capital/agua.webp", "data/capital/asfalto.webp", "data/capital/chapa.webp", "data/capital/cisjordania.webp", "data/capital/concreto.webp", "data/capital/madeira.webp", "data/capital/ondulado.webp", "data/capital/pedra.webp", "data/capital/reboco.webp", "data/capital/telha.webp", "data/capital/terra.webp", "data/cenarios/battir.webp", "data/cenarios/battir_m.webp", "data/cenarios/battir_p.webp", "data/cenarios/bordado.webp", "data/cenarios/bordado_p.webp", "data/cenarios/deserto.webp", "data/cenarios/deserto_m.webp", "data/cenarios/deserto_p.webp", "data/cenarios/levante.webp", "data/cenarios/levante_m.webp", "data/cenarios/levante_p.webp", "data/cenarios/mar.webp", "data/cenarios/mar_m.webp", "data/cenarios/mar_p.webp", "data/cenarios/pergaminho.webp", "data/cenarios/pergaminho_p.webp", "data/mergulho/baixo_0.015.webp", "data/mergulho/baixo_0.06.webp", "data/mergulho/celula_0.72.webp", "data/mergulho/celula_11.5.webp", "data/mergulho/celula_2.9.webp", "data/mergulho/celula_45.webp", "data/mergulho/cima_0.06.webp", "data/mergulho/cima_0.24.webp", "data/mergulho/cima_0.97.webp", "data/mergulho/cima_15.5.webp", "data/mergulho/cima_3.9.webp", "data/mergulho/cima_62.webp", "data/mergulho/globo_16.webp", "data/mergulho/globo_4.webp", "data/mergulho/micro_0.5.webp", "data/mergulho/micro_1.25.webp", "data/mergulho/micro_20.webp", "data/mergulho/micro_5.webp", "data/mergulho/micro_80.webp", "data/mergulho/mol_1.1.webp", "data/mergulho/mol_15.webp", "data/mergulho/mol_4.webp", "data/mergulho/mol_60.webp", "data/mergulho/porta.webp", "data/terra-globo.webp"];   // imagens e 3D: um a um, sem travar a instalação
const AUDIO = ["audio/ar/0075711940b1.mp3", "audio/ar/045c2dacfeb7.mp3", "audio/ar/0481ebb516e7.mp3", "audio/ar/05db434ac885.mp3", "audio/ar/10808053fb89.mp3", "audio/ar/141b3eaae249.mp3", "audio/ar/1530d7de9b75.mp3", "audio/ar/1618accbd2b9.mp3", "audio/ar/161e358f877d.mp3", "audio/ar/185dfb4ff646.mp3", "audio/ar/1b792478d171.mp3", "audio/ar/1c43f2ad4308.mp3", "audio/ar/21153ab95fc8.mp3", "audio/ar/23b08cc8c0b4.mp3", "audio/ar/249ad34274e9.mp3", "audio/ar/255340755850.mp3", "audio/ar/262c21de21f2.mp3", "audio/ar/266651745f55.mp3", "audio/ar/2692f57cff01.mp3", "audio/ar/293a9fb8b1cf.mp3", "audio/ar/29f13491653d.mp3", "audio/ar/2a46ee17a3ad.mp3", "audio/ar/2a7cd9e9664a.mp3", "audio/ar/2dcf2343a377.mp3", "audio/ar/2e87e10e7fc2.mp3", "audio/ar/308c3755bd58.mp3", "audio/ar/37d51a406fff.mp3", "audio/ar/3dc971ab22c0.mp3", "audio/ar/40312f887310.mp3", "audio/ar/430b4133be15.mp3", "audio/ar/43987f9b5140.mp3", "audio/ar/45186edade7a.mp3", "audio/ar/455346bb8da7.mp3", "audio/ar/45a5bd12479c.mp3", "audio/ar/4688632e1716.mp3", "audio/ar/468ea857b4b2.mp3", "audio/ar/4d31afab64d7.mp3", "audio/ar/4db78185d64a.mp3", "audio/ar/5683e5729545.mp3", "audio/ar/5a212cb534bd.mp3", "audio/ar/5a8db81de957.mp3", "audio/ar/5bf05f9581cf.mp3", "audio/ar/5d6bdcb54c0c.mp3", "audio/ar/606da014a163.mp3", "audio/ar/60fff9b7020f.mp3", "audio/ar/61922e933789.mp3", "audio/ar/61e464225857.mp3", "audio/ar/62011f793a64.mp3", "audio/ar/62c62753d88e.mp3", "audio/ar/6583d109a5be.mp3", "audio/ar/65beecb0197f.mp3", "audio/ar/670b2e3d079d.mp3", "audio/ar/675c135f49d7.mp3", "audio/ar/69171989adbf.mp3", "audio/ar/6a1dbd2b6617.mp3", "audio/ar/6b212eae2b53.mp3", "audio/ar/6d3d3b178443.mp3", "audio/ar/6d66dcb4c151.mp3", "audio/ar/704c2ac5c288.mp3", "audio/ar/727ba51a1214.mp3", "audio/ar/738b3a0066fc.mp3", "audio/ar/7398cfd60476.mp3", "audio/ar/73b377761190.mp3", "audio/ar/73f724dcc674.mp3", "audio/ar/765f431d2836.mp3", "audio/ar/7c67be66b8f1.mp3", "audio/ar/7c99502201d7.mp3", "audio/ar/7e025f631008.mp3", "audio/ar/816ccf43eda4.mp3", "audio/ar/81b619b3f914.mp3", "audio/ar/85f2587df988.mp3", "audio/ar/86b7d5a8c121.mp3", "audio/ar/8771d33bcb4c.mp3", "audio/ar/89a9a2000a7a.mp3", "audio/ar/8ac6c0f6ddd9.mp3", "audio/ar/8af01f585a2d.mp3", "audio/ar/8fb55c048df9.mp3", "audio/ar/914fda71bb34.mp3", "audio/ar/92b51e1ddce4.mp3", "audio/ar/965143345867.mp3", "audio/ar/9750da6e3814.mp3", "audio/ar/983f215904d7.mp3", "audio/ar/98537ac35c72.mp3", "audio/ar/993cae5024ba.mp3", "audio/ar/99ef7f98b34d.mp3", "audio/ar/9b95b48cee18.mp3", "audio/ar/9d9ca114980b.mp3", "audio/ar/9e435cb232e6.mp3", "audio/ar/9f6a44f7d56c.mp3", "audio/ar/a0948fcdda80.mp3", "audio/ar/a2b742b5609a.mp3", "audio/ar/a358efb4df13.mp3", "audio/ar/a3aa3e45f3f0.mp3", "audio/ar/a4631752ea08.mp3", "audio/ar/a4bafa950576.mp3", "audio/ar/aa5bf9ba6f5e.mp3", "audio/ar/ac0acdb056ea.mp3", "audio/ar/ad4f56813f10.mp3", "audio/ar/adbdd000ab7d.mp3", "audio/ar/adc741788769.mp3", "audio/ar/aed3c1df39ba.mp3", "audio/ar/aedbed257ddd.mp3", "audio/ar/af701fcda320.mp3", "audio/ar/b03f60c0d524.mp3", "audio/ar/b0e581fd7cc4.mp3", "audio/ar/b417bf67e64b.mp3", "audio/ar/b4bc20bc6598.mp3", "audio/ar/b5432dd89821.mp3", "audio/ar/b5f21763f1a5.mp3", "audio/ar/b897d812fb5a.mp3", "audio/ar/ba13b0f8ad6a.mp3", "audio/ar/ba84c565afaf.mp3", "audio/ar/babc1ca573b2.mp3", "audio/ar/bbad3a9deb11.mp3", "audio/ar/bc4941befc5e.mp3", "audio/ar/bca8ddcf8df3.mp3", "audio/ar/bddaf54d4905.mp3", "audio/ar/c33ba78ac02d.mp3", "audio/ar/c377e67293d0.mp3", "audio/ar/c38c24514397.mp3", "audio/ar/c3daec4c69c0.mp3", "audio/ar/c56504fbb296.mp3", "audio/ar/cc810578151c.mp3", "audio/ar/ccac3fc47ac2.mp3", "audio/ar/d1aa35a66708.mp3", "audio/ar/d48b68f5f65a.mp3", "audio/ar/d6d2992d2838.mp3", "audio/ar/da2d34cc9677.mp3", "audio/ar/dcf37e2e9bc5.mp3", "audio/ar/dd4742d108c5.mp3", "audio/ar/ddeee03d3050.mp3", "audio/ar/dea00db09134.mp3", "audio/ar/e5a36b506e2b.mp3", "audio/ar/e9c9e0467d4e.mp3", "audio/ar/eb5c5c94ab41.mp3", "audio/ar/ec962bded132.mp3", "audio/ar/ef7fbba9a3a7.mp3", "audio/ar/ef877713f61f.mp3", "audio/ar/efc57ba41059.mp3", "audio/ar/f32d74a1c474.mp3", "audio/ar/f582f4c16b43.mp3", "audio/ar/f61319f2fa8e.mp3", "audio/ar/fb14b28122a2.mp3", "audio/ar/fb62b10cdf7b.mp3", "audio/ar/fbca81f53916.mp3", "audio/ar/fe0f09360d79.mp3", "audio/ar/ff0c86253176.mp3", "audio/ar/ffbad917cfaa.mp3", "audio/pt/0b27b62c3677.mp3", "audio/pt/0bc55054d472.mp3", "audio/pt/1144c6d72cb9.mp3", "audio/pt/2330a127d2db.mp3", "audio/pt/3db57f96170e.mp3", "audio/pt/43898c16d379.mp3", "audio/pt/516fc60e50a8.mp3", "audio/pt/5f2f7aa78b1d.mp3", "audio/pt/62d80a771fae.mp3", "audio/pt/9ae1dfcb77df.mp3", "audio/pt/9f4559582b08.mp3", "audio/pt/aa6891af32b0.mp3", "audio/pt/abb9c984a1b2.mp3", "audio/pt/b1a9275ae8c3.mp3", "audio/pt/b4ce71a72942.mp3", "audio/pt/ded6bb4af244.mp3", "audio/pt/e9c91d1282b4.mp3", "audio/pt/f67bcb3db7ff.mp3", "audio/pt/f6e19047dbda.mp3", "audio/pt/fb9c6260dfb2.mp3", "audio/pt/ff2dfcb8417f.mp3"];

self.addEventListener('install', e => {
    e.waitUntil(caches.open(CORE_CACHE).then(c => c.addAll(CORE.map(p => new Request(SITE + p, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
    e.waitUntil((async () => {
        const keep = [CORE_CACHE, AUDIO_CACHE, EXTRA_CACHE];
        for (const k of await caches.keys()) if (k.startsWith('almizan-') && !keep.includes(k)) await caches.delete(k);
        await self.clients.claim();
    })());
});

// 5.7.1: imagens e áudios baixam a pedido da página, e não mais dentro do "activate": enquanto ele não termina,
// o navegador segura todos os pedidos do site, e a abertura ficava parada até o último áudio chegar.
let guardando = null;
async function guardaResto() {
    const falta = async (c, lista) => { const tem = new Set((await c.keys()).map(r => new URL(r.url).pathname)); return lista.map(p => SITE + p).filter(u => !tem.has(u)); };
    const baixa = async (c, lista) => { for (const u of await falta(c, lista)) { try { const r = await fetch(u); if (r.ok) await c.put(u, r); } catch (err) { if (!self.navigator.onLine) return; } } };
    await baixa(await caches.open(CORE_CACHE), MAIS);
    await baixa(await caches.open(AUDIO_CACHE), AUDIO);
}
self.addEventListener('message', e => {
    if (!e.data || e.data.almizan !== 'guardar') return;
    guardando = guardando || guardaResto().catch(() => {}).then(() => { guardando = null; });
    e.waitUntil(guardando);
});

const sameSite = u => u.origin === self.location.origin && u.pathname.startsWith(SITE);
const clean = u => u.origin + u.pathname;

async function fromNetworkFirst(req) {
    const u = new URL(req.url);
    try {
        const r = await fetch(req);
        if (r.ok && r.type === 'basic') { const c = await caches.open(CORE_CACHE); c.put(clean(u), r.clone()); }
        return r;
    } catch (err) {
        const hit = await caches.match(clean(u)) || await caches.match(u.origin + SITE);
        if (hit) return hit;
        return new Response('<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width"><body style="font-family:system-ui;background:#101a3f;color:#f3ecdc;padding:2rem"><h1>Sem internet</h1><p>Esta página ainda não foi guardada neste aparelho. Abra o Al-Mizan uma vez com internet e depois ele funciona sem.</p>', { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8' } });
    }
}
async function fromNetworkFirstPart(req) {
    const u = new URL(req.url);
    try {
        const r = await fetch(req);
        if (r.ok) { const c = await caches.open(CORE_CACHE); c.put(clean(u), r.clone()); }
        return r;
    } catch (err) {
        const hit = await caches.match(clean(u));
        if (hit) return hit;
        throw err;
    }
}
async function fromCacheFirst(req, name, key) {
    const hit = await caches.match(key || req);
    if (hit) return hit;
    const r = await fetch(req);
    if (r.ok) { const c = await caches.open(name); c.put(key || req, r.clone()); }
    return r;
}
// áudio: o Safari do iPhone pede pedaços do arquivo (Range) e só toca se a resposta vier em pedaço (206)
async function fromAudio(req, key) {
    let r = await caches.match(key);
    if (!r) {
        r = await fetch(key);
        if (r.ok) { const c = await caches.open(AUDIO_CACHE); await c.put(key, r.clone()); }
    }
    const range = req.headers.get('range');
    if (!range || !r.ok) return r;
    const buf = await r.arrayBuffer();
    const m = /bytes=(\d*)-(\d*)/.exec(range) || [];
    let start = m[1] ? +m[1] : 0, end = m[2] ? +m[2] : buf.byteLength - 1;
    if (!m[1] && m[2]) { start = Math.max(0, buf.byteLength - +m[2]); end = buf.byteLength - 1; }
    end = Math.min(end, buf.byteLength - 1);
    if (start > end) return new Response(null, { status: 416, headers: { 'Content-Range': 'bytes */' + buf.byteLength } });
    return new Response(buf.slice(start, end + 1), { status: 206, headers: {
        'Content-Type': r.headers.get('Content-Type') || 'audio/mpeg', 'Content-Range': 'bytes ' + start + '-' + end + '/' + buf.byteLength,
        'Content-Length': String(end - start + 1), 'Accept-Ranges': 'bytes' } });
}
async function staleWhileRevalidate(req) {
    const c = await caches.open(EXTRA_CACHE);
    const hit = await c.match(req);
    const net = fetch(req).then(r => { if (r.ok) c.put(req, r.clone()); return r; }).catch(() => hit);
    return hit || net;
}

self.addEventListener('fetch', e => {
    const req = e.request;
    if (req.method !== 'GET') return;
    const u = new URL(req.url);
    if (req.mode === 'navigate') { if (sameSite(u)) e.respondWith(fromNetworkFirst(req)); return; }
    if (sameSite(u)) {
        const rest = u.pathname.slice(SITE.length);
        if (rest.startsWith('audio/')) e.respondWith(fromAudio(req, clean(u)));
        // partes do próprio site: sempre a versão da internet quando há conexão (combina com a página), a cópia guardada sem internet
        else if (/^(css|js|data|cozinha)\//.test(rest)) e.respondWith(fromNetworkFirstPart(req));
        else if (/^(vendor|icons)\//.test(rest) || rest === 'manifest.webmanifest') e.respondWith(fromCacheFirst(req, CORE_CACHE, clean(u)));
        return;
    }
    if (u.hostname === 'fonts.googleapis.com' || u.hostname === 'fonts.gstatic.com') { e.respondWith(staleWhileRevalidate(req)); return; }
    if ((u.hostname === 'unpkg.com' || u.hostname === 'cdn.jsdelivr.net') && /\/(leaflet|chart\.js)@/.test(u.pathname)) e.respondWith(fromCacheFirst(req, EXTRA_CACHE));
    // o resto (notícias, clima, mapas, El Niño) vai direto pela internet; o site já guarda a última leitura
});
