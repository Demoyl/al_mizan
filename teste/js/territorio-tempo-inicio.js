// Al-Mizan: Palestina histórica no tempo, funções para a página e início do site.
// Parte 18 de 18. As partes carregam em ordem pelo index.html e dividem as mesmas variáveis globais.
        // =====================================================================
        // 16. v12: A PALESTINA HISTÓRICA NO TEMPO (MAPA ANIMADO)
        // Contornos reais em data/limites.json (3.12.0); porcentagens das fontes citadas.
        // Sem traçado aberto confiável, nada é desenhado (terras de 1945, Linha Amarela) ou vira ponto (Yafa em 1947, Gush Katif).
        // =====================================================================
        // Cores vivas para aparecer sobre o satélite
        const H_PAL = '#3fd6c4', H_ISR = '#9db2ff', H_OCC = '#ff4f73', H_GOLD = '#f4c24f', H_IVORY = '#fffaf0';

        const H_JAFFA = [32.052, 34.752];
        const H_SETTLEMENTS = [['Ariel', 32.105, 35.17], ['Ma\'ale Adumim', 31.775, 35.30], ['Modi\'in Illit', 31.93, 35.04], ['Beitar Illit', 31.70, 35.11], ['Efrat (Gush Etzion)', 31.66, 35.15], ['Kiryat Arba', 31.53, 35.12], ['Givat Ze\'ev', 31.86, 35.17], ['Karnei Shomron', 32.17, 35.10], ['Ofra', 31.95, 35.26], ['Shilo', 32.05, 35.29], ['Elkana', 32.11, 35.03]];
        const H_KATIF = [31.37, 34.28];
        const H_LABELS = [['Akka', 'عكا', 32.925, 35.075], ['Haifa', 'حيفا', 32.80, 34.99], ['Safad', 'صفد', 32.965, 35.50], ['Nazaré', 'الناصرة', 32.70, 35.30], ['Jenin', 'جنين', 32.46, 35.30], ['Nablus', 'نابلس', 32.22, 35.26], ['Yafa', 'يافا', 32.05, 34.75], ['Al-Lidd', 'اللد', 31.95, 34.89], ['Ramallah', 'رام الله', 31.90, 35.20], ['Al-Quds', 'القدس', 31.78, 35.23], ['Ariha', 'أريحا', 31.86, 35.45], ['Al-Khalil', 'الخليل', 31.53, 35.10], ['Gaza', 'غزة', 31.50, 34.46], ['Bir al-Sab\'', 'بئر السبع', 31.25, 34.79]];

        // Aldeias e cidades despovoadas (posição do gazeteiro Mapping the Nakba)
        const H_VILLAGES = [
            { n: 'Al-Birwa', ar: 'البروة', d: 'Akka', y: 1948, lat: 32.9055, lng: 35.1787, t: 'Aldeia natal de Mahmoud Darwish. Despovoada em 1948; sobre suas terras surgiram os assentamentos agrícolas de Ahihud e Yas\'ur.' },
            { n: 'Saffuriyya', ar: 'صفورية', d: 'Nazaré', y: 1948, lat: 32.7519, lng: 35.2778, t: 'Aldeia do poeta Taha Muhammad Ali. Despovoada em 1948; no lugar, o moshav Tzippori.' },
            { n: 'Deir Yassin', ar: 'دير ياسين', d: 'Al-Quds', y: 1948, lat: 31.7862, lng: 35.1784, t: 'Massacre em 9 de abril de 1948, que acelerou o êxodo palestino.' },
            { n: 'Lifta', ar: 'لفتا', d: 'Al-Quds', y: 1948, lat: 31.7974, lng: 35.1962, t: 'Esvaziada em 1948; é uma das raras aldeias cujas casas de pedra ainda estão de pé, abandonadas.' },
            { n: 'Ayn Karim', ar: 'عين كارم', d: 'Al-Quds', y: 1948, lat: 31.7671, lng: 35.1620, t: 'Esvaziada em 1948; hoje é um bairro de Jerusalém (Ein Karem).' },
            { n: 'Al-Tantura', ar: 'الطنطورة', d: 'Haifa', y: 1948, lat: 32.6094, lng: 34.9174, t: 'Tomada em maio de 1948; alvo de denúncias de massacre e de um longo debate histórico em Israel.' },
            { n: 'Ijzim', ar: 'إجزم', d: 'Haifa', y: 1948, lat: 32.6452, lng: 34.9896, t: 'Uma das "aldeias do triângulo" do Carmelo, tomadas em julho de 1948.' },
            { n: 'Ayn Hawd', ar: 'عين حوض', d: 'Haifa', y: 1948, lat: 32.7015, lng: 34.9802, t: 'Transformada na vila de artistas israelense Ein Hod; parte dos moradores fundou Ein Hawd al-Jadida, a poucos quilômetros.' },
            { n: 'Al-Lidd (Lydda)', ar: 'اللد', d: 'Al-Ramla', y: 1948, lat: 31.9546, lng: 34.9001, t: 'Cidade de onde dezenas de milhares foram expulsos em julho de 1948 (a "marcha de Lydda").' },
            { n: 'Al-Majdal (Asqalan)', ar: 'المجدل', d: 'Gaza', y: 1948, lat: 31.6691, lng: 34.5867, t: 'Os últimos moradores palestinos foram transferidos para Gaza em 1950; hoje é Ashkelon.' },
            { n: 'Iqrit', ar: 'إقرث', d: 'Akka', y: 1948, lat: 33.0756, lng: 35.2756, t: 'Moradores retirados em 1948 com promessa de retorno; mesmo com decisão judicial favorável em 1951, a aldeia foi destruída naquele ano.' },
            { n: 'Kafr Bir\'im', ar: 'كفر برعم', d: 'Safad', y: 1948, lat: 33.0437, lng: 35.4142, t: 'Mesma história de Iqrit: retirada com promessa de volta e destruição em 1953. Restam as ruínas e a igreja.' },
            { n: 'Al-Faluja', ar: 'الفالوجة', d: 'Gaza', y: 1949, lat: 31.6247, lng: 34.7487, t: 'O "bolsão de Faluja" resistiu cercado até o armistício de 1949; depois os moradores partiram.' },
            { n: 'Bayt Jibrin', ar: 'بيت جبرين', d: 'Al-Khalil', y: 1948, lat: 31.6065, lng: 34.8965, t: 'Despovoada em outubro de 1948; as ruínas ficam junto ao kibutz Beit Guvrin.' },
            { n: 'Zir\'in', ar: 'زرعين', d: 'Jenin', y: 1948, lat: 32.5578, lng: 35.3270, t: 'Aldeia no vale de Marj Ibn Amer (Jezreel), despovoada em 1948.' },
            { n: 'Qaqun', ar: 'قاقون', d: 'Tulkarm', y: 1948, lat: 32.3603, lng: 34.9945, t: 'Tomada em junho de 1948, junto à futura linha de armistício.' },
            { n: 'Imwas', ar: 'عمواس', d: 'Al-Ramla', y: 1967, lat: 31.8406, lng: 34.9917, t: 'Destruída em 1967 com Yalu e Bayt Nuba; sobre as três aldeias foi criado o Parque Canadá.' },
            { n: 'Yalu', ar: 'يالو', d: 'Al-Ramla', y: 1967, lat: 31.8419, lng: 35.0233, t: 'Destruída em 1967 junto com Imwas e Bayt Nuba (Parque Canadá).' }
        ];

        // 4.0.0: 17 fases. year é número (chave de perguntas, história e filme); rot é o que aparece. tipo diz O QUE o mapa mostra. bar: gente, na mesma régua.
        const H_ERAS = [
            { year: '1878', rot: '1878–1914', short: 'Otomanos', tipo: 'Administração', title: 'Palestina otomana', view: 'all',
              stat: { v: 441, dec: 0, pre: '~', suf: ' mil' }, statL: 'súditos otomanos registrados em 1877–78, já com correção',
              desc: 'Não existia uma unidade política chamada Palestina, com fronteira própria. A região se dividia nos distritos de Jerusalém, Nablus e Acre. O registro contava gente para cobrar imposto e recrutar soldados: beduínos, estrangeiros e parte das mulheres e crianças ficavam de fora.',
              bar: [['Muçulmanos', 87.6, 'pal'], ['Cristãos', 9.2, 'gold'], ['Judeus', 3.2, 'isr']], barL: 'Cidadãos otomanos, 1877–78',
              perg: 'Quem fica invisível quando o Estado conta pessoas para cobrar imposto e recrutar soldados?',
              ponte: 'Gary Fields compara a mudança na lei da terra na Palestina com os cercamentos ingleses: medir e registrar também é um jeito de tomar.',
              legend: [['ivory', 'Contorno do Mandato, que só existiria depois de 1920: serve para localizar']],
              src: 'Números de Justin McCarthy, corrigidos por ele. Judeus com passaporte estrangeiro não entram; em 1914–15 o total sobe para 722 mil. Os distritos otomanos não estão desenhados: não achamos contorno aberto confiável.',
              links: [['McCarthy, população (PDF)', 'https://yplus.ps/wp-content/uploads/2021/01/McCarthy-Justin-The-Population-of-Palestine.pdf'], ['Fields, Landscaping Palestine (PDF)', 'https://communication.ucsd.edu/_files/files-fields-gary/fields-landscaping-palestine.pdf']],
              wiki: 'Palestina otomana', layers: { mandateNeutral: [0, 0.75] } },
            { year: '1917', short: 'Balfour', tipo: 'Promessa', title: 'Uma carta de 1917 e a ocupação britânica', view: 'all',
              stat: { v: 0, dec: 0, pre: '', suf: ' km²' }, statL: 'desenhados na carta: ela promete, não traça fronteira',
              desc: 'Em 2 de novembro de 1917, o ministro britânico Arthur Balfour escreve a Lord Rothschild apoiando um "lar nacional" para o povo judeu na Palestina. A terra ainda era otomana. Em dezembro, as tropas britânicas tomam Jerusalém e começa um governo militar.',
              perg: 'O que acontece com um território quando ele é prometido por quem ainda não o governa?',
              legend: [['ivory', 'Contorno do Mandato, posterior: serve para localizar']],
              src: 'A carta e o contexto estão no estudo da ONU sobre as origens do problema. Aqui não há o que desenhar: uma promessa não tem contorno.',
              links: [['ONU, origens do problema, parte I', 'https://www.un.org/unispal/history2/origins-and-evolution-of-the-palestine-problem/part-i-1917-1947/']],
              wiki: 'Declaração Balfour', layers: { mandateNeutral: [0, 0.75] } },
            { year: '1922', short: 'Censo', tipo: 'Administração', title: 'O Mandato conta e mede', view: 'all',
              stat: { v: 757, dec: 0, pre: '', suf: ' mil' }, statL: 'habitantes no censo britânico de 1922',
              desc: 'O governo civil britânico começa em julho de 1920. O censo de 1922 dá a primeira contagem moderna. A terra passa a ser medida, registrada e vendida: a parte em mãos judaicas vai de 2,5% em 1920 a pouco menos de 5% no fim da década.',
              bar: [['Muçulmanos', 78, 'pal'], ['Judeus', 11.1, 'isr'], ['Cristãos', 9.6, 'gold'], ['Outros', 1.3, 'mut']], barL: 'População, censo de 1922',
              perg: 'O que muda na aldeia quando a terra passa a ter medida, registro e preço?',
              ponte: 'É a pergunta de Marx sobre a acumulação original: para virar mercadoria, a terra precisa antes ser separada de quem vive dela.',
              legend: [['ivory', 'Território do Mandato (sob administração britânica)']],
              src: 'Censo de 1922: 757.182 pessoas. Os beduínos do sul foram estimados, não contados. Terra: 650 mil dunams em 1920 e 1,2 milhão no fim da década (ONU).',
              links: [['Censo de 1922, na ONU', 'https://www.un.org/unispal/document/auto-insert-195974/'], ['ONU, origens do problema, parte I', 'https://www.un.org/unispal/history2/origins-and-evolution-of-the-palestine-problem/part-i-1917-1947/']],
              wiki: 'Mandato Britânico da Palestina', layers: { mandateNeutral: [0.1, 0.9] } },
            { year: '1936', rot: '1936–1939', short: 'Revolta', tipo: 'Revolta e proposta', title: 'A Grande Revolta', view: 'all',
              stat: { v: 6, dec: 0, pre: '', suf: ' meses' }, statL: 'de greve geral em 1936',
              desc: 'Uma greve geral vira revolta contra o governo britânico e a colonização sionista. Em três anos, cerca de 5 mil palestinos são mortos e quase 15 mil feridos. Em 1937 a Comissão Peel propõe dividir o país; em 1939 os britânicos limitam a imigração judaica a 75 mil pessoas em cinco anos.',
              perg: 'Por que uma greve em portos, transportes e comércio pesa num território governado de fora?',
              ponte: 'Ghassan Kanafani escreveu sobre esta revolta como historiador: salários, dívidas e perda da terra explicam por que a base era camponesa.',
              legend: [['ivory', 'Território do Mandato (sob administração britânica)']],
              src: 'Mortos e feridos: PalQuest. Imigração judaica legal: 61.854 pessoas em 1935, o pico (ONU). O plano Peel não está desenhado: só o achamos em mapa de papel.',
              links: [['PalQuest, a Grande Revolta', 'https://palquest.org/en/node/158'], ['Kanafani, The 1936-39 Revolt', 'https://www.marxists.org/archive/kanafani/1972/revolt.htm']],
              wiki: 'Revolta árabe na Palestina de 1936–1939', layers: { mandateNeutral: [0.1, 0.9] } },
            { year: '1945', short: 'Terra', tipo: 'Propriedade', title: 'De quem era a terra em 1945', view: 'all',
              stat: { v: 6, dec: 0, pre: '~', suf: '%' }, statL: 'da terra era de propriedade judaica',
              desc: 'Cerca de dois terços da população eram árabes palestinos. As terras de propriedade judaica se concentravam na planície costeira, no vale de Jezreel e na Galileia oriental; o restante pertencia a proprietários árabes ou era terra pública. Ter a escritura não é governar: quem governava eram os britânicos.',
              bar: [['Árabes e outros', 67, 'pal'], ['Judeus', 33, 'isr']], barL: 'População, fim de 1946',
              perg: 'Se um grupo tem 6% da terra e um terço da população, o que o mapa da propriedade mostra e o que ele esconde?',
              legend: [['ivory', 'Território do Mandato (sob administração britânica)']],
              src: 'Terra em mãos judaicas: 1.625.000 dunams no fim de 1946, 6,2% da área total. População: 608 mil judeus em quase 1.850.000 pessoas (ONU). As terras não estão desenhadas: não achamos os lotes em base aberta.',
              links: [['ONU, origens do problema, parte I', 'https://www.un.org/unispal/history2/origins-and-evolution-of-the-palestine-problem/part-i-1917-1947/']],
              wiki: 'Mandato Britânico da Palestina',
              layers: { mandateNeutral: [0.14, 0.9] } },
            { year: '1947', short: 'Partilha', tipo: 'Proposta', title: 'Plano de Partilha da ONU (Resolução 181)', view: 'all',
              stat: { v: 56, dec: 0, pre: '', suf: '%' }, statL: 'do território proposto para o Estado judeu',
              desc: 'A ONU propôs um Estado judeu (56%), um Estado árabe (43%) e Jerusalém e Belém sob regime internacional, quando os judeus eram cerca de um terço da população. Mesmo no Estado judeu proposto, metade dos moradores seria árabe. A liderança árabe rejeitou; o plano nunca foi aplicado.',
              bar: [['Judeus', 50, 'isr'], ['Árabes', 50, 'pal']], barL: 'Quem viveria no Estado judeu proposto: 498 mil judeus e cerca de 497 mil árabes',
              perg: 'Dá para traçar uma fronteira "por população" quando as pessoas vivem misturadas?',
              legend: [['isr', 'Estado judeu proposto'], ['pal', 'Estado árabe proposto'], ['goldhatch', 'Jerusalém e Belém: regime internacional']],
              src: 'População prevista: ONU (os árabes incluem cerca de 90 mil beduínos). Contorno: Mapping the Nakba, projeto aberto que não declara a fonte cartográfica, com folga de cerca de 1 km. Nele, Bir al-Sab\' fica 1 km fora do Estado árabe, que pelo plano a incluía; o enclave de Yafa aparece só como ponto.',
              links: [['ONU, população prevista', 'https://www.un.org/unispal/document/auto-insert-202927/']],
              wiki: 'Plano da ONU para a partilha da Palestina',
              layers: { mandateNeutral: [0, 0.9], partA: [0.45, 0.8], partJ: [0.5, 0.8], jaffa: [0.95, 0.9], corpus: [0.9, 0.9] } },
            { year: '1949', short: 'Nakba', tipo: 'Controle militar', title: 'Nakba e linhas de armistício', view: 'all',
              stat: { v: 78, dec: 0, pre: '', suf: '%' }, statL: 'da Palestina histórica sob controle israelense',
              desc: 'Na guerra de 1948, mais de 700 mil palestinos foram expulsos ou fugiram, e centenas de aldeias foram despovoadas. Das que têm data, uma em cada cinco já estava vazia no fim de abril, antes da entrada dos exércitos árabes, e pouco mais da metade no fim de maio: veja mês a mês no filme abaixo do mapa. A Cisjordânia ficou sob a Jordânia e Gaza sob o Egito.',
              perg: 'O que a ordem das datas mostra que um mapa só com "antes" e "depois" não mostra?',
              legend: [['isr', 'Israel (linhas de armistício de 1949)'], ['pal', 'Cisjordânia (Jordânia) e Gaza (Egito)'], ['dotivory', 'Aldeias e cidades despovoadas']],
              src: 'A ONU fala em 77%; pelos contornos deste mapa a conta dá 77,6%, e por isso uns escrevem 77 e outros 78. Refugiados: 711 mil (Comitê Técnico da ONU, 1949) a 726 mil. As linhas são de cessar-fogo, não fronteiras.',
              links: [['ONU, Comitê Técnico, 1949', 'https://www.un.org/unispal/document/auto-insert-211411']],
              wiki: 'Nakba',
              layers: { mandateIsr: [0.4, 0.9], wb: [0.5, 0.9], gaza: [0.5, 0.9], vil48: [1, 1] } },
            { year: '1950', rot: '1950–1966', short: 'Ausentes', tipo: 'Cidadania sob regime militar', title: 'Governo militar dentro de Israel', view: 'all',
              stat: { v: 18, dec: 0, pre: '', suf: ' anos' }, statL: 'de governo militar sobre os palestinos que ficaram (1948–1966)',
              desc: 'Quem ficou dentro de Israel ganha cidadania, mas vive sob governo militar: precisa de licença do governador para trabalhar, estudar ou se tratar fora da aldeia. A Lei da Propriedade dos Ausentes (1950) permite tomar bens até de quem continuava no país: os "ausentes presentes".',
              perg: 'Como alguém pode estar presente no lugar e "ausente" na lei?',
              ponte: 'Geremy Forman e Alexandre Kedar, da geografia do direito, estudam a lei como instrumento para transferir terra depois de 1948.',
              legend: [['isr', 'Israel (linhas de armistício de 1949)'], ['pal', 'Cisjordânia (Jordânia) e Gaza (Egito)'], ['dotivory', 'Aldeias despovoadas (seleção)']],
              src: 'O governo militar termina em dezembro de 1966 e só é abolido na lei no fim de 1968. As zonas fechadas não estão desenhadas: não achamos contorno aberto.',
              links: [['PalQuest, o governo militar', 'https://www.palquest.org/en/node/14340']],
              wiki: 'Presentes-ausentes', layers: { mandateIsr: [0.4, 0.9], wb: [0.5, 0.9], gaza: [0.5, 0.9], vil48: [1, 1] } },
            { year: '1967', short: 'Ocupação', tipo: 'Ocupação', title: 'Ocupação da Cisjordânia e de Gaza', view: 'all',
              stat: { v: 100, dec: 0, pre: '', suf: '%' }, statL: 'da Palestina histórica sob controle israelense',
              desc: 'Na guerra de junho de 1967, Israel ocupa a Cisjordânia, Jerusalém Oriental e Gaza (além do Golã e do Sinai, devolvido ao Egito em 1982). Aldeias como Imwas e Yalu são destruídas; começam os assentamentos. A guerra desloca mais de 300 mil pessoas, 120 mil delas já refugiadas de 1948. Controlar não é ter soberania: a ocupação não transfere o título da terra.',
              perg: 'Controlar 100% do território dá soberania sobre ele?',
              ponte: 'Adam Hanieh, economista político marxista, mostra a terra virando trabalho: a área cultivada da Cisjordânia cai cerca de um terço entre 1967 e 1974.',
              legend: [['isr', 'Israel (linhas de 1949)'], ['occ', 'Territórios ocupados em 1967'], ['dotivory', 'Aldeias despovoadas (1948 e 1967)']],
              src: 'Ocupação militar desde junho de 1967, reconhecida como tal pela ONU e pela Corte Internacional de Justiça. O número de deslocados é da UNRWA (1967) e inclui mais de 115 mil pessoas do Golã sírio.',
              links: [['UNRWA, relatório de 1967', 'https://www.un.org/unispal/document/auto-insert-198325'], ['Hanieh, capítulo aberto', 'https://books.openbookpublishers.com/10.11647/obp.0345/ch11.xhtml']],
              wiki: 'Guerra dos Seis Dias',
              layers: { mandateIsr: [0.4, 0.9], wbOcc: [1, 0.9], gazaOcc: [1, 0.9], vil48: [1, 1], vil67: [1, 1] } },
            { year: '1976', short: 'Dia da Terra', tipo: 'Expropriação dentro de Israel', title: 'O Dia da Terra, na Galileia', view: 'galileia',
              stat: { v: 20, dec: 0, pre: '', suf: ' mil' }, statL: 'dunams que o governo decide expropriar (20 km²)',
              desc: 'Em 29 de fevereiro de 1976, o governo israelense decide tomar terras na Galileia, num plano de "desenvolvimento". Em 30 de março, cidadãos palestinos de Israel fazem greve geral, e seis pessoas são mortas. A questão da terra aparece também dentro das linhas de 1949.',
              perg: 'Por que um plano de "desenvolvimento" pode ser vivido como perda?',
              ponte: 'Harvey chama de espoliação a acumulação que toma o que já existe, em vez de produzir. Virgínia Fontes discorda dele: para ela, tomar terra nunca foi um capítulo à parte.',
              legend: [['isr', 'Israel (linhas de 1949)'], ['dotocc', 'Sakhnin, Arraba e Deir Hanna: os confrontos mais duros']],
              src: 'Decisão, greve e mortos: PalQuest. A área a expropriar não está desenhada: não achamos contorno aberto.',
              links: [['PalQuest, Dia da Terra', 'https://www.palquest.org/en/highlight/14509/land-day-1976']],
              wiki: 'Dia da Terra', layers: { mandateIsr: [0.3, 0.9], wbOcc: [1, 0.9], gazaOcc: [1, 0.9], terra76: [1, 1] } },
            { year: '1987', short: 'Intifada', tipo: 'Ocupação', title: 'A Primeira Intifada', view: 'wb',
              stat: { v: 20, dec: 0, pre: '', suf: ' anos' }, statL: 'de ocupação quando começa o levante',
              desc: 'Em dezembro de 1987, um levante popular começa em Gaza e se espalha pela Cisjordânia, com greves, boicotes e confrontos. O mapa das fronteiras não muda. Muda quem consegue parar o território. Até setembro de 1993, forças israelenses matam 1.070 palestinos, e civis israelenses, 54. Palestinos matam 90 israelenses nos territórios ocupados.',
              perg: 'Que mudanças no território não aparecem num mapa de fronteiras?',
              ponte: 'Quem trabalhava em Israel e quem boicotava era, muitas vezes, a mesma pessoa. Hanieh compara esse trabalho a uma torneira que Israel abre e fecha: em 1992 eram 116 mil trabalhadores, um terço da força de trabalho palestina.',
              legend: [['isr', 'Israel (linhas de 1949)'], ['occ', 'Territórios ocupados em 1967']],
              src: 'Mortes de 9/12/1987 a 13/9/1993 nos territórios ocupados, com Jerusalém Oriental: B\'Tselem, soma nossa das linhas por ano. Colonos na Cisjordânia, sem Jerusalém: 67.483 em 1987 (PCBS).',
              links: [['B\'Tselem, mortes na Primeira Intifada', 'https://www.btselem.org/node/206391']],
              wiki: 'Primeira Intifada', layers: { mandateIsr: [0.32, 0.8], wbOcc: [1, 0.9], gazaOcc: [1, 0.9] } },
            { year: '1995', short: 'Oslo', tipo: 'Administração parcial', title: 'Oslo II: Áreas A, B e C', view: 'wb',
              // 3.8.2: os números 18/22/60 só valem desde 2000; em 1995 a Área A era cerca de 3%
              stat: { v: 60, dec: 0, pre: '', suf: '%' }, statL: 'da Cisjordânia na Área C desde 2000, sob controle israelense',
              desc: 'A Cisjordânia é recortada em "ilhas" A (controle palestino) e B (civil palestino, segurança israelense), cercadas pela Área C (controle israelense). Em 1995 a Área A era só cerca de 3%, as cidades. Depois das retiradas de 1998 a 2000, a divisão chegou a cerca de 18% (A), 22% (B) e 60% (C), e segue assim. Em Gaza, a Autoridade Palestina passa a administrar as cidades e os campos, mas cerca de 40% do território segue sob controle militar israelense direto até 2005.',
              perg: 'É possível governar uma cidade sem controlar a estrada que chega até ela?',
              legend: [['pal', 'Área A: controle palestino'], ['pallight', 'Área B: civil palestino, segurança israelense'], ['occ', 'Área C e Jerusalém Oriental: controle israelense']],
              src: 'Percentuais desde 2000: Área A 18%, B 22%, C 60% (B\'Tselem / OCHA); em 1995, A cerca de 3% e C cerca de 73%. Contornos: camadas do mapa da B\'Tselem, simplificadas em cerca de 60 m. Mostram a divisão desde 2000. Gaza: Human Rights Watch, 2004.',
              links: [['HRW, Gaza antes de 2005', 'https://www.hrw.org/reports/2004/rafah1004/3.htm']],
              wiki: 'Acordos de Oslo',
              layers: { mandateIsr: [0.32, 0.7], wbBorda: [0.28, 0.9], wbC: [1, 0], jeruOr: [1, 1], areaB: [0.5, 0.5], areaA: [0.85, 0.8], gazaPA: [0.5, 0.9], katif: [1, 0.9] } },
            { year: '2002', rot: '2000–2002', short: 'O Muro começa', tipo: 'Ocupação', title: 'Segunda Intifada e início do Muro', view: 'wb',
              stat: { v: 379, dec: 0, pre: '', suf: ' mil' }, statL: 'colonos na Cisjordânia em 2000, com Jerusalém Oriental; eram 297 mil em 1995',
              desc: 'As retiradas previstas param, e a divisão pensada como provisória fica. Em 2002 Israel começa a erguer o Muro. O objetivo declarado é impedir ataques dentro de Israel; a maior parte do traçado, porém, passa por dentro da Cisjordânia.',
              perg: 'O que um muro separa quando não segue a linha entre os dois lados?',
              ponte: 'Fields lê o Muro como um cercamento: a terra do lado de lá continua existindo, mas o camponês precisa de licença para chegar nela.',
              legend: [['pal', 'Área A: controle palestino'], ['pallight', 'Área B: civil palestino, segurança israelense'], ['occ', 'Área C e Jerusalém Oriental: controle israelense']],
              src: 'Colonos: PCBS. O Muro não está desenhado nesta fase: a base aberta mostra o traçado de 2016 e não diz a data de cada trecho.',
              links: [['PCBS, colonos por ano', 'https://www.pcbs.gov.ps/Portals/_Rainbow/Documents/SETT-TimeSeries-E-2018.html']],
              wiki: 'Segunda Intifada', layers: { mandateIsr: [0.32, 0.7], wbBorda: [0.28, 0.9], wbC: [1, 0], jeruOr: [1, 1], areaB: [0.5, 0.5], areaA: [0.85, 0.8], gazaPA: [0.5, 0.9], katif: [1, 0.9] } },
            { year: '2007', short: 'Bloqueio', tipo: 'Ocupação, com outro controle', title: 'Muro, assentamentos e bloqueio de Gaza', view: 'wb',
              stat: { v: 721, dec: 0, pre: '', suf: ' km' }, statL: 'de Muro no plano de junho de 2007, 80% dentro da Cisjordânia; 408 km já prontos',
              desc: 'A partir de 2002, o Muro avança para dentro da Cisjordânia e envolve os grandes blocos de assentamentos. Israel retira os colonos de Gaza em 2005 e, a partir de 2007, impõe um bloqueio por terra, mar e ar.',
              perg: 'Quem controla um lugar: quem está dentro dele ou quem decide o que entra e sai?',
              ponte: 'Darryl Li chama Gaza de laboratório: máximo de controle com mínimo de responsabilidade.',
              legend: [['occ', 'Área C e Jerusalém Oriental'], ['lineocc', 'Muro: linha cheia, construído; tracejada, em obra ou planejado'], ['dotocc', 'Grandes assentamentos'], ['siege', 'Gaza sob bloqueio']],
              src: 'Extensão: OCHA, junho de 2007; a medida de dezembro de 2022 é 713 km, 85% dentro da Cisjordânia. Traçado: base da B\'Tselem de 2016, ou seja, mostra o Muro nove anos depois da data desta fase.',
              links: [['OCHA, julho de 2007 (PDF)', 'https://unispal.un.org/pdfs/ICJ3SpFocusJul07.pdf']],
              wiki: 'Muro da Cisjordânia',
              layers: { mandateIsr: [0.32, 0.7], wbBorda: [0.28, 0.9], wbC: [1, 0], jeruOr: [1, 1], areaB: [0.5, 0.5], areaA: [0.85, 0.8], wall: [0, 1], settle: [1, 1], gazaSiege: [0.5, 1] } },
            { year: '2024', rot: '2023–2024', short: 'A guerra', tipo: 'Operação militar', title: 'Guerra e deslocamento em massa', view: 'gaza',
              stat: { v: 2, dec: 0, pre: '~', suf: ' milhões' }, statL: 'de pessoas deslocadas em Gaza desde outubro de 2023 (PCBS)',
              desc: 'Depois do ataque liderado pelo Hamas em 7 de outubro de 2023 e da ofensiva israelense, ordens de evacuação seguidas empurram a população de um lugar para outro dentro de Gaza. A mesma pessoa pode ter sido deslocada muitas vezes. Em julho de 2024, a Corte Internacional de Justiça conclui que a presença de Israel nos territórios ocupados é ilegal.',
              perg: 'O que quer dizer "zona segura" quando ela muda de lugar?',
              ponte: 'Mai Taha pergunta o que é o trabalho de cozinhar e buscar água quando ele já não repõe força de trabalho para ninguém: só mantém gente viva.',
              legend: [['pal', 'Faixa de Gaza (contorno inteiro)']],
              src: 'As áreas de evacuação não estão desenhadas: mudavam sem parar e não achamos uma série aberta confiável. O parecer da Corte é consultivo e não tratou do que aconteceu depois de 7 de outubro.',
              links: [['PCBS, maio de 2026 (PDF)', 'https://pcbs.gov.ps/media/3hqlbiio/nakba2026e.pdf'], ['Resumo do parecer da Corte (PDF)', 'https://www.un.org/unispal/wp-content/uploads/2024/07/186-20240719-sum-01-00-en.pdf']],
              wiki: 'Guerra Israel–Hamas', layers: { mandateIsr: [0.32, 0.7], wbBorda: [0.28, 0.9], wbC: [1, 0], jeruOr: [1, 1], areaB: [0.5, 0.5], areaA: [0.85, 0.8], wall: [0, 1], settle: [1, 1], gaza25: [0.5, 0.9] } },
            { year: '2025', short: 'Linha Amarela', tipo: 'Controle militar', title: 'Gaza dividida pela Linha Amarela', view: 'gaza',
              stat: { v: 53, dec: 0, pre: '~', suf: '%' }, statL: 'de Gaza do lado das tropas israelenses no início do cessar-fogo',
              desc: 'O cessar-fogo de 10 de outubro de 2025 cria uma linha de recuo das tropas, a Linha Amarela. Três dias depois surge outra, a Linha Laranja: mais 36 km², onde a ajuda humanitária só anda com coordenação prévia. Blocos amarelos marcam a linha no chão, muitas vezes a oeste do lugar combinado.',
              perg: 'Quando uma linha provisória começa a funcionar como fronteira?',
              legend: [['pal', 'Faixa de Gaza (contorno inteiro)']],
              src: 'Percentuais e datas: OCHA, 26 de junho de 2026. A Linha Amarela não está desenhada: ela muda de lugar e não achamos traçado aberto confiável. Para ver onde passa, use os mapas da OCHA.',
              links: [['OCHA, 26 de junho de 2026', 'https://www.ochaopt.org/content/humanitarian-situation-report-26-june-2026']],
              wiki: 'Yellow Line (Gaza)',
              layers: { mandateIsr: [0.32, 0.7], wbBorda: [0.28, 0.9], wbC: [1, 0], jeruOr: [1, 1], areaB: [0.5, 0.5], areaA: [0.85, 0.8], wall: [0, 1], settle: [1, 1], gaza25: [0.5, 0.9] } },
            { year: '2026', short: 'A linha anda', tipo: 'Controle militar', title: 'A linha anda para oeste', view: 'gaza',
              stat: { v: 65, dec: 0, pre: '~', suf: '%' }, statL: 'de Gaza com acesso restrito por Israel (ONU, junho e dezembro de 2026)',
              desc: 'Com a Linha Laranja, a área restrita passa de cerca de 63%, em outubro de 2025, para quase 65%; quase tudo na mudança de março. A população, 2,12 milhões de pessoas, fica em cerca de um terço da Faixa: perto de 16.400 por km², quase o triplo de antes de outubro de 2023. Cerca de 82% das construções estão danificadas ou destruídas. Na Cisjordânia, mais de 33 mil pessoas dos campos de Jenin, Tulkarm e Nur Shams seguem deslocadas.',
              perg: 'A densidade quase triplicou, mas a população não. O que mudou?',
              legend: [['pal', 'Faixa de Gaza (contorno inteiro)']],
              src: 'Situação em dezembro de 2026; estes números envelhecem rápido. Os 82%: a notícia da ONU fala em casas, mas a contagem por satélite do UNOSAT é de estruturas. A linha não está desenhada: ela muda de lugar e não achamos traçado aberto confiável.',
              links: [['ONU, 22 de dezembro de 2026', 'https://news.un.org/en/story/2026/12/1169046'], ['OCHA, 26 de junho de 2026', 'https://www.ochaopt.org/content/humanitarian-situation-report-26-june-2026']],
              wiki: 'Yellow Line (Gaza)',
              layers: { mandateIsr: [0.32, 0.7], wbBorda: [0.28, 0.9], wbC: [1, 0], jeruOr: [1, 1], areaB: [0.5, 0.5], areaA: [0.85, 0.8], wall: [0, 1], settle: [1, 1], gaza25: [0.5, 0.9] } }
        ];
        const hRot = e => e.rot || e.year;

        const HIST = { map: null, groups: {}, era: -1, play: null, inited: false, vilOn: true };

        function histReduce() {
            return document.body.classList.contains('reduce-motion') || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
        }

        function histAdd(group, layer, opts) {
            layer.addTo(HIST.map);
            (HIST.groups[group] = HIST.groups[group] || []).push({ layer, pattern: opts && opts.pattern, line: opts && opts.line });
            return layer;
        }
        const hPoly = (latlngs, color, fill, extra) => L.polygon(latlngs, Object.assign({ color, weight: 1.3, fillColor: fill, opacity: 0, fillOpacity: 0, className: 'hist-shape' }, extra || {}));

        function histInjectPatterns() {
            const svg = HIST.map.getPanes().overlayPane.querySelector('svg');
            if (!svg || svg.querySelector('#hatch-occ')) return;
            const ns = 'http://www.w3.org/2000/svg';
            const defs = document.createElementNS(ns, 'defs');
            defs.innerHTML = `
                <pattern id="hatch-occ" patternUnits="userSpaceOnUse" width="7" height="7" patternTransform="rotate(45)"><rect width="7" height="7" fill="${H_OCC}" fill-opacity="0.22"/><line x1="0" y1="0" x2="0" y2="7" stroke="${H_OCC}" stroke-width="2.4"/></pattern>
                <pattern id="hatch-gold" patternUnits="userSpaceOnUse" width="6" height="6" patternTransform="rotate(-45)"><rect width="6" height="6" fill="${H_GOLD}" fill-opacity="0.18"/><line x1="0" y1="0" x2="0" y2="6" stroke="${H_GOLD}" stroke-width="2"/></pattern>`;
            svg.insertBefore(defs, svg.firstChild);
        }

        function histBuildLayers() {
            const D = LIMITES.d, P = (g, k, c, f, dica, extra, op) => { const l = hPoly(D[k], c, f, dica ? extra : { interactive: false }); histAdd(g, dica ? l.bindTooltip(dica, { sticky: true }) : l, op); };
            const occ = { pattern: 'hatch-occ' }, ponto = (ll, cor) => L.circleMarker(ll, { radius: 6, color: H_IVORY, weight: 1.4, fillColor: cor, opacity: 0, fillOpacity: 0, className: 'hist-shape' });
            P('mandateNeutral', 'mandato', H_GOLD, H_GOLD); P('mandateIsr', 'mandato', H_GOLD, H_ISR);
            P('partA', 'p47arabe', H_GOLD, H_PAL, 'Estado árabe proposto (1947)');
            P('partJ', 'p47judeu', H_ISR, H_ISR, 'Estado judeu proposto (1947)');
            P('corpus', 'p47jeru', H_GOLD, H_GOLD, 'Jerusalém e Belém: corpus separatum (regime internacional)', null, { pattern: 'hatch-gold' });
            histAdd('jaffa', ponto(H_JAFFA, H_PAL).bindTooltip('Yafa: enclave do Estado árabe proposto. A base não traz o contorno, só o ponto.', { sticky: true }));
            P('wb', 'cisjordania', H_GOLD, H_PAL, 'Cisjordânia (sob a Jordânia, 1949–1967)');
            P('gaza', 'gaza', H_GOLD, H_PAL, 'Faixa de Gaza (sob o Egito, 1949–1967)');
            P('wbOcc', 'cisjordania', H_OCC, H_OCC, 'Cisjordânia e Jerusalém Oriental: ocupadas desde 1967', null, occ);
            P('gazaOcc', 'gaza', H_OCC, H_OCC, 'Gaza: ocupada desde 1967', null, occ);
            P('wbBorda', 'cisjordania', H_GOLD, H_OCC);
            P('wbC', 'areaC', H_OCC, H_OCC, 'Área C (cerca de 60%): controle israelense', { weight: .6 }, occ);
            P('jeruOr', 'jeruOriental', H_OCC, H_OCC, 'Jerusalém Oriental: ocupada em 1967 e anexada por Israel. Fica fora das Áreas A, B e C.', { weight: 1.6 }, occ);
            P('areaB', 'areaB', H_PAL, H_PAL, 'Área B: civil palestino, segurança israelense', { weight: .6 });
            P('areaA', 'areaA', H_PAL, H_PAL, 'Área A: controle palestino', { weight: .8 });
            P('gazaPA', 'gaza', H_GOLD, H_PAL, 'Gaza: administração palestina parcial (1994–2005). Cerca de 40% ficou sob controle israelense; não achamos o contorno aberto.');
            histAdd('katif', ponto(H_KATIF, H_OCC).bindTooltip('Gush Katif: bloco de assentamentos em Gaza (até 2005). Só o ponto, sem contorno.', { sticky: true }));
            const muro = (k, extra, dica) => histAdd('wall', L.polyline(D[k], Object.assign({ color: H_OCC, weight: 3, opacity: 0, className: 'hist-shape' }, extra)).bindTooltip(dica, { sticky: true }), { line: true });
            muro('muro', {}, 'Muro construído (base da B’Tselem, 2016)'); muro('muroPlano', { weight: 2.4, dashArray: '5 6' }, 'Muro em obra ou planejado (base da B’Tselem, 2016)');
            H_SETTLEMENTS.forEach(s => histAdd('settle', L.circleMarker([s[1], s[2]], { radius: 4.5, color: H_IVORY, weight: 1, fillColor: H_OCC, opacity: 0, fillOpacity: 0, className: 'hist-shape' }).bindTooltip(`Assentamento: ${s[0]}`)));
            [['Sakhnin', 'سخنين', 32.8653, 35.2946], ['Arraba', 'عرابة', 32.8507, 35.3383], ['Deir Hanna', 'دير حنا', 32.8629, 35.3642]].forEach(v => histAdd('terra76', ponto([v[2], v[3]], H_OCC).bindTooltip(`${v[0]} · ${v[1]}`, { direction: 'top' })));
            P('gazaSiege', 'gaza', H_OCC, H_PAL, 'Gaza sob bloqueio desde 2007', { weight: 4, dashArray: '2 5' });
            P('gaza25', 'gaza', H_GOLD, H_PAL, 'Faixa de Gaza');

            H_VILLAGES.forEach(v => {
                const m = L.circleMarker([v.lat, v.lng], { radius: 5.5, color: H_OCC, weight: 1.6, fillColor: H_IVORY, opacity: 0, fillOpacity: 0, className: 'hist-shape hist-village' });
                m.bindTooltip(`${v.n} · ${v.ar}`, { direction: 'top', offset: [0, -4] });
                m.bindPopup(`<div class="hist-pop"><div class="hist-pop-n">${esc(v.n)} <span lang="ar">${esc(v.ar)}</span></div><div class="hist-pop-m">distrito de ${esc(v.d)} · ${v.y}</div><p>${esc(v.t)}</p><a href="https://pt.wikipedia.org/w/index.php?search=${encodeURIComponent(v.n.replace(/\s*\(.*\)/, ''))}" target="_blank" rel="noopener noreferrer">Buscar na Wikipédia ↗</a><div class="hist-pop-src">Posição da aldeia: gazeteiro Mapping the Nakba. Referência: W. Khalidi, All That Remains (1992).</div></div>`);
                histAdd(v.y >= 1967 ? 'vil67' : 'vil48', m);
            });

            const MAJOR = new Set(['Haifa', 'Safad', 'Yafa', 'Al-Quds', 'Gaza', 'Nablus', 'Al-Khalil', 'Bir al-Sab\'']);
            HIST.labels = H_LABELS.map(l => ({ major: MAJOR.has(l[0]), m: L.marker([l[2], l[3]], { interactive: false, keyboard: false, icon: L.divIcon({ className: '', html: `<span class="hist-label${l[0] === 'Gaza' ? ' is-mar' : ''}">${l[0]} <b lang="ar">${l[1]}</b></span>`, iconSize: null }) }) }));
            const syncLabels = () => {
                const z = HIST.map.getZoom();
                HIST.labels.forEach(o => { const show = o.major || z >= 9; if (show && !HIST.map.hasLayer(o.m)) o.m.addTo(HIST.map); if (!show && HIST.map.hasLayer(o.m)) HIST.map.removeLayer(o.m); });
            };
            HIST.map.on('zoomend', syncLabels);
            syncLabels();
        }

        function histApply(era) {
            const target = era.layers;
            Object.entries(HIST.groups).forEach(([name, items]) => {
                let [fo, so] = target[name] || [0, 0];
                if ((name === 'vil48' || name === 'vil67') && !HIST.vilOn) { fo = 0; so = 0; }
                items.forEach(it => {
                    const el = it.layer.getElement ? it.layer.getElement() : null;
                    if (!el) return;
                    if (it.pattern) el.style.fill = `url(#${it.pattern})`;
                    el.style.fillOpacity = it.line ? 0 : fo;
                    el.style.strokeOpacity = so;
                    el.style.pointerEvents = (fo > 0 || so > 0) ? 'auto' : 'none';
                });
            });
        }

        const H_VIEWS = { all: [[29.45, 34.15], [33.35, 35.75]], wb: [[31.30, 34.80], [32.60, 35.62]], gaza: [[31.20, 34.17], [31.62, 34.60]], galileia: [[32.62, 34.95], [33.08, 35.62]] };
        function histFly(view, instant) {
            const b = H_VIEWS[view] || H_VIEWS.all;
            if (instant || histReduce()) HIST.map.fitBounds(b, { padding: [16, 16] });
            else HIST.map.flyToBounds(b, { padding: [16, 16], duration: 1.3 });
        }

        const H_SW = { ivory: 'sw-ivory', gold: 'sw-gold', isr: 'sw-isr', pal: 'sw-pal', pallight: 'sw-pallight', goldhatch: 'sw-goldhatch', occ: 'sw-occ', dotivory: 'sw-dotivory', dotocc: 'sw-dotocc', lineocc: 'sw-lineocc', linegold: 'sw-linegold', siege: 'sw-siege' };

        function histShowEra(i, opts) {
            if (!HIST.inited) return;
            i = Math.max(0, Math.min(H_ERAS.length - 1, i));
            const prev = HIST.era;
            HIST.era = i;
            const e = H_ERAS[i];
            histApply(e);
            if (prev < 0 || H_ERAS[prev].view !== e.view || (opts && opts.instant)) histFly(e.view, opts && opts.instant);

            const panel = document.getElementById('hist-panel');
            if (panel && !(opts && opts.instant) && !histReduce()) { panel.classList.remove('hist-swap'); void panel.offsetWidth; panel.classList.add('hist-swap'); }
            histYear(prev, i);
            histQuizRender(i);
            const ca = document.getElementById('hist-cmp-a'); if (ca) ca.value = i;
            document.getElementById('hist-title').textContent = e.title;
            document.getElementById('hist-desc').textContent = e.desc;
            document.getElementById('hist-stat-l').textContent = e.statL;
            const sv = document.getElementById('hist-stat-v');
            if (sv) { sv.dataset.v = sv.dataset.v || '0'; animateCount(sv, e.stat.v, e.stat.dec, e.stat.suf, e.stat.pre); }
            document.getElementById('hist-legend').innerHTML = e.legend.map(([k, lbl]) => `<li><span class="hist-sw ${H_SW[k]}"></span>${esc(lbl)}</li>`).join('');
            const hs = document.getElementById('hist-src'); hs.textContent = e.src;
            (e.links || []).forEach(l => { const a = document.createElement('a'); a.href = l[1]; a.target = '_blank'; a.rel = 'noopener noreferrer'; a.textContent = l[0] + ' ↗'; hs.append(' ', a); });
            histExtra(e);
            try { pqMount(document.getElementById('hist-panel'), 'era:' + e.year, `Território, ${hRot(e)}: ${e.title}`, !!(HIST.play || HSTORY.on)); } catch (err) {}
            document.querySelectorAll('.hist-stop').forEach((b, k) => { b.classList.toggle('is-active', k === i); b.classList.toggle('is-past', k < i); b.setAttribute('aria-selected', k === i ? 'true' : 'false'); });
            const prog = document.getElementById('hist-progress');
            if (prog) prog.style.transform = `scaleX(${i / (H_ERAS.length - 1)})`;
            document.getElementById('hist-year').classList.toggle('is-faixa', !!e.rot);
            const ba = document.getElementById('hist-ant'), bs = document.getElementById('hist-seg'); if (ba) ba.disabled = !i; if (bs) bs.disabled = i === H_ERAS.length - 1;
            const at = document.querySelector('.hist-stop.is-active'), tr = document.querySelector('.hist-track');
            if (at && tr && tr.scrollWidth > tr.clientWidth) tr.scrollTo({ left: at.offsetLeft - tr.clientWidth / 2 + at.offsetWidth / 2, behavior: (opts && opts.instant) || histReduce() ? 'auto' : 'smooth' });
            if (typeof tempoFase === 'function') tempoFase(e);
        }

        // 4.0.0: o que o mapa mostra, quem vivia ali, a pergunta da fase e a ponte com a teoria
        function histExtra(e) {
            const p = document.getElementById('hist-tipo'), x = document.getElementById('hist-extra');
            if (p) p.textContent = 'Tema da fase: ' + e.tipo[0].toLowerCase() + e.tipo.slice(1);
            if (!x) return;
            const cx = (t, h) => `<details class="hx-cx"><summary>${t}</summary><div>${h}</div></details>`;
            x.innerHTML = (e.perg ? `<p class="hx-perg">${esc(e.perg)}</p>` : '')
                + (e.bar ? cx('Quem vivia ali', `<div class="hx-bar"><small>${esc(e.barL)}</small><div class="hx-b" aria-hidden="true">${e.bar.map(b => `<i class="hx-${b[2]}" style="flex-grow:${b[1]}"></i>`).join('')}</div><ul>${e.bar.map(b => `<li><i class="hx-${b[2]}" aria-hidden="true"></i>${esc(b[0])} <b>${String(b[1]).replace('.', ',')}%</b></li>`).join('')}</ul></div>`) : '')
                + (e.ponte ? cx('Ponte com a teoria', `<p class="hx-ponte">${esc(e.ponte)}</p>`) : '');
        }

        function histSetBase(key) {
            if (!HIST.bases || !HIST.bases[key]) return;
            Object.entries(HIST.bases).forEach(([k, l]) => { if (k !== key && HIST.map.hasLayer(l)) HIST.map.removeLayer(l); });
            if (!HIST.map.hasLayer(HIST.bases[key])) HIST.bases[key].addTo(HIST.map).bringToBack();
            document.querySelectorAll('.hist-base-btn').forEach(b => b.classList.toggle('is-active', b.dataset.base === key));
            document.getElementById('hist-map').classList.toggle('base-osm', key === 'osm');
        }

        function histTogglePlay() {
            const btn = document.getElementById('hist-play');
            if (HIST.play) { clearInterval(HIST.play); HIST.play = null; if (btn) btn.textContent = 'Reproduzir'; return; }
            if (HIST.era >= H_ERAS.length - 1) histShowEra(0);
            if (btn) btn.textContent = 'Pausar';
            HIST.play = setInterval(() => {
                if (HIST.era >= H_ERAS.length - 1) { histTogglePlay(); return; }
                histShowEra(HIST.era + 1);
            }, 4800);
            histPqFree();
        }
        // reprodução e história contada não param na pergunta da fase
        function histPqFree() { try { const e = H_ERAS[HIST.era]; if (e) pqMount(document.getElementById('hist-panel'), 'era:' + e.year, '', true); } catch (err) {} }

        function histToggleVillages() {
            HIST.vilOn = !HIST.vilOn;
            const b = document.getElementById('hist-vil-btn');
            if (b) b.textContent = HIST.vilOn ? 'Ocultar aldeias despovoadas' : 'Mostrar aldeias despovoadas';
            histApply(H_ERAS[HIST.era]);
        }

        function histOpenEraWiki() {
            const e = H_ERAS[HIST.era];
            if (!e) return;
            openDeepDiveModal(`Território no tempo, ${hRot(e)}`, e.title, e.statL, `<p>${esc(e.desc)}</p><p class="text-xs text-gray-300">${esc(e.src)}</p>`, '');
            appendWikiToModal(e.wiki, true);
        }

        function histEraToGrimoire() {
            const e = H_ERAS[HIST.era];
            const notes = document.getElementById('grimoire-notes');
            if (!e || !notes) return;
            notes.value += `\n\n--- TERRITÓRIO NO TEMPO: ${hRot(e)} — ${e.title} ---\n• ${e.stat.pre}${e.stat.v}${e.stat.suf} ${e.statL}\n• ${e.desc}\n• Fonte/nota: ${e.src}\n`;
            saveGrimoireNotes();
            showToast(`Fase ${hRot(e)} guardada no grimório.`);
        }

        function histInit() {
            if (HIST.inited) { HIST.map && HIST.map.invalidateSize(); return; }
            const el = document.getElementById('hist-map');
            if (el && typeof L === 'undefined' && !LIB_FAIL.leaflet) {
                libLoad('leaflet').then(histInit, histInit);
                return;
            }
            if (el && typeof L !== 'undefined' && !LIMITES.d && !LIMITES.falhou) {
                limitesCarregar().catch(() => { LIMITES.falhou = true; }).then(histInit);
                return;
            }
            if (!el || typeof L === 'undefined' || !LIMITES.d) {
                LIMITES.falhou = false; // abrir a aba de novo tenta outra vez
                if (el) el.innerHTML = '<div class="p-6 text-sm text-gray-300">Não foi possível carregar o mapa (sem internet?). Recarregue a página quando estiver online.</div>';
                return;
            }
            el.innerHTML = '';
            HIST.map = L.map('hist-map', { zoomControl: true, attributionControl: true, scrollWheelZoom: true, wheelPxPerZoomLevel: 90, zoomSnap: 0.5, zoomDelta: 0.5, minZoom: 6, maxZoom: 18 });
            // Fundo de "papel antigo": mapa claro sem rótulos + sombreamento de relevo multiplicado por cima
            // Fundos sem chave de acesso: satélite da Esri (padrão) e mapa do OpenStreetMap
            HIST.bases = {
                sat: L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', { maxNativeZoom: 18, maxZoom: 18, className: 'hist-sat', attribution: 'Imagens: Esri, Maxar, Earthstar Geographics' }),
                osm: L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}', { maxNativeZoom: 18, maxZoom: 18, attribution: 'Mapa: Esri, HERE, Garmin, © colaboradores do OpenStreetMap' })
            };
            HIST.bases.sat.addTo(HIST.map);
            mapxEnhance(HIST.map);
            HIST.map.fitBounds(H_VIEWS.all);
            histBuildLayers();
            histInjectPatterns();
            const track = document.getElementById('hist-stops');
            if (track) {
                track.innerHTML = H_ERAS.map((e, k) => `<button class="hist-stop" role="tab" aria-selected="false" onclick="histShowEra(${k})"><span class="hist-dot"></span><span class="hist-yr">${hRot(e)}</span><span class="hist-nm">${esc(e.short)}</span></button>`).join('');
                track.addEventListener('keydown', ev => {
                    if (ev.key === 'ArrowRight') { ev.preventDefault(); histShowEra(HIST.era + 1); track.querySelectorAll('.hist-stop')[HIST.era].focus(); }
                    if (ev.key === 'ArrowLeft') { ev.preventDefault(); histShowEra(HIST.era - 1); track.querySelectorAll('.hist-stop')[HIST.era].focus(); }
                });
            }
            HIST.inited = true;
            histShowEra(0, { instant: true });
            tempoCarregar();
            if (appSettings.histBase === 'osm') histSetBase('osm');
        }

        // Exporta todas as funções para o escopo global window (evita ReferenceError no Preview)
        Object.assign(window, {
            switchTab,
            setBasemap,
            toggleMapLayer,
            narrToggle, cineRender, srsSayToggle,
            agInit, agScalePick, agCalc, agCalcInd, agNews, agNewsSave, agPreset, agSearch, agCite, agToGrim,
            qzStart, qzAns, qzNext, qzReveal, qzThink, qzConf, mixStart, numRegOpen, numRegRender, srsGoErr, pqOpen, pqGrade, pqRedo, thPick, thWeb, thToAtlas, thToGrim, nvImgFail,
            histStoryToggle, histStoryStop, histStoryGo, histStoryPause, histCompareToggle, histCmpSetB, histQuizAns,
            nvPane, nvFilter, nvRender, nvToggleManual, nvArchive, nvDelete, nvUndo,
            prefSection, prefTheme, prefSet, prefReset, prefRenderPanel, netBannerClose,
            langInit, langHeroDraw, langOrder, langHighlight, langPick, langForm, traceReset, traceCheck, langWork, langWorkSet, langKey, langWorkToGrim, langPickRoot, langRootToGrim, langToAtlas, langQuizAns, langCalli, langCalliPng, langNum, langSpeak,
            srsDeck, srsTag, srsKey, srsGoReview, srsFlip, srsRate, srsSay, srsAddWord, srsAddRoot, srsReset,
            atelInit, tatColor, tatTool, tatSetMirror, tatMotif, tatUndo, tatClear, tatAuto, tatPng, geoSet, geoDraw, geoRandom, geoSvgDownload,
            artsSide, artsEra, artsCountry, artsSetFilter, artsSearch, artsToggleWL, artsTilt, artsOpenFilm, artsFilmToGrimoire, artsMaqam, artsPlayNote, artsPlayScale, artsDrone, artsIqaPreset, artsIqaCycle, artsIqaToggle, artsBpm, artsPlayInstr, artsSetGenre, artsArtistWiki, artsNews,
            clemFetch, clemSetFilter, clemToGrimoire, clemArchive,
            mapxWiki, mapxToggleFs, nightSetMode,
            heatAttach, heatDetach, heatSetHour, heatTogglePlay,
            flyToZone,
            toggleMeasureTool,
            syncTacticalBordersAndZones,
            selectRegionDossier,
            openRegionStoryModal,
            openJulhaSecretModal,
            openDeepDiveModal,
            closeDeepDiveModal,
            sendModalContentToGrimoire,
            saveCurrentDossierToGrimoire,
            openCapitalPillarModal,
            openCorporateModal,
            filterThinkers,
            openThinkerModal,
            fetchLiveAcademicPapers,
            citeCrossRefByIndex,
            randomDiscoverySearch,
            fetchLiveLevanteWeather,
            changeThermalCameraTarget,
            changeThermalPalette,
            toggleThermalSatelliteLayer,
            resetThermalMapOverview,
            saveCurrentClimateToGrimoire,
            fetchIsolatedElNinoData,
            toggleAutoFreeze,
            archiveNewsToTimeMachine,
            freezeAllCurrentNews,
            addManualTimeMachineEntry,
            openWaybackMachineCheck,
            exportTimeMachineJSON,
            exportTimeMachineTXT,
            exportFullOfflineHTMLArchive,
            captureFullSiteStateSnapshot,
            openVaultSnapshotModal,
            downloadVaultPrintAsPNG,
            downloadSingleVaultItemHTML,
            cleanIrrelevantVaultItems,
            importTimeMachineFromFile,
            deleteVaultItem,
            fetchLiveNewsFeed,
            flipTarotCard,
            shuffleTarotQuestions,
            renderCitationsLibrary,
            openBookDeepDossier,
            addCitationObjToGrimoire,
            addCitationTextToGrimoire,
            searchOpenLibraryCitation,
            saveGrimoireNotes,
            grimAfterEdit, grimSearch, grimSetTag, grimSetMode, grimGoTo, grimEditAt, grimInsert, grimFont, grimToggleFocus, grimToggleMenu,
            grimSnapshot, grimRenderVersions, grimRestore, grimExport, grimCopyText, grimCopySection,
            copyGrimoireNotes,
            downloadGrimoireTxt,
            toggleSettingsModal,
            setVisualTheme,
            setFontScale,
            toggleAccessibleFont,
            setLineSpacing,
            setColorblindMode,
            toggleReduceMotion,
            speakCurrentDossier,
            speakModalText,
            stopSpeech,
            focusGazaSector,
            focusNewsOnMap,
            archiveOnWayback,
            exportFullBackup,
            importFullBackup,
            requestNewsNotifications,
            ecoInit, ecoSetRange, ecoToggleLog, ecoShowDataTable, setEcoYear,
            ecoEditLaborCell, ecoFocusPhase, ecoXrayToGrimoire, openEcoConflictModal,
            loadVerbeteDoDia, renderHoje,
            histInit, histShowEra, histTogglePlay, histSetBase, histToggleVillages, histOpenEraWiki, histEraToGrimoire
        });

        // Fecha modal com ESC e detecta digitação secreta "vitor"
        let secretKeyBuffer = "";
        window.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                closeDeepDiveModal();
                const sm = document.getElementById('settings-modal');
                if (sm && !sm.classList.contains('hidden')) toggleSettingsModal();
            }
            const tag = (e.target && e.target.tagName) || '';
            if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
            if (e.key && e.key.length === 1) {
                secretKeyBuffer = (secretKeyBuffer + e.key.toLowerCase()).slice(-5);
                if (secretKeyBuffer === 'vitor') openJulhaSecretModal();
            }
        });

        // Inicialização Geral Segura + Ciclos Automáticos (5 min Clima/Notícias/Artigos e 15 min Fronteiras/Checkpoints)
        // 3.8.1: cada passo da abertura roda protegido. Se um falhar, os outros continuam
        // e o nome do passo fica em BOOT_FAILS (aparece no console para quem for consertar).
        const BOOT_FAILS = [];
        function bootStep(name, fn) {
            try { fn(); } catch (e) { BOOT_FAILS.push(name); try { console.error('Al-Mizan: falhou ao abrir "' + name + '"', e); } catch (x) {} }
        }

        window.addEventListener('DOMContentLoaded', () => {
            // O grimório abre primeiro: é o dado mais valioso, e nada depois dele pode impedi-lo de carregar.
            bootStep('grimório', initGrimoireNotes);
            bootStep('ajustes', applySavedSettings);
            bootStep('caixa do texto', caseFixInit);
            bootStep('Hoje', renderHoje);
            bootStep('verbete do dia', () => loadVerbeteDoDia(0));
            bootStep('neste dia', loadOnThisDay);
            bootStep('estado do backup', updateBackupStatus);
            bootStep('citações salvas', () => customCitations.slice().reverse().forEach(c => CITATIONS_LIBRARY_DB.unshift(c)));
            bootStep('data da NASA', updateNasaDateBadge);
            bootStep('dossiê', () => selectRegionDossier('cisjordania'));
            bootStep('setores de Gaza', renderGazaLiveSectors);
            bootStep('Capital', renderCapitalTab);
            bootStep('Pensamento', () => renderThinkersTab('all'));
            bootStep('arquivo de notícias', renderNewsAndTimeMachine);
            bootStep('tarô', renderTarotCards);
            bootStep('biblioteca', renderCitationsLibrary);
            bootStep('aviso de armazenamento', storageWarnUpdate);
            // 3.7.0: o mapa principal é montado depois que a página Hoje apareceu, sem atrasar a abertura
            pageIdle(() => bootStep('mapa', () => initRealMap()));
            pageIdle(() => bootStep('modo offline', swInit));
            bootStep('clima', fetchLiveLevanteWeather);
            bootStep('El Niño', () => fetchIsolatedElNinoData(true));
            bootStep('artigos', fetchLiveAcademicPapers);
            bootStep('notícias', () => fetchLiveNewsFeed('all', true));

            // Atualização automática a cada 5 min: clima, mar, El Niño e notícias (silenciosa)
            setInterval(() => {
                if (document.hidden) {
                    // 3.4.2: com a aba escondida, só busca notícias se os avisos de novidade estiverem ligados
                    if (appSettings.notify && 'Notification' in window && Notification.permission === 'granted') fetchLiveNewsFeed(undefined, true);
                    return;
                }
                updateNasaDateBadge();
                fetchLiveLevanteWeather();
                fetchIsolatedElNinoData(true);
                fetchLiveNewsFeed(undefined, true);
            }, NEWS_INTERVAL_MS);

            // Contador "próxima atualização em…"
            setInterval(tickNewsStatus, 1000);

            // Ao voltar para a aba depois de um tempo, atualiza na hora
            document.addEventListener('visibilitychange', () => {
                if (!document.hidden && lastNewsUpdate && Date.now() - lastNewsUpdate.getTime() > 2 * 60 * 1000) {
                    fetchLiveNewsFeed(undefined, true);
                    fetchLiveLevanteWeather();
                    fetchIsolatedElNinoData(true);
                }
                if (!document.hidden && typeof CLEM !== 'undefined' && Date.now() - CLEM.lastFetch > 15 * 60 * 1000) clemFetch(true);
            });

            // Lembrete de backup (uma vez por sessão, se nunca fez ou faz mais de 7 dias)
            setTimeout(() => {
                const last = appSettings.lastBackupTs || 0;
                if ((!appSettings.lastBackup || Date.now() - last > 7 * 86400000) && Date.now() - (appSettings.lastBackupReminder || 0) > 20 * 3600000) {
                    saveSetting('lastBackupReminder', Date.now());
                    showToast('Lembrete: faça um backup completo (Ajustes › Dados e versão) para não perder o grimório e o cofre.');
                }
            }, 9000);
        });
