/* Al-Mizan 5.8: busca do site inteiro, na barra do topo. Tudo roda neste aparelho: nada do que se escreve sai daqui, e funciona sem internet.
   1. fontes(): o que o site tem vira uma lista de itens { c: categoria, t: título, ar, k: outras grafias, d: texto, v: valor em destaque, go: abrir }.
   2. entende(): tira a intenção da frase ("quem foi", "onde fica", "receita de"), junta sinônimos e grafias, e corrige erro de digitação.
   3. procura(): dá nota a cada item. Peça nova do site: acrescente em fontes(). Palavra que falta: acrescente em SIN. */
(function () {
    'use strict';
    const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
    const V = () => '?v=' + encodeURIComponent(APP_VERSION.replace(/-.*/, ''));
    const CAT = { num: 'Números', pessoa: 'Pessoas', lugar: 'Lugares', tempo: 'História', ideia: 'Ideias', arabe: 'Árabe', coz: 'Receitas', arte: 'Cinema, música e ofícios', livro: 'Livros e leituras', parte: 'Partes do site', seu: 'Seu caderno e arquivo', noticia: 'Notícias' };

    // ---------- letras ----------
    // sem acento, sem vogais curtas do árabe, sem aspas de transliteração
    const norm = t => String(t == null ? '' : t).normalize('NFD').replace(/[\u0300-\u036f\u064b-\u065f\u0670\u0640]/g, '').toLowerCase().replace(/[ʿʾ‘’'`´ʼ]/g, '').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/ß/g, 'ss').replace(/[^a-z0-9\u0621-\u064a]+/g, ' ').trim();
    const semAl = w => (/^ال[\u0621-\u064a]{2,}/.test(w) ? w.slice(2) : w);
    const NADA = new Set('a o as os e de da do das dos em no na nos nas um uma uns umas com por para pra pro que se ao aos sobre al el the of and eu me mim quero queria ver saber como mudar trocar assistir mostra mostrar procurar buscar tem ter algo tudo site isso esse essa este esta sao foi era ser ou'.split(' '));
    const pal = t => norm(t).split(' ').map(semAl).filter(w => w && !NADA.has(w));
    // plural e gênero do português, de leve: "aldeias" e "aldeia", "colonos" e "colono"
    const raiz = w => { if (w.length < 5) return w; let r = w.replace(/oes$/, 'ao').replace(/(r|z)es$/, '$1').replace(/ais$/, 'al').replace(/ns$/, 'm').replace(/s$/, ''); if (r.length > 4) r = r.replace(/[ao]$/, ''); return r; };
    // o som: Darwich e Darwish, Khaldun e Caldun, Yafa e Jafa
    const som = w => w.replace(/tch|sch|sh|ch/g, 'x').replace(/kh|qu(?=[ei])|q|c(?=[aoulrt]|$)/g, 'k').replace(/ph/g, 'f').replace(/gh/g, 'g').replace(/([dt])h/g, '$1').replace(/^y|^j(?=a)/, 'j').replace(/ee|y/g, 'i').replace(/oo|ou|w|o/g, 'u').replace(/e/g, 'i').replace(/z|c/g, 's').replace(/(.)\1+/g, '$1').replace(/h$/, '');
    // distância de digitação, com troca de letras vizinhas; para assim que passa do limite
    function dist(a, b, max) {
        if (Math.abs(a.length - b.length) > max) return 9;
        let p2 = [], p = Array.from({ length: b.length + 1 }, (_, i) => i);
        for (let i = 1; i <= a.length; i++) {
            const l = [i]; let m = i;
            for (let j = 1; j <= b.length; j++) { l[j] = Math.min(p[j] + 1, l[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) l[j] = Math.min(l[j], p2[j - 2] + 1); m = Math.min(m, l[j]); }
            if (m > max) return 9; p2 = p; p = l;
        }
        return p[b.length];
    }

    // ---------- o que quer dizer a mesma coisa ----------
    const SIN = ['nakba|catastrofe palestina|expulsao de 1948', 'gaza|ghazza|gazza', 'jerusalem|quds|jerusalem oriental', 'hebron|khalil|hebrom', 'nablus|nablous|siquem', 'jafa|yafa|jaffa|iafa', 'haifa|hayfa', 'acre|akka|akko', 'belem|bethlehem|bayt lahm', 'jerico|ariha|jericho', 'cisjordania|west bank|margem ocidental', 'mar morto|dead sea', 'jordao|jordan', 'libano|lebanon|lubnan', 'siria|syria', 'egito|egypt|masr',
        'berinjela|beringela|baytinjan|eggplant', 'grao de bico|homus|hummus|humus', 'azeitona|oliva|oliveira|zaytun|azeite', 'cafe|qahwa', 'doce|sobremesa|bolo|biscoito', 'carne|cordeiro', 'vegetariana|vegetariano|sem carne', 'arroz|ruz',
        'agua|aquifero|poco|hidrica', 'gas|gasoduto|leviata', 'muro|barreira', 'assentamento|colono|colonia|settlement|colonizacao', 'refugiado|refugiados|exilio|exilado|diaspora', 'aldeia|vila|vilarejo|village', 'populacao|habitantes|moradores', 'palestina|falastin|filastin|palestine', 'bordado|tatreez|ponto de cruz|costura', 'campones|camponesa|fellah|agricultor|lavoura', 'espoliacao|despossessao|roubo de terra', 'valor|mais valia', 'fetiche|feitico', 'trabalho|trabalhador|emprego|operario|mao de obra',
        'cinema|filme|filmes', 'musica|cancao|cantora|cantor', 'escala|maqam', 'ritmo|iqa|percussao', 'alaude|oud', 'poesia|poeta|poema', 'romance|romancista|escritor|escritora', 'filosofia|falsafa|filosofo', 'letra|alfabeto|abecedario', 'numero|algarismo', 'casa|bayt|beit', 'livro|kitab', 'caligrafia|escrita arabe', 'danca|dabke',
        'guerra|conflito', 'otomano|otomanos|turco|imperio otomano', 'mandato|britanico|ingleses|mandato britanico', 'temperatura|calor|clima', 'satelite|orbita', 'antartida|antartica|polo sul', 'el nino|enso', 'inteligencia artificial|ia', 'inflacao|precos|preco', 'arma|armas|armamento|drone', 'empresa|empresas|companhia', 'caderno|grimorio|anotacoes|notas', 'cartoes|flashcards|revisar|revisao', 'tema|cores|aparencia|escuro|claro', 'copia de seguranca|backup'
    ].map(g => g.split('|').map(x => x.split(' ').filter(w => !NADA.has(w) || g.includes('sem carne'))));

    // ---------- a intenção da frase (com 1 no fim, a palavra também conta na procura) ----------
    const INT = [
        ['arabe', /\b(como|q) (se )?(diz|fala|escreve|chama)\b|\bem arabe\b|\btraduz(ir|a)?\b|\btraducao\b|\bpalavras? arabes?\b/],
        ['pessoa', /\bquem (foi|e|era|sao|foram|escreveu|pensou)\b|\bbiografia\b|\bvida de\b/],
        ['lugar', /\bonde (fica|ficam|e|esta|era)\b|\bno mapa\b|\blocalizacao\b/],
        ['coz', /\breceitas?\b|\bcomo (se )?(faz|fazer|cozinha|cozinhar|prepara|preparar)\b|\bcozinhar\b|\bpratos?\b|\bcomidas?\b/],
        ['arte', /\bfilmes?\b|\bdocumentarios?\b|\bassistir\b/, 1],
        ['livro', /\blivros?\b|\bleituras?\b|\btextos? (de|do|da|sobre)\b|\bartigos? (de|do|da|sobre)\b|\bpara ler\b/],
        ['num', /\bquant[oa]s?\b|\bqual (e )?a? ?(?=area|populacao|altitude|tamanho)|\bnumeros? (de|do|da)\b/],
        ['tempo', /\bquando\b|\bem que ano\b|\bque ano\b|\bhistoria (de|do|da)\b|\bo que aconteceu\b/],
        ['noticia', /\bnoticias?\b|\bhoje em\b/],
        ['ideia', /\bo que (e|foi|sao|significa|quer dizer)\b|\bconceito\b|\bsignifica(do)?\b|\bexplica(r|cao)?\b|\bpor ?que\b/]
    ];

    // ---------- abrir ----------
    let vez = 0;
    function espera(pode, faz, ms) { const eu = vez, fim = Date.now() + (ms || 12000); (function olha() { if (eu !== vez) return; let ok = false; try { ok = pode(); } catch (e) { /* ainda carregando */ } if (ok) { setTimeout(() => { if (eu === vez) faz(); }, 60); return; } if (Date.now() < fim) setTimeout(olha, 90); else showToast('Esta parte ainda não chegou. Confira a internet e tente de novo.'); })(); }
    function aba(k) { if (!$('#sec-' + k).classList.contains('active')) switchTab(k); }
    let nAlvo = 0;
    function mira(acha) {
        espera(() => { const e = acha(); return e && e.getClientRects().length; }, () => {
            const e = acha(); for (let d = e.closest('details'); d; d = d.parentElement && d.parentElement.closest('details')) d.open = true;
            if (!e.id) e.id = 'bu-alvo-' + (++nAlvo);
            atlasIr(e.id); $$('.bu-chegou').forEach(x => x.classList.remove('bu-chegou')); e.classList.add('bu-chegou'); setTimeout(() => e.classList.remove('bu-chegou'), 2600);
        });
    }
    const titulo = (sel, ini) => () => $$(sel).find(e => e.textContent.replace(/\s+/g, ' ').trim().startsWith(ini || ''));
    const irA = (k, acha) => () => { aba(k); if (acha) mira(acha); };
    const lado = (l, faz) => () => { ARTS.side = l; aba('artes'); espera(() => ARTS.inited, () => { artsSide(l); faz(); }); };
    const noMapa = p => () => { aba('mapa'); espera(() => map && MAPX.ctrl.get(map), () => { map.getContainer().scrollIntoView({ block: 'center', behavior: 'instant' }); mapxGoTo(map, p); }); };
    const texto = h => String(h || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();

    // ---------- fontes ----------
    // os arquivos que só baixam quando a aba abre; se um falhar, o resto da busca funciona e o rodapé avisa
    const ARQ = { livros: 'data/livros.json', estante: 'data/estante.json', leituras: 'data/leituras.json', pecas: 'data/pecas.json', oficinas: 'data/oficinas.json', tempo: 'data/tempo.json', aldeias: 'data/nakba-aldeias.geojson', coz: 'cozinha/indice.json' };
    const D = {}; let baixando = null, faltou = [], nLotes = 0;
    const pega = u => { const c = new AbortController(), t = setTimeout(() => c.abort(), 20000); return fetch(u + V(), { signal: c.signal }).then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); }).finally(() => clearTimeout(t)); };
    function baixa() {
        if (baixando) return baixando; faltou = [];
        baixando = Promise.all(Object.keys(ARQ).filter(k => !D[k]).map(k => pega(ARQ[k]).then(j => { D[k] = j; if (k !== 'coz') return; return Promise.all([...new Set(j.receitas.map(r => r.lote))].map(l => pega('cozinha/lotes/' + l + '.json').then(x => { D.lotes = (D.lotes || []).concat(x.receitas || x); }).catch(() => { nLotes++; }))); }).catch(() => { faltou.push(k); })))
            .then(() => { IX = null; baixando = faltou.length ? null : baixando; if (dlg && dlg.open) pinta(); });
        return baixando;
    }

    const ABAS = {
        hoje: ['Hoje', 'início página inicial verbete do dia neste dia treino misturado'], mapa: ['Atlas', 'mapa geografia fronteiras checkpoint'], territorio: ['Território: a Palestina no tempo', 'mapa histórico história fases partilha 1947 1967 oslo'], timemachine: ['Notícias e arquivo', 'jornal ao vivo al jazeera'],
        economia: ['Economia', 'inflação guerra trabalho gráficos israel setores'], capital: ['Capital', 'crítica do valor crise maquetes'], clemesha: ['Arlene Clemesha', 'historiadora usp entrevistas vídeos'], filosofia: ['Pensamento', 'filosofia pensadores autores conceitos'], estante: ['Estante', 'oito textos sobre terra e trabalho'], livros: ['Livros', 'biblioteca kindle domínio público baixar'],
        arabe: ['Árabe', 'língua idioma alfabeto aprender'], artes: ['Artes', 'cinema música ateliê'], cozinha: ['Cozinha', 'receitas comida pratos culinária'], clima: ['Clima', 'temperatura calor chuva el niño água'], antartida: ['Antártida', 'gelo degelo mar que sobe'], biblioteca: ['Grimório', 'caderno de pesquisa anotações citações abnt referências']
    };
    function fontes() {
        const L = [], add = o => { if (o && o.t) L.push(o); };
        const tenta = (nome, fn) => { try { fn(); } catch (e) { console.warn('busca: ' + nome, e); } };   // uma fonte com problema não derruba as outras
        tenta('abas', () => Object.entries(ABAS).forEach(([k, [t, kw]]) => add({ c: 'parte', t, k: kw + ' aba', d: '', s: 'Aba', p: 1.25, go: () => { aba(k); scrollTo({ top: 0, behavior: 'instant' }); } })));
        tenta('ajuda', () => AJUDA.A.forEach(x => { if (!x.a || x.a === 'cozinha' || x.a === 'livros' || x.a === 'antartida' || x.a === 'clemesha' || x.t === 'Estante' || x.t === 'Notícias e arquivo') return; const ini = x.h && x.h[1]; add({ c: 'parte', t: x.t, d: x.o, k: ABAS[x.a][0], s: ABAS[x.a][0], go: x.a === 'artes' ? lado(/maqam|iqa/.test(x.s || '') ? 'musica' : /of-/.test(x.s || '') ? 'atelie' : 'cinema', () => mira(x.h ? titulo(x.h[0], ini) : () => $(x.s))) : irA(x.a, x.h ? titulo(x.h[0], ini) : () => $(x.s)) }); }));
        tenta('partes', () => [
            ['Ajustes', 'tema cores letra tamanho fonte contraste escuro claro acessibilidade voz atalhos perfis', 'Tema, tamanho da letra, voz, acessibilidade e mais.', 'Ajustes', () => toggleSettingsModal()],
            ['Backup dos seus dados', 'salvar baixar restaurar cópia de segurança exportar dados trocar de aparelho', 'Baixe tudo o que você fez ou traga de volta em outro aparelho.', 'Ajustes', () => { toggleSettingsModal(); mira(() => $('#backup-status')); }],
            ['Tatreez, o bordado palestino', 'bordado ponto de cruz motivos vestidos thobe linha desenhar', 'Borde na tela e veja de onde vem cada motivo.', 'Artes', lado('atelie', () => espera(() => window.OFICINAS && OFICINAS.estado.d, () => OFICINAS.abrir('tatreez', true)))],
            ['Estrelas geométricas', 'geometria islâmica padrão girih azulejo desenho', 'Monte padrões de estrelas.', 'Artes', lado('atelie', () => espera(() => window.OFICINAS && OFICINAS.estado.d, () => OFICINAS.abrir('estrelas', true)))],
            ['Cinemamed 2026: a Palestina em cartaz', 'festival filmes montpellier', 'Os filmes palestinos do festival.', 'Artes', lado('cinema', () => mira(titulo('#arts-cinema h2', 'Em cartaz')))],
            ['Falha metabólica e o aquífero de Gaza', 'foster marx natureza sal água', 'Como a crise da água aparece na crítica de John Bellamy Foster.', 'Clima', irA('clima', titulo('#sec-clima summary', 'Falha Metabólica'))],
            ['Perfil do relevo, de Gaza a Jericó', 'altitude corte montanha mar morto vale do jordão', 'O corte do terreno, do Mediterrâneo à fossa do Mar Morto.', 'Clima', irA('clima', titulo('#sec-clima h3', 'Perfil do relevo'))],
            ['Contra o anacronismo: nota de método', 'metodologia ontologização do trabalho', 'O cuidado ao ler autores antigos com conceitos de hoje.', 'Pensamento', irA('filosofia', titulo('#sec-filosofia summary', 'Nota metodológica'))]
        ].forEach(([t, k, d, s, go]) => add({ c: 'parte', t, k, d, s, go })));

        tenta('números', () => NUMEROS.forEach(x => { const lug = x.onde.split(':').pop().trim(); add({ c: 'num', t: x.o + ': ' + lug, k: 'quanto qual tamanho', v: x.v, d: x.n || '', s: [x.f, x.fd].filter(Boolean).join(', ') + (x.st === 'no' ? ' (não conferido)' : ''), go: () => irNumero(x) }); }));

        const vistas = new Set();
        tenta('pensadores', () => TH_PEOPLE.forEach(p => { vistas.add(norm(p.n)); const t = THINKERS_DB.find(x => x.id === p.db) || {}; add({ c: 'pessoa', t: p.n, ar: p.ar, k: (t.name || '') + ' ' + (t.works || '') + ' ' + p.k, d: p.k + '. ' + p.p.join(' ') + ' ' + texto(t.summary), s: `${p.b}–${p.d || 'hoje'}, ${p.born}`, p: 1.15, go: () => { aba('filosofia'); espera(() => TH.inited, () => { thPick(p.id); mira(() => $('#th-panel')); }); } }); }));
        tenta('vozes', () => ARTS_ARTISTS.forEach((a, i) => add({ c: 'pessoa', t: a.k, ar: a.ar, k: 'música cantora cantor voz ' + (a.g || '') + ' ' + (a.c || ''), d: a.d, s: ['Música', a.c, a.y].filter(Boolean).join(', '), go: () => artsArtistWiki(i) })));
        tenta('clemesha', () => add({ c: 'pessoa', t: 'Arlene Clemesha', k: 'historiadora professora usp', d: 'O site acompanha o que a historiadora publica e fala.', s: 'Clemesha', go: irA('clemesha') }));
        tenta('dossiês', () => Object.entries(REGIONS_DB).forEach(([k, r]) => add({ c: 'lugar', t: r.title, ar: r.arabic, k: 'dossiê região ' + r.subtitle, d: texto(r.geoShort) + ' ' + texto(r.econShort), s: 'Dossiê do Atlas', p: 1.2, go: () => { aba('mapa'); espera(() => map, () => { map.setView(r.coords, r.zoom, { animate: false }); selectRegionDossier(k); mira(() => $('#dossier-title')); }); } })));
        tenta('setores', () => GAZA_SECTORS_LIVE.forEach((g, i) => add({ c: 'lugar', t: g.name, k: 'setor faixa de gaza', d: [g.status, g.water, g.corridor].filter(Boolean).join('. ') + '.', s: 'Setor de Gaza', go: () => { aba('mapa'); espera(() => map, () => { focusGazaSector(i); map.getContainer().scrollIntoView({ block: 'center', behavior: 'instant' }); }); } })));
        tenta('nomes', () => AR_TOPO.forEach((x, i) => { vistas.add('l:' + norm(x.pt)); vistas.add('l:' + norm(x.n)); add({ c: 'lugar', t: x.pt, ar: x.ar, k: x.n + ' cidade nome significado', d: 'O nome: ' + x.e, s: x.n, p: 1.05, go: () => { aba('arabe'); espera(() => LANG.inited, () => { const b = $('#lang-topo-places').children[i]; if (b && b.classList.contains('lc-fora')) { const v = $('#lang-topo-places').nextElementSibling; if (v && v.classList.contains('ver-mais')) v.click(); } mira(() => $('#lang-topo-places').children[i]); }); } }); }));
        tenta('cidades', () => H_LABELS.forEach(([n, ar, lat, lng]) => { if (!vistas.has('l:' + norm(n))) add({ c: 'lugar', t: n, ar, k: 'cidade histórica', d: '', s: 'Cidade, no Atlas', go: noMapa({ name: n, ar, lat, lng, zoom: 12, kind: 'Cidade histórica' }) }); }));
        const vh = {}; tenta('aldeias contadas', () => H_VILLAGES.forEach(v => { vh[norm(v.n).replace(/^al /, '')] = v; }));
        tenta('aldeias', () => { if (!D.aldeias) return; nakbaLimpa(D.aldeias).items.forEach(v => { const n = v.pt || v.en || v.ar, chave = norm(n).replace(/^al /, ''), h = vh[chave]; if (h) delete vh[chave]; if (!v.qid) return; add({ c: 'lugar', t: n, ti: n.split(',')[0], ar: v.ar, k: [n, v.en, h && h.n, 'aldeia despovoada', v.sub].filter(Boolean).join(' '), d: h ? h.t : `Aldeia palestina despovoada na Nakba${v.sub ? ', distrito de ' + v.sub : ''}.${v.pop ? ' Tinha ' + v.pop.toLocaleString('pt-BR') + ' moradores em 1945.' : ''}`, s: 'Aldeia despovoada', p: h ? 1 : .9, go: () => nakbaIrQid(v.qid) }); }); });
        tenta('aldeias do mapa', () => Object.values(vh).forEach(v => add({ c: 'lugar', t: v.n, ar: v.ar, k: 'aldeia despovoada', d: v.t, s: `Aldeia despovoada em ${v.y}`, go: noMapa({ name: v.n, ar: v.ar, lat: v.lat, lng: v.lng, zoom: 14, kind: `Aldeia despovoada em ${v.y}`, desc: v.t }) })));
        tenta('assentamentos', () => D.tempo && D.tempo.assent.forEach(([lng, lat, ano, n, tipo]) => { const kind = (tipo === 'p' ? 'Posto avançado israelense' : 'Assentamento israelense') + (ano ? `, fundado em ${ano}` : ''); add({ c: 'lugar', t: n, k: 'assentamento colônia', d: kind + '. Fonte: B’Tselem, contornos de 2024.', s: tipo === 'p' ? 'Posto avançado' : 'Assentamento', p: .8, go: noMapa({ name: n, lat, lng, zoom: 13, kind, desc: 'Fonte: B’Tselem, contornos de 2024.' }) }); }));

        tenta('fases', () => H_ERAS.forEach((e, i) => add({ c: 'tempo', t: `${e.title} (${e.rot || e.year})`, k: e.short + ' ' + e.tipo + ' ' + e.year, d: texto(e.desc), s: 'Território', p: 1.1, go: () => { aba('territorio'); espera(() => HIST.inited && HIST.map, () => { histShowEra(i); mira(() => $('#hist-panel')); }); } })));
        tenta('guerras', () => ECO_CONFLICTS.forEach(e => add({ c: 'tempo', t: e.name, k: e.short + ' guerra ' + e.from, d: e.desc, s: `Economia, ${e.from}${e.to && e.to !== e.from ? '–' + e.to : ''}`, go: () => { aba('economia'); espera(() => ecoInited, () => { ecoSetRange(Math.max(1948, e.from - 4), Math.min(2026, (e.to || e.from) + 4)); setEcoYear(Math.min(e.from, 2025)); mira(titulo('#sec-economia h2')); }); } })));
        tenta('economia', () => ECO_PHASES.forEach((e, i) => add({ c: 'tempo', t: `${e.title} (${e.from}–${e.to})`, k: 'economia fase ' + e.leitura, d: [e.motor, e.trabalho, e.palestina].map(texto).join(' '), s: 'Economia', go: () => { aba('economia'); espera(() => ecoInited, () => ecoFocusPhase(i)); } })));
        tenta('cinema no tempo', () => ARTS_ERAS.forEach((e, i) => add({ c: 'tempo', t: `Cinema palestino: ${e.t} (${e.y})`, ar: e.ar, d: e.d, s: 'Artes', p: .9, go: lado('cinema', () => { artsEra(i); mira(titulo('#arts-cinema h2', 'Cem anos')); }) })));

        tenta('conceitos', () => TH_CONCEPTS.forEach(([ar, t, pt, d], i) => add({ c: 'ideia', t: `${t}: ${pt}`, ar, k: 'conceito', d, s: 'Conceito-chave', p: 1.1, go: () => { aba('filosofia'); espera(() => TH.inited, () => { const c = $('#th-concepts').children[i]; if (c) c.classList.add('is-flip'); mira(() => $('#th-concepts').children[i]); }); } })));
        tenta('ensaios', () => CAPITAL_PILLARS_DB.forEach((p, i) => add({ c: 'ideia', t: p.title, k: p.badge + ' ' + p.subtitle, d: p.subtitle + '. ' + texto(p.summary), x: texto(p.deepDive), s: 'Ensaio, Capital', p: 1.05, go: () => { aba('capital'); setTimeout(() => openCapitalPillarModal(i), 300); } })));
        tenta('empresas', () => CORPORATE_STOCKS_DB.forEach((c, i) => add({ c: 'ideia', t: c.name, k: 'empresa contrato arma ' + c.sector, d: texto(c.details), s: 'Empresa, Capital', go: irEmpresa(i) })));
        tenta('peças', () => D.pecas && D.pecas.forEach(p => { const k = { lingua: 'arabe', pensamento: 'filosofia' }[p.aba] || p.aba; add({ c: 'ideia', t: p.titulo, k: 'ideia em cena', d: p.gancho, x: p.passos.map(s => [s.t].concat(s.p || []).join(' ')).join(' '), s: 'Ideia em cena, ' + (ABAS[k] || ['site'])[0].split(':')[0], go: () => { aba(k); espera(() => window.PECAS && PECAS.estado.d, () => PECAS.abrir(p.id)); } }); }));

        const raizes = new Set();
        tenta('raízes', () => AR_ROOTS.forEach((r, i) => { const vai = () => { aba('arabe'); espera(() => LANG.inited, () => { langPickRoot(i); mira(() => $('#lang-root-panel')); }); }; add({ c: 'arabe', t: `Raiz ${r.r}: ${r.k}`, ar: r.r.replace(/ /g, ''), k: 'raiz ' + r.g, d: r.d, s: 'Raiz', p: .95, go: vai }); r.w.forEach(w => { raizes.add(norm(w[0])); add({ c: 'arabe', t: `${w[1]}: ${w[2]}`, ar: w[0], k: 'palavra', d: `Da raiz ${r.r}, ${r.k}.`, s: 'Palavra', go: vai }); }); }));
        tenta('letras', () => AR_LETTERS.forEach((l, i) => { const vai = () => { aba('arabe'); espera(() => LANG.inited, () => { langPick(i); mira(() => $('#lang-letter')); }); }; add({ c: 'arabe', t: `Letra ${l.t}`, ar: l.c, k: 'alfabeto ' + norm(l.n), d: l.s, s: 'Alfabeto, som ' + l.r, p: .9, go: vai }); if (!raizes.has(norm(l.w[0]))) add({ c: 'arabe', t: `${l.w[1]}: ${l.w[2]}`, ar: l.w[0], k: 'palavra', d: `Exemplo da letra ${l.t}.`, s: 'Palavra', go: vai }); }));
        tenta('partes de nomes', () => AR_TOPO_PARTS.forEach(([ar, t, pt], i) => raizes.has(norm(ar)) || add({ c: 'arabe', t: `${t}: ${pt}`, ar, k: 'palavra nome de lugar', d: 'Aparece em nomes de lugares da Palestina.', s: 'Palavra', go: () => { aba('arabe'); espera(() => LANG.inited, () => mira(() => $('#lang-topo-parts').children[i])); } })));
        tenta('estilos', () => AR_SCRIPTS.forEach(e => add({ c: 'arabe', t: 'Caligrafia ' + e.k, k: 'estilo de letra escrita', d: e.d, s: 'Caligrafia', go: irA('arabe', () => $('#lang-caligrafia')) })));

        const lote = {}; (D.lotes || []).forEach(r => { lote[r.id] = r; });
        tenta('receitas', () => D.coz && D.coz.receitas.filter(r => r.status === 'publicado').forEach(r => { const x = lote[r.id], reg = (D.coz.regioes.find(g => g.id === r.regiao) || {}).pt || '', ing = x ? x.recipeIngredient.map(i => i.item) : []; add({ c: 'coz', t: r.nome.pt, ar: r.nome.ar, k: [r.nome.translit, 'receita comida prato', reg, r.vegetariano ? 'vegetariana sem carne' : '', (r.dieta || []).join(' '), x && x.recipeCategory, ...ing].filter(Boolean).join(' '), d: ing.length ? 'Leva ' + ing.slice(0, 7).join(', ') + (ing.length > 7 ? ' e mais.' : '.') : '', s: reg, go: () => { aba('cozinha'); espera(() => window.cozEstado && cozEstado().carregado, () => { cozVer(r.id); scrollTo({ top: 0, behavior: 'instant' }); }); } }); }));

        tenta('filmes', () => ARTS_FILMS.forEach(f => add({ c: 'arte', t: f.pt, k: [f.id, f.or, f.dir, f.c, 'filme cinema', f.t === 'doc' ? 'documentário' : ''].join(' '), d: f.s, s: `Filme de ${f.dir}, ${f.y}`, go: lado('cinema', () => artsOpenFilm(f.id)) })));
        tenta('festival', () => CMED.forEach(f => add({ c: 'arte', t: f.t, k: f.d + ' cinemamed festival filme', d: f.s, s: 'Cinemamed 2026, ' + f.d, p: .9, go: lado('cinema', () => mira(titulo('#arts-cinema h2', 'Em cartaz'))) })));
        tenta('países', () => ARTS_COUNTRIES.forEach((c, i) => add({ c: 'arte', t: 'Cinema: ' + c.k, ar: c.ar, d: c.d, s: 'Artes', p: .85, go: lado('cinema', () => { artsCountry(i); mira(titulo('#arts-cinema h2', 'O cinema árabe')); }) })));
        tenta('maqam', () => ARTS_MAQAM.forEach((m, i) => add({ c: 'arte', t: 'Maqam ' + m.k, ar: m.ar, k: 'escala música', d: m.mood, s: 'Escala', go: lado('musica', () => { artsMaqam(i); mira(titulo('#arts-musica h2', 'Laboratório')); }) })));
        tenta('ritmos', () => ARTS_IQA.forEach((m, i) => add({ c: 'arte', t: 'Ritmo ' + m.k, ar: m.ar, k: 'percussão música', d: m.d, s: 'Ritmo', go: lado('musica', () => { artsIqaPreset(i); mira(titulo('#arts-musica h2', 'Ritmos')); }) })));
        tenta('instrumentos', () => ARTS_INSTR.forEach(m => add({ c: 'arte', t: m.k, ar: m.ar, k: 'instrumento música', d: m.d, s: 'Instrumento', go: lado('musica', () => mira(titulo('#arts-musica h2', 'Instrumentos'))) })));
        tenta('palavras da música', () => ARTS_GLOSS.forEach(([t, ar, d], i) => add({ c: 'arte', t, ar, k: 'música palavra', d, s: 'Palavra da música', go: lado('musica', () => { const e = $('#arts-gloss').children[i]; if (e) e.open = true; mira(() => $('#arts-gloss').children[i]); }) })));
        tenta('oficinas', () => D.oficinas && D.oficinas.forEach(o => add({ c: 'arte', t: o.n, ar: o.ar, k: 'oficina ateliê ' + o.tr + ' ' + o.l, d: o.f, x: (o.o || []).join(' '), s: 'Oficina', go: lado('atelie', () => espera(() => window.OFICINAS && OFICINAS.estado.d, () => OFICINAS.abrir(o.id, true))) })));

        tenta('estante', () => D.estante && D.estante.livros.forEach(b => add({ c: 'livro', t: b.titulo_pt, k: [b.autor, b.titulo_original].join(' '), d: b.pergunta, x: b.quem_e, s: `Estante: ${b.autor}, ${b.ano}`, p: 1.1, go: () => { aba('estante'); espera(() => window.estanteAbre && ESTANTE.d, () => estanteAbre(b.id)); } })));
        tenta('citações', () => CITATIONS_LIBRARY_DB.forEach((b, i) => add({ c: 'livro', t: b.title, k: b.author, d: texto(b.excerpt), s: `Obra com referência: ${b.author}`, go: () => { aba('biblioteca'); setTimeout(() => openBookDeepDossier(i), 300); } })));
        tenta('livros', () => D.livros && D.livros.livros.forEach(b => add({ c: 'livro', t: b.titulo, ar: b.ar, k: [b.original, b.autor, b.tradutor, b.tema].filter(Boolean).join(' '), d: b.resumo, x: b.porque, s: [b.autor, b.ano].filter(Boolean).join(', '), p: .95, go: () => { aba('livros'); espera(() => window.LIVROS && LIVROS.L.d, () => LIVROS.ficha(b.id)); } })));
        tenta('leituras', () => D.leituras && D.leituras.f.forEach(b => { const u = safeUrl(b.u); add({ c: 'livro', t: b.t, k: b.a + ' ' + (b.c || '') + ' leitura', d: b.r, s: `${b.k}, abre em outra página ↗`, p: .95, go: () => { if (u && u !== '#') window.open(u, '_blank', 'noopener'); else irA('biblioteca', () => $('#lt'))(); } }); }));

        tenta('caderno', () => grimParse(grimText()).forEach((s, i) => add({ c: 'seu', t: s.title, d: texto(s.body).slice(0, 4000), s: 'No seu grimório', p: 1.05, go: () => { aba('biblioteca'); setTimeout(() => { grimGoTo(i); mira(() => $('#grim-book')); }, 300); } })));
        tenta('arquivo', () => timeMachineVault.forEach(v => add({ c: 'seu', t: v.title, k: v.source, d: texto(v.summary), s: 'No seu arquivo de notícias', p: .9, go: () => { aba('timemachine'); setTimeout(() => openVaultSnapshotModal(v.id), 300); } })));
        tenta('notícias', () => { const tem = new Set(timeMachineVault.map(v => norm(v.title))); liveNewsItems.forEach(v => { if (!tem.has(norm(v.title))) add({ c: 'noticia', t: v.title, k: v.source, d: texto(v.summary), s: [v.source, v.date].filter(Boolean).join(', '), p: .9, go: irA('timemachine', titulo('#live-news-list h4', v.title.slice(0, 40))) }); }); });
        return L;
    }
    const irEmpresa = i => () => { aba('capital'); setTimeout(() => openCorporateModal(i), 300); };
    function irNumero(x) { openDeepDiveModal('Número conferido', x.o + ': ' + x.onde.split(':').pop().trim(), x.v, `<p>${esc(x.n || '')}</p><p>Fonte: ${esc([x.f, x.fd].filter(Boolean).join(', '))}${x.st === 'no' ? ' (não conferido)' : ''}.</p><p>Aparece em ${esc(x.onde)}.</p>`, x.u || ''); }

    // ---------- índice ----------
    let IX = null;
    const PESO = { ti: 10, ar: 10, k: 5, d: 2.2, x: 1.1 };
    function indice() {
        if (IX) return IX;
        const L = fontes(), M = new Map(), por = (w, i, p) => { let m = M.get(w); if (!m) M.set(w, m = new Map()); if ((m.get(i) || 0) < p) m.set(i, p); };
        L.forEach((o, i) => { o.p = o.p || 1; o.ti = o.ti || o.t; o.nt = norm(o.ti); o.pt = o.ti.split(/[:(,/]/).map(norm); Object.keys(PESO).forEach(f => { if (o[f]) pal(o[f]).forEach(w => por(w, i, PESO[f])); }); const j = o.nt.match(/^(?:al|as|ash|ad|an|ar|at|az) (\w{3,})/); if (j) por('al' + j[1], i, PESO.t); });
        const W = [...M.keys()], RZ = new Map(), SM = new Map(), junta = (m, k, w) => { const a = m.get(k); if (a) a.push(w); else m.set(k, [w]); };
        W.forEach(w => { junta(RZ, raiz(w), w); if (/^[a-z]{4,}$/.test(w)) junta(SM, som(w), w); }); W.sort();
        return (IX = { L, M, W, RZ, SM });
    }
    function comeco(W, q) { let a = 0, z = W.length; while (a < z) { const m = (a + z) >> 1; if (W[m] < q) a = m + 1; else z = m; } const r = []; while (a < W.length && W[a].startsWith(q) && r.length < 60) r.push(W[a++]); return r; }
    // palavras do site que valem para a palavra escrita, com a força de cada uma. Só corrige a digitação quando não há nada igual.
    function vale(q) {
        const X = indice(), r = new Map(), poe = (w, f) => { if ((r.get(w) || 0) < f) r.set(w, f); };
        if (X.M.has(q)) poe(q, 1); (X.RZ.get(raiz(q)) || []).forEach(w => poe(w, .85));
        if (q.length >= 2) comeco(X.W, q).forEach(w => poe(w, w.length - q.length <= 3 ? .8 : .62));
        if (!X.M.has(q) && /^[a-z]{4,}$/.test(q)) (X.SM.get(som(q)) || []).forEach(w => poe(w, .75));
        let certo = '';
        if (!r.size && q.length >= 4 && !/\d/.test(q)) {
            const max = q.length >= 8 ? 2 : 1; let melhor = 9; const a = [];
            X.W.forEach(w => { if (w.length < 4) return; const n = dist(q, w, max); if (n <= max) { const peso = n + (w[0] === q[0] ? 0 : .5); a.push([w, peso]); melhor = Math.min(melhor, peso); } });
            const b = a.filter(z => z[1] <= melhor).sort((x, y) => X.M.get(y[0]).size - X.M.get(x[0]).size).slice(0, 4); b.forEach(z => poe(z[0], .6)); if (b.length) certo = b[0][0];
        }
        return { r, certo };
    }

    // ---------- entender ----------
    function entende(t) {
        let q = norm(t); const alvo = [];
        INT.forEach(([c, rx]) => { if (rx.test(q)) { alvo.push(c); } });
        const cat = alvo[0] || ''; let limpo = q;
        if (cat) INT.forEach(([c, rx, fica]) => { if (!fica && alvo.includes(c)) limpo = limpo.replace(new RegExp(rx.source, 'g'), ' '); });
        const P = pal(limpo), U = []; let certos = [];
        for (let i = 0; i < P.length;) {
            let g = null, n = 1;
            for (const s of SIN) for (const m of s) if (m.length && m.length >= n && m.every((w, k) => P[i + k] === w) && (m.length > n || !g)) { g = s; n = m.length; }
            const eu = P.slice(i, i + n), alt = [[eu, 1]]; if (g) g.forEach(m => { if (m.join() !== eu.join()) alt.push([m, .6]); });
            U.push({ eu, alt }); i += n;
        }
        // cada unidade: item -> [nota, palavra que bateu]
        const X = indice();
        const acha = w => { const { r, certo } = vale(w), o = new Map(); if (certo) certos.push(certo); r.forEach((f, x) => { const m = X.M.get(x), raro = Math.log(1 + X.L.length / m.size) / 4; m.forEach((p, i) => { const s = p * f * (.55 + raro); const a = o.get(i); if (!a || a[0] < s) o.set(i, [s, [x]]); }); }); return o; };
        U.forEach(u => { u.m = new Map(); u.alt.forEach(([ws, f], k) => { if (k && ws.some(w => !X.M.has(w))) return; let o = null; ws.forEach(w => { const a = acha(w); if (!o) o = a; else o.forEach((v, i) => { const b = a.get(i); if (b) o.set(i, [Math.min(v[0], b[0]) * 1.1, v[1].concat(b[1])]); else o.delete(i); }); }); if (o) o.forEach((v, i) => { const s = v[0] * f, a = u.m.get(i); if (!a || a[0] < s) u.m.set(i, [s, v[1]]); }); }); });
        return { q, cat, U, certos, vazio: !U.length, frase: U.map(u => u.eu.join(' ')).join(' ') };
    }

    // ---------- procurar ----------
    function procura(t) {
        const E = entende(t), X = indice(); let R = [];
        if (E.vazio) { if (!E.cat) return { E, R, frouxo: false }; X.L.forEach((o, i) => { if (o.c === E.cat) R.push({ o, i, n: o.p, w: [] }); }); const ab = { coz: 'cozinha', livro: 'livros', arabe: 'arabe', num: 'mapa', ideia: 'filosofia', noticia: 'timemachine', arte: 'artes', pessoa: 'filosofia', lugar: 'mapa', tempo: 'territorio' }[E.cat]; X.L.slice(0, Object.keys(ABAS).length).forEach((o, i) => { if (Object.keys(ABAS)[i] === ab) R.unshift({ o, i, n: 9, w: [] }); }); X.L.forEach((o, i) => { if (o.nt === E.q && !R.some(r => r.i === i && r.n === 9)) R.unshift({ o, i, n: 10, w: [] }); }); return { E, R, frouxo: false }; }
        const N = new Map(); E.U.forEach(u => u.m.forEach((v, i) => { const a = N.get(i) || { n: 0, k: 0, w: [] }; a.n += v[0]; a.k++; a.w.push(...v[1]); N.set(i, a); }));
        const tudo = [...N.values()].some(a => a.k === E.U.length), fr = E.frase;
        N.forEach((a, i) => {
            if (tudo ? a.k < E.U.length : E.U.length > 2 && a.k < 2 && [...N.values()].some(b => b.k >= 2)) return; const o = X.L[i]; let n = a.n / E.U.length * o.p * (tudo ? 1 : a.k / E.U.length);
            const nt = o.nt.replace(/^al /, ''), f2 = fr.replace(/^al /, ''); if (nt === f2) n += 9; else if (o.pt.includes(f2)) n += 7; else if (nt.startsWith(f2 + ' ')) n += 5; else if ((' ' + nt + ' ').includes(' ' + f2 + ' ')) n += 3;
            if (o.v) n *= E.cat === 'num' ? 1.3 : .8; if (E.cat) n *= o.c === E.cat ? 2.2 : .7;
            R.push({ o, i, n, w: a.w });
        });
        R.sort((a, b) => b.n - a.n || a.i - b.i);
        const topo = R.length ? R[0].n : 0; R = R.filter(r => r.n > topo * .12).slice(0, 400);
        return { E, R, frouxo: !tudo && E.U.length > 1 };
    }

    // ---------- tela ----------
    let dlg, inp, res, st, chips, filtro = '', sel = 0, itens = [], ultimo = null;
    const EX = ['quem foi Darwish', 'receita com berinjela', 'o que é a Nakba', 'casa em árabe', 'gás de Gaza', 'Deir Yassin'];
    function marca(t, W) { return String(t).split(/([^\s.,;:()«»"“”!?\/–-]+)/).map(p => { const n = semAl(norm(p)); return n && W.has(n) ? `<mark>${esc(p)}</mark>` : esc(p); }).join(''); }
    const frases = t => String(t).replace(/([.!?])\s+/g, '$1\n').split('\n');
    function trecho(o, W, max) {
        const acha = t => { const a = frases(t); return a.findIndex(f => pal(f).some(w => W.has(w))); };
        let t = o.d || ''; if (W.size && t && acha(t) < 0 && o.x && acha(o.x) >= 0) t = o.x;
        const F = frases(t), k = W.size ? Math.max(0, acha(t)) : 0; let s = F.slice(k).join(' '); if (s.length > max) s = s.slice(0, max).replace(/\s+\S*$/, '') + '…'; return marca(s, W);
    }
    function linha(r, k, grande) {
        const o = r.o, W = new Set(r.w), tx = trecho(o, W, grande ? 280 : 120);
        return `<div role="option" id="bu-o${k}" data-k="${k}" class="bu-it${grande ? ' is-g' : ''}" aria-selected="${k === sel}"><span class="bu-tx"><span class="bu-t">${marca(o.t, W)}</span>${o.v ? `<span class="bu-v">${esc(o.v)}</span>` : ''}${tx ? `<span class="bu-d">${tx}</span>` : ''}<span class="bu-s">${esc(grande ? CAT[o.c] + (o.s ? ' · ' + o.s : '') : o.s || CAT[o.c])}</span></span>${o.ar ? `<span class="bu-ar" lang="ar" dir="rtl">${esc(String(o.ar).split('|')[0].trim())}</span>` : ''}</div>`;
    }
    function pinta() {
        if (!dlg) return; const t = inp.value.trim(); itens = []; $('.bu-x', dlg).hidden = !t;
        const pe = $('.bu-pe', dlg); pe.textContent = baixando && !D.livros ? 'Preparando livros, aldeias e receitas…' : faltou.length || nLotes ? 'Uma parte do acervo não chegou; a busca está incompleta. Confira a internet.' : '';
        if (norm(t).length < 2 && !/[\u0621-\u064a]/.test(t)) { filtro = ''; chips.innerHTML = ''; chips.hidden = true; st.textContent = ''; res.innerHTML = ''; res.hidden = true; $('.bu-ex', dlg).hidden = false; inp.setAttribute('aria-expanded', 'false'); inp.removeAttribute('aria-activedescendant'); return; }
        $('.bu-ex', dlg).hidden = true; const { E, R, frouxo } = ultimo = procura(t), G = {};
        R.forEach(r => { (G[r.o.c] || (G[r.o.c] = [])).push(r); }); if (filtro && !G[filtro]) filtro = '';
        const cats = Object.keys(G).sort((a, b) => G[b][0].n - G[a][0].n);
        chips.hidden = cats.length < 2; chips.innerHTML = cats.length < 2 ? '' : `<button type="button" data-c="" aria-pressed="${!filtro}">Tudo <span>${R.length}</span></button>` + cats.map(c => `<button type="button" data-c="${c}" aria-pressed="${c === filtro}">${CAT[c]} <span>${G[c].length}</span></button>`).join('');
        const nota = []; if (E.certos.length) nota.push(`Mostrando “${E.certos.join(' ')}”`); if (E.cat && G[E.cat]) nota.push(`${CAT[E.cat]} primeiro`); if (frouxo && R.length) nota.push('Nada tem todas as palavras; estes têm algumas');
        st.textContent = R.length ? `${R.length} ${R.length === 1 ? 'resultado' : 'resultados'}${nota.length ? '. ' + nota.join('. ') : ''}.` : '';
        let h = ''; const poe = (r, g) => { itens.push(r); return linha(r, itens.length - 1, g); };
        if (!R.length) h = `<div class="bu-nada"><p><b>Não encontrado no site.</b></p><p>Tente outra grafia, uma palavra só, ou o nome em árabe.</p><p><a href="https://pt.wikipedia.org/w/index.php?search=${encodeURIComponent(t)}" target="_blank" rel="noopener noreferrer">Procurar na Wikipédia ↗</a></p></div>`;
        else if (filtro) h = `<div role="group" aria-label="${CAT[filtro]}">${G[filtro].slice(0, 60).map(r => poe(r)).join('')}</div>`;
        else { h = poe(R[0], true); cats.forEach(c => { const g = G[c].filter(r => r !== R[0]); if (!g.length) return; const n = c === cats[0] ? 5 : 3; h += `<div role="group" aria-label="${CAT[c]}"><div class="bu-g" aria-hidden="true">${CAT[c]}</div>${g.slice(0, n).map(r => poe(r)).join('')}`; if (g.length > n) { itens.push({ c }); h += `<div role="option" id="bu-o${itens.length - 1}" data-k="${itens.length - 1}" class="bu-it is-mais" aria-selected="false">Ver os ${G[c].length} de ${CAT[c]}</div>`; } h += '</div>'; }); }
        res.innerHTML = h; res.hidden = false; sel = Math.min(sel, Math.max(0, itens.length - 1)); inp.setAttribute('aria-expanded', String(!!itens.length)); escolhe(sel, true);
    }
    function escolhe(k, quieto) { if (!itens.length) { inp.removeAttribute('aria-activedescendant'); return; } sel = (k + itens.length) % itens.length; $$('[role=option]', res).forEach(e => e.setAttribute('aria-selected', String(+e.dataset.k === sel))); inp.setAttribute('aria-activedescendant', 'bu-o' + sel); if (!quieto) { const e = $('#bu-o' + sel); if (e) e.scrollIntoView({ block: 'nearest' }); } }
    function filtra(c) { filtro = c; sel = 0; pinta(); $('.bu-rol', dlg).scrollTop = 0; }
    function usa(k) { const r = itens[k]; if (!r) return; if (r.c) { filtra(r.c); inp.focus(); return; } vez++; fecha(); try { r.o.go(); } catch (e) { console.error('busca: abrir', e); showToast('Não deu para abrir este resultado.'); } }
    function fecha() { if (dlg && dlg.open) dlg.close(); }
    function monta() {
        dlg = document.createElement('dialog'); dlg.id = 'bu'; dlg.setAttribute('aria-label', 'Buscar no site');
        dlg.innerHTML = `<form role="search"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/></svg><input type="text" id="bu-q" role="combobox" aria-label="Buscar no site inteiro" aria-expanded="false" aria-controls="bu-res" aria-autocomplete="list" placeholder="O que você procura?" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="search" maxlength="120"><button type="button" class="bu-x" hidden>Limpar</button><button type="button" class="bu-f">Fechar</button></form>
            <div class="bu-chips" role="group" aria-label="Mostrar só" hidden></div><div class="bu-rol"><p class="bu-st" role="status"></p><div id="bu-res" role="listbox" aria-label="Resultados" hidden></div>
            <div class="bu-ex"><p>Escreva do seu jeito, em português ou em árabe. Por exemplo:</p><div>${EX.map(x => `<button type="button" data-ex="${esc(x)}">${esc(x)}</button>`).join('')}</div></div></div><p class="bu-pe"></p>`;
        document.body.appendChild(dlg); inp = $('#bu-q', dlg); res = $('#bu-res', dlg); st = $('.bu-st', dlg); chips = $('.bu-chips', dlg);
        let raf = 0; inp.addEventListener('input', () => { filtro = ''; sel = 0; cancelAnimationFrame(raf); raf = requestAnimationFrame(() => { pinta(); $('.bu-rol', dlg).scrollTop = 0; }); });
        dlg.addEventListener('keydown', e => { if (e.isComposing) return; if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { if (!itens.length) return; e.preventDefault(); inp.focus(); escolhe(sel + (e.key === 'ArrowDown' ? 1 : -1)); } });
        $('form', dlg).addEventListener('submit', e => { e.preventDefault(); cancelAnimationFrame(raf); pinta(); if (itens.length) usa(sel); });
        dlg.addEventListener('click', e => {
            if (e.target === dlg) { fecha(); return; } const o = e.target.closest('[role=option]'), b = e.target.closest('button'); if (o) { usa(+o.dataset.k); return; } if (!b) return;
            if (b.classList.contains('bu-f')) fecha(); else if (b.classList.contains('bu-x')) { inp.value = ''; pinta(); inp.focus(); } else if (b.dataset.ex) { inp.value = b.dataset.ex; sel = 0; pinta(); inp.focus(); } else if (b.dataset.c !== undefined) { const c = b.dataset.c; filtra(c); const n = $(`[data-c="${c}"]`, chips); if (n) n.focus(); }
        });
        dlg.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; const o = e.target.closest('[role=option]'); if (o && +o.dataset.k !== sel) escolhe(+o.dataset.k, true); });
    }
    function abre(t) {
        if (!dlg) monta(); if (dlg.open) { inp.focus(); return; }
        IX = null;   // caderno, arquivo e notícias podem ter mudado
        if (typeof t === 'string') inp.value = t; const b = $('.bu-campo'), r = b && b.getBoundingClientRect(); dlg.style.setProperty('--bu-top', Math.max(6, r ? r.top - 6 : 6) + 'px');
        dlg.showModal(); inp.focus(); inp.select(); sel = 0; baixa(); pinta();
    }
    window.BUSCA = { abre, procura, baixa, itens: () => indice().L, get faltou() { return faltou; } };

    // ---------- na barra ----------
    const mac = /Mac|iPhone|iPad/.test(navigator.platform || '');
    addEventListener('keydown', e => {
        const k = (e.ctrlKey || e.metaKey) && !e.altKey && !e.shiftKey && e.key.toLowerCase() === 'k', barra = e.key === '/' && !e.ctrlKey && !e.metaKey && !e.altKey;
        if (!k && !barra) return; const a = e.target; if (barra && a.closest && a.closest('input, textarea, select, [contenteditable]')) return; if ($('dialog[open]:not(#bu)') || $$('[aria-modal="true"]').some(x => x.getClientRects().length)) return;
        e.preventDefault(); abre();
    });
    function liga() { const b = $('.bu-campo'); if (!b) return; b.addEventListener('click', () => abre()); b.title = `Buscar no site (${mac ? '⌘' : 'Ctrl+'}K ou /)`; const s = () => baixa(); b.addEventListener('pointerenter', s, { once: true }); b.addEventListener('focus', s, { once: true }); }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', liga); else liga();
})();
