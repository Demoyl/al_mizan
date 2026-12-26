// Al-Mizan: mapa térmico, estações ao vivo e El Niño.
// Parte 5 de 18. As partes carregam em ordem pelo index.html e dividem as mesmas variáveis globais.
        // =====================================================================
        // 9. MAPA TÉRMICO GEOGRÁFICO REAL & MONITORAMENTO ISOLADO DO EL NIÑO
        // =====================================================================
        let liveStationsData = [
            { name: "Cidade de Gaza & Costa", lat: 31.50, lon: 34.46, zoom: 11, elev: "Altitude: +15m (Costa)", live: false, temp: 15.6, surface: null, rad: 0, hum: 92, wind: 5.2, note: "Planície Costeira / Aquífero Salinizado", desc: "A perda da maior parte das árvores e lavouras e o acúmulo de escombros aumentam a retenção de calor de dia (ilha de calor urbana), enquanto à noite a umidade marítima condensa sobre os acampamentos de lonas em Al-Mawasi e Khan Younis." },
            { name: "Ramallah & Montanhas (Cisjordânia)", lat: 31.90, lon: 35.20, zoom: 10, elev: "Altitude: +880m (Cordilheira)", live: false, temp: 14.8, surface: null, rad: 0, hum: 54, wind: 8.5, note: "Cordilheira Calcária (+880m)", desc: "Por estar a quase 900 metros de altitude no topo da cadeia calcária, o ar em Ramallah, Nablus e Hebron é mais frio e úmido no inverno, funcionando como a caixa d'água natural que abastece o Aquífero da Montanha." },
            { name: "Jericó & Fossa do Mar Morto", lat: 31.86, lon: 35.46, zoom: 10, elev: "Altitude: -258m a -440m (Fossa)", live: false, temp: 21.4, surface: null, rad: 0, hum: 41, wind: 4.9, note: "Fossa Tectônica (-258m)", desc: "Ponto continental mais baixo da Terra. Quando o ar desce das montanhas de Jerusalém (+800m) para o Vale do Jordão (-440m), a pressão atmosférica aumenta e comprime o ar, aquecendo Jericó em +6°C a +10°C acima das cidades vizinhas!" },
            { name: "Haifa, Acre & Galileia", lat: 32.82, lon: 34.99, zoom: 10, elev: "Altitude: 0m a +546m (Carmelo)", live: false, temp: 17.9, surface: null, rad: 0, hum: 83, wind: 5.4, note: "Litoral Norte / Monte Carmelo", desc: "Litoral norte banhado pelas águas da Bacia do Levante (o Mediterrâneo Oriental vem aquecendo mais rápido que a média dos oceanos), combinando brisa marítima úmida com o relevo florestal do Monte Carmelo e as colinas de Al-Birwa." },
            { name: "Deserto do Naqab (Beersheba)", lat: 31.25, lon: 34.79, zoom: 9, elev: "Altitude: +280m (Deserto)", live: false, temp: 13.5, surface: null, rad: 0, hum: 80, wind: 6.6, note: "Semiárido / borda do deserto", desc: "Beersheba fica na borda do cinturão de desertos do Saara e da Arábia. Chove pouco (cerca de 200 mm por ano), a vegetação é rala e o céu costuma ficar limpo: o solo esquenta muito de dia e perde calor rápido à noite. É diferente do Deserto da Judeia, seco porque a serra barra a chuva." }
        ];
        // 3.4.3: sem conexão, usa a última leitura real guardada neste navegador (com data e hora),
        // em vez dos valores de exemplo. Os valores de exemplo só aparecem se nunca houve leitura real aqui.
        {
            try {
                const c = JSON.parse(SafeStorage.get('almizan_last_weather_v1') || 'null');
                if (c && typeof c.at === 'number' && Array.isArray(c.st)) {
                    liveStationsData = liveStationsData.map((s, i) => {
                        const r = c.st[i];
                        if (!r || typeof r.temp !== 'number') return s;
                        return { ...s, temp: r.temp, surface: (typeof r.surface === 'number') ? r.surface : null, rad: typeof r.rad === 'number' ? r.rad : s.rad, hum: typeof r.hum === 'number' ? r.hum : s.hum, wind: typeof r.wind === 'number' ? r.wind : s.wind, cached: true, fetchedAt: fmtStamp ? fmtStamp(c.at) : '' };
                    });
                }
            } catch (e) {}
        }
        // 4.0.0: número só com leitura de verdade (ao vivo ou guardada); sem ela, a tela diz "sem leitura"
        const wxOk = s => !!(s && (s.live || s.cached)), wxT = s => (wxOk(s) ? `${s.temp}°C` : 'sem leitura');
        function weatherBadgeText(s, short) {
            if (s.live) return `Open-Meteo ${s.fetchedAt}`;
            if (s.cached) return short ? `última leitura ${s.fetchedAt}` : `última leitura real (Open-Meteo, ${s.fetchedAt})`;
            return short ? 'sem leitura' : 'sem leitura (sem conexão)';
        }
        let currentThermalTargetIdx = 0;
        let thermalMap = null;
        let thermalZonesLayerGroup = null;
        let thermalNasaOverlay = null;
        let nasaOverlayVisible = false;

        function getTempHexColor(t) {
            if (t < 15) return '#2563eb';
            if (t < 20) return '#38bdf8';
            if (t < 25) return '#a3e635';
            if (t < 30) return '#f59e0b';
            return '#ef4444';
        }

        function initThermalSectorMap() {
            const container = document.getElementById('thermal-sector-map');
            if (!container) return;
            if (typeof L === 'undefined') {
                libLoad('leaflet').then(() => { if (!thermalMap) { initThermalSectorMap(); if (thermalMap) thermalMap.invalidateSize(); } })
                    .catch(() => { if (!thermalMap) libFailBox(container, 'o mapa'); });
                return;
            }
            if (thermalMap) {
                thermalMap.invalidateSize();
                renderThermalMapZones();
                return;
            }

            thermalMap = L.map('thermal-sector-map', {
                center: [31.95, 34.95],
                zoom: 8,
                zoomControl: true
            });
            setTimeout(() => thermalMap && thermalMap.fitBounds(liveStationsData.map(s => [s.lat, s.lon]), { padding: [40, 40] }), 150);

            const satBase = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
                maxZoom: 18,
                attribution: 'Esri Satellite'
            });
            const satLabels = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}', {
                maxZoom: 18
            });
            satBase.addTo(thermalMap);
            satLabels.addTo(thermalMap);

            const nasaDate = getLiveNasaGibsDateString();
            thermalNasaOverlay = L.tileLayer(`https://gibs.earthdata.nasa.gov/wmts/epsg3857/best/MODIS_Terra_Land_Surface_Temp_Day/default/${nasaDate}/GoogleMapsCompatible_Level7/{z}/{y}/{x}.png`, {
                maxZoom: 18,
                maxNativeZoom: 7,
                opacity: 0.65,
                attribution: `NASA MODIS Thermal (${nasaDate})`
            });

            thermalZonesLayerGroup = L.layerGroup().addTo(thermalMap);
            mapxEnhance(thermalMap);
            renderThermalMapZones();
        }

        function renderThermalMapZones() {
            if (!thermalMap || !thermalZonesLayerGroup) return;
            thermalZonesLayerGroup.clearLayers();

            const gazaTemp = wxT(liveStationsData[0]);
            L.circle([31.52, 34.47], {
                radius: 7500,
                color: '#ef4444',
                weight: 2,
                fillColor: '#f59e0b',
                fillOpacity: 0.42
            }).bindPopup(`<b>Ilha de Calor Urbana (Norte de Gaza & Cidade de Gaza):</b><br>Ar: ${gazaTemp} | Solo/superfície: ${fmtT(liveStationsData[0] && liveStationsData[0].surface)}<br>Perda de grande parte das áreas verdes e retenção térmica no concreto demolido.`).addTo(thermalZonesLayerGroup);

            L.circle([31.34, 34.28], {
                radius: 7000,
                color: '#f472b6',
                weight: 2,
                fillColor: '#38bdf8',
                fillOpacity: 0.38
            }).bindPopup(`<b>Zona Costeira de Al-Mawasi & Khan Younis:</b><br>Alta umidade marítima${wxOk(liveStationsData[0]) ? ` (${liveStationsData[0].hum}%)` : ''} sobre tendas improvisadas nas dunas costeiras e poços salinizados.`).addTo(thermalZonesLayerGroup);

            liveStationsData.forEach((s, idx) => {
                const col = wxOk(s) ? getTempHexColor(s.temp) : '#94a3b8';
                L.circle([s.lat, s.lon], {
                    radius: 15000,
                    color: col,
                    weight: 2,
                    fillColor: col,
                    fillOpacity: 0.25
                }).on('click', () => changeThermalCameraTarget(idx)).addTo(thermalZonesLayerGroup);

                const badgeHtml = `
                    <div style="background:rgba(14,6,26,0.92);border:2px solid ${col};color:#fff;padding:3px 8px;border-radius:8px;font-family:'IBM Plex Sans Arabic',sans-serif;font-size:11px;font-weight:600;white-space:nowrap;box-shadow:0 3px 12px rgba(0,0,0,0.7);">
                        <span style="color:${col};">● ${wxT(s)}</span> ${['Gaza', 'Ramallah', 'Jericó', 'Haifa', 'Naqab'][idx] || s.name.split(' ')[0]}
                    </div>`;
                const left = idx === 1;
                const icon = L.divIcon({ className: '', html: `<div style="display:inline-block;transform:translate(${left ? 'calc(-100% - 14px)' : '14px'},-50%)">${badgeHtml}</div>`, iconSize: null });
                L.marker([s.lat, s.lon], { icon })
                    .on('click', () => changeThermalCameraTarget(idx))
                    .addTo(thermalZonesLayerGroup);
            });
        }

        function toggleThermalSatelliteLayer() {
            if (!thermalMap) return;
            nasaOverlayVisible = !nasaOverlayVisible;
            if (nasaOverlayVisible) { heatAttach(thermalMap); showToast('Mapa de calor ao vivo ligado.'); }
            else { heatDetach(thermalMap); showToast('Mapa de calor desligado.'); }
            const b = document.getElementById('btn-toggle-nasa-layer');
            if (b) b.textContent = nasaOverlayVisible ? 'Desligar mapa de calor' : 'Ligar mapa de calor ao vivo';
        }

        function resetThermalMapOverview() {
            if (!thermalMap) return;
            thermalMap.flyTo([31.75, 34.90], 8);
            showToast("Visão geral das zonas climáticas do Levante.");
        }

        async function fetchLiveLevanteWeather() {
            const grid = document.getElementById('weather-stations-grid');
            try {
                const updated = await Promise.all(liveStationsData.map(async s => {
                    const url = `https://api.open-meteo.com/v1/forecast?latitude=${s.lat}&longitude=${s.lon}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,surface_temperature,shortwave_radiation`;
                    const r = await fetch(url);
                    const j = await r.json();
                    const cur = j.current || {};
                    const t2m = cur.temperature_2m !== undefined ? cur.temperature_2m : s.temp;
                    const rad = cur.shortwave_radiation !== undefined ? cur.shortwave_radiation : s.rad;
                    const tSurf = (cur.surface_temperature !== undefined && cur.surface_temperature !== null) ? cur.surface_temperature : null;
                    const isLive = cur.temperature_2m !== undefined;
                    return {
                        ...s,
                        live: isLive || s.live,
                        cached: isLive ? false : s.cached,
                        fetchedAt: isLive ? hhmm() : s.fetchedAt,
                        temp: t2m,
                        surface: tSurf,
                        rad: rad,
                        hum: cur.relative_humidity_2m !== undefined ? cur.relative_humidity_2m : s.hum,
                        wind: cur.wind_speed_10m !== undefined ? cur.wind_speed_10m : s.wind
                    };
                }));
                liveStationsData = updated;
                if (updated.some(s => s.live)) {
                    SafeStorage.set('almizan_last_weather_v1', JSON.stringify({ at: Date.now(), st: updated.map(s => s.live ? { temp: s.temp, surface: s.surface, rad: s.rad, hum: s.hum, wind: s.wind } : null) }));
                }

                const gazaBadge = document.getElementById('live-gaza-temp');
                if (gazaBadge && liveStationsData[0]) {
                    const g0 = liveStationsData[0];
                    gazaBadge.textContent = g0.live ? `Gaza agora: ${g0.temp}°C (${g0.fetchedAt})` : g0.cached ? `Gaza: ${g0.temp}°C na última leitura (${g0.fetchedAt})` : 'Gaza: sem conexão';
                }
                markGlobalSync();
            } catch (e) {}
            renderHoje();

            if (grid) {
                grid.innerHTML = liveStationsData.map((s, idx) => {
                    const col = wxOk(s) ? getTempHexColor(s.temp) : '#94a3b8';
                    const isSelected = idx === currentThermalTargetIdx;
                    return `
                        <div onclick="changeThermalCameraTarget(${idx})" class="witch-panel p-3 space-y-1 cursor-pointer transition-all ${isSelected ? 'border-2 border-green-400' : 'hover:border-purple-400'}">
                            <div class="flex items-center justify-between">
                                <span class="text-xs font-mono-custom text-acid font-bold">${s.name}</span>
                                <span class="w-2.5 h-2.5 rounded-full inline-block" style="background:${col};"></span>
                            </div>
                            <div class="text-2xl font-witch font-bold text-white">${wxT(s)}</div>
                            <div class="text-xs font-mono-custom text-red-300">Solo: ${fmtT(s.surface)}</div>
                            <div class="text-xs font-mono-custom text-blue-300">${wxOk(s) ? `${s.hum}% | ${s.wind} km/h` : ''}</div>
                            <div class="text-xs text-purple-300 pt-1">${s.note}</div>
                            <div><span class="data-badge ${s.live ? 'db-real' : 'db-ref'}">${weatherBadgeText(s, false)}</span></div>
                        </div>
                    `;
                }).join('');
            }
            updateThermalSidebarMetrics();
            renderThermalMapZones();
        }

        function changeThermalCameraTarget(idx) {
            currentThermalTargetIdx = parseInt(idx, 10) || 0;
            const s = liveStationsData[currentThermalTargetIdx] || liveStationsData[0];
            updateThermalSidebarMetrics();
            if (thermalMap && s) {
                thermalMap.flyTo([s.lat, s.lon], s.zoom || 10);
            }
            fetchLiveLevanteWeather();
        }

        function changeThermalPalette(pal) {
            showToast(`Escala térmica ajustada: ${pal}`);
        }

        function updateThermalSidebarMetrics() {
            const s = liveStationsData[currentThermalTargetIdx] || liveStationsData[0];
            if (!s) return;
            const titleEl = document.getElementById('thermal-station-title');
            if (titleEl) titleEl.textContent = s.name;
            const subEl = document.getElementById('thermal-station-sub');
            if (subEl) subEl.textContent = s.note;
            const elevEl = document.getElementById('thermal-elevation-badge');
            if (elevEl) elevEl.textContent = s.elev || 'Altitude: 0m';

            document.getElementById('th-metric-temp').textContent = wxT(s);
            document.getElementById('th-metric-surface').textContent = fmtT(s.surface);
            const lb = document.getElementById('thermal-live-badge');
            if (lb) { lb.className = 'data-badge ' + (s.live ? 'db-real' : 'db-ref'); lb.textContent = weatherBadgeText(s, true); }
            const isDay = s.rad > 10;
            document.getElementById('th-metric-rad').textContent = !wxOk(s) ? 'sem leitura' : isDay ? `${s.rad} W/m² (Dia Solar)` : `${s.rad} W/m² (Noite no Levante)`;
            document.getElementById('th-metric-hum').textContent = wxOk(s) ? `${s.hum}% | ${s.wind} km/h` : 'sem leitura';
            document.getElementById('thermal-station-desc').textContent = s.desc;

            const timeInd = document.getElementById('thermal-time-indicator');
            if (timeInd && !wxOk(s)) timeInd.textContent = 'Sem internet e sem leitura guardada. Os números aparecem quando a conexão voltar.';
            else if (timeInd) {
                timeInd.textContent = isDay ? "Período Diurno na Palestina (Aquecimento Solar Ativo)" : "Período Noturno na Palestina (Resfriamento Radiativo)";
            }
        }

        function saveCurrentClimateToGrimoire() {
            const s = liveStationsData[currentThermalTargetIdx] || liveStationsData[0];
            if (!s) return;
            if (!wxOk(s)) { showToast('Ainda não há leitura para guardar. Conecte à internet e tente de novo.'); return; }
            const notes = document.getElementById('grimoire-notes');
            notes.value += `\n\n--- BOLETIM CLIMÁTICO & TERMOGRÁFICO: ${s.name.toUpperCase()} ---\n• Temperatura do Ar (2m): ${s.temp}°C | Temperatura do Solo/Superfície: ${fmtT(s.surface)}\n• Umidade: ${s.hum}% | Vento: ${s.wind} km/h | Radiação Solar: ${s.rad} W/m²\n• Diagnóstico Geográfico: ${s.desc}\n• Fonte: modelo Open-Meteo, ${s.live ? 'consultado às ' + s.fetchedAt + ' de ' + new Date().toLocaleDateString('pt-BR') : 'última leitura guardada (' + s.fetchedAt + ')'}\n`;
            saveGrimoireNotes();
            showToast(`Boletim climático de "${s.name}" salvo no Grimório!`);
        }

        // ONI (NOAA/CPC); desde fev/2026 o índice oficial é o RONI. Série conferida em dez/2026; o site tenta atualizar ao vivo.
        let ONI_SERIES = [
            ['OND 2024', -0.29], ['NDJ 2024', -0.43], ['DJF 2025', -0.46], ['JFM 2025', -0.22], ['FMA 2025', -0.08], ['MAM 2025', 0.02],
            ['AMJ 2025', -0.04], ['MJJ 2025', -0.02], ['JJA 2025', -0.11], ['JAS 2025', -0.26], ['ASO 2025', -0.43], ['SON 2025', -0.57],
            ['OND 2025', -0.61], ['NDJ 2025', -0.60], ['DJF 2026', -0.39], ['JFM 2026', -0.21], ['FMA 2026', 0.11], ['MAM 2026', 0.46],
            ['AMJ 2026', 0.95], ['MJJ 2026', 1.39], ['JJA 2026', 1.80], ['JAS 2026', 2.16], ['ASO 2026', 2.51], ['SON 2026', 2.73]
        ];
        let oniIsLive = false;

        function classifyEnso(series) {
            const last = series[series.length - 1][1];
            let label;
            if (last >= 2.0) label = 'El Niño muito forte';
            else if (last >= 1.5) label = 'El Niño forte';
            else if (last >= 1.0) label = 'El Niño moderado';
            else if (last >= 0.5) label = 'El Niño fraco';
            else if (last <= -1.5) label = 'La Niña forte';
            else if (last <= -1.0) label = 'La Niña moderada';
            else if (last <= -0.5) label = 'La Niña fraca';
            else label = 'Neutro';
            const sign = last >= 0.5 ? 1 : (last <= -0.5 ? -1 : 0);
            let start = null;
            if (sign !== 0) {
                for (let i = series.length - 1; i >= 0 && series[i][1] * sign >= 0.5; i--) start = series[i][0];
            }
            return { label, start, last };
        }

        // 3.4.3: retransmissores abertos, usados só quando o servidor oficial não libera leitura direta
        // pelo navegador (CORS). O conteúdo continua sendo o arquivo oficial; o site confere o formato antes de usar.
        const DATA_RELAYS = [
            u => 'https://api.allorigins.win/raw?url=' + encodeURIComponent(u),
            u => 'https://corsproxy.io/?url=' + encodeURIComponent(u),
            u => 'https://api.codetabs.com/v1/proxy?quest=' + encodeURIComponent(u)
        ];
        async function fetchOfficialText(url, isValid, ms = 9000) {
            const tries = [{ u: url, relayed: false }, ...DATA_RELAYS.map(px => ({ u: px(url), relayed: true }))];
            for (const t of tries) {
                try {
                    const ctrl = new AbortController();
                    const tm = setTimeout(() => ctrl.abort(), ms);
                    const r = await fetch(t.u, { signal: ctrl.signal });
                    clearTimeout(tm);
                    if (!r.ok) continue;
                    const txt = await r.text();
                    if (isValid(txt)) return { text: txt, relayed: t.relayed };
                } catch (e) { /* tenta o próximo caminho */ }
            }
            return null;
        }
        function fmtDayBR(iso) { const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso || ''); return m ? `${m[3]}/${m[2]}/${m[1]}` : ''; }
        function fmtStamp(ms) { const d = new Date(ms); return `${d.toLocaleDateString('pt-BR')} ${hhmm(d)}`; }

        const ONI_SEASONS = new Set(['DJF','JFM','FMA','MAM','AMJ','MJJ','JJA','JAS','ASO','SON','OND','NDJ']);
        function parseOniText(txt) {
            if (!/SEAS/.test(txt.split('\n')[0] || '')) return null;
            const rows = txt.trim().split('\n').slice(1).map(l => l.trim().split(/\s+/))
                .filter(p => p.length >= 4 && ONI_SEASONS.has(p[0]) && /^\d{4}$/.test(p[1]) && isFinite(parseFloat(p[3])) && Math.abs(parseFloat(p[3])) < 5);
            return rows.length > 24 ? rows.slice(-24).map(p => [`${p[0]} ${p[1]}`, parseFloat(p[3])]) : null;
        }
        let oniRelayed = false, oniCachedAt = null;
        // Usa a última série oficial baixada neste navegador, se for mais nova que a série conferida no código
        {
            try {
                const c = JSON.parse(SafeStorage.get('almizan_oni_cache_v1') || 'null');
                if (c && Array.isArray(c.series) && c.series.length === 24 && c.series.every(x => Array.isArray(x) && typeof x[1] === 'number')) {
                    const seasonIdx = x => { const [se, yr] = String(x[0]).split(' '); return parseInt(yr, 10) * 12 + [...ONI_SEASONS].indexOf(se); };
                    if (seasonIdx(c.series[23]) > seasonIdx(ONI_SERIES[ONI_SERIES.length - 1])) { ONI_SERIES = c.series; oniCachedAt = c.at; }
                }
            } catch (e) {}
        }

        async function tryFetchLiveONI() {
            const res = await fetchOfficialText('https://www.cpc.ncep.noaa.gov/data/indices/oni.ascii.txt', t => !!parseOniText(t));
            if (!res) return; // sem rede ou bloqueado: mantém a série conferida (ou a última baixada), com a data
            ONI_SERIES = parseOniText(res.text);
            oniIsLive = true;
            oniRelayed = res.relayed;
            SafeStorage.set('almizan_oni_cache_v1', JSON.stringify({ at: Date.now(), series: ONI_SERIES }));
        }

        // 3.4.3: segunda fonte oficial para o mar. NOAA OISST v2.1 (análise diária de satélite, 0,25°),
        // servida pelo ERDDAP da NOAA. Dá a temperatura e a anomalia (média 1971–2000) do último dia publicado.
        // A análise sai uma vez por dia; guarda o resultado por 3 horas para não pedir de novo a cada atualização.
        const OISST_MEMO = new Map();
        async function fetchOisstPoint(lat, lon) {
            const key = lat + ',' + lon, memo = OISST_MEMO.get(key);
            if (memo && Date.now() - memo.at < 3 * 3600e3) return memo.val;
            const val = await fetchOisstPointNow(lat, lon);
            if (val) OISST_MEMO.set(key, { at: Date.now(), val });
            return val;
        }
        async function fetchOisstPointNow(lat, lon) {
            const q = `[(last)][(0.0)][(${lat})][(${lon})]`.replace(/\[/g, '%5B').replace(/\]/g, '%5D');
            const url = `https://coastwatch.pfeg.noaa.gov/erddap/griddap/ncdcOisst21NrtAgg_LonPM180.csv?sst${q},anom${q}`;
            const ok = t => { const l = t.trim().split(/\r?\n/); return l.length >= 3 && /(^|,)sst(,|$)/.test(l[0]) && /(^|,)time(,|$)/.test(l[0]); };
            const res = await fetchOfficialText(url, ok);
            if (!res) return null;
            const lines = res.text.trim().split(/\r?\n/);
            const head = lines[0].split(',').map(x => x.trim());
            const row = lines[lines.length - 1].split(',');
            const sst = parseFloat(row[head.indexOf('sst')]);
            const anom = parseFloat(row[head.indexOf('anom')]);
            const day = (row[head.indexOf('time')] || '').trim();
            if (!isFinite(sst) || sst < -3 || sst > 40 || !/^\d{4}-\d{2}-\d{2}/.test(day)) return null;
            return { sst: Math.round(sst * 10) / 10, anom: isFinite(anom) && Math.abs(anom) < 10 ? Math.round(anom * 10) / 10 : null, day: day.slice(0, 10), relayed: res.relayed };
        }

        async function fetchMarineSST(lat, lon) {
            try {
                const r = await fetch(`https://marine-api.open-meteo.com/v1/marine?latitude=${lat}&longitude=${lon}&current=sea_surface_temperature`);
                const j = await r.json();
                const v = j.current && j.current.sea_surface_temperature;
                return (typeof v === 'number') ? v : null;
            } catch (e) { return null; }
        }

        async function fetchIsolatedElNinoData(silent = false) {
            await tryFetchLiveONI();
            const c = classifyEnso(ONI_SERIES);
            const lastSeason = ONI_SERIES[ONI_SERIES.length - 1][0];
            const sign = c.last >= 0 ? '+' : '';
            const oniEl = document.getElementById('enso-oni');
            if (oniEl) oniEl.textContent = `${sign}${c.last.toFixed(2).replace('.', ',')} °C (${lastSeason})`;
            const oniBadge = document.getElementById('enso-oni-badge');
            if (oniBadge) {
                oniBadge.className = 'data-badge ' + (oniIsLive ? 'db-real' : 'db-ref');
                oniBadge.textContent = oniIsLive ? `NOAA/CPC ao vivo (${hhmm()}${oniRelayed ? ', por retransmissão' : ''})`
                    : oniCachedAt ? `NOAA/CPC, baixado em ${fmtStamp(oniCachedAt)} (publicação mensal)`
                    : `NOAA/CPC, série conferida em ${DATA_ASOF} (publicação mensal)`;
            }
            const phaseEl = document.getElementById('enso-phase');
            if (phaseEl) phaseEl.textContent = c.start ? `${c.label} (desde ${c.start})` : c.label;

            // 3.4.3: ordem das fontes do mar: Open-Meteo ao vivo; se faltar, NOAA OISST (último dia publicado);
            // se faltar, a última leitura real guardada neste navegador, com a data; só então "indisponível agora".
            const [pacOM, gazaOM, pacOI, gazaOI] = await Promise.all([
                fetchMarineSST(0, -140), fetchMarineSST(31.45, 34.25),
                fetchOisstPoint(0.125, -139.875), fetchOisstPoint(31.375, 34.125)
            ]);
            let seaCache = {};
            try { seaCache = JSON.parse(SafeStorage.get('almizan_last_sea_v1') || '{}') || {}; } catch (e) { seaCache = {}; }
            const pickSea = (key, om, oi, valEl, badgeEl, anomEl) => {
                let v = null, text, badge, cls = 'db-real';
                if (om !== null) { v = om; text = `${om} °C (${hhmm()})`; badge = 'Open-Meteo Marine (ao vivo)'; seaCache[key] = { v: om, src: 'Open-Meteo Marine', at: Date.now() }; }
                else if (oi) { v = oi.sst; text = `${oi.sst} °C (dia ${fmtDayBR(oi.day)})`; badge = `NOAA OISST v2.1, análise de ${fmtDayBR(oi.day)}${oi.relayed ? ', por retransmissão' : ''}`; seaCache[key] = { v: oi.sst, src: `NOAA OISST v2.1 (dia ${fmtDayBR(oi.day)})`, at: Date.now() }; }
                else if (seaCache[key] && typeof seaCache[key].v === 'number') { const c = seaCache[key]; text = `${c.v} °C (última leitura, ${fmtStamp(c.at)})`; badge = `última leitura real: ${c.src}, ${fmtStamp(c.at)}`; cls = 'db-ref'; }
                else { text = 'indisponível agora'; badge = 'sem conexão com as fontes'; cls = 'db-ref'; }
                const ve = document.getElementById(valEl); if (ve) ve.textContent = text;
                const be = document.getElementById(badgeEl); if (be) { be.className = 'data-badge ' + cls; be.textContent = badge; }
                const ae = document.getElementById(anomEl);
                if (ae) ae.textContent = (oi && oi.anom !== null) ? `Anomalia: ${oi.anom > 0 ? '+' : ''}${String(oi.anom).replace('.', ',')} °C em ${fmtDayBR(oi.day)} (NOAA OISST, média 1971–2000)` : '';
                return v;
            };
            const pac = pickSea('pac', pacOM, pacOI, 'enso-nino34-temp', 'enso-pac-badge', 'enso-pac-anom');
            const gaza = pickSea('gaza', gazaOM, gazaOI, 'enso-levante-anom', 'enso-gaza-badge', 'enso-gaza-anom');
            SafeStorage.set('almizan_last_sea_v1', JSON.stringify(seaCache));
            lastSea.pac = pac; lastSea.gaza = gaza;
            renderHoje();
            drawElNinoChart();
            if (!silent) showToast('Índice ONI e temperaturas do mar atualizados.');
        }

        function drawElNinoChart() {
            const canvas = document.getElementById('elnino-chart-canvas');
            if (!canvas) return;
            const ctx = canvas.getContext('2d');
            const w = canvas.width, h = canvas.height;
            ctx.clearRect(0, 0, w, h);
            const padL = 38, padR = 10, padT = 14, padB = 28;
            const maxAbs = Math.max(3, ...ONI_SERIES.map(d => Math.abs(d[1])));
            const y0 = padT + (h - padT - padB) / 2;
            const scale = (h - padT - padB) / 2 / maxAbs;
            const bw = (w - padL - padR) / ONI_SERIES.length;
            ctx.font = '10px "Space Mono", monospace';
            [[1.5, '+1,5'], [0.5, '+0,5'], [0, '0'], [-0.5, '−0,5'], [-1.5, '−1,5']].forEach(([v, lbl]) => {
                const y = y0 - v * scale;
                ctx.strokeStyle = v === 0 ? 'rgba(196,181,253,0.6)' : 'rgba(196,181,253,0.22)';
                ctx.setLineDash(v === 0 ? [] : [3, 4]);
                ctx.beginPath(); ctx.moveTo(padL, y); ctx.lineTo(w - padR, y); ctx.stroke();
                ctx.setLineDash([]);
                ctx.fillStyle = '#c4b5fd'; ctx.fillText(lbl, 2, y + 3);
            });
            ONI_SERIES.forEach(([lbl, v], i) => {
                const x = padL + i * bw + 2;
                ctx.fillStyle = v >= 0.5 ? '#ef4444' : (v <= -0.5 ? '#38bdf8' : '#a1a1aa');
                ctx.fillRect(x, y0 - Math.max(v, 0) * scale, Math.max(bw - 4, 2), Math.abs(v) * scale);
                if (i % 3 === 0 || i === ONI_SERIES.length - 1) {
                    ctx.fillStyle = '#c4b5fd';
                    ctx.fillText(lbl.replace(' 20', '/'), x - 2, h - 8);
                }
            });
        }

