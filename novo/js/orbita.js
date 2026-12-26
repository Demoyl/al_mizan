/* Al-Mizan novo 5.1: "Quem fotografa Gaza" (Atlas). Globo com os satélites de foto aberta, onde estão agora e quando passam sobre Gaza.
   A conta fica em js/orbita-conta.js. Fatos vistos em 26/12/2026. */
(function () {
    'use strict';
    const C = window.ORBITA_CONTA, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], RD = Math.PI / 180, MIN = 6e4;
    // faixa em km, ponto em metros
    const SAT = [
        { id: 43013, n: 'NOAA-20', cor: '#58c0b0', faixa: 3040, pt: 375, noite: 1, dias: 2, x: 'Vê a Terra inteira todo dia, de dia e de noite. É dele a foto das luzes de Gaza e as fotos novas do "Visto do céu".' },
        { id: 54234, n: 'NOAA-21', cor: '#88b0e8', faixa: 3040, pt: 375, noite: 1, dias: 2, x: 'Irmão mais novo do NOAA-20, na mesma órbita, mais ou menos meia volta distante.' },
        { id: 27424, n: 'Aqua', cor: '#e8b0a0', faixa: 2330, pt: 250, noite: 0, dias: 2, x: 'Está no fim da vida: a NASA prevê parar em 2027. A órbita já escorregou, e ele chega cada vez mais tarde.' },
        { id: 42063, n: 'Sentinel-2B', cor: '#e0a848', faixa: 290, pt: 10, noite: 0, dias: 12, x: 'Da União Europeia. É a foto mais nítida desta lista. Desde 28 de março de 2026 ela sai com 24 horas de atraso.' },
        { id: 60989, n: 'Sentinel-2C', cor: '#f0cc80', faixa: 290, pt: 10, noite: 0, dias: 12, x: 'Reveza com o 2B: um cobre os dias em que o outro não passa.' },
        { id: 39084, n: 'Landsat 8', cor: '#e87868', faixa: 185, pt: 30, noite: 0, dias: 17, x: 'Do Serviço Geológico dos EUA. A série Landsat existe desde 1972.' },
        { id: 49260, n: 'Landsat 9', cor: '#f0a090', faixa: 185, pt: 30, noite: 0, dias: 17, x: 'Par do Landsat 8, oito dias depois dele no mesmo caminho.' }
    ];
    const FONTE = [['Órbitas: CelesTrak', 'https://celestrak.org/NORAD/documentation/gp-data-formats.php'], ['Órbitas guardadas no site: TLE API', 'https://tle.ivanstanojevic.me/api/tle/43013'], ['Faixa do NOAA-20 e do Aqua: NASA', 'https://darktarget.gsfc.nasa.gov/instrument-differences'], ['Faixa do Landsat: NASA', 'https://www.earthdata.nasa.gov/news/blog/characteristics-viirs-modis-oli-sensors-effects-spatial-extent-daily-active-fire-data'], ['Fim do Suomi NPP: NOAA', 'https://www.nesdis.noaa.gov/suomi-national-polar-orbiting-partnership-suomi-npp-satellite'], ['Fim do Terra: The Watchers', 'https://watchers.news/epicenter/nasa-terra-satellite-end-science-observations-december-1-2026/'], ['Aqua até 2027: NASA', 'https://neosciencehub.com/after-27-years-and-100-000-orbits-nasas-terra/'], ['Foto da Terra: NASA, Blue Marble', 'https://visibleearth.nasa.gov/collection/1484/blue-marble']];
    const PODER = [
        ['1997', 'Uma lei dos EUA, a emenda Kyl-Bingaman, proibiu empresas americanas de vender foto de Israel mais nítida do que a que já se vendia em outros países. A regra pegou também a Palestina.', 'https://www.kuow.org/stories/the-u-s-has-special-rules-for-satellites-over-one-country-israel', 'KUOW'],
        ['2020', 'O limite mudou: o menor ponto permitido caiu de 2 metros para 40 centímetros.', 'https://www.space.commerce.gov/?p=3951', 'Governo dos EUA'],
        ['2023', 'A empresa Planet passou a segurar por 30 dias as fotos de Gaza.', 'https://www.al-monitor.com/index%2Ephp/originals/2026/03/leading-satellite-firm-hold-back-gulf-state-images', 'Al-Monitor'],
        ['2026', 'A foto europeia de Gaza e de partes da Cisjordânia passou a sair 24 horas depois, sem anúncio. A União Europeia diz que o motivo é a guerra na região, não Gaza.', 'https://www.bellingcat.com/news/2026/10/29/eu-satellite-imagery-delayed-over-gaza-and-parts-of-west-bank-by-24-hours/', 'Bellingcat']
    ];
    const K = 'almizan_orbitas_v1', S = { i: 0, vel: 1, t: Date.now(), ult: 0, P: [], rec: {}, de: '', em: 0, foco: null, passa: null };
    const hora = new Intl.DateTimeFormat('pt-BR', { timeZone: 'Asia/Gaza', hour: '2-digit', minute: '2-digit' }), dia = new Intl.DateTimeFormat('pt-BR', { timeZone: 'Asia/Gaza', weekday: 'short', day: '2-digit', month: '2-digit' }), num = (v, n = 0) => v.toLocaleString('pt-BR', { maximumFractionDigits: n, minimumFractionDigits: n });
    const parado = () => document.body.classList.contains('reduce-motion') || matchMedia('(prefers-reduced-motion: reduce)').matches;
    let T, E = null, visivel = false;

    // ---------- de onde vêm as órbitas ----------
    function usa(omm, de, em) { S.rec = {}; SAT.forEach(s => { const r = (omm && omm[s.id] && C.deOmm(omm[s.id])) || C.deTle(C.GUARDA[s.id]); if (r) S.rec[s.id] = r; }); S.de = de; S.em = em; }
    async function busca() {
        let g = null; try { g = JSON.parse(SafeStorage.get(K) || 'null'); } catch (e) {}
        if (g && g.omm && Object.keys(g.omm).length) usa(g.omm, 'CelesTrak', g.em); else usa(null, 'guardadas no site', Date.UTC(2026, 11, 25, 12));
        if (g && Date.now() - (g.tentou || g.em || 0) < (g.falhou ? 2 : 12) * 36e5) return false;   // o CelesTrak pede no máximo um pedido a cada 2 horas
        const omm = {}; let falhou = '';
        for (const grupo of ['resource', 'weather']) {
            try {
                const c = new AbortController(), t = setTimeout(() => c.abort(), 15000), r = await fetch(`https://celestrak.org/NORAD/elements/gp.php?GROUP=${grupo}&FORMAT=csv`, { signal: c.signal }); clearTimeout(t);
                if (!r.ok) { falhou = 'erro ' + r.status; break; }
                Object.assign(omm, C.deCsv(await r.text(), SAT.map(s => s.id)) || {});
            } catch (e) { falhou = navigator.onLine === false ? 'sem internet' : 'sem resposta'; break; }
        }
        const n = Object.keys(omm).length, novo = { tentou: Date.now(), falhou, em: n ? Date.now() : (g && g.em) || 0, omm: n ? { ...((g && g.omm) || {}), ...omm } : (g && g.omm) || null };
        SafeStorage.set(K, JSON.stringify(novo)); S.falhou = falhou; if (n) usa(novo.omm, 'CelesTrak', novo.em); return n > 0;
    }
    const idade = r => (Date.now() - C.epoca(r)) / C.DIA;

    // ---------- passagens ----------
    let vez = 0;
    async function calcula() {
        const eu = ++vez, L = [], t0 = Date.now(), vai = () => new Promise(r => setTimeout(r));
        for (const s of SAT) { const r = S.rec[s.id]; if (!r || Math.abs(idade(r)) > 30) continue; (await C.passagens(r, s.faixa, t0, s.dias, s.noite, C.GAZA, vai)).forEach(p => L.push({ ...p, s })); if (eu !== vez) return; await vai(); }
        S.P = L.sort((a, b) => a.t - b.t); lista();
    }
    const falta = t => { const m = Math.round((t - Date.now()) / MIN); return m < 1 ? 'agora' : m < 60 ? `em ${m} min` : m < 1440 ? m < 180 ? `em ${Math.floor(m / 60)} h ${m % 60} min` : `em ${Math.round(m / 60)} h` : `em ${Math.round(m / 1440)} dias`; };
    function lista() {
        const el = $('#ob-lista'); if (!el) return; const agora = Date.now(), fut = S.P.filter(p => p.t > agora - MIN), so = S.so, L = (so ? fut.filter(p => p.s.id === SAT[S.i].id) : fut).slice(0, 5), nit = fut.find(p => p.s.pt <= 30);
        const velho = Object.values(S.rec).some(r => idade(r) > 30);
        el.innerHTML = L.length ? L.map(p => `<li><button type="button" data-p="${p.t}" style="--c:${p.s.cor}"><b>${hora.format(p.t)}</b><span>${dia.format(p.t).replace('.', '')}</span><i></i><strong>${p.s.n}</strong><small>${p.sol > 0 ? 'de dia' : 'de noite, vê as luzes'}, ${p.d < 100 ? 'quase por cima' : `a ${num(p.d)} km de Gaza`}</small><em>${falta(p.t)}</em></button></li>`).join('') : `<li class="ob-nada">${velho ? 'As órbitas guardadas têm mais de 30 dias, e com elas a conta sairia errada. Abra com internet para buscar as novas.' : 'Nenhuma passagem deste satélite nos próximos dias da conta.'}</li>`;
        const h = $('#ob-nitida'); if (h) h.innerHTML = nit ? `A próxima foto nítida e aberta de Gaza é do <b>${nit.s.n}</b>, ${dia.format(nit.t).replace('.', '')}, perto das <b>${hora.format(nit.t)}</b>, se não houver nuvem.` : '';
    }

    // ---------- ficha do satélite ----------
    function ficha() {
        const s = SAT[S.i], r = S.rec[s.id], el = $('#ob-ficha'); if (!el) return; $$('#ob-corpo [data-s]').forEach((b, i) => b.setAttribute('aria-pressed', i === S.i));
        const p = r && C.ponto(r, S.t); el.style.setProperty('--c', s.cor);
        el.innerHTML = `<h4>${s.n}</h4><p>${s.x}</p>${p ? `<dl><div><dt>Altura</dt><dd id="ob-alt"></dd></div><div><dt>Velocidade</dt><dd id="ob-vel"></dd></div><div><dt>Está sobre</dt><dd id="ob-pos"></dd></div><div><dt>Luz</dt><dd id="ob-luz"></dd></div><div><dt>Uma volta</dt><dd>${num(2 * Math.PI / r.no, 0)} min</dd></div><div><dt>Largura da foto</dt><dd>${num(s.faixa)} km</dd></div></dl><p class="ob-peq">Inclinação de ${num(r.inclo / RD, 1)}°. Número no catálogo: ${s.id}. Órbita medida em ${new Date(C.epoca(r)).toLocaleDateString('pt-BR')}.${idade(r) > 14 ? ' <b>Já tem mais de 14 dias: a hora pode errar alguns minutos.</b>' : ''}</p>` : '<p>Órbita: Não encontrado.</p>'}`; telemetria(true);
    }
    let utl = 0;
    function telemetria(ja) {
        const n = performance.now(); if (!ja && n - utl < 450) return; utl = n; const r = S.rec[SAT[S.i].id], p = r && C.ponto(r, S.t), poe = (i, t) => { const e = $(i); if (e && e.textContent !== t) e.textContent = t; }; if (!p) return;
        poe('#ob-alt', num(p.alt) + ' km'); poe('#ob-vel', num(p.vel * 3600) + ' km/h'); poe('#ob-pos', `${num(Math.abs(p.lat), 1)}° ${p.lat < 0 ? 'S' : 'N'}, ${num(Math.abs(p.lon), 1)}° ${p.lon < 0 ? 'O' : 'L'}`); poe('#ob-luz', C.noSol(p) ? 'no sol' : 'na sombra da Terra');
        poe('#ob-rel', `${hora.format(S.t)}, ${dia.format(S.t).replace('.', '')}, hora de Gaza`); const d = C.dist(p, C.GAZA), ve = d <= SAT[S.i].faixa / 2, e = $('#ob-ve'); if (e) { e.hidden = !ve; e.textContent = ve ? `${SAT[S.i].n} está vendo Gaza` : ''; }
    }

    // ---------- o tamanho de um ponto ----------
    function pontos() {
        const L = [[375, 'NOAA-20', '#58c0b0'], [250, 'Aqua', '#e8b0a0'], [30, 'Landsat', '#e87868'], [10, 'Sentinel-2', '#e0a848']], k = 300 / 375;
        return `<svg viewBox="0 0 420 330" role="img" aria-label="Quadrados na mesma escala: um ponto da foto do NOAA-20 tem 375 metros de lado; do Aqua, 250; do Landsat, 30; do Sentinel-2, 10."><g transform="translate(6 14)">${L.map(([m, n, c]) => `<rect width="${m * k}" height="${m * k}" y="${300 - m * k}" fill="${c}" fill-opacity="${m > 100 ? .13 : .95}" stroke="${c}" stroke-width="2"/>`).join('')}</g><g font-family="Inter, system-ui" font-size="15" fill="currentColor"><text x="16" y="38">NOAA-20: 375 m</text><text x="16" y="138">Aqua: 250 m</text><path d="M32 298H53" stroke="currentColor" opacity=".7"/><text x="58" y="303">Landsat: 30 m</text><text x="58" y="270">Sentinel-2: 10 m</text><path d="M11 306L52 268" stroke="currentColor" opacity=".7"/></g></svg>`;
    }

    // ---------- tela ----------
    function monta(c) {
        c.removeAttribute('aria-busy');
        c.innerHTML = `<p id="ob-nitida" class="ob-nit" aria-live="polite">Calculando as próximas passagens…</p>
            <div class="ob-sats" role="group" aria-label="Satélites">${SAT.map((s, i) => `<button type="button" data-s="${i}" aria-pressed="${!i}" style="--c:${s.cor}"><i></i>${s.n}</button>`).join('')}</div>
            <div class="ob-duo"><div class="ob-palco" role="img" tabindex="0" aria-label="Globo com as órbitas. Arraste para girar."><span id="ob-rel" class="ob-rel"></span><span id="ob-ve" class="ob-ve" hidden></span><div class="ob-rot" aria-hidden="true"></div><p class="ob-av" role="status">Preparando o globo…</p>
                <div class="ob-ctl"><button type="button" data-v="1" aria-pressed="true">Ao vivo</button><button type="button" data-v="60" aria-pressed="false">Acelerar</button><button type="button" data-g>Ver Gaza</button></div></div>
                <div class="ob-lado"><h4 class="ob-tit">Próximas passagens sobre Gaza</h4><ol id="ob-lista"></ol><label class="ob-so"><input type="checkbox" id="ob-so"> Só do satélite escolhido</label><div id="ob-ficha" class="ob-ficha"></div></div></div>
            <div class="ob-baixo"><section><h4 class="ob-tit">O que cabe num ponto da foto</h4>${pontos()}<p>Tudo o que há dentro de um quadrado vira uma cor só. Por isso nenhuma destas fotos mostra uma casa sozinha. As que mostram são vendidas por empresas.</p></section>
                <section><h4 class="ob-tit">Quem decide o que dá para ver</h4><ol class="ob-pod">${PODER.map(p => `<li><b>${p[0]}</b><p>${p[1]} <a href="${p[2]}" target="_blank" rel="noopener noreferrer">${p[3]} ↗</a></p></li>`).join('')}</ol></section></div>
            <details><summary>Os que se apagaram em 2026</summary><p><b>Terra</b> parou de fotografar em 1º de dezembro de 2026, depois de quase 27 anos. As fotos antigas do "Visto do céu" são dele. <b>Suomi NPP</b> parou em 2 de novembro e foi derrubado de propósito no sul do Pacífico em 12 de dezembro. As fotos noturnas de 2023 no "Visto do céu" são dele.</p></details>
            <details><summary>Como sabemos</summary><p id="ob-de"></p><p>A posição sai de uma conta (modelo SGP4) feita com a órbita medida. "Passa sobre Gaza" quer dizer que Gaza cai dentro da largura da foto. Isso não garante a foto: pode haver nuvem, e a câmera pode estar desligada. No globo, os satélites estão muito maiores do que são; a altura está na escala certa.</p><ul>${FONTE.map(f => `<li><a href="${f[1]}" target="_blank" rel="noopener noreferrer">${f[0]} ↗</a></li>`).join('')}</ul><p>Fontes vistas em 26/12/2026.</p></details>`;
        c.addEventListener('click', e => {
            const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
            if (d.s) { S.i = +d.s; ficha(); if (S.so) lista(); rotas(); }
            if (d.v) { S.vel = +d.v; S.passa = null; if (S.vel === 1) S.t = Date.now(); marca(); }
            if (d.g !== undefined && E) E.vai(C.GAZA.lat, C.GAZA.lon, 2.3);
            if (d.p) { const p = S.P.find(x => String(x.t) === d.p); if (!p) return; S.i = SAT.indexOf(p.s); S.t = p.t - 6 * MIN; S.vel = 60; S.passa = p.t; marca(); ficha(); rotas(); if (E) { E.vai(C.GAZA.lat, C.GAZA.lon, 2.5); $('.ob-palco').scrollIntoView({ block: 'center', behavior: parado() ? 'auto' : 'smooth' }); } }
        });
        $('#ob-so').addEventListener('change', e => { S.so = e.target.checked; lista(); });
    }
    const marca = () => $$('#ob-corpo [data-v]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.v === S.vel && !S.passa));
    const deOnde = () => { const e = $('#ob-de'); if (e) e.textContent = S.de === 'CelesTrak' ? `Órbitas do CelesTrak, buscadas em ${new Date(S.em).toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' })}.` : `Órbitas guardadas no site, medidas em 25/12/2026.${S.falhou ? ` O CelesTrak não atendeu agora (${S.falhou}); o site tenta de novo em 2 horas.` : ''}`; };

    // ---------- globo ----------
    const vet = (la, lo, r = 1) => new T.Vector3(r * Math.cos(la * RD) * Math.cos(lo * RD), r * Math.sin(la * RD), -r * Math.cos(la * RD) * Math.sin(lo * RD)), raio = a => 1 + a / C.R;
    function estudio(p) {
        const R = new T.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' }); R.setPixelRatio(Math.min(2, devicePixelRatio || 1)); R.outputColorSpace = T.SRGBColorSpace; R.toneMapping = T.NeutralToneMapping; R.toneMappingExposure = 1; p.prepend(R.domElement); R.domElement.setAttribute('aria-hidden', 'true');
        const c = new T.Scene(), cam = new T.PerspectiveCamera(36, 1, .05, 30), g = { la: 24, lo: 34, d: 4.2 }; let alvo = null, id = 0, u = 0;
        const sol = new T.DirectionalLight('#fff3dd', 2.9); c.add(sol, new T.HemisphereLight('#7f9ad0', '#101a30', .55));
        const im = new Image(), tx = new T.CanvasTexture(document.createElement('canvas')), terra = new T.Mesh(new T.SphereGeometry(1, 96, 64), new T.MeshStandardMaterial({ color: '#33507a', roughness: .92, metalness: 0 })); c.add(terra);
        im.onload = () => { const k = document.createElement('canvas'), m = Math.min(4096, R.capabilities.maxTextureSize); k.width = m; k.height = m / 2; k.getContext('2d').drawImage(im, 0, 0, m, m / 2); tx.image = k; tx.colorSpace = T.SRGBColorSpace; tx.anisotropy = Math.min(8, R.capabilities.getMaxAnisotropy()); tx.needsUpdate = true; terra.material.map = tx; terra.material.color.set('#ffffff'); terra.material.needsUpdate = true; pede(); }; im.src = 'data/terra-globo.webp?v=5.1.0';
        // Gaza: alfinete no chão
        const gz = new T.Group(), ouro = new T.MeshBasicMaterial({ color: '#ffd27a' }), an = new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(Array.from({ length: 24 }, (_, i) => new T.Vector3(Math.cos(i / 24 * 6.2832) * .022, Math.sin(i / 24 * 6.2832) * .022, 0)), true), 48, .0028, 6, true), ouro), bo = new T.Mesh(new T.SphereGeometry(.0075, 12, 8), ouro); gz.add(an, bo); gz.position.copy(vet(C.GAZA.lat, C.GAZA.lon, 1.003)); gz.lookAt(0, 0, 0); c.add(gz);
        // satélites: corpo e dois painéis
        const corpo = new T.RoundedBoxGeometry(.03, .03, .044, 2, .005), asa = new T.RoundedBoxGeometry(.07, .003, .026, 1, .001), prato = new T.LatheGeometry([new T.Vector2(0, 0), new T.Vector2(.008, .002), new T.Vector2(.013, .007)], 18), mAsa = new T.MeshStandardMaterial({ color: '#23407e', roughness: .35, metalness: .5, emissive: '#16305f', emissiveIntensity: .7 }), mPr = new T.MeshStandardMaterial({ color: '#e8e4da', roughness: .5, side: T.DoubleSide, emissive: '#55524a', emissiveIntensity: .5 });
        const N = SAT.map(s => { const o = new T.Group(), m = new T.MeshStandardMaterial({ color: s.cor, roughness: .42, metalness: .35, emissive: s.cor, emissiveIntensity: .35 }); [-1, 1].forEach(l => { const a = new T.Mesh(asa, mAsa); a.position.x = l * .054; o.add(a); }); const d = new T.Mesh(prato, mPr); d.rotation.x = Math.PI / 2; d.position.z = .022; o.add(new T.Mesh(corpo, m), d); o.frustumCulled = false; c.add(o); return o; });
        const cam3 = new T.Group(); c.add(cam3); const rot = $('.ob-rot', p); rot.innerHTML = '<span class="g">Gaza</span>' + SAT.map(s => `<span style="--c:${s.cor}">${s.n}</span>`).join('');
        function mede() { const w = p.clientWidth, h = p.clientHeight; if (!w || !h) return; R.setSize(w, h, false); cam.aspect = w / h; cam.fov = w < h ? 44 : 36; cam.updateProjectionMatrix(); }
        const v = new T.Vector3();
        function desenha() {
            cam.position.copy(vet(g.la, g.lo, g.d)); cam.up.set(0, 1, 0); cam.lookAt(0, 0, 0); const q = C.sol(S.t); sol.position.copy(vet(q.lat, q.lon, 8));
            const W = p.clientWidth, H = p.clientHeight, L = rot.children, fim = cam.position.length(), poe = (e, w, forte) => { v.copy(w).project(cam); const esc = w.distanceTo(cam.position) > Math.sqrt(fim * fim - 1) && new T.Vector3().crossVectors(w, cam.position).length() / w.distanceTo(cam.position) < 1; e.style.opacity = esc || v.z > 1 ? 0 : forte ? 1 : .72; e.style.transform = `translate(${((v.x + 1) / 2 * W).toFixed(1)}px, ${((1 - v.y) / 2 * H).toFixed(1)}px)`; };
            SAT.forEach((s, i) => { const r = S.rec[s.id], a = r && C.ponto(r, S.t); N[i].visible = !!a; if (!a) { L[i + 1].style.opacity = 0; return; } N[i].position.copy(vet(a.lat, a.lon, raio(a.alt))); N[i].lookAt(0, 0, 0); N[i].scale.setScalar((i === S.i ? 1.55 : 1) * Math.max(.45, Math.min(1.2, g.d / 4))); poe(L[i + 1], N[i].position, i === S.i); L[i + 1].classList.toggle('on', i === S.i); if (i !== S.i && g.d > 3 && W < 520) L[i + 1].style.opacity = 0; });
            poe(L[0], gz.position, true); gz.scale.setScalar(Math.max(.5, g.d / 4)); R.render(c, cam);
        }
        function anda(n) {
            id = 0; if (!visivel || document.hidden) { u = 0; return; } const dt = Math.min(100, n - (u || n)); u = n; S.t = S.vel === 1 && !S.passa ? Date.now() : S.t + dt * S.vel;
            if (S.passa && S.t >= S.passa) { S.t = S.passa; S.vel = 0; }
            if (alvo) { const k = parado() ? 1 : 1 - Math.pow(.003, dt / 1000), dl = ((alvo.lo - g.lo + 540) % 360) - 180; g.la += (alvo.la - g.la) * k; g.lo += dl * k; g.d += (alvo.d - g.d) * k; if (Math.abs(dl) < .1 && Math.abs(alvo.d - g.d) < .005) alvo = null; }
            if (S.t - rotas.t > 4 * MIN || S.t < rotas.t - 4 * MIN) rotas(); desenha(); telemetria();
            const calmo = !alvo && S.vel <= 1; if (calmo) setTimeout(pede, S.vel ? 400 : 1500); else pede();
        }
        function pede() { if (!id) id = requestAnimationFrame(anda); }
        // dedo e mouse
        const D = new Map(); let pin = 0;
        p.addEventListener('pointerdown', e => { if (e.target.closest('button')) return; D.set(e.pointerId, [e.clientX, e.clientY]); if (e.pointerType === 'mouse') p.setPointerCapture(e.pointerId); alvo = null; });
        p.addEventListener('pointermove', e => { const a = D.get(e.pointerId); if (!a) return; const x = e.clientX - a[0], y = e.clientY - a[1]; D.set(e.pointerId, [e.clientX, e.clientY]); if (D.size === 2) { const [q, w] = [...D.values()], z = Math.hypot(q[0] - w[0], q[1] - w[1]); if (pin) g.d = Math.max(1.5, Math.min(6.5, g.d * pin / z)); pin = z; } else { const k = .075 * (g.d - .8); g.lo -= x * k; if (e.pointerType === 'mouse' || Math.abs(y) < Math.abs(x) * 2) g.la = Math.max(-80, Math.min(80, g.la + y * k)); } pede(); desenha(); });
        ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(n => p.addEventListener(n, e => { D.delete(e.pointerId); pin = 0; })); p.addEventListener('touchmove', e => { if (e.touches.length > 1) e.preventDefault(); }, { passive: false });
        p.addEventListener('wheel', e => { if (!e.ctrlKey && !e.metaKey) return; e.preventDefault(); g.d = Math.max(1.5, Math.min(6.5, g.d * (1 + e.deltaY * .002))); pede(); }, { passive: false });
        p.addEventListener('keydown', e => { const k = { ArrowLeft: [0, -8], ArrowRight: [0, 8], ArrowUp: [6, 0], ArrowDown: [-6, 0] }[e.key]; if (k && e.target === p) { e.preventDefault(); g.la = Math.max(-80, Math.min(80, g.la + k[0])); g.lo += k[1]; alvo = null; pede(); } });
        R.domElement.addEventListener('webglcontextlost', e => { e.preventDefault(); aviso('O 3D parou neste aparelho. A lista de passagens continua valendo.'); });
        mede(); return { mede, pede, desenha, g, cena: c, cam3, info: R.info, vai(la, lo, d) { alvo = { la, lo, d: p.clientWidth < 520 ? d * 1.15 : d }; pede(); } };
    }
    // o caminho de uma volta e a faixa que a câmera varre
    function rotas() {
        rotas.t = S.t; if (!E) return; const G = E.cam3; [...G.children].forEach(m => { G.remove(m); m.geometry.dispose(); m.material.dispose(); });
        SAT.forEach((s, i) => {
            const r = S.rec[s.id]; if (!r) return; const on = i === S.i, P = []; for (let k = -50; k <= 50; k += 1) { const a = C.ponto(r, S.t + k * MIN); if (a) P.push(a); } if (P.length < 20) return;
            const t = new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(P.map(a => vet(a.lat, a.lon, raio(a.alt)))), 220, on ? .0055 : .0022, 6), new T.MeshBasicMaterial({ color: s.cor, transparent: true, opacity: on ? 1 : .34 })); G.add(t); if (!on) return;
            const F = P.slice(20, 81), n = F.length, m = 14, g = new T.PlaneGeometry(1, 1, m, n - 1), q = g.attributes.position, meia = s.faixa / 2 / C.R;
            F.forEach((a, y) => { const A = vet(a.lat, a.lon), b = F[Math.min(n - 1, y + 1)], z = F[Math.max(0, y - 1)], dir = vet(b.lat, b.lon).sub(vet(z.lat, z.lon)), lado = new T.Vector3().crossVectors(A, dir).normalize(); for (let x = 0; x <= m; x++) { const w = (x / m * 2 - 1) * Math.max(meia, .008), v = A.clone().multiplyScalar(Math.cos(w)).add(lado.clone().multiplyScalar(Math.sin(w))).multiplyScalar(1.0045); q.setXYZ(y * (m + 1) + x, v.x, v.y, v.z); } });
            g.computeVertexNormals(); const f = new T.Mesh(g, new T.MeshBasicMaterial({ color: s.cor, transparent: true, opacity: .3, side: T.DoubleSide, depthWrite: false })); f.frustumCulled = false; G.add(f);
        });
    }
    const aviso = t => { const a = $('.ob-av'); if (a) { a.textContent = t; a.hidden = !t; } };
    window.orbitaInit = function () {
        const c = document.getElementById('ob-corpo'); if (!c || c._ok) return; c._ok = true; monta(c); usa(null, 'guardadas no site', 0); ficha(); deOnde(); calcula();
        busca().then(n => { deOnde(); if (n) { calcula(); ficha(); rotas(); } });
        const p = $('.ob-palco'); new IntersectionObserver(x => { visivel = x[0].isIntersecting; if (visivel && E) E.pede(); }).observe(p); document.addEventListener('visibilitychange', () => { if (!document.hidden && E) E.pede(); }); setInterval(() => { if (visivel && !document.hidden) lista(); }, MIN);
        (window.THREE ? Promise.resolve() : new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'vendor/three/three-0.188.0.min.js'; s.onload = ok; s.onerror = no; document.body.appendChild(s); })).then(() => { T = window.THREE; E = estudio(p); new ResizeObserver(() => { E.mede(); E.desenha(); }).observe(p); rotas(); E.desenha(); E.pede(); aviso(''); }).catch(() => aviso('O globo não abriu neste aparelho. A lista de passagens funciona do mesmo jeito.'));
    };
    window.ORBITA = { S, SAT, busca, calcula, get E() { return E; } };
})();
