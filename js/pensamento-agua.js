// Al-Mizan: abas Pensamento e Água e IA.
// Parte 14 de 18. As partes carregam em ordem pelo index.html e dividem as mesmas variáveis globais.
        // ================= 3.2.0: aba Pensamento viva =================
        const TH_PEOPLE = [
            { id: 'alfarabi', db: 'alfarabi', n: 'Al-Farabi', ar: 'الفارابي', b: 870, d: 950, c: 'f', born: 'Farab, na Ásia Central', k: 'A cidade virtuosa',
              p: ['Chamado de "o Segundo Mestre", depois de Aristóteles.', 'Imaginou a cidade virtuosa: uma comunidade organizada para alcançar a felicidade, guiada por quem conhece o bem.', 'Buscou mostrar que Platão e Aristóteles concordavam no essencial.'] },
            { id: 'ibnsina', db: 'ibnsina', n: 'Ibn Sina (Avicena)', ar: 'ابن سينا', b: 980, d: 1037, c: 'f', born: 'Afshana, perto de Bukhara', k: 'Essência e existência',
              p: ['Separou o que uma coisa é (essência, māhiyya) do fato de ela existir (wujūd).', 'Propôs o "homem voador": alguém suspenso no ar, sem sentir nada, ainda saberia que existe.', 'Seu Cânone da Medicina foi manual nas universidades europeias até o século XVII.'] },
            { id: 'ibnkhaldun', db: 'ibnkhaldun', n: 'Ibn Khaldun', ar: 'ابن خلدون', b: 1332, d: 1406, c: 'f', born: 'Túnis', k: 'ʿAṣabiyya e ʿumrān',
              p: ['Criou uma ciência da sociedade humana, o ʿilm al-ʿumrān.', 'A ʿaṣabiyya, a coesão do grupo, explica a subida e a queda das dinastias, que duravam cerca de três gerações.', 'Opôs a vida do campo e do deserto (badāwa) à vida da cidade (ḥaḍāra).'] },
            { id: 'tuqan', db: 'tuqan', f: 1, n: 'Fadwa Tuqan', ar: 'فدوى طوقان', b: 1917, d: 2003, c: 'l', born: 'Nablus', ll: [32.22, 35.26], k: 'A poeta da Palestina',
              p: ['Aprendeu poesia com o irmão, o poeta Ibrahim Tuqan, numa casa que mantinha as mulheres fechadas.', 'Contou essa história na autobiografia "Uma jornada na montanha, uma jornada difícil" (1985).', 'Depois de 1967 escreveu sobre a vida sob ocupação em Nablus.'] },
            { id: 'habibi', db: 'habibi_shibli', n: 'Emile Habibi', ar: 'إميل حبيبي', b: 1922, d: 1996, c: 'l', born: 'Haifa', ll: [32.80, 34.99], k: 'O riso amargo',
              p: ['Escreveu "O Pessotimista" (1974), sátira sobre um palestino que ficou em Israel depois de 1948.', 'Editou o jornal al-Ittihad, em Haifa, e foi deputado pelo Partido Comunista.', 'Recebeu da OLP o Prêmio Al-Quds (1990) e, de Israel, o Prêmio Israel (1992); aceitar os dois causou polêmica.'] },
            { id: 'said', db: 'said', n: 'Edward Said', ar: 'إدوارد سعيد', b: 1935, d: 2003, c: 'l', born: 'Jerusalém', ll: [31.78, 35.23], k: 'Orientalismo',
              p: ['Em "Orientalismo" (1978) mostrou como o Ocidente construiu uma imagem do Oriente que servia à dominação.', 'Escreveu "A Questão da Palestina" (1979).', 'Foi professor de literatura na Universidade Columbia, em Nova York.'] },
            { id: 'kanafani', db: 'kanafani', n: 'Ghassan Kanafani', ar: 'غسان كنفاني', b: 1936, d: 1972, c: 'l', born: 'Akka', ll: [32.92, 35.07], k: 'Literatura de resistência',
              p: ['Em "Homens ao sol" (1963), três refugiados morrem num tanque de água na fronteira.', 'Em 1966 deu o nome de "literatura de resistência" à poesia escrita pelos palestinos sob domínio israelense.', 'Porta-voz da FPLP, foi morto num atentado a bomba em Beirute em 1972.'] },
            { id: 'darwish', db: 'darwish', nk: 'Q2914542', n: 'Mahmoud Darwish', ar: 'محمود درويش', b: 1941, d: 2008, c: 'l', born: 'Al-Birwa, aldeia despovoada em 1948', ll: [32.905, 35.18], k: 'A memória e o exílio',
              p: ['Escreveu "Carteira de identidade" (1964), um dos poemas mais conhecidos da Palestina.', 'Redigiu a Declaração de Independência palestina de 1988.', 'Sua aldeia natal, Al-Birwa, foi despovoada em 1948.'] },
            { id: 'barghouti', db: 'tuqan', n: 'Mourid Barghouti', ar: 'مريد البرغوثي', b: 1944, d: 2021, c: 'l', born: 'Dayr Ghassana, perto de Ramallah', k: 'A volta depois de trinta anos',
              p: ['Em "Eu vi Ramallah" (1997) conta a volta à Palestina depois de 30 anos de exílio.', 'O livro recebeu a Medalha Naguib Mahfouz e saiu em inglês com prefácio de Edward Said.', 'Foi casado com a escritora egípcia Radwa Ashour.'] },
            { id: 'shibli', db: 'habibi_shibli', f: 1, n: 'Adania Shibli', ar: 'عدنية شبلي', b: 1974, d: null, c: 'l', born: 'Palestina', bornIn: 'na Palestina', k: 'O detalhe menor',
              p: ['Em "Um detalhe menor" (2017), um crime de 1949 no Naqab é investigado décadas depois.', 'O livro entrou na lista longa (semifinalistas) do International Booker de 2021.', 'Sua escrita trabalha o silêncio e os detalhes que o arquivo apagou.'] }
        ];
        const TH_LINKS = [
            ['alfarabi', 'ibnsina', 'Ibn Sina contou que só entendeu a Metafísica de Aristóteles depois de ler um tratado de Al-Farabi.'],
            ['ibnsina', 'ibnkhaldun', 'Na Muqaddima, Ibn Khaldun dedica capítulos a criticar os filósofos, Ibn Sina e Al-Farabi entre eles.'],
            ['alfarabi', 'ibnkhaldun', 'Ibn Khaldun conhece e critica a cidade virtuosa de Al-Farabi ao pensar o Estado real.'],
            ['kanafani', 'darwish', 'Em 1966 Kanafani apresentou Darwish ao mundo árabe no livro sobre a literatura de resistência.'],
            ['habibi', 'darwish', 'Darwish trabalhou no jornal al-Ittihad, de Haifa, editado por Habibi.'],
            ['said', 'darwish', 'Amigos de uma vida; Darwish escreveu o poema "Contraponto" em homenagem a Said.'],
            ['said', 'barghouti', 'Said escreveu o prefácio da edição em inglês de "Eu vi Ramallah".'],
            ['habibi', 'shibli', 'Os dois nasceram em lugares que hoje ficam em Israel e escrevem sobre o que 1948 deixou: ele, a vida de quem ficou; ela, um crime de 1949 que o arquivo apagou.']
        ];
        const TH_CONCEPTS = [
            ['فلسفة', 'falsafa', 'filosofia', 'A filosofia de tradição grega escrita em árabe, de Al-Kindi a Ibn Rushd.', 'alfarabi'],
            ['عقل', 'ʿaql', 'intelecto, razão', 'A faculdade de conhecer. Para Al-Farabi e Ibn Sina, o intelecto humano se liga a um intelecto agente.', 'ibnsina'],
            ['وجود', 'wujūd', 'existência', 'Ibn Sina separa a existência da essência (māhiyya): saber o que algo é não prova que exista.', 'ibnsina'],
            ['عصبية', 'ʿaṣabiyya', 'coesão do grupo', 'A solidariedade que dá força a um grupo para tomar o poder; ela se gasta com o luxo da cidade.', 'ibnkhaldun'],
            ['عمران', 'ʿumrān', 'civilização, vida social', 'O objeto da ciência de Ibn Khaldun: como as pessoas vivem juntas, do deserto à cidade.', 'ibnkhaldun'],
            ['استشراق', 'istishrāq', 'orientalismo', 'O saber ocidental sobre o "Oriente" que, segundo Said, inventa o que diz descrever.', 'said'],
            ['أدب المقاومة', 'adab al-muqāwama', 'literatura de resistência', 'Nome dado por Kanafani em 1966 à literatura dos palestinos sob domínio israelense.', 'kanafani'],
            ['منفى', 'manfā', 'exílio', 'Lugar de quem não pode voltar. Tema central de Darwish, Said e Barghouti.', 'darwish']
        ];
        // 3.8.2: B03 — cada frase traz o porquê (why) e cada pessoa uma identidade curta (idf), usados no retorno do desafio
        // e do treino misturado. Frases que só cobravam título e ano viraram frases de compreensão.
        const TH_GAME = [
            ['A cidade virtuosa: uma comunidade organizada para alcançar a felicidade.', 'alfarabi',
             'A "cidade virtuosa" (al-madīna al-fāḍila) é a obra política de Al-Farabi: a cidade como um corpo ordenado para a felicidade, guiado por quem conhece o bem, como o filósofo-rei de Platão.'],
            ['Ganhou o apelido de "o Segundo Mestre": o primeiro era Aristóteles.', 'alfarabi',
             'Al-Farabi recebeu o título por organizar em árabe a lógica e a filosofia de Aristóteles. Ibn Sina contou que só entendeu a Metafísica depois de ler um tratado dele.'],
            ['O "homem voador": alguém suspenso no ar, sem sentir nada, ainda saberia que existe.', 'ibnsina',
             'É o experimento mental de Ibn Sina: sem nenhum dado dos sentidos, a alma ainda sabe que existe. Então a consciência de si não vem do corpo.'],
            ['O que uma coisa é (a essência) não garante que ela exista.', 'ibnsina',
             'É a distinção central de Ibn Sina entre māhiyya (o que a coisa é) e wujūd (o fato de existir). Só no Ser Necessário as duas coincidem.'],
            ['A coesão do grupo, a ʿaṣabiyya, faz e desfaz dinastias em cerca de três gerações.', 'ibnkhaldun',
             'A ʿaṣabiyya é o conceito-chave da Muqaddima de Ibn Khaldun: a solidariedade criada na vida dura do deserto leva um grupo ao poder, e o luxo da cidade a desgasta.'],
            ['Fundou uma ciência da sociedade humana, o ʿilm al-ʿumrān.', 'ibnkhaldun',
             'Ibn Khaldun propôs estudar o ʿumrān, a vida em sociedade, como objeto de uma ciência própria, com causas que se repetem. Por isso é lido como precursor da sociologia.'],
            ['Aprendeu poesia às escondidas, com o irmão, numa casa de Nablus que mantinha as mulheres fechadas, e contou isso numa autobiografia.', 'tuqan',
             'É Fadwa Tuqan. Em "Uma jornada na montanha, uma jornada difícil" (1985), ela conta como o irmão Ibrahim a ensinou a fazer versos apesar do confinamento das mulheres da família.'],
            ['Inventou um herói que é ao mesmo tempo pessimista e otimista para rir, com amargura, da vida dos palestinos que ficaram dentro de Israel depois de 1948.', 'habibi',
             'É Emile Habibi. "O Pessotimista" (1974) junta as duas palavras no nome do herói e usa a sátira para mostrar o absurdo de ser cidadão de segunda classe no próprio país.'],
            ['O "Oriente" dos livros e mapas europeus é uma invenção que ajudou a dominar.', 'said',
             'Edward Said mostra que o "Oriente" dos livros, mapas e romances europeus é uma construção que servia à dominação colonial, e não uma descrição neutra.'],
            ['Três refugiados morrem calados dentro de um tanque de água na fronteira, e alguém pergunta por que não bateram nas paredes.', 'kanafani',
             'É o romance de Ghassan Kanafani. Os refugiados morrem calados, e a pergunta final ("por que vocês não bateram nas paredes do tanque?") critica o silêncio e a passividade depois de 1948.'],
            ['Em 1966 deu o nome de "literatura de resistência" à poesia palestina sob domínio israelense.', 'kanafani',
             'Kanafani, crítico e militante, criou a expressão "adab al-muqāwama" num livro que apresentou ao mundo árabe os poetas palestinos que viviam dentro de Israel, entre eles Darwish.'],
            ['Num poema, um palestino dita seus dados a um funcionário e repete: "Registre! Eu sou árabe".', 'darwish',
             'É "Carteira de identidade" (1964), de Mahmoud Darwish: a ficha da repartição vira afirmação de identidade diante do Estado que tentava apagá-la.'],
            ['O poeta foi chamado para escrever o texto da Declaração de Independência palestina, lida em Argel em 1988.', 'darwish',
             'Darwish, então no Comitê Executivo da OLP, redigiu a Declaração: a voz da memória e do exílio deu forma ao documento que funda o Estado da Palestina.'],
            ['Atravessa a ponte sobre o Jordão depois de 30 anos e descobre que voltar não desfaz a ausência.', 'barghouti',
             'É Mourid Barghouti. Ele atravessa a ponte sobre o Jordão depois de 30 anos e descobre que voltar não desfaz a ausência. A ponte vira o lugar onde um carimbo decide quem se é.'],
            ['Um crime de 1949 no Naqab é investigado, décadas depois, por uma mulher de Ramallah.', 'shibli',
             'É Adania Shibli. O romance põe lado a lado o crime de 1949, contado com frieza, e a busca de uma pesquisadora de Ramallah pelo que o arquivo apagou.']
        ];
        const TH_IDF = {
            alfarabi:   'a cidade virtuosa e a política pensada pela filosofia (século X)',
            ibnsina:    'a metafísica (essência e existência, o "homem voador") e a medicina',
            ibnkhaldun: 'a ʿaṣabiyya, o ciclo das dinastias e a ciência da sociedade (século XIV)',
            tuqan:      'a poesia de uma mulher de Nablus contra o confinamento e, depois de 1967, contra a ocupação',
            habibi:     'a sátira dos palestinos que ficaram em Israel depois de 1948',
            said:       'o orientalismo: como o Ocidente inventou o "Oriente" para dominá-lo',
            kanafani:   'a literatura de resistência e o romance do refugiado',
            darwish:    'a poesia da identidade, da aldeia perdida e do exílio',
            barghouti:  'a volta a Ramallah depois de 30 anos de exílio',
            shibli:     'o silêncio, o arquivo apagado e o crime de 1949 no Naqab'
        };
        TH_PEOPLE.forEach(p => { p.idf = TH_IDF[p.id] || p.k; });
        // 3.8.2: B10 — "nascida" para as autoras, sem ano repetido e com o artigo certo ("na Palestina")
        function thBornLine(p) {
            const nome = p.n.replace(/\s*\(([^)]+)\)\s*$/, ', ou $1');   // "Ibn Sina (Avicena)" vira "Ibn Sina, ou Avicena"
            return `${nome}, ${p.b}–${p.d || 'hoje'}, nascid${p.f ? 'a' : 'o'} ${p.bornIn || 'em ' + p.born}.`;
        }
        const TH = { cur: null, inited: false };

        function thInit() {
            if (TH.inited) return;
            TH.inited = true;
            thRenderLine(); thRenderWeb(); thRenderConcepts();
            qzRegister('th-game', {
                theme: 'Pensadores árabes e palestinos',
                ask: 'Leia a ideia e toque em quem a escreveu ou a pensou.',
                make: () => qzShuffle(TH_GAME).slice(0, 8).map(([t, id, why]) => {
                    const p = TH_PEOPLE.find(x => x.id === id);
                    const optP = qzShuffle([p, ...qzShuffle(TH_PEOPLE.filter(x => x !== p)).slice(0, 3)]);
                    const opts = optP.map(x => x.n);
                    const bio = `<small class="qz-bio">${esc(thBornLine(p))}</small>`;
                    // 3.8.2: B03 — o retorno diz por que a frase é daquela pessoa e do que trata a pessoa marcada
                    return { prompt: `<p class="qz-idea">${esc(t)}</p>`, opts, a: opts.indexOf(p.n), explain: `${esc(why)} ${bio}`,
                        fb: (k, right) => right ? `${esc(why)} ${bio}`
                            : `A resposta é <b>${esc(p.n)}</b>. ${esc(why)}${qzWrongLine(optP[k].n, p.n, { [optP[k].n]: optP[k].idf, [p.n]: p.idf })} ${bio}`,
                        card: { f: `Quem pensou ou escreveu isto? ${t}`, b: `${p.n}. ${why}`, s: 'Desafio: quem pensou isso?' } };
                })
            });
            qzStart('th-game');
            thPick('darwish', true);
        }
        function thX(y) { return y < 1500 ? 4 + (y - 850) / (1450 - 850) * 38 : 52 + (y - 1900) / (2030 - 1900) * 44; }
        function thRenderLine() {
            const box = document.getElementById('th-line'); if (!box) return;
            const now = new Date().getFullYear();
            const rows = { f: 0, l: 0 };
            box.innerHTML = `<div class="tl-in"><div class="tl-axis"><span style="left:4%">850</span><span style="left:23%">1150</span><span style="left:42%">1450</span><span class="tl-gap" style="left:47%">≈</span><span style="left:52%">1900</span><span style="left:74%">1965</span><span style="left:96%">2030</span></div>` +
                TH_PEOPLE.map((p, k) => {
                    const x1 = thX(p.b), x2 = thX(p.d || now), row = p.c === 'f' ? rows.f++ : rows.l++;
                    return `<button class="tl-life c-${p.c}${x2 - x1 < 11 ? ' is-out' : ''}" data-id="${p.id}" style="left:${x1}%;width:${Math.max(2.5, x2 - x1)}%;top:${36 + row * 30}px;--i:${k}" onclick="thPick('${p.id}')" aria-label="${esc(p.n)}, ${p.b} a ${p.d || 'hoje'}"><span>${esc(p.n)}</span></button>`;
                }).join('') + '</div>';
        }
        function thPick(id, silent) {
            const p = TH_PEOPLE.find(x => x.id === id); if (!p) return;
            TH.cur = id;
            document.querySelectorAll('.tl-life, .th-node').forEach(b => b.classList.toggle('is-on', b.dataset.id === id));
            const box = document.getElementById('th-panel'); if (!box) return;
            const links = TH_LINKS.filter(l => l[0] === id || l[1] === id);
            box.innerHTML = `<div class="thp-mono" lang="ar">${p.ar}</div>
                <div class="thp-body">
                    <div class="thp-years">${p.b}–${p.d || 'hoje'} · ${esc(p.born)}</div>
                    <h3>${esc(p.n)}</h3>
                    <div class="thp-k">${esc(p.k)}</div>
                    <ol class="thp-pts">${p.p.map((t, k) => `<li style="--i:${k}">${esc(t)}</li>`).join('')}</ol>
                    ${links.length ? `<div class="thp-links"><b>Conversa com</b>${links.map(l => { const o = TH_PEOPLE.find(x => x.id === (l[0] === id ? l[1] : l[0])); return `<button onclick="thPick('${o.id}')" title="${esc(l[2])}">${esc(o.n)}</button>`; }).join('')}</div>` : ''}
                    <div class="thp-act"><button class="nv-btn is-main" onclick="openThinkerModal('${p.db}')">Ler o estudo completo</button>
                        ${p.ll ? `<button class="nv-btn" onclick="thToAtlas('${p.id}')">Ver ${esc(p.born.split(',')[0])} no Atlas</button>` : ''}
                        <button class="nv-btn" onclick="thToGrim('${p.id}')">Guardar no grimório</button></div>
                </div>`;
            if (!silent) { box.classList.remove('is-anim'); void box.offsetWidth; box.classList.add('is-anim'); }
        }
        function thToAtlas(id) {
            const p = TH_PEOPLE.find(x => x.id === id); if (!p || !p.ll) return;
            if (p.nk && typeof nakbaIrQid === 'function') { nakbaIrQid(p.nk); return; }   // aldeia da camada da Nakba: abre a ficha dela
            switchTab('mapa');
            setTimeout(() => { try { if (typeof mapxGoTo === 'function' && MAPX.ctrl.get(map)) mapxGoTo(map, { lat: p.ll[0], lng: p.ll[1], name: p.born.split(',')[0], ar: p.ar, kind: 'Onde nasceu ' + p.n, desc: p.k }); else map.flyTo(p.ll, 11); } catch (e) { map.setView(p.ll, 11); } }, 450);
        }
        function thToGrim(id) {
            const p = TH_PEOPLE.find(x => x.id === id), n = document.getElementById('grimoire-notes'); if (!p || !n) return;
            n.value += `\n\n=== Pensamento: ${p.n} (${p.b}–${p.d || 'hoje'}) ===\n• ${p.k}\n${p.p.map(t => '• ' + t).join('\n')}\n• Minha leitura: \n#pensamento\n`;
            saveGrimoireNotes(); showToast(`${p.n} guardado no grimório.`);
        }
        function thRenderWeb() {
            const svg = document.getElementById('th-web'); if (!svg) return;
            const pos = { alfarabi: [110, 90], ibnsina: [250, 60], ibnkhaldun: [200, 220], tuqan: [470, 70], habibi: [560, 190], said: [700, 80], kanafani: [640, 290], darwish: [800, 210], barghouti: [880, 70], shibli: [460, 280] };
            svg.innerHTML = `<text x="180" y="300" class="thw-era">séculos IX–XV</text><text x="720" y="320" class="thw-era">séculos XX–XXI</text>` +
                TH_LINKS.map(([a, b, t], k) => `<path d="M${pos[a][0]} ${pos[a][1]} Q ${(pos[a][0] + pos[b][0]) / 2} ${(pos[a][1] + pos[b][1]) / 2 - 40} ${pos[b][0]} ${pos[b][1]}" class="thw-link" style="--i:${k}" data-a="${a}" data-b="${b}"><title>${esc(t)}</title></path>`).join('') +
                TH_PEOPLE.map((p, k) => `<g transform="translate(${pos[p.id][0]} ${pos[p.id][1]})"><g class="th-node c-${p.c}" data-id="${p.id}" style="--i:${k}" tabindex="0" role="button" aria-label="${esc(p.n)}" onclick="thWeb('${p.id}')" onkeydown="if(event.key==='Enter')thWeb('${p.id}')">
                    <circle r="30"/><text class="thw-ar" y="6" lang="ar">${p.ar.split(' ').slice(-1)[0]}</text><text class="thw-n" y="48">${esc(p.n.replace(/ \(.*\)/, ''))}</text></g></g>`).join('');
        }
        function thWeb(id) {
            document.querySelectorAll('.thw-link').forEach(l => l.classList.toggle('is-on', l.dataset.a === id || l.dataset.b === id));
            document.querySelectorAll('.th-node').forEach(n => n.classList.toggle('is-dim', n.dataset.id !== id && !TH_LINKS.some(l => (l[0] === id && l[1] === n.dataset.id) || (l[1] === id && l[0] === n.dataset.id))));
            const cap = document.getElementById('th-web-cap');
            const ls = TH_LINKS.filter(l => l[0] === id || l[1] === id);
            const p = TH_PEOPLE.find(x => x.id === id);
            if (cap) cap.innerHTML = `<b>${esc(p.n)}</b>` + (ls.length ? `<ul>${ls.map(l => `<li>${esc(l[2])}</li>`).join('')}</ul>` : '<p>Sem ligação direta registrada aqui com os outros nomes.</p>') + `<button class="nv-btn" onclick="thPick('${id}');document.getElementById('th-tempo').scrollIntoView({behavior:'smooth'})">Abrir a ficha</button>`;
        }
        function thRenderConcepts() {
            const box = document.getElementById('th-concepts'); if (!box) return;
            box.innerHTML = TH_CONCEPTS.map(([ar, t, pt, d, who], k) => {
                const p = TH_PEOPLE.find(x => x.id === who);
                return `<button class="th-card" style="--i:${k}" onclick="this.classList.toggle('is-flip')" aria-label="Conceito ${esc(t)}: toque para virar">
                    <span class="th-face th-front"><span lang="ar">${ar}</span><b>${esc(t)}</b><small>toque para ver</small></span>
                    <span class="th-face th-back"><b>${esc(pt)}</b><span>${esc(d)}</span><small>pense em ${esc(p ? p.n : '')}</small></span></button>`;
            }).join('');
        }

        // ================= aba Água e IA (3.3.0) — padrão ALCOA =================
        // Cada número tem fonte (Atribuível), texto claro (Legível), data de publicação e de consulta
        // (Contemporâneo), link para a fonte primária (Original) e conferência contra ela (Exato).
        const AG_CHECKED = '10/12/2026';
        const AG_SRC = {
            unu: { a: 'UNU-INWEH, Kaveh Madani', t: 'Global Water Bankruptcy: Living Beyond Our Hydrological Means in the Post-Crisis Era', d: '20/01/2026', u: 'https://unu.edu/inweh/collection/global-water-bankruptcy' },
            unnews: { a: 'ONU News', t: 'World enters era of "global water bankruptcy"', d: '20/01/2026', u: 'https://news.un.org/en/story/2026/01/1166800' },
            madani: { a: 'Madani, K., Water Resources Management 40', t: 'Water Bankruptcy: The Formal Definition (artigo revisado por pares)', d: '2026', u: 'https://doi.org/10.1007/s11269-025-04484-0' },
            aquastat: { a: 'FAO AQUASTAT', t: 'Water use: metodologia e proporções globais de retirada', d: 'página de metodologia, sem data', u: 'https://www.fao.org/aquastat/ar/overview/methodology/water-use/index.html' },
            fao12: { a: 'FAO, Anuário Estatístico 2012', t: 'Water withdrawal: 3 941 km³ retirados em 2005', d: '2012', u: 'https://fao.org/4/i2490e/i2490e04b.pdf' },
            fao25: { a: 'FAO', t: 'Renewable water availability per person plunges 7 percent in a decade (AQUASTAT 2025)', d: '12/12/2025', u: 'https://www.fao.org/newsroom/detail/renewable-water-availability-per-person-plunges-7-percent-in-a-decade-as-global-scarcity-deepens--fao-data-shows/en' },
            li: { a: 'Li, Yang, Islam e Ren, Communications of the ACM', t: 'Making AI Less "Thirsty": Uncovering and Addressing the Secret Water Footprint of AI Models', d: '2025 (preprint desde 2023)', u: 'https://arxiv.org/abs/2304.03271' },
            lbnl: { a: 'Lawrence Berkeley National Laboratory (Shehabi et al.)', t: '2024 United States Data Center Energy Usage Report', d: '19/12/2024', u: 'https://eta-publications.lbl.gov/publications/2024-lbnl-data-center-energy-usage-report' },
            gem: { a: 'Google (relatório técnico, arXiv 2508.15734)', t: 'Measuring the environmental impact of delivering AI at Google scale', d: '21/08/2025', u: 'https://arxiv.org/abs/2508.15734' },
            g26: { a: 'Google', t: '2026 Environmental Report (ano fiscal de 2025)', d: '30/06/2026', u: 'https://sustainability.google/reports/google-2026-environmental-report/' },
            axios: { a: 'Axios', t: "Google's AI boom sends emissions, power use soaring", d: '30/06/2026', u: 'https://www.axios.com/2026/06/30/google-ai-boom-emissions-power-use' },
            iea: { a: 'Agência Internacional de Energia (IEA)', t: 'Energy and AI', d: '10/04/2025', u: 'https://www.iea.org/reports/energy-and-ai' },
            pacinst: { a: 'Pacific Institute (Cooley e Shimabuku)', t: 'How Much Water Do Data Centers Use? And Why Does It Matter?', d: 'setembro de 2026', u: 'https://pacinst.org/wp-content/uploads/2026/09/Issue-Brief_AI-Data-Centers-2026_Final.pdf' },
            wef: { a: 'Fórum Econômico Mundial', t: 'A quarter of all data centres are now in water-stressed areas', d: '2026', u: 'https://www.weforum.org/stories/climate-action-and-waste-reduction/research-data-centres-water-scarcity-understanding-risk' },
            mek: { a: 'Mekonnen e Hoekstra, Ecosystems 15', t: 'A Global Assessment of the Water Footprint of Farm Animal Products', d: '2012', u: 'https://doi.org/10.1007/s10021-011-9517-8' },
            pnas: { a: 'Hoekstra e Mekonnen, PNAS 109(9)', t: 'The water footprint of humanity', d: '13/02/2012', u: 'https://doi.org/10.1073/pnas.1109936109' },
            reuters: { a: 'Reuters (Ramadan Abed e Nidal al-Mughrabi), republicado pelo Yahoo', t: 'Terrible thirst hits Gaza with polluted aquifers and broken pipelines', d: '06/08/2025', u: 'https://www.yahoo.com/news/articles/terrible-thirst-hits-gaza-polluted-080458295.html' },
            hrw: { a: 'Human Rights Watch', t: 'Extermination and Acts of Genocide: Israel Deliberately Depriving Palestinians in Gaza of Water', d: '19/12/2024', u: 'https://www.hrw.org/report/2024/12/19/extermination-and-acts-genocide/israel-deliberately-depriving-palestinians-gaza' },
            techradar: { a: 'TechRadar', t: "Today I learned a single Google Gemini query uses about five drops of water, but that's not the whole truth", d: '2026', u: 'https://www.techradar.com/pro/today-i-learned-a-single-google-gemini-query-uses-about-five-drops-of-water-but-thats-not-the-whole-truth' },
            wb: { a: 'Banco Mundial (dados da FAO AQUASTAT)', t: 'Indicador ER.H2O.FWST.ZS: nível de estresse hídrico', d: 'consulta ao vivo', u: 'https://data.worldbank.org/indicator/ER.H2O.FWST.ZS' }
        };
        // valores em litros, para a régua das escalas
        const AG_SCALE = [
            { v: 0.00026, n: '1 pergunta ao Gemini', lv: 'dn', s: 'gem', note: 'Mediana de um texto no app Gemini: 0,26 mL, só a água de resfriamento no data center.' },
            { v: 4, n: '1 pessoa em Gaza, 1 dia', lv: 'un', s: 'reuters', note: 'Consumo médio de 3 a 5 litros por pessoa por dia em agosto de 2025, segundo a Oxfam.' },
            { v: 15, n: 'Mínimo de emergência por dia', lv: 'dn', s: 'reuters', note: 'Padrão humanitário da ONU: 15 litros por pessoa por dia para beber, cozinhar e se lavar.' },
            { v: 165, n: 'Uso doméstico em Israel, 1 dia', lv: 'uf', s: 'reuters', note: 'Média do uso doméstico, segundo o Escritório Central de Estatísticas de Israel. Contando mais usos, a B\'Tselem dá 247 litros (2020).' },
            { v: 550, n: '1 kg de carne bovina (água azul)', lv: 'df', s: 'mek', note: 'Só a água de rios e aquíferos usada na produção (média global).' },
            { v: 15415, n: '1 kg de carne bovina (pegada total)', lv: 'un', s: 'mek', note: 'Inclui a chuva que regou pasto e ração (água verde) e a água para diluir poluição (cinza).' },
            { v: 41.26e9, n: 'Google, consumo total de 2025', lv: 'uf', s: 'axios', note: '10,9 bilhões de galões, alta de 34% sobre 2024, segundo o relatório ambiental de 2026 da empresa; a maior parte do aumento veio dos data centers.' },
            { v: 66e9, n: 'Data centers dos EUA, resfriamento, 2023', lv: 'dn', s: 'lbnl', note: 'Cerca de 17,4 bilhões de galões consumidos diretamente no local.' },
            { v: 800e9, n: 'Data centers dos EUA, água da eletricidade, 2023', lv: 'un', s: 'lbnl', note: 'Cerca de 211 bilhões de galões consumidos pelas usinas que geram a energia dos data centers: uns 12 vezes o resfriamento direto.' },
            { v: 4.2e12, n: 'IA no mundo, retirada projetada para 2027', lv: 'df', s: 'li', note: 'Estimativa mínima: 4,2 a 6,6 bilhões de m³ de retirada (resfriamento e eletricidade).' },
            { v: 3.941e15, n: 'Toda a retirada de água do mundo', lv: 'uf', s: 'fao12', note: '3 941 km³ em 2005, último total global publicado pela FAO no anuário de 2012.' }
        ];
        const AG = { inited: false, newsQ: 'ia', calcN: 20, ind: false };

        function agSrc(k, extra) {
            const s = AG_SRC[k]; if (!s) return '';
            return `<a class="ag-src" href="${s.u}" target="_blank" rel="noopener noreferrer" title="${esc(s.t)}"><b>${esc(s.a)}</b> · ${esc(s.d)}${extra ? ' · ' + esc(extra) : ''}</a>`;
        }
        function agFmtL(v) {
            if (v < 0.001) return (v * 1e6).toLocaleString('pt-BR', { maximumFractionDigits: 0 }) + ' µL';
            if (v < 1) return (v * 1000).toLocaleString('pt-BR', { maximumFractionDigits: 2 }) + ' mL';
            if (v < 1e3) return v.toLocaleString('pt-BR', { maximumFractionDigits: 1 }) + ' L';
            if (v < 1e6) return (v / 1e3).toLocaleString('pt-BR', { maximumFractionDigits: 1 }) + ' mil L';
            if (v < 1e9) return (v / 1e6).toLocaleString('pt-BR', { maximumFractionDigits: 1 }) + ' milhões de L';
            if (v < 1e12) return (v / 1e9).toLocaleString('pt-BR', { maximumFractionDigits: 1 }) + ' bilhões de L';
            if (v < 1e15) return (v / 1e12).toLocaleString('pt-BR', { maximumFractionDigits: 1 }) + ' trilhões de L';
            return (v / 1e15).toLocaleString('pt-BR', { maximumFractionDigits: 2 }) + ' quatrilhões de L';
        }

        function agInit() {
            if (AG.inited) return;
            AG.inited = true;
            agRenderSources();
            agScale();
            agCounters();
            document.querySelectorAll('#ag-mini [data-src]').forEach(el => { el.insertAdjacentHTML('beforeend', agSrc(el.dataset.src, el.dataset.srcx)); });
        }

        // ---------- contadores da falência hídrica ----------
        function agCounters() {
            const els = document.querySelectorAll('#ag-mini .ag-count');
            const run = el => {
                const to = parseFloat(el.dataset.to), dec = +(el.dataset.dec || 0), suf = el.dataset.suf || '';
                if (motionOff()) { el.textContent = to.toLocaleString('pt-BR', { minimumFractionDigits: dec, maximumFractionDigits: dec }) + suf; return; }
                const t0 = performance.now();
                const st = now => { const k = Math.min(1, (now - t0) / 1600), e = 1 - Math.pow(1 - k, 3); el.textContent = (to * e).toLocaleString('pt-BR', { minimumFractionDigits: dec, maximumFractionDigits: dec }) + suf; if (k < 1) requestAnimationFrame(st); };
                requestAnimationFrame(st);
            };
            if (!('IntersectionObserver' in window)) { els.forEach(run); return; }
            const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { io.unobserve(e.target); run(e.target); } }), { threshold: .4 });
            els.forEach(el => io.observe(el));
        }

        // ---------- régua das escalas (logarítmica) ----------
        function agScale() {
            const box = document.getElementById('ag-scale'); if (!box) return;
            const lo = -4, hi = 16;
            const x = v => ((Math.log10(v) - lo) / (hi - lo) * 100);
            let ticks = '';
            for (let p = lo; p <= hi; p += 2) ticks += `<span style="left:${x(Math.pow(10, p))}%">10<sup>${p}</sup></span>`;
            box.innerHTML = `<div class="ags-in"><div class="ags-track"><div class="ags-axis">${ticks}</div>` + AG_SCALE.map((it, k) => `<button class="ags-dot lv-${it.lv}${it.s === 'gem' ? ' is-ai' : ''}${/IA|Google|data centers/.test(it.n) ? ' is-tech' : ''}" style="left:${x(it.v).toFixed(2)}%;--i:${k}" onclick="agScalePick(${k})" aria-label="${esc(it.n)}: ${agFmtL(it.v)}"><i></i><span>${esc(it.n)}</span></button>`).join('') + '</div></div>';
            agScalePick(0);
        }
        function agScalePick(k) {
            const it = AG_SCALE[k], out = document.getElementById('ag-scale-info'); if (!it || !out) return;
            document.querySelectorAll('.ags-dot').forEach((d, j) => d.classList.toggle('is-on', j === k));
            const ref = AG_SCALE[0].v;
            out.innerHTML = `<div class="agsi-v">${agFmtL(it.v)}</div><div><b>${esc(it.n)}</b><p>${esc(it.note)}</p>
                ${k ? `<p class="agsi-x">É o mesmo que cerca de <b>${Math.round(it.v / ref).toLocaleString('pt-BR')}</b> perguntas medianas ao Gemini <small>(cálculo nosso: ${agFmtL(it.v)} ÷ 0,26 mL)</small>.</p>` : '<p class="agsi-x">Cada degrau da régua multiplica por 100. O último ponto é cerca de 15 quintilhões de vezes o primeiro.</p>'}
                ${agSrc(it.s)}</div>`;
            out.classList.remove('is-in'); void out.offsetWidth; out.classList.add('is-in');
        }

        // ---------- calculadora pessoal ----------
        function agCalc(n) {
            AG.calcN = Math.max(0, Math.min(500, +n || 0));
            const box = document.getElementById('ag-calc-out'); if (!box) return;
            const lab = document.getElementById('ag-calc-n'); if (lab) lab.textContent = AG.calcN;
            const ind = AG.ind ? 800 / 66 : 0;
            const perYear = AG.calcN * 0.26e-3 * 365 * (1 + ind);
            const burger = 0.15 * 15415, gazaDay = 4;
            box.innerHTML = `<div class="agc-big">${agFmtL(perYear)} <small>por ano</small></div>
                <div class="agc-cmp">
                    <div><b>${(perYear / burger * 100).toLocaleString('pt-BR', { maximumFractionDigits: 1 })}%</b><span>da água de um único hambúrguer de 150 g (≈2 312 L: 0,15 kg × 15 415 L/kg, Mekonnen e Hoekstra)</span></div>
                    <div><b>${(perYear / gazaDay).toLocaleString('pt-BR', { maximumFractionDigits: 0 })}</b><span>dias de água de uma pessoa em Gaza em agosto de 2025 (≈4 L/dia, Oxfam)</span></div>
                </div>
                <p class="agc-how">Conta: ${AG.calcN} perguntas × 0,26 mL × 365 dias${AG.ind ? ' × 13,1 (somando a água da eletricidade na proporção dos EUA em 2023: 800 ÷ 66 bilhões de litros = 12,1, mais o resfriamento)' : ''}. Vale para perguntas de texto medianas; imagens, vídeos e modelos de raciocínio gastam mais.</p>`;
        }
        function agCalcInd(on) { AG.ind = !!on; agCalc(AG.calcN); }

        // ---------- Banco Mundial: estresse hídrico ----------

        // ---------- notícias ao vivo (GDELT) ----------
        const AG_NEWS_Q = {
            ia: '("data center" OR "data centre" OR "artificial intelligence" OR "inteligência artificial") water',
            falencia: '("water bankruptcy" OR "water scarcity" OR "escassez hídrica" OR "crise hídrica")',
            gaza: '(Gaza OR "West Bank") water'
        };
        async function agNews(q) {
            AG.newsQ = q;
            document.querySelectorAll('[data-agq]').forEach(b => b.classList.toggle('is-on', b.dataset.agq === q));
            const box = document.getElementById('ag-news'); if (!box) return;
            box.innerHTML = Array.from({ length: 4 }, () => '<div class="ag-nskel"></div>').join('');
            try {
                const url = `https://api.gdeltproject.org/api/v2/doc/doc?query=${encodeURIComponent(AG_NEWS_Q[q])}&mode=artlist&format=json&maxrecords=24&sort=datedesc&timespan=1month`;
                const r = await gdeltFetch(url);
                const j = await r.json();
                const seen = new Set();
                const arts = (j.articles || []).filter(a => { const k = (a.title || '').toLowerCase().slice(0, 60); if (seen.has(k)) return false; seen.add(k); return true; }).slice(0, 12);
                if (!arts.length) throw new Error('vazio');
                const when = new Date().toLocaleString('pt-BR');
                box.innerHTML = arts.map((a, k) => {
                    const d = a.seendate ? `${a.seendate.slice(6, 8)}/${a.seendate.slice(4, 6)}/${a.seendate.slice(0, 4)}` : '';
                    return `<article class="ag-ncard" style="--i:${k}">
                        ${a.socialimage ? `<div class="nv-thumb"><img src="${safeUrl(a.socialimage)}" loading="lazy" alt="" onerror="this.parentElement.classList.add('is-empty')"></div>` : `<div class="nv-thumb is-wait"><img data-og="${safeUrl(a.url)}" alt=""></div>`}
                        <div class="nv-body"><div class="nv-meta"><span>${esc(a.domain || '')}</span><span>${esc(d)}</span><span>${esc(a.language || '')}</span></div>
                        <h4><a href="${safeUrl(a.url)}" target="_blank" rel="noopener noreferrer">${esc(a.title || '')}</a></h4>
                        <div class="nv-act"><button class="nv-btn" onclick="agNewsSave(${k})">Guardar no arquivo</button></div></div></article>`;
                }).join('') + `<p class="ag-ncap">Fonte: GDELT Project, busca automática nas últimas 4 semanas, consultada em ${when}. Notícia não é estudo: confira a matéria e a fonte que ela cita.</p>`;
                AG.arts = arts;
                nvOgObserve(box);
            } catch (e) {
                const s = encodeURIComponent({ ia: 'data center água inteligência artificial', falencia: 'falência hídrica ONU', gaza: 'Gaza água' }[q]);
                box.innerHTML = `<div class="nv-empty"><p>A busca automática não respondeu agora (o GDELT limita pedidos). Enquanto isso:</p><div class="nv-act"><a class="nv-btn" target="_blank" rel="noopener" href="https://news.google.com/search?q=${s}&hl=pt-BR">Google Notícias</a><a class="nv-btn" target="_blank" rel="noopener" href="https://www.bing.com/news/search?q=${s}">Bing Notícias</a><button class="nv-btn is-main" onclick="agNews('${q}')">Tentar de novo</button></div></div>`;
            }
        }
        function agNewsSave(k) {
            const a = (AG.arts || [])[k]; if (!a) return;
            if (timeMachineVault.some(v => v.url === a.url)) { showToast('Essa matéria já está no arquivo.'); return; }
            const id = 'AG-' + Date.now().toString(36);
            timeMachineVault.unshift({ id, title: a.title, source: a.domain, url: a.url, body: `Guardada na aba Água e IA. Visto pelo GDELT em ${a.seendate || 's/d'}.`, savedAt: new Date().toLocaleString('pt-BR'), articlePhotoUrl: a.socialimage || '', autoSaved: false });
            renderNewsAndTimeMachine();
            showToast('Guardada em Notícias › Meu arquivo.');
        }

        // ---------- ambiente de pesquisa (OpenAlex) ----------
        const AG_PRESETS = [
            ['Pegada hídrica da IA', 'water footprint artificial intelligence data center'],
            ['Falência hídrica', 'water bankruptcy'],
            ['Água em Gaza', 'Gaza water crisis'],
            ['Água virtual e comércio', 'virtual water trade'],
            ['Aquífero costeiro de Gaza', 'Gaza coastal aquifer'],
            ['Data centers e água local', 'data center water consumption local impact'],
            ['Escassez hídrica no Oriente Médio', 'water scarcity Middle East North Africa'],
            ['Hidropolítica do Jordão', 'Jordan River hydropolitics']
        ];
        function agPreset(k) { const i = document.getElementById('ag-q'); if (i) i.value = AG_PRESETS[k][1]; agSearch(); }
        function agAbstract(inv) {
            if (!inv) return '';
            const w = []; Object.entries(inv).forEach(([t, ps]) => ps.forEach(p => { w[p] = t; }));
            return w.join(' ');
        }
        async function agSearch() {
            const q = (document.getElementById('ag-q') || {}).value || '';
            const box = document.getElementById('ag-results'); if (!box) return;
            if (!q.trim()) { box.innerHTML = '<p class="lang-muted">Escreva um tema ou toque num atalho.</p>'; return; }
            const y = (document.getElementById('ag-year') || {}).value || '2018';
            const oa = (document.getElementById('ag-oa') || {}).checked;
            const sort = (document.getElementById('ag-sort') || {}).value || 'relevance_score:desc';
            const filters = [`from_publication_date:${y}-01-01`, 'type:article|review|preprint|report|book-chapter'];
            if (oa) filters.push('open_access.is_oa:true');
            box.innerHTML = '<div class="ag-nskel"></div><div class="ag-nskel"></div>';
            try {
                const url = `https://api.openalex.org/works?search=${encodeURIComponent(q)}&filter=${filters.join(',')}&sort=${sort}&per_page=12&select=id,doi,display_name,publication_year,publication_date,cited_by_count,authorships,primary_location,open_access,abstract_inverted_index,type&mailto=almizan.estudos@example.org`;
                const r = await fetch(url);
                const j = await r.json();
                const res = j.results || [];
                AG.works = res;
                const when = new Date().toLocaleString('pt-BR');
                if (!res.length) { box.innerHTML = '<p class="lang-muted">Nada encontrado. Tente palavras em inglês ou um período maior.</p>'; return; }
                box.innerHTML = `<p class="ag-rcap">${(j.meta && j.meta.count || res.length).toLocaleString('pt-BR')} trabalhos no OpenAlex · mostrando 12 · consultado em ${when}</p>` + res.map((w, k) => {
                    const au = (w.authorships || []).slice(0, 3).map(a => a.author && a.author.display_name).filter(Boolean).join(', ') + ((w.authorships || []).length > 3 ? ' et al.' : '');
                    const ven = w.primary_location && w.primary_location.source ? w.primary_location.source.display_name : '';
                    const link = (w.open_access && w.open_access.oa_url) || w.doi || w.id;
                    const ab = agAbstract(w.abstract_inverted_index);
                    return `<article class="ag-work" style="--i:${k}">
                        <div class="agw-meta"><span>${w.publication_year || ''}</span>${ven ? `<span>${esc(ven)}</span>` : ''}<span>${w.cited_by_count || 0} citações</span>${w.open_access && w.open_access.is_oa ? '<span class="ag-oa">acesso aberto</span>' : ''}</div>
                        <h4><a href="${safeUrl(link)}" target="_blank" rel="noopener noreferrer">${esc(w.display_name || '')}</a></h4>
                        <p class="agw-au">${esc(au)}</p>
                        ${ab ? `<details><summary>Resumo</summary><p>${esc(ab.slice(0, 1400))}${ab.length > 1400 ? '…' : ''}</p></details>` : ''}
                        <div class="nv-act">${w.doi ? `<a class="nv-btn" href="${safeUrl(w.doi)}" target="_blank" rel="noopener">DOI</a>` : ''}<button class="nv-btn" onclick="agCite(${k})">Copiar referência</button><button class="nv-btn" onclick="agToGrim(${k})">Guardar no grimório</button></div>
                    </article>`;
                }).join('') + '<p class="ag-ncap">Fonte: OpenAlex (OurResearch), catálogo aberto de produção científica. Número de citações conforme o OpenAlex na data da consulta.</p>';
            } catch (e) {
                box.innerHTML = `<p class="lang-muted">O OpenAlex não respondeu agora. Busque direto em <a target="_blank" rel="noopener" href="https://openalex.org/works?search=${encodeURIComponent(q)}">openalex.org</a> ou <a target="_blank" rel="noopener" href="https://scholar.google.com/scholar?q=${encodeURIComponent(q)}">Google Acadêmico</a>.</p>`;
            }
        }
        function agRef(w) {
            const au = (w.authorships || []).map(a => a.author && a.author.display_name).filter(Boolean);
            const fmt = n => { const p = n.trim().split(/\s+/); const last = p.pop(); return last.toUpperCase() + (p.length ? ', ' + p.map(x => x[0] + '.').join(' ') : ''); };
            const aus = au.length > 3 ? fmt(au[0]) + ' et al.' : au.map(fmt).join('; ');
            const ven = w.primary_location && w.primary_location.source ? w.primary_location.source.display_name : '';
            return `${aus}. ${w.display_name}.${ven ? ' ' + ven + ',' : ''} ${w.publication_year || 's.d.'}.${w.doi ? ' DOI: ' + w.doi.replace('https://doi.org/', '') + '.' : ''} Disponível em: ${(w.open_access && w.open_access.oa_url) || w.doi || w.id}. Acesso em: ${new Date().toLocaleDateString('pt-BR')}.`;
        }
        function agCite(k) {
            const w = (AG.works || [])[k]; if (!w) return;
            const t = agRef(w);
            (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(() => showToast('Referência copiada (formato próximo da ABNT; confira antes de usar).')).catch(() => { prompt('Copie a referência:', t); });
        }
        function agToGrim(k) {
            const w = (AG.works || [])[k], n = document.getElementById('grimoire-notes'); if (!w || !n) return;
            n.value += `\n\n=== Leitura: ${w.display_name} (${w.publication_year || 's.d.'}) ===\n• Referência: ${agRef(w)}\n• Citações no OpenAlex em ${new Date().toLocaleDateString('pt-BR')}: ${w.cited_by_count || 0}\n• Por que importa: \n#agua #pesquisa\n`;
            saveGrimoireNotes(); showToast('Guardado no grimório com a referência.');
        }

        // ---------- lista de fontes ----------
        function agRenderSources() {
            const box = document.getElementById('ag-sources'); if (!box) return;
            const used = new Set([...document.querySelectorAll('#ag-mini [data-src]')].map(e => e.dataset.src).concat(AG_SCALE.map(x => x.s)));
            box.innerHTML = Object.keys(AG_SRC).filter(k => used.has(k)).map(k => AG_SRC[k]).map((s, k) => `<li style="--i:${k}"><a href="${s.u}" target="_blank" rel="noopener noreferrer">${esc(s.t)}</a><span>${esc(s.a)} · publicado: ${esc(s.d)} · conferido em ${AG_CHECKED}</span></li>`).join('');
        }

        // anima o gráfico de rosca e os galões quando a aba abre
        function agFill() {
            const C = 2 * Math.PI * 38;
            const parts = [['ag-d1', .69, 0], ['ag-d2', .19, .69], ['ag-d3', .12, .88]];
            parts.forEach(([id, f, off]) => { const c = document.getElementById(id); if (!c) return; c.style.strokeDashoffset = (-off * C).toFixed(2); requestAnimationFrame(() => { c.style.strokeDasharray = `${(f * C - .6).toFixed(2)} ${C.toFixed(2)}`; }); });
            const g = document.getElementById('ag-gaza');
            if (g && 'IntersectionObserver' in window) { const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { g.classList.add('is-on'); io.disconnect(); } }), { threshold: .3 }); io.observe(g); }
            else if (g) g.classList.add('is-on');
        }

