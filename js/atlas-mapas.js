// Al-Mizan: mapa do Atlas, mapa de calor, busca, tela cheia e luzes noturnas.
// Parte 3 de 18. As partes carregam em ordem pelo index.html e dividem as mesmas variáveis globais.
        // =====================================================================
        // 6. INICIALIZAÇÃO DO MAPA REAL (LEAFLET + ESRI + NASA GIBS DINÂMICO)
        // =====================================================================
        let map = null;
        let baseLayers = {};
        let overlayGroups = {
            fronteiras: null,
            agua: null,
            gas: null,
            poesia: null,
            termico: null,
            rotulosPt: null
        };
        let measureMode = false;
        let measurePoints = [];
        let measureLine = null;
        let currentRegionKey = 'cisjordania';
        let currentModalPayload = { title: '', body: '' };

        function getLiveNasaGibsDateString() {
            const d = new Date(Date.now() - 2 * 86400000);
            return d.toISOString().split('T')[0];
        }

        function updateNasaDateBadge() {
            const badge = document.getElementById('nasa-live-date-badge');
            if (badge) {
                badge.textContent = 'Mapa de calor: Open-Meteo, atualizado a cada hora';
            }
        }

        function initRealMap() {
            const container = document.getElementById('real-map');
            if (!container) return;
            if (typeof L === 'undefined') {
                libLoad('leaflet').then(() => { if (!map) { initRealMap(); syncTacticalBordersAndZones(false); } })
                    .catch(() => { if (!map) libFailBox(container, 'o mapa'); });
                return;
            }
            if (map) { map.invalidateSize(); return; }

            map = L.map('real-map', {
                center: [31.95, 34.95],
                zoom: 8,
                zoomControl: true
            });
            if (window.ResizeObserver) { let q = 0; new ResizeObserver(() => { cancelAnimationFrame(q); q = requestAnimationFrame(() => { if (map && container.offsetWidth) map.invalidateSize({ pan: false }); }); }).observe(container); }

            const esriSat = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
                maxZoom: 18,
                attribution: 'Esri Satellite'
            });
            const esriLabels = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}', {
                maxZoom: 18
            });
            baseLayers.satelite = L.layerGroup([esriSat, esriLabels]);

            const esriDarkBase = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}', {
                maxZoom: 16,
                attribution: 'Esri Dark Gray'
            });
            const esriDarkRef = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Reference/MapServer/tile/{z}/{y}/{x}', {
                maxZoom: 16
            });
            baseLayers.escuro = L.layerGroup([esriDarkBase, esriDarkRef]);

            baseLayers.relevo = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}', {
                maxZoom: 18,
                attribution: 'Esri USGS Topo'
            });

            baseLayers.politico = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}', {
                maxZoom: 18,
                attribution: 'Esri Street Map'
            });

            const nasaDate = getLiveNasaGibsDateString();
            const nasaOceanSST = L.tileLayer(`https://gibs.earthdata.nasa.gov/wmts/epsg3857/best/GHRSST_L4_MUR_Sea_Surface_Temperature/default/${nasaDate}/GoogleMapsCompatible_Level7/{z}/{y}/{x}.png`, {
                maxZoom: 18,
                maxNativeZoom: 7,
                opacity: 0.78,
                attribution: `NASA JPL GHRSST (${nasaDate})`
            });
            const nasaLandLST = L.tileLayer(`https://gibs.earthdata.nasa.gov/wmts/epsg3857/best/MODIS_Terra_Land_Surface_Temp_Day/default/${nasaDate}/GoogleMapsCompatible_Level7/{z}/{y}/{x}.png`, {
                maxZoom: 18,
                maxNativeZoom: 7,
                opacity: 0.78,
                attribution: `NASA MODIS Thermal (${nasaDate})`
            });
            // Satélite noturno: imagem real escurecida + fronteiras, nomes e estradas (todos sem chave, funcionam em qualquer zoom)
            const ESRI = 'https://server.arcgisonline.com/ArcGIS/rest/services/';
            const nightSat = () => L.tileLayer(ESRI + 'World_Imagery/MapServer/tile/{z}/{y}/{x}', { maxZoom: 18, maxNativeZoom: 18, className: 'tile-night', attribution: 'Imagens: Esri, Maxar, Earthstar Geographics' });
            const nightRoads = () => L.tileLayer(ESRI + 'Reference/World_Transportation/MapServer/tile/{z}/{y}/{x}', { maxZoom: 18, className: 'tile-night-ref', opacity: 0.55 });
            const nightNames = () => L.tileLayer(ESRI + 'Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}', { maxZoom: 18, pane: 'shadowPane' });
            baseLayers.escuro = L.layerGroup([]); // as luzes entram por nightAttach()
            baseLayers.termico = L.layerGroup([nightSat(), nightNames()]);
            baseLayers.sst = L.layerGroup([L.tileLayer(esriDarkBase._url, { maxZoom: 16 }), nasaOceanSST, L.tileLayer(esriDarkRef._url, { maxZoom: 16 })]);

            baseLayers.satelite.addTo(map);
            mapxEnhance(map);
            mapxCollapsible(document.getElementById('atlas-legend'), 'atlas-legend');
            buildThematicOverlays();

            map.on('mousemove', (e) => {
                const disp = document.getElementById('coord-display');
                if (disp) disp.textContent = `Lat ${e.latlng.lat.toFixed(3)}° N, lon ${e.latlng.lng.toFixed(3)}° E`;
            });

            map.on('click', (e) => {
                if (!measureMode) return;
                measurePoints.push(e.latlng);
                if (measurePoints.length === 1) {
                    showToast("Ponto 1 marcado! Clique no segundo ponto para medir a distância.");
                } else if (measurePoints.length === 2) {
                    const distKm = (map.distance(measurePoints[0], measurePoints[1]) / 1000).toFixed(2);
                    if (measureLine) map.removeLayer(measureLine);
                    measureLine = L.polyline(measurePoints, { color: '#a3e635', weight: 3, dashArray: '6,6' }).addTo(map);
                    measureLine.bindPopup(`<b>Distância Geodésica:</b> ${distKm} km`).openPopup();
                    showToast(`Distância calculada: ${distKm} km`);
                    measurePoints = [];
                }
            });
        }

        // ----- contornos reais, usados aqui e no mapa histórico (3.12.0) -----
        // B'Tselem (Áreas A, B e C; Muro), mapping-the-nakba (Mandato, Partilha, Cisjordânia, Gaza) e Natural Earth (Jordão)
        const LIMITES = { d: null, ped: null };
        function limitesCarregar() {
            if (LIMITES.d) return Promise.resolve(LIMITES.d);
            if (LIMITES.ped) return LIMITES.ped;
            LIMITES.ped = fetch('data/limites.json?v=' + encodeURIComponent(APP_VERSION.replace(/-.*/, ''))).then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); }).then(j => {
                const anel = a => { let x = 0, y = 0; const o = []; for (let i = 0; i < a.length; i += 2) { x += a[i]; y += a[i + 1]; o.push([y / j.k, x / j.k]); } return o; };
                const linha = new Set(['muro', 'muroPlano', 'filadelfia', 'wadi', 'jordao']), d = {};
                Object.keys(j).forEach(k => { if (Array.isArray(j[k])) d[k] = linha.has(k) ? j[k].map(anel) : j[k].map(p => p.map(anel)); });
                if (!d.gaza || !d.cisjordania || !d.areaA) throw new Error('formato');
                return (LIMITES.d = d);
            }).finally(() => { LIMITES.ped = null; });
            return LIMITES.ped;
        }

        function buildThematicOverlays() {
            for (let k in overlayGroups) {
                overlayGroups[k] = L.layerGroup().addTo(map);
            }

            // Contornos reais (data/limites.json). Sem o arquivo, o mapa abre sem eles: melhor faltar do que mostrar forma inventada.
            limitesCarregar().then(d => {
                const area = (k, o, dossie, dica) => L.polygon(d[k], o).bindTooltip(dica, { sticky: true }).on('click', () => selectRegionDossier(dossie)).addTo(overlayGroups.fronteiras).bringToBack();
                area('gaza', { color: '#f472b6', weight: 2, fillOpacity: 0.28 }, 'gaza', 'Faixa de Gaza');
                area('cisjordania', { color: '#a3e635', weight: 2, fillOpacity: 0.18 }, 'cisjordania', 'Cisjordânia');
                L.polyline(d.filadelfia, { color: '#ef4444', weight: 4 }).bindPopup("<b>Corredor Filadélfia (Rafah):</b> cerca de 14 km na fronteira entre Gaza e o Sinai (Egito). A linha segue essa fronteira.").addTo(overlayGroups.fronteiras);
                L.polyline(d.wadi, { color: '#38bdf8', weight: 3 }).bindPopup("<b>Wadi Gaza</b><br>O corredor militar de Netzarim corta a Faixa logo ao norte deste vale. O corredor não está desenhado: não achamos traçado aberto e confiável.").addTo(overlayGroups.fronteiras);
                L.polyline(d.jordao, { color: '#38bdf8', weight: 3 }).bindPopup("<b>Rio Jordão, até o Mar Morto</b><br>Traçado: Natural Earth, escala 1:10 milhões.").addTo(overlayGroups.agua);
            }).catch(() => {});

            L.circleMarker([32.05, 35.22], { radius: 9, color: '#38bdf8', weight: 2, fillOpacity: 0.35 })
                .bindPopup("<b>Aquífero da Montanha (calcário e dolomito):</b> principal reserva subterrânea da Cisjordânia. O ponto só indica a serra; a extensão do aquífero não está desenhada.")
                .addTo(overlayGroups.agua);

            L.circleMarker([31.5833, 34.0508], { radius: 9, color: '#38bdf8', fillColor: '#0284c7', fillOpacity: 0.9 })
                .bindPopup("<b>Campo Palestino Gaza Marine (descoberto em 2000):</b> ~36 km da costa de Gaza, ~1 trilhão de pés cúbicos (~28–30 bi m³) de gás. Nunca entrou em produção.")
                .on('click', () => selectRegionDossier('gas_mar'))
                .addTo(overlayGroups.gas);

            L.circleMarker([33.0014, 33.649], { radius: 10, color: '#fbbf24', fillColor: '#d97706', fillOpacity: 0.9 })
                .bindPopup("<b>Campo Offshore Leviatã (Operado pela Chevron):</b> ~620 bilhões de m³ de gás natural na Bacia do Levante.")
                .on('click', () => selectRegionDossier('gas_mar'))
                .addTo(overlayGroups.gas);

            const poeticCities = [
                { coords: [32.905, 35.180], name: "Al-Birwa (Galileia)", desc: "Aldeia natal de Mahmoud Darwish, despovoada em 1948.", key: "birwa" },
                { coords: [32.818, 34.988], name: "Haifa & Acre ('Akka)", desc: "Cenário de 'Retorno a Haifa' (Ghassan Kanafani) e 'O Pessotimista' (Emile Habibi).", key: "birwa" },
                { coords: [31.778, 35.235], name: "Al-Quds (Jerusalém)", desc: "Cidade natal de Edward Said ('Fora do Lugar') e cantada por Darwish.", key: "jerusalem" },
                { coords: [32.221, 35.254], name: "Nablus & Ramallah", desc: "Berço de Fadwa Tuqan e cenário de 'Eu Vi Ramallah' (Mourid Barghouti).", key: "cisjordania" }
            ];
            poeticCities.forEach(p => {
                L.circleMarker(p.coords, { radius: 7, color: '#fbbf24', fillColor: '#f59e0b', fillOpacity: 0.95 })
                    .bindPopup(`<b>${p.name}</b><br>${p.desc}`)
                    .on('click', () => selectRegionDossier(p.key))
                    .addTo(overlayGroups.poesia);
            });

            L.circleMarker([31.42, 34.38], { radius: 10, color: '#ef4444', weight: 2, fillOpacity: 0.35 })
                .bindPopup("<b>Ilha de Calor Urbano & Falha Metabólica em Gaza</b>")
                .addTo(overlayGroups.termico);
            L.circleMarker([31.86, 35.46], { radius: 10, color: '#f97316', weight: 2, fillOpacity: 0.35 })
                .bindPopup("<b>Depressão Térmica de Jericó & Mar Morto (-258m a -440m)</b>")
                .addTo(overlayGroups.termico);
            L.rectangle([[-5, -170], [5, -120]], { color: '#ef4444', weight: 2, fillOpacity: 0.35 })
                .bindPopup("<b>Região Niño 3.4 (Pacífico Equatorial):</b> Zona geradora do Super El Niño (ENSO).")
                .addTo(overlayGroups.termico);

            const ptLabels = [
                { coords: [31.30, 34.05], text: "Faixa de Gaza" },
                { coords: [32.30, 35.30], text: "Cisjordânia" },
                { coords: [31.77, 35.27], text: "Jerusalém (Al-Quds)" },
                { coords: [31.66, 33.88], text: "Gaza Marine (gás)" },
                { coords: [33.02, 35.18], text: "Al-Birwa e Haifa" }
            ];
            ptLabels.forEach(lbl => {
                const icon = L.divIcon({
                    className: '',
                    html: `<div class="pt-map-label">${lbl.text}</div>`,
                    iconSize: null
                });
                L.marker(lbl.coords, { icon: icon, interactive: false }).addTo(overlayGroups.rotulosPt);
            });
        }

        // =====================================================================
        // MAPA DE CALOR AO VIVO (Open-Meteo), PLANETA INTEIRO
        // A grade acompanha o que está na tela: arrastar ou dar zoom em
        // qualquer lugar do mundo baixa uma grade nova (~180 pontos). Sobre a
        // Palestina há sempre uma grade fina (0,35°) por cima.
        // =====================================================================
        const HEAT = {
            fineGrid: { id: 'fine', b: { s: 28.7, n: 34.1, w: 32.6, e: 37.1 }, step: 0.35, feather: 0.9 },
            fine: null, fineAt: 0, cache: new Map(),
            times: null, nowIdx: 12,
            idx: 12, playing: null, touched: false,
            inst: new Map(),
            min: -30, max: 45,
            stops: [[-30, [74, 20, 110]], [-18, [88, 52, 170]], [-8, [60, 92, 200]], [0, [43, 130, 210]], [8, [47, 170, 205]], [14, [63, 196, 180]], [20, [143, 214, 128]], [25, [243, 217, 78]], [30, [243, 154, 60]], [36, [226, 85, 46]], [45, [140, 20, 50]]],
            cities: [['Gaza', 31.50, 34.47], ['Rafah', 31.29, 34.25], ['Ramallah', 31.90, 35.20], ['Nablus', 32.22, 35.26], ['Jericó', 31.86, 35.46], ['Al-Khalil', 31.53, 35.10], ['Haifa', 32.79, 34.99], ['Bir al-Sab\'', 31.25, 34.79], ['Amã', 31.95, 35.93], ['Beirute', 33.89, 35.50], ['Damasco', 33.51, 36.29], ['Cairo', 30.04, 31.24]]
        };

        function heatColor(t) {
            const s = HEAT.stops;
            if (t <= s[0][0]) return s[0][1];
            for (let i = 1; i < s.length; i++) {
                if (t <= s[i][0]) {
                    const f = (t - s[i - 1][0]) / (s[i][0] - s[i - 1][0]);
                    return s[i - 1][1].map((c, k) => Math.round(c + (s[i][1][k] - c) * f));
                }
            }
            return s[s.length - 1][1];
        }

        function heatAxes(g) {
            const lats = [], lons = [];
            for (let la = g.b.s; la <= g.b.n + 1e-9; la += g.step) lats.push(+la.toFixed(3));
            for (let lo = g.b.w; lo <= g.b.e + 1e-9; lo += g.step) lons.push(+lo.toFixed(3));
            return { lats, lons };
        }

        async function heatFetchGrid(g) {
            const key = `${g.b.s},${g.b.n},${g.b.w},${g.b.e},${g.step}`;
            const hit = HEAT.cache.get(key);
            if (hit && Date.now() - hit.at < 45 * 60 * 1000) return hit.F;
            const { lats, lons } = heatAxes(g);
            const pLat = [], pLon = [];
            lats.forEach(la => lons.forEach(lo => { pLat.push(la); pLon.push(((lo + 540) % 360) - 180); }));
            const url = `https://api.open-meteo.com/v1/forecast?latitude=${pLat.join(',')}&longitude=${pLon.join(',')}&hourly=temperature_2m&past_hours=12&forecast_hours=25&timezone=Asia%2FJerusalem`;
            const r = await fetch(url);
            if (r.status === 429) throw new Error('limite');
            if (!r.ok) throw new Error('HTTP ' + r.status);
            const j = await r.json();
            const arr = Array.isArray(j) ? j : [j];
            const times = arr[0].hourly.time;
            const T = times.map((_, h) => lats.map((_, ri) => lons.map((_, ci) => {
                const v = arr[ri * lons.length + ci]?.hourly?.temperature_2m?.[h];
                return v == null ? NaN : v;
            })));
            if (!HEAT.times) {
                HEAT.times = times;
                const nowLocal = new Date().toLocaleString('sv-SE', { timeZone: 'Asia/Jerusalem' }).slice(0, 13).replace(' ', 'T');
                const i = times.findIndex(t => t.slice(0, 13) === nowLocal);
                HEAT.nowIdx = i < 0 ? Math.min(12, times.length - 1) : i;
                if (!HEAT.touched) HEAT.idx = HEAT.nowIdx;
            }
            const F = { g, lats, lons, T };
            HEAT.cache.set(key, { at: Date.now(), F });
            if (HEAT.cache.size > 30) HEAT.cache.delete(HEAT.cache.keys().next().value);
            return F;
        }

        // grade "da tela": ~12 x 15 pontos sobre a área visível, com passo arredondado
        function heatViewGrid(mapObj) {
            const bb = mapObj.getBounds();
            let s = Math.max(-78, bb.getSouth()), n = Math.min(82, bb.getNorth());
            let w = bb.getWest(), e = bb.getEast();
            if (e - w >= 340) { w = -180; e = 180; }
            const padLa = (n - s) * 0.15, padLo = (e - w) * 0.15;
            s = Math.max(-78, s - padLa); n = Math.min(82, n + padLa);
            if (e - w < 340) { w -= padLo; e += padLo; }
            const raw = Math.max((n - s) / 11, (e - w) / 14);
            const steps = [0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4, 5, 7.5, 10, 12, 15];
            const step = steps.find(x => x >= raw) || 15;
            const snap = (v, f) => f(v / step) * step;
            const g = { id: 'view', b: { s: Math.max(-78, snap(s, Math.floor)), n: Math.min(82, snap(n, Math.ceil)), w: snap(w, Math.floor), e: snap(e, Math.ceil) }, step, feather: step * 0.8 };
            if (e - w >= 340) g.feather = 0.001;
            return g;
        }

        function heatFieldAt(F, lat, lon, h) {
            if (!F) return NaN;
            if (lon < F.g.b.w) lon += 360; else if (lon > F.g.b.e) lon -= 360;
            const fr = (lat - F.g.b.s) / F.g.step, fc = (lon - F.g.b.w) / F.g.step;
            if (fr < 0 || fc < 0 || fr > F.lats.length - 1 || fc > F.lons.length - 1) return NaN;
            const r0 = Math.floor(fr), c0 = Math.floor(fc), r1 = Math.min(r0 + 1, F.lats.length - 1), c1 = Math.min(c0 + 1, F.lons.length - 1);
            const dr = fr - r0, dc = fc - c0, G = F.T[h];
            if (!G) return NaN;
            const a = G[r0][c0], b = G[r0][c1], c = G[r1][c0], e = G[r1][c1];
            return a * (1 - dr) * (1 - dc) + b * (1 - dr) * dc + c * dr * (1 - dc) + e * dr * dc;
        }
        function heatEdge(g, lat, lon) {
            if (g.feather < 0.01) return 1;
            return Math.max(0, Math.min(1, Math.min(lat - g.b.s, g.b.n - lat, lon - g.b.w, g.b.e - lon) / g.feather));
        }
        function heatAt(lat, lon, h, inst) {
            const V = inst ? inst.view : [...HEAT.inst.values()].find(i => i.active)?.view;
            const tv = heatFieldAt(V, lat, lon, h);
            const tf = heatFieldAt(HEAT.fine, lat, lon, h);
            if (isNaN(tf)) return tv;
            if (isNaN(tv)) return tf;
            const k = heatEdge(HEAT.fine.g, lat, lon);
            return tf * k + tv * (1 - k);
        }

        function heatImage(F, h, inst) {
            const { s, n, w, e } = F.g.b;
            const fine = F.g.id === 'fine';
            const aspect = (e - w) / Math.max(1, n - s);
            const W = fine ? 240 : Math.round(Math.min(420, Math.max(160, 300 * Math.sqrt(aspect))));
            const H = fine ? 420 : Math.round(Math.min(420, Math.max(160, 300 / Math.sqrt(aspect))));
            const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
            const ctx = cv.getContext('2d'), img = ctx.createImageData(W, H);
            const merc = la => Math.log(Math.tan(Math.PI / 4 + la * Math.PI / 360));
            const yN = merc(n), yS = merc(s);
            for (let py = 0; py < H; py++) {
                const y = yN - (py + 0.5) / H * (yN - yS);
                const lat = (2 * Math.atan(Math.exp(y)) - Math.PI / 2) * 180 / Math.PI;
                for (let px = 0; px < W; px++) {
                    const lon = w + (px + 0.5) / W * (e - w);
                    const t = fine ? heatAt(lat, lon, h, inst) : heatFieldAt(F, lat, lon, h);
                    const o = (py * W + px) * 4;
                    if (isNaN(t)) { img.data[o + 3] = 0; continue; }
                    const [r, g, b] = heatColor(t);
                    img.data[o] = r; img.data[o + 1] = g; img.data[o + 2] = b;
                    img.data[o + 3] = Math.round(200 * heatEdge(F.g, lat, lon));
                }
            }
            ctx.putImageData(img, 0, 0);
            return cv.toDataURL('image/png');
        }

        function heatTimeLabel(h) {
            if (!HEAT.times) return '';
            const t = HEAT.times[h];
            const diff = h - HEAT.nowIdx;
            const dt = new Date(t + ':00');
            const dia = dt.toLocaleDateString('pt-BR', { weekday: 'short', day: '2-digit' });
            const rel = diff === 0 ? 'agora' : diff > 0 ? `daqui a ${diff} h` : `há ${-diff} h`;
            return `${dia}, ${t.slice(11, 16)} na Palestina (${rel})`;
        }

        function heatGradientCss() {
            const span = HEAT.max - HEAT.min;
            return 'linear-gradient(90deg,' + HEAT.stops.map(([v, c]) => `rgb(${c.join(',')}) ${((v - HEAT.min) / span * 100).toFixed(1)}%`).join(',') + ')';
        }

        function heatMakeControl(inst) {
            const C = L.Control.extend({
                options: { position: 'bottomright' },
                onAdd() {
                    const div = L.DomUtil.create('div', 'heat-ctrl');
                    div.innerHTML = `
                        <div class="heat-head"><strong>Temperatura do ar a 2 m</strong><span class="heat-cursor">passe o mouse no mapa</span></div>
                        <div class="heat-bar" style="background:${heatGradientCss()}"></div>
                        <div class="heat-ticks"><span>−30°</span><span>−10°</span><span>10°</span><span>30°</span><span>45 °C</span></div>
                        <div class="heat-time">carregando dados ao vivo…</div>
                        <div class="heat-row">
                            <button class="heat-play" type="button" aria-label="Animar as 36 horas">▶</button>
                            <input class="heat-range" type="range" min="0" max="36" value="12" aria-label="Hora">
                            <button class="heat-now" type="button">Agora</button>
                        </div>
                        <div class="heat-src">Open-Meteo, para qualquer lugar do planeta: a grade se refaz quando você arrasta ou dá zoom. Na Palestina, grade fina de 0,35°. De 12 h atrás a 24 h à frente.</div>`;
                    L.DomEvent.disableClickPropagation(div);
                    L.DomEvent.disableScrollPropagation(div);
                    div.querySelector('.heat-range').addEventListener('input', ev => { HEAT.touched = true; heatStop(); heatSetHour(+ev.target.value); });
                    div.querySelector('.heat-play').addEventListener('click', heatTogglePlay);
                    div.querySelector('.heat-now').addEventListener('click', () => { heatStop(); HEAT.touched = false; heatSetHour(HEAT.nowIdx); });
                    inst.ctrlEl = div;
                    mapxCollapsible(div, 'heat');
                    return div;
                }
            });
            return new C();
        }

        function heatOverlay(inst, id, F, url) {
            const bb = [[F.g.b.s, F.g.b.w], [F.g.b.n, F.g.b.e]];
            const o = inst.overlays[id];
            if (o) { o.setUrl(url); o.setBounds(L.latLngBounds(bb)); }
            else inst.overlays[id] = L.imageOverlay(url, bb, { pane: 'heatPane', opacity: 0.9, interactive: false }).addTo(inst.map);
        }

        function heatRenderInst(inst) {
            if (!inst.active || !HEAT.times || !inst.view) return;
            heatOverlay(inst, 'view', inst.view, heatImage(inst.view, HEAT.idx, inst));
            const showFine = HEAT.fine && inst.map.getBounds().intersects(L.latLngBounds([[HEAT.fine.g.b.s, HEAT.fine.g.b.w], [HEAT.fine.g.b.n, HEAT.fine.g.b.e]])) && inst.map.getZoom() >= 5;
            if (showFine) heatOverlay(inst, 'fine', HEAT.fine, heatImage(HEAT.fine, HEAT.idx, inst));
            else if (inst.overlays.fine) { inst.map.removeLayer(inst.overlays.fine); delete inst.overlays.fine; }
            inst.labels.clearLayers();
            HEAT.cities.forEach(([name, la, lo]) => {
                const t = heatAt(la, lo, HEAT.idx, inst);
                if (isNaN(t)) return;
                L.marker([la, lo], { pane: 'heatLabels', interactive: false, keyboard: false, icon: L.divIcon({ className: 'heat-city', html: `<span>${name} <b>${Math.round(t)}°</b></span>`, iconSize: null }) }).addTo(inst.labels);
            });
            const el = inst.ctrlEl;
            if (el) {
                el.querySelector('.heat-time').textContent = heatTimeLabel(HEAT.idx) + (inst.loadingView ? ' (atualizando a área…)' : '');
                const rg = el.querySelector('.heat-range');
                rg.max = HEAT.times.length - 1; rg.value = HEAT.idx;
                el.querySelector('.heat-play').textContent = HEAT.playing ? '❚❚' : '▶';
            }
        }

        function heatSetHour(h) {
            if (!HEAT.times) return;
            HEAT.idx = Math.max(0, Math.min(HEAT.times.length - 1, h));
            HEAT.inst.forEach(heatRenderInst);
        }

        function heatReduceMotion() { return document.body.classList.contains('reduce-motion') || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches); }
        function heatStop() { if (HEAT.playing) { clearInterval(HEAT.playing); HEAT.playing = null; HEAT.inst.forEach(heatRenderInst); } }
        function heatPlay() {
            if (HEAT.playing || !HEAT.times) return;
            HEAT.playing = setInterval(() => heatSetHour((HEAT.idx + 1) % HEAT.times.length), heatReduceMotion() ? 1400 : 650);
            HEAT.inst.forEach(heatRenderInst);
        }
        function heatTogglePlay() { if (HEAT.playing) heatStop(); else { HEAT.touched = true; heatPlay(); } }

        // baixa a grade da área visível quando a tela sai da grade atual ou o zoom muda muito
        async function heatUpdateView(inst, force) {
            if (!inst.active) return;
            const g = heatViewGrid(inst.map);
            const cur = inst.view && inst.view.g;
            const bb = inst.map.getBounds();
            const inside = cur && bb.getSouth() >= cur.b.s && bb.getNorth() <= cur.b.n && bb.getWest() >= cur.b.w && bb.getEast() <= cur.b.e;
            if (!force && inside && cur.step <= g.step * 2 && cur.step >= g.step / 2) { heatRenderInst(inst); return; }
            const my = ++inst.seq;
            inst.loadingView = true;
            heatRenderInst(inst);
            try {
                const tasks = [heatFetchGrid(g)];
                if (!HEAT.fine || Date.now() - HEAT.fineAt > 45 * 60 * 1000) tasks.push(heatFetchGrid(HEAT.fineGrid).then(F => { HEAT.fine = F; HEAT.fineAt = Date.now(); }));
                const [F] = await Promise.all(tasks);
                if (my !== inst.seq) return;
                inst.view = F;
                inst.loadingView = false;
                heatRenderInst(inst);
                if (!inst.autoplayed && !HEAT.touched && !heatReduceMotion()) { inst.autoplayed = true; heatPlay(); }
            } catch (err) {
                if (my !== inst.seq) return;
                inst.loadingView = false;
                if (inst.ctrlEl) inst.ctrlEl.querySelector('.heat-time').textContent = /limite/.test(err.message)
                    ? 'O serviço gratuito pediu uma pausa (muitas consultas). Espere um minuto e mexa no mapa de novo.'
                    : 'Não foi possível baixar os dados agora. Tente de novo em alguns minutos.';
                if (inst.view) heatRenderInst(inst);
            }
        }

        async function heatAttach(mapObj) {
            if (!mapObj) return;
            let inst = HEAT.inst.get(mapObj);
            if (!inst) {
                if (!mapObj.getPane('heatPane')) { const p = mapObj.createPane('heatPane'); p.style.zIndex = 350; p.style.pointerEvents = 'none'; const q = mapObj.createPane('heatLabels'); q.style.zIndex = 640; q.style.pointerEvents = 'none'; }
                inst = { map: mapObj, overlays: {}, labels: L.layerGroup(), control: null, ctrlEl: null, active: false, view: null, seq: 0, timer: null };
                inst.control = heatMakeControl(inst);
                inst.onMove = e => {
                    if (!inst.active || !inst.ctrlEl) return;
                    const t = heatAt(e.latlng.lat, e.latlng.lng, HEAT.idx, inst);
                    inst.ctrlEl.querySelector('.heat-cursor').textContent = isNaN(t) ? 'carregando esta área' : `no cursor: ${t.toFixed(1).replace('.', ',')} °C`;
                };
                inst.onMoveEnd = () => { clearTimeout(inst.timer); inst.timer = setTimeout(() => heatUpdateView(inst), 700); };
                inst.onZoom = () => { const p = inst.map.getPane('heatLabels'); if (p) p.style.display = inst.map.getZoom() >= 6 ? '' : 'none'; };
                HEAT.inst.set(mapObj, inst);
            }
            if (inst.active) return;
            inst.active = true;
            inst.control.addTo(mapObj);
            inst.labels.addTo(mapObj);
            mapObj.on('mousemove', inst.onMove);
            mapObj.on('moveend', inst.onMoveEnd);
            mapObj.on('zoomend', inst.onZoom);
            inst.onZoom();
            heatUpdateView(inst, true);
        }

        function heatDetach(mapObj) {
            const inst = HEAT.inst.get(mapObj);
            if (!inst || !inst.active) return;
            inst.active = false;
            inst.seq++;
            Object.values(inst.overlays).forEach(o => mapObj.removeLayer(o)); inst.overlays = {};
            mapObj.removeLayer(inst.labels);
            mapObj.removeControl(inst.control);
            mapObj.off('mousemove', inst.onMove);
            mapObj.off('moveend', inst.onMoveEnd);
            mapObj.off('zoomend', inst.onZoom);
            if (![...HEAT.inst.values()].some(i => i.active)) heatStop();
        }

        // renova os dados a cada hora enquanto alguma camada estiver aberta
        setInterval(() => {
            const act = [...HEAT.inst.values()].filter(i => i.active);
            if (!act.length) return;
            HEAT.cache.clear(); HEAT.fine = null; HEAT.times = null;
            act.forEach(i => heatUpdateView(i, true));
        }, 60 * 60 * 1000);

        // =====================================================================
        // MAPAS: busca automática, tela cheia e luzes noturnas (v16)
        // =====================================================================
        const MAPX = { searchTimer: null, ctrl: new Map() };

        function mapxNorm(t) { return String(t || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9؀-ۿ ]/g, ' ').replace(/\s+/g, ' ').trim(); }

        // Índice dos lugares que o próprio site já conhece
        function mapxLocalIndex() {
            if (MAPX.local) return MAPX.local;
            const out = [];
            const add = (o) => out.push({ ...o, key: mapxNorm(o.name + ' ' + (o.ar || '') + ' ' + (o.alt || '')) });
            [['Faixa de Gaza', 31.42, 34.38, 'gaza', 'Gaza Strip, قطاع غزة'], ['Cisjordânia e Área C', 31.95, 35.25, 'cisjordania', 'West Bank, الضفة الغربية'],
             ['Jerusalém (Al-Quds)', 31.78, 35.23, 'jerusalem', 'القدس Jerusalem'], ['Gaza Marine e Leviatã', 32.10, 34.05, 'gas_mar', 'gás offshore'],
             ['Al-Birwa e Haifa (Darwish e Kanafani)', 32.85, 35.10, 'birwa', 'Darwish Kanafani']].forEach(([name, lat, lng, dossier, alt]) =>
                add({ name, lat, lng, dossier, alt, zoom: 10, kind: 'Dossiê do site' }));
            try { H_LABELS.forEach(([name, ar, lat, lng]) => add({ name, ar, lat, lng, zoom: 12, kind: 'Cidade histórica' })); } catch (e) {}
            try { H_VILLAGES.forEach(v => add({ name: v.n, ar: v.ar, lat: v.lat, lng: v.lng, zoom: 14, kind: `Aldeia despovoada em ${v.y}`, desc: v.t })); } catch (e) {}
            MAPX.local = out;
            return out;
        }

        function mapxSearchLocal(q) {
            const nq = mapxNorm(q);
            if (nq.length < 2) return [];
            return mapxLocalIndex().filter(p => p.key.includes(nq)).sort((a, b) => a.key.indexOf(nq) - b.key.indexOf(nq)).slice(0, 5);
        }

        async function mapxSearchRemote(q) {
            const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(q)}&count=7&language=pt&format=json`;
            const r = await fetch(url);
            if (!r.ok) throw new Error('HTTP ' + r.status);
            const j = await r.json();
            return (j.results || []).map(x => ({
                name: x.name, lat: x.latitude, lng: x.longitude,
                kind: [x.admin1, x.country].filter(Boolean).join(', '),
                pop: x.population, elev: x.elevation,
                zoom: /^PCL/.test(x.feature_code || '') ? 6 : /^ADM1/.test(x.feature_code || '') ? 8 : (x.population || 0) > 500000 ? 10 : 12
            }));
        }

        function mapxSearchControl(mapObj) {
            const C = L.Control.extend({
                options: { position: 'topleft' },
                onAdd() {
                    const div = L.DomUtil.create('div', 'mapx-search');
                    div.innerHTML = `<input type="search" placeholder="Buscar lugar (ex.: Jabalia, Lifta, Beirute)" aria-label="Buscar lugar no mapa" autocomplete="off"><ul role="listbox" hidden></ul>`;
                    L.DomEvent.disableClickPropagation(div);
                    L.DomEvent.disableScrollPropagation(div);
                    const input = div.querySelector('input'), list = div.querySelector('ul');
                    let items = [], sel = -1, seq = 0;
                    const render = (msg) => {
                        list.hidden = !items.length && !msg;
                        list.innerHTML = items.map((p, i) => `<li role="option" data-i="${i}" class="${i === sel ? 'is-sel' : ''}${p.dossier || p.ar ? ' is-local' : ''}">
                            <b>${esc(p.name)}</b>${p.ar ? ` <span lang="ar">${esc(p.ar)}</span>` : ''}<small>${esc(p.kind || '')}${p.pop ? `, ${p.pop.toLocaleString('pt-BR')} hab.` : ''}</small></li>`).join('')
                            + (msg ? `<li class="mapx-msg">${msg}</li>` : '');
                    };
                    const pick = (i) => { const p = items[i]; if (!p) return; list.hidden = true; input.value = p.name; mapxGoTo(mapObj, p); };
                    input.addEventListener('input', () => {
                        const q = input.value.trim();
                        clearTimeout(MAPX.searchTimer);
                        sel = -1;
                        items = mapxSearchLocal(q);
                        if (q.length < 2) { items = []; render(); return; }
                        render('procurando…');
                        const my = ++seq;
                        MAPX.searchTimer = setTimeout(async () => {
                            try {
                                const remote = await mapxSearchRemote(q);
                                if (my !== seq) return;
                                const seen = new Set(items.map(p => mapxNorm(p.name)));
                                items = items.concat(remote.filter(p => !seen.has(mapxNorm(p.name)))).slice(0, 9);
                                render(items.length ? '' : 'Nenhum lugar com esse nome.');
                            } catch (e) { if (my === seq) render(items.length ? '' : 'Busca mundial indisponível agora; tente de novo.'); }
                        }, 280);
                    });
                    input.addEventListener('keydown', (e) => {
                        if (e.key === 'ArrowDown') { e.preventDefault(); sel = Math.min(items.length - 1, sel + 1); render(); }
                        else if (e.key === 'ArrowUp') { e.preventDefault(); sel = Math.max(0, sel - 1); render(); }
                        else if (e.key === 'Enter') { e.preventDefault(); pick(sel >= 0 ? sel : 0); }
                        else if (e.key === 'Escape') { list.hidden = true; input.blur(); }
                    });
                    list.addEventListener('mousedown', (e) => { const li = e.target.closest('li[data-i]'); if (li) { e.preventDefault(); pick(+li.dataset.i); } });
                    input.addEventListener('blur', () => setTimeout(() => { list.hidden = true; }, 150));
                    input.addEventListener('focus', () => { if (items.length) render(); });
                    return div;
                }
            });
            return new C();
        }

        async function mapxGoTo(mapObj, p) {
            const inst = MAPX.ctrl.get(mapObj);
            if (inst.marker) mapObj.removeLayer(inst.marker);
            inst.marker = L.marker([p.lat, p.lng], { icon: L.divIcon({ className: 'mapx-pin', html: '<span></span>', iconSize: [22, 22] }) }).addTo(mapObj);
            const html = `<div class="mapx-pop"><b>${esc(p.name)}</b>${p.ar ? ` <span lang="ar">${esc(p.ar)}</span>` : ''}
                <div class="mapx-pop-k">${esc(p.kind || '')}</div>
                ${p.desc ? `<p>${esc(p.desc)}</p>` : ''}
                <div class="mapx-pop-k">${p.lat.toFixed(3)}° N, ${p.lng.toFixed(3)}° E${p.elev != null ? `, ${Math.round(p.elev)} m de altitude` : ''}</div>
                <div class="mapx-pop-t">Temperatura agora: <span>buscando…</span></div>
                <div class="mapx-pop-a">
                    ${p.dossier && typeof map !== 'undefined' && mapObj === map ? `<button onclick="selectRegionDossier('${p.dossier}')">Abrir dossiê</button>` : ''}
                    <button onclick="mapxWiki(${MAPX.lastIdx = (MAPX.places = MAPX.places || []).push(p) - 1})">Ler o verbete</button>
                </div></div>`;
            inst.marker.bindPopup(html, { maxWidth: 280 });
            mapObj.flyTo([p.lat, p.lng], Math.max(p.zoom || 11, mapObj.getMinZoom ? mapObj.getMinZoom() : 0), { duration: 1.2 });
            mapObj.once('moveend', () => inst.marker && inst.marker.openPopup());
            try {
                const r = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${p.lat}&longitude=${p.lng}&current=temperature_2m`);
                const j = await r.json();
                const t = j?.current?.temperature_2m;
                const el = document.querySelector('.mapx-pop-t span');
                if (el) el.textContent = t == null ? 'sem dado' : `${t.toFixed(1).replace('.', ',')} °C`;
                inst.marker.getPopup().setContent(inst.marker.getPopup().getContent().replace('buscando…', t == null ? 'sem dado' : `${t.toFixed(1).replace('.', ',')} °C`));
            } catch (e) {}
        }

        function mapxWiki(i) {
            const p = (MAPX.places || [])[i];
            if (!p) return;
            openDeepDiveModal('Lugar no mapa', p.name, p.kind || '', p.desc ? `<p>${esc(p.desc)}</p>` : '', '');
            appendWikiToModal(p.wikiQ || p.name, true);
        }

        // ----- tela cheia -----
        function mapxFsTarget(mapObj) {
            const c = mapObj.getContainer();
            const p = c.parentElement;
            return (p && (p.classList.contains('hist-mapwrap') || p.classList.contains('relative'))) ? p : c;
        }
        function mapxToggleFs(mapObj) {
            const t = mapxFsTarget(mapObj);
            const on = !t.classList.contains('mapx-fs');
            if (on) {
                t.classList.add('mapx-fs');
                document.body.classList.add('mapx-fs-lock');
                if (t.requestFullscreen) t.requestFullscreen().catch(() => {});
            } else {
                t.classList.remove('mapx-fs');
                document.body.classList.remove('mapx-fs-lock');
                if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
            }
            const b = MAPX.ctrl.get(mapObj)?.fsBtn;
            if (b) { b.innerHTML = on ? '⤡' : '⤢'; b.title = on ? 'Sair da tela cheia (Esc)' : 'Tela cheia'; }
            setTimeout(() => mapObj.invalidateSize(), 120);
            setTimeout(() => mapObj.invalidateSize(), 400);
        }
        document.addEventListener('fullscreenchange', () => {
            if (document.fullscreenElement) return;
            MAPX.ctrl.forEach((inst, m) => { const t = mapxFsTarget(m); if (t.classList.contains('mapx-fs')) mapxToggleFs(m); });
        });
        document.addEventListener('keydown', (e) => {
            if (e.key !== 'Escape' || document.fullscreenElement) return;
            MAPX.ctrl.forEach((inst, m) => { if (mapxFsTarget(m).classList.contains('mapx-fs')) mapxToggleFs(m); });
        });

        function mapxFsControl(mapObj, inst) {
            const C = L.Control.extend({
                options: { position: 'topleft' },
                onAdd() {
                    const a = L.DomUtil.create('div', 'leaflet-bar mapx-fs-ctrl');
                    a.innerHTML = '<button type="button" title="Tela cheia" aria-label="Tela cheia">⤢</button>';
                    inst.fsBtn = a.firstChild;
                    L.DomEvent.disableClickPropagation(a);
                    a.firstChild.addEventListener('click', () => mapxToggleFs(mapObj));
                    return a;
                }
            });
            return new C();
        }

        function mapxEnhance(mapObj) {
            if (!mapObj || MAPX.ctrl.has(mapObj)) return;
            const inst = { marker: null, fsBtn: null };
            MAPX.ctrl.set(mapObj, inst);
            mapxFsControl(mapObj, inst).addTo(mapObj);
            mapxSearchControl(mapObj).addTo(mapObj);
        }

        // ----- luzes noturnas (NASA Black Marble / VIIRS) -----
        // O Suomi NPP parou de enviar dados em 01/11/2026; a noite recente usa NOAA-20/NOAA-21.
        // Como o nome da camada e a data mais recente variam, testamos um ladrilho sobre a Palestina
        // e ficamos com a primeira combinação que realmente tem luz.
        const NIGHT = { mode: 'media', inst: new Map(), recent: null, probing: null };
        const GIBS = 'https://gibs.earthdata.nasa.gov/wmts/epsg3857/best/';
        function nightDay(back) { return new Date(Date.now() - back * 86400000).toISOString().slice(0, 10); }
        function nightProbeOne(tpl) {
            return new Promise(res => {
                const img = new Image();
                img.crossOrigin = 'anonymous';
                const t = setTimeout(() => res(false), 8000);
                img.onload = () => {
                    clearTimeout(t);
                    try {
                        const c = document.createElement('canvas'); c.width = c.height = 64;
                        const x = c.getContext('2d'); x.drawImage(img, 0, 0, 64, 64);
                        const d = x.getImageData(0, 0, 64, 64).data;
                        let lit = 0;
                        for (let i = 0; i < d.length; i += 4) if (d[i + 3] > 20 && d[i] + d[i + 1] + d[i + 2] > 120) lit++;
                        res(lit > 12);
                    } catch (e) { res(true); }
                };
                img.onerror = () => { clearTimeout(t); res(false); };
                img.src = tpl.replace('{z}', 6).replace('{y}', 26).replace('{x}', 38);
            });
        }
        function nightFindRecent() {
            if (NIGHT.recent || NIGHT.probing) return NIGHT.probing || Promise.resolve(NIGHT.recent);
            const layers = [
                ['VIIRS_NOAA20_GapFilled_BRDF_Corrected_DayNightBand_Radiance', 'NOAA-20, corrigida do luar e das nuvens'],
                ['VIIRS_NOAA21_GapFilled_BRDF_Corrected_DayNightBand_Radiance', 'NOAA-21, corrigida do luar e das nuvens'],
                ['VIIRS_NOAA20_DayNightBand', 'NOAA-20, imagem bruta'],
                ['VIIRS_NOAA21_DayNightBand', 'NOAA-21, imagem bruta']
            ];
            const cands = [];
            [1, 2, 3, 4, 6].forEach(back => layers.forEach(([id, label]) => ['Level8', 'Level7', 'Level9'].forEach(lv =>
                cands.push({ tpl: `${GIBS}${id}/default/${nightDay(back)}/GoogleMapsCompatible_${lv}/{z}/{y}/{x}.png`, lv, date: nightDay(back), label }))));
            NIGHT.probing = (async () => {
                for (const c of cands) {
                    if (await nightProbeOne(c.tpl)) { NIGHT.recent = c; break; }
                }
                NIGHT.probing = null;
                return NIGHT.recent;
            })();
            return NIGHT.probing;
        }
        function nightLightsOpacity(z) { return z <= 8 ? 0.95 : z <= 10 ? 0.8 : 0.6; }
        function nightLayers() {
            const ESRI = 'https://server.arcgisonline.com/ArcGIS/rest/services/';
            return {
                sat: L.tileLayer(ESRI + 'World_Imagery/MapServer/tile/{z}/{y}/{x}', { maxZoom: 18, className: 'tile-night-sat', attribution: 'Imagens: Esri, Maxar' }),
                media: L.tileLayer(GIBS + 'VIIRS_Black_Marble/default/2016-01-01/GoogleMapsCompatible_Level8/{z}/{y}/{x}.png', { maxNativeZoom: 8, maxZoom: 18, className: 'tile-lights', attribution: 'Luzes: NASA Black Marble (composição anual de 2016, a mais recente publicada)' }),
                ontem: null,
                names: L.tileLayer(ESRI + 'Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}', { maxZoom: 18, pane: 'shadowPane', className: 'tile-lights-names' })
            };
        }
        function nightControl(mapObj, inst) {
            const C = L.Control.extend({
                options: { position: 'bottomright' },
                onAdd() {
                    const d = L.DomUtil.create('div', 'night-ctrl');
                    d.innerHTML = `<div class="mapx-ctrl-head"><strong>Luzes à noite</strong></div>
                        <div class="night-seg"><button data-m="media">Média de 2016</button><button data-m="ontem">Noite recente</button></div>
                        <p class="night-note"></p>`;
                    L.DomEvent.disableClickPropagation(d);
                    d.querySelectorAll('button[data-m]').forEach(b => b.addEventListener('click', () => nightSetMode(b.dataset.m)));
                    mapxCollapsible(d, 'night');
                    inst.el = d;
                    return d;
                }
            });
            return new C();
        }
        async function nightRender(inst) {
            const m = inst.map;
            const note = (t) => { if (inst.el) inst.el.querySelector('.night-note').textContent = t; };
            if (inst.el) inst.el.querySelectorAll('button[data-m]').forEach(b => b.classList.toggle('is-on', b.dataset.m === NIGHT.mode));
            if (NIGHT.mode === 'media') {
                if (inst.layers.ontem && m.hasLayer(inst.layers.ontem)) m.removeLayer(inst.layers.ontem);
                if (!m.hasLayer(inst.layers.media)) inst.layers.media.addTo(m);
                note('Composição sem nuvens de 2016, a última que a NASA publicou. Mostra a ocupação antes da guerra atual.');
            } else {
                if (m.hasLayer(inst.layers.media)) m.removeLayer(inst.layers.media);
                note('Procurando a noite mais recente com dados…');
                const r = await nightFindRecent();
                if (NIGHT.mode !== 'ontem' || !inst.active) return;
                if (!r) { note('A NASA ainda não publicou uma noite recente com dados para a região. Tente de novo mais tarde; enquanto isso, veja a média de 2016.'); return; }
                if (!inst.layers.ontem) inst.layers.ontem = L.tileLayer(r.tpl, { maxNativeZoom: +r.lv.replace('Level', ''), maxZoom: 18, className: 'tile-lights', attribution: `Luzes: NASA VIIRS ${r.label}, noite de ${r.date.split('-').reverse().join('/')}` });
                if (!m.hasLayer(inst.layers.ontem)) inst.layers.ontem.addTo(m);
                note(`Noite de ${r.date.split('-').reverse().join('/')} (${r.label}). Compare Gaza com Tel Aviv e o Sinai.`);
            }
            nightZoom(inst);
        }
        function nightZoom(inst) {
            const o = nightLightsOpacity(inst.map.getZoom());
            [inst.layers.media, inst.layers.ontem].forEach(l => l && l.setOpacity(o));
        }
        function nightSetMode(mode) { NIGHT.mode = mode; NIGHT.inst.forEach(i => i.active && nightRender(i)); }
        function nightAttach(mapObj) {
            let inst = NIGHT.inst.get(mapObj);
            if (!inst) {
                inst = { map: mapObj, layers: nightLayers(), ctrl: null, el: null, active: false };
                inst.ctrl = nightControl(mapObj, inst);
                inst.onZoom = () => nightZoom(inst);
                NIGHT.inst.set(mapObj, inst);
            }
            if (inst.active) return;
            inst.active = true;
            mapObj.getContainer().classList.add('is-night');
            inst.layers.sat.addTo(mapObj);
            inst.layers.names.addTo(mapObj);
            inst.ctrl.addTo(mapObj);
            mapObj.on('zoomend', inst.onZoom);
            nightRender(inst);
        }
        function nightDetach(mapObj) {
            const inst = NIGHT.inst.get(mapObj);
            if (!inst || !inst.active) return;
            inst.active = false;
            mapObj.getContainer().classList.remove('is-night');
            Object.values(inst.layers).forEach(l => l && mapObj.hasLayer(l) && mapObj.removeLayer(l));
            mapObj.removeControl(inst.ctrl);
            mapObj.off('zoomend', inst.onZoom);
        }

        // ----- caixas minimizáveis dentro dos mapas -----
        function mapxCollapsible(box, key) {
            if (!box || box.dataset.coll) return;
            box.dataset.coll = '1';
            const head = box.firstElementChild;
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'mapx-min';
            head.appendChild(btn);
            head.classList.add('mapx-ctrl-head');
            const K = 'almizan_mapbox_min_' + key;
            const set = (min) => {
                box.classList.toggle('is-min', min);
                btn.textContent = min ? '+' : '–';
                btn.title = min ? 'Mostrar' : 'Minimizar';
                btn.setAttribute('aria-label', btn.title);
                btn.setAttribute('aria-expanded', String(!min));
                try { SafeStorage.set(K, min ? '1' : '0'); } catch (e) {}
            };
            btn.addEventListener('click', (e) => { e.stopPropagation(); set(!box.classList.contains('is-min')); });
            set(SafeStorage.get(K) === '1');
        }

        function setBasemap(mode) {
            if (!map) return;
            for (let k in baseLayers) {
                if (map.hasLayer(baseLayers[k])) map.removeLayer(baseLayers[k]);
                const btn = document.getElementById('bm-' + k);
                if (btn) btn.className = "witch-panel px-2.5 py-1 rounded text-xs font-mono-custom";
            }
            if (baseLayers[mode]) baseLayers[mode].addTo(map);
            if (mode === 'termico') heatAttach(map); else heatDetach(map);
            if (mode === 'escuro') nightAttach(map); else nightDetach(map);
            const activeBtn = document.getElementById('bm-' + mode);
            if (activeBtn) activeBtn.className = "btn-acid px-2.5 py-1 rounded text-xs font-mono-custom";
            const names = { satelite: 'satélite', relevo: 'relevo', politico: 'mapa político', termico: 'temperatura ao vivo', escuro: 'luzes à noite', sst: 'temperatura do oceano (NASA)' };
            showToast(`Fundo do mapa: ${names[mode] || mode}`);
        }

        function toggleMapLayer(groupKey, visible) {
            if (!map || !overlayGroups[groupKey]) return;
            if (visible) overlayGroups[groupKey].addTo(map);
            else map.removeLayer(overlayGroups[groupKey]);
        }

        function flyToZone(zone) {
            if (!map) { if (typeof L === 'undefined') libLoad('leaflet').then(() => { initRealMap(); if (map) flyToZone(zone); }).catch(() => {}); return; }
            if (zone === 'gaza') { map.flyTo([31.42, 34.38], 11); selectRegionDossier('gaza'); }
            else if (zone === 'cisjordania') { map.flyTo([31.95, 35.25], 9); selectRegionDossier('cisjordania'); }
            else if (zone === 'literatura') { map.flyTo([32.85, 35.10], 10); selectRegionDossier('birwa'); }
            else if (zone === 'gas') { map.flyTo([32.10, 34.05], 8); selectRegionDossier('gas_mar'); }
            else if (zone === 'elnino') { setBasemap('sst'); map.flyTo([0, -140], 3); showToast("El Niño: temperatura da superfície do mar no Pacífico (NASA GHRSST)"); }
            else { map.flyTo([31.75, 34.95], 8); selectRegionDossier('cisjordania'); }
        }

        function toggleMeasureTool() {
            measureMode = !measureMode;
            measurePoints = [];
            if (measureLine && map) { map.removeLayer(measureLine); measureLine = null; }
            const btn = document.getElementById('measure-btn');
            if (btn) {
                btn.className = measureMode
                    ? "btn-acid px-2.5 py-1 rounded text-xs font-mono-custom"
                    : "witch-panel px-2.5 py-1 rounded border border-purple-500 text-acid";
            }
            showToast(measureMode ? "Régua Ativa: Clique em 2 pontos no mapa!" : "Régua Geodésica desativada.");
        }

        function renderGazaLiveSectors() {
            const grid = document.getElementById('gaza-live-sectors-grid');
            if (!grid) return;
            grid.innerHTML = GAZA_SECTORS_LIVE.map((s, idx) => `
                <div onclick="focusGazaSector(${idx})" class="witch-panel p-2.5 cursor-pointer hover:border-pink-400 transition-all space-y-1">
                    <div class="flex items-center justify-between text-xs font-mono-custom">
                        <span class="text-gold font-bold">REFERÊNCIA</span>
                        <span class="text-gold">${s.lat.toFixed(2)}°N</span>
                    </div>
                    <div class="text-xs font-bold text-white">${s.name}</div>
                    <div class="text-xs text-red-300">${s.status}</div>
                    <div class="text-xs font-mono-custom text-blue-300">${s.water}</div>
                </div>
            `).join('');
        }

        function focusGazaSector(idx) {
            const s = GAZA_SECTORS_LIVE[idx];
            if (!s) return;
            switchTab('mapa');
            if (map) map.flyTo([s.lat, s.lon], 13);
            selectRegionDossier('gaza');
        }

        let tacticalCheckpointGroup = null;
        function syncTacticalBordersAndZones(manualClick = false) {
            if (!map || !overlayGroups.fronteiras) return;
            if (!tacticalCheckpointGroup) {
                tacticalCheckpointGroup = L.layerGroup().addTo(overlayGroups.fronteiras);
            }
            tacticalCheckpointGroup.clearLayers();

            const nowStr = new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
            const checkpoints = [
                { coords: [31.2208, 34.2706], name: "Passagem de Kerem Shalom", status: "Entrada de carga, sob inspeção militar israelense" },
                { coords: [31.2486, 34.2592], name: "Passagem de Rafah (Gaza–Egito)", status: "Passagem de pessoas entre Gaza e o Egito, sob restrição" },
                { coords: [31.558, 34.545], name: "Checkpoint de Erez (Beit Hanoun)", status: "Perímetro Militar Fechado (Norte de Gaza)" },
                { coords: [31.862, 35.228], name: "Checkpoint de Qalandiya (Ramallah–Al-Quds)", status: "Controle Biométrico e Filas de Retenção" },
                { coords: [31.874, 35.541], name: "Ponte Allenby / Al-Karama (Vale do Jordão)", status: "Controle de Fronteira sob Restrição Militar" }
            ];

            checkpoints.forEach(cp => {
                L.circleMarker(cp.coords, {
                    radius: 6,
                    color: '#f472b6',
                    fillColor: '#ef4444',
                    fillOpacity: 0.9
                }).bindPopup(`<b>${cp.name}</b><br>${cp.status}<br><span style="font-size:10px;color:#fbbf24;">Descrição de referência — não é status em tempo real.</span><br><a href="https://www.ochaopt.org/" target="_blank" rel="noopener noreferrer" style="font-size:10px;color:#a3e635;">Situação atual: OCHA oPt ↗</a>`).addTo(tacticalCheckpointGroup);
            });

            const syncBadge = document.getElementById('tactical-sync-badge');
            if (syncBadge) {
                syncBadge.textContent = `Checkpoints exibidos (referência fixa)`;
            }
            if (manualClick) {
                showToast('Checkpoints exibidos no mapa (descrição fixa; situação atual na OCHA).');
            }
        }


        // =====================================================================
        // CONTRA-CARTOGRAFIA DA NAKBA (3.10.0)
        // Aldeias palestinas despovoadas, a partir da Wikidata (CC0). O arquivo
        // data/nakba-aldeias.geojson (~146 KB, ~20 KB comprimido) só é baixado
        // quando a camada é ligada pela primeira vez e fica guardado na memória.
        // Só o que a Wikidata documenta: nome, subdistrito, população de 1945, links.
        // Pontos em canvas (um só <canvas> para 427 pontos, leve no celular).
        // =====================================================================
        const NK = {
            url: 'data/nakba-aldeias.geojson', timeout: 15000,
            data: null, meta: null, loading: null, on: false,
            layer: null, labels: null, renderer: null, markers: [],
            sub: '', labelsOn: false, labelZoom: 11, hits: [], selIdx: -1, drawRaf: 0, ctx: null
        };
        const NK_COR = { miolo: '#f8fafc', borda: '#111827', sel: '#f4c24f' };
        const NK_SITES = [['Zochrot', 'https://www.zochrot.org/'], ['Palestine Remembered', 'https://www.palestineremembered.com/']];
        const NK_ICON_SOM = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"><path fill="currentColor" d="M4 9v6h4l5 4V5L8 9H4zm12.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg>';

        function nkEl(id) { return document.getElementById(id); }
        // busca: ignora harakat, tatweel, variantes do alif (أ إ آ ٱ), ى/ي, ة/ه, hamza sobre و/ي e acentos latinos
        function nakbaNorm(t) {
            return String(t || '')
                .replace(/[\u064B-\u065F\u0670\u0640]/g, '')
                .replace(/[\u0622\u0623\u0625\u0671-\u0673]/g, '\u0627')
                .replace(/\u0649/g, '\u064A').replace(/\u0629/g, '\u0647').replace(/\u0624/g, '\u0648').replace(/\u0626/g, '\u064A')
                .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
                .toLowerCase()
                .replace(/[ʿʾ'’‘`´]/g, '')
                .replace(/[^a-z0-9\u0621-\u064A ]+/g, ' ')
                .replace(/\s+/g, ' ').trim();
        }
        function nakbaStr(v, n) { return typeof v === 'string' ? v.replace(/[\u0000-\u001f\u007f]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, n || 120) : ''; }
        function nakbaWikiUrl(u, lang) {
            u = nakbaStr(u, 500);
            return new RegExp('^https://' + lang + '\\.wikipedia\\.org/wiki/[^\\s"\'<>]+$').test(u) ? u : '';
        }
        function nakbaLatim(it) { return it.pt || it.en || ''; }
        function nakbaSemParen(t) { return String(t || '').replace(/\s*\([^)]*\)\s*$/, '').trim() || String(t || ''); }

        function nakbaLimpa(j) {
            const ruim = () => { const e = new Error('formato'); e.kind = 'json'; return e; };
            if (!j || j.type !== 'FeatureCollection' || !Array.isArray(j.features)) throw ruim();
            const items = [], vistos = new Set();
            j.features.forEach(f => {
                const p = f && f.properties, g = f && f.geometry;
                if (!p || typeof p !== 'object' || !g || g.type !== 'Point' || !Array.isArray(g.coordinates)) return;
                const lng = +g.coordinates[0], lat = +g.coordinates[1];
                if (!isFinite(lat) || !isFinite(lng) || lat < 29 || lat > 34 || lng < 34 || lng > 36.6) return;
                const ar = nakbaStr(p.ar, 90), en0 = nakbaStr(p.en, 100);
                if (!ar && !en0) return;   // 3.10.0: um item (Madahil) não tem rótulo árabe na Wikidata; fica com o nome em inglês
                const qid = typeof p.qid === 'string' && /^Q\d{1,12}$/.test(p.qid) ? p.qid : '';
                if (qid && vistos.has(qid)) return;
                if (qid) vistos.add(qid);
                const pop = (typeof p.pop1945 === 'number' || (typeof p.pop1945 === 'string' && /^\d+$/.test(p.pop1945))) && +p.pop1945 > 0 ? Math.round(+p.pop1945) : null;
                const it = {
                    i: items.length, lat, lng, qid, ar,
                    en: en0, pt: nakbaStr(p.pt, 100),
                    sub: nakbaStr(p.sub, 60), subAr: nakbaStr(p.sub_ar, 60), pop,
                    arwiki: nakbaWikiUrl(p.arwiki, 'ar'), enwiki: nakbaWikiUrl(p.enwiki, 'en'), ptwiki: nakbaWikiUrl(p.ptwiki, 'pt')
                };
                it.key = nakbaNorm([it.ar, it.en, it.pt].join(' '));
                items.push(it);
            });
            if (!items.length) throw ruim();
            const m = j.meta && typeof j.meta === 'object' ? j.meta : {};
            const num = v => (typeof v === 'number' && isFinite(v) && v >= 0) ? Math.round(v) : null;
            const meta = {
                fonte: nakbaStr(m.fonte, 300), populacao: nakbaStr(m.populacao, 300),
                consulta: typeof m.consulta === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(m.consulta) ? m.consulta : '',
                total: num(m.total_wikidata), comCoord: num(m.com_coordenadas),
                nota: nakbaStr(m.nota, 800), excluidos: nakbaStr(m.excluidos, 800)
            };
            return { items, meta };
        }

        function nakbaBaixar() {
            if (NK.data) return Promise.resolve(NK.data);
            if (NK.loading) return NK.loading;
            const p = (async () => {
                const ctl = new AbortController();
                const t = setTimeout(() => ctl.abort(), NK.timeout);
                try {
                    const v = typeof APP_VERSION === 'string' ? APP_VERSION.replace(/-.*/, '') : '';
                    const r = await fetch(NK.url + (v ? '?v=' + encodeURIComponent(v) : ''), { signal: ctl.signal });
                    if (!r.ok) { const e = new Error('http ' + r.status); e.status = r.status; throw e; }
                    const txt = await r.text();
                    let j;
                    try { j = JSON.parse(txt); } catch (x) { const e = new Error('json'); e.kind = 'json'; throw e; }
                    const d = nakbaLimpa(j);
                    NK.data = d.items; NK.meta = d.meta;
                    return NK.data;
                } finally { clearTimeout(t); }
            })();
            NK.loading = p;
            p.catch(() => {}).then(() => { if (NK.loading === p) NK.loading = null; });
            return p;
        }
        function nakbaErroTexto(er) {
            if (!navigator.onLine) return 'Sem internet agora. A camada precisa baixar a lista das aldeias uma vez; ligue de novo quando a conexão voltar.';
            if (er && er.name === 'AbortError') return 'A conexão está lenta: a lista das aldeias não chegou em ' + Math.round(NK.timeout / 1000) + ' segundos.';
            if (er && er.kind === 'json') return 'O arquivo das aldeias chegou com defeito. Tente de novo mais tarde.';
            if (er && er.status) return 'O servidor não entregou a lista das aldeias (erro ' + er.status + ').';
            return 'Não deu para baixar a lista das aldeias (falha de rede).';
        }
        function nakbaEstado(tipo, msg) {
            const el = nkEl('nk-state');
            if (!el) return;
            el.className = 'nk-state' + (tipo ? ' is-' + tipo : '');
            el.hidden = !tipo;
            el.innerHTML = !tipo ? '' : tipo === 'carregando'
                ? `<span class="nk-spin" aria-hidden="true"></span><span>${esc(msg)}</span>`
                : `<span>${esc(msg)}</span> <button type="button" class="nk-btn" onclick="nakbaTentar()">Tentar de novo</button>`;
            const panel = nkEl('nk-panel');
            if (panel) panel.setAttribute('aria-busy', String(tipo === 'carregando'));
        }
        function nakbaTentar() {
            const cb = nkEl('nk-toggle');
            if (cb) cb.checked = true;
            nakbaCamada(true);
        }

        function nakbaPassa(it) { return !NK.sub || (NK.sub === '__sem' ? !it.sub : it.sub === NK.sub); }
        function nakbaVisiveis() { return (NK.data || []).filter(nakbaPassa); }

        function nakbaMontar() {
            if (NK.layer || !map || !NK.data) return;
            if (!map.getPane('nkRotulos')) {
                const pane = map.createPane('nkRotulos');
                pane.style.zIndex = 450;
                pane.style.pointerEvents = 'none';
                pane.setAttribute('aria-hidden', 'true');
            }
            NK.renderer = L.canvas({ padding: 0.3, tolerance: 8 });
            NK.layer = L.layerGroup();
            NK.labels = L.layerGroup();
            const touch = !!(L.Browser && (L.Browser.mobile || L.Browser.touch && !L.Browser.pointer));
            NK.markers = NK.data.map(it => {
                const m = L.circleMarker([it.lat, it.lng], {
                    renderer: NK.renderer, radius: 5, weight: 1.6,
                    color: NK_COR.borda, fillColor: NK_COR.miolo, fillOpacity: 0.95, bubblingMouseEvents: false
                });
                m.bindPopup(() => nakbaFicha(it), { maxWidth: 300, minWidth: 230, className: 'nk-popup', autoPanPaddingTopLeft: [10, 10], autoPanPaddingBottomRight: [10, 24] });
                if (!touch) m.bindTooltip(() => `${it.ar ? `<span lang="ar" dir="rtl">${esc(nakbaSemParen(it.ar))}</span>` : ''}${nakbaLatim(it) ? ` <small>${esc(nakbaLatim(it))}</small>` : ''}`, { direction: 'top', offset: [0, -6], className: 'nk-tip', opacity: 1 });
                // com a ficha aberta, a legenda e os botões do canto escondem para não cobrir a ficha
                m.on('popupopen', () => { nakbaMarca(it.i); nakbaPalco(true); });
                m.on('popupclose', () => { if (NK.selIdx === it.i) { nakbaMarca(-1); nakbaPalco(false); } nakbaSomPara(); });
                return m;
            });
            nakbaFiltroOpcoes();
            nakbaPreencheMarcadores();
            const redesenha = () => { cancelAnimationFrame(NK.drawRaf); NK.drawRaf = requestAnimationFrame(nakbaRotulosDesenhar); };
            map.on('zoomend moveend resize', redesenha);
        }
        function nakbaPalco(on) {
            if (!map) return;
            const c = map.getContainer(), w = c.parentElement;
            c.classList.toggle('nk-ficha-on', on);
            if (w) w.classList.toggle('nk-ficha-on', on);
        }
        function nakbaPreencheMarcadores() {
            if (!NK.layer) return;
            NK.layer.clearLayers();
            nakbaVisiveis().forEach(it => NK.markers[it.i].addTo(NK.layer));
            nakbaContar();
        }
        function nakbaMarca(i) {
            if (NK.selIdx >= 0 && NK.markers[NK.selIdx]) NK.markers[NK.selIdx].setStyle({ fillColor: NK_COR.miolo, radius: 5 });
            NK.selIdx = i;
            if (i >= 0 && NK.markers[i]) { NK.markers[i].setStyle({ fillColor: NK_COR.sel, radius: 7 }); NK.markers[i].bringToFront(); }
        }
        function nakbaContar() {
            const el = nkEl('nk-count');
            if (!el || !NK.data) return;
            const n = nakbaVisiveis().length, t = NK.data.length;
            const qual = NK.sub === '__sem' ? ' (sem subdistrito na Wikidata)' : NK.sub ? ` (subdistrito de ${NK.sub})` : '';
            el.textContent = n === t ? `${t} aldeias no mapa` : `${n} de ${t} aldeias no mapa${qual}`;
        }

        async function nakbaCamada(on) {
            NK.on = !!on;
            const panel = nkEl('nk-panel'), leg = nkEl('nk-legend');
            if (panel) panel.hidden = !NK.on;
            if (leg) leg.hidden = !NK.on;
            if (!NK.on) {
                nakbaSomPara();
                if (map) {
                    if (NK.layer && map.hasLayer(NK.layer)) map.removeLayer(NK.layer);
                    if (NK.labels && map.hasLayer(NK.labels)) map.removeLayer(NK.labels);
                    if (NK.selIdx >= 0) map.closePopup();
                    nakbaPalco(false);
                }
                return;
            }
            if (!map) {
                nakbaEstado('carregando', 'Abrindo o mapa…');
                if (typeof L === 'undefined') {
                    try { await libLoad('leaflet'); } catch (e) { if (NK.on) nakbaEstado('erro', 'O mapa não carregou (sem internet?).'); return; }
                }
                try { initRealMap(); } catch (e) {}
                if (!map) { if (NK.on) nakbaEstado('erro', 'O mapa não abriu nesta página.'); return; }
            }
            if (!NK.data) {
                nakbaEstado('carregando', 'Baixando a lista das aldeias (cerca de 150 KB)…');
                try { await nakbaBaixar(); }
                catch (er) { if (NK.on && !NK.data) nakbaEstado(navigator.onLine ? 'erro' : 'offline', nakbaErroTexto(er)); return; }
                if (!NK.on) { nakbaEstado('', ''); return; }
            }
            nakbaEstado('', '');
            nakbaMontar();
            if (!map.hasLayer(NK.layer)) NK.layer.addTo(map);
            if (!map.hasLayer(NK.labels)) NK.labels.addTo(map);
            nakbaContar();
            nakbaRotulosDesenhar();
            nakbaSobreRender();
            const q = nkEl('nk-q');
            if (q) { q.disabled = false; if (q.value.trim()) nakbaBuscar(q.value); }
        }

        // ----- filtro por subdistrito -----
        function nakbaFiltroOpcoes() {
            const sel = nkEl('nk-sub');
            if (!sel || !NK.data) return;
            const cont = new Map();
            let sem = 0;
            NK.data.forEach(it => { if (it.sub) cont.set(it.sub, (cont.get(it.sub) || 0) + 1); else sem++; });
            const subs = [...cont.keys()].sort((a, b) => a.localeCompare(b, 'pt-BR'));
            sel.innerHTML = `<option value="">Todos os subdistritos (${NK.data.length})</option>`
                + subs.map(s => `<option value="${esc(s)}">${esc(s)} (${cont.get(s)})</option>`).join('')
                + (sem ? `<option value="__sem">Sem subdistrito na Wikidata (${sem})</option>` : '');
            sel.value = NK.sub;
            sel.disabled = false;
        }
        function nakbaFiltro(v, semEnquadrar) {
            NK.sub = typeof v === 'string' ? v : '';
            const sel = nkEl('nk-sub');
            if (sel && sel.value !== NK.sub) sel.value = NK.sub;
            if (NK.selIdx >= 0 && NK.data && !nakbaPassa(NK.data[NK.selIdx]) && map) map.closePopup();
            nakbaPreencheMarcadores();
            nakbaRotulosDesenhar();
            const vis = nakbaVisiveis();
            if (!semEnquadrar && map && vis.length) {
                const b = L.latLngBounds(vis.map(it => [it.lat, it.lng]));
                map.fitBounds(b, { padding: [28, 28], maxZoom: 12, animate: !motionOff() });
            }
        }

        // ----- nomes em árabe (rótulos fixos, só com zoom alto e sem encavalar) -----
        function nakbaRotulos(on) {
            NK.labelsOn = !!on;
            nakbaRotulosDesenhar();
        }
        function nakbaLarguraTexto(t) {
            try {
                if (!NK.ctx) NK.ctx = document.createElement('canvas').getContext('2d');
                const fam = (getComputedStyle(document.documentElement).getPropertyValue('--ar-font') || "'Amiri'").trim();
                NK.ctx.font = `700 15px ${fam}, serif`;
                return NK.ctx.measureText(t).width;
            } catch (e) { return t.length * 8; }
        }
        function nakbaRotulosDesenhar() {
            const hint = nkEl('nk-labels-hint');
            if (NK.labels) NK.labels.clearLayers();
            if (!NK.on || !NK.labelsOn || !map || !NK.data || !NK.labels) { if (hint) hint.textContent = ''; return; }
            if (map.getZoom() < NK.labelZoom) {
                if (hint) hint.textContent = 'Aproxime o mapa para ver os nomes fixos. Até lá, toque (ou passe o mouse) num ponto.';
                return;
            }
            const b = map.getBounds().pad(0.05), size = map.getSize(), placed = [];
            const vis = nakbaVisiveis().filter(it => it.ar && b.contains([it.lat, it.lng]));
            vis.sort((a, c) => (a.i === NK.selIdx ? -1 : c.i === NK.selIdx ? 1 : 0) || (c.pop || 0) - (a.pop || 0));
            let escondidos = 0;
            vis.forEach(it => {
                const nome = nakbaSemParen(it.ar);
                const p = map.latLngToContainerPoint([it.lat, it.lng]);
                const w = nakbaLarguraTexto(nome) + 16, h = 26;
                const r = { x1: p.x + 7, y1: p.y - h / 2, x2: p.x + 7 + w, y2: p.y + h / 2 };
                if (r.x2 < -40 || r.x1 > size.x + 40 || r.y2 < -20 || r.y1 > size.y + 20) return;
                if (placed.some(q => !(r.x2 + 3 < q.x1 || r.x1 > q.x2 + 3 || r.y2 + 2 < q.y1 || r.y1 > q.y2 + 2))) { escondidos++; return; }
                placed.push(r);
                L.marker([it.lat, it.lng], {
                    pane: 'nkRotulos', interactive: false, keyboard: false,
                    icon: L.divIcon({ className: 'nk-label', html: `<span lang="ar" dir="rtl">${esc(nome)}</span>`, iconSize: null, iconAnchor: [-7, 13] })
                }).addTo(NK.labels);
            });
            if (hint) hint.textContent = escondidos ? `${placed.length} nomes à vista; ${escondidos} ficam escondidos para não encavalar. Aproxime mais para ver todos.` : '';
        }

        // ----- busca -----
        function nakbaBuscar(q) {
            const box = nkEl('nk-res'), live = nkEl('nk-q-live');
            if (!box) return;
            const nq = nakbaNorm(q);
            if (!NK.data || nq.length < 2) { NK.hits = []; box.hidden = true; box.innerHTML = ''; if (live) live.textContent = ''; return; }
            const achados = [];
            NK.data.forEach(it => {
                const k = it.key, at = k.indexOf(nq);
                if (at < 0) return;
                achados.push([at === 0 || k[at - 1] === ' ' ? 0 : 1, at, it]);
            });
            achados.sort((a, c) => a[0] - c[0] || a[1] - c[1] || a[2].key.length - c[2].key.length);
            NK.hits = achados.slice(0, 8).map(a => a[2]);
            box.hidden = false;
            box.innerHTML = NK.hits.length
                ? NK.hits.map(it => `<li><button type="button" class="nk-hit" onclick="nakbaAbrir(${it.i}, true)">`
                    + `<span class="nk-hit-ar" lang="ar" dir="rtl">${esc(it.ar || '—')}</span>`
                    + `<span class="nk-hit-la">${esc(nakbaLatim(it) || 'sem nome em inglês')}${it.sub ? `<small>${esc(it.sub)}</small>` : ''}</span></button></li>`).join('')
                : '<li class="nk-res-msg">Nenhuma aldeia com esse nome nesta camada. Tente outra grafia (ex.: Deir Yassin ou <span lang="ar" dir="rtl">دير ياسين</span>).</li>';
            if (live) live.textContent = NK.hits.length ? `${achados.length > 8 ? 'Mais de 8' : achados.length} ${achados.length === 1 ? 'aldeia encontrada' : 'aldeias encontradas'}. Use a seta para baixo para escolher.` : 'Nenhuma aldeia encontrada.';
        }
        function nakbaBuscaTecla(e) {
            const box = nkEl('nk-res');
            if (e.key === 'ArrowDown') { const b = box && box.querySelector('.nk-hit'); if (b) { e.preventDefault(); b.focus(); } }
            else if (e.key === 'Enter') { if (NK.hits[0]) { e.preventDefault(); nakbaAbrir(NK.hits[0].i, true); } }
            else if (e.key === 'Escape') { if (box) box.hidden = true; }
        }
        function nakbaListaTecla(e) {
            const bs = [...document.querySelectorAll('#nk-res .nk-hit')], i = bs.indexOf(document.activeElement);
            if (i < 0) return;
            if (e.key === 'ArrowDown') { e.preventDefault(); (bs[i + 1] || bs[i]).focus(); }
            else if (e.key === 'ArrowUp') { e.preventDefault(); if (i === 0) nkEl('nk-q').focus(); else bs[i - 1].focus(); }
            else if (e.key === 'Escape') { e.preventDefault(); nkEl('nk-res').hidden = true; nkEl('nk-q').focus(); }
        }
        function nakbaAbrir(i, foco) {
            const it = NK.data && NK.data[i];
            if (!it || !map || !NK.markers[i]) return;
            if (!nakbaPassa(it)) nakbaFiltro('', true);
            const box = nkEl('nk-res');
            if (box) box.hidden = true;
            const m = NK.markers[i];
            const z = Math.max(map.getZoom(), 13);
            let feito = false;
            const abre = () => {
                if (feito) return; feito = true;
                m.openPopup();
                if (foco) {
                    const f = m.getPopup() && m.getPopup().getElement() && m.getPopup().getElement().querySelector('.nk-ficha');
                    if (f) try { f.focus({ preventScroll: true }); } catch (x) { f.focus(); }
                }
            };
            const mapEl = map.getContainer(), rc = mapEl.getBoundingClientRect();
            if (rc.top < 0 || rc.bottom > (window.innerHeight || 800)) mapEl.scrollIntoView({ block: 'center', behavior: motionOff() ? 'auto' : 'smooth' });
            if (motionOff()) { map.setView([it.lat, it.lng], z, { animate: false }); abre(); }
            else { map.once('moveend', abre); map.flyTo([it.lat, it.lng], z, { duration: 0.9 }); setTimeout(abre, 1600); }
        }

        // ----- ficha da aldeia -----
        // Pessoas que o site já apresenta e que têm ligação documentada com uma aldeia da camada
        const NK_PESSOAS = {
            Q2914542: { id: 'darwish', n: 'Mahmoud Darwish', dossie: 'birwa',
                txt: 'Mahmoud Darwish nasceu aqui em 1941. Em 1948 a família fugiu para o Líbano; voltou no ano seguinte e foi registrada como "presente-ausente": vivendo no país, mas sem direito às terras da aldeia, que foi destruída.' }
        };
        function nakbaVerPessoa(id) {
            switchTab('filosofia');
            setTimeout(() => {
                if (typeof thPick === 'function') thPick(id);
                const b = document.getElementById('th-panel');
                if (b) b.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'center' });
            }, 350);
        }
        function nakbaVerDossie(k) {
            if (map) map.closePopup();
            if (typeof selectRegionDossier === 'function') selectRegionDossier(k);
        }
        // abre o Atlas com a camada ligada e a ficha de uma aldeia (usado pelo Pensamento)
        function nakbaIrQid(qid) {
            switchTab('mapa');
            setTimeout(async () => {
                const t = nkEl('nk-toggle');
                if (t && !t.checked) { t.checked = true; await nakbaCamada(true); }
                else if (!NK.data) await nakbaCamada(true);
                const i = (NK.data || []).findIndex(x => x.qid === qid);
                if (i >= 0) nakbaAbrir(i, true);
            }, 450);
        }
        function nakbaFicha(it) {
            const nomeLa = nakbaLatim(it);
            const quem = nomeLa || nakbaSemParen(it.ar);
            const titulo = it.ar ? `<h3 class="nk-f-ar" lang="ar" dir="rtl">${esc(it.ar)}</h3>` : `<h3 class="nk-f-ar is-latim" lang="en">${esc(nomeLa)}</h3>`;
            const lk = (href, txt, lang) => `<a href="${safeUrl(href)}" target="_blank" rel="noopener noreferrer"${lang ? ` hreflang="${lang}"` : ''}>${txt}<span class="nk-sr"> (abre em nova aba)</span></a>`;
            const links = [];
            if (it.arwiki) links.push(lk(it.arwiki, 'Wikipédia (ar)', 'ar'));
            if (it.enwiki) links.push(lk(it.enwiki, 'Wikipedia (en)', 'en'));
            if (it.ptwiki) links.push(lk(it.ptwiki, 'Wikipédia (pt)', 'pt'));
            if (it.qid) links.push(lk('https://www.wikidata.org/wiki/' + it.qid, 'Wikidata', ''));
            return `<article class="nk-ficha" tabindex="-1" aria-label="Aldeia ${esc(quem)}">
                <p class="nk-f-kind">Aldeia palestina despovoada · Nakba</p>
                <div class="nk-f-top">
                    ${titulo}
                    <button type="button" class="nk-aud" onclick="nakbaOuvir(${it.i}, this)" aria-label="Ouvir a pronúncia de ${esc(quem)}" title="Ouvir a pronúncia">${NK_ICON_SOM}</button>
                </div>
                ${!it.ar ? '<p class="nk-f-en is-vazio">Sem nome em árabe na Wikidata</p>' : it.en ? `<p class="nk-f-en" lang="en">${esc(it.en)}</p>` : '<p class="nk-f-en is-vazio">Sem nome em inglês na Wikidata</p>'}
                ${it.pt && it.pt !== it.en ? `<p class="nk-f-pt">Em português: ${esc(it.pt)}</p>` : ''}
                <dl class="nk-f-dados">
                    ${it.sub || it.subAr ? `<div><dt>Subdistrito (Mandato Britânico)</dt><dd>${esc(it.sub || '')}${it.sub && it.subAr ? ' · ' : ''}${it.subAr ? `<span lang="ar" dir="rtl">${esc(it.subAr)}</span>` : ''}</dd></div>` : ''}
                    ${it.pop ? `<div><dt>População em 1945</dt><dd>${it.pop.toLocaleString('pt-BR')} habitantes <small>(Village Statistics 1945)</small></dd></div>` : ''}
                    <div><dt>Coordenadas (Wikidata)</dt><dd>${it.lat.toFixed(4).replace('.', ',')}° N, ${it.lng.toFixed(4).replace('.', ',')}° L</dd></div>
                </dl>
                ${NK_PESSOAS[it.qid] ? `<div class="nk-f-gente"><p><b>Na literatura</b> ${esc(NK_PESSOAS[it.qid].txt)}</p><div class="nk-f-links"><button type="button" onclick="nakbaVerPessoa('${NK_PESSOAS[it.qid].id}')">Ver ${esc(NK_PESSOAS[it.qid].n)} no Pensamento</button>${NK_PESSOAS[it.qid].dossie ? `<button type="button" onclick="nakbaVerDossie('${NK_PESSOAS[it.qid].dossie}')">Dossiê Al-Birwa &amp; Haifa</button>` : ''}</div></div>` : ''}
                ${links.length ? `<div class="nk-f-links">${links.join('')}</div>` : ''}
                <button type="button" class="nk-f-grim" onclick="nakbaGrim(${it.i}, this)">Guardar no grimório</button>
            </article>`;
        }

        // ----- pronúncia: o mesmo caminho da Cozinha, que nunca abre página -----
        // gravação do site -> voz árabe do aparelho -> voz online -> nome latino com a voz do aparelho
        const NK_SOM = { btn: null, tok: 0, a: null };
        function nakbaSomPara() {
            NK_SOM.tok++;
            if (NK_SOM.a) { try { NK_SOM.a.pause(); } catch (x) {} NK_SOM.a = null; }
            if (typeof audioStop === 'function') { try { audioStop(); } catch (x) {} }
            try { if ('speechSynthesis' in window && NK_SOM.btn) speechSynthesis.cancel(); } catch (x) {}
            if (NK_SOM.btn) { NK_SOM.btn.classList.remove('is-play'); NK_SOM.btn = null; }
        }
        function nakbaVozAr() {
            try {
                if (typeof langVoice === 'function') { const v = langVoice(); if (v) return v; }
                return ('speechSynthesis' in window) ? (speechSynthesis.getVoices() || []).find(v => /^ar/i.test(v.lang)) || null : null;
            } catch (x) { return null; }
        }
        function nakbaOuvir(i, btn) {
            const it = NK.data && NK.data[i];
            const tocando = btn && NK_SOM.btn === btn;
            nakbaSomPara();
            if (tocando || !it) return;
            const tok = NK_SOM.tok, ar = nakbaSemParen(it.ar);
            NK_SOM.btn = btn || null;
            if (btn) btn.classList.add('is-play');
            const fim = () => { if (tok === NK_SOM.tok && NK_SOM.btn) { NK_SOM.btn.classList.remove('is-play'); NK_SOM.btn = null; } };
            const latim = () => {
                if (tok !== NK_SOM.tok) return;
                const t = nakbaLatim(it).replace(/[ʿʾ'’]/g, '');
                if (!t || !('speechSynthesis' in window)) { showToast(t ? 'Este aparelho não tem voz para tocar a pronúncia.' : 'Sem voz árabe neste aparelho e sem nome latino para ler.'); fim(); return; }
                const vs = speechSynthesis.getVoices() || [];
                const u = new SpeechSynthesisUtterance(t);
                const v = vs.find(x => /^pt[-_]BR/i.test(x.lang)) || vs.find(x => /^pt/i.test(x.lang)) || null;
                if (v) { u.voice = v; u.lang = v.lang; } else u.lang = 'pt-BR';
                u.rate = .85; u.onend = fim; u.onerror = fim;
                try { speechSynthesis.speak(u); } catch (x) { fim(); }
                showToast(ar ? 'Sem voz árabe neste aparelho: lendo o nome em letras latinas.' : 'Sem nome árabe na Wikidata: lendo o nome em letras latinas.');
            };
            const voz = () => {
                if (tok !== NK_SOM.tok) return;
                const v = nakbaVozAr();
                if (v && 'speechSynthesis' in window) {
                    const u = new SpeechSynthesisUtterance(ar);
                    u.voice = v; u.lang = v.lang || 'ar';
                    u.rate = typeof langRate === 'function' ? langRate() : .8;
                    u.onend = fim; u.onerror = fim;
                    try { speechSynthesis.speak(u); } catch (x) { fim(); }
                    return;
                }
                try {
                    const a = new Audio('https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=ar&q=' + encodeURIComponent(ar.slice(0, 120)));
                    NK_SOM.a = a;
                    let ok = false;
                    const falhou = () => { if (ok || tok !== NK_SOM.tok) return; ok = true; NK_SOM.a = null; latim(); };
                    a.addEventListener('ended', () => { ok = true; fim(); }, { once: true });
                    a.addEventListener('error', falhou, { once: true });
                    const lim = setTimeout(() => { if (a.paused || a.readyState < 2) { try { a.pause(); } catch (x) {} falhou(); } }, 4000);
                    a.addEventListener('playing', () => { ok = true; clearTimeout(lim); }, { once: true });
                    const p = a.play();
                    if (p && p.catch) p.catch(falhou);
                } catch (x) { latim(); }
            };
            if (!ar) { latim(); return; }
            const f = typeof audioFile === 'function' ? audioFile(ar) : null;
            if (f && typeof AUDIO_BASE === 'string') {
                const a = new Audio(AUDIO_BASE + f + '.mp3');
                NK_SOM.a = a;
                let caiu = false;
                const cai = () => { if (caiu || tok !== NK_SOM.tok) return; caiu = true; NK_SOM.a = null; voz(); };
                a.addEventListener('error', cai, { once: true });
                a.addEventListener('ended', fim, { once: true });
                const p = a.play();
                if (p && p.catch) p.catch(er => { if (er && er.name === 'NotAllowedError') { showToast('Toque de novo para liberar o som.'); fim(); } else cai(); });
            } else voz();
        }

        // ----- grimório: ficha nova "=== Aldeia: ... ===" -----
        function nakbaLinha(t) { return String(t || '').replace(/\s+/g, ' ').replace(/={3,}/g, '=').trim(); }
        function nakbaTag(t) { return String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, ''); }
        function nakbaGrim(i, btn) {
            const it = NK.data && NK.data[i];
            if (!it) return;
            const n = document.getElementById('grimoire-notes');
            if (!n || typeof saveGrimoireNotes !== 'function') { showToast('O grimório não abriu nesta página.'); return; }
            if (typeof GRIM !== 'undefined' && !GRIM.loaded && typeof initGrimoireNotes === 'function') { try { initGrimoireNotes(); } catch (x) {} }
            const la = nakbaLatim(it);
            const titulo = `=== Aldeia: ${nakbaLinha(la || it.ar)}${la && it.ar ? ' (' + nakbaLinha(it.ar) + ')' : ''} ===`;
            const marca = () => { if (btn) { btn.textContent = 'Guardada no grimório'; btn.classList.add('is-ok'); } };
            if (n.value.includes(titulo)) { showToast('Esta aldeia já está no grimório.'); marca(); return; }
            const fontes = [it.qid ? `Wikidata ${it.qid}: https://www.wikidata.org/wiki/${it.qid}` : '', it.arwiki ? `Wikipédia (ar): ${it.arwiki}` : '', it.enwiki ? `Wikipedia (en): ${it.enwiki}` : '', it.ptwiki ? `Wikipédia (pt): ${it.ptwiki}` : ''].filter(Boolean);
            const tag = nakbaTag(it.sub);
            n.value += `\n\n${titulo}\n`
                + `• Aldeia palestina despovoada (Nakba), segundo a Wikidata\n`
                + (it.sub || it.subAr ? `• Subdistrito (Mandato Britânico): ${nakbaLinha([it.sub, it.subAr].filter(Boolean).join(' · '))}\n` : '')
                + (it.pop ? `• População em 1945: ${it.pop.toLocaleString('pt-BR')} (Village Statistics 1945, via Wikidata)\n` : '')
                + `• Coordenadas (Wikidata): ${it.lat.toFixed(4)}, ${it.lng.toFixed(4)}\n`
                + (fontes.length ? `• Fontes:\n${fontes.map(f => '  ◦ ' + nakbaLinha(f)).join('\n')}\n` : '')
                + `• Minha leitura: \n#nakba${tag ? ' #' + tag : ''}\n`;
            saveGrimoireNotes();
            showToast('Aldeia guardada no grimório, como uma ficha nova.');
            marca();
        }

        // ----- painel "Sobre esta camada" -----
        function nakbaSobre(forcar) {
            const btn = nkEl('nk-about-btn'), box = nkEl('nk-about');
            if (!btn || !box) return;
            const abrir = typeof forcar === 'boolean' ? forcar : box.hidden;
            nakbaSobreRender();
            box.hidden = !abrir;
            btn.setAttribute('aria-expanded', String(abrir));
            btn.textContent = abrir ? 'Fechar o “Sobre”' : 'Sobre esta camada';
        }
        function nakbaSobreRender() {
            const box = nkEl('nk-about');
            if (!box) return;
            const m = NK.meta || {};
            const data = m.consulta ? m.consulta.split('-').reverse().join('/') : '';
            const semCoord = m.total != null && m.comCoord != null && m.total >= m.comCoord ? m.total - m.comCoord : null;
            box.innerHTML = `
                <h4>De onde vêm os dados</h4>
                <p>${m.fonte ? esc(m.fonte.replace(/([^.!?])$/, '$1.')) : 'Wikidata (CC0, domínio público).'}${data ? ` Consulta feita em ${esc(data)}.` : ''}</p>
                ${m.total != null && m.comCoord != null ? `<p>A Wikidata tinha ${m.total} itens nessa classe; os ${m.comCoord} que têm coordenadas estão no mapa${semCoord ? ` (${semCoord} ficaram de fora por não ter coordenadas)` : ''}.</p>` : ''}
                ${m.populacao ? `<p>População de 1945: ${esc(m.populacao)}. Aparece só quando a Wikidata traz o número.</p>` : ''}
                <h4>Por que a contagem varia</h4>
                <p>Cada levantamento usa critérios próprios sobre o que conta como aldeia e que período considerar. Contagens citadas: 418 (Walid Khalidi, <i>All That Remains</i>, 1992), cerca de 400 (Benny Morris) e cerca de 500 (Zochrot). Aqui estão os itens da Wikidata com coordenadas, não uma lista oficial.</p>
                ${m.excluidos ? `<h4>O que foi tirado</h4><p>${esc(m.excluidos)}</p>` : ''}
                <h4>Cuidado com os detalhes</h4>
                <p>Coordenadas e grafias vêm de fontes variadas: o ponto pode não marcar o lugar exato e a mesma aldeia aparece escrita de jeitos diferentes. Para pesquisa, confira na fonte de cada ficha.</p>
                <h4>Na literatura</h4>
                <p>A perda das aldeias atravessa a literatura palestina. Mahmoud Darwish nasceu em Al-Birwa, que está no mapa; Ghassan Kanafani nasceu em Acre e, em <i>Retorno a Haifa</i> (1969), conta a visita de um casal à casa que perdeu em 1948. <button type="button" class="nk-inline" onclick="nakbaIrQid('Q2914542')">Abrir Al-Birwa</button> <button type="button" class="nk-inline" onclick="nakbaVerPessoa('kanafani')">Ver Kanafani no Pensamento</button></p>
                <h4>Para ler mais</h4>
                <p>${NK_SITES.map(([n, u]) => `<a href="${safeUrl(u)}" target="_blank" rel="noopener noreferrer">${esc(n)}<span class="nk-sr"> (abre em nova aba)</span></a>`).join(' · ')}. Os dados deste mapa não vêm desses sites.</p>`;
        }
