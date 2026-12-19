// Al-Mizan: Soberania vertical da Cisjordânia (corte esquemático em três faixas). 3.11.0-teste.
// Carregado sob demanda por svCarregar() (navegacao.js) quando a seção #sv chega perto da tela no Atlas.
// Regras de conteúdo: só fatos com fonte e data; nada de fronteiras de Áreas A/B/C ou de aquíferos desenhadas
// como se fossem reais (não há polígonos com licença aberta). O desenho é um esquema sem escala.
// Interação por delegação de eventos (sem onclick nos templates); todo texto passa por esc() e todo link por svUrl().
(function () {
    'use strict';
    if (window.SV && window.SV.ok) { return; }

    const ACESSO = '18 dez. 2026';          // data de acesso das fontes (pesquisa-lista-dados.md, 18/12/2026)

    // ----- fontes (ABNT curta) -----
    const F = {
        oslo: { autor: 'ISRAEL; ORGANIZAÇÃO PARA A LIBERTAÇÃO DA PALESTINA', titulo: 'Israeli-Palestinian Interim Agreement on the West Bank and the Gaza Strip (Oslo II)', resto: 'Washington, DC, 28 set. 1995. Texto publicado pelo Departamento de Assuntos de Negociação da OLP.', u: 'https://www.nad.ps/en/node/4011', curta: 'Acordo Interino (Oslo II)', data: '1995' },
        oslo40: { autor: 'ISRAEL; ORGANIZAÇÃO PARA A LIBERTAÇÃO DA PALESTINA', titulo: 'Israeli-Palestinian Interim Agreement on the West Bank and the Gaza Strip (Oslo II)', resto: 'Washington, DC, 28 set. 1995. Anexo III, Artigo 40, e Apêndice 10 (dados dos aquíferos).', u: 'https://www.nad.ps/en/node/4011', curta: 'Oslo II, Anexo III, Art. 40', data: '1995' },
        bmTel: { autor: 'BANCO MUNDIAL', titulo: '', resto: '[Comunicado de imprensa sobre os estudos de água e de frequências de telecomunicação]. Washington, DC, 20 abr. 2009. Republicado pela UNISPAL.', u: 'https://www.un.org/unispal/?p=208768', curta: 'Banco Mundial, comunicado', data: '20/04/2009' },
        ocha: { autor: 'ESCRITÓRIO DAS NAÇÕES UNIDAS PARA A COORDENAÇÃO DE ASSUNTOS HUMANITÁRIOS (OCHA)', titulo: 'Area C', resto: 'Jerusalém: OCHA oPt, [s.d.].', u: 'https://www.ochaopt.org/content/area-c', curta: 'OCHA, “Area C”', data: 'página atual, acesso em 18/12/2026' },
        alj: { autor: 'AL JAZEERA', titulo: 'What are Areas A, B and C of the occupied West Bank?', resto: 'Doha, 11 set. 2019.', u: 'https://www.aljazeera.com/news/2019/9/11/what-are-areas-a-b-and-c-of-the-occupied-west-bank', curta: 'Al Jazeera', data: '11/09/2019' },
        wiki: { autor: 'WIKIPEDIA', titulo: 'West Bank areas in the Oslo II Accord', resto: 'San Francisco: Wikimedia Foundation, 2026. Verbete apoiado em B’Tselem e OCHA.', u: 'https://en.wikipedia.org/wiki/West_Bank_areas_in_the_Oslo_II_Accord', curta: 'Wikipédia (B’Tselem e OCHA)', data: 'consulta de dez/2026' },
        escwa: { autor: 'UN-ESCWA; BGR', titulo: 'Inventory of Shared Water Resources in Western Asia', resto: 'Beirute: ONU-ESCWA, 2013. Cap. 19: Western Aquifer Basin.', u: 'https://geoportal.un.org/arcgis/sharing/rest/content/items/fd6310b80a5c49c68524476cd6be7c74/data', curta: 'ONU-ESCWA e BGR, inventário', data: '2013' },
        bm09: { autor: 'BANCO MUNDIAL', titulo: 'Assessment of Restrictions on Palestinian Water Sector Development', resto: 'Washington, DC: Banco Mundial, 2009. DOI 10.1596/3056. Licença CC BY 3.0 IGO.', u: 'https://openknowledge.worldbank.org/handle/10986/3056', curta: 'Banco Mundial', data: '2009' }
    };

    // ----- as três faixas -----
    const FAIXAS = [
        {
            id: 'ceu', nome: 'Espaço aéreo e espectro', ar: 'السماء', arTr: 'as-samā’, o céu',
            gancho: 'O céu e as ondas de rádio acima das cidades.',
            acordo: [
                { t: 'Pelo Acordo Interino de 1995 (Oslo II), o espaço aéreo da Cisjordânia ficou sob controle israelense.', f: 'oslo' },
                { t: 'O mesmo acordo trata das telecomunicações e do uso das frequências de rádio e telefone. Ainda não conferimos o artigo exato, por isso ele não é citado aqui.', f: 'oslo' }
            ],
            doc: [
                { t: 'Em 2009, ao lado do estudo sobre a água, o Banco Mundial anunciou um relatório sobre frequências de telecomunicação.', f: 'bmTel' }
            ],
            nums: [],
            semNum: 'Esta faixa não tem número: o acordo trata do tema em texto, e não achamos uma medida aberta e conferida.',
            fontes: ['oslo', 'bmTel'],
            pergunta: 'Um governo pode cuidar de escolas e ruas sem decidir sobre o céu acima delas nem sobre as ondas que levam o sinal do celular. Até onde vai uma autonomia assim?'
        },
        {
            id: 'sup', nome: 'Superfície: Áreas A, B e C', ar: 'الأرض', arTr: 'al-arḍ, a terra',
            gancho: 'Mais de 60% do território é Área C.',
            acordo: [
                { t: 'Oslo II dividiu a Cisjordânia em três áreas. Na A, a Autoridade Palestina tem o controle civil e o da segurança. Na B, tem só o civil, e a segurança fica com Israel. Na C, Israel controla tudo, inclusive o planejamento e as licenças de construção.', f: 'oslo' }
            ],
            doc: [
                { t: 'Segundo a OCHA, “mais de 60% da Cisjordânia é considerada Área C”.', orig: 'Over 60 per cent of the West Bank is considered Area C', f: 'ocha' }
            ],
            nums: [
                { k: 'A', v: 'cerca de 18%', p: 18, l: 'Área A: controle civil e de segurança palestino', f: 'alj', d: 'desde 2000' },
                { k: 'B', v: 'cerca de 22%', p: 22, l: 'Área B: civil palestino, segurança israelense', f: 'wiki', d: 'desde 2000' },
                { k: 'C', v: 'mais de 60%', p: 60, l: 'Área C: controle israelense civil e de segurança', f: 'ocha', d: 'desde 2000' }
            ],
            barra: true,
            cmp: {
                rot: 'Comparar 1995 e 2000',
                titulo: 'Área A: o que o acordo previa na primeira fase e o que vale desde 2000',
                a: { rot: 'No acordo, em 1995 (primeira fase)', v: 'cerca de 3%', p: 3 },
                b: { rot: 'Desde 2000, depois das retiradas de 1998 a 2000', v: 'cerca de 18%', p: 18 },
                f: 'alj',
                nota: 'Para 1995 só temos com fonte o número da Área A; por isso as outras áreas não aparecem nesta comparação.'
            },
            fontes: ['oslo', 'ocha', 'alj', 'wiki'],
            pergunta: 'A Área A reúne as cidades e a menor parte da terra. O que muda quando quem decide onde se pode construir não é quem mora no lugar?'
        },
        {
            id: 'sub', nome: 'Subsolo: a água', ar: 'الماء', arTr: 'al-mā’, a água',
            gancho: 'O Aquífero da Montanha e suas três bacias.',
            acordo: [
                { t: 'A água está no Artigo 40 do Anexo III de Oslo II. Ali, os dois lados estimam as necessidades futuras dos palestinos da Cisjordânia em 70 a 80 milhões de metros cúbicos por ano.', f: 'oslo40' },
                { t: 'O acordo trata o Aquífero da Montanha em três bacias: Ocidental, Nordeste e Oriental.', f: 'oslo40' }
            ],
            doc: [
                { t: 'Sobre a Bacia Ocidental, o inventário da ONU-ESCWA e da BGR diz que Israel controla 100% dela e extrai 94% da água, enquanto os palestinos extraem 6%.', orig: 'controls 100% of the aquifer and abstracts 94% of its water, while Palestinians abstract only 6%', f: 'escwa' },
                { t: 'O Banco Mundial avaliou as restrições ao desenvolvimento do setor de água palestino num estudo aberto, que pode ser lido e reutilizado com crédito.', f: 'bm09' }
            ],
            nums: [
                { k: 'mcm', v: '70 a 80 milhões de m³ por ano', l: 'necessidades futuras palestinas na Cisjordânia, estimadas no acordo', f: 'oslo40', d: '1995' },
                { k: 'oeste', v: '94% e 6%', l: 'extração da Bacia Ocidental: Israel e palestinos', f: 'escwa', d: '2013', split: [94, 6] }
            ],
            bacias: ['Ocidental', 'Nordeste', 'Oriental'],
            semCmp: 'Não há comparação nesta faixa: para a água, ainda não temos com fonte aberta conferida o volume que os palestinos usam hoje, para pôr ao lado dos 70 a 80 milhões de m³ do acordo.',
            fontes: ['oslo40', 'escwa', 'bm09'],
            pergunta: 'A chuva cai nas colinas da Cisjordânia e se infiltra no calcário. Ter a terra em cima garante decidir sobre a água embaixo?'
        }
    ];

    const SV = window.SV = { ok: false, aberta: null, cmp: false };

    function e(v) { return typeof esc === 'function' ? esc(v) : String(v == null ? '' : v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
    function svUrl(u) { const s = String(u || ''); return /^https:\/\//i.test(s) ? (typeof safeUrl === 'function' ? safeUrl(s) : e(s)) : '#'; }
    function fonteCurta(k) { const f = F[k]; return f ? `${f.curta}, ${f.data}` : ''; }
    function abnt(k) {
        const f = F[k]; if (!f) return '';
        return `${e(f.autor)}.${f.titulo ? ' <i>' + e(f.titulo) + '</i>' + (/[?!]$/.test(f.titulo) ? '' : '.') : ''} ${e(f.resto)} Disponível em: <a href="${svUrl(f.u)}" target="_blank" rel="noopener noreferrer">${e(f.u)}<span class="sv-sr"> (abre em nova aba)</span></a>. Acesso em: ${e(ACESSO)}.`;
    }

    // ----- desenho (SVG decorativo; a informação está no texto ao lado) -----
    const ARTE = {
        ceu: `<svg class="sv-art" viewBox="0 0 600 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
            <defs><linearGradient id="sv-g-ceu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" class="sv-c-ceu1"/><stop offset="1" class="sv-c-ceu2"/></linearGradient></defs>
            <rect width="600" height="200" fill="url(#sv-g-ceu)"/>
            <g class="sv-estrelas"><circle cx="70" cy="30" r="1.4"/><circle cx="160" cy="62" r="1"/><circle cx="250" cy="22" r="1.2"/><circle cx="330" cy="70" r="1"/><circle cx="420" cy="34" r="1.5"/><circle cx="540" cy="58" r="1.1"/><circle cx="585" cy="20" r="1"/></g>
            <g class="sv-ondas" fill="none"><path d="M418 200 a52 52 0 0 1 104 0"/><path d="M394 200 a76 76 0 0 1 152 0"/><path d="M368 200 a102 102 0 0 1 204 0"/><path d="M342 200 a128 128 0 0 1 256 0"/></g>
            <path class="sv-mastro" d="M470 200 L470 168 M462 200 L470 168 L478 200" fill="none"/>
            <path class="sv-rota" d="M-10 120 C 120 60, 260 50, 610 86" fill="none"/>
            <path class="sv-aviao" d="M0 -5 L12 0 L0 5 L3 0 Z" transform="translate(300 62) rotate(4)"/>
        </svg>`,
        sup: `<svg class="sv-art" viewBox="0 0 600 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
            <rect width="600" height="200" class="sv-f-ar"/>
            <path class="sv-f-longe" d="M0 118 C 60 92, 110 88, 170 104 S 280 70, 350 88 S 470 64, 530 84 S 590 96, 600 92 L600 200 L0 200 Z"/>
            <path class="sv-f-perto" d="M0 150 C 70 126, 130 118, 200 132 S 320 110, 390 124 S 520 104, 600 128 L600 200 L0 200 Z"/>
            <g class="sv-f-terraco" fill="none"><path d="M40 160 q 40 -10 80 -4"/><path d="M60 172 q 50 -10 100 -4"/><path d="M300 150 q 40 -10 80 -4"/><path d="M320 164 q 50 -10 100 -4"/><path d="M470 148 q 40 -8 80 -2"/></g>
            <g class="sv-f-oliva"><circle cx="96" cy="140" r="5"/><circle cx="112" cy="142" r="4"/><circle cx="352" cy="128" r="5"/><circle cx="366" cy="131" r="4"/><circle cx="512" cy="122" r="4.5"/></g>
            <rect y="196" width="600" height="4" class="sv-f-linha"/>
        </svg>`,
        sub: `<svg class="sv-art" viewBox="0 0 600 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
            <defs><pattern id="sv-p-gota" width="10" height="10" patternUnits="userSpaceOnUse"><circle cx="5" cy="5" r="1.3" class="sv-s-gota"/></pattern></defs>
            <rect width="600" height="200" class="sv-s-rocha"/>
            <path class="sv-s-estrato" d="M0 34 C 120 24, 240 44, 360 32 S 540 26, 600 36 L600 52 C 520 44, 400 56, 300 50 S 80 44, 0 52 Z"/>
            <path class="sv-s-estrato" d="M0 92 C 140 82, 260 102, 380 90 S 560 84, 600 94 L600 106 C 500 100, 380 112, 260 104 S 60 100, 0 108 Z"/>
            <g class="sv-s-carste"><ellipse cx="80" cy="70" rx="7" ry="3"/><ellipse cx="210" cy="64" rx="5" ry="2.4"/><ellipse cx="450" cy="72" rx="6" ry="2.6"/><ellipse cx="540" cy="66" rx="4" ry="2"/></g>
            <g class="sv-s-agua"><path d="M40 150 C 80 128, 160 128, 196 150 C 160 172, 80 172, 40 150 Z"/><path d="M232 154 C 270 132, 350 132, 386 154 C 350 176, 270 176, 232 154 Z"/><path d="M422 150 C 460 128, 530 128, 566 150 C 530 172, 460 172, 422 150 Z"/></g>
            <g fill="url(#sv-p-gota)"><path d="M40 150 C 80 128, 160 128, 196 150 C 160 172, 80 172, 40 150 Z"/><path d="M232 154 C 270 132, 350 132, 386 154 C 350 176, 270 176, 232 154 Z"/><path d="M422 150 C 460 128, 530 128, 566 150 C 530 172, 460 172, 422 150 Z"/></g>
        </svg>`
    };

    function barraAbc(nums, rotulo) {
        return `<div class="sv-barra" role="img" aria-label="${e(rotulo)}">${nums.map(n => `<span class="sv-seg sv-seg-${e(n.k).toLowerCase()}" style="flex:${Number(n.p) || 0} 1 0"><b>${e(n.k)}</b></span>`).join('')}</div>`;
    }

    function faixaHtml(x) {
        const aberto = SV.aberta === x.id;
        const extra = x.barra ? `<span class="sv-b-regua" aria-hidden="true">${x.nums.map(n => `<span class="sv-seg sv-seg-${e(n.k).toLowerCase()}" style="flex:${Number(n.p) || 0} 1 0"><b>${e(n.k)}</b></span>`).join('')}</span>`
            : x.bacias ? `<span class="sv-b-bacias" aria-hidden="true">${x.bacias.map(b => `<span>${e(b)}</span>`).join('')}</span>` : '';
        return `<button type="button" class="sv-faixa sv-faixa-${e(x.id)}${aberto ? ' is-on' : ''}" id="sv-b-${e(x.id)}" data-sv="${e(x.id)}" aria-expanded="${aberto}" aria-controls="sv-p-${e(x.id)}">
                ${ARTE[x.id] || ''}${extra}
                <span class="sv-b-txt">
                    <span class="sv-b-nome">${e(x.nome)} <span class="sv-b-ar" lang="ar" dir="rtl">${e(x.ar)}</span></span>
                    <span class="sv-b-gancho">${e(x.gancho)}</span>
                    <span class="sv-b-acao">${aberto ? 'Fechar o cartão' : 'Abrir o cartão'}</span>
                </span>
            </button>
            <div class="sv-card" id="sv-p-${e(x.id)}" role="region" aria-labelledby="sv-h-${e(x.id)}"${aberto ? '' : ' hidden'}>${aberto ? cartaoHtml(x) : ''}</div>`;
    }

    function itens(lista) {
        return lista.map(it => `<li>${e(it.t)}${it.orig ? ` <span class="sv-orig">No original: <span lang="en">“${e(it.orig)}”</span>.</span>` : ''} <span class="sv-fd">${e(fonteCurta(it.f))}</span></li>`).join('');
    }

    function numsHtml(x) {
        if (!x.nums.length) return `<p class="sv-vazio">${e(x.semNum)}</p>`;
        const lis = x.nums.map(n => `<li class="sv-num">
                <span class="sv-num-v">${e(n.v)}</span>
                <span class="sv-num-l">${e(n.l)}</span>
                ${n.split ? `<span class="sv-split" role="img" aria-label="${e(`Bacia Ocidental: Israel extrai ${n.split[0]}% e os palestinos ${n.split[1]}%`)}"><span class="sv-split-a" style="flex:${n.split[0]} 1 0">Israel ${n.split[0]}%</span><span class="sv-split-b" style="flex:${n.split[1]} 1 0"></span></span><span class="sv-split-leg">Palestinos: ${n.split[1]}%</span>` : ''}
                <span class="sv-fd">Fonte: ${e(fonteCurta(n.f))}${n.d && n.d !== F[n.f].data ? `. Vale ${e(n.d)}` : ''}.</span>
            </li>`).join('');
        const barra = x.barra ? `<figure class="sv-prop">${barraAbc(x.nums, 'Proporção do território: Área A cerca de 18%, Área B cerca de 22%, Área C mais de 60%')}<figcaption>Proporção do território, não posição: as áreas reais são um mosaico de manchas.</figcaption></figure>` : '';
        return `${barra}<ul class="sv-nums">${lis}</ul>`;
    }

    function cmpHtml(x) {
        if (!x.cmp) return x.semCmp ? `<p class="sv-vazio">${e(x.semCmp)}</p>` : '';
        const c = x.cmp, on = SV.cmp;
        const lado = (s, cls) => `<div class="sv-cmp-lado ${cls}"><span class="sv-cmp-rot">${e(s.rot)}</span><span class="sv-cmp-v">${e(s.v)}</span>
                <span class="sv-cmp-trilho" aria-hidden="true"><span style="width:${Math.max(2, Math.min(100, Number(s.p) || 0))}%"></span></span></div>`;
        return `<div class="sv-cmp">
                <button type="button" class="sv-btn" data-sv-cmp="${e(x.id)}" aria-pressed="${on}" aria-controls="sv-cmp-${e(x.id)}">${on ? 'Fechar a comparação' : e(c.rot)}</button>
                <div class="sv-cmp-box" id="sv-cmp-${e(x.id)}"${on ? '' : ' hidden'}>
                    <p class="sv-cmp-t">${e(c.titulo)}</p>
                    <div class="sv-cmp-grade">${lado(c.a, 'is-a')}${lado(c.b, 'is-b')}</div>
                    <p class="sv-fd">Fonte dos dois números: ${e(fonteCurta(c.f))}. ${e(c.nota)}</p>
                </div>
            </div>`;
    }

    function cartaoHtml(x) {
        const ja = svJaGuardada(x);
        return `<h4 class="sv-c-h" id="sv-h-${e(x.id)}" tabindex="-1">${e(x.nome)} <span lang="ar" dir="rtl">${e(x.ar)}</span> <small>(${e(x.arTr)})</small></h4>
            <div class="sv-c-cols">
                <section class="sv-c-bloco"><h5>O que diz o acordo</h5><ul>${itens(x.acordo)}</ul></section>
                <section class="sv-c-bloco"><h5>O que a fonte documenta</h5><ul>${itens(x.doc)}</ul></section>
            </div>
            <section class="sv-c-bloco"><h5>${x.nums.length === 1 ? 'O número' : 'Os números'}</h5>${numsHtml(x)}${cmpHtml(x)}</section>
            <section class="sv-c-bloco sv-c-pensa"><h5>Para pensar</h5><p>${e(x.pergunta)}</p></section>
            <details class="sv-c-ref"><summary>Fontes completas (ABNT)</summary><ol>${x.fontes.map(k => `<li>${abnt(k)}</li>`).join('')}</ol></details>
            <div class="sv-c-acoes">
                <button type="button" class="sv-grim${ja ? ' is-ok' : ''}" data-sv-grim="${e(x.id)}">${ja ? 'Guardado no grimório' : 'Guardar no grimório'}</button>
            </div>`;
    }

    // ----- grimório (mesmo fluxo da ficha da Nakba: ficha nova no fim das notas) -----
    function linha(t) { return String(t || '').replace(/\s+/g, ' ').replace(/={3,}/g, '=').trim(); }
    function tituloGrim(x) { return `=== Soberania vertical: ${linha(x.nome)} ===`; }
    function svJaGuardada(x) { const n = document.getElementById('grimoire-notes'); return !!(n && n.value && n.value.includes(tituloGrim(x))); }
    function svGrim(id, btn) {
        const x = FAIXAS.find(f => f.id === id); if (!x) return;
        const n = document.getElementById('grimoire-notes');
        if (!n || typeof saveGrimoireNotes !== 'function') { if (typeof showToast === 'function') showToast('O grimório não abriu nesta página.'); return; }
        if (typeof GRIM !== 'undefined' && !GRIM.loaded && typeof initGrimoireNotes === 'function') { try { initGrimoireNotes(); } catch (er) { /* segue com o que houver */ } }
        const marca = () => { if (btn) { btn.textContent = 'Guardado no grimório'; btn.classList.add('is-ok'); } };
        const tit = tituloGrim(x);
        if (n.value.includes(tit)) { showToast('Este cartão já está no grimório.'); marca(); return; }
        const L = [];
        L.push('• Esquema didático do Atlas (sem escala; não é mapa de fronteiras)');
        x.acordo.forEach(a => L.push(`• Acordo: ${linha(a.t)} (${linha(fonteCurta(a.f))})`));
        x.doc.forEach(a => L.push(`• Fonte: ${linha(a.t)} (${linha(fonteCurta(a.f))})`));
        x.nums.forEach(m => L.push(`• Número: ${linha(m.v)}, ${linha(m.l)} (${linha(fonteCurta(m.f))})`));
        if (x.cmp) L.push(`• Comparação: ${linha(x.cmp.a.rot)}, ${linha(x.cmp.a.v)}; ${linha(x.cmp.b.rot)}, ${linha(x.cmp.b.v)} (${linha(fonteCurta(x.cmp.f))})`);
        L.push('• Fontes:');
        x.fontes.forEach(k => { const f = F[k]; L.push(`  ◦ ${linha(f.autor)}.${f.titulo ? ' ' + linha(f.titulo) + (/[?!]$/.test(f.titulo) ? '' : '.') : ''} ${linha(f.resto)} ${f.u}. Acesso em: ${ACESSO}.`); });
        L.push(`• Para pensar: ${linha(x.pergunta)}`);
        L.push('• Minha leitura: ');
        L.push('#soberania-vertical #cisjordania');
        n.value += `\n\n${tit}\n${L.join('\n')}\n`;
        saveGrimoireNotes();
        showToast('Cartão guardado no grimório, como uma ficha nova.');
        marca();
    }

    // ----- montagem e eventos -----
    function render(foco) {
        const corpo = document.getElementById('sv-corpo'); if (!corpo) return;
        corpo.innerHTML = `<div class="sv-grade${SV.aberta ? ' tem-aberta' : ''}">
                <span class="sv-prumo" aria-hidden="true"></span>
                ${FAIXAS.map(faixaHtml).join('')}
                ${SV.aberta ? '' : `<div class="sv-dica"><p><b>Escolha uma faixa</b> para abrir o cartão dela aqui.</p><p>Cada cartão traz o que o acordo diz, o que as fontes documentam, os números com fonte e data e uma pergunta para levar ao grimório.</p></div>`}
            </div>`;
        corpo.setAttribute('aria-busy', 'false');
        if (foco) { const el = document.getElementById(foco); if (el) el.focus({ preventScroll: true }); }
    }

    function abrir(id, deTeclado) {
        const fechar = SV.aberta === id;
        SV.aberta = fechar ? null : id;
        SV.cmp = false;
        render('sv-b-' + id);
        if (!fechar) {
            const card = document.getElementById('sv-p-' + id);
            const reduz = document.body.classList.contains('reduce-motion') || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
            if (card && window.innerWidth < 900 && card.getBoundingClientRect().top > window.innerHeight * 0.75 && card.scrollIntoView) {
                card.scrollIntoView({ block: 'nearest', behavior: reduz ? 'auto' : 'smooth' });
            }
            const st = document.getElementById('sv-status');
            if (st) st.textContent = `Cartão aberto: ${FAIXAS.find(f => f.id === id).nome}.`;
            if (deTeclado) { /* o foco fica no botão da faixa; o cartão vem logo depois na ordem de tabulação */ }
        }
    }

    function clique(ev) {
        const t = ev.target.closest('[data-sv], [data-sv-cmp], [data-sv-grim]');
        if (!t || !t.closest('#sv-corpo')) return;
        if (t.hasAttribute('data-sv')) { abrir(t.getAttribute('data-sv'), ev.detail === 0); return; }
        if (t.hasAttribute('data-sv-cmp')) {
            SV.cmp = !SV.cmp;
            const id = t.getAttribute('data-sv-cmp');
            render();
            const b = document.querySelector(`[data-sv-cmp="${id}"]`); if (b) b.focus({ preventScroll: true });
            return;
        }
        if (t.hasAttribute('data-sv-grim')) { svGrim(t.getAttribute('data-sv-grim'), t); }
    }

    function tecla(ev) {
        if (ev.key !== 'Escape' || !SV.aberta) return;
        if (!ev.target.closest || !ev.target.closest('#sv-corpo')) return;
        const id = SV.aberta;
        SV.aberta = null; SV.cmp = false;
        render('sv-b-' + id);
    }

    window.svInit = function svInit() {
        const corpo = document.getElementById('sv-corpo');
        if (!corpo) return;
        if (!SV.ok) {
            corpo.addEventListener('click', clique);
            corpo.addEventListener('keydown', tecla);
            SV.ok = true;
        }
        render();
    };
    window.svAbrirFaixa = function (id) { if (!SV.ok) window.svInit(); if (FAIXAS.some(f => f.id === id) && SV.aberta !== id) abrir(id); };
    // para o QA: dados só de leitura
    window.SV_DADOS = { fontes: F, faixas: FAIXAS };

    window.svInit();
})();
