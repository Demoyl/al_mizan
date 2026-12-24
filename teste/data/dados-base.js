// Al-Mizan: dados: regiões do Atlas, Capital, pensadores, tarot e biblioteca.
// Parte 2 de 18. As partes carregam em ordem pelo index.html e dividem as mesmas variáveis globais.
        // =====================================================================
        // 1. BANCO DE DADOS GEOGRÁFICO E HISTÓRIAS COMPLETAS (POP-UPS DO MAPA)
        // =====================================================================
        const REGIONS_DB = {
            cisjordania: {
                title: "Cisjordânia (West Bank) & Área C",
                arabic: "الضفة الغربية | جبال نابلس والخليل",
                subtitle: "Cordilheira Calcária, Acumulação por Espoliação e a Poética do Sumud",
                area: "5.655 km² (60% Área C)",
                capitalMetric: "US$ 3,4 bi/ano (Banco Mundial, 2013)",
                elev: "+1.022 m a -440 m",
                coords: [31.95, 35.25],
                zoom: 9,
                geoShort: "Dominada por um anticlinal cárstico (Montanhas de Nablus, Ramallah, Jerusalém e Hebron) que funciona como a torre d'água natural da Palestina (recarga do Aquífero da Montanha). Pelo Acordo de Oslo II (1995), foi fragmentada em 165 'ilhas' (Áreas A e B) cercadas pela Área C (60%).",
                econShort: "Exemplo clássico de 'Acumulação por Espoliação' (David Harvey): na Área C concentram-se as terras agrícolas do Vale do Jordão, pedreiras e minerais do Mar Morto. Pelo Protocolo de Paris (1994), a economia palestina não possui moeda própria e depende de taxas alfandegárias retidas.",
                cultShort: "Coração da cultura agrária da oliveira ('Zaytun') e do conceito filosófico de 'Sumud' (firmeza inabalável na terra). Berço da poeta Fadwa Tuqan (Nablus) e cenário de 'Eu Vi Ramallah' (1997), de Mourid Barghouti, sobre o espaço suspenso nos checkpoints.",
                story1: `<h4>1. Geografia Física, Hidropolítica e Soberania Vertical (Eyal Weizman)</h4>
                <p>A Cisjordânia é estruturada por uma espinha dorsal montanhosa de rocha calcária e dolomítica (o anticlinal da Judeia e Samaria), que atinge 1.020 metros em Jabal al-Nabi Yunis (Hebron) e mergulha abruptamente até cerca de -440 metros (nível do Mar Morto em 2025) na fossa tectônica do Vale do Jordão, o ponto mais baixo em terra firme.</p>
                <p><strong>Hidropolítica do Aquífero da Montanha:</strong> As chuvas de inverno nas montanhas de Nablus, Ramallah e Hebron infiltram-se no carste calcário e formam o Aquífero da Montanha (dividido nas bacias Ocidental, Nordeste e Oriental). Pela Ordem Militar 158 (1967) e pelo Artigo 40 de Oslo II (1995), palestinos não podem perfurar poços sem autorização militar, ficando com menos de 17% da vazão do próprio aquífero onde habitam.</p>
                <p><strong>Arquitetura da Fragmentação:</strong> O arquiteto Eyal Weizman (<em>Hollow Land</em>) demonstra como a ocupação opera em três dimensões ('Soberania Vertical'): assentamentos no topo das colinas (controle óptico e estratégico), estradas de desvio exclusivas, o Muro de Separação (~712 km planejados, cerca de 85% dentro da Cisjordânia, segundo a OCHA) e o controle do subsolo hídrico e do espaço aéreo.</p>`,
                story2: `<h4>2. Acumulação por Espoliação (David Harvey) e o Protocolo de Paris (1994)</h4>
                <p>Segundo o geógrafo marxista David Harvey (<em>O Novo Imperialismo</em>), o capital supera suas crises de sobreacumulação abrindo novos territórios por meio da força extra-econômica: cercamento de terras comuns, privatização da água e expulsão camponesa. Na Área C (60% da Cisjordânia), o Banco Mundial estimou em 2013 que o bloqueio ao acesso palestino a terras férteis no Vale do Jordão e aos minerais do Mar Morto custa mais de US$ 3,4 bilhões anuais à economia palestina.</p>
                <p><strong>A União Aduaneira Assimétrica:</strong> Assinado em 1994, o Protocolo Econômico de Paris instituiu um 'envelope alfandegário único' sob controle israelense, impediu a criação de um Banco Central Palestino com moeda soberana e submeteu o comércio exterior e a arrecadação fiscal palestina (<em>Maqasa</em>) ao Ministério das Finanças de Israel, criando um mercado cativo para mercadorias israelenses.</p>`,
                story3: `<h4>3. A Poética do Sumud, Fadwa Tuqan e Mourid Barghouti</h4>
                <p>Na filosofia cotidiana palestina, <strong>Sumud (صمود)</strong> significa 'perseverança firme' — o ato ontológico e político de permanecer enraizado na terra como uma oliveira milenar (<em>Zaytun</em>), apesar da fragmentação espacial.</p>
                <p>Em Nablus, a poeta <strong>Fadwa Tuqan (1917–2003)</strong> escreveu versos que dialogam diretamente com a topografia sitiada das montanhas. Já em <em>Eu Vi Ramallah</em> (1997), o poeta <strong>Mourid Barghouti</strong> narra seu retorno após 30 anos de exílio desde a guerra de 1967, demonstrando como a ocupação militar converte a geografia física em 'tempo suspenso' na ponte de Allenby e nos checkpoints.</p>`
            },
            gaza: {
                title: "Faixa de Gaza & Corredores Militares",
                arabic: "قطاع غزة | غزة هاشم",
                subtitle: "Planície Costeira, Des-desenvolvimento (Sara Roy), Urbicídio e População Supérflua (Kurz)",
                area: "365 km² (~2,1 milhões hab., fim de 2025)",
                capitalMetric: "US$ 71,4 bi (RDNA, abr/2026)",
                elev: "0m a +105m (Planície)",
                coords: [31.42, 34.38],
                zoom: 11,
                geoShort: "Estreita faixa sedimentar costeira de 41 km por 6–12 km entre o Mediterrâneo, o deserto do Sinai (Egito) e o Naqab. Cortada pelos corredores militares Filadélfia (fronteira sul com Rafah) e Netzarim (que divide o norte do sul ao longo do Wadi Gaza).",
                econShort: "Laboratório do conceito de 'Des-desenvolvimento' (Sara Roy, Harvard) e da gestão armada de populações tornadas 'supérfluas' pela crise estrutural do capital (Robert Kurz) e pela indústria de IA militar e vigilância ('Laboratório Palestina', Antony Loewenstein).",
                cultShort: "Historicamente chamada de 'Gaza Hashim' (elo das caravanas entre Egito, Levante e Arábia). Cenário central de 'Homens ao Sol' (1962), de Ghassan Kanafani, e de uma vibrante tradição de resistência literária e memória dos refugiados de 1948.",
                story1: `<h4>1. Geografia do Confinamento, Corredores Táticos e o Aquífero Costeiro</h4>
                <p>Com apenas 365 km², a Faixa de Gaza situa-se sobre dunas quaternárias e arenitos calcários costeiros (<em>Kurkar</em>). Mais de 70% de sua população é composta por famílias refugiadas expulsas em 1948 de aldeias do sul da Palestina histórica (distritos de Yafa, Asqalan e Beersheba).</p>
                <p><strong>Geometria Militar (Netzarim, Filadélfia e Morag):</strong> O espaço de Gaza foi seccionado por eixos militares pavimentados: o <strong>Corredor Netzarim</strong> (6,5 km de leste a oeste, isolando a Cidade de Gaza e Jabalia do resto do território ao sul do Wadi Gaza) e o <strong>Corredor Filadélfia</strong> (14 km ao longo da fronteira com o Egito em Rafah), além da expansão de uma zona tampão perimetral que arrasou as principais terras agrícolas do leste.</p>`,
                story2: `<h4>2. Sara Roy (Des-desenvolvimento), Robert Kurz e 'Laboratório Palestina'</h4>
                <p>A economista política <strong>Sara Roy (Harvard)</strong> cunhou o conceito de <strong>Des-desenvolvimento (De-development)</strong> para diferenciar Gaza do subdesenvolvimento comum: trata-se da desarticulação deliberada e sistemática da capacidade produtiva endógena (indústria, agricultura cítrica, pesca limitada a poucas milhas náuticas e bloqueio aéreo/marítimo desde 2007).</p>
                <p>Sob a ótica de <strong>Robert Kurz</strong> (<em>O Colapso da Modernização</em>) e <strong>William I. Robinson</strong>, Gaza explicita como o capitalismo tardio em crise estrutural abandona a integração pelo trabalho e passa a administrar 'populações excedentes' por meio de cercos militarizados, drones e sistemas de Inteligência Artificial de seleção de alvos (como <em>Lavender</em> e <em>The Gospel</em>), que depois são exportados globalmente como tecnologia 'testada em combate' (Antony Loewenstein).</p>`,
                story3: `<h4>3. Gaza na Literatura Árabe: De Ghassan Kanafani aos Poetas Contemporâneos</h4>
                <p>Por milênios, Gaza foi um porto cosmopolita do Mediterrâneo Oriental, ponto final da rota do incenso nabateu e berço do jurista clássico Al-Shafi'i (767 d.C.). Na literatura moderna, <strong>Ghassan Kanafani</strong> retratou em <em>Carta de Gaza</em> (1956) como a amputação física de uma jovem sob bombardeio simbolizava a recusa ética em abandonar a cidade pelo exílio individual no Golfo.</p>`
            },
            jerusalem: {
                title: "Jerusalém (Al-Quds) & Fronteira Urbana",
                arabic: "القدس الشريف",
                subtitle: "Divisor de Águas da Judeia, Geografia Sagrada e Engenharia Demográfica",
                area: "125 km² (Município expandido)",
                capitalMetric: "Turismo, Imobiliário & Tech",
                elev: "+754m (Monte das Oliveiras +818m)",   // 3.8.2: 826 m é o Monte Scopus
                coords: [31.778, 35.235],
                zoom: 12,
                geoShort: "Situada exatamente na linha de cumeada que divide a bacia do Mediterrâneo (a oeste) da depressão abrupta do Deserto da Judeia e Mar Morto (a leste). Dividida em 1948 (Linha Verde) e anexada unilateralmente após a guerra de 1967.",
                econShort: "A 'acumulação urbana por espoliação' opera via zoneamento municipal restritivo (apenas 13% de Jerusalém Oriental é zoneada para construção palestina), revogação de status de residência e anéis de assentamentos (Ma'ale Adumim, Gilo, Har Homa) que separam a cidade da Cisjordânia.",
                cultShort: "Coração espiritual e intelectual árabe-islâmico e cristão oriental (Al-Haram al-Sharif / Mesquita de Al-Aqsa, Domo da Rocha e Santo Sepulcro). Cidade natal de Edward Said ('Fora do Lugar') e cantada por Mahmoud Darwish em 'Em Jerusalém'.",
                story1: `<h4>1. Topografia de Cumeada e Anéis de Cerco Metropolitano</h4>
                <p>Jerusalém ergue-se sobre os montes calcários da Judeia, no limiar climático onde a chuva mediterrânea (600 mm/ano) cede lugar instantaneamente à sombra de chuva semiárida do Deserto da Judeia (200 mm/ano em poucos quilômetros a leste).</p>
                <p>Após 1967, o planejamento urbano seguiu o princípio de criar 'fatos consumados no solo': três anéis concêntricos de bairros de colonos e o traçado sinuoso do Muro de Separação isolaram bairros palestinos inteiros (como Kafr Aqab e o campo de refugiados de Shuafat) e cortaram a ligação histórica entre Belém, Jerusalém e Ramallah.</p>`,
                story2: `<h4>2. Capital Imobiliário, Revogação de Residência e Gentrificação</h4>
                <p>Os palestinos de Jerusalém Oriental possuem apenas o estatuto precário de 'residentes permanentes' (e não cidadania plena), podendo perder o direito de viver na cidade onde nasceram caso não comprovem continuamente que seu 'centro de vida' está dentro do perímetro municipal. Em bairros como Silwan e Sheikh Jarrah, organizações apoiadas por capital transnacional isento de impostos promovem ações judiciais de despejo e parques arqueológicos temáticos sobre áreas residenciais palestinas.</p>`,
                story3: `<h4>3. Edward Said e Mahmoud Darwish: A Cidade no Espelho da Memória</h4>
                <p>Nascido no bairro de Talbiya (Jerusalém Ocidental) em 1935, o filósofo <strong>Edward Said</strong> registrou em suas memórias <em>Fora do Lugar</em> (1999) a transformação dos bairros burgueses árabes de Jerusalém antes e depois da Nakba de 1948. Já <strong>Mahmoud Darwish</strong>, no poema <em>Em Jerusalém</em>, escreveu: <em>'Em Jerusalém, e quero dizer dentro dos muros antigos, caminho de uma época a outra sem uma memória que me guie...'</em></p>`
            },
            gas_mar: {
                title: "Mediterrâneo Oriental: Gaza Marine & Leviatã",
                arabic: "البحر الأبيض المتوسط | حقل غزة مارين",
                subtitle: "Imperialismo Energético, Capital Fóssil Offshore e o Corredor IMEC",
                area: "Bacia do Levante (~83.000 km²)",
                capitalMetric: "~US$ 4 bi (estimativa citada em 2008)",
                elev: "-610 m (Gaza Marine) a -1.645 m (Leviatã)",
                coords: [31.85, 34.05],
                zoom: 8,
                geoShort: "Segundo o USGS (2010), a Bacia do Levante pode conter ~122 trilhões de pés cúbicos (~3,4 trilhões de m³) de gás ainda não descoberto. O campo palestino Gaza Marine fica a ~36 km da costa de Gaza (licenciado à British Gas em 1999, descoberto em 2000); Tamar e Leviatã ficam ao norte.",
                econShort: "Enquanto os megacampos Tamar e Leviatã (operados pela gigante americana Chevron) exportam gás por duto para o Egito e a Jordânia, o campo palestino Gaza Marine (~1 trilhão de pés cúbicos, ~28–30 bilhões de m³) segue sem produção mais de 25 anos após a descoberta.",
                cultShort: "O mar de Gaza e de Yafa (Jaffa) representa na literatura árabe o horizonte aberto que virou fronteira fechada. Israel anunciou os vencedores da 'Zona G' em out/2023; segundo organizações palestinas, 62% dela fica nas fronteiras marítimas declaradas pela Palestina em 2019. A italiana Eni e a Dana Petroleum saíram do consórcio, e as licenças foram dadas em 9/11/2026 à americana Murphy Oil e à israelense Ratio, metade para cada uma.",
                story1: `<h4>1. Geologia da Bacia do Levante e Soberania Marítima</h4>
                <p>Licenciado à British Gas em 1999 — dentro da zona de atividade marítima de 20 milhas prevista em Oslo II — e descoberto em 2000, o campo <strong>Gaza Marine</strong> situa-se a cerca de 36 km da costa da Cidade de Gaza, a ~600 metros de profundidade, com reservas estimadas em ~1 trilhão de pés cúbicos (~28–30 bilhões de m³) de gás natural. Em 2018 a Shell (que comprou a BG) abriu mão de sua participação.</p>`,
                story2: `<h4>2. Capital Fóssil Transnacional (Chevron) e o Bloqueio Energético</h4>
                <p>Caso tivesse sido autorizado a operar, o Gaza Marine poderia ter abastecido as usinas de Gaza e da Cisjordânia e gerado receita pública, reduzindo a dependência de energia comprada de Israel. Em vez disso, o bloqueio naval manteve Gaza dependente da compra de eletricidade e diesel importados, enquanto Israel licitou blocos marítimos adjacentes (Zona G) para consórcios internacionais — a italiana <strong>Eni</strong> (saída noticiada em março de 2026) e a <strong>Dana Petroleum</strong> deixaram o consórcio da Zona G, em meio a contestações jurídicas e campanhas de boicote. Em 9 de novembro de 2026 as seis licenças foram dadas à americana Murphy Oil, que opera, e à israelense Ratio, com 50% cada.</p>`,
                story3: `<h4>3. O Porto de Haifa e a Disputa dos Corredores Globais (IMEC vs. Mar Vermelho)</h4>
                <p>Na geografia da circulação do capital, o Mediterrâneo Oriental seria a chegada do <strong>IMEC (Corredor Econômico Índia-Oriente Médio-Europa)</strong>, anunciado em 9 de setembro de 2023 num memorando que não traz traçado oficial. A ideia é uma rota por mar e trilho, alternativa ao Canal de Suez e à Nova Rota da Seda chinesa. Oito meses antes, em janeiro de 2023, a Haifa Port Company, dona de um dos portos da baía, tinha sido vendida a um consórcio da indiana Adani Ports (70%) com a israelense Gadot (30%), que ofereceu US$ 1,18 bilhão no leilão de 2022. O corredor ainda não opera.</p>`
            },
            birwa: {
                title: "Al-Birwa, Acre & Haifa (Geografia Literária)",
                arabic: "البروة | حيفا | عكا",
                subtitle: "Aldeias Despovoadas da Nakba (1948) e a Cartografia Poética de Darwish e Kanafani",
                area: "Galileia Ocidental & Carmelo",
                capitalMetric: "Lei de Propriedade dos Ausentes",
                elev: "0m a +546m (Monte Carmelo)",
                coords: [32.905, 35.180],
                zoom: 10,
                geoShort: "Região costeira e colinosa da Galileia onde se localizava a aldeia agrícola de Al-Birwa (terra natal de Mahmoud Darwish, destruída em 1948) e as cidades portuárias históricas de Acre ('Akka, berço de Kanafani) e Haifa.",
                econShort: "Através da 'Lei de Propriedade dos Ausentes' (1950), as terras agrícolas, pomares de laranjas de Yafa e imóveis urbanos de mais de 418 aldeias e cidades palestinas despovoadas em 1948 foram expropriados sem indenização e transferidos para o Estado.",
                cultShort: "Espaço fundador da Literatura de Resistência ('Adab al-Muqawama'). Em 'Retorno a Haifa' (1969), Ghassan Kanafani narra o reencontro dramático de um casal palestino com sua antiga casa e seu filho deixado para trás em 1948.",
                story1: `<h4>1. O Palimpsesto Geográfico da Galileia e as 418 Aldeias da Nakba</h4>
                <p>Como documenta o historiador <strong>Walid Khalidi</strong> na obra enciclopédica <em>All That Remains</em> (1992), mais de 418 aldeias palestinas foram despovoadas e demolidas em 1948. Sobre as terras de <strong>Al-Birwa</strong> (a leste de Acre, onde Mahmoud Darwish nasceu em 1941), foram fundados os assentamentos agrícolas de Ahihud e Yas'ur; restaram apenas cactos de figo-da-índia (<em>Sabr</em>, símbolo da paciência palestina) e ruínas de pedra que marcam os antigos limites das casas.</p>`,
                story2: `<h4>2. A 'Lei dos Presentes-Ausentes' e a Mercantilização da Terra</h4>
                <p>Quando a família de Darwish conseguiu retornar clandestinamente do Líbano para a Galileia em 1949, foi classificada juridicamente sob a categoria kafkiana de <strong>'Presentes-Ausentes'</strong>: fisicamente presentes dentro do território do novo Estado, mas legalmente 'ausentes' para fins de propriedade, o que permitiu a expropriação definitiva de suas terras em Al-Birwa — tema que inspirou o romance satírico <em>O Pessotimista</em>, de Emile Habibi.</p>`,
                story3: `<h4>3. Kanafani ('Retorno a Haifa') e Darwish: A Palavra como Contra-Mapa</h4>
                <p>Em <em>Retorno a Haifa</em> (1969), <strong>Ghassan Kanafani</strong> utiliza a abertura das fronteiras após a guerra de junho de 1967 para levar Said S. e Safiyya de volta ao bairro de Halisa, em Haifa, onde reencontram sua casa ocupada por sobreviventes do Holocausto polonês (Miriam e Iphrat) que criaram seu filho Khaldun (rebatizado Dov). A novela recusa o nacionalismo biológico e afirma que <em>'o ser humano é uma causa'</em>.</p>`
            }
        };

        const GAZA_SECTORS_LIVE = [
            { name: "Norte de Gaza & Jabalia", lat: 31.53, lon: 34.49, status: "Cerco Severo / Urbicídio >80%", water: "Poços Salinizados", corridor: "Isolado ao Norte" },
            { name: "Cidade de Gaza (Al-Rimal)", lat: 31.50, lon: 34.46, status: "Infraestrutura Crítica", water: "Déficit Hídrico 97%", corridor: "Acima de Netzarim" },
            { name: "Eixo Wadi Gaza / Netzarim", lat: 31.45, lon: 34.42, status: "Corredor Militar Ativo", water: "Bacia Interrompida", corridor: "Divisão Norte-Sul" },
            { name: "Deir al-Balah (Zona Central)", lat: 31.41, lon: 34.35, status: "Superlotação de Tendas", water: "Dessalinização <10%", corridor: "Acesso Restrito" },
            { name: "Khan Younis & Al-Mawasi", lat: 31.34, lon: 34.29, status: "Acampamentos Costeiros", water: "Risco de Inundação", corridor: "Zona de Dunas" },
            { name: "Rafah & Corredor Filadélfia", lat: 31.28, lon: 34.25, status: "Passagem Fechada", water: "Colapso Sanitário", corridor: "Eixo Filadélfia (14 km)" }
        ];

        // =====================================================================
        // 2. PILARES DE ECONOMIA POLÍTICA E ROBERT KURZ (ABA 2)
        // =====================================================================
        const CAPITAL_PILLARS_DB = [
            {
                id: "kurz",
                badge: "01. WERTKRITIK / CRÍTICA DO VALOR",
                title: "Robert Kurz: O Colapso da Modernização & População Supérflua",
                subtitle: "A crise estrutural do valor-trabalho e a gestão militarizada de massas descartáveis",
                summary: "Com a 3ª Revolução Industrial (microeletrônica e automação), o capital expulsa trabalho vivo da produção e atinge seu limite histórico absoluto. Populações e regiões inteiras deixam de ser exploráveis como força de trabalho e passam a ser tratadas como 'humanidade monetariamente supérflua', geridas por cercos armados e guerras de desintegração.",
                deepDive: `<h4>Robert Kurz (1943–2012): Crítica Radical do Valor e a Barbárie da Crise</h4>
                <p>Na obra seminal <em>O Colapso da Modernização</em> (1991) e nos ensaios da revista <em>Krisis / Exit!</em>, <strong>Robert Kurz</strong> demonstra que a crise contemporânea não é uma crise cíclica passageira nem mero defeito 'neoliberal', mas a <strong>crise estrutural terminal do próprio modo de produção baseado no valor e no trabalho abstrato</strong>.</p>
                <p><strong>1. A Contradição Interna da Substância do Valor:</strong> A concorrência obriga o capital a substituir continuamente força de trabalho humana (única fonte de mais-valia real) por tecnologia microeletrônica e IA. Ao fazer isso em escala planetária, o capital serra o próprio galho onde está sentado, secando a substância do valor e refugiando-se no <strong>capital fictício</strong> (endividamento estatal, bolhas financeiras e complexo militar).</p>
                <p><strong>2. Populações 'Monetariamente Supérfluas' e Economias de Cerco:</strong> Diferente do imperialismo clássico do século XIX (que buscava incorporar colônias como exército industrial de reserva e mercados consumidores), o capitalismo tardio em colapso produz 'zonas de queda' e massas humanas que o capital já não consegue nem sequer explorar produtivamente. Como se vê de forma extrema na Faixa de Gaza (onde o desemprego girava em torno de 45% em 2022, segundo o PCBS), a lógica deixa de ser a assimilação econômica e converte-se na <strong>contenção securitária, biométrica e letal de populações excedentes</strong>.</p>`
            },
            {
                id: "meszaros",
                badge: "02. PRODUÇÃO DESTRUTIVA",
                title: "István Mészáros: Crise Estrutural & Complexo Industrial-Militar",
                subtitle: "A 'Taxa Decrescente de Utilização' e a guerra como escoadouro de capital",
                summary: "Em 'Para Além do Capital' (1995), Mészáros demonstra que o capital resolve sua crise crônica de superacumulação substituindo o consumo produtivo pelo desperdício institucionalizado: o Complexo Industrial-Militar, onde mercadorias bilionárias (mísseis, bombas, interceptadores) são destruídas no ato do consumo.",
                deepDive: `<h4>István Mészáros (1930–2017): A Produção Destrutiva como Imperativo</h4>
                <p>Mészáros identifica que, a partir da década de 1970, o sistema do capital entrou em uma <strong>crise estrutural permanente</strong> que afeta todas as suas dimensões. Para contornar a queda da taxa de lucro e a saturação dos mercados civis, o capital ativa a <strong>'Taxa Decrescente de Utilização'</strong>.</p>
                <p>O <strong>Complexo Industrial-Militar</strong> realiza o sonho absoluto da realização rápida do capital: o Estado transfere trilhões de dólares do fundo público (via dívida pública e pacotes de ajuda militar dos EUA para fábricas como Lockheed Martin, RTX e Elbit Systems) para produzir armamentos cujo valor de uso se realiza instantaneamente ao explodirem no solo de Gaza, exigindo imediata reposição de estoques e garantindo lucros recordes em Wall Street.</p>`
            },
            {
                id: "harvey_roy",
                badge: "03. ESPOLIAÇÃO & DES-DESENVOLVIMENTO",
                title: "David Harvey (espoliação) & Sara Roy (des-desenvolvimento)",   // 3.8.2: dois conceitos, dois autores
                subtitle: "Cercamento da Área C (60%), Protocolo de Paris e destruição produtiva em Gaza",
                summary: "A 'acumulação primitiva' de Marx não ficou no passado: ela se repete continuamente como Acumulação por Espoliação (roubo de aquíferos, terras agrícolas no Vale do Jordão e bloqueio fiscal), combinada ao 'Des-desenvolvimento' deliberado da economia de Gaza (Sara Roy).",
                deepDive: `<h4>David Harvey & Sara Roy: Geografia da Despossessão</h4>
                <p>Enquanto a reprodução ampliada do capital estagna, a <strong>Acumulação por Espoliação</strong> (Harvey, 2003) avança pela força militar e jurídica: confisco de terras na Área C da Cisjordânia, exploração de pedreiras por multinacionais, monopólio hídrico pela empresa Mekorot e retenção punitiva de impostos alfandegários palestinos sob o Protocolo de Paris de 1994.</p>`
            },
            {
                id: "loewenstein_robinson",
                badge: "04. IA LETAL & VIGILÂNCIA",
                title: "Antony Loewenstein & W. Robinson: 'Laboratório Palestina'",
                subtitle: "Acumulação militarizada, IA (Lavender/Gospel) e exportação de tecnologias 'Battle-Tested'",
                summary: "Os Territórios Ocupados funcionam como vitrine de testes ao vivo para sistemas de reconhecimento facial (Red Wolf), spyware (Pegasus) e IA de geração de alvos em massa (Lavender, The Gospel, Where's Daddy?), num setor cujas exportações bateram o recorde de US$ 19,2 bilhões em 2025 (Ministério da Defesa de Israel/SIBAT, jun/2026).",
                deepDive: `<h4>Acumulação por Repressão Global e 'Laboratório Palestina'</h4>
                <p>O sociólogo <strong>William I. Robinson</strong> (<em>Global Police State</em>) e o jornalista <strong>Antony Loewenstein</strong> (<em>The Palestine Laboratory</em>, 2023) mostram como a gestão do cerco sobre milhões de palestinos sem direitos civis foi convertida em uma das mercadorias tecnológicas mais lucrativas do século XXI, vendida com o selo comercial <em>'Battle-Tested'</em> (testado em combate) para governos, fronteiras (EUA/México e União Europeia) e forças policiais do mundo inteiro.</p>`
            },
            {
                id: "gas_offshore",
                badge: "05. CAPITAL FÓSSIL & ROTAS",
                title: "Geopolítica do Gás (Gaza Marine / Leviatã) & Corredor IMEC",
                subtitle: "3,4 trilhões de m³ na Bacia do Levante, saída da Eni (2026) e o Porto de Haifa",
                summary: "O controle armado da costa de Gaza mantém sem produção, há mais de 25 anos, o campo palestino Gaza Marine (~1 trilhão de pés cúbicos), enquanto a Chevron opera os campos Leviatã e Tamar e a indiana Adani Ports, com a israelense Gadot, é dona da Haifa Port Company, na baía apontada como porta do corredor Índia-Oriente Médio-Europa (IMEC), anunciado em 2023 e ainda sem operar.",
                deepDive: `<h4>Imperialismo Energético no Mediterrâneo Oriental</h4>
                <p>A pesquisadora Rafeef Ziadah (<em>Middle East Report</em>, 2025) lê o gás, os portos e os corredores logísticos como partes de um mesmo projeto de normalização regional, que pesa sobre o futuro de Gaza. O bloqueio ao campo palestino <strong>Gaza Marine</strong> impediu a soberania energética e fiscal palestina, enquanto licitações sobre zonas marítimas disputadas ('Zona G') levaram a questionamentos jurídicos internacionais e à saída da italiana <strong>Eni</strong> e da <strong>Dana Petroleum</strong> do consórcio; em novembro de 2026 as licenças foram para a americana Murphy Oil e a israelense Ratio.</p>`
            },
            {
                id: "klein_urbicidio",
                badge: "06. URBICÍDIO & DESASTRE",
                title: "Urbicídio em Gaza & o Capitalismo de Desastre (Naomi Klein)",   // 3.8.2: urbicídio não é conceito de Klein
                subtitle: "A destruição da maior parte do tecido urbano e projetos de especulação costeira",
                summary: "A destruição sistemática de moradias, universidades, hospitais, arquivos históricos e redes elétricas ('Urbicídio') cria uma 'tábula rasa': o RDNA (ONU, UE e Banco Mundial, abr/2026) estimou US$ 71,4 bilhões em necessidades de reconstrução, abrindo espaço a projetos de reengenharia imobiliária e securitária.",
                deepDive: `<h4>Urbicídio e Doutrina do Choque (Naomi Klein)</h4>
                <p>O conceito de <strong>Urbicídio</strong> descreve a destruição deliberada da cidade enquanto ecossistema de vida coletiva, memória histórica e reprodução social. O termo não é de Klein: circula desde os anos 1960, ganhou força com Bogdan Bogdanović e os arquitetos de Mostar e Sarajevo nos anos 1990 e foi desenvolvido depois por Martin Coward e Stephen Graham. Em Gaza, a destruição da maior parte das estruturas civis abre espaço para o que Naomi Klein denomina <em>Capitalismo de Desastre</em>: consórcios financeiros, fundos imobiliários e empreiteiras que projetam desde zonas tampão automatizadas até empreendimentos sobre a orla devastada.</p>`
            }
        ];

        const CORPORATE_STOCKS_DB = [
            {
                name: "Elbit Systems (ESLT)",
                sector: "Drones Hermes, Munições, Vigilância de Fronteira",
                quoteUrl: "https://www.google.com/finance/quote/ESLT:NASDAQ",
                backlog: "Carteira de pedidos recorde: US$ 33 bi ao fim do 3º tri/2026 (relatório da empresa, nov/2026)",
                verified: "carteira conferida no relatório de nov/2026",
                funds: "Investidores institucionais incluem grandes gestoras (BlackRock e outras) — conferir no relatório 13F",
                details: "Maior fabricante privada de armas de Israel. Produz os drones Hermes 450/900 usados pela força aérea israelense, munições e sistemas de vigilância de fronteira, incluindo torres usadas na fronteira EUA–México."
            },
            {
                name: "Lockheed Martin (LMT) & RTX / Raytheon",
                sector: "Caças F-35I Adir, Mísseis Hellfire e Interceptadores",
                quoteUrl: "https://www.google.com/finance/quote/LMT:NYSE",
                backlog: "Carteiras de centenas de bilhões de dólares — ver relatórios trimestrais de cada empresa",
                verified: "",
                funds: "Maiores acionistas: State Street, Vanguard, BlackRock (percentuais variam)",
                details: "Principais destinatárias dos pacotes de auxílio militar do governo dos EUA (Foreign Military Financing), que convertem recursos públicos americanos em encomendas de caças F-35, bombas guiadas e mísseis."
            },
            {
                name: "Palantir Technologies (PLTR)",
                sector: "Inteligência Artificial Militar & Análise Preditiva",
                quoteUrl: "https://www.google.com/finance/quote/PLTR:NASDAQ",
                backlog: "Parceria estratégica com o Ministério da Defesa de Israel anunciada em jan/2024",
                verified: "",
                funds: "Maiores acionistas: Vanguard, BlackRock, Peter Thiel (percentuais variam)",
                details: "Fornece plataformas de integração de dados de batalha e algoritmos preditivos para forças armadas ocidentais; anunciou parceria estratégica com Israel em Tel Aviv em janeiro de 2024."
            },
            {
                name: "Chevron Corporation (CVX)",
                sector: "Capital Fóssil Offshore (Campos Leviatã e Tamar)",
                quoteUrl: "https://www.google.com/finance/quote/CVX:NYSE",
                backlog: "Operadora de Leviatã e Tamar; exportação de gás para Egito e Jordânia",
                verified: "",
                funds: "Maiores acionistas: Vanguard, BlackRock, Berkshire Hathaway (percentuais variam)",
                details: "Após comprar a Noble Energy em 2020, a petrolífera americana tornou-se operadora dos campos Tamar e Leviatã no Mediterrâneo Oriental, que pagam royalties ao Estado israelense."
            },
            {
                name: "Google (Alphabet) & Amazon (AWS)",
                sector: "Nuvem & IA para o Governo de Israel (Projeto Nimbus)",
                quoteUrl: "https://www.google.com/finance/quote/GOOGL:NASDAQ",
                backlog: "Projeto Nimbus: contrato de ~US$ 1,2 bilhão (2021)",
                verified: "",
                funds: "Maiores acionistas: Vanguard, BlackRock, Fidelity (percentuais variam)",
                details: "Pelo Projeto Nimbus, fornecem computação em nuvem e ferramentas de aprendizado de máquina a ministérios e órgãos de segurança, o que gerou protestos internos de funcionários (No Tech For Apartheid)."
            },
            {
                name: "Caterpillar Inc. (CAT) & HD Hyundai",
                sector: "Tratores Blindados D9 (Urbicídio e Demolições)",
                quoteUrl: "https://www.google.com/finance/quote/CAT:NYSE",
                backlog: "Fornecimento via programa FMS do Pentágono",
                verified: "",
                funds: "Maiores acionistas: Vanguard, BlackRock, State Street (percentuais variam)",
                details: "Os tratores Caterpillar D9, blindados em Israel (apelidados de 'Doobi'), são ferramenta central de demolição de casas, olivais e infraestrutura em Gaza, Jenin e Tulkarem."
            }
        ];

        // =====================================================================
        // 3. FILÓSOFOS (IBN SINA, IBN KHALDUN) E LITERATURA ÁRABE (ABA 3)
        // =====================================================================
        const THINKERS_DB = [
            {
                id: "ibnsina",
                category: "falsafa",
                name: "Ibn Sina / Avicena (980–1037)",
                arabic: "ابن سينا | الشيخ الرئيس",
                era: "Apogeu da Falsafa Árabe-Persa (Séculos X–XI)",
                works: "Kitab al-Shifa (O Livro da Cura), Al-Qanun fi al-Tibb (O Cânone da Medicina), Kitab al-Isharat wa-l-Tanbihat",
                summary: "O maior sistematizador do racionalismo filosófico e científico clássico (Falsafa) antes da reação ortodoxa. Criou a distinção metafísica entre Essência (Mahiyya) e Existência (Wujud) e o experimento mental da autoconsciência ('O Homem Voador'), seis séculos antes do Cogito de Descartes.",
                deepDive: `<h4>Ibn Sina (Avicena, 980–1037): O Príncipe dos Filósofos (Al-Shaykh al-Ra'is)</h4>
                <p>Nos séculos IX a XI floresceu no mundo islâmico uma extraordinária tradição racionalista — a <strong>Falsafa (فلسفة)</strong> — com pensadores como Al-Kindi, Al-Farabi, Ibn Sina e Al-Razi, muito antes do retranqueamento teológico posterior que limitou o espaço da filosofia pura.</p>
                <p><strong>1. Essência (Mahiyya) vs. Existência (Wujud):</strong> Ibn Sina revolucionou a história da ontologia ao demonstrar que, em todos os seres contingentes (<em>Mumkin al-Wujud</em>), a <strong>essência</strong> (o que uma coisa é) é distinta de sua <strong>existência</strong> (o fato de que ela existe no mundo real). Apenas no Necessariamente Existente (<em>Wajib al-Wujud</em>) essência e existência coincidem.</p>
                <p><strong>2. O Argumento do 'Homem Voador' (Al-Insan al-Mu'allaq):</strong> No <em>Kitab al-Shifa</em> (Livro da Alma), Ibn Sina propõe um experimento mental radical: imagine um ser humano criado de súbito, suspenso no ar no vazio absoluto, com os olhos vendados e sem que seus membros toquem uns nos outros ou percebam qualquer estímulo sensorial externo. Mesmo sem qualquer dado empírico ou percepção do próprio corpo físico, esse indivíduo afirmaria sem dúvida a existência de seu próprio 'Eu' consciente — antecipando em mais de 600 anos o <em>Cogito</em> moderno.</p>
                <p><strong>3. Ciência Experimental e O Cânone da Medicina:</strong> Sua enciclopédia médica em 5 volumes (<em>Al-Qanun fi al-Tibb</em>) estabeleceu as regras dos testes clínicos farmacológicos, a transmissão de doenças pela água e pelo solo e a relação psicossomática, permanecendo como livro-texto padrão nas universidades do Oriente Médio e da Europa até o século XVII.</p>`,
                fullTextUrl: "https://plato.stanford.edu/entries/ibn-sina/"
            },
            {
                id: "ibnkhaldun",
                category: "falsafa",
                name: "Ibn Khaldun (1332–1406) — Sem Anacronismo",
                arabic: "ابن خلدون | المقدمة",
                era: "Filosofia da História e Ciência da Cultura ('Ilm al-'Umran, Séc. XIV)",
                works: "Al-Muqaddimah (Prolegômenos à História Universal, 1377)",
                summary: "Fundador da ciência da sociedade humana ('Ilm al-'Umran). Analisou a dialética geográfica entre vida nômade/rural (Badawa) e civilização urbana sedentária (Hadara), a coesão social ('Asabiyyah) e os ofícios artesanais pré-capitalistas (Sina'a), que devem ser lidos no contexto do século XIV sem ontologizar categorias capitalistas modernas.",
                deepDive: `<h4>Ibn Khaldun (1332–1406): Geografia Social, 'Asabiyyah e Rigor Histórico</h4>
                <p><strong>1. O Contexto Pós-Falsafa (Século XIV):</strong> Quando Ibn Khaldun escreve a <em>Muqaddimah</em> em 1377, a filosofia racionalista clássica de Ibn Sina já havia sofrido severa contenção após a crítica de Al-Ghazali (<em>A Incoerência dos Filósofos</em>). Ibn Khaldun atua como jurista malikita e historiador de Estado no Magreb, na Andaluzia e no Cairo Mameluco, fundando uma nova ciência empírica da organização social humana: o <strong>'Ilm al-'Umran (Ciência da Civilização/Habitação do Espaço)</strong>.</p>
                <p><strong>2. Dialética Espacial: Badawa (Campo/Deserto) vs. Hadara (Cidade):</strong> Para Ibn Khaldun, o espaço geográfico molda os modos de vida: os povos do deserto e do campo (<em>Badawa</em>) possuem forte <strong>'Asabiyyah</strong> (solidariedade grupal e coesão coletiva), enquanto a vida nas grandes cidades (<em>Hadara</em>) desenvolve o luxo, as ciências e a divisão de ofícios, mas erode a coesão política ao longo de três a quatro gerações.</p>
                <p><strong>3. Crítica ao Anacronismo Econômico (Contra a Ontologização do Trabalho):</strong> Como apontado com rigor pela tradição da Crítica do Valor (Robert Kurz), é um erro metodológico grave projetar conceitos exclusivos da modernidade capitalista dos séculos XVIII–XIX ('valor-trabalho', 'capital', 'lucro capitalista') sobre o século XIV. Quando Ibn Khaldun escreve no Capítulo V da <em>Muqaddimah</em> que os ganhos (<em>Kasb</em>) e meios de subsistência (<em>Ma'ash</em>) provêm do esforço humano nos ofícios artesanais (<em>Sina'a</em>), ele está descrevendo a riqueza concreta e o tributo estatal em uma formação mercantil-tributária islâmica medieval — e <strong>não</strong> o trabalho abstrato produtor de mais-valia e capital.</p>`,
                fullTextUrl: "https://archive.org/details/TheMuqaddimahAnIntroductionToHistoryIbnKhaldun"
            },
            {
                id: "alfarabi",
                category: "falsafa",
                name: "Al-Farabi (872–950) — 'O Segundo Mestre'",
                arabic: "الفارابي | المدينة الفاضلة",
                era: "Filosofia Política e Lógica Clássica (Século X)",
                works: "Mabadi' Ara' Ahl al-Madina al-Fadila (A Cidade Virtuosa), Kitab al-Musiqa al-Kabir",
                summary: "Conhecido na tradição árabe como 'O Segundo Mestre' (depois de Aristóteles) e precursor direto de Ibn Sina. Articulou a filosofia política espacial na obra 'A Cidade Virtuosa', distinguindo as sociedades baseadas na cooperação racional daquelas fundadas na dominação militar (Madina al-Taghallub).",
                deepDive: `<h4>Al-Farabi (872–950): A Geografia Política da 'Cidade Virtuosa' vs. 'Cidade da Dominação'</h4>
                <p>Vivendo entre Bagdá, Alepo e Damasco no auge do renascimento filosófico árabe do século X, <strong>Abu Nasr al-Farabi</strong> preservou e expandiu a lógica aristotélica e a filosofia política platônica. Em sua obra-prima <em>A Cidade Virtuosa</em>, ele classifica os espaços urbanos e políticos: em oposição à <em>Madina al-Fadila</em> (onde os habitantes cooperam para o florescimento intelectual e humano), ele analisa criticamente a <strong>Madina al-Taghallub (Cidade da Subjugação/Conquista Militar)</strong> e a <strong>Madina al-Nadhala (Cidade da Plutocracia/Acumulação de Riqueza)</strong>.</p>`,
                fullTextUrl: "https://plato.stanford.edu/entries/al-farabi/"
            },
            {
                id: "said",
                category: "literatura",
                name: "Edward W. Said (1935–2003)",
                arabic: "إدوارد سعيد",
                era: "Filosofia Crítica, Geografia Imaginativa e Pós-Colonialismo",
                works: "Orientalismo (1978), A Questão da Palestina (1979), Cultura e Imperialismo (1993), Fora do Lugar (1999)",
                summary: "Nascido em Jerusalém, Said formulou o conceito de 'Geografia Imaginativa': a produção discursiva, cartográfica e literária do 'Oriente' pelas potências coloniais para legitimar a apropriação material do território. Defendeu a leitura 'contrapontística' da história e a luta pela 'Permissão para Narrar'.",
                deepDive: `<h4>Edward Said (1935–2003): Geografia Imaginativa, Orientalismo e Espaço</h4>
                <p>Para estudantes de Geografia e Literatura Árabe, <strong>Edward Said</strong> é o elo teórico fundamental. Tanto em <em>Orientalismo</em> (1978) quanto em <em>Cultura e Imperialismo</em> (1993), Said demonstra que <strong>o imperialismo é, antes de tudo, um ato de violência geográfica</strong>: <em>'Assim como nenhum de nós está fora ou além da geografia, nenhum de nós está completamente livre da luta pela geografia. Essa luta é complexa e interessante porque não se faz apenas com soldados e canhões, mas também com ideias, formas, imagens e imaginários'</em>.</p>`,
                fullTextUrl: "https://search.worldcat.org/search?q=Orientalismo+Edward+Said"
            },
            {
                id: "darwish",
                category: "literatura",
                name: "Mahmoud Darwish (1941–2008)",
                arabic: "محمود درويش",
                era: "Poética do Espaço, Exílio e Memória (Al-Birwa / Galileia)",
                works: "Folhas de Oliveira (1964), Menos Rosas (1986), Por que deixaste o cavalo só? (1995), Estado de Sítio (2002)",
                summary: "O poeta nacional palestino, nascido na aldeia destruída de Al-Birwa. Sua obra transforma a linguagem poética árabe em uma 'pátria portátil' e em um contra-mapa lírico onde a terra, o trigo, as oliveiras, a chuva de outono e a história antiga da Palestina resistem ao apagamento.",
                deepDive: `<h4>Mahmoud Darwish: 'Sobre esta terra há o que merece a vida'</h4>
                <p>Darwish articulou como ninguém a relação entre espaço geográfico perdido e linguagem poética: no poema que começa com <em>'Sobre esta terra há o que merece a vida'</em>, ele enumera coisas pequenas e concretas do cotidiano (o pão de manhã, a primavera, o começo do amor) e termina lembrando que até a memória assusta quem ocupa a terra. (Poema completo nas antologias traduzidas; ver a ficha de leitura.)</p>`,
                fullTextUrl: "https://www.poetryfoundation.org/poets/mahmoud-darwish"
            },
            {
                id: "kanafani",
                category: "literatura",
                name: "Ghassan Kanafani (1936–1972)",
                arabic: "غسان كنفاني",
                era: "Literatura de Resistência (Adab al-Muqawama) & Marxismo Árabe",
                works: "Homens ao Sol (1962), Literatura de Resistência na Palestina Ocupada (1966), Retorno a Haifa (1969)",
                summary: "Nascido em Acre ('Akka), romancista, crítico literário e intelectual marxista assassinado em Beirute em 1972. Cunhou o conceito de 'Literatura de Resistência' (Adab al-Muqawama) e transformou o deserto sufocante da fronteira (Homens ao Sol) e a casa expropriada (Retorno a Haifa) em alegorias políticas universais.",
                deepDive: `<h4>Ghassan Kanafani: Espaço, Fronteira e Consciência de Classe na Literatura</h4>
                <p>Em <em>Homens ao Sol</em> (<em>Rijal fi al-Shams</em>, 1962), três refugiados palestinos de diferentes gerações (Abu Qais, Assad e Marwan) tentam cruzar clandestinamente a fronteira do Iraque para o Kuwait escondidos dentro de um caminhão-pipa vazio sob o sol escaldante de agosto. O caminhão retido na burocracia da fronteira torna-se a metáfora espacial definitiva da condição palestina sem Estado, culminando no grito final de Abul Khaizuran: <em>'Por que vocês não bateram nas paredes do tanque?!'</em></p>`,
                fullTextUrl: "https://www.palquest.org/en/biography/9801/ghassan-kanafani"
            },
            {
                id: "tuqan",
                category: "literatura",
                name: "Fadwa Tuqan (1917–2003) & Mourid Barghouti (1944–2021)",
                arabic: "فدوى طوقان | مريد البرغوثي",
                era: "Poesia de Nablus e a Geografia dos Checkpoints (Ramallah)",
                works: "Uma Viagem Montanhosa, Uma Viagem Difícil (Tuqan); Eu Vi Ramallah (Barghouti, 1997)",
                summary: "Fadwa Tuqan ('A Poeta da Palestina') uniu a emancipação feminina no espaço doméstico de Nablus à luta contra a ocupação militar após 1967. Mourid Barghouti, em 'Eu Vi Ramallah', criou a mais profunda meditação filosófica árabe sobre o exílio e a deformação do espaço pelos checkpoints.",
                deepDive: `<h4>Fadwa Tuqan e Mourid Barghouti: A Montanha Sitiada e a Ponte</h4>
                <p>Em <em>Eu Vi Ramallah</em> (vencedor da Medalha Naguib Mahfouz de Literatura), <strong>Mourid Barghouti</strong> analisa como o deslocamento forçado altera a própria relação fenomenológica com os lugares: a 'Ponte' sobre o Rio Jordão deixa de ser uma simples estrutura de madeira e ferro para tornar-se um purgatório biopolítico onde a identidade de milhões de pessoas é decidida por um carimbo militar.</p>`,
                fullTextUrl: "https://www.palquest.org/en/biography/9783/fadwa-tuqan"
            },
            {
                id: "habibi_shibli",
                category: "literatura",
                name: "Emile Habibi (1922–1996) & Adania Shibli (1974–)",
                arabic: "إميل حبيبي | عدنية شبلي",
                era: "Sátira de Haifa ('O Pessotimista') e o Deserto do Naqab ('Um Detalhe Menor')",
                works: "Os Episódios Extraordinários do Desaparecimento de Said, o Pessotimista (1974); Um Detalhe Menor (2017)",
                summary: "Emile Habibi usou o humor irônico da tradição árabe clássica (Maqamat) para narrar o absurdo de ser um palestino em Haifa após 1948. Já a escritora contemporânea Adania Shibli, em 'Um Detalhe Menor', reconstrói o espaço do deserto do Naqab em 1949 e a fragmentação da viagem entre zonas A, B e C.",
                deepDive: `<h4>Do 'Pessotimista' de Haifa ao Deserto do Naqab de Adania Shibli</h4>
                <p>No romance <em>Um Detalhe Menor</em> (<em>Tafsil Thanawi</em>, 2017), <strong>Adania Shibli</strong> divide a narrativa em duas partes espaciais: a primeira acompanha uma unidade militar no deserto do Naqab (Negev) em agosto de 1949 demarcando a fronteira sul e apagando a presença beduína; a segunda acompanha uma pesquisadora contemporânea em Ramallah que precisa pedir uma carteira de identidade emprestada para cruzar as zonas cartográficas proibidas em busca dos arquivos daquele crime de 1949.</p>`,
                fullTextUrl: "https://www.newdirectionsbooks.com/books/minor-detail/"
            }
        ];

        // =====================================================================
        // 4. TAROT ACADÊMICO DINÂMICO (40 QUESTÕES PROFUNDA - 4 POR ARCANO)
        // =====================================================================
        let currentTarotRound = 0;
        const TAROT_CARDS_DB = [
            {
                arcano: "ARCANO I",
                title: "Robert Kurz & O Colapso",
                icon: "",
                qPool: [
                    {
                        q: "O que significa a tese do 'Colapso da Modernização' e das 'Populações Supérfluas' de Robert Kurz aplicada à Palestina?",
                        a: "Com a revolução microeletrônica, o capital expulsa trabalho vivo e atinge seu limite interno. Regiões inteiras (como Gaza) não são mais integradas como força de trabalho explorável, mas geridas militarmente como 'humanidade monetariamente supérflua'."
                    },
                    {
                        q: "Por que a Crítica do Valor (Wertkritik) de Kurz rejeita a 'ontologização do trabalho'?",
                        a: "Porque o 'trabalho abstrato' produtor de valor não é uma condição natural eterna da humanidade, mas uma forma social histórica e destrutiva exclusiva da modernidade capitalista (séc. XVIII–XXI)."
                    },
                    {
                        q: "Qual o papel do 'Capital Fictício' e da Economia de Guerra no colapso analisado por Kurz?",
                        a: "Sem substância real de mais-valia devido à automação, o sistema sobrevive via endividamento estatal, especulação financeira e pacotes bilionários destinados ao complexo industrial-militar."
                    },
                    {
                        q: "Qual a diferença entre o imperialismo clássico do séc. XIX e a 'gestão de crise' em Gaza segundo Kurz?",
                        a: "O imperialismo clássico buscava anexar mercados e explorar mão de obra colonial; já o capitalismo tardio em crise promove cercos biométricos e guerras de contenção contra populações descartadas pelo mercado global."
                    }
                ]
            },
            {
                arcano: "ARCANO II",
                title: "István Mészáros",
                icon: "",
                qPool: [
                    {
                        q: "Como o Complexo Industrial-Militar atua na 'Crise Estrutural do Capital' segundo Mészáros?",
                        a: "Através da 'Taxa Decrescente de Utilização' e da Produção Destrutiva: armamentos bilionários são comprados pelo Estado e destruídos imediatamente na guerra, garantindo realização rápida de capital para gigantes como Lockheed Martin e Elbit."
                    },
                    {
                        q: "Em 'Para Além do Capital' (1995), o que diferencia uma crise cíclica de uma 'Crise Estrutural'?",
                        a: "As crises cíclicas afetavam apenas partes do sistema; a crise estrutural (pós-anos 1970) é permanente, global e atinge a própria relação metabólica entre humanidade, trabalho e natureza."
                    },
                    {
                        q: "O que significa dizer que no Complexo Militar o 'consumo coincide com a destruição'?",
                        a: "Ao contrário de bens civis (que demoram anos para se desgastar), um míssil ou bomba guiada realiza seu valor econômico no exato segundo em que explode, gerando encomendas imediatas de reposição."
                    },
                    {
                        q: "Como os fundos públicos dos EUA (FMF) sustentam a acumulação analisada por Mészáros no Oriente Médio?",
                        a: "O Estado transfere bilhões de dólares de impostos públicos diretamente para corporações bélicas privadas sob a forma de auxílio militar vinculado à compra obrigatória de armas."
                    }
                ]
            },
            {
                arcano: "ARCANO III",
                title: "Ibn Sina (Avicena)",
                icon: "",
                qPool: [
                    {
                        q: "Qual a importância histórica de Ibn Sina (Séc. X–XI) na Falsafa árabe e qual seu grande argumento ontológico?",
                        a: "Representa o auge do racionalismo árabe clássico (antes do retranqueamento pós-séc. XII). Distinguiu Essência (Mahiyya) de Existência (Wujud) e criou o experimento mental do 'Homem Voador' sobre a autoconsciência."
                    },
                    {
                        q: "Como funciona o experimento mental do 'Homem Voador' (Al-Insan al-Mu'allaq) de Ibn Sina?",
                        a: "Um ser humano suspenso no vazio, sem visão e sem tato sensorial dos próprios membros, ainda assim sabe imediatamente que seu 'Eu' consciente existe — seis séculos antes do Cogito de Descartes."
                    },
                    {
                        q: "Qual a diferença entre 'Essência' (Mahiyya) e 'Existência' (Wujud) na metafísica do Kitab al-Shifa?",
                        a: "Saber o que uma coisa é (sua definição/essência) não implica que ela exista na realidade física. Todo ente do mundo é contingente (Mumkin al-Wujud) e recebe a existência de fora."
                    },
                    {
                        q: "Qual foi o impacto científico d'O Cânone da Medicina (Al-Qanun fi al-Tibb) de Ibn Sina?",
                        a: "Sistematizou o método experimental clínico, o estudo do contágio pela água e pelo ar e a farmacologia racional, sendo usado nas universidades árabes e europeias até o século XVII."
                    }
                ]
            },
            {
                arcano: "ARCANO IV",
                title: "Ibn Khaldun (Sem Anacronismo)",
                icon: "",
                qPool: [
                    {
                        q: "Por que NÃO se deve ontologizar o trabalho nem projetar 'valor-trabalho/capital' em Ibn Khaldun (Séc. XIV)?",
                        a: "Porque 'capital', 'lucro capitalista' e 'valor-trabalho' são categorias históricas exclusivas da modernidade capitalista (séc. XVIII/XIX). No séc. XIV, Ibn Khaldun analisava ofícios artesanais (Sina'a) e subsistência (Kasb) numa sociedade pré-capitalista."
                    },
                    {
                        q: "O que é a dialética espacial entre 'Badawa' e 'Hadara' na Muqaddimah (1377)?",
                        a: "A oposição dinâmica entre a vida rural/nômade do deserto e montanha (Badawa, marcada pela frugalidade e coesão) e a civilização urbana sedentária (Hadara, marcada pelo artesanato refinado e aparato estatal)."
                    },
                    {
                        q: "O que significa o conceito de 'Asabiyyah em Ibn Khaldun?",
                        a: "Significa coesão social, solidariedade grupal e espírito coletivo que mantém uma comunidade unida no território, mas que tende a se fragmentar após gerações de luxo e centralização urbana."
                    },
                    {
                        q: "Em que contexto intelectual Ibn Khaldun escreve no século XIV em relação à Falsafa clássica?",
                        a: "Escreve séculos após o apogeu racionalista de Ibn Sina e Al-Farabi, num período em que a filosofia pura dera lugar à hegemonia jurídico-teológica, criando então a 'Ciência da Civilização' ('Ilm al-'Umran)."
                    }
                ]
            },
            {
                arcano: "ARCANO V",
                title: "David Harvey",
                icon: "",
                qPool: [
                    {
                        q: "Como opera a 'Acumulação por Espoliação' na Área C da Cisjordânia?",
                        a: "Pelo cercamento militar de 60% do território (Acordo de Oslo II): confisco de terras agrícolas no Vale do Jordão, controle do Aquífero da Montanha, pedreiras e retenção fiscal pelo Protocolo de Paris."
                    },
                    {
                        q: "Qual a relação entre 'Sobreacumulação de Capital' e 'Ajuste Espacial' (Spatial Fix) em Harvey?",
                        a: "Quando o capital acumula excedentes que não encontram lucro, ele precisa expandir fronteiras geográficas, destruir e reconstruir espaços urbanos ou expropriar bens comuns pela força."
                    },
                    {
                        q: "Como a hidropolítica na Cisjordânia exemplifica a privatização dos bens comuns descrita por Harvey?",
                        a: "A Ordem Militar 158 impede palestinos de perfurarem poços no próprio Aquífero da Montanha onde vivem, obrigando-os a comprar sua própria água da companhia israelense Mekorot."
                    },
                    {
                        q: "Por que Harvey afirma que a 'Acumulação Primitiva' de Marx nunca terminou?",
                        a: "Porque a expropriação violenta de terras camponesas, recursos naturais e direitos sociais não foi apenas a etapa inicial do capitalismo, mas um mecanismo contínuo em momentos de crise."
                    }
                ]
            },
            {
                arcano: "ARCANO VI",
                title: "Sara Roy (Harvard)",
                icon: "",
                qPool: [
                    {
                        q: "Qual a diferença entre 'Subdesenvolvimento' e o 'Des-desenvolvimento' (De-development) de Gaza?",
                        a: "O subdesenvolvimento permite crescimento distorcido; já o Des-desenvolvimento (Sara Roy) é o desmantelamento deliberado e sistemático da infraestrutura produtiva, hídrica e comercial para impedir a soberania."
                    },
                    {
                        q: "Como o Protocolo Econômico de Paris (1994) institucionalizou a dependência econômica palestina?",
                        a: "Criou uma união aduaneira unilateral controlada por Israel, negou moeda própria à Palestina e submeteu toda importação, exportação e arrecadação de impostos (Maqasa) ao bloqueio militar."
                    },
                    {
                        q: "Quais são os 3 mecanismos centrais do 'Des-desenvolvimento' identificados por Sara Roy em Gaza?",
                        a: "1) Expropriação de terra e água; 2) Integração assimétrica externa (dependência de insumos e energia); e 3) Desinstitucionalização da indústria e agricultura locais."
                    },
                    {
                        q: "Como o bloqueio naval e energético se conecta ao campo de gás palestino Gaza Marine?",
                        a: "Descoberto em 2000 (licença de 1999) a ~36 km da costa (~1 trilhão de pés cúbicos), o Gaza Marine nunca entrou em produção, mantendo Gaza dependente de energia comprada de fora."
                    }
                ]
            },
            {
                arcano: "ARCANO VII",
                title: "Edward Said",
                icon: "",
                qPool: [
                    {
                        q: "O que é a 'Geografia Imaginativa' em 'Orientalismo' (1978) de Edward Said?",
                        a: "É a construção discursiva, literária e cartográfica do 'Oriente' como espaço vazio, irracional ou atrasado pelas potências imperiais, servindo para legitimar a conquista material do território."
                    },
                    {
                        q: "O que significa a 'Leitura Contrapontística' proposta por Said em 'Cultura e Imperialismo' (1993)?",
                        a: "Ler os arquivos e obras culturais levando em conta simultaneamente a narrativa da metrópole imperial e a história silenciada e resistente dos povos colonizados."
                    },
                    {
                        q: "Por que Edward Said escreveu o ensaio 'Permissão para Narrar' (1984)?",
                        a: "Para denunciar como os palestinos não apenas sofrem a perda física do território no solo, mas têm sua própria narrativa histórica interditada nos meios acadêmicos e midiáticos ocidentais."
                    },
                    {
                        q: "Como as memórias de 'Fora do Lugar' (1999) retratam a Jerusalém natal de Said antes de 1948?",
                        a: "Retratam o bairro árabe de Talbiya em Jerusalém Ocidental como um espaço cosmopolita e integrado que foi abruptamente expropriado e rebatizado durante a Nakba de 1948."
                    }
                ]
            },
            {
                arcano: "ARCANO VIII",
                title: "Darwish & Kanafani",
                icon: "",
                qPool: [
                    {
                        q: "Como a Literatura de Resistência ('Adab al-Muqawama') atua como contra-cartografia?",
                        a: "Em Darwish (Al-Birwa) e Kanafani (Acre/Haifa), a memória poética preserva a toponímia, a ecologia da oliveira e a história social das 418 aldeias despovoadas na Nakba de 1948."
                    },
                    {
                        q: "Qual a alegoria geográfica central de 'Homens ao Sol' (1962), de Ghassan Kanafani?",
                        a: "Três refugiados palestinos morrem sufocados dentro de um caminhão-pipa fechado sob o sol escaldante do deserto na fronteira do Kuwait — símbolo do exílio sem Estado e do silêncio internacional."
                    },
                    {
                        q: "O que representa a aldeia de Al-Birwa na obra poética de Mahmoud Darwish?",
                        a: "Sua aldeia natal na Galileia, demolida em 1948; ao retornar, a família de Darwish foi classificada juridicamente sob o paradoxo de 'Presentes-Ausentes' na própria terra."
                    },
                    {
                        q: "Qual o dilema ético e espacial em 'Retorno a Haifa' (1969), de Kanafani?",
                        a: "Após a guerra de 1967, um casal palestino visita sua casa expropriada em Haifa em 1948, agora habitada por sobreviventes do Holocausto que criaram seu filho deixado para trás, concluindo que 'o ser humano é uma causa'."
                    }
                ]
            },
            {
                arcano: "ARCANO IX",
                title: "Eyal Weizman",
                icon: "",
                qPool: [
                    {
                        q: "O que é a 'Soberania Vertical' (Hollow Land) na Geografia Política da Cisjordânia?",
                        a: "A divisão tridimensional do espaço: os palestinos ficam restritos à superfície fragmentada de enclaves, enquanto a ocupação controla o subsolo (aquíferos), o topo das colinas (assentamentos) e o espaço aéreo."
                    },
                    {
                        q: "Como os assentamentos no topo das montanhas da Cisjordânia funcionam como 'dispositivos ópticos'?",
                        a: "Construídos em círculos concêntricos nas cumeadas de Nablus, Ramallah e Hebron, permitem vigilância visual e militar permanente sobre as cidades e aldeias palestinas nos vales abaixo."
                    },
                    {
                        q: "Como o sistema viário de estradas de desvio (Bypass Roads) fragmenta o espaço palestino?",
                        a: "Através de viadutos, túneis e barreiras que conectam assentamentos diretamente a Tel Aviv e Jerusalém sem passar pelas cidades palestinas, que ficam isoladas em 'ilhas' sob checkpoints."
                    },
                    {
                        q: "Qual a função geográfica real do Muro de Separação na Cisjordânia?",
                        a: "Cerca de 85% do traçado (~712 km planejados) não segue a Linha Verde de 1967 e entra na Cisjordânia, incorporando terras agrícolas e poços do Aquífero Ocidental (dados da OCHA)."
                    }
                ]
            },
            {
                arcano: "ARCANO X",
                title: "El Niño & Falha Metabólica",
                icon: "",
                qPool: [
                    {
                        q: "Como a anomalia térmica climática interage com a 'Falha Metabólica' (Foster/Marx) em Gaza?",
                        a: "O aquecimento de longo prazo do Mediterrâneo Oriental e eventos extremos se somam ao colapso do Aquífero Costeiro (já ~97% impróprio antes de 2023 e agravado pela destruição da infraestrutura hídrica e energética)."
                    },
                    {
                        q: "Por que a temperatura em Jericó e no Mar Morto (-440m) é até 10°C mais quente que em Ramallah (+880m)?",
                        a: "Devido ao gradiente adiabático vertical e à Sombra de Chuva: o ar úmido sobe a cordilheira da Cisjordânia (esfriando e chovendo) e depois desce mais de 1.300 metros na fossa tectônica, comprimindo-se e aquecendo."
                    },
                    {
                        q: "O que forma a 'Ilha de Calor Urbana de Escombros' na Faixa de Gaza?",
                        a: "A perda da maior parte da cobertura arbórea e agrícola e a exposição de milhões de toneladas de escombros e asfalto absorvem radiação solar e elevam a temperatura da superfície."
                    },
                    {
                        q: "Como a Oscilação Sul / El Niño (Niño 3.4) afeta o regime de chuvas no Mediterrâneo Oriental?",
                        a: "De forma indireta e fraca: o El Niño reorganiza a circulação tropical (célula de Walker) e pode alterar trajetórias de tempestades, mas o sinal nas chuvas do Levante varia de evento para evento — não é uma regra fixa."
                    }
                ]
            }
        ];

        // =====================================================================
        // 5. BIBLIOTECA DE 10 OBRAS COM FICHAS ACADÊMICAS COMPLETAS (ABA 6)
        // =====================================================================
        const CITATIONS_LIBRARY_DB = [
            {
                author: "KURZ, Robert",
                title: "O Colapso da Modernização: Da derrocada do socialismo de caserna à crise da economia mundial",
                year: "1992 [1991]",
                abnt: "KURZ, Robert. O colapso da modernização: da derrocada do socialismo de caserna à crise da economia mundial. Tradução de Karen Elsabe Barbosa. Rio de Janeiro: Paz e Terra, 1992. 244 p.",
                apa: "Kurz, R. (1992). O colapso da modernização: Da derrocada do socialismo de caserna à crise da economia mundial. Paz e Terra.",
                excerpt: "«Os perdedores na concorrência mundial da produtividade já não são explorados pelo capital, mas simplesmente expulsos do sistema produtor de mercadorias; tornam-se 'população monetariamente supérflua', entregue à administração militarizada da crise.»",
                extraExcerpts: [
                    "«O trabalho abstrato e o valor não são categorias naturais eternas da vida humana, mas fetiches históricos modernos que atingiram seu limite absoluto com a revolução microeletrônica.»",
                    "«Onde a modernização entra em colapso, o Estado perde sua fachada integradora e converte-se em aparelho de contenção armada e economia de pilhagem.»"
                ],
                context: "Obra fundadora da Crítica do Valor (Wertkritik / Grupo Krisis). Demonstra que o fim da URSS e a devastação do Sul Global não foram a 'vitória' do capitalismo, mas as primeiras etapas do colapso global da substância do valor-trabalho.",
                chapters: "Sumário: conferir na edição (Paz e Terra, 1992, 244 p.). Há resenhas da época em Novos Estudos CEBRAP (1993) e Crítica Marxista n. 1 (1994).",
                application: "Essencial para compreender por que Gaza (com ~45% de desemprego em 2022, segundo o PCBS, e bloqueio total) deixou de ser tratada como reserva de mão de obra e passou a sofrer gestão letal automatizada.",
                url: "https://www.marxists.org/portugues/kurz/1993/06/colapso.htm"
            },
            {
                author: "MÉSZÁROS, István",
                title: "Para Além do Capital: Rumo a uma teoria da transição",
                year: "2002 [1995]",
                abnt: "MÉSZÁROS, István. Para além do capital: rumo a uma teoria da transição. Tradução de Paulo Cezar Castanheira e Sérgio Lessa. São Paulo: Boitempo, 2002. 1102 p.",
                apa: "Mészáros, I. (2002). Para além do capital: Rumo a uma teoria da transição. Boitempo Editorial.",
                excerpt: "«O complexo industrial-militar elimina a distinção entre consumo e destruição: o valor de uso das mercadorias bélicas realiza-se no próprio ato de sua obliteração física, superando artificialmente a crise da taxa decrescente de utilização.»",
                extraExcerpts: [
                    "«A crise estrutural do capital não se restringe mais à esfera financeira ou comercial, mas afeta a totalidade do sistema sociometabólico e ameaça a própria sobrevivência humana.»"
                ],
                context: "Magnum opus do filósofo húngaro (discípulo de Lukács). Analisa a ativação dos 'limites absolutos' do capital a partir da década de 1970 e a transição da produção produtiva para a produção destrutiva.",
                chapters: "Inclui os capítulos sobre a 'taxa de utilização decrescente' e a produção destrutiva (caps. 15–16) — conferir parte e páginas na edição Boitempo.",
                application: "Ajuda a ler o crescimento recorde das carteiras de encomendas da indústria bélica (ex.: Elbit Systems, US$ 33 bi em 2026) durante a guerra em Gaza: a destruição exige reposição contínua financiada pelo Estado.",
                url: "https://www.marxists.org/portugues/meszaros/index.htm"
            },
            {
                author: "IBN SINA (Avicena)",
                title: "Kitab al-Shifa (O Livro da Cura — Al-Ilahiyyat / Metafísica & Psicologia)",
                year: "c. 1027 [Ed. 2005]",
                abnt: "IBN SINA (AVICENA). The Metaphysics of The Healing (Al-Shifa: Al-Ilahiyyat). Parallel English-Arabic text translated by Michael E. Marmura. Provo: Brigham Young University Press, 2005.",
                apa: "Ibn Sina. (2005). The Metaphysics of The Healing (M. E. Marmura, Trans.). Brigham Young University Press.",
                excerpt: "«A essência (Mahiyya) da equinidade é apenas a equinidade em si mesma; por si só, ela não é nem una nem múltipla, nem existente na realidade sensível nem na alma... A existência (Wujud) advém a ela extrinsecamente nos entes contingentes.» (Al-Ilahiyyat, Livro V, Cap. 1)",
                extraExcerpts: [
                    "«Imagine que um de nós foi criado de súbito e perfeito, mas com a visão velada para as coisas externas, flutuando no ar vazio sem sentir o toque de seus membros: ele afirmaria sem hesitar a existência de seu próprio Eu (Dhat).» (Livro da Alma / Al-Nafs, I.1 — Argumento do Homem Voador)"
                ],
                context: "Ápice da Falsafa racionalista árabe-persa nos séculos X–XI, antes do retranqueamento ortodoxo pós-século XII. Fundou a ontologia da contingência e a medicina clínica experimental.",
                chapters: "Lógica (Al-Mantiq) | Física e Ciências Naturais (Al-Tabi'iyyat, incluindo O Livro da Alma) | Matemática | Metafísica (Al-Ilahiyyat, Livros I a X).",
                application: "Desconstrói o eurocentrismo filosófico orientalista (denunciado por Said), provando que o racionalismo científico e a filosofia da consciência floresceram no Oriente Médio séculos antes do Renascimento europeu.",
                url: "https://plato.stanford.edu/entries/ibn-sina/"
            },
            {
                author: "IBN KHALDUN",
                title: "Al-Muqaddimah (Os Prolegômenos à História Universal — Leitura Sem Anacronismo)",
                year: "1377 [Ed. 1958]",
                abnt: "IBN KHALDUN. Os Prolegômenos ou Filosofia Social (Al-Muqaddimah). Tradução integral do árabe de José Khoury e Angelina Bierrenbach Khoury. São Paulo: Instituto Brasileiro de Filosofia e Ciência Raimundo Lúlio, 1958. 3 v.",
                apa: "Ibn Khaldun. (1967). The Muqaddimah: An Introduction to History (F. Rosenthal, Trans.). Princeton University Press.",
                excerpt: "«Sabe que as diferenças que se observam nos costumes e nas instituições dos diversos povos dependem da maneira pela qual cada um deles provê a sua subsistência (Ma'ash) no espaço geográfico em que habita: uns vivem na campanha e no deserto (Badawa), outros nas cidades sedentárias (Hadara) onde florescem os ofícios (Sina'a).» (Cap. II e Cap. V)",
                extraExcerpts: [
                    "«A coesão social ('Asabiyyah) é o vínculo de solidariedade mútua que permite a defesa do território e a fundação da vida coletiva.» (Cap. II)"
                ],
                context: "Escrita em 1377, quando a Falsafa clássica já dera lugar à hegemonia jurídica malikita. Funda a Ciência da Civilização ('Ilm al-'Umran). Exige rigor metodológico para não projetar conceitos capitalistas modernos (séc. XVIII/XIX) sobre o século XIV.",
                chapters: "Cap. I: A Geografia Física da Terra e os 7 Climas | Cap. II: Civilização Beduína/Rural (Badawa) e 'Asabiyyah | Cap. III: Dinastias e Estado | Cap. IV: Cidades (Hadara) | Cap. V: Meios de Subsistência (Ma'ash) e Ofícios Artesanais (Sina'a) | Cap. VI: As Ciências.",
                application: "Fundamental para a geografia histórica do mundo árabe e para exercitar a crítica contra o anacronismo e contra a ontologização do trabalho nas ciências humanas.",
                url: "https://archive.org/details/TheMuqaddimahAnIntroductionToHistoryIbnKhaldun"
            },
            {
                author: "SAID, Edward W.",
                title: "Orientalismo: O Oriente como invenção do Ocidente / A Questão da Palestina",
                year: "2007 [1978]",
                abnt: "SAID, Edward W. Orientalismo: o Oriente como invenção do Ocidente. Tradução de Rosaura Eichenberg. São Paulo: Companhia das Letras, 2007. 528 p.",
                apa: "Said, E. W. (2007). Orientalismo: O Oriente como invenção do Ocidente. Companhia das Letras.",
                excerpt: "«A geografia imaginativa legitima um vocabulário e um universo representacional através dos quais o Oriente é esvaziado de sua historicidade própria para ser administrado, mapeado e remodelado pelo poder imperial.» (Cap. 1, Seção II: 'Geografia Imaginativa e suas Representações')",
                extraExcerpts: [
                    "«A luta pela geografia não se faz apenas com soldados e canhões, mas também com ideias, formas, imagens e imaginários cartográficos.» (Cultura e Imperialismo, Cap. 1)"
                ],
                context: "Nascido em Jerusalém (1935), Said demonstra como a filologia, a literatura e a cartografia europeias e norte-americanas fabricaram o 'Oriente' como objeto passivo de intervenção colonial.",
                chapters: "Cap. 1: O Escopo do Orientalismo (Geografia Imaginativa) | Cap. 2: Estruturas e Reestruturações Orientalistas | Cap. 3: O Orientalismo Agora (Hegemonia Anglo-Americana no Oriente Médio).",
                application: "Explica a desumanização midiática dos palestinos, o apagamento toponímico das aldeias árabes no mapa e a luta pela 'Permissão para Narrar'.",
                url: "https://search.worldcat.org/search?q=Orientalismo+Edward+Said"
            },
            {
                author: "HARVEY, David",
                title: "O Novo Imperialismo (Acumulação por Espoliação)",
                year: "2004 [2003]",
                abnt: "HARVEY, David. O novo imperialismo. Tradução de Adail Sobral e Maria Stela Gonçalves. São Paulo: Edições Loyola, 2004. 208 p.",
                apa: "Harvey, D. (2004). O novo imperialismo. Edições Loyola.",
                excerpt: "«A acumulação por espoliação compreende a mercantilização e privatização da terra, a expulsão forçada de populações camponesas, a conversão de direitos comuns sobre a água e o território em direitos exclusivos de propriedade e a supressão de formas autóctones de produção.» (cap. 4)",
                extraExcerpts: [
                    "«A lógica territorial do poder estatal e militar entrelaça-se com a lógica capitalista da acumulação para abrir novos espaços de valorização através da força extra-econômica.» (Cap. 2)"
                ],
                context: "Principal obra de geografia econômica marxista contemporânea. Atualiza o conceito de 'acumulação primitiva' de Marx e de imperialismo de Rosa Luxemburgo para o século XXI.",
                chapters: "Cap. 1: Tudo gira em torno do petróleo | Cap. 2: Como cresceu o poder americano | Cap. 3: A servidão do capital (ajuste espacial) | Cap. 4: Acumulação via espoliação | Cap. 5: Do consentimento à coerção — títulos traduzidos livremente do original; conferir na edição.",
                application: "Descreve exatamente o que ocorre na Área C (60% da Cisjordânia) e na Bacia do Levante: cercamento de terras agrícolas no Vale do Jordão, monopólio do Aquífero da Montanha e bloqueio ao gás de Gaza.",
                url: "https://archive.org/details/novoimperialismo0000harv"
            },
            {
                author: "ROY, Sara",
                title: "The Gaza Strip: The Political Economy of De-development",
                year: "2016 [1995]",
                abnt: "ROY, Sara. The Gaza Strip: the political economy of de-development. 3. ed. ampl. Washington, D.C.: Institute for Palestine Studies, 2016.",
                apa: "Roy, S. (2016). The Gaza Strip: The Political Economy of De-development (3rd ed.). Institute for Palestine Studies.",
                excerpt: "«O des-desenvolvimento (de-development) é a privação sistemática da economia nativa de sua capacidade e potencial de transformação estrutural racional, impedindo que instituições econômicas e infraestruturas autônomas possam emergir.»",
                extraExcerpts: [
                    "«Diferente do subdesenvolvimento, o des-desenvolvimento em Gaza tem como objetivo político transformar uma sociedade produtiva em uma população dependente de ajuda humanitária internacional.»"
                ],
                context: "Pesquisa de campo monumental realizada na Universidade de Harvard. É a maior referência acadêmica mundial sobre a economia política da Faixa de Gaza desde 1967 até o bloqueio contemporâneo.",
                chapters: "Sumário: conferir na 3ª edição (IPS, 2016), que acrescenta uma introdução sobre o período do bloqueio.",
                application: "Fornece todos os dados empíricos sobre a destruição da citricultura, da pesca, das indústrias locais e do sistema hídrico de Gaza.",
                url: "https://www.palestine-studies.org/en/books/gaza-strip-political-economy-de-development-0"
            },
            {
                author: "DARWISH, Mahmoud",
                title: "A Terra Nos É Estreita e Outros Poemas",
                year: "2012",
                abnt: "DARWISH, Mahmoud. A terra nos é estreita e outros poemas. Tradução de Paulo Daniel Farah. São Paulo: Bibliaspa, 2012.",
                apa: "Darwish, M. (2012). A terra nos é estreita e outros poemas (P. D. Farah, Trad.). Bibliaspa.",
                excerpt: "«Para onde iremos depois das últimas fronteiras?» O poema que dá nome à antologia descreve um povo encurralado, sem lugar para onde ir, e pergunta o que vem depois do último limite.",
                extraExcerpts: [
                    "«Sobre esta terra há o que merece a vida»: o poema lista pequenas coisas do cotidiano que justificam viver e resistir.",
                    "«Registra! Eu sou árabe.» (Carteira de Identidade, 1964): diante do funcionário que preenche sua ficha, o narrador transforma o registro burocrático em afirmação de identidade e denuncia a perda das terras da família."
                ],
                context: "Antologia traduzida do árabe por Paulo Daniel Farah (Bibliaspa, 2012). Outras edições brasileiras: 'Onze astros' (trad. Michel Sleiman, Tabla) e 'Diário da tristeza comum' (trad. Safa Jubran, Tabla). Percorre a poética geográfica de Darwish, da aldeia natal destruída (Al-Birwa) ao exílio.",
                chapters: "Seleção de poemas de diferentes fases — conferir o sumário e a grafia do nome do autor na edição.",
                application: "Demonstra como a literatura árabe contemporânea funciona como uma 'cartografia da memória' que preserva a paisagem, a flora (oliveiras, trigo, tomilho/za'atar) e a história palestina contra o apagamento espacial.",
                url: "https://www.poetryfoundation.org/poets/mahmoud-darwish"
            },
            {
                author: "KANAFANI, Ghassan",
                title: "Homens ao Sol (1963) & Retorno a Haifa (1969)",
                year: "2023 [1963]",
                abnt: "KANAFANI, Ghassan. Homens ao sol. Tradução de Safa Jubran. São Paulo: Tabla, 2023. 104 p.",
                apa: "Kanafani, G. (2023). Homens ao sol (S. Jubran, Trad.). Tabla.",
                excerpt: "«Você sabe o que é a pátria, Safiyya?» (Retorno a Haifa, 1969): Said responde à própria pergunta dizendo que pátria é impedir que aquela perda se repita, e o romance termina com a ideia de que o ser humano é, afinal, uma causa.",
                extraExcerpts: [
                    "«Por que vocês não bateram nas paredes do tanque?» (final de Homens ao Sol, 1963): o grito do motorista ecoa no deserto e vira pergunta sobre o silêncio dos refugiados."
                ],
                context: "Obras-primas do criador do conceito de 'Literatura de Resistência na Palestina Ocupada' (Adab al-Muqawama, 1966). Nascido em Acre ('Akka) em 1936, Kanafani renovou a narrativa árabe moderna com técnicas polifônicas e crítica social marxista.",
                chapters: "Homens ao sol (Tabla, 2023): Abu Qais | Asaad | Marwan | O acordo | O caminho | Sol e sombra | O túmulo. 'Retorno a Haifa', 'Umm Saad' e 'O que lhes restou' também saíram pela Tabla.",
                application: "Analisa a transformação material do camponês palestino expropriado em refugiado sem documentos submetido a fronteiras militarizadas e à exploração econômica no Golfo.",
                url: "https://www.palquest.org/en/biography/9801/ghassan-kanafani"
            },
            {
                author: "LOEWENSTEIN, Antony; WEIZMAN, Eyal",
                title: "Laboratório Palestina (2024) & Hollow Land: Israel's Architecture of Occupation (2007)",
                year: "2024 [2023] / 2007",
                abnt: "LOEWENSTEIN, Antony. Laboratório Palestina. São Paulo: Elefante, 2024. [conferir subtítulo e tradutor na ficha catalográfica] | WEIZMAN, Eyal. Hollow land: Israel's architecture of occupation. London: Verso, 2007.",
                apa: "Loewenstein, A. (2024). Laboratório Palestina. Elefante. / Weizman, E. (2007). Hollow land: Israel's architecture of occupation. Verso.",
                excerpt: "«Drones armados, softwares de espionagem como o Pegasus, reconhecimento facial biométrico nos checkpoints e sistemas de IA letal são testados sobre os territórios ocupados e comercializados globalmente sob o selo 'testado em combate'.»",
                extraExcerpts: [
                    "«Na Cisjordânia e em Gaza, o espaço geográfico foi partido em soberania vertical: o subsolo hídrico, a superfície fragmentada por muros e o espaço aéreo saturado de sensores.» (Eyal Weizman, Hollow Land)"
                ],
                context: "Articula a arquitetura forense espacial (Eyal Weizman, fundador da Forensic Architecture) com a investigação econômica global sobre o mercado de vigilância e Inteligência Artificial militar (Loewenstein).",
                chapters: "Sumário: conferir na edição brasileira (original: The Palestine Laboratory, Verso, 2023).",
                application: "Conecta a microgeografia dos checkpoints e corredores em Gaza/Cisjordânia à acumulação global das Big Techs (Projeto Nimbus: Google/Amazon, Palantir) e da indústria bélica (Elbit Systems).",
                url: "https://editoraelefante.com.br/"
            }
        ];

        // v9: grau de verificação de cada referência bibliográfica
        const REF_STATUS = {
            'KURZ, Robert': 'ok', 'MÉSZÁROS, István': 'ok', 'IBN SINA (Avicena)': 'ok', 'IBN KHALDUN': 'ok',
            'SAID, Edward W.': 'ok', 'HARVEY, David': 'ok', 'ROY, Sara': 'ok', 'KANAFANI, Ghassan': 'ok',
            'DARWISH, Mahmoud': 'partial', 'LOEWENSTEIN, Antony; WEIZMAN, Eyal': 'partial'
        };
        CITATIONS_LIBRARY_DB.forEach(c => { if (!c.refStatus) c.refStatus = REF_STATUS[c.author] || 'auto'; });
        function refBadge(c) {
            if (c.refStatus === 'ok') return '<span class="data-badge db-real">edição conferida (autor, tradutor, editora, ano)</span>';
            if (c.refStatus === 'partial') return '<span class="data-badge db-verify">edição localizada — conferir subtítulo, tradutor ou grafia na ficha catalográfica</span>';
            return '<span class="data-badge db-ref">metadados automáticos — conferir a edição que você leu</span>';
        }

