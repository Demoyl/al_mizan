/* Al-Mizan 4.3.2: o "!" no canto de cada função. Toque e ele diz para que serve e como usar.
   A: lista de explicações. a = aba; s = onde o "!" entra (título, ou barra de botões com m: 'fim'); t = nome; o = para que serve; p = passos; d = dica. */
(function () {
    'use strict';
    const $ = (s, r) => (r || document).querySelector(s), quieto = () => typeof motionOff === 'function' && motionOff();
    const h = (raiz, texto) => [...document.querySelectorAll(raiz)].find(e => e.textContent.replace(/\s+/g, ' ').trim().startsWith(texto));
    const A = [
        // Hoje
        { a: 'hoje', h: ['#sec-hoje h2', 'Últimas notícias'], t: 'Últimas notícias', o: 'Um resumo do que os jornais publicaram há pouco.', p: ['Toque numa manchete para abrir a matéria.', '"Ver todas e arquivar" leva para a aba Notícias, onde dá para guardar.'] },
        { a: 'hoje', h: ['#sec-hoje h2', 'Revisar agora'], t: 'Revisar agora', o: 'Mostra quantos cartões de memória estão na hora de rever.', p: ['Toque no botão para abrir os cartões.', 'Responda de cabeça, vire e diga se foi fácil ou difícil.', 'O site calcula o dia de mostrar cada cartão de novo.'] },
        { a: 'hoje', h: ['#sec-hoje h2', 'Treino misturado'], t: 'Treino misturado', o: 'Dez perguntas de temas diferentes, embaralhadas.', p: ['Toque em "Treinar agora".', 'Pense na resposta antes de abrir as opções.', 'Escolha uma. O site explica o porquê na hora.'], d: 'Misturar assuntos parecidos ajuda a separar um do outro.' },
        { a: 'hoje', h: ['#sec-hoje h2', 'O que você sabe'], t: 'O que você sabe de verdade', o: 'Um retrato por assunto, feito com as suas respostas.', p: ['Responda perguntas em qualquer aba.', 'Volte aqui para ver em que assunto você acerta e em qual erra.'], d: 'No começo fica vazio. Ele só conta depois que você responde.' },
        { a: 'hoje', h: ['#sec-hoje h2', 'Verbete do dia'], t: 'Verbete do dia', o: 'Um texto da Wikipédia por dia sobre os temas do site.', p: ['Leia o resumo aqui.', '"Outro verbete" sorteia mais um.'], d: 'Precisa de internet.' },
        { a: 'hoje', h: ['#sec-hoje h2', 'Neste dia'], t: 'Neste dia', o: 'O que aconteceu nesta mesma data em outros anos.', p: ['Toque num fato para ler mais, quando houver link.'], d: 'Vem da Wikipédia, então precisa de internet.' },
        // Território
        { a: 'territorio', h: ['#sec-territorio h2.hist-h', 'A Palestina no tempo'], t: 'A Palestina no tempo', o: 'O mesmo mapa em várias datas, de 1878 até hoje.', p: ['Escolha uma data na linha embaixo do mapa.', 'O mapa e o texto mudam juntos.', 'Toque numa mancha ou num ponto do mapa para saber o que é.', 'As caixas embaixo do texto abrem fontes, teoria e um teste.'] },
        { a: 'territorio', s: '.hist-tools', m: 'fim', t: 'Botões do mapa', o: 'Quatro jeitos de ver o mapa mudar.', p: ['<b>Reproduzir:</b> passa as datas sozinho.', '<b>Contar a história:</b> vai fase por fase, com texto.', '<b>Comparar duas fases:</b> põe uma cortina no mapa. Arraste a cortina e escolha a data de cada lado.', '<b>Antes e hoje:</b> mostra as fotos aéreas dos anos 1940 sobre o satélite atual.'] },
        // Atlas
        { a: 'mapa', s: '#measure-btn', m: 'depois', t: 'Ferramentas do mapa', o: 'Escolher o que aparece e medir distâncias.', p: ['Os botões do alto levam o mapa para cada região.', 'As caixinhas de marcar ligam e desligam as camadas.', '<b>Medir distância:</b> aperte e depois toque em dois lugares do mapa.', 'A lupa busca um lugar pelo nome.'] },
        { a: 'mapa', h: ['#sv-h', ''], t: 'Soberania vertical', o: 'Mostra que o controle da terra tem andares: céu, chão e subsolo.', p: ['Arraste para girar. Com dois dedos, aproxime.', 'Toque numa camada: a maquete chega perto e o cartão abre embaixo.', '"Separar as camadas" levanta o céu e abaixa o subsolo.', '"Pintar A, B e C" divide a terra em cem quadros.', '"Desenho" troca a maquete pelo corte antigo.'], d: 'É um esquema, não um mapa em escala.' },
        { a: 'mapa', h: ['#rc-h', ''], t: 'Rotas do capital', o: 'Uma história em seis mapas sobre gás, canal e corredores.', p: ['Use as setas para passar os quadros.', 'Ou toque no nome do quadro para ir direto.', 'No último, "Mapa mudo", os nomes somem e você tenta lembrar.'] },
        { a: 'mapa', h: ['#sec-mapa h3', 'Setores da Faixa'], t: 'Setores de Gaza', o: 'A Faixa dividida do norte até Rafah.', p: ['Toque num setor para abrir o que se sabe dele.', '"Notícias" busca matérias sobre aquele lugar.'] },
        // Capital
        { a: 'mapa', h: ['#tb-h', ''], t: 'A terra em bloco', o: 'Um quadrado de terreno de verdade, recortado em 3D.', p: ['Escolha um lugar no alto.', 'Arraste com um dedo para girar. Com dois dedos, faça a pinça para chegar perto.', '"Cortar o bloco" passa a faca no terreno. O desenho "O que há embaixo" mostra o corte com altura e rochas.', 'Toque numa camada para saber que rocha é. "Quem guarda água" pinta de azul as que têm água.', '"Hora do sol" muda a sombra. "Altitude" pinta por altura e desenha as curvas de nível.', 'Toque num nome para saber o que é.'], d: 'O relevo e a foto chegam pela internet, então a primeira vez demora um pouco.' },
        { a: 'mapa', h: ['#ob-h', ''], t: 'Quem fotografa Gaza', o: 'Onde estão agora os satélites de foto aberta e quando passam sobre Gaza.', p: ['Arraste o globo para girar. Com dois dedos, aproxime.', 'Toque num satélite para ver o caminho dele e a largura da foto.', 'Toque numa passagem da lista: o globo mostra os minutos antes dela.', '"Ao vivo" volta para agora.'], d: 'A hora é a de Gaza. Funciona sem o 3D: a lista vale sozinha.' },
        { a: 'mapa', h: ['#vc-h', ''], t: 'Visto do céu', o: 'Duas fotos de satélite do mesmo lugar, em datas diferentes.', p: ['Escolha um lugar.', 'Arraste a régua do meio para comparar.', 'Mude o dia nas setas ou no calendário. Se vier nuvem, ande um dia.', '"Falsa cor" mostra planta em verde forte. "Preto e branco" imita foto antiga.'], d: 'As fotos vêm da NASA na hora, então precisam de internet.' },
        { a: 'antartida', s: '#sec-antartida .an-h h1', t: 'Antártida', o: 'O gelo em 3D e o que ele tem a ver com Gaza.', p: ['Escolha uma cena: o gelo, os donos ou o degelo.', 'Arraste para girar e faça a pinça para chegar perto.', 'Toque num nome para saber o que é.', 'Mais embaixo, suba o mar e veja o sal chegar ao poço.'] },
        { a: 'capital', s: '#cap3 .cp-h h2', t: 'O capital em seis cenas', o: 'Seis ideias sobre economia e guerra, cada uma numa maquete em 3D.', p: ['Escolha uma cena no alto.', 'Mexa nos botões ou no controle. A cena e o número mudam juntos.', 'Arraste a maquete com o dedo para olhar de outro lado. Os botões + e − chegam perto e afastam.', 'Toque num nome da maquete: ela se aproxima e conta o que é aquela parte.', '"Ler o ensaio" abre o texto completo. "Como sabemos" mostra as fontes.'] },
        { a: 'capital', h: ['#sec-capital h3', 'Empresas, contratos'], t: 'Empresas e contratos', o: 'Quem fornece o quê, com o que é público.', p: ['Toque no nome de uma empresa.', '"Abrir a ficha completa" traz mais detalhes.', '"Cotação ao vivo" abre o preço da ação no Google Finance.'], d: '"De onde vem" abre as fontes de cada empresa.' },
        { m: 'pecas', t: 'Ideias em cena', o: 'Pequenas cenas animadas. Cada uma explica uma ideia, em poucos passos.', p: ['Escolha um cartão.', 'Toque em "Continuar" e mexa no que aparecer na cena.', 'No fim, dá para virar cartões de revisão ou guardar no grimório.'] },
        // Estante
        { a: 'estante', h: ['#sec-estante h1', 'Estante'], t: 'Estante', o: 'Oito textos difíceis, explicados por partes.', p: ['Toque num livro.', 'Chute a resposta da pergunta. Depois compare com a do autor.', 'Passe as partes no alto: cena, ideias, números, palavras, discussão.', '"Ler inteiro" ou "Onde achar inteiro" mostra onde está o texto completo.'] },
        { a: 'estante', h: ['#sec-estante h2', 'De que anos'], t: 'De que anos cada um fala', o: 'Mostra qual período cada livro cobre.', p: ['Toque num ano para lembrar o que aconteceu nele.', 'Toque numa faixa para abrir o livro.'] },
        { a: 'estante', h: ['#sec-estante h2', 'Lado a lado'], t: 'Lado a lado', o: 'Dois autores respondem à mesma pergunta.', p: ['Escolha uma pergunta.', 'Leia os dois lados.', 'Escreva com quem você fica e guarde no grimório.'] },
        { a: 'livros', s: '#sec-livros .lv-h h1', t: 'Livros', o: 'Uma biblioteca de livros livres para ler de graça.', p: ['Escreva na busca. Ela já sugere livro, autor e tema.', 'Troque o jeito de ver: prateleiras, capas, A a Z ou no tempo.', 'Toque numa capa para ver o resumo e abrir o livro.', 'Dentro do livro, "Baixar" traz os arquivos. O dourado é o melhor para o Kindle, e "Como pôr no Kindle" explica o caminho.', '"Quero ler" e "Já li" montam a sua lista.', '"Capas originais" troca entre a capa da edição e a desenhada por nós.'], d: 'O livro em destaque muda conforme as abas que você abriu e o que está no seu grimório.' },
        // Pensamento
        { a: 'filosofia', h: ['#sec-filosofia h2', 'Mil anos'], t: 'Mil anos numa linha', o: 'Os autores no tempo, do século IX até hoje.', p: ['Toque num nome para ver quem foi.', 'No painel, abra o estudo completo ou guarde no grimório.'] },
        { a: 'filosofia', h: ['#sec-filosofia h2', 'Quem conversa'], t: 'Quem conversa com quem', o: 'Uma rede de quem leu, respondeu ou criticou quem.', p: ['Toque num autor.', 'As linhas que saem dele acendem e mostram as ligações.'] },
        { a: 'filosofia', h: ['#sec-filosofia h2', 'Conceitos-chave'], t: 'Conceitos-chave', o: 'Palavras árabes que não têm tradução fácil.', p: ['Leia a palavra e tente lembrar o sentido.', 'Toque no cartão para virar.'] },
        { a: 'filosofia', h: ['#sec-filosofia h2', 'Desafio'], t: 'Quem pensou isso?', o: 'Uma frase, e você diz de quem é a ideia.', p: ['Pense antes.', 'Toque em "Já pensei, mostrar as opções".', 'Escolha. A explicação aparece logo depois.'], d: 'Se preferir ver as opções direto, toque em "Não pensar antes".' },
        { a: 'filosofia', h: ['#sec-filosofia h3', 'Artigos, teses'], t: 'Buscar artigos', o: 'Procura estudos acadêmicos sobre um tema.', p: ['Escreva um nome ou assunto.', 'Toque em "Buscar artigos".', 'Sem ideia? "Sortear tema" escolhe por você.'], d: 'Precisa de internet. Muitos resultados vêm em inglês.' },
        // Clima
        { a: 'clima', h: ['#sec-clima h2', 'Clima do Levante'], t: 'Clima do Levante', o: 'Temperatura por setor, no mapa.', p: ['"Atualizar temperaturas" busca os dados de agora.', '"Ligar mapa de calor" pinta o mapa.', 'Os botões de zoom levam a Gaza, à Cisjordânia ou ao Mar Morto.'], d: 'Precisa de internet.' },
        { a: 'clima', h: ['#sec-clima h3', 'El Niño'], t: 'El Niño', o: 'O índice oficial do Pacífico e a temperatura do mar em Gaza.', p: ['Acima da linha de cima é El Niño; abaixo da de baixo, La Niña.', '"Atualizar índice e mar" busca o dado novo.', 'As caixas explicam a escala e o que não se pode concluir.'] },
        { a: 'clima', h: ['#sec-clima h3', 'A régua das escalas'], t: 'Régua das escalas', o: 'Põe lado a lado usos de água muito diferentes.', p: ['Arraste a régua para os lados.', 'Toque num ponto para ver o valor e a fonte.'], d: 'Cada marca da régua é muito maior que a anterior. Um passo pequeno na tela é um salto grande na água.' },
        // Notícias
        { a: 'timemachine', h: ['#sec-timemachine h2', 'Notícias e arquivo'], t: 'Notícias e arquivo', o: 'As notícias de agora e o que você quis guardar.', p: ['"Ao vivo" mostra o que saiu. Filtre pelo nome do jornal.', '"Guardar no arquivo" copia a notícia para "Meu arquivo".', '"Ver no mapa" abre o lugar no Atlas.', 'A caixinha já vem marcada: o site guarda sozinho as matérias sobre a Palestina. Desmarque se não quiser.'] },
        // Árabe
        { a: 'arabe', h: ['#lang-alfabeto h2', ''], t: 'O alfabeto vivo', o: 'Cada letra, com som, formas e um lugar para treinar a mão.', p: ['Toque numa letra.', 'Veja as quatro formas: sozinha, no começo, no meio e no fim.', 'Aperte ▶ para ouvir.', 'Passe o dedo por cima da letra no quadro e toque em "Conferir".'] },
        { a: 'arabe', h: ['#lang-oficina h2', ''], t: 'Oficina de palavras', o: 'Desmonta uma palavra árabe letra por letra.', p: ['Toque num exemplo ou digite com o teclado árabe da tela.', 'Veja como cada letra muda de forma ao se ligar.', 'Ouça e guarde no grimório.'] },
        { a: 'arabe', h: ['#lang-raizes h2', ''], t: 'Raízes', o: 'Em árabe, três consoantes geram uma família de palavras.', p: ['Escolha uma raiz.', 'Veja as palavras que saem dela.', '"+ cartão" manda a palavra para a revisão.'] },
        { a: 'arabe', h: ['#lang-lugares h2', ''], t: 'Ler o mapa em árabe', o: 'O que os nomes dos lugares querem dizer.', p: ['Leia o nome e o sentido.', '"Ver no Atlas" mostra onde fica.', 'No desafio, diga o que o nome significa.'] },
        { a: 'arabe', h: ['#lang-caligrafia h2', ''], t: 'Caligrafia', o: 'Sua palavra em vários estilos de letra.', p: ['Escreva em árabe no campo.', 'Compare os estilos.', '"Baixar imagem" salva o que você gostou.'] },
        { a: 'arabe', h: ['#lang-numeros h2', ''], t: 'Números', o: 'Os algarismos usados no Levante e como se leem.', p: ['Toque num número para ver o nome dele.', 'Digite qualquer número para converter.'] },
        { a: 'arabe', h: ['#lang-cartoes h2', ''], t: 'Cartões de memória', o: 'Revisão no dia certo, para não esquecer.', p: ['Escolha: letras, palavras, fichas ou o que você errou.', 'Responda de cabeça e toque no cartão para virar.', 'Diga como foi: Errei, Difícil, Bom ou Fácil.', 'Quanto mais fácil, mais tempo ele demora para voltar.'], d: 'Poucos minutos por dia rendem mais que uma hora no domingo.' },
        // Artes
        { a: 'artes', h: ['#arts-cinema h2', 'Cem anos'], t: 'Cem anos de cinema', o: 'O cinema palestino dividido em épocas.', p: ['Toque numa época.', 'Leia o resumo e toque num filme para abrir a ficha.'] },
        { a: 'artes', h: ['#arts-cinema h2', 'Filmes para ver'], t: 'Filmes para ver', o: 'O catálogo inteiro, com busca.', p: ['Filtre por tipo ou escreva um nome.', '"Quero ver" põe o filme na sua lista.', '"Detalhes" mostra a ficha e onde assistir.'] },
        { a: 'artes', s: '#maqam-list', m: 'antes', t: 'Escalas (maqam)', o: 'As escalas da música árabe, com notas que o piano não tem.', p: ['Escolha uma escala.', 'Toque nos degraus para ouvir nota por nota.', '"Tocar a escala" toca tudo. O bordão segura a nota de base.'] },
        { a: 'artes', s: '#iqa-presets', m: 'antes', t: 'Ritmos (iqaʿ)', o: 'Monte o ritmo da percussão batida por batida.', p: ['Escolha um ritmo pronto e aperte "Tocar".', 'Toque num quadradinho para trocar: dum, tak ou silêncio.', 'Arraste o controle para mudar a velocidade.'] },
        { a: 'artes', s: '#of-lista', m: 'antes', t: 'Oficinas do ateliê', o: 'Artes do mundo árabe para fazer com o dedo.', p: ['Escolha uma oficina.', 'Cada uma traz os próprios passos em "Como mexer".', 'No fim, baixe a imagem do que você fez.'] },
        // Cozinha
        { a: 'cozinha', s: '#coz-h1', t: 'Cozinha', o: 'Receitas com história, jogos e o seu caderno.', p: ['Filtre por região, ocasião, dificuldade ou tempo.', 'Toque num prato para abrir a receita.', 'O alto-falante diz o nome em árabe.', 'Na ficha, toque em "Já cozinhei" ou "Quero fazer". Os dois ficam em "Meu caderno".'] },
        // Clemesha
        { a: 'clemesha', h: ['#sec-clemesha h1', 'Arlene'], t: 'Arlene Clemesha', o: 'Reúne o que a historiadora publicou e falou.', p: ['"Atualizar agora" busca novidades.', 'Toque num tema para filtrar.', 'Guarde no grimório o que for usar.'] },
        // Grimório
        { a: 'biblioteca', s: '.gm-modos', m: 'depois', t: 'Os cinco jeitos de ver', o: 'O caderno é um só. Estes botões mudam como você olha para ele.', p: ['<b>Escrever:</b> o texto puro. Digite "/" para abrir a lista do que dá para inserir.', '<b>Lado a lado:</b> escreve de um lado e vê pronto do outro.', '<b>Ler:</b> só o resultado, sem sinais.', '<b>Quadro:</b> cada ficha vira um cartão. Mude a cor e a ordem.', '<b>Teia:</b> cada ficha vira uma bolinha, ligada às outras.'], teia: 1 },
        { a: 'biblioteca', s: '#grim-book .grim-tools', m: 'depois', t: 'Escrever e enfeitar', o: 'Os botões põem a formatação para você. Não precisa decorar sinais.', p: ['"Nova ficha" começa um assunto e oferece modelos prontos.', 'Selecione um pedaço do texto e toque em <b>N</b>, <i>I</i> ou numa cor.', 'Arraste a barra para o lado: tem tarefa, tabela, citação e mais.', 'Escreva <kbd>#tema</kbd> para marcar o assunto da ficha.'] },
        { a: 'biblioteca', s: '#grim-book .grim-bar-right', m: 'fim', t: 'Aparência, versões e saída', o: 'Cuida do papel, dos backups do texto e do arquivo final.', p: ['<b>Aparência:</b> papel, capa, letra, tinta e meta do dia.', '<b>Versões:</b> volta para um texto anterior, se algo se perder.', '<b>Exportar:</b> salva o caderno em arquivo.', '<b>Tela cheia:</b> some com o resto do site.'] },
        { a: 'biblioteca', s: '#lt-tit', t: 'Leituras com um fio', o: 'Textos em ordem, do mais simples ao mais difícil.', p: ['Escolha um caminho.', 'Cada parada diz por que ler aquilo agora.', '"Abrir ficha no grimório" cria a ficha já com as perguntas.', 'O site lembra em que parada você está.'] },
        { a: 'biblioteca', h: ['#grim-shelf h2', ''], t: 'Biblioteca', o: 'Obras do site, com referência pronta.', p: ['Filtre pelo nome.', '"Copiar" pega a referência em ABNT ou APA.', 'Para outro livro, busque na OpenLibrary e gere a referência.'] },
        { a: 'biblioteca', h: ['#grim-oracle h2', ''], t: 'Oráculo de revisão', o: 'Cartas com perguntas para testar a memória.', p: ['Leia a pergunta da carta.', 'Responda de cabeça.', 'Vire a carta para conferir.', '"Sortear novas perguntas" troca a rodada.'] },
        // Economia
        { a: 'economia', h: ['#sec-economia h2', 'Inflação'], t: 'Inflação, guerra e trabalho', o: 'Setenta anos de economia em gráficos que andam juntos.', p: ['Arraste o controle do ano. O texto conta o que houve nele.', 'Os botões recortam o período.', '"Escala: log" ajuda a ver anos calmos perto de anos de inflação enorme.', '"Ver dados em tabela" mostra os números.'] },
        { a: 'economia', h: ['#sec-economia h3', 'Quem trabalha'], t: 'Quem trabalha em Israel?', o: 'Mostra a composição de quem trabalha, por grupo.', p: ['Toque no gráfico para ver o valor.', 'Abra a caixa para saber como o Estado classifica cada grupo.'] },
        { a: 'economia', h: ['#sec-economia h3', 'Principais atividades'], t: 'Atividades ao longo do tempo', o: 'De que a economia viveu em cada época.', p: ['Toque no gráfico para ver o valor.', 'Na tabela, "ver no gráfico" leva à fase.'] }
    ];
    window.AJUDA = { A, abre };

    function bolinha(x) { const b = document.createElement('button'); b.type = 'button'; b.className = 'aj'; b.textContent = '!'; b.setAttribute('aria-label', 'Como funciona: ' + x.t); b.setAttribute('aria-haspopup', 'dialog'); b._x = x; return b; }
    function poe() {
        const aba = $('.tab-section.active') || document;
        A.forEach(x => {
            if (x.m === 'pecas') { document.querySelectorAll('.pc-faixa h2').forEach(e => { if (!$('.aj', e)) e.appendChild(bolinha(x)); }); return; }
            if (x.b && x.b.isConnected) return;
            const e = x.h ? h(x.h[0], x.h[1]) : $(x.s); if (!e) return;
            const b = x.b = bolinha(x); if (x.m === 'depois') e.after(b); else if (x.m === 'antes') { b.classList.add('aj-l'); e.before(b); } else e.appendChild(b);
        });
        return aba;
    }

    let J = null, dono = null;
    function abre(x, b) {
        if (!J) {
            J = document.createElement('div'); J.id = 'aj'; J.setAttribute('popover', 'auto'); J.setAttribute('role', 'dialog'); J.setAttribute('aria-labelledby', 'aj-t'); J.tabIndex = -1; document.body.appendChild(J);
            J.addEventListener('click', e => { const f = e.target.closest('[data-aj]'); if (!f) return; if (f.dataset.aj === 'teia') { J.hidePopover(); GRIMMAIS.modo('teia'); const t = $('#gm-teia'); if (t) t.scrollIntoView({ block: 'center', behavior: quieto() ? 'auto' : 'smooth' }); } else J.hidePopover(); });
            J.addEventListener('toggle', e => { if (e.newState === 'closed' && dono) { dono.classList.remove('is-on'); if (document.activeElement === document.body || J.contains(document.activeElement)) dono.focus({ preventScroll: true }); dono = null; } });
        }
        dono = b; b.classList.add('is-on');
        J.innerHTML = `<header><h2 id="aj-t">${x.t}</h2><button type="button" data-aj="x" aria-label="Fechar">×</button></header><p>${x.o}</p><h3>Como usar</h3><ol>${x.p.map(p => `<li>${p}</li>`).join('')}</ol>${x.d ? `<p class="aj-d">${x.d}</p>` : ''}${x.teia ? '<button type="button" class="aj-ir" data-aj="teia">Abrir a teia</button>' : ''}`;
        J.showPopover(); const r = b.getBoundingClientRect(), w = J.offsetWidth, a = J.offsetHeight;
        if (innerWidth > 640) { J.style.left = Math.max(12, Math.min(innerWidth - w - 12, r.left - 24)) + 'px'; J.style.top = (r.bottom + a + 14 < innerHeight ? r.bottom + 10 : Math.max(12, Math.min(innerHeight - a - 12, r.top - a - 10))) + 'px'; } else { J.style.left = J.style.top = ''; }
        J.focus({ preventScroll: true });
    }
    // na captura: o "!" pode morar dentro de um título ou cartão que também responde ao toque
    document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('.aj'); if (!b) return; e.preventDefault(); e.stopPropagation(); if (dono === b) { J.hidePopover(); return; } abre(b._x, b); }, true);
    let t = 0; const logo = () => { clearTimeout(t); t = setTimeout(poe, 250); };
    const ini = () => { if (!('popover' in HTMLElement.prototype)) return; poe(); new MutationObserver(m => { if (m.some(x => x.addedNodes.length)) logo(); }).observe($('main') || document.body, { childList: true, subtree: true }); };
    if (document.readyState === 'complete') ini(); else addEventListener('load', ini);
})();
