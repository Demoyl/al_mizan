// Al-Mizan: aba Cinema e música.
// Parte 9 de 18. As partes carregam em ordem pelo index.html e dividem as mesmas variáveis globais.
        // =====================================================================
        // ABA CINEMA E MÚSICA (2.8.0): DADOS
        // Fatos conferidos em fontes até dez/2026. Sinopses escritas para o site.
        // =====================================================================
        const ARTS_ERAS = [
            { y: "1935–1948", t: "Primeiras imagens", ar: "البدايات",
              d: "Os registros mais antigos atribuídos a um cineasta palestino são de Ibrahim Hassan Sirhan, que filmou em 1935 a visita do rei saudita Saud a Jaffa e Jerusalém. Nos anos 1940 surgem pequenos estúdios em Jaffa, mas quase todo esse material se perde ou se dispersa com a Nakba.",
              geo: "O arquivo também é território: o que foi destruído ou confiscado em 1948 inclui a memória visual das cidades costeiras.", films: [], verify: true },
            { y: "1948–1967", t: "Os anos de silêncio", ar: "سنوات الصمت",
              d: "Com a Nakba, os cineastas se dispersam entre Líbano, Síria, Jordânia e Egito. A Palestina aparece sobretudo em filmes de outros países árabes, muitas vezes como tema melodramático, e quase não há produção palestina própria.",
              geo: "Sem Estado e sem território contínuo, não há indústria: o cinema depende de onde estão os refugiados.", films: [] },
            { y: "1968–1982", t: "O cinema da revolução", ar: "سينما الثورة",
              d: "A Unidade de Cinema da Palestina, ligada à OLP, reúne Mustafa Abu Ali, Sulafa Jadallah e Hani Jawharieh, que morre filmando em 1976. Os filmes documentam campos de refugiados e a luta armada. Boa parte do arquivo some no cerco de Beirute em 1982.",
              geo: "Cinema feito no exílio, a partir dos campos do Líbano e da Jordânia.", films: ["They Do Not Exist"] },
            { y: "1980–2000", t: "Memória e cinema de autor", ar: "الذاكرة",
              d: "Michel Khleifi filma dentro da Palestina de 1948 e abre o caminho do cinema de autor. Rashid Masharawi retrata os campos de Gaza; Elia Suleiman inventa uma linguagem de ironia e silêncio.",
              geo: "A câmera volta à terra: Galileia, Nazaré, os campos de Gaza.", films: ["Fertile Memory", "Wedding in Galilee", "Curfew", "Chronicle of a Disappearance"] },
            { y: "2000–2013", t: "Intifada e reconhecimento mundial", ar: "الانتفاضة",
              d: "Durante a Segunda Intifada e a construção do muro, filmes palestinos ganham Cannes, o Globo de Ouro e indicações ao Oscar. O checkpoint vira personagem.",
              geo: "Muro, checkpoint e permissão de circulação estruturam as histórias.", films: ["Divine Intervention", "Paradise Now", "Salt of This Sea", "The Time That Remains", "5 Broken Cameras", "Omar"] },
            { y: "2014–2023", t: "Novas vozes, muitas delas de mulheres", ar: "أصوات جديدة",
              d: "Mai Masri, Annemarie Jacir, Farah Nabulsi e Darin J. Sallam ampliam os temas: prisão, família, diáspora, a própria Nakba encenada. A produção circula em plataformas de streaming e em festivais do Golfo.",
              geo: "Diáspora e retorno: Nazaré, Gaza, Amã, Brooklyn.", films: ["3000 Nights", "Wajib", "It Must Be Heaven", "Gaza Mon Amour", "The Present", "Farha", "Bye Bye Tiberias"] },
            { y: "2023–hoje", t: "Filmar sob o genocídio", ar: "تحت النار",
              d: "Com a guerra em Gaza, cineastas filmam de dentro (o projeto From Ground Zero reúne 22 curtas feitos na Faixa) e o cinema palestino domina festivais. No Other Land ganha o Oscar de documentário em 2025; A Voz de Hind Rajab, da tunisiana Kaouther Ben Hania, leva o Leão de Prata em Veneza e é indicado ao Oscar de 2026. Em 2026, a Berlinale premia Chronicles From the Siege e Veneza vê o lançamento da Academia de Cinema de Gaza.",
              geo: "Câmera como prova: o filme vira documento de território, demolição e deslocamento.", films: ["From Ground Zero", "No Other Land", "The Voice of Hind Rajab", "Once Upon a Time in Gaza", "Palestine 36", "All That's Left of You", "Chronicles From the Siege", "Thirteen in Gaza"] }
        ];

        const ARTS_COUNTRIES = [
            { k: "Egito", ar: "مصر", h: 40, d: "A maior indústria do mundo árabe, a \"Hollywood do Nilo\". O Studio Misr (1935) organiza a produção e o cinema egípcio forma o ouvido e o sotaque de toda a região. Youssef Chahine é o grande autor; Shadi Abdel Salam fez um dos filmes mais belos da história árabe.", films: ["Cairo Station", "The Night of Counting the Years"] },
            { k: "Argélia", ar: "الجزائر", h: 150, d: "O cinema nasce com a guerra de independência (1954–1962). A Argélia ganhou a primeira Palma de Ouro de um filme árabe, com Crônica dos Anos de Brasa (1975), e foi cenário de A Batalha de Argel.", films: ["The Battle of Algiers", "Chronicle of the Years of Fire"] },
            { k: "Tunísia", ar: "تونس", h: 0, d: "Sede das Jornadas Cinematográficas de Cartago (1966), o festival mais antigo da África e do mundo árabe. Moufida Tlatli e, hoje, Kaouther Ben Hania, três vezes indicada ao Oscar.", films: ["The Silences of the Palace", "Four Daughters", "The Voice of Hind Rajab"] },
            { k: "Líbano", ar: "لبنان", h: 165, d: "Um cinema marcado pela guerra civil (1975–1990): Maroun Bagdadi, Jocelyne Saab, Ziad Doueiri e Nadine Labaki. Em 2026, Marie-Rose Osta ganhou o Urso de Ouro de curta em Berlim.", films: ["West Beirut", "Capernaum", "Someday a Child"] },
            { k: "Síria", ar: "سوريا", h: 205, d: "Documentário de resistência à censura: Omar Amiralay filmou o campo e o partido Baath; depois de 2011, a guerra é filmada por quem a vive.", films: ["Everyday Life in a Syrian Village", "For Sama"] },
            { k: "Marrocos", ar: "المغرب", h: 15, d: "De Ahmed Bouanani aos filmes de Nabil Ayouch e Maryam Touzani: cidades, corpos e tabus da sociedade marroquina.", films: ["The Blue Caftan"] },
            { k: "Jordânia", ar: "الأردن", h: 330, d: "Cinema recente e ligado à Palestina: grande parte da população tem origem palestina. Theeb foi indicado ao Oscar; Farha e All That's Left of You contam a Nakba.", films: ["Theeb", "Farha", "All That's Left of You"] },
            { k: "Arábia Saudita", ar: "السعودية", h: 120, d: "As salas de cinema ficaram proibidas por mais de 35 anos e reabriram em 2018. Wadjda foi o primeiro longa filmado inteiramente no país; hoje o Fundo do Mar Vermelho financia filmes de toda a região.", films: ["Wadjda"] },
            { k: "Mauritânia", ar: "موريتانيا", h: 52, d: "Abderrahmane Sissako filma o Sahel e a ocupação jihadista do norte do Mali em Timbuktu, vencedor do César de melhor filme.", films: ["Timbuktu"] }
        ];

        // p: palestino; t: ficção / doc / curta
        const ARTS_FILMS = [
            { id: "They Do Not Exist", pt: "Eles Não Existem", or: "", y: 1974, dir: "Mustafa Abu Ali", c: "Palestina", t: "doc", p: true, s: "Curta da Unidade de Cinema da Palestina sobre os campos de refugiados no Líbano. O título responde à ideia, repetida por líderes israelenses, de que os palestinos não existiriam como povo.", g: "Campo de refugiados como espaço político." },
            { id: "Fertile Memory", pt: "Memória Fértil", or: "", y: 1980, dir: "Michel Khleifi", c: "Palestina", t: "doc", p: true, s: "Duas mulheres: uma viúva da Galileia que se recusa a vender a terra confiscada e a escritora Sahar Khalifeh, em Nablus.", g: "Propriedade da terra e gênero." },
            { id: "Wedding in Galilee", pt: "Casamento na Galileia", or: "", y: 1987, dir: "Michel Khleifi", c: "Palestina", t: "ficção", p: true, a: "Prêmio da crítica internacional em Cannes (1987)", s: "Para casar o filho apesar do toque de recolher, o chefe da aldeia precisa aceitar que o governador militar israelense seja convidado da festa.", g: "Toque de recolher e a vida sob governo militar (1948–1966 e depois)." },
            { id: "Curfew", pt: "Toque de Recolher", or: "", y: 1993, dir: "Rashid Masharawi", c: "Palestina", t: "ficção", p: true, s: "Um dia de uma família num campo de refugiados de Gaza durante um toque de recolher sem prazo para acabar.", g: "O campo de Gaza como espaço fechado." },
            { id: "Chronicle of a Disappearance", pt: "Crônica de um Desaparecimento", or: "", y: 1996, dir: "Elia Suleiman", c: "Palestina", t: "ficção", p: true, s: "O próprio diretor volta a Nazaré e Jerusalém e observa, em cenas quase mudas, o absurdo de ser palestino em Israel.", g: "Cidadania de segunda classe dentro de Israel." },
            { id: "Divine Intervention", pt: "Intervenção Divina", or: "", y: 2002, dir: "Elia Suleiman", c: "Palestina", t: "ficção", p: true, a: "Prêmio do Júri em Cannes (2002)", s: "Um casal de Jerusalém e Ramallah só consegue se encontrar num estacionamento ao lado do checkpoint de al-Ram.", g: "O checkpoint separa um casal: geografia da separação." },
            { id: "Paradise Now", pt: "Paradise Now", or: "", y: 2005, dir: "Hany Abu-Assad", c: "Palestina", t: "ficção", p: true, a: "Globo de Ouro de filme estrangeiro; indicado ao Oscar", s: "Dois amigos de Nablus são recrutados para um ataque em Tel Aviv e passam as últimas 48 horas entre dúvida e decisão.", g: "Nablus cercada e a fronteira invisível com Israel." },
            { id: "Salt of This Sea", pt: "O Sal Deste Mar", or: "", y: 2008, dir: "Annemarie Jacir", c: "Palestina", t: "ficção", p: true, s: "Uma palestina nascida no Brooklyn vem recuperar as economias do avô congeladas num banco de Jaffa desde 1948.", g: "Direito de retorno e a Jaffa que virou Tel Aviv-Yafo." },
            { id: "The Time That Remains", pt: "O Tempo que Resta", or: "", y: 2009, dir: "Elia Suleiman", c: "Palestina", t: "ficção", p: true, s: "A história da família do diretor em Nazaré, de 1948 a hoje, a partir dos diários do pai.", g: "Os palestinos que ficaram: Nazaré depois de 1948." },
            { id: "5 Broken Cameras", pt: "5 Câmeras Quebradas", or: "", y: 2011, dir: "Emad Burnat e Guy Davidi", c: "Palestina", t: "doc", p: true, a: "Indicado ao Oscar de documentário", s: "Um agricultor de Bil'in filma por anos os protestos contra o muro que tomou as terras da aldeia; cada câmera quebrada marca um capítulo.", g: "O muro e o confisco de terras agrícolas na Cisjordânia." },
            { id: "Omar", pt: "Omar", or: "", y: 2013, dir: "Hany Abu-Assad", c: "Palestina", t: "ficção", p: true, a: "Prêmio do Júri (Un Certain Regard, Cannes); indicado ao Oscar", s: "Um padeiro escala o muro de separação para ver a namorada e acaba preso numa teia de colaboração forçada.", g: "O muro dentro da própria cidade." },
            { id: "3000 Nights", pt: "3000 Noites", or: "", y: 2015, dir: "Mai Masri", c: "Palestina", t: "ficção", p: true, s: "Nos anos 1980, uma professora de Nablus dá à luz numa prisão israelense e cria o filho atrás das grades.", g: "A prisão como parte da ocupação." },
            { id: "Wajib", pt: "Wajib", or: "", y: 2017, dir: "Annemarie Jacir", c: "Palestina", t: "ficção", p: true, s: "Pai e filho percorrem Nazaré entregando à mão os convites de casamento da filha; cada visita revela uma ferida.", g: "Nazaré, diáspora e quem fica." },
            { id: "It Must Be Heaven", pt: "O Paraíso Deve Ser Aqui", or: "", y: 2019, dir: "Elia Suleiman", c: "Palestina", t: "ficção", p: true, a: "Menção especial do júri em Cannes", s: "Suleiman sai de Nazaré para Paris e Nova York e descobre a Palestina em toda parte.", g: "Policiamento e controle como experiência global." },
            { id: "Gaza Mon Amour", pt: "Gaza, Meu Amor", or: "", y: 2020, dir: "Tarzan e Arab Nasser", c: "Palestina", t: "ficção", p: true, s: "Um pescador de Gaza encontra no mar uma estátua grega antiga enquanto tenta declarar seu amor a uma costureira.", g: "O mar de Gaza, zona de pesca restrita." },
            { id: "The Present", pt: "O Presente", or: "", y: 2020, dir: "Farah Nabulsi", c: "Palestina", t: "curta", p: true, a: "BAFTA de curta; indicado ao Oscar", s: "Um pai e a filha saem de Beitunia para comprar uma geladeira de presente de casamento e esbarram no checkpoint.", g: "Um gesto banal transformado em travessia." },
            { id: "Farha", pt: "Farha", or: "", y: 2021, dir: "Darin J. Sallam", c: "Jordânia", t: "ficção", p: true, s: "Em 1948, uma menina trancada num depósito pelo pai assiste, por uma fresta, à destruição da aldeia.", g: "A Nakba vista de dentro de uma casa." },
            { id: "Bye Bye Tiberias", pt: "Adeus, Tiberíades", or: "Bye Bye Tibériade", y: 2023, dir: "Lina Soualem", c: "Palestina", t: "doc", p: true, s: "A diretora acompanha a mãe, a atriz Hiam Abbass, de volta à aldeia na Galileia que ela deixou jovem.", g: "Quatro gerações de mulheres e a memória da aldeia." },
            { id: "From Ground Zero", pt: "Do Marco Zero", or: "", y: 2024, dir: "Projeto de Rashid Masharawi (22 diretores)", c: "Palestina", t: "doc", p: true, a: "Escolhido pela Palestina para o Oscar e selecionado para a lista curta da categoria", s: "Vinte e dois curtas feitos dentro de Gaza durante a guerra, por cineastas que vivem o bombardeio.", g: "Filmar onde não se pode sair." },
            { id: "No Other Land", pt: "Sem Chão", or: "", y: 2024, dir: "Basel Adra, Hamdan Ballal, Yuval Abraham e Rachel Szor", c: "Palestina", t: "doc", p: true, a: "Oscar de documentário (2025)", s: "Basel Adra filma as demolições em Masafer Yatta, declarada zona de treino militar, junto com um jornalista israelense.", g: "Área C, demolições e deslocamento forçado." },
            { id: "All That's Left of You", pt: "Tudo o que Resta de Você", or: "", y: 2025, dir: "Cherien Dabis", c: "Jordânia", t: "ficção", p: true, a: "Escolhido pela Jordânia para o Oscar", s: "Três gerações de uma família palestina, de Jaffa em 1948 até hoje.", g: "Herança da expulsão de uma geração a outra." },
            { id: "Palestine 36", pt: "Palestina 36", or: "", y: 2025, dir: "Annemarie Jacir", c: "Palestina", t: "ficção", p: true, a: "Escolhido pela Palestina para o Oscar; Grande Prêmio do FICIC (Casablanca)", s: "A revolta árabe de 1936 contra o Mandato britânico e a imigração sionista, vista por moradores de uma aldeia.", g: "O Mandato e a origem da partilha." },
            { id: "Once Upon a Time in Gaza", pt: "Era uma Vez em Gaza", or: "", y: 2025, dir: "Tarzan e Arab Nasser", c: "Palestina", t: "ficção", p: true, a: "Melhor direção (Un Certain Regard, Cannes 2025)", s: "Gaza, 2007: um estudante e um vendedor de falafel entram num pequeno esquema que sai do controle, sob o bloqueio que começa.", g: "O início do bloqueio de Gaza." },
            { id: "Chronicles From the Siege", pt: "Crônicas do Cerco", or: "", y: 2026, dir: "Abdallah Alkhatib", c: "Palestina", t: "ficção", p: true, a: "Melhor primeiro longa (Berlinale 2026)", s: "Estreia em ficção de Abdallah Alkhatib, que já tinha filmado o cerco ao campo de Yarmouk, em Damasco.", g: "Cerco como forma de governo." },
            { id: "Thirteen in Gaza", pt: "Treze em Gaza", or: "", y: 2026, dir: "Hosam Abu Dan", c: "Palestina", t: "ficção", p: true, a: "Prêmio NETPAC (Toronto 2026)", s: "Primeiro longa de ficção de Hosam Abu Dan, lançado em Toronto.", g: "" },
            { id: "Cairo Station", pt: "Estação Central do Cairo", or: "Bab el Hadid", y: 1958, dir: "Youssef Chahine", c: "Egito", t: "ficção", s: "Um vendedor de jornais manco, obcecado por uma vendedora de refrigerantes, na estação de trem do Cairo.", g: "A estação como microcosmo da cidade moderna." },
            { id: "The Battle of Algiers", pt: "A Batalha de Argel", or: "La battaglia di Algeri", y: 1966, dir: "Gillo Pontecorvo", c: "Argélia", t: "ficção", a: "Leão de Ouro em Veneza", s: "A guerrilha urbana da FLN na Casbá de Argel e a repressão francesa, filmada como se fosse documentário.", g: "A Casbá como território de resistência urbana." },
            { id: "The Night of Counting the Years", pt: "A Múmia", or: "Al-Mummia", y: 1969, dir: "Shadi Abdel Salam", c: "Egito", t: "ficção", s: "Em 1881, um jovem de uma tribo que saqueia túmulos faraônicos decide revelar o segredo às autoridades.", g: "Patrimônio, saque e quem é dono da história." },
            { id: "Everyday Life in a Syrian Village", pt: "O Cotidiano numa Aldeia Síria", or: "", y: 1974, dir: "Omar Amiralay", c: "Síria", t: "doc", s: "A pobreza camponesa no vale do Eufrates, longe das promessas da reforma agrária. Ficou proibido na Síria.", g: "Reforma agrária e campo." },
            { id: "Chronicle of the Years of Fire", pt: "Crônica dos Anos de Brasa", or: "", y: 1975, dir: "Mohammed Lakhdar-Hamina", c: "Argélia", t: "ficção", a: "Palma de Ouro em Cannes", s: "Da seca e da fome no campo argelino até o início da guerra de independência, em 1954.", g: "Colonialismo, terra e seca." },
            { id: "The Silences of the Palace", pt: "Os Silêncios do Palácio", or: "", y: 1994, dir: "Moufida Tlatli", c: "Tunísia", t: "ficção", s: "Uma cantora volta ao palácio onde nasceu, filha de uma criada, nos anos finais do protetorado francês.", g: "Classe, gênero e independência." },
            { id: "West Beirut", pt: "Beirute Ocidental", or: "West Beyrouth", y: 1998, dir: "Ziad Doueiri", c: "Líbano", t: "ficção", s: "Em 1975, adolescentes atravessam a linha verde que acaba de dividir Beirute.", g: "A cidade partida pela guerra civil." },
            { id: "Wadjda", pt: "O Sonho de Wadjda", or: "", y: 2012, dir: "Haifaa al-Mansour", c: "Arábia Saudita", t: "ficção", s: "Uma menina de Riad junta dinheiro para comprar uma bicicleta, coisa malvista para meninas.", g: "Mobilidade e gênero no espaço urbano." },
            { id: "Timbuktu", pt: "Timbuktu", or: "", y: 2014, dir: "Abderrahmane Sissako", c: "Mauritânia", t: "ficção", a: "César de melhor filme; indicado ao Oscar", s: "Uma família de pastores perto de Timbuktu sob a ocupação jihadista que proíbe música e futebol.", g: "Sahel, pastoreio e controle do espaço." },
            { id: "Theeb", pt: "Theeb", or: "", y: 2014, dir: "Naji Abu Nowar", c: "Jordânia", t: "ficção", a: "Indicado ao Oscar", s: "Em 1916, um menino beduíno guia um oficial britânico pelo deserto durante a revolta árabe.", g: "O deserto e o fim do Império Otomano." },
            { id: "Capernaum", pt: "Cafarnaum", or: "Capharnaüm", y: 2018, dir: "Nadine Labaki", c: "Líbano", t: "ficção", a: "Prêmio do Júri em Cannes; indicado ao Oscar", s: "Um menino de 12 anos processa os pais por tê-lo posto no mundo, nos bairros pobres de Beirute.", g: "Refugiados e trabalho informal em Beirute." },
            { id: "For Sama", pt: "Para Sama", or: "", y: 2019, dir: "Waad al-Kateab e Edward Watts", c: "Síria", t: "doc", a: "BAFTA de documentário; indicado ao Oscar", s: "Uma jovem mãe filma cinco anos do cerco a Aleppo como carta para a filha.", g: "Cerco urbano e hospitais como alvo." },
            { id: "The Blue Caftan", pt: "O Azul do Caftan", or: "Le Bleu du caftan", y: 2022, dir: "Maryam Touzani", c: "Marrocos", t: "ficção", a: "Prêmio da crítica (Un Certain Regard, Cannes)", s: "Um alfaiate da medina de Salé, a esposa doente e um aprendiz: amor e ofício em silêncio.", g: "A medina e o trabalho artesanal." },
            { id: "Four Daughters", pt: "As Quatro Filhas de Olfa", or: "Les Filles d'Olfa", y: 2023, dir: "Kaouther Ben Hania", c: "Tunísia", t: "doc", a: "Olho de Ouro em Cannes; indicado ao Oscar", s: "Atrizes reencenam com uma mãe e as filhas a história das duas mais velhas, que se juntaram ao Estado Islâmico.", g: "Família, Estado e radicalização." },
            { id: "The Voice of Hind Rajab", pt: "A Voz de Hind Rajab", or: "", y: 2025, dir: "Kaouther Ben Hania", c: "Tunísia", t: "ficção", p: true, a: "Leão de Prata em Veneza; indicado ao Oscar (2026)", s: "A partir das gravações reais da chamada, a tentativa do Crescente Vermelho de salvar uma menina de 5 anos presa num carro sob fogo em Gaza, em janeiro de 2024.", g: "Corredores de resgate negados." },
            { id: "Someday a Child", pt: "Um Dia uma Criança", or: "", y: 2026, dir: "Marie-Rose Osta", c: "Líbano", t: "curta", a: "Urso de Ouro de curta (Berlinale 2026)", s: "Curta da libanesa Marie-Rose Osta, vencedor do principal prêmio de curta em Berlim.", g: "" }
        ];

        // Maqamat: passos em quartos de tom (24 por oitava) a partir da tônica
        const ARTS_MAQAM = [
            { k: "Rast", ar: "راست", tonic: 261.63, tn: "Dó", steps: [4, 3, 3, 4, 4, 3, 3], notes: ["Dó", "Ré", "Mi½♭", "Fá", "Sol", "Lá", "Si½♭", "Dó"], mood: "Base de todo o sistema, solene e estável. O terceiro e o sétimo graus ficam entre o bemol e o natural.", jins: "Jins Rast + jins Rast" },
            { k: "Bayati", ar: "بياتي", tonic: 293.66, tn: "Ré", steps: [3, 3, 4, 4, 2, 4, 4], notes: ["Ré", "Mi½♭", "Fá", "Sol", "Lá", "Si♭", "Dó", "Ré"], mood: "O mais popular no Levante e no canto religioso; caloroso e próximo da fala.", jins: "Jins Bayati + jins Nahawand" },
            { k: "Sikah", ar: "سيكاه", tonic: 329.63 * Math.pow(2, -1 / 24), tn: "Mi½♭", steps: [3, 4, 4, 3, 3, 4, 3], notes: ["Mi½♭", "Fá", "Sol", "Lá", "Si½♭", "Dó", "Ré", "Mi½♭"], mood: "Começa numa nota de três quartos de tom: soa suspenso, típico de recitação.", jins: "Jins Sikah + jins Rast" },
            { k: "Hijaz", ar: "حجاز", tonic: 293.66, tn: "Ré", steps: [2, 6, 2, 4, 2, 4, 4], notes: ["Ré", "Mi♭", "Fá♯", "Sol", "Lá", "Si♭", "Dó", "Ré"], mood: "O salto de um tom e meio dá o som que o Ocidente chama de \"oriental\"; usado no chamado à oração.", jins: "Jins Hijaz + jins Nahawand" },
            { k: "Saba", ar: "صبا", tonic: 293.66, tn: "Ré", steps: [3, 3, 2, 6, 2, 4, 4], notes: ["Ré", "Mi½♭", "Fá", "Sol♭", "Lá", "Si♭", "Dó", "Ré"], mood: "O mais triste de todos: a quarta diminuída quebra a escala por dentro.", jins: "Jins Saba + jins Hijaz" },
            { k: "Nahawand", ar: "نهاوند", tonic: 261.63, tn: "Dó", steps: [4, 2, 4, 4, 2, 4, 4], notes: ["Dó", "Ré", "Mi♭", "Fá", "Sol", "Lá♭", "Si♭", "Dó"], mood: "Próximo do menor ocidental; romântico, muito usado nas canções de Abdel Wahab.", jins: "Jins Nahawand + jins Kurd" },
            { k: "Kurd", ar: "كرد", tonic: 293.66, tn: "Ré", steps: [2, 4, 4, 4, 2, 4, 4], notes: ["Ré", "Mi♭", "Fá", "Sol", "Lá", "Si♭", "Dó", "Ré"], mood: "Semitom logo no começo; melancólico e muito presente na música pop árabe.", jins: "Jins Kurd + jins Kurd" },
            { k: "Ajam", ar: "عجم", tonic: 233.08, tn: "Si♭", steps: [4, 4, 2, 4, 4, 4, 2], notes: ["Si♭", "Dó", "Ré", "Mi♭", "Fá", "Sol", "Lá", "Si♭"], mood: "Equivale à escala maior; festivo, de hinos e marchas.", jins: "Jins Ajam + jins Ajam" }
        ];

        // Ritmos: D = dum (grave), T = tak (agudo), k = tak leve; 8 tempos de colcheia
        const ARTS_IQA = [
            { k: "Maqsum", ar: "مقسوم", p: "D T . T D . T .", d: "O ritmo mais comum da música popular egípcia e levantina." },
            { k: "Baladi", ar: "بلدي", p: "D D . T D . T .", d: "Variante do maqsum com dois dums no começo; pesado e dançante." },
            { k: "Saidi", ar: "صعيدي", p: "D T . D D . T .", d: "Do Alto Egito (Said), usado na dança com bastão (tahtib)." },
            { k: "Malfuf", ar: "ملفوف", p: "D . . T . . T .", d: "Rápido, para entradas e finais; o \"enrolado\"." },
            { k: "Dabke", ar: "دبكة", p: "D . T D . T T .", d: "Um padrão simplificado para a dabke levantina; cada aldeia tem o seu, e a batida forte acompanha o pisão no chão." }
        ];

        const ARTS_INSTR = [
            { k: "Oud", ar: "عود", snd: "oud", d: "Alaúde sem trastes, de braço curto e caixa em forma de pera: permite os quartos de tom. É o instrumento-rei da música árabe." },
            { k: "Qanun", ar: "قانون", snd: "qanun", d: "Cítara trapezoidal de 26 cordas triplas, tocada no colo com palhetas nos indicadores; pequenas alavancas mudam a afinação em quartos de tom." },
            { k: "Nay", ar: "ناي", snd: "nay", d: "Flauta de cana aberta nas duas pontas, tocada de lado; o som tem muito sopro, ligado ao canto sufi." },
            { k: "Darbuka", ar: "دربكة", snd: "darbuka", d: "Tambor em forma de cálice: o dum grave no centro, o tak agudo na borda." },
            { k: "Riq", ar: "رق", snd: "riq", d: "Pandeiro de pele fina com cinco pares de platinelas; marca o ritmo nos conjuntos de tarab." },
            { k: "Mijwiz", ar: "مجوز", snd: "mijwiz", d: "Clarinete duplo de cana dos pastores levantinos, tocado com respiração circular. É o som da dabke palestina." }
        ];

        const ARTS_ARTISTS = [
            { k: "Umm Kulthum", ar: "أم كلثوم", y: "m. 1975", c: "Egito", g: "tarab", d: "A \"Estrela do Oriente\". Seus concertos mensais pelo rádio paravam o mundo árabe; uma canção podia durar mais de uma hora, prolongada pelo tarab." },
            { k: "Mohammed Abdel Wahab", ar: "محمد عبد الوهاب", y: "m. 1991", c: "Egito", g: "tarab", d: "Cantor e compositor que levou orquestra, valsa e tango para a canção árabe sem abandonar o maqam." },
            { k: "Fairuz", ar: "فيروز", y: "n. 1934", c: "Líbano", g: "tarab", d: "Com os irmãos Rahbani, criou a canção libanesa moderna. Gravou várias canções sobre Jerusalém e o retorno palestino." },
            { k: "Abdel Halim Hafez", ar: "عبد الحليم حافظ", y: "1929–1977", c: "Egito", g: "tarab", d: "O \"Rouxinol Moreno\", voz do nacionalismo árabe da era Nasser e do cinema musical." },
            { k: "Sabah Fakhri", ar: "صباح فخري", y: "1933–2021", c: "Síria", g: "tarab", d: "Mestre dos muwashshahat de Aleppo, forma poética e musical que vem da al-Andalus." },
            { k: "Mawtini (1934)", ar: "موطني", y: "1934", c: "Palestina", g: "palestina", d: "Poema de Ibrahim Tuqan musicado por Muhammad Fulayfel; virou hino informal da Palestina e de outros países árabes. O hino oficial palestino, desde 1996, é \"Fida'i\"." },
            { k: "Al-Ashiqeen", ar: "فرقة العاشقين", y: "fund. 1977", c: "Palestina", g: "palestina", d: "Grupo formado em Damasco que gravou as canções da revolução palestina, com dabke, coros e poemas de resistência." },
            { k: "Sabreen", ar: "صابرين", y: "fund. 1980", c: "Palestina", g: "palestina", d: "Grupo de Jerusalém de Said Murad e Kamilya Jubran que misturou maqam, jazz e poesia de Darwish e Samih al-Qasim." },
            { k: "Marcel Khalife", ar: "مرسيل خليفة", y: "n. 1950", c: "Líbano", g: "palestina", d: "Alaudista libanês que musicou dezenas de poemas de Mahmoud Darwish e tornou-os canções conhecidas em todo o mundo árabe." },
            { k: "Rim Banna", ar: "ريم بنا", y: "1966–2018", c: "Palestina", g: "palestina", d: "Cantora de Nazaré que recuperou cantigas de ninar e canções tradicionais palestinas em arranjos novos." },
            { k: "Kamilya Jubran", ar: "كاميليا جبران", y: "n. 1963", c: "Palestina", g: "palestina", d: "Voz e qanun do Sabreen; depois, carreira solo experimental na Europa, entre maqam e eletrônica." },
            { k: "Simon Shaheen", ar: "سيمون شاهين", y: "n. 1955", c: "Palestina", g: "palestina", d: "Virtuoso de oud e violino nascido em Tarshiha, na Galileia; levou a música árabe clássica para salas de concerto dos EUA." },
            { k: "Le Trio Joubran", ar: "الثلاثي جبران", y: "fund. 2004", c: "Palestina", g: "palestina", d: "Três irmãos alaudistas de Nazaré que tocaram com Mahmoud Darwish até a morte do poeta." },
            { k: "Mohammed Assaf", ar: "محمد عساف", y: "n. 1989", c: "Palestina", g: "palestina", d: "Cantor de Gaza que venceu o Arab Idol em 2013; virou símbolo popular, com canções patrióticas e de dabke." },
            { k: "Nai Barghouti", ar: "ناي البرغوثي", y: "n. 1997", c: "Palestina", g: "palestina", d: "Cantora e flautista que junta tarab, jazz e improvisação vocal." },
            { k: "DAM", ar: "دام", y: "fund. 1999", c: "Palestina", g: "hiphop", d: "Pioneiros do hip-hop palestino, de Lydd (Lod), cidade mista dentro de Israel; rimam sobre racismo, demolições e memória." },
            { k: "Shadia Mansour", ar: "شادية منصور", y: "", c: "Palestina", g: "hiphop", d: "Rapper palestina nascida em Londres, chamada de \"primeira-dama do hip-hop árabe\"." },
            { k: "Shabjdeed", ar: "شب جديد", y: "", c: "Palestina", g: "hiphop", d: "Rapper de Ramallah do coletivo BLTNM, um dos nomes centrais do trap em árabe palestino." },
            { k: "47Soul", ar: "47Soul", y: "fund. 2013", c: "Palestina", g: "hiphop", d: "Banda de Amã que criou o \"shamstep\": dabke eletrônica com sintetizadores." },
            { k: "Sama' Abdulhadi", ar: "سماء عبد الهادي", y: "", c: "Palestina", g: "hiphop", d: "DJ de techno de Ramallah, conhecida como a primeira DJ de techno da Palestina." },
            { k: "Saint Levant", ar: "سانت ليفانت", y: "n. 2000", c: "Palestina", g: "hiphop", d: "Nascido em Jerusalém e criado em Gaza; mistura árabe, inglês e francês. Álbuns Deira (2024), Love Letters (2025) e Afandi (2026)." },
            { k: "Elyanna", ar: "إليانا", y: "", c: "Palestina", g: "hiphop", d: "Cantora palestino-chilena de Nazaré; em 2023 fez no Coachella o primeiro show inteiro em árabe do festival. Álbum Woledto (2024)." },
            { k: "Dabke", ar: "دبكة", y: "", c: "Levante", g: "folclore", d: "Dança de roda em linha com pisões no chão, acompanhada por mijwiz, tambor e canto; nas aldeias marcava casamentos e colheitas." },
            { k: "Ataaba e mijana", ar: "عتابا وميجانا", y: "", c: "Levante", g: "folclore", d: "Formas de canto poético improvisado, de quatro versos, cantadas em casamentos; a ataaba é lamento, a mijana costuma vir como refrão." },
            { k: "Zajal", ar: "زجل", y: "", c: "Levante", g: "folclore", d: "Poesia oral em dialeto, improvisada em duelos entre poetas diante do público." }
        ];

        const ARTS_GLOSS = [
            ["Tarab", "طرب", "O êxtase musical: a emoção compartilhada entre cantor e público, que pede repetição e variação de uma frase até o \"ah\" coletivo."],
            ["Maqam", "مقام", "Sistema de escalas árabe. Cada maqam é feito de pequenos blocos (ajnas) e tem notas de partida, de repouso e um caminho melódico próprio."],
            ["Quarto de tom", "ربع تون", "Intervalos entre o semitom e o tom inteiro, como o mi meio-bemol do maqam Rast. Não existem no piano."],
            ["Taqsim", "تقسيم", "Improvisação instrumental livre, sem ritmo fixo, que apresenta o maqam antes da canção."],
            ["Mawwal", "موال", "Improvisação vocal sobre um poema, sem ritmo fixo, que costuma abrir uma canção."],
            ["Muwashshah", "موشح", "Forma poética e musical estrófica nascida na al-Andalus e conservada sobretudo em Aleppo."],
            ["Iqa'", "إيقاع", "Ciclo rítmico feito de batidas graves (dum) e agudas (tak), como o maqsum."],
            ["Takht", "تخت", "O pequeno conjunto clássico: oud, qanun, nay, violino e riq."],
            ["Zaghrouta", "زغروطة", "O grito agudo e trinado das mulheres em festas e funerais. É a forma falada; no árabe padrão, zaghrūda (زغرودة)."],
            ["Dal'ona", "دلعونا", "Canção-refrão popular da dabke, com versos improvisados sobre amor, terra e saudade."]
        ];
        // =====================================================================
        // ABA CINEMA E MÚSICA (2.8.0): LÓGICA
        // =====================================================================
        const ARTS = { side: 'cinema', era: 6, country: 0, filter: 'todos', q: '', gGenre: 'todos', maqam: 0, playing: null, drone: null, seq: null, iqa: 0, bpm: 100, steps: [], step: 0, inited: false, newsAt: 0 };
        const ARTS_WL_KEY = 'almizan_watchlist_v28';
        const ARTS_HUE = { 'Palestina': 352, 'Egito': 40, 'Argélia': 150, 'Tunísia': 8, 'Líbano': 165, 'Síria': 205, 'Marrocos': 20, 'Jordânia': 320, 'Arábia Saudita': 120, 'Mauritânia': 52 };

        function artsWL() { try { return new Set(JSON.parse(SafeStorage.get(ARTS_WL_KEY) || '[]')); } catch (e) { return new Set(); } }
        function artsFilm(id) { return ARTS_FILMS.find(f => f.id === id); }
        function artsQ(s) { return encodeURIComponent(s); }

        // ---------- lado (cinema / música) ----------
        function artsSide(side) {
            ARTS.side = side;
            document.querySelectorAll('.arts-switch button').forEach(b => { const on = b.dataset.side === side; b.classList.toggle('is-on', on); b.setAttribute('aria-selected', on); });
            const sw = document.querySelector('.arts-switch');
            if (sw) sw.dataset.side = side;
            const c = document.getElementById('arts-cinema'), m = document.getElementById('arts-musica'), a = document.getElementById('arts-atelie');
            if (c) c.hidden = side !== 'cinema';
            if (m) m.hidden = side !== 'musica';
            if (a) a.hidden = side !== 'atelie';
            if (side === 'atelie') { setTimeout(atelInit, 30); oficinasArmar(); } else { if (typeof tatStopAuto === 'function') tatStopAuto(); if (typeof oficinasPausa === 'function') oficinasPausa(); }
            if (side !== 'musica') artsStopAll();
            if (typeof motionReveal === 'function') motionReveal(document.getElementById('arts-' + side));
        }

        // ---------- cartaz tipográfico ----------
        function artsPoster(f, small) {
            const h = ARTS_HUE[f.c] ?? 260;
            const kind = f.t === 'doc' ? 'documentário' : f.t === 'curta' ? 'curta' : 'ficção';
            return `<div class="arts-poster${small ? ' is-small' : ''}" style="--h:${h}" data-film="${esc(f.id)}">
                <span class="ap-year">${f.y}</span>
                <span class="ap-kind">${kind}</span>
                <b class="ap-title">${esc(f.pt)}</b>
                <span class="ap-dir">${esc(f.dir)}</span>
                <span class="ap-c">${esc(f.c)}</span>
            </div>`;
        }

        // ---------- linha do tempo ----------
        function artsRenderEras() {
            const rail = document.getElementById('arts-eras');
            if (!rail) return;
            rail.innerHTML = ARTS_ERAS.map((e, i) => `<button class="arts-era${i === ARTS.era ? ' is-on' : ''}" onclick="artsEra(${i})" style="--i:${i}"><b>${e.y}</b><span>${esc(e.t)}</span></button>`).join('')
                + `<span class="arts-era-line" style="--p:${ARTS.era / (ARTS_ERAS.length - 1)}"></span>`;
            const e = ARTS_ERAS[ARTS.era];
            const p = document.getElementById('arts-era-panel');
            if (!p) return;
            const films = e.films.map(artsFilm).filter(Boolean);
            p.innerHTML = `<div class="arts-era-txt">
                    <span class="arts-era-ar" lang="ar">${e.ar}</span>
                    <h3>${esc(e.t)} <small>${e.y}</small></h3>
                    <p>${esc(e.d)}</p>
                    <p class="arts-geo"><b>Para a geografia:</b> ${esc(e.geo)}</p>
                    ${e.verify ? '<span class="data-badge db-verify">datas e autoria das primeiras imagens ainda debatidas; conferir antes de citar</span>' : ''}
                </div>
                <div class="arts-era-films">${films.length ? films.map(f => `<button class="arts-mini" onclick="artsOpenFilm('${esc(f.id).replace(/'/g, "\\'")}')">${artsPoster(f, true)}</button>`).join('') : '<p class="grim-hint">Quase nada sobreviveu deste período. É um campo aberto de pesquisa em arquivos.</p>'}</div>`;
            p.classList.remove('is-anim'); void p.offsetWidth; p.classList.add('is-anim');
        }
        function artsEra(i) { ARTS.era = Math.max(0, Math.min(ARTS_ERAS.length - 1, i)); artsRenderEras(); }

        // ---------- países ----------
        function artsRenderCountries() {
            const box = document.getElementById('arts-countries');
            if (!box) return;
            box.innerHTML = ARTS_COUNTRIES.map((c, i) => `<button class="arts-country${i === ARTS.country ? ' is-on' : ''}" style="--h:${c.h}" onclick="artsCountry(${i})"><span lang="ar">${c.ar}</span><b>${c.k}</b></button>`).join('');
            const c = ARTS_COUNTRIES[ARTS.country];
            const p = document.getElementById('arts-country-panel');
            if (!p) return;
            p.style.setProperty('--h', c.h);
            p.innerHTML = `<div><h3>${c.k} <span lang="ar">${c.ar}</span></h3><p>${esc(c.d)}</p></div>
                <div class="arts-era-films">${c.films.map(artsFilm).filter(Boolean).map(f => `<button class="arts-mini" onclick="artsOpenFilm('${esc(f.id).replace(/'/g, "\\'")}')">${artsPoster(f, true)}</button>`).join('')}</div>`;
            p.classList.remove('is-anim'); void p.offsetWidth; p.classList.add('is-anim');
        }
        function artsCountry(i) { ARTS.country = i; artsRenderCountries(); }

        // ---------- catálogo ----------
        function artsRenderFilms() {
            const grid = document.getElementById('arts-films');
            if (!grid) return;
            const wl = artsWL();
            const q = clemNorm(ARTS.q);
            const list = ARTS_FILMS.filter(f => {
                if (ARTS.filter === 'palestina' && !f.p) return false;
                if (ARTS.filter === 'arabe' && f.p) return false;
                if (ARTS.filter === 'doc' && f.t !== 'doc') return false;
                if (ARTS.filter === 'curta' && f.t !== 'curta') return false;
                if (ARTS.filter === 'lista' && !wl.has(f.id)) return false;
                if (q && !clemNorm([f.pt, f.or, f.id, f.dir, f.c, f.s, f.y].join(' ')).includes(q)) return false;
                return true;
            }).sort((a, b) => a.y - b.y);
            document.querySelectorAll('.arts-filter').forEach(b => b.classList.toggle('is-on', b.dataset.f === ARTS.filter));
            const wlc = document.getElementById('arts-wl-count'); if (wlc) wlc.textContent = wl.size;
            grid.innerHTML = list.length ? list.map((f, i) => `
                <article class="arts-film" style="--i:${i}">
                    <button class="arts-film-poster" onclick="artsOpenFilm('${esc(f.id).replace(/'/g, "\\'")}')" aria-label="Abrir ${esc(f.pt)}" onmousemove="artsTilt(event,this)" onmouseleave="artsTilt(null,this)">${artsPoster(f)}</button>
                    <div class="arts-film-body">
                        <div class="arts-film-meta">${f.y}, ${esc(f.c)}${f.a ? ` <span class="arts-prize" title="${esc(f.a)}">★ ${esc(f.a.split(';')[0])}</span>` : ''}</div>
                        <p>${esc(f.s)}</p>
                        <div class="arts-film-actions">
                            <button class="arts-wl${wl.has(f.id) ? ' is-on' : ''}" onclick="artsToggleWL('${esc(f.id).replace(/'/g, "\\'")}')" aria-pressed="${wl.has(f.id)}">${wl.has(f.id) ? 'Na minha lista' : 'Quero ver'}</button>
                            <button onclick="artsOpenFilm('${esc(f.id).replace(/'/g, "\\'")}')">Detalhes</button>
                        </div>
                    </div>
                </article>`).join('') : `<p class="grim-hint">${ARTS.filter === 'lista' ? 'Sua lista está vazia. Clique em "Quero ver" nos filmes que quiser guardar.' : 'Nenhum filme com esse filtro.'}</p>`;
            grid.classList.remove('is-anim'); void grid.offsetWidth; grid.classList.add('is-anim');
        }
        function artsSetFilter(f) { ARTS.filter = f; artsRenderFilms(); }
        function artsSearch(v) { ARTS.q = v || ''; artsRenderFilms(); }
        function artsToggleWL(id) {
            const wl = artsWL();
            if (wl.has(id)) wl.delete(id); else wl.add(id);
            SafeStorage.set(ARTS_WL_KEY, JSON.stringify([...wl]));
            showToast(wl.has(id) ? 'Filme guardado na sua lista.' : 'Filme tirado da lista.');
            artsRenderFilms();
        }
        function artsTilt(ev, el) {
            if (typeof motionOff === 'function' && motionOff()) return;
            const p = el.firstElementChild;
            if (!ev) { p.style.transform = ''; return; }
            const r = el.getBoundingClientRect();
            const x = (ev.clientX - r.left) / r.width - 0.5, y = (ev.clientY - r.top) / r.height - 0.5;
            p.style.transform = `perspective(700px) rotateY(${x * 14}deg) rotateX(${-y * 14}deg) scale(1.03)`;
        }

        function artsToday() {
            const box = document.getElementById('arts-today');
            if (!box) return;
            const d = new Date(); const idx = (d.getFullYear() * 372 + d.getMonth() * 31 + d.getDate()) % ARTS_FILMS.length;
            const f = ARTS_FILMS[idx];
            box.innerHTML = `${artsPoster(f)}<div class="arts-today-txt"><span class="arts-kicker">Sessão de hoje</span><h3>${esc(f.pt)} <small>(${f.y})</small></h3>
                <p class="arts-film-meta">${esc(f.dir)}, ${esc(f.c)}${f.a ? `. ${esc(f.a)}` : ''}</p><p>${esc(f.s)}</p>
                ${f.g ? `<p class="arts-geo"><b>Para a geografia:</b> ${esc(f.g)}</p>` : ''}
                <div class="arts-film-actions"><button class="grim-btn" onclick="artsOpenFilm('${esc(f.id).replace(/'/g, "\\'")}')">Ver detalhes</button><a class="grim-btn" href="https://www.justwatch.com/br/busca?q=${artsQ(f.id)}" target="_blank" rel="noopener noreferrer">Onde assistir</a></div></div>`;
        }

        function artsOpenFilm(id) {
            const f = artsFilm(id);
            if (!f) return;
            ARTS.cur = f;
            const body = `<div class="arts-modal">${artsPoster(f)}<div>
                <p><b>Título internacional:</b> ${esc(f.id)}${f.or ? `<br><b>Título original:</b> ${esc(f.or)}` : ''}<br><b>Direção:</b> ${esc(f.dir)}<br><b>País:</b> ${esc(f.c)}, ${f.y}<br><b>Formato:</b> ${f.t === 'doc' ? 'documentário' : f.t === 'curta' ? 'curta-metragem' : 'ficção'}</p>
                ${f.a ? `<p><b>Prêmios:</b> ${esc(f.a)}</p>` : ''}
                <p>${esc(f.s)}</p>
                ${f.g ? `<p class="arts-geo"><b>Para a geografia:</b> ${esc(f.g)}</p>` : ''}
                <div class="arts-film-actions">
                    <a class="grim-btn" href="https://www.justwatch.com/br/busca?q=${artsQ(f.id)}" target="_blank" rel="noopener noreferrer">Onde assistir</a>
                    <a class="grim-btn" href="https://www.youtube.com/results?search_query=${artsQ(f.id + ' ' + f.y + ' trailer')}" target="_blank" rel="noopener noreferrer">Trailer</a>
                    <a class="grim-btn" href="https://letterboxd.com/search/films/${artsQ(f.id)}/" target="_blank" rel="noopener noreferrer">Letterboxd</a>
                    <button class="grim-btn" onclick="artsFilmToGrimoire()">Guardar no grimório</button>
                </div></div></div>`;
            openDeepDiveModal('Cinema', f.pt, `${f.dir}, ${f.y}`, body, '');
            appendWikiToModal(`${f.id} ${f.y} film`, false, 'en');
        }
        function artsFilmToGrimoire() {
            const f = ARTS.cur; const notes = document.getElementById('grimoire-notes');
            if (!f || !notes) return;
            notes.value += `\n\n=== Filme: ${f.pt} (${f.y}) ===\n• Título internacional: ${f.id}\n• Direção: ${f.dir} (${f.c})\n${f.a ? '• Prêmios: ' + f.a + '\n' : ''}• Sinopse: ${f.s}\n${f.g ? '• Para a geografia: ' + f.g + '\n' : ''}• Minha leitura: \n#cinema ${f.p ? '#cinema-palestino' : '#cinema-arabe'}\n`;
            saveGrimoireNotes(); showToast('Filme guardado no grimório.');
        }

        // ================= SOM =================
        const SOM = { ctx: null, master: null, noise: null };
        function somCtx() {
            if (!SOM.ctx) {
                const AC = window.AudioContext || window.webkitAudioContext;
                if (!AC) { showToast('Este navegador não toca áudio gerado.'); return null; }
                SOM.ctx = new AC();
                const comp = SOM.ctx.createDynamicsCompressor();
                SOM.master = SOM.ctx.createGain(); SOM.master.gain.value = 0.8;
                SOM.master.connect(comp); comp.connect(SOM.ctx.destination);
                const len = SOM.ctx.sampleRate;
                SOM.noise = SOM.ctx.createBuffer(1, len, SOM.ctx.sampleRate);
                const d = SOM.noise.getChannelData(0); for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
            }
            if (SOM.ctx.state === 'suspended') SOM.ctx.resume();
            return SOM.ctx;
        }
        // corda dedilhada (Karplus-Strong): som de oud/qanun
        function somPluck(freq, t, o = {}) {
            const ctx = somCtx(); if (!ctx) return;
            const sr = ctx.sampleRate, dur = o.dur || 1.8, N = Math.max(2, Math.round(sr / freq));
            const buf = ctx.createBuffer(1, Math.floor(sr * dur), sr), y = buf.getChannelData(0);
            const decay = o.decay || 0.996, bright = o.bright ?? 0.5;
            for (let i = 0; i < N; i++) y[i] = (Math.random() * 2 - 1) * (0.6 + 0.4 * bright);
            for (let i = N; i < y.length; i++) y[i] = decay * (y[i - N] * (0.5 + bright * 0.2) + y[i - N + 1 < i ? i - N + 1 : i - N] * (0.5 - bright * 0.2));
            const src = ctx.createBufferSource(); src.buffer = buf;
            const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 1800 + bright * 4000;
            const g = ctx.createGain(); g.gain.setValueAtTime(o.gain ?? 0.55, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
            src.connect(lp); lp.connect(g); g.connect(SOM.master); src.start(t); src.stop(t + dur);
        }
        function somNay(freq, t, dur = 1.1) {
            const ctx = somCtx(); if (!ctx) return;
            const o = ctx.createOscillator(); o.type = 'sine'; o.frequency.value = freq;
            const o2 = ctx.createOscillator(); o2.type = 'triangle'; o2.frequency.value = freq * 2;
            const lfo = ctx.createOscillator(); lfo.frequency.value = 5.2; const lg = ctx.createGain(); lg.gain.value = freq * 0.008; lfo.connect(lg); lg.connect(o.frequency);
            const n = ctx.createBufferSource(); n.buffer = SOM.noise; n.loop = true; const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = freq * 2; bp.Q.value = 1.5;
            const g = ctx.createGain(), g2 = ctx.createGain(), gn = ctx.createGain(); g2.gain.value = 0.12; gn.gain.value = 0.25;
            g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.35, t + 0.12); g.gain.setValueAtTime(0.35, t + dur - 0.2); g.gain.linearRampToValueAtTime(0.0001, t + dur);
            o.connect(g); o2.connect(g2); g2.connect(g); n.connect(bp); bp.connect(gn); gn.connect(g); g.connect(SOM.master);
            [o, o2, lfo, n].forEach(x => { x.start(t); x.stop(t + dur + 0.05); });
        }
        function somDrum(kind, t, gain = 1) {
            const ctx = somCtx(); if (!ctx) return;
            if (kind === 'D') {
                const o = ctx.createOscillator(); o.type = 'sine';
                o.frequency.setValueAtTime(150, t); o.frequency.exponentialRampToValueAtTime(58, t + 0.18);
                const g = ctx.createGain(); g.gain.setValueAtTime(0.95 * gain, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.45);
                o.connect(g); g.connect(SOM.master); o.start(t); o.stop(t + 0.5);
            } else {
                const n = ctx.createBufferSource(); n.buffer = SOM.noise;
                const hp = ctx.createBiquadFilter(); hp.type = 'bandpass'; hp.frequency.value = kind === 'k' ? 2600 : 3400; hp.Q.value = 0.9;
                const g = ctx.createGain(); g.gain.setValueAtTime((kind === 'k' ? 0.35 : 0.7) * gain, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.09);
                const o = ctx.createOscillator(); o.frequency.value = 820; const go = ctx.createGain(); go.gain.setValueAtTime(0.25 * gain, t); go.gain.exponentialRampToValueAtTime(0.001, t + 0.04);
                n.connect(hp); hp.connect(g); g.connect(SOM.master); o.connect(go); go.connect(SOM.master);
                n.start(t, Math.random()); n.stop(t + 0.12); o.start(t); o.stop(t + 0.06);
            }
        }
        function somRiq(t) {
            const ctx = somCtx(); if (!ctx) return;
            [0, 0.035, 0.07].forEach((dt, i) => {
                const n = ctx.createBufferSource(); n.buffer = SOM.noise; const hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 6500;
                const g = ctx.createGain(); g.gain.setValueAtTime(0.4 / (i + 1), t + dt); g.gain.exponentialRampToValueAtTime(0.001, t + dt + 0.22);
                n.connect(hp); hp.connect(g); g.connect(SOM.master); n.start(t + dt, Math.random()); n.stop(t + dt + 0.25);
            });
            somDrum('k', t, 0.6);
        }
        function somMijwiz(freq, t, dur = 0.5) {
            const ctx = somCtx(); if (!ctx) return;
            const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 1300; bp.Q.value = 0.8;
            const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.22, t + 0.03); g.gain.setValueAtTime(0.22, t + dur - 0.05); g.gain.linearRampToValueAtTime(0.0001, t + dur);
            [1, 1.012].forEach(k => { const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = freq * k; o.connect(bp); o.start(t); o.stop(t + dur + 0.02); });
            bp.connect(g); g.connect(SOM.master);
        }
        function artsStopAll() {
            if (ARTS.playing) { ARTS.playing.forEach(clearTimeout); ARTS.playing = null; }
            if (ARTS.drone) { try { ARTS.drone.forEach(n => n.stop()); } catch (e) {} ARTS.drone = null; document.getElementById('maqam-drone')?.classList.remove('is-on'); }
            artsIqaStop();
            document.querySelectorAll('.mq-note.is-on').forEach(n => n.classList.remove('is-on'));
        }

        // ---------- laboratório de maqam ----------
        function artsMaqamFreqs(m) { let q = 0; const out = [m.tonic]; m.steps.forEach(s => { q += s; out.push(m.tonic * Math.pow(2, q / 24)); }); return out; }
        function artsRenderMaqam() {
            const list = document.getElementById('maqam-list');
            if (!list) return;
            list.innerHTML = ARTS_MAQAM.map((m, i) => `<button class="mq-btn${i === ARTS.maqam ? ' is-on' : ''}" onclick="artsMaqam(${i})"><b>${m.k}</b><span lang="ar">${m.ar}</span></button>`).join('');
            const m = ARTS_MAQAM[ARTS.maqam];
            // escada: cada degrau tem largura proporcional ao intervalo em quartos de tom
            const ladder = document.getElementById('maqam-ladder');
            let x = 0; const W = 24;
            const cells = m.notes.map((n, i) => { const left = x; if (i < m.steps.length) x += m.steps[i]; return { n, left, i }; });
            ladder.innerHTML = `<div class="mq-track">${Array.from({ length: 25 }, (_, k) => `<span class="mq-tick${k % 2 ? ' is-q' : ''}" style="left:${k / W * 100}%"></span>`).join('')}
                ${cells.map(c => `<button class="mq-note${/½/.test(c.n) ? ' is-quarter' : ''}" style="left:${c.left / W * 100}%;--i:${c.i}" onclick="artsPlayNote(${c.i})" title="Tocar ${c.n}"><span>${c.n}</span></button>`).join('')}
                ${m.steps.map((s, i) => `<span class="mq-step${s === 3 ? ' is-34' : s === 6 ? ' is-wide' : ''}" style="left:${(cells[i].left + s / 2) / W * 100}%">${s === 2 ? '½' : s === 3 ? '¾' : s === 4 ? '1' : s === 6 ? '1½' : s / 4}</span>`).join('')}</div>`;
            document.getElementById('maqam-info').innerHTML = `<h3>${m.k} <span lang="ar">${m.ar}</span></h3><p>${esc(m.mood)}</p><p class="arts-film-meta">Tônica: ${m.tn}. ${esc(m.jins)}. Os números entre as notas são o tamanho dos intervalos em tons: ¾ é o intervalo de três quartos de tom, que não existe no piano.</p>`;
        }
        function artsMaqam(i) { const wasDrone = !!ARTS.drone; artsStopAll(); ARTS.maqam = i; artsRenderMaqam(); if (wasDrone) artsDrone(); }
        function artsPlayNote(i) {
            const ctx = somCtx(); if (!ctx) return;
            const f = artsMaqamFreqs(ARTS_MAQAM[ARTS.maqam])[i];
            somPluck(f, ctx.currentTime + 0.01);
            const el = document.querySelectorAll('.mq-note')[i];
            if (el) { el.classList.add('is-on'); setTimeout(() => el.classList.remove('is-on'), 380); }
        }
        function artsPlayScale() {
            const ctx = somCtx(); if (!ctx) return;
            if (ARTS.playing) { artsStopAll(); return; }
            const fs = artsMaqamFreqs(ARTS_MAQAM[ARTS.maqam]);
            const order = [0, 1, 2, 3, 4, 5, 6, 7, 6, 5, 4, 3, 2, 1, 0];
            const dt = 0.38, t0 = ctx.currentTime + 0.05;
            const notes = document.querySelectorAll('.mq-note');
            ARTS.playing = [];
            order.forEach((ix, k) => {
                somPluck(fs[ix], t0 + k * dt, { dur: k === order.length - 1 ? 2.4 : 1.4 });
                ARTS.playing.push(setTimeout(() => { notes.forEach(n => n.classList.remove('is-on')); notes[ix]?.classList.add('is-on'); }, (k * dt + 0.05) * 1000));
            });
            ARTS.playing.push(setTimeout(() => { notes.forEach(n => n.classList.remove('is-on')); ARTS.playing = null; document.getElementById('maqam-play').textContent = 'Tocar a escala'; }, (order.length * dt + 0.6) * 1000));
            document.getElementById('maqam-play').textContent = 'Parar';
        }
        function artsDrone() {
            const ctx = somCtx(); if (!ctx) return;
            const btn = document.getElementById('maqam-drone');
            if (ARTS.drone) { try { ARTS.drone.forEach(n => n.stop()); } catch (e) {} ARTS.drone = null; btn?.classList.remove('is-on'); return; }
            const f = ARTS_MAQAM[ARTS.maqam].tonic / 2;
            const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 520;
            const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, ctx.currentTime); g.gain.linearRampToValueAtTime(0.11, ctx.currentTime + 0.8);
            const oscs = [1, 1.5, 2].map(k => { const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = f * k; o.connect(lp); o.start(); return o; });
            lp.connect(g); g.connect(SOM.master);
            ARTS.drone = oscs; btn?.classList.add('is-on');
        }

        // ---------- ritmos ----------
        function artsIqaPreset(i) {
            ARTS.iqa = i;
            ARTS.steps = ARTS_IQA[i].p.split(' ').map(x => x === '.' ? '' : x);
            artsRenderIqa();
        }
        function artsRenderIqa() {
            const pre = document.getElementById('iqa-presets');
            if (!pre) return;
            pre.innerHTML = ARTS_IQA.map((r, i) => `<button class="mq-btn${i === ARTS.iqa ? ' is-on' : ''}" onclick="artsIqaPreset(${i})"><b>${r.k}</b><span lang="ar">${r.ar}</span></button>`).join('');
            document.getElementById('iqa-steps').innerHTML = ARTS.steps.map((s, i) => `<button class="iqa-step${s ? ' is-' + s : ''}" onclick="artsIqaCycle(${i})" aria-label="Tempo ${i + 1}: ${s === 'D' ? 'dum' : s === 'T' ? 'tak' : 'silêncio'}"><span>${s === 'D' ? 'Dum' : s === 'T' ? 'Tak' : '·'}</span></button>`).join('');
            document.getElementById('iqa-desc').textContent = ARTS_IQA[ARTS.iqa].d;
        }
        function artsIqaCycle(i) {
            const order = ['', 'D', 'T'];
            ARTS.steps[i] = order[(order.indexOf(ARTS.steps[i]) + 1) % 3];
            artsRenderIqa();
            const ctx = somCtx(); if (ctx && ARTS.steps[i]) somDrum(ARTS.steps[i], ctx.currentTime + 0.01);
        }
        function artsIqaToggle() { if (ARTS.seq) artsIqaStop(); else artsIqaStart(); }
        function artsIqaStart() {
            const ctx = somCtx(); if (!ctx) return;
            ARTS.step = 0; ARTS.nextT = ctx.currentTime + 0.08;
            const tick = () => {
                const stepDur = 60 / ARTS.bpm / 2;
                while (ARTS.nextT < ctx.currentTime + 0.12) {
                    const s = ARTS.steps[ARTS.step], ix = ARTS.step;
                    if (s) somDrum(s, ARTS.nextT);
                    const delay = Math.max(0, (ARTS.nextT - ctx.currentTime) * 1000);
                    setTimeout(() => { document.querySelectorAll('.iqa-step').forEach((b, k) => b.classList.toggle('is-now', k === ix)); }, delay);
                    ARTS.nextT += stepDur;
                    ARTS.step = (ARTS.step + 1) % ARTS.steps.length;
                }
            };
            ARTS.seq = setInterval(tick, 25); tick();
            const b = document.getElementById('iqa-play'); if (b) b.textContent = 'Parar';
        }
        function artsIqaStop() {
            if (ARTS.seq) { clearInterval(ARTS.seq); ARTS.seq = null; }
            document.querySelectorAll('.iqa-step.is-now').forEach(b => b.classList.remove('is-now'));
            const b = document.getElementById('iqa-play'); if (b) b.textContent = 'Tocar';
        }
        function artsBpm(v) { ARTS.bpm = +v; const l = document.getElementById('iqa-bpm-l'); if (l) l.textContent = v + ' bpm'; }

        // ---------- instrumentos ----------
        const ARTS_SVG = {
            oud: '<svg viewBox="0 0 120 120"><ellipse cx="52" cy="72" rx="30" ry="34" fill="currentColor" opacity=".9"/><circle cx="52" cy="66" r="7" fill="var(--bg-card)"/><rect x="74" y="20" width="9" height="38" rx="3" transform="rotate(32 78 40)" fill="currentColor"/><path d="M88 14l14-6 4 8-14 6z" fill="currentColor"/><path d="M38 94l30-50" stroke="var(--bg-card)" stroke-width="1.2" opacity=".6"/></svg>',
            qanun: '<svg viewBox="0 0 120 120"><path d="M14 36h92l-18 52H14z" fill="currentColor" opacity=".9"/>' + Array.from({ length: 9 }, (_, i) => `<path d="M18 ${42 + i * 5}h${84 - i * 3.4}" stroke="var(--bg-card)" stroke-width="1"/>`).join('') + '<rect x="16" y="40" width="20" height="44" fill="var(--bg-card)" opacity=".25"/></svg>',
            nay: '<svg viewBox="0 0 120 120"><rect x="10" y="54" width="100" height="12" rx="6" fill="currentColor" transform="rotate(-18 60 60)"/>' + [0, 1, 2, 3, 4, 5].map(i => `<circle cx="${50 + i * 9}" cy="${63 - i * 2.9}" r="2.2" fill="var(--bg-card)"/>`).join('') + '</svg>',
            darbuka: '<svg viewBox="0 0 120 120"><ellipse cx="60" cy="24" rx="30" ry="8" fill="currentColor"/><path d="M30 24c0 26 18 32 18 48 0 12-8 20-8 30h40c0-10-8-18-8-30 0-16 18-22 18-48z" fill="currentColor" opacity=".85"/><path d="M40 40h40M44 52h32" stroke="var(--bg-card)" stroke-width="2" opacity=".5"/></svg>',
            riq: '<svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="40" fill="none" stroke="currentColor" stroke-width="12"/><circle cx="60" cy="60" r="33" fill="currentColor" opacity=".25"/>' + [0, 72, 144, 216, 288].map(a => { const r = a * Math.PI / 180; return `<circle cx="${60 + 40 * Math.cos(r)}" cy="${60 + 40 * Math.sin(r)}" r="7" fill="var(--bg-card)" stroke="currentColor" stroke-width="2"/>`; }).join('') + '</svg>',
            mijwiz: '<svg viewBox="0 0 120 120"><rect x="44" y="10" width="10" height="100" rx="5" fill="currentColor" transform="rotate(-8 49 60)"/><rect x="62" y="10" width="10" height="100" rx="5" fill="currentColor" opacity=".8" transform="rotate(-8 67 60)"/>' + [0, 1, 2, 3, 4].map(i => `<circle cx="${51 - i * 1.4 + 4}" cy="${50 + i * 10}" r="2" fill="var(--bg-card)"/><circle cx="${69 - i * 1.4 + 4}" cy="${50 + i * 10}" r="2" fill="var(--bg-card)"/>`).join('') + '</svg>'
        };
        function artsRenderInstr() {
            const box = document.getElementById('arts-instr');
            if (!box) return;
            box.innerHTML = ARTS_INSTR.map((x, i) => `<button class="arts-instr" onclick="artsPlayInstr(${i}, this)"><span class="arts-instr-art">${ARTS_SVG[x.snd]}</span><b>${x.k} <span lang="ar">${x.ar}</span></b><p>${esc(x.d)}</p><span class="arts-instr-hint">Clique para ouvir</span></button>`).join('');
        }
        function artsPlayInstr(i, el) {
            const ctx = somCtx(); if (!ctx) return;
            const t = ctx.currentTime + 0.02, k = ARTS_INSTR[i].snd;
            const hijaz = [293.66, 311.13, 369.99, 392, 440];
            if (k === 'oud') [0, 1, 2, 3, 4, 3, 2].forEach((n, j) => somPluck(hijaz[n] / 2, t + j * 0.22, { dur: 1.4, bright: 0.35 }));
            if (k === 'qanun') [0, 1, 2, 3, 4, 3, 2, 1, 0].forEach((n, j) => { somPluck(hijaz[n], t + j * 0.11, { dur: 1.1, bright: 0.95, gain: 0.35 }); somPluck(hijaz[n] * 2, t + j * 0.11, { dur: 0.8, bright: 1, gain: 0.15 }); });
            if (k === 'nay') { somNay(293.66, t, 1.0); somNay(329.63 * Math.pow(2, -1 / 24), t + 0.9, 0.7); somNay(293.66, t + 1.5, 1.4); }
            if (k === 'darbuka') ['D', 'T', '', 'T', 'D', '', 'T', ''].forEach((s, j) => s && somDrum(s, t + j * 0.16));
            if (k === 'riq') [0, 1, 2, 3].forEach(j => somRiq(t + j * 0.24));
            if (k === 'mijwiz') [0, 1, 2, 1, 0, 1, 2, 3].forEach((n, j) => somMijwiz(hijaz[n] * 1.5, t + j * 0.17, 0.16));
            el.classList.remove('is-play'); void el.offsetWidth; el.classList.add('is-play');
        }

        // ---------- vozes ----------
        function artsRenderArtists() {
            const box = document.getElementById('arts-artists');
            if (!box) return;
            document.querySelectorAll('.arts-gfilter').forEach(b => b.classList.toggle('is-on', b.dataset.g === ARTS.gGenre));
            const list = ARTS_ARTISTS.filter(a => ARTS.gGenre === 'todos' || a.g === ARTS.gGenre);
            const hue = { tarab: 40, palestina: 352, hiphop: 280, folclore: 150 };
            box.innerHTML = list.map((a, i) => `<article class="arts-artist" style="--h:${hue[a.g]};--i:${i}">
                <div class="arts-artist-ar" lang="ar">${a.ar}</div>
                <h4>${esc(a.k)}</h4>
                <div class="arts-film-meta">${[a.c, a.y].filter(Boolean).join(', ')}</div>
                <p>${esc(a.d)}</p>
                <div class="arts-film-actions">
                    <a href="https://www.youtube.com/results?search_query=${artsQ(a.k + ' ' + (a.g === 'folclore' ? 'palestinian' : ''))}" target="_blank" rel="noopener noreferrer">Ouvir no YouTube</a>
                    <a href="https://open.spotify.com/search/${artsQ(a.k)}" target="_blank" rel="noopener noreferrer">Spotify</a>
                    <button onclick="artsArtistWiki(${ARTS_ARTISTS.indexOf(a)})">Verbete</button>
                </div></article>`).join('');
            box.classList.remove('is-anim'); void box.offsetWidth; box.classList.add('is-anim');
        }
        function artsSetGenre(g) { ARTS.gGenre = g; artsRenderArtists(); }
        function artsArtistWiki(i) {
            const a = ARTS_ARTISTS[i]; if (!a) return;
            openDeepDiveModal('Música', a.k, [a.c, a.y].filter(Boolean).join(', '), `<p>${esc(a.d)}</p>`, '');
            appendWikiToModal(a.k.replace(/\s*\(\d{4}\)/, ''), false);
        }

        function artsRenderGloss() {
            const box = document.getElementById('arts-gloss');
            if (!box) return;
            box.innerHTML = ARTS_GLOSS.map(([t, ar, d], i) => `<details class="arts-gl" style="--i:${i}"><summary><b>${t}</b><span lang="ar">${ar}</span></summary><p>${esc(d)}</p></details>`).join('');
        }

        // ---------- no radar (notícias ao vivo) ----------
        const ARTS_NEWS_Q = [
            ['Cinema', 'pt', '"cinema palestino" OR "filme palestino" OR "cineasta palestino"'],
            ['Cinema', 'en', '"Palestinian film" OR "Palestinian filmmaker"'],
            ['Música', 'pt', '"música palestina" OR "cantor palestino" OR "cantora palestina"'],
            ['Música', 'en', '"Palestinian singer" OR "Palestinian musician" OR "Palestinian rapper"']
        ];
        async function artsGdelt() {
            const q = encodeURIComponent('("palestinian film" OR "palestinian cinema" OR "palestinian filmmaker" OR "palestinian music" OR "palestinian singer" OR "palestinian rapper")');
            const r = await gdeltFetch(`https://api.gdeltproject.org/api/v2/doc/doc?query=${q}&mode=artlist&format=json&maxrecords=20&sort=datedesc&timespan=1month`);
            const j = await r.json();
            return (j.articles || []).map(a => {
                const m = String(a.seendate || '').match(/(\d{4})(\d{2})(\d{2})T(\d{2})(\d{2})(\d{2})/);
                return { title: a.title, source: a.domain, ts: m ? Date.UTC(+m[1], +m[2] - 1, +m[3], +m[4], +m[5], +m[6]) : 0, url: a.url, kind: /music|singer|rapper|album|song/i.test(a.title) ? 'Música' : 'Cinema' };
            });
        }
        async function artsNews(force) {
            const box = document.getElementById('arts-news');
            if (!box || ARTS.newsBusy) return;
            if (!force && Date.now() - ARTS.newsAt < 30 * 60 * 1000 && box.querySelector('.arts-news')) return;
            ARTS.newsBusy = true;
            const st = document.getElementById('arts-news-status');
            if (st) st.textContent = 'Buscando…';
            const gl = l => l === 'en' ? 'hl=en-US&gl=US&ceid=US:en' : 'hl=pt-BR&gl=BR&ceid=BR:pt-419';
            const tasks = [];
            ARTS_NEWS_Q.forEach(([kind, l, q]) => {
                tasks.push(clemRss(`https://news.google.com/rss/search?q=${encodeURIComponent(q)}&${gl(l)}`).then(items => items.map(i => ({ ...i, kind, via: 'Google' }))));
                tasks.push(clemRss(`https://www.bing.com/news/search?q=${encodeURIComponent(q)}&format=rss&setlang=${l === 'en' ? 'en-US' : 'pt-BR'}`).then(items => items.map(i => ({ ...i, kind, via: 'Bing' }))));
            });
            const res = await Promise.allSettled([...tasks, artsGdelt()]);
            const seen = new Set();
            const cutoff = Date.now() - 45 * 86400000;
            const items = res.filter(r => r.status === 'fulfilled').flatMap(r => r.value).map(i => {
                if (i.ts !== undefined) return i;
                const m = String(i.title || '').match(/^(.*)\s+-\s+([^-]+)$/);
                return { title: i.via === 'Google' && m ? m[1] : i.title, source: i.source || (m ? m[2] : ''), ts: Date.parse(i.pubDate) || 0, url: i.via === 'Bing' ? clemUnwrap(i.link) : i.link, kind: i.kind };
            }).filter(i => i.title && i.url && (!i.ts || i.ts > cutoff) && !seen.has(clemNorm(i.title).slice(0, 50)) && seen.add(clemNorm(i.title).slice(0, 50)))
              .sort((a, b) => b.ts - a.ts).slice(0, 12);
            ARTS.newsAt = Date.now();
            ARTS.newsBusy = false;
            if (!items.length) {
                box.innerHTML = `<div class="arts-news-empty"><p>As fontes automáticas não responderam agora (os serviços gratuitos que fazem a ponte com o Google e o Bing às vezes caem). Enquanto isso, as buscas prontas:</p>
                    <div class="arts-film-actions">
                        <a class="grim-btn" href="https://news.google.com/search?q=${encodeURIComponent(ARTS_NEWS_Q[0][2])}&${gl('pt')}" target="_blank" rel="noopener noreferrer">Cinema palestino (português)</a>
                        <a class="grim-btn" href="https://news.google.com/search?q=${encodeURIComponent(ARTS_NEWS_Q[1][2])}&${gl('en')}" target="_blank" rel="noopener noreferrer">Palestinian film (inglês)</a>
                        <a class="grim-btn" href="https://news.google.com/search?q=${encodeURIComponent(ARTS_NEWS_Q[2][2])}&${gl('pt')}" target="_blank" rel="noopener noreferrer">Música palestina</a>
                        <a class="grim-btn" href="https://news.google.com/search?q=${encodeURIComponent(ARTS_NEWS_Q[3][2])}&${gl('en')}" target="_blank" rel="noopener noreferrer">Palestinian music (inglês)</a>
                    </div></div>`;
                if (st) st.textContent = 'Sem resposta agora';
                return;
            }
            box.innerHTML = items.map((it, i) => `<a class="arts-news" href="${safeUrl(it.url)}" target="_blank" rel="noopener noreferrer" style="--i:${i};--h:${it.kind === 'Música' ? 175 : 352}">
                <span class="arts-news-k">${it.kind}</span><b>${esc(it.title)}</b><span class="arts-film-meta">${esc(it.source || '')}${it.ts ? ', ' + clemRel(it.ts) : ''}</span></a>`).join('');
            box.classList.remove('is-anim'); void box.offsetWidth; box.classList.add('is-anim');
            if (st) st.textContent = `${items.length} notícias, atualizado às ${new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}`;
        }


        // ---------- cartazes reais (imagem do artigo da Wikipédia em inglês, carregada ao vivo) ----------
        // Títulos exatos dos artigos, para não trazer a imagem de outra página.
        const ARTS_WIKI = {
            "Fertile Memory": "Fertile Memory", "Wedding in Galilee": "Wedding in Galilee", "Chronicle of a Disappearance": "Chronicle of a Disappearance",
            "Divine Intervention": "Divine Intervention (film)", "Paradise Now": "Paradise Now", "Salt of This Sea": "Salt of This Sea",
            "The Time That Remains": "The Time That Remains", "5 Broken Cameras": "5 Broken Cameras", "Omar": "Omar (2013 film)",
            "3000 Nights": "3000 Nights", "Wajib": "Wajib (film)", "It Must Be Heaven": "It Must Be Heaven", "Gaza Mon Amour": "Gaza mon amour",
            "The Present": "The Present (2020 film)", "Farha": "Farha (film)", "Bye Bye Tiberias": "Bye Bye Tiberias", "From Ground Zero": "From Ground Zero (film)",
            "No Other Land": "No Other Land", "All That's Left of You": "All That's Left of You", "Palestine 36": "Palestine 36",
            "Once Upon a Time in Gaza": "Once Upon a Time in Gaza", "Chronicles From the Siege": "Chronicles from the Siege", "Thirteen in Gaza": "Thirteen in Gaza",
            "Cairo Station": "Cairo Station", "The Battle of Algiers": "The Battle of Algiers", "The Night of Counting the Years": "The Night of Counting the Years",
            "Everyday Life in a Syrian Village": "Everyday Life in a Syrian Village", "Chronicle of the Years of Fire": "Chronicle of the Years of Fire",
            "The Silences of the Palace": "The Silences of the Palace", "West Beirut": "West Beirut", "Wadjda": "Wadjda", "Timbuktu": "Timbuktu (2014 film)",
            "Theeb": "Theeb", "Capernaum": "Capernaum (film)", "For Sama": "For Sama", "The Blue Caftan": "The Blue Caftan", "Four Daughters": "Four Daughters (film)",
            "The Voice of Hind Rajab": "The Voice of Hind Rajab", "Someday a Child": "Someday a Child", "Curfew": "Curfew (1993 film)", "They Do Not Exist": "They Do Not Exist"
        };
        const ARTS_IMG_KEY = 'almizan_posters_v283';
        const ARTS_IMG = readJSON(ARTS_IMG_KEY, {}, 'obj');
        const ARTS_IMG_PENDING = {};
        async function artsPosterUrl(id) {
            const title = ARTS_WIKI[id];
            if (!title) return null;
            const hit = ARTS_IMG[id];
            if (hit && (hit.u || Date.now() - hit.t < 3 * 86400000)) return hit.u || null; // "sem imagem" é reconsultado a cada 3 dias
            if (ARTS_IMG_PENDING[id]) return ARTS_IMG_PENDING[id];
            ARTS_IMG_PENDING[id] = (async () => {
                let u = null;
                try {
                    const r = await fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title.replace(/ /g, '_'))}`, { signal: clemTimeout(9000) });
                    if (r.ok) {
                        const j = await r.json();
                        const isFilm = /film|documentar|movie/i.test((j.description || '') + ' ' + (j.extract || '').slice(0, 300));
                        const src = j.originalimage?.source || j.thumbnail?.source;
                        if (isFilm && j.type !== 'disambiguation' && src) u = src.replace(/\/(\d+)px-/, '/500px-');
                    }
                    ARTS_IMG[id] = { u, t: Date.now() };
                    SafeStorage.set(ARTS_IMG_KEY, JSON.stringify(ARTS_IMG));
                } catch (e) { /* rede: tenta de novo na próxima vez */ }
                delete ARTS_IMG_PENDING[id];
                return u;
            })();
            return ARTS_IMG_PENDING[id];
        }
        function artsLoadPosters(root) {
            if (appSettings.poupaDados) return;   // 4.1.0: economizar internet
            (root || document).querySelectorAll('.arts-poster[data-film]:not(.has-img):not(.img-tried)').forEach(async el => {
                el.classList.add('img-tried');
                const u = await artsPosterUrl(el.dataset.film);
                if (!u || !el.isConnected) return;
                const img = new Image();
                img.alt = ''; img.className = 'ap-img'; img.referrerPolicy = 'no-referrer'; img.loading = 'lazy';
                img.onload = () => { el.classList.add('has-img'); };
                img.onerror = () => img.remove();
                img.src = u;
                el.prepend(img);
            });
        }
        function artsPosterObserve() {
            if (ARTS.posterMo) return;
            const sec = document.getElementById('sec-artes');
            if (!sec) return;
            ARTS.posterMo = new MutationObserver(() => { clearTimeout(ARTS.posterT); ARTS.posterT = setTimeout(() => artsLoadPosters(sec), 60); });
            ARTS.posterMo.observe(sec, { childList: true, subtree: true });
            const modal = document.getElementById('modal-body');
            if (modal) new MutationObserver(() => artsLoadPosters(modal)).observe(modal, { childList: true });
            artsLoadPosters(sec);
        }
        function artsInit() {
            if (!ARTS.inited) {
                ARTS.inited = true;
                artsIqaPreset(0);
                cineRender(); artsRenderEras(); artsRenderCountries(); artsRenderFilms(); artsToday();
                artsRenderMaqam(); artsRenderInstr(); artsRenderArtists(); artsRenderGloss();
                document.addEventListener('keydown', e => {
                    if (!document.getElementById('sec-artes')?.classList.contains('active') || ARTS.side !== 'cinema') return;
                    if (e.target.closest('input, textarea, select')) return;
                    if (e.key === 'ArrowRight' && document.activeElement?.classList.contains('arts-era')) { artsEra(ARTS.era + 1); document.querySelectorAll('.arts-era')[ARTS.era]?.focus(); }
                    if (e.key === 'ArrowLeft' && document.activeElement?.classList.contains('arts-era')) { artsEra(ARTS.era - 1); document.querySelectorAll('.arts-era')[ARTS.era]?.focus(); }
                });
            }
            artsSide(ARTS.side);
            artsPosterObserve();
            artsNews();
        }

