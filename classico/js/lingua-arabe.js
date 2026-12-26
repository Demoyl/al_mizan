// Al-Mizan: aba Língua árabe.
// Parte 10 de 18. As partes carregam em ordem pelo index.html e dividem as mesmas variáveis globais.
        // ================= dados da aba Língua árabe (3.0.0) =================
        // c: letra · n: nome em árabe · t: nome transliterado · r: valor de transliteração
        // s: como soa · nc: não se liga à letra seguinte · sun: letra solar · ab: valor abjad
        // w: palavra-exemplo [árabe vocalizado, transliteração, tradução]
        const AR_LETTERS = [
            { c: 'ا', n: 'أَلِف', t: 'alif', r: 'ā / ʾ', s: 'Não tem som próprio: alonga o "a" (ā) ou serve de apoio para a hamza (ʾ), a pequena parada de glote.', nc: 1, ab: 1, w: ['أَرْض', 'arḍ', 'terra'] },
            { c: 'ب', n: 'بَاء', t: 'bāʾ', r: 'b', s: 'Como o "b" de "bola".', ab: 2, w: ['بَيْت', 'bayt', 'casa'] },
            { c: 'ت', n: 'تَاء', t: 'tāʾ', r: 't', s: 'Como o "t" de "tatu", sem chiar.', sun: 1, ab: 400, w: ['تِين', 'tīn', 'figo'] },
            { c: 'ث', n: 'ثَاء', t: 'thāʾ', r: 'th', s: 'Como o "th" do inglês "think": a língua entre os dentes.', sun: 1, ab: 500, w: ['ثَوْرَة', 'thawra', 'revolução'] },
            { c: 'ج', n: 'جِيم', t: 'jīm', r: 'j', s: 'Como "dj" (no Levante soa "j" de "já"; no Egito, "g" de "gato").', ab: 3, w: ['جَبَل', 'jabal', 'montanha'] },
            { c: 'ح', n: 'حَاء', t: 'ḥāʾ', r: 'ḥ', s: 'Um "h" forte e soprado, do meio da garganta, como quem embaça um vidro.', ab: 8, w: ['حُرِّيَّة', 'ḥurriyya', 'liberdade'] },
            { c: 'خ', n: 'خَاء', t: 'khāʾ', r: 'kh', s: 'Como o "rr" carioca de "carro" ou o "j" espanhol de "jota".', ab: 600, w: ['خُبْز', 'khubz', 'pão'] },
            { c: 'د', n: 'دَال', t: 'dāl', r: 'd', s: 'Como o "d" de "dado", sem chiar.', nc: 1, sun: 1, ab: 4, w: ['دَار', 'dār', 'casa, morada'] },
            { c: 'ذ', n: 'ذَال', t: 'dhāl', r: 'dh', s: 'Como o "th" do inglês "this": um "d" com a língua entre os dentes.', nc: 1, sun: 1, ab: 700, w: ['ذَاكِرَة', 'dhākira', 'memória'] },
            { c: 'ر', n: 'رَاء', t: 'rāʾ', r: 'r', s: 'Vibrante, como o "r" de "caro" (às vezes rolado, como em espanhol).', nc: 1, sun: 1, ab: 200, w: ['رُمَّان', 'rummān', 'romã'] },
            { c: 'ز', n: 'زَاي', t: 'zāy', r: 'z', s: 'Como o "z" de "zebra".', nc: 1, sun: 1, ab: 7, w: ['زَيْتُون', 'zaytūn', 'oliveira, azeitonas'] },
            { c: 'س', n: 'سِين', t: 'sīn', r: 's', s: 'Como o "s" de "sal".', sun: 1, ab: 60, w: ['سَلَام', 'salām', 'paz'] },
            { c: 'ش', n: 'شِين', t: 'shīn', r: 'sh', s: 'Como o "x" de "xícara".', sun: 1, ab: 300, w: ['شَمْس', 'shams', 'sol'] },
            { c: 'ص', n: 'صَاد', t: 'ṣād', r: 'ṣ', s: '"S" enfático: a língua recua e a boca fica mais funda; as vogais ao lado escurecem.', sun: 1, ab: 90, w: ['صُمُود', 'ṣumūd', 'firmeza, resistência'] },
            { c: 'ض', n: 'ضَاد', t: 'ḍād', r: 'ḍ', s: '"D" enfático. É tão próprio do árabe que a língua é chamada "a língua do ḍād".', sun: 1, ab: 800, w: ['ضَوْء', 'ḍawʾ', 'luz'] },
            { c: 'ط', n: 'طَاء', t: 'ṭāʾ', r: 'ṭ', s: '"T" enfático, com a boca mais funda.', sun: 1, ab: 9, w: ['طَرِيق', 'ṭarīq', 'caminho'] },
            { c: 'ظ', n: 'ظَاء', t: 'ẓāʾ', r: 'ẓ', s: 'O "dh" enfático (em muitos dialetos vira um "z" enfático).', sun: 1, ab: 900, w: ['ظِلّ', 'ẓill', 'sombra'] },
            { c: 'ع', n: 'عَيْن', t: 'ʿayn', r: 'ʿ', s: 'Não existe em português: uma contração do fundo da garganta, como um "a" apertado.', ab: 70, w: ['عَيْن', 'ʿayn', 'olho; nascente'] },
            { c: 'غ', n: 'غَيْن', t: 'ghayn', r: 'gh', s: 'Como o "r" francês de "Paris", gargarejado.', ab: 1000, w: ['غَزَّة', 'ghazza', 'Gaza'] },
            { c: 'ف', n: 'فَاء', t: 'fāʾ', r: 'f', s: 'Como o "f" de "faca".', ab: 80, w: ['فِلَسْطِين', 'filasṭīn', 'Palestina'] },
            { c: 'ق', n: 'قَاف', t: 'qāf', r: 'q', s: 'Um "k" feito bem no fundo da boca. Na fala de cidade da Palestina muitas vezes vira uma parada de glote.', ab: 100, w: ['قُدْس', 'quds', 'santidade (al-Quds, Jerusalém)'] },
            { c: 'ك', n: 'كَاف', t: 'kāf', r: 'k', s: 'Como o "k" de "kiwi".', ab: 20, w: ['كِتَاب', 'kitāb', 'livro'] },
            { c: 'ل', n: 'لَام', t: 'lām', r: 'l', s: 'Como o "l" de "lua" (nunca vira "u" no fim da sílaba).', sun: 1, ab: 30, w: ['لَيْمُون', 'laymūn', 'limão'] },
            { c: 'م', n: 'مِيم', t: 'mīm', r: 'm', s: 'Como o "m" de "mão".', ab: 40, w: ['مَاء', 'māʾ', 'água'] },
            { c: 'ن', n: 'نُون', t: 'nūn', r: 'n', s: 'Como o "n" de "nó".', sun: 1, ab: 50, w: ['نَخْلَة', 'nakhla', 'tamareira'] },
            { c: 'ه', n: 'هَاء', t: 'hāʾ', r: 'h', s: 'Um "h" leve e aspirado, como no inglês "house".', ab: 5, w: ['هُوِيَّة', 'huwiyya', 'identidade'] },
            { c: 'و', n: 'وَاو', t: 'wāw', r: 'w / ū', s: 'O "u" de "quase" ou o "w" de "Wilson", como consoante (nunca com som de v); como vogal, alonga o "u" (ū).', nc: 1, ab: 6, w: ['وَطَن', 'waṭan', 'pátria'] },
            { c: 'ي', n: 'يَاء', t: 'yāʾ', r: 'y / ī', s: '"I" de "iate" como consoante; como vogal, alonga o "i" (ī).', ab: 10, w: ['يَافَا', 'yāfā', 'Jaffa'] }
        ];
        // famílias pelo esqueleto (rasm): os pontos (iʿjām) distinguem letras de mesmo traço
        const AR_FAMILIES = [
            ['ا', 'o traço vertical'], ['ب ت ث', 'o barco: 1 ponto embaixo, 2 em cima, 3 em cima'], ['ج ح خ', 'o gancho'], ['د ذ', 'o cotovelo'],
            ['ر ز', 'a curva que desce'], ['س ش', 'os três dentes'], ['ص ض', 'o laço deitado'], ['ط ظ', 'o laço com haste'],
            ['ع غ', 'a boca aberta'], ['ف ق', 'a cabeça redonda'], ['ك', 'a letra com chapéu'], ['ل', 'o anzol alto'], ['م', 'a bolinha que desce'],
            ['ن', 'a tigela com ponto'], ['ه', 'a letra que muda de cara'], ['و', 'a vírgula grande'], ['ي', 'o rabo com dois pontos']
        ];
        // letras que só se ligam à anterior (direita), nunca à seguinte
        const AR_RIGHT_ONLY = new Set(['ا', 'أ', 'إ', 'آ', 'ٱ', 'د', 'ذ', 'ر', 'ز', 'و', 'ؤ', 'ة', 'ى']);
        const AR_EXTRA = {
            'أ': ['alif com hamza em cima', 'ʾa', 1], 'إ': ['alif com hamza embaixo', 'ʾi', 1], 'آ': ['alif madda', 'ʾā', 1],
            'ة': ['tāʾ marbūṭa (o "a" final de muitos femininos)', 'a/t', 5], 'ى': ['alif maqṣūra (ā no fim da palavra)', 'ā', 10],
            'ء': ['hamza sozinha (parada de glote)', 'ʾ', 1], 'ئ': ['hamza sobre o dente do yāʾ', 'ʾ', 10], 'ؤ': ['hamza sobre o wāw', 'ʾ', 6]
        };
        const AR_DIACRITICS = /[ً-ٰٟۖ-ۭ]/;

        // raízes: três consoantes, um campo de sentido. Os padrões (awzān) usam ف ع ل como molde.
        // m: posições das letras da raiz na palavra sem vogais, quando o cálculo automático não basta
        const AR_ROOTS = [
            { r: 'ن ك ب', k: 'desastre', g: 'desviar, golpear; o ombro', d: 'A raiz da Nakba fala de algo que tira do rumo e fere.', w: [
                ['نَكْبَة', 'nakba', 'catástrofe (1948)', 'فَعْلَة'], ['مَنْكُوب', 'mankūb', 'atingido por desastre', 'مَفْعُول'], ['مَنْكِب', 'mankib', 'ombro', 'مَفْعِل']] },
            { r: 'ص م د', k: 'firmeza', g: 'manter-se de pé, permanecer', d: 'Ṣumūd é ficar na terra apesar de tudo. A mesma raiz dá aṣ-Ṣamad, um dos nomes de Deus, que se traduz por "o Eterno" ou "o Absoluto": o sentido é discutido.', w: [
                ['صُمُود', 'ṣumūd', 'firmeza, permanência', 'فُعُول'], ['صَامِد', 'ṣāmid', 'quem resiste e fica', 'فَاعِل'], ['الصَّمَد', 'aṣ-ṣamad', 'o Eterno, o Absoluto (nome de Deus)', '']] },
            { r: 'ن ف ض', k: 'sacudir', g: 'sacudir a poeira', d: 'Intifāḍa é literalmente "sacudir-se": como quem se livra de algo que pesa.', w: [
                ['اِنْتِفَاضَة', 'intifāḍa', 'levante (1987, 2000)', 'اِفْتِعَالَة'], ['نَفَضَ', 'nafaḍa', 'ele sacudiu', 'فَعَلَ'], ['نَفْض', 'nafḍ', 'o sacudir', 'فَعْل']] },
            { r: 'ع و د', k: 'retorno', g: 'voltar, repetir', d: 'O direito de retorno (ḥaqq al-ʿawda) e a palavra "festa" (ʿīd, o dia que volta todo ano) são da mesma família.', w: [
                ['عَوْدَة', 'ʿawda', 'retorno', 'فَعْلَة'], ['عَادَ', 'ʿāda', 'ele voltou', ''], ['عِيد', 'ʿīd', 'festa', ''], ['عَادَة', 'ʿāda', 'costume, hábito', '']] },
            { r: 'و ط ن', k: 'pátria', g: 'morar, fixar-se', d: 'A mesma raiz dá "pátria" e "colônia de assentamento": a palavra para a terra e a palavra para quem a ocupa.', w: [
                ['وَطَن', 'waṭan', 'pátria', 'فَعَل'], ['مُوَاطِن', 'muwāṭin', 'cidadão', 'مُفَاعِل'], ['مُسْتَوْطَنَة', 'mustawṭana', 'colônia de assentamento', 'مُسْتَفْعَلَة'], ['اِسْتِيطَان', 'istīṭān', 'colonização por assentamento', 'اِسْتِفْعَال']] },
            { r: 'ح ل ل', k: 'desatar', g: 'desatar; instalar-se num lugar', d: 'Uma raiz de duas faces: "solução" e "ocupação". Iḥtilāl é instalar-se num lugar que não é seu.', w: [
                ['اِحْتِلَال', 'iḥtilāl', 'ocupação militar', 'اِفْتِعَال'], ['حَلّ', 'ḥall', 'solução', ''], ['مَحَلّ', 'maḥall', 'lugar; loja', ''], ['حَلَال', 'ḥalāl', 'lícito', 'فَعَال']] },
            { r: 'خ ي م', k: 'tenda', g: 'armar tenda, acampar', d: 'Mukhayyam, "lugar de tendas", é a palavra para os campos de refugiados, mesmo depois que as tendas viraram concreto.', w: [
                ['خَيْمَة', 'khayma', 'tenda', 'فَعْلَة'], ['مُخَيَّم', 'mukhayyam', 'campo de refugiados', 'مُفَعَّل']] },
            { r: 'غ ر ب', k: 'oeste', g: 'partir, pôr-se (o sol)', d: 'O poente, o estrangeiro e o exílio: ghurba é viver longe da própria terra. A saudade que vem junto tem outra palavra, ḥanīn.', w: [
                ['غُرْبَة', 'ghurba', 'exílio, vida longe da terra', 'فُعْلَة'], ['غَرِيب', 'gharīb', 'estranho, estrangeiro', 'فَعِيل'], ['غَرْب', 'gharb', 'oeste', 'فَعْل'], ['مَغْرِب', 'maghrib', 'poente; Marrocos', 'مَفْعِل']] },
            { r: 'ق و م', k: 'valor', g: 'levantar-se, ficar de pé', d: 'Qīma (valor) e muqāwama (resistência) vêm de "levantar-se". Em árabe, "crítica do valor" se diz naqd al-qīma (tradução nossa: não achamos o nome fixado em livro).', w: [
                ['قِيمَة', 'qīma', 'valor', 'فِعْلَة'], ['مُقَاوَمَة', 'muqāwama', 'resistência', 'مُفَاعَلَة'], ['قَوْم', 'qawm', 'povo', 'فَعْل'], ['إِقَامَة', 'iqāma', 'residência', '']] },
            { r: 'ع م ل', k: 'trabalho', g: 'fazer, trabalhar', d: 'Trabalho, trabalhador e moeda (ʿumla) têm a mesma raiz: ʿumla era a paga pelo trabalho e hoje é a moeda. Ligar isso a Marx é uma leitura nossa, não a origem da palavra.', w: [
                ['عَمَل', 'ʿamal', 'trabalho', 'فَعَل'], ['عَامِل', 'ʿāmil', 'trabalhador', 'فَاعِل'], ['عُمْلَة', 'ʿumla', 'moeda (dinheiro)', 'فُعْلَة'], ['مَعْمَل', 'maʿmal', 'fábrica; laboratório', 'مَفْعَل']] },
            { r: 'ن ق د', k: 'crítica', g: 'examinar moedas para separar as falsas', d: 'Naqd quer dizer "crítica" e também "dinheiro vivo": criticar é testar a moeda.', w: [
                ['نَقْد', 'naqd', 'crítica; dinheiro em espécie', 'فَعْل'], ['نَاقِد', 'nāqid', 'crítico', 'فَاعِل'], ['نُقُود', 'nuqūd', 'dinheiro', 'فُعُول']] },
            { r: 'س ل ع', k: 'mercadoria', g: 'bem que se compra e se vende', d: 'Silʿa é uma das palavras para a mercadoria de Marx. Textos marxistas em árabe também usam biḍāʿa (بضاعة): vale reconhecer as duas.', w: [
                ['سِلْعَة', 'silʿa', 'mercadoria', 'فِعْلَة'], ['سِلَع', 'silaʿ', 'mercadorias', 'فِعَل']] },
            { r: 'ر أ س', k: 'cabeça', g: 'cabeça, topo', d: 'Raʾs al-māl, "a cabeça do dinheiro", é capital; daí raʾsumāliyya, capitalismo.', w: [
                ['رَأْس', 'raʾs', 'cabeça', 'فَعْل'], ['رَأْسُمَالِيَّة', 'raʾsumāliyya', 'capitalismo', ''], ['رَئِيس', 'raʾīs', 'presidente, chefe', 'فَعِيل']] },
            { r: 'ك ت ب', k: 'escrita', g: 'escrever', d: 'O exemplo clássico de como uma raiz vira uma família inteira de palavras.', w: [
                ['كِتَاب', 'kitāb', 'livro', 'فِعَال'], ['كَاتِب', 'kātib', 'escritor', 'فَاعِل'], ['مَكْتَبَة', 'maktaba', 'biblioteca', 'مَفْعَلَة'], ['مَكْتُوب', 'maktūb', 'escrito; destino', 'مَفْعُول']] }
        ];

        // toponímia: as palavras que formam os nomes de lugar
        const AR_TOPO_PARTS = [
            ['بيت', 'bayt / beit', 'casa'], ['بئر', 'biʾr / bir', 'poço'], ['عين', 'ʿayn / ein', 'nascente (e olho)'], ['دير', 'dayr / deir', 'mosteiro, convento'],
            ['خربة', 'khirba / khirbet', 'ruína de aldeia abandonada'], ['تل', 'tall / tell', 'colina feita de camadas de ruínas (sítio antigo)'], ['جبل', 'jabal / jebel', 'montanha'], ['وادي', 'wādī', 'vale, leito de rio seco'],
            ['كفر', 'kafr / kfar', 'aldeia habitada'], ['مجدل', 'majdal', 'torre de vigia'], ['رأس', 'raʾs / ras', 'cabeça; cabo ou cume'], ['مرج', 'marj', 'prado, planície verde'],
            ['خان', 'khān', 'caravançará, pousada de caravanas'], ['طور', 'ṭūr', 'monte sagrado ou antigo (palavra aramaica)'], ['نهر', 'nahr', 'rio'], ['قلعة', 'qalʿa', 'fortaleza']
        ];   // 3.8.2: significados que não se sobrepõem (antes "monte" e "aldeia/ruína" apareciam em várias opções). 4.0.0: a 1ª forma é a do árabe padrão; a 2ª, a da fala e dos mapas
        // q: 1 = origem bem estabelecida · 2 = provável/discutida · 3 = incerta
        const AR_TOPO = [
            { ar: 'القدس', n: 'Al-Quds', pt: 'Jerusalém', e: '"A Santa", de al-Bayt al-Muqaddas, a Casa Santa. Raiz ق د س.', q: 1, lat: 31.778, lng: 35.235 },
            { ar: 'بيت لحم', n: 'Bayt Laḥm', pt: 'Belém', e: 'Em árabe "casa da carne"; em hebraico e aramaico, "casa do pão". Há quem ligue o nome a Lahmu, divindade cananeia.', q: 2, lat: 31.705, lng: 35.202 },
            { ar: 'رام الله', n: 'Rām Allāh', pt: 'Ramallah', e: '"Altura de Deus": rām vem do aramaico, "lugar alto".', q: 1, lat: 31.903, lng: 35.204 },
            { ar: 'نابلس', n: 'Nābulus', pt: 'Nablus', e: 'Do grego Neápolis, "cidade nova" (Flavia Neapolis, fundada pelos romanos em 72 d.C.). O p grego virou b: o árabe não tem a letra p.', q: 1, lat: 32.222, lng: 35.262 },
            { ar: 'الخليل', n: 'Al-Khalīl', pt: 'Hebron', e: '"O Amigo", de Khalīl ar-Raḥmān, "o amigo do Misericordioso", título de Abraão, cujo túmulo a tradição situa ali.', q: 1, lat: 31.532, lng: 35.099 },
            { ar: 'أريحا', n: 'Arīḥā', pt: 'Jericó', e: 'A leitura popular liga o nome a rīḥ, "aroma". Estudiosos preferem o deus-lua cananeu Yareaḥ.', q: 2, lat: 31.857, lng: 35.444 },
            { ar: 'طولكرم', n: 'Ṭūlkarm', pt: 'Tulkarm', e: 'Do aramaico Ṭūr Karmā, "monte do vinhedo".', q: 1, lat: 32.311, lng: 35.028 },
            { ar: 'جنين', n: 'Jinīn', pt: 'Jenin', e: 'Provavelmente da antiga Ein Ganim, "nascente dos jardins"; a raiz j-n-n (jardim) aparece em jinān e janna.', q: 2, lat: 32.461, lng: 35.300 },
            { ar: 'غزة', n: 'Ghazza', pt: 'Gaza', e: 'Origem incerta. Uma hipótese liga o nome à raiz semítica ʿ-z-z, "força, fortaleza".', q: 3, lat: 31.502, lng: 34.466 },
            { ar: 'خان يونس', n: 'Khān Yūnis', pt: 'Khan Yunis', e: '"O khan de Yunus": caravançará erguido em 1387 pelo emir mameluco Yunus an-Nawruzi na rota Cairo–Damasco.', q: 1, lat: 31.346, lng: 34.306 },
            { ar: 'دير البلح', n: 'Dayr al-Balaḥ', pt: 'Deir al-Balah', e: '"O mosteiro das tâmaras": um antigo mosteiro cercado de tamareiras.', q: 1, lat: 31.418, lng: 34.351 },
            { ar: 'رفح', n: 'Rafaḥ', pt: 'Rafah', e: 'A antiga Raphia, onde em 217 a.C. se travou a batalha entre Ptolomeu IV e Antíoco III.', q: 1, lat: 31.287, lng: 34.252 },
            { ar: 'بئر السبع', n: 'Biʾr as-Sabʿ', pt: 'Beersheba', e: '"O poço dos sete" em árabe; no hebraico a leitura também pode ser "poço do juramento".', q: 1, lat: 31.252, lng: 34.791 },
            { ar: 'الرملة', n: 'Ar-Ramla', pt: 'Ramla', e: '"A areia": cidade fundada pelos omíadas no começo do século VIII (c. 705–715) sobre terreno arenoso.', q: 1, lat: 31.929, lng: 34.872 },
            { ar: 'يافا', n: 'Yāfā', pt: 'Jaffa', e: 'A tradição lê "a bela" (hebraico yafe). A forma é antiga, citada em textos egípcios como Yapu.', q: 2, lat: 32.050, lng: 34.752 },
            { ar: 'عكا', n: 'ʿAkkā', pt: 'Acre', e: 'Nome muito antigo (Akko nos textos cananeus e egípcios); o sentido original não é conhecido.', q: 3, lat: 32.921, lng: 35.068 }
        ];

        // estilos de caligrafia com fontes do Google Fonts
        const AR_SCRIPTS = [
            { f: 'Reem Kufi', k: 'Kufi', d: 'Um dos estilos mais antigos, anguloso, nascido em Kufa (Iraque). Escreveu os primeiros Alcorões e ainda reina na arquitetura.', w: '400;700' },
            { f: 'Amiri', k: 'Naskh', d: 'A cursiva de copiar livros: clara, redonda, base da tipografia impressa. Esta fonte segue a tradição da Imprensa Bulaq, do Cairo.', w: '400;700' },
            { f: 'Aref Ruqaa', k: 'Ruqʿa', d: 'A letra de mão do dia a dia otomano: rápida, baixa, quase sem floreios. É a caligrafia dos cartazes e dos cadernos.', w: '400;700' },
            { f: 'Noto Nastaliq Urdu', k: 'Nastaʿlīq', d: 'Estilo persa do século XIV: as palavras descem em diagonal, "penduradas". Usado no persa e no urdu.', w: '400;700' },
            { f: 'Lalezar', k: 'Display moderno', d: 'Letra de cartaz, grossa e cheia, inspirada no letreiro dos cartazes do Film-Farsi, o cinema popular iraniano dos anos 1960 e 70.', w: '400' },
            { f: 'El Messiri', k: 'Moderno', d: 'Desenho contemporâneo do egípcio Mohamed Gaber, de traço limpo, feito para telas.', w: '400;700' }
        ];

        // ================= aba Língua árabe (3.0.0) =================
        const LANG = { inited: false, cur: 1, order: 'hijai', hl: '', form: 0, formTimer: null, root: 0, heroI: 0, trace: null, srs: null, srsDeck: 'letras', srsQ: [], srsCard: null, quiz: null };
        const LANG_HERO = [['حرف', 'ḥarf', 'letra; também "borda, gume"'], ['صمود', 'ṣumūd', 'firmeza, ficar na terra'], ['زيتون', 'zaytūn', 'oliveira'], ['ذاكرة', 'dhākira', 'memória'], ['عودة', 'ʿawda', 'retorno'], ['حرية', 'ḥurriyya', 'liberdade'], ['قيمة', 'qīma', 'valor']];
        const LANG_FORMS = ['Isolada', 'Inicial', 'Medial', 'Final'];

        function langInit() {
            langHeroDraw();
            if (LANG.inited) return;
            LANG.inited = true;
            langRenderAlphabet();
            langPick(1, true);
            langWorkSet('فِلَسْطِين');
            langRenderKeyboard();
            langRenderRoots();
            langPickRoot(0);
            langRenderTopo();
            langCalliInit();
            langNumRender();
            srsInit();
            if ('speechSynthesis' in window) {
                langVoiceStatus();
                speechSynthesis.addEventListener && speechSynthesis.addEventListener('voiceschanged', langVoiceStatus);
            } else langVoiceStatus();
        }

        // ---------- utilidades de escrita ----------
        function arClusters(w) {
            const out = [];
            for (const ch of String(w)) { if (AR_DIACRITICS.test(ch) && out.length) out[out.length - 1] += ch; else out.push(ch); }
            return out;
        }
        function arBase(w) { return arClusters(w).map(c => c[0]); }
        function arIsLetter(c) { return /[ء-يٱ]/.test(c); }
        function arJoinType(c) {
            if (c === 'ء' || !arIsLetter(c)) return c === 'ـ' ? 'D' : 'U';
            return AR_RIGHT_ONLY.has(c) ? 'R' : 'D';
        }
        // forma contextual de cada letra da palavra
        function arAnalyze(w) {
            const cl = arClusters(w);
            return cl.map((cluster, i) => {
                const c = cluster[0], t = arJoinType(c);
                const p = i > 0 ? arJoinType(cl[i - 1][0]) : 'U';
                const n = i < cl.length - 1 ? arJoinType(cl[i + 1][0]) : 'U';
                const jp = (t === 'D' || t === 'R') && p === 'D';
                const jn = t === 'D' && (n === 'D' || n === 'R');
                const form = jp && jn ? 2 : jp ? 3 : jn ? 1 : 0;
                return { c, cluster, form, t };
            });
        }
        function arShape(c, form) {
            const z = '‍';
            if (form === 1) return c + z;
            if (form === 2) return z + c + z;
            if (form === 3) return z + c;
            return c;
        }
        function arInfo(c) {
            const L = AR_LETTERS.find(l => l.c === c);
            if (L) return { name: L.t, r: L.r.split(' / ')[0], ab: L.ab, ar: L.n };
            const e = AR_EXTRA[c];
            if (e) return { name: e[0], r: e[1], ab: e[2], ar: '' };
            return null;
        }
        function arAbjad(w) { return arBase(w).reduce((s, c) => { const i = arInfo(c); return s + (i ? i.ab : 0); }, 0); }
        function arDigits(n) { return String(n).replace(/[0-9]/g, d => '٠١٢٣٤٥٦٧٨٩'[d]); }
        // ---------- transliteração exata ----------
        // Padrão: o mesmo do site (ā ī ū, ḥ ṣ ḍ ṭ ẓ, ʿ para ʿayn, ʾ para hamza, th/kh/dh/sh/gh), próximo da norma ALA-LC.
        // O árabe não escreve as vogais curtas. Sem elas a pronúncia não pode ser deduzida com certeza;
        // por isso: com vogais escritas, a leitura segue os sinais; sem vogais, só vale o que está no
        // dicionário do site (palavras conferidas). O resto mostra apenas as consoantes, sem inventar vogais.
        const AR_V = { 'َ': 'a', 'ِ': 'i', 'ُ': 'u' };
        const AR_TAN = { 'ً': 'an', 'ٍ': 'in', 'ٌ': 'un' };
        const AR_VOWEL_MARKS = /[ً-ْٰ]/;
        function arCons(c) {
            if (c === 'و') return 'w'; if (c === 'ي' || c === 'ى') return 'y';
            if ('أإآءئؤٱ'.includes(c)) return 'ʾ';
            if (c === 'ة') return 't';
            const L = AR_LETTERS.find(l => l.c === c);
            return L ? L.r.split(' / ')[0] : '';
        }
        function arIsSun(c) { const L = AR_LETTERS.find(l => l.c === c); return !!(L && L.sun); }
        // uma palavra vocalizada; last = é a última palavra da expressão
        function arTranslitWord(w, last) {
            const cl = arClusters(w).filter(k => arIsLetter(k[0]) || k[0] === 'ـ');
            let out = '', skipShadda = false, artigo = false;
            for (let i = 0; i < cl.length; i++) {
                const c = cl[i][0], m = cl[i].slice(1), start = i === 0;
                const v = Object.keys(AR_V).find(x => m.includes(x)), tan = Object.keys(AR_TAN).find(x => m.includes(x));
                const nx = cl[i + 1], nxm = nx ? nx.slice(1) : '';
                // artigo al- / assimilação nas letras solares
                // 4.0.0: ال com kasra no alif não é artigo (iltizām); depois do artigo, o alif inicial da palavra é vogal curta (al-iḥtilāl)
                const nn = cl[i + 2], nxv = [...nxm].find(x => AR_V[x]);
                if (start && (c === 'ا' || c === 'ٱ') && v !== 'ِ' && nx && nx[0] === 'ل' && nn && 'اٱ'.includes(nn[0]) && (!nxv || nxv === 'ِ') && cl[i + 3]) {
                    const w2 = Object.keys(AR_V).find(x => nn.slice(1).includes(x));
                    out += 'al-' + (w2 ? AR_V[w2] : 'i'); i += 2; continue;
                }
                if (start && (c === 'ا' || c === 'ٱ') && v !== 'ِ' && nx && nx[0] === 'ل' && nn && !AR_V[nxv]) {
                    const t = nn[0];
                    artigo = true;
                    if (arIsSun(t)) { out += 'a' + arCons(t) + '-'; skipShadda = true; } else out += 'al-';
                    i++; continue;
                }
                if (c === 'ـ') continue;
                if (c === 'ا' || c === 'ى') {
                    if (start) { out += v ? AR_V[v] : 'a'; continue; }               // alif inicial sem hamza escrita
                    if (cl[i - 1] && cl[i - 1].includes('\u064B')) continue;                     // alif de apoio do tanwīn -an
                    if (out.endsWith('a')) out = out.slice(0, -1) + 'ā'; else out += 'ā';
                    continue;
                }
                if (c === 'آ') { out += start ? 'ā' : 'ʾā'; continue; }
                if (c === 'ة') {
                    if (!out.endsWith('a') && !out.endsWith('ā')) out += 'a';
                    if (v || tan) out += 't' + (v ? AR_V[v] : AR_TAN[tan]);
                    else if (!last) out += 't';                                       // estado construto (iḍāfa)
                    else if (out.endsWith('ā')) out += 'h';                           // ḥayāh, fatāh
                    continue;
                }
                // vogais longas: wāw depois de u, yāʾ depois de i, sem sinal próprio
                if (c === 'و' && !v && !tan && !m.includes('ّ') && out.endsWith('u') && !m.includes('ْ')) { out = out.slice(0, -1) + 'ū'; continue; }
                if ((c === 'ي' || c === 'ى') && !v && !tan && !m.includes('ّ') && out.endsWith('i') && !m.includes('ْ')) { out = out.slice(0, -1) + 'ī'; continue; }
                if (c === 'ي' && i === cl.length - 1 && m.includes('ّ') && !v && !tan && out.endsWith('i')) { out = out.slice(0, -1) + 'ī'; continue; }   // nisba: ʿarabī
                let k = arCons(c);
                if ((start || (artigo && i === 2)) && 'أإ'.includes(c)) k = '';                                 // hamza inicial não se escreve
                if (m.includes('ّ') && !skipShadda) k += k;
                skipShadda = false;
                out += k;
                if (m.includes('ٰ')) out += 'ā';
                else if (v) out += AR_V[v];
                else if (tan) out += AR_TAN[tan];
                else if (start && c === 'إ') out += 'i';
            }
            return out;
        }
        // só é "vocalizada" se toda consoante que precisa de vogal tiver o sinal escrito
        function arFullyVocalized(wd) {
            const cl = arClusters(wd).filter(k => arIsLetter(k[0]));
            if (!cl.some(k => AR_VOWEL_MARKS.test(k))) return false;
            const art = cl.length > 2 && (cl[0][0] === 'ا' || cl[0][0] === 'ٱ') && cl[1][0] === 'ل';
            return cl.every((k, i) => {
                const c = k[0], m = k.slice(1), prev = cl[i - 1] ? cl[i - 1].slice(1) : '';
                if (i === cl.length - 1) return true;
                if ('اىآٱ'.includes(c)) return true;
                if (art && i < 2) return true;
                if (c === 'ة') return true;
                if (c === 'و' && prev.includes('\u064F')) return true;
                if (c === 'ي' && prev.includes('\u0650')) return true;
                return AR_VOWEL_MARKS.test(m);
            });
        }
        let AR_DICT = null;
        function arDict() {
            if (AR_DICT) return AR_DICT;
            AR_DICT = new Map();
            const add = (ar, tr) => { const b = arBase(ar).join(''); if (b && tr && !AR_DICT.has(b)) AR_DICT.set(b, tr); };
            AR_LETTERS.forEach(L => { add(L.w[0], L.w[1]); add(L.n, L.t); });
            AR_ROOTS.forEach(R => R.w.forEach(w => add(w[0], w[1])));
            AR_TOPO_PARTS.forEach(p => add(p[0], p[1].split(' / ')[0]));
            LANG_HERO.forEach(h => add(h[0], h[1]));
            [['صفر', 'ṣifr'], ['واحد', 'wāḥid'], ['اثنان', 'ithnān'], ['ثلاثة', 'thalātha'], ['أربعة', 'arbaʿa'], ['خمسة', 'khamsa'], ['ستة', 'sitta'], ['سبعة', 'sabʿa'], ['ثمانية', 'thamāniya'], ['تسعة', 'tisʿa'],
             ['فلسطين', 'filasṭīn'], ['القدس', 'al-quds'], ['حرية', 'ḥurriyya'], ['نكبة', 'nakba'], ['غزة', 'ghazza'], ['الميزان', 'al-mīzān'], ['ميزان', 'mīzān'], ['أحسنت', 'aḥsanti'],
             ['اللغة', 'al-lugha'], ['العربية', 'al-ʿarabiyya'], ['لغة', 'lugha'], ['عربي', 'ʿarabī'], ['سلام', 'salām'], ['مرحبا', 'marḥaban'], ['شكرا', 'shukran'], ['نعم', 'naʿam'], ['لا', 'lā'],
             ['أرض', 'arḍ'], ['بيت', 'bayt'], ['شمس', 'shams'], ['قمر', 'qamar'], ['ماء', 'māʾ'], ['خبز', 'khubz'], ['زيت', 'zayt'], ['قلب', 'qalb'], ['كلمة', 'kalima'], ['حرف', 'ḥarf'], ['رام', 'rām'], ['لحم', 'laḥm'], ['يونس', 'yūnis'], ['السبع', 'as-sabʿ'], ['البلح', 'al-balaḥ']].forEach(([a, t]) => add(a, t));
            AR_TOPO.forEach(P => {
                const words = arBase(P.ar).join('').split(' ');
                if (words.length === 1) add(P.ar, P.n.toLowerCase().replace(/^al-/, 'al-'));
            });
            return AR_DICT;
        }
        // devolve { t: transliteração, how: 'vogais' | 'dicionario' | 'parcial', missing: [palavras] }
        function arTranslitInfo(w) {
            const words = String(w || '').trim().split(/\s+/).filter(Boolean);
            const res = { parts: [], how: 'vogais', missing: [] };
            const dict = arDict();
            words.forEach((wd, k) => {
                const base = arBase(wd).filter(c => arIsLetter(c)).join('');
                if (base === 'الله' || base === 'ٱلله') { res.parts.push(k ? 'allāh' : 'allāh'); return; }
                if (arFullyVocalized(wd)) { res.parts.push(arTranslitWord(wd, k === words.length - 1)); return; }
                const hit = dict.get(base) || (base.startsWith('ال') && dict.get(base.slice(2)) ? (arIsSun(base[2]) ? 'a' + arCons(base[2]) + '-' : 'al-') + dict.get(base.slice(2)) : '');
                if (hit) { res.parts.push(hit); if (res.how === 'vogais') res.how = 'dicionario'; return; }
                res.how = 'parcial'; res.missing.push(wd);
                res.parts.push('[' + arBase(wd).filter(c => arIsLetter(c)).map(c => c === 'ا' ? 'ā/ʾ' : arCons(c)).filter(Boolean).join('-') + ']');
            });
            res.t = res.parts.join(' ');
            return res;
        }
        function arTranslit(w) { return arTranslitInfo(w).t; }
        function arRootIdx(word, root, pattern) {
            const base = arBase(word), rl = root.split(' ');
            if (pattern) {
                const pb = arBase(pattern);
                if (pb.length === base.length) {
                    const idx = []; pb.forEach((c, i) => { if (c === 'ف' || c === 'ع' || c === 'ل') idx.push(i); });
                    if (idx.length === 3) return idx;
                }
            }
            const H = c => 'أإآءئؤ'.includes(c) ? 'ء' : c;
            const weak = new Set(['ا', 'و', 'ي', 'ى']);
            const idx = []; let from = 0;
            rl.forEach(L => {
                let j = -1;
                for (let k = from; k < base.length; k++) if (H(base[k]) === H(L)) { j = k; break; }
                if (j < 0 && (L === 'و' || L === 'ي')) for (let k = from; k < base.length; k++) if (weak.has(base[k])) { j = k; break; }
                if (j >= 0) { idx.push(j); from = j + 1; }
            });
            return idx;
        }
        function arMark(word, idx, cls = 'ar-rt') {
            return arClusters(word).map((c, i) => idx.includes(i) ? `<span class="${cls}">${esc(c)}</span>` : esc(c)).join('');
        }

        // ---------- voz ----------
        function langVoice() {
            if (!('speechSynthesis' in window)) return null;
            const vs = speechSynthesis.getVoices() || [];
            return vs.find(v => /^ar[-_]?(SA|EG|JO|PS|LB|SY)?/i.test(v.lang) && /^ar/i.test(v.lang)) || null;
        }
        function langVoiceStatus() {
            const el = document.getElementById('lang-voice');
            if (!el) return;
            const v = langVoice();
            el.innerHTML = v ? `<span class="lang-dot is-on"></span>Letras e palavras do site: gravação própria em voz neural árabe. Texto digitado na oficina: voz do aparelho (${esc(v.name)}).` :
                `<span class="lang-dot is-on"></span>As letras e palavras do site têm gravação própria, com voz neural árabe: funcionam em qualquer aparelho com internet. Só o que você digitar na oficina usa a voz do aparelho ou a voz online.`;
        }
        function langRate() { return Math.max(.5, Math.min(1.2, +(typeof appSettings !== 'undefined' && appSettings.arRate) || .8)); }
        function langSpeakOnline(text, fallbackWord) {
            const wik = () => {
                showToast('Não deu para tocar o áudio aqui. Abrindo o Wikcionário, que tem a pronúncia gravada.');
                window.open('https://en.wiktionary.org/wiki/' + encodeURIComponent(arBase(fallbackWord || text).join('')), '_blank', 'noopener');
            };
            if (LANG.audio) { try { LANG.audio.pause(); } catch (e) {} }
            const a = new Audio('https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=ar&q=' + encodeURIComponent(String(text).slice(0, 180)));
            LANG.audio = a;
            a.playbackRate = Math.max(.6, langRate() / .8);
            let failed = false;
            const fail = () => { if (failed) return; failed = true; wik(); };
            a.addEventListener('error', fail, { once: true });
            const p = a.play();
            if (p && p.catch) p.catch(err => { if (err && err.name === 'NotAllowedError') showToast('Toque de novo no ▶ para liberar o som.'); else fail(); });
        }
        function langSpeakTTS(text, fallbackWord) {
            const v = langVoice();
            if (!v || (typeof appSettings !== 'undefined' && appSettings.arVoice === 'online')) { langSpeakOnline(text, fallbackWord); return; }
            speechSynthesis.cancel();
            const u = new SpeechSynthesisUtterance(text);
            u.voice = v; u.lang = v.lang; u.rate = langRate();
            u.onerror = ev => { if (ev && (ev.error === 'canceled' || ev.error === 'interrupted')) return; langSpeakOnline(text, fallbackWord); };
            speechSynthesis.speak(u);
        }

        // ---------- abertura ----------
        function langHeroDraw(next) {
            if (next) LANG.heroI = (LANG.heroI + 1) % LANG_HERO.length;
            const [w, t, m] = LANG_HERO[LANG.heroI];
            const txt = document.getElementById('lang-hero-word'), cap = document.getElementById('lang-hero-cap');
            if (!txt) return;
            txt.textContent = w;
            txt.classList.remove('is-drawing'); void txt.getBBox; void txt.getBoundingClientRect();
            requestAnimationFrame(() => txt.classList.add('is-drawing'));
            if (cap) cap.innerHTML = `<b>${esc(t)}</b> ${esc(m)}`;
        }

        // ---------- alfabeto ----------
        function langRenderAlphabet() {
            const box = document.getElementById('lang-abc');
            if (!box) return;
            const btn = (L) => {
                const i = AR_LETTERS.indexOf(L);
                return `<button class="abc-tile${L.nc ? ' is-nc' : ''}${L.sun ? ' is-sun' : ''}${i === LANG.cur ? ' is-on' : ''}" data-i="${i}" onclick="langPick(${i})" aria-label="${esc(L.t)}">
                    <span lang="ar">${L.c}</span><small>${esc(L.t)}</small></button>`;
            };
            let html;
            if (LANG.order === 'familias') {
                html = AR_FAMILIES.map(([cs, cap]) => `<div class="abc-fam"><div class="abc-fam-row">${cs.split(' ').map(c => btn(AR_LETTERS.find(l => l.c === c))).join('')}</div><span>${esc(cap)}</span></div>`).join('');
            } else html = AR_LETTERS.map(btn).join('');
            box.className = 'lang-abc' + (LANG.order === 'familias' ? ' is-fam' : '') + (LANG.hl ? ' hl-' + LANG.hl : '');
            box.innerHTML = html;
            document.querySelectorAll('[data-abc-order]').forEach(b => b.classList.toggle('is-on', b.dataset.abcOrder === LANG.order));
            document.querySelectorAll('[data-abc-hl]').forEach(b => b.classList.toggle('is-on', b.dataset.abcHl === LANG.hl));
        }
        function langOrder(o) { LANG.order = o; langRenderAlphabet(); }
        function langHighlight(h) { LANG.hl = LANG.hl === h ? '' : h; langRenderAlphabet(); const n = document.getElementById('lang-hl-note'); if (n) n.textContent = LANG.hl === 'nc' ? 'Estas seis letras nunca se ligam à letra seguinte: depois delas a palavra "quebra", mesmo no meio.' : LANG.hl === 'sun' ? 'Letras solares absorvem o l do artigo al-: escreve-se \u2068الشمس\u2069 mas fala-se ash-shams. As outras são lunares: al-qamar.' : ''; }
        function langPick(i, silent) {
            i = (i + AR_LETTERS.length) % AR_LETTERS.length;
            LANG.cur = i; LANG.form = 0;
            const L = AR_LETTERS[i];
            document.querySelectorAll('.abc-tile').forEach(b => b.classList.toggle('is-on', +b.dataset.i === i));
            const p = document.getElementById('lang-letter');
            if (!p) return;
            const [w, wt, wp] = L.w;
            const idx = arBase(w).map((c, k) => (c === L.c || (L.c === 'ا' && 'أإآ'.includes(c))) ? k : -1).filter(k => k >= 0);
            p.innerHTML = `
                <div class="ll-stage">
                    <div class="ll-big" id="ll-big" lang="ar" dir="rtl">${L.c}</div>
                    <div class="ll-forms" role="tablist" aria-label="Formas da letra">${LANG_FORMS.map((f, k) => `<button role="tab" data-f="${k}" class="${k === 0 ? 'is-on' : ''}" onclick="langForm(${k}, true)"><span lang="ar">${arShape(L.c, L.nc && k === 1 ? 0 : L.nc && k === 2 ? 3 : k)}</span>${f}</button>`).join('')}</div>
                </div>
                <div class="ll-info">
                    <div class="ll-head"><h3>${esc(L.t)} <span lang="ar">${L.n}</span></h3>
                        <div class="ll-nav"><button onclick="langPick(${i - 1})" aria-label="Letra anterior">‹</button><button onclick="langPick(${i + 1})" aria-label="Próxima letra">›</button></div></div>
                    <p class="ll-sound"><b>${esc(L.r)}</b> ${esc(L.s)}</p>
                    <div class="ll-chips">
                        <span>${L.nc ? 'liga só à direita' : 'liga dos dois lados'}</span>
                        <span>${L.sun ? 'letra solar' : 'letra lunar'}</span>
                        <span>abjad ${L.ab}</span>
                        <span>${i + 1}ª letra</span>
                    </div>
                    <div class="ll-word">
                        <span lang="ar" dir="rtl">${arMark(w, idx, 'ar-hl')}</span>
                        <div><b>${esc(wt)}</b> ${esc(wp)}</div>
                    </div>
                    <div class="ll-actions">
                        <button class="lang-btn" onclick="langSpeak('${L.n}', '${L.c}')">▶ Nome da letra</button>
                        <button class="lang-btn" onclick="langSpeak('${w}', '${w}')">▶ Palavra</button>
                        <button class="lang-btn" onclick="langWorkSet('${w}'); document.getElementById('lang-oficina').scrollIntoView({behavior:'smooth'})">Abrir na oficina</button>
                    </div>
                </div>`;
            if (!silent) { p.classList.remove('is-anim'); void p.offsetWidth; p.classList.add('is-anim'); }
            clearInterval(LANG.formTimer);
            if (!document.body.classList.contains('reduce-motion')) LANG.formTimer = setInterval(() => { if (!document.getElementById('ll-big') || !document.getElementById('sec-arabe').classList.contains('active')) return; langForm((LANG.form + 1) % 4); }, 1900);
            traceReset();
        }
        function langForm(k, user) {
            if (user) clearInterval(LANG.formTimer);
            LANG.form = k;
            const L = AR_LETTERS[LANG.cur], big = document.getElementById('ll-big');
            if (!big) return;
            const f = L.nc && k === 1 ? 0 : L.nc && k === 2 ? 3 : k;
            big.classList.remove('is-swap'); void big.offsetWidth; big.classList.add('is-swap');
            big.textContent = arShape(L.c, f);
            document.querySelectorAll('.ll-forms button').forEach(b => b.classList.toggle('is-on', +b.dataset.f === k));
        }

        // ---------- treino de traço ----------
        function traceCanvas() { return document.getElementById('lang-trace'); }
        async function traceReset() {
            const cv = traceCanvas(); if (!cv) return;
            const dpr = Math.min(2, window.devicePixelRatio || 1), S = 300;
            cv.width = S * dpr; cv.height = S * dpr;
            const ctx = cv.getContext('2d'); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            LANG.trace = { pts: [], strokes: [], S, down: false };
            try { await document.fonts.load('700 230px Amiri', AR_LETTERS[LANG.cur].c); } catch (e) {}
            traceDraw();
            const r = document.getElementById('lang-trace-res'); if (r) r.innerHTML = 'Comece pela direita, faça o corpo da letra e deixe os pontos por último.';
            if (!cv.dataset.bound) {
                cv.dataset.bound = '1';
                const pos = e => { const b = cv.getBoundingClientRect(); return [(e.clientX - b.left) * LANG.trace.S / b.width, (e.clientY - b.top) * LANG.trace.S / b.height]; };
                cv.addEventListener('pointerdown', e => { cv.setPointerCapture(e.pointerId); LANG.trace.down = true; LANG.trace.strokes.push([pos(e)]); traceDraw(); });
                cv.addEventListener('pointermove', e => { if (!LANG.trace.down) return; LANG.trace.strokes[LANG.trace.strokes.length - 1].push(pos(e)); traceDraw(); });
                const up = () => { LANG.trace.down = false; };
                cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
            }
        }
        function traceGlyph(ctx, S, mode) {
            const L = AR_LETTERS[LANG.cur].c;
            ctx.save();
            ctx.font = '700 230px Amiri'; ctx.textAlign = 'center'; ctx.direction = 'rtl';
            const m = ctx.measureText(L);
            const h = (m.actualBoundingBoxAscent || 120) + (m.actualBoundingBoxDescent || 0);
            const y = S / 2 + ((m.actualBoundingBoxAscent || 120) - h / 2);
            if (mode === 'fill') ctx.fillText(L, S / 2, y);
            else { ctx.lineWidth = mode; ctx.lineJoin = 'round'; ctx.strokeText(L, S / 2, y); ctx.fillText(L, S / 2, y); }
            ctx.restore();
        }
        function traceDraw() {
            const cv = traceCanvas(); if (!cv || !LANG.trace) return;
            const ctx = cv.getContext('2d'), S = LANG.trace.S;
            ctx.clearRect(0, 0, S, S);
            ctx.strokeStyle = 'rgba(224,165,38,.18)'; ctx.lineWidth = 1; ctx.setLineDash([4, 6]);
            ctx.beginPath(); ctx.moveTo(0, S * .62); ctx.lineTo(S, S * .62); ctx.stroke(); ctx.setLineDash([]);
            ctx.fillStyle = 'rgba(243,236,220,.13)';
            traceGlyph(ctx, S, 'fill');
            ctx.strokeStyle = '#e0a526'; ctx.lineWidth = 15; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
            LANG.trace.strokes.forEach(s => { ctx.beginPath(); s.forEach(([x, y], k) => k ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); if (s.length === 1) ctx.lineTo(s[0][0] + .1, s[0][1]); ctx.stroke(); });
        }
        function traceMask(drawFn) {
            const N = 100, c = document.createElement('canvas'); c.width = c.height = N;
            const x = c.getContext('2d'); x.scale(N / LANG.trace.S, N / LANG.trace.S); x.fillStyle = x.strokeStyle = '#000'; drawFn(x);
            const d = x.getImageData(0, 0, N, N).data, m = new Uint8Array(N * N);
            for (let i = 0; i < N * N; i++) m[i] = d[i * 4 + 3] > 90 ? 1 : 0;
            return m;
        }
        function traceCheck() {
            if (!LANG.trace || !LANG.trace.strokes.length) { showToast('Desenhe a letra por cima do modelo primeiro.'); return; }
            const S = LANG.trace.S;
            const G = traceMask(x => traceGlyph(x, S, 'fill'));
            const T = traceMask(x => traceGlyph(x, S, 14));
            const U = traceMask(x => { x.lineWidth = 15; x.lineCap = 'round'; x.lineJoin = 'round'; LANG.trace.strokes.forEach(s => { x.beginPath(); s.forEach(([a, b], k) => k ? x.lineTo(a, b) : x.moveTo(a, b)); if (s.length === 1) x.lineTo(s[0][0] + .1, s[0][1]); x.stroke(); }); });
            let g = 0, gu = 0, u = 0, ut = 0;
            for (let i = 0; i < G.length; i++) { if (G[i]) { g++; if (U[i]) gu++; } if (U[i]) { u++; if (T[i]) ut++; } }
            // 3.8.3: a nota exige as duas coisas ao mesmo tempo (cobrir a letra E ficar dentro dela).
            // Antes era uma média (F1): pintar tudo por cima dava 100% de cobertura e 3 estrelas mesmo com metade do traço fora.
            const cov = g ? gu / g : 0, prec = u ? ut / u : 0;
            const stars = (cov >= .62 && prec >= .85) ? 3 : (cov >= .48 && prec >= .75) ? 2 : (cov >= .3 && prec >= .6) ? 1 : 0;
            let msg = ['Ainda longe: siga o desenho claro do modelo.', 'Começou bem. Cubra mais o corpo da letra.', 'Muito bom! Quase toda a letra coberta.', 'Excelente, traço de calígrafa.'][stars];
            if (prec < .6 && cov >= .3) msg = 'O traço saiu muito da letra. Siga só o desenho, sem pintar em volta.';
            else if (stars < 3 && prec < .85 && cov >= .62) msg = stars ? 'Cobriu a letra, mas parte do traço ficou fora. Tente com mais calma.' : msg;
            const r = document.getElementById('lang-trace-res');
            if (r) r.innerHTML = `<span class="trace-stars">${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}</span> ${msg} <small>(cobriu ${Math.round(cov * 100)}% da letra, ${Math.round(prec * 100)}% do traço dentro dela)</small>`;
        }

        // ---------- oficina de palavras ----------
        function langWorkSet(w) { const i = document.getElementById('lang-work-in'); if (i) i.value = w; langWork(w); }
        function langWork(w) {
            const out = document.getElementById('lang-work-out');
            if (!out) return;
            w = String(w || '').trim();
            if (!w) { out.innerHTML = '<p class="lang-muted">Escreva uma palavra em árabe ou use o teclado abaixo.</p>'; return; }
            const parts = arAnalyze(w).filter(p => p.c !== ' ');
            const ab = arAbjad(w);
            out.innerHTML = `
                <div class="wk-word" lang="ar" dir="rtl">${esc(w)}</div>
                ${(() => { const ti = arTranslitInfo(w); return `<div class="wk-tr${ti.how === 'parcial' ? ' is-partial' : ''}">${esc(ti.t)} <small>${ti.how === 'vogais' ? 'lida a partir das vogais escritas' : ti.how === 'dicionario' ? 'conferida no dicionário do site' : `${ti.missing.length > 1 ? 'as palavras entre colchetes estão' : 'a palavra entre colchetes está'} sem vogais e fora do dicionário: aparecem só as consoantes, porque sem as vogais curtas não dá para saber a pronúncia com certeza. Escreva com os sinais de vogal do teclado ou <a href="https://en.wiktionary.org/wiki/${encodeURIComponent(arBase(ti.missing[0]).join(''))}" target="_blank" rel="noopener">confira no Wikcionário</a>.`}</small></div>`; })()}
                <div class="wk-letters" dir="rtl">${parts.map((p, k) => {
                    const inf = arInfo(p.c);
                    return `<div class="wk-l" style="--i:${k}"><span lang="ar">${arIsLetter(p.c) ? esc(arShape(p.c, p.form)) : esc(p.c)}</span><b>${inf ? esc(inf.name) : '·'}</b><small>${LANG_FORMS[p.form].toLowerCase()}${inf ? ' · ' + esc(inf.r) : ''}</small></div>`;
                }).join('')}</div>
                <div class="wk-meta">
                    <span>${parts.filter(p => arIsLetter(p.c)).length} letras</span>
                    <span title="Soma dos valores numéricos das letras (ordem abjad). Era usada para datar poemas e inscrições.">valor abjad <b>${ab}</b> <span lang="ar">${arDigits(ab)}</span></span>
                    <button class="lang-btn" onclick="langSpeak(document.getElementById('lang-work-in').value)">▶ Ouvir</button>
                    <button class="lang-btn" onclick="langWorkToGrim()">Guardar no grimório</button>
                </div>`;
        }
        function langRenderKeyboard() {
            const k = document.getElementById('lang-kbd'); if (!k) return;
            const keys = AR_LETTERS.map(l => l.c).concat(['ة', 'ى', 'ء', 'أ', 'إ', 'آ', 'ئ', 'ؤ']);
            const marks = [['َ', 'a'], ['ِ', 'i'], ['ُ', 'u'], ['ْ', 'sukūn'], ['ّ', 'shadda']];
            k.innerHTML = keys.map(c => `<button onclick="langKey('${c}')" lang="ar">${c}</button>`).join('') +
                marks.map(([m, n]) => `<button class="is-mark" onclick="langKey('${m}')" title="${n}"><span lang="ar">ـ${m}</span><small>${n}</small></button>`).join('') +
                `<button class="is-wide" onclick="langKey(' ')">espaço</button><button class="is-wide" onclick="langKey('⌫')">apagar</button>`;
        }
        function langKey(c) {
            const i = document.getElementById('lang-work-in'); if (!i) return;
            if (c === '⌫') { const a = [...i.value]; a.pop(); i.value = a.join(''); } else i.value += c;
            langWork(i.value);
        }
        function langWorkToGrim() {
            const i = document.getElementById('lang-work-in'), n = document.getElementById('grimoire-notes');
            if (!i || !n || !i.value.trim()) return;
            const w = i.value.trim();
            n.value += `\n\n=== Palavra árabe: ${w} ===\n• Transliteração: ${arTranslit(w)}\n• Letras: ${arAnalyze(w).filter(p => arIsLetter(p.c)).map(p => (arInfo(p.c) || {}).name).join(', ')}\n• Valor abjad: ${arAbjad(w)}\n• Sentido e raiz: \n#arabe #vocabulario\n`;
            saveGrimoireNotes(); showToast('Palavra guardada no grimório.');
        }

        // ---------- raízes ----------
        function langRenderRoots() {
            const box = document.getElementById('lang-roots'); if (!box) return;
            box.innerHTML = AR_ROOTS.map((R, i) => `<button class="root-chip" data-i="${i}" onclick="langPickRoot(${i})"><span lang="ar">${R.r.split(' ').join('‌ ')}</span><small>${esc(R.k)}</small></button>`).join('');
        }
        function langPickRoot(i) {
            LANG.root = i;
            const R = AR_ROOTS[i], p = document.getElementById('lang-root-panel');
            document.querySelectorAll('.root-chip').forEach(b => b.classList.toggle('is-on', +b.dataset.i === i));
            if (!p) return;
            const n = R.w.length, W = 640, H = 330, cx = W / 2, cy = H / 2;
            const nodes = R.w.map((w, k) => { const a = -Math.PI / 2 + (k + (n % 2 ? 0 : .5)) * 2 * Math.PI / n; return { x: cx + Math.cos(a) * 230, y: cy + Math.sin(a) * 118, w }; });
            p.innerHTML = `
                <div class="root-head">
                    <div class="root-tiles" lang="ar" dir="rtl">${R.r.split(' ').map((c, k) => `<span style="--i:${k}">${c}</span>`).join('')}</div>
                    <div><h3>${esc(R.k)}</h3><p class="root-g">Sentido de base: ${esc(R.g)}</p><p>${esc(R.d)}</p></div>
                </div>
                <svg class="root-sky" viewBox="0 0 ${W} ${H}" role="img" aria-label="Palavras derivadas da raiz ${esc(R.r)}">
                    ${nodes.map((o, k) => `<line x1="${cx}" y1="${cy}" x2="${o.x}" y2="${o.y}" style="--i:${k}"/>`).join('')}
                    <circle cx="${cx}" cy="${cy}" r="34" class="root-core"/>
                    <text x="${cx}" y="${cy + 9}" class="root-core-t" lang="ar">${R.r.replace(/ /g, '')}</text>
                    ${nodes.map((o, k) => `<g class="root-node" style="--i:${k}" tabindex="0" role="button" onclick="langSpeak('${o.w[0]}')" onkeydown="if(event.key==='Enter')langSpeak('${o.w[0]}')">
                        <rect x="${o.x - 82}" y="${o.y - 34}" width="164" height="68" rx="14"/>
                        <text x="${o.x}" y="${o.y + 2}" class="rn-ar" lang="ar">${o.w[0]}</text>
                        <text x="${o.x}" y="${o.y + 24}" class="rn-pt">${esc(o.w[1])} · ${esc(o.w[2].length > 24 ? o.w[2].slice(0, 23) + '…' : o.w[2])}</text></g>`).join('')}
                </svg>
                <div class="root-words">${R.w.map(([w, t, pt, pat]) => {
                    const idx = arRootIdx(w, R.r, pat);
                    return `<div class="root-word">
                        <div class="rw-ar" lang="ar" dir="rtl">${arMark(w, idx)}</div>
                        <div class="rw-txt"><b>${esc(t)}</b> ${esc(pt)}${pat ? `<span class="rw-pat">molde <span lang="ar" dir="rtl">${arMark(pat, arRootIdx(pat, 'ف ع ل', ''))}</span></span>` : ''}</div>
                        <div class="rw-act"><button class="lang-btn" onclick="langSpeak('${w}')" aria-label="Ouvir ${esc(t)}">▶</button><button class="lang-btn" onclick="srsAddRoot(${i}, ${R.w.findIndex(x => x[0] === w)})">+ cartão</button></div>
                    </div>`;
                }).join('')}</div>
                <div class="ll-actions"><button class="lang-btn" onclick="langRootToGrim()">Guardar esta raiz no grimório</button></div>`;
            p.classList.remove('is-anim'); void p.offsetWidth; p.classList.add('is-anim');
        }
        function langRootToGrim() {
            const R = AR_ROOTS[LANG.root], n = document.getElementById('grimoire-notes'); if (!n) return;
            n.value += `\n\n=== Raiz árabe ${R.r} (${R.k}) ===\n• Sentido de base: ${R.g}\n${R.w.map(w => `• ${w[0]} (${w[1]}): ${w[2]}`).join('\n')}\n• Nota: ${R.d}\n#arabe #raizes\n`;
            saveGrimoireNotes(); showToast('Raiz guardada no grimório.');
        }

        // ---------- toponímia ----------
        function langRenderTopo() {
            const a = document.getElementById('lang-topo-parts'), b = document.getElementById('lang-topo-places');
            if (a) a.innerHTML = AR_TOPO_PARTS.map(([ar, t, pt], i) => `<div class="tp-part" style="--i:${i}"><span lang="ar">${ar}</span><b>${esc(t)}</b><small>${esc(pt)}</small></div>`).join('');
            if (b) b.innerHTML = AR_TOPO.map((P, i) => {
                const q = ['', 'origem bem estabelecida', 'origem provável, discutida', 'origem incerta'][P.q];
                return `<article class="tp-place">
                    <div class="tp-ar" lang="ar" dir="rtl">${P.ar}</div>
                    <div class="tp-body"><h4>${esc(P.pt)} <small>${esc(P.n)}</small></h4><p>${esc(P.e)}</p>
                        <div class="tp-foot"><span class="tp-q q${P.q}">${q}</span><button class="lang-btn" onclick="langToAtlas(${i})">Ver no Atlas</button><button class="lang-btn" onclick="langSpeak('${P.ar}')" aria-label="Ouvir">▶</button></div></div>
                </article>`;
            }).join('');
            langQuizNew();
        }
        function langToAtlas(i) {
            const P = AR_TOPO[i];
            switchTab('mapa');
            setTimeout(() => {
                try {
                    if (typeof map !== 'undefined' && map && typeof mapxGoTo === 'function' && typeof MAPX !== 'undefined' && MAPX.ctrl && MAPX.ctrl.get(map)) mapxGoTo(map, { lat: P.lat, lng: P.lng, name: P.pt, ar: P.ar, kind: 'Toponímia', desc: P.e });
                    else if (typeof map !== 'undefined' && map) map.flyTo([P.lat, P.lng], 12);
                } catch (e) { if (typeof map !== 'undefined' && map) map.setView([P.lat, P.lng], 12); }
            }, 450);
        }
        // ---------- caligrafia ----------
        function langCalliInit() {
            langLoadFonts();
            langCalli(document.getElementById('lang-calli-in') ? document.getElementById('lang-calli-in').value : 'فلسطين');
        }
        function langLoadFonts() {
            if (!document.getElementById('lang-calli-fonts')) {
                const l = document.createElement('link');
                l.id = 'lang-calli-fonts'; l.rel = 'stylesheet';
                l.href = 'https://fonts.googleapis.com/css2?' + AR_SCRIPTS.filter(s => s.f !== 'Amiri').map(s => 'family=' + s.f.replace(/ /g, '+') + (s.w.includes(';') ? ':wght@' + s.w : '')).join('&') + '&display=swap';
                document.head.appendChild(l);
            }
        }
        function langCalli(t) {
            const box = document.getElementById('lang-calli'); if (!box) return;
            t = String(t || '').trim() || 'فلسطين';
            box.innerHTML = AR_SCRIPTS.map((S, i) => `<figure class="calli-card" style="--i:${i}">
                <div class="calli-txt" lang="ar" dir="rtl" style="--cf:'${S.f}'">${esc(t)}</div>
                <figcaption><b>${esc(S.k)}</b> <small>${esc(S.f)}</small><p>${esc(S.d)}</p>
                <button class="lang-btn" onclick="langCalliPng(${i})">Baixar imagem</button></figcaption></figure>`).join('');
        }
        async function langCalliPng(i) {
            const S = AR_SCRIPTS[i], t = (document.getElementById('lang-calli-in') || {}).value || 'فلسطين';
            try { await document.fonts.load(`700 160px "${S.f}"`, t); } catch (e) {}
            const c = document.createElement('canvas'); c.width = 1600; c.height = 900;
            const x = c.getContext('2d');
            const g = x.createRadialGradient(800, 380, 60, 800, 450, 900); g.addColorStop(0, '#24357a'); g.addColorStop(1, '#0c1433');
            x.fillStyle = g; x.fillRect(0, 0, 1600, 900);
            x.strokeStyle = 'rgba(224,165,38,.5)'; x.lineWidth = 3; x.strokeRect(40, 40, 1520, 820);
            x.fillStyle = '#e8b33f'; x.textAlign = 'center'; x.direction = 'rtl';
            let size = 220; x.font = `700 ${size}px "${S.f}", Amiri, serif`;
            while (x.measureText(t).width > 1360 && size > 50) { size -= 10; x.font = `700 ${size}px "${S.f}", Amiri, serif`; }
            x.fillText(t, 800, 470);
            x.direction = 'ltr'; x.font = '500 30px "Plus Jakarta Sans", sans-serif'; x.fillStyle = 'rgba(243,236,220,.75)';
            x.fillText(`${S.k} · ${S.f} · Al-Mizan`, 800, 800);
            const a = document.createElement('a'); a.download = `caligrafia-${S.k.replace(/[^\w]+/g, '-').toLowerCase()}.png`;
            a.href = c.toDataURL('image/png'); a.click();
        }

        // ---------- números ----------
        function langNumRender() {
            const t = document.getElementById('lang-num-tab'); if (!t) return;
            const names = [['صفر', 'ṣifr'], ['واحد', 'wāḥid'], ['اثنان', 'ithnān'], ['ثلاثة', 'thalātha'], ['أربعة', 'arbaʿa'], ['خمسة', 'khamsa'], ['ستة', 'sitta'], ['سبعة', 'sabʿa'], ['ثمانية', 'thamāniya'], ['تسعة', 'tisʿa']];
            t.innerHTML = names.map(([a, tr], d) => `<button class="num-k" onclick="langSpeak('${a}')" style="--i:${d}"><span lang="ar">${arDigits(d)}</span><b>${d}</b><small lang="ar">${a}</small><small>${tr}</small></button>`).join('');
            langNum('1948');
        }
        function langNum(v) {
            const o = document.getElementById('lang-num-out'); if (!o) return;
            const s = String(v || '').replace(/[^0-9]/g, '').slice(0, 12);
            o.innerHTML = s ? `<span lang="ar" dir="ltr">${arDigits(s)}</span><small>Os algarismos árabes orientais se escrevem da esquerda para a direita, como os nossos, mesmo no meio do texto em árabe.</small>` : '';
        }

        // ---------- cartões de memória: agendador FSRS (3.5.0) ----------
        // Até a 3.4 os cartões usavam caixas de Leitner (chave almizan_srs_v1). Desde a 3.5.0 quem marca a
        // data de cada cartão é o FSRS (biblioteca ts-fsrs 6.0.1, licença MIT, copiada em vendor/ts-fsrs.umd.js).
        // A chave antiga NUNCA é apagada nem reescrita pelo site: ela fica como cópia de resgate do progresso Leitner.
        const SRS_KEY = 'almizan_srs_v1';
        const SRS2_KEY = 'almizan_srs_v2';
        const SRS2_RESCUE_KEY = 'almizan_srs_v2_resgate';
        const SRS_LEITNER_S = [0, 0.25, 1, 3, 7, 16];   // estabilidade (dias) equivalente a cada caixa antiga
        const SRS_ROUND = 12;
        const SRS_STATE = ['Nova', 'Aprendendo', 'Revisão', 'Reaprendendo'];
        const SRS_DECKS = { letras: 'Letras', palavras: 'Palavras', fichas: 'Fichas', erros: 'Erros' };
        const SRS_LIB_ABS = 'https://demoyl.github.io/al_mizan/vendor/ts-fsrs.umd.js';
        let SRSD = null, srsSched = null, srsSchedRet = 0, SRS_READONLY = false;

        function srsLib() { return (window.FSRS && typeof window.FSRS.fsrs === 'function') ? window.FSRS : null; }
        function srsEnsureLib() {
            if (srsLib() || document.getElementById('srs-lib')) return;
            const add = (src, id, onFail) => {
                const t = document.createElement('script');
                t.src = src; t.id = id; t.async = true;
                t.onload = () => { const el = document.getElementById('srs-card'); if (LANG.srsCard && el && el.classList.contains('is-flip')) srsRateUI(true); };
                if (onFail) t.onerror = onFail;
                document.head.appendChild(t);
            };
            add((typeof SITE_BASE === 'string' ? SITE_BASE : '') + 'vendor/ts-fsrs.umd.js', 'srs-lib', () => add(SRS_LIB_ABS, 'srs-lib-2'));   // 3.8.2: ../vendor/ no teste
        }
        function srsRet() { const r = +(appSettings && appSettings.srsRetention); return r >= 0.7 && r <= 0.97 ? r : 0.9; }
        function srsF() {
            const L = srsLib(); if (!L) return null;
            const ret = srsRet();
            if (!srsSched || srsSchedRet !== ret) {
                srsSched = L.fsrs(L.generatorParameters({ request_retention: ret, maximum_interval: 3650, enable_fuzz: true, learning_steps: ['10m'], relearning_steps: ['10m'] }));
                srsSchedRet = ret;
            }
            return srsSched;
        }
        // caixa de Leitner -> estado FSRS de revisão, com a mesma data marcada (nenhum cartão muda de dia na migração)
        function srsMigrate(old) {
            const now = Date.now();
            const box = old && old.box && typeof old.box === 'object' ? old.box : {};
            const out = { v: 2, cards: {}, own: Array.isArray(old && old.own) ? old.own.slice() : [], days: {}, from: Object.keys(box).length ? 'leitner' : 'novo', migratedAt: now };
            Object.entries(box).forEach(([id, b]) => {
                if (!b || typeof b !== 'object') return;
                const k = Math.min(5, Math.max(1, Math.round(+b.b) || 1));
                const st = SRS_LEITNER_S[k];
                const due = Number.isFinite(+b.due) && +b.due > 0 ? +b.due : now;
                out.cards[id] = { due, s: st, d: 5, sd: Math.max(0, Math.round(st)), r: k, l: 0, ls: 0, st: 2, lr: Math.min(now, due - st * 864e5) };
            });
            return out;
        }
        function srsData() {
            if (SRSD) return SRSD;
            const raw = SafeStorage.get(SRS2_KEY);
            let d = null;
            if (raw) { try { d = JSON.parse(raw); } catch (e) { d = null; } }
            SRS_READONLY = false;
            if (d && typeof d === 'object' && typeof d.v === 'number' && d.v > 2) {
                // 3.8.1: cartões gravados por uma versão mais nova do site. Não migra por cima:
                // mostra o que der e não grava nada até a página ser atualizada.
                SRS_READONLY = true;
                if (!srsData._warned) { srsData._warned = true; setTimeout(() => showToast('Seus cartões foram salvos por uma versão mais nova do site. Recarregue a página para continuar revisando.'), 800); }
            } else if (!d || typeof d !== 'object' || d.v !== 2) {
                if (raw) { SafeStorage.set(SRS2_RESCUE_KEY, raw); keepRescue(SRS2_KEY, raw); }   // nunca joga fora um arquivo estragado
                let old = {};
                try { old = JSON.parse(SafeStorage.get(SRS_KEY) || '{}') || {}; } catch (e) { old = {}; }
                d = srsMigrate(old);
                SafeStorage.set(SRS2_KEY, JSON.stringify(d));
            }
            if (!d.cards || typeof d.cards !== 'object') d.cards = {};
            if (!Array.isArray(d.own)) d.own = [];
            if (!d.days || typeof d.days !== 'object') d.days = {};
            if (!Array.isArray(d.err)) d.err = [];
            SRSD = d; LANG.srs = d;
            try { srsData.lido = localStorage.getItem(SRS2_KEY); } catch (e) {}
            return d;
        }
        // 4.0.0: duas abas abertas não apagam mais as revisões uma da outra. Junta cartão por cartão; vale a revisão mais nova.
        function srsJuntar(d, raw) {
            let o = null; try { o = JSON.parse(raw); } catch (e) {}
            if (!o || typeof o !== 'object' || o.v !== d.v) return;
            Object.entries(o.cards || {}).forEach(([k, c]) => { if (!d.cards[k] || ((c && c.lr) || 0) > (d.cards[k].lr || 0)) d.cards[k] = c; });
            (Array.isArray(o.own) ? o.own : []).forEach(w => { if (!d.own.some(x => x[0] === w[0])) d.own.push(w); });
            (Array.isArray(o.err) ? o.err : []).forEach(e => { if (!d.err.some(x => x.id === e.id)) d.err.push(e); });
            Object.entries(o.days || {}).forEach(([k, n]) => { if (typeof n === 'number') d.days[k] = Math.max(n, d.days[k] || 0); else if (d.days[k] === undefined) d.days[k] = n; });
        }
        function srsSave() {
            const d = srsData(); if (SRS_READONLY) return;
            let raw = null; try { raw = localStorage.getItem(SRS2_KEY); } catch (e) {}
            if (raw && srsData.lido && raw !== srsData.lido) srsJuntar(d, raw);
            const s = JSON.stringify(d); SafeStorage.set(SRS2_KEY, s); srsData.lido = s; askPersistentStorage();
        }
        function srsReload() { SRSD = null; srsSched = null; LANG.srsPrev = null; if (LANG.inited) srsInit(); srsRenderHoje(); }
        function srsToLib(c) { return { due: new Date(c.due), stability: c.s, difficulty: c.d, scheduled_days: c.sd, reps: c.r, lapses: c.l, learning_steps: c.ls || 0, state: c.st, last_review: c.lr ? new Date(c.lr) : undefined }; }
        function srsFromLib(k) { return { due: +k.due, s: k.stability, d: k.difficulty, sd: k.scheduled_days, r: k.reps, l: k.lapses, ls: k.learning_steps || 0, st: k.state, lr: k.last_review ? +k.last_review : null }; }
        function srsDayKey(t) { const d = t ? new Date(t) : new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
        function srsStreak() {
            const D = srsData(), d = new Date();
            if (!D.days[srsDayKey(d)]) d.setDate(d.getDate() - 1);
            let n = 0; while (D.days[srsDayKey(d)]) { n++; d.setDate(d.getDate() - 1); }
            return n;
        }
        function srsWhen(ms) {
            const min = Math.max(1, Math.round(ms / 6e4));
            if (min < 60) return `em ${min} min`;
            const h = Math.round(min / 60); if (h < 24) return `em ${h} h`;
            const d = Math.max(1, Math.round(ms / 864e5));
            const dt = new Date(Date.now() + ms);
            if (d === 1) return 'em 1 dia';
            if (d < 300) return `em ${d} dias, ${dt.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' })}`;
            return 'em ' + dt.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' });
        }

        // fichas do grimório: cada linha "Pergunta :: Resposta" vira um cartão; as etiquetas da ficha viram baralhos
        const SRS_GRIM_RE = /^\s*(?:[•\-*·]\s+)?(.+?)\s+::\s+(.+?)\s*$/;
        const SRS_TAG_RE = /(?:^|\s)#([\p{L}\d_\-]{2,})/gu;
        function srsHash(t) { let h = 2166136261; for (const ch of t) { h ^= ch.codePointAt(0); h = Math.imul(h, 16777619) >>> 0; } return h.toString(36); }
        function srsGrimText() { const n = document.getElementById('grimoire-notes'); return (n && n.value) || SafeStorage.get(GRIM_KEY) || ''; }
        function srsGrimCards() {
            const text = srsGrimText(); if (!text.includes('::')) return [];
            const secs = typeof grimParse === 'function' ? grimParse(text) : [{ title: 'Grimório', body: text, tags: [] }];
            const out = [], seen = new Set();
            secs.forEach(sec => {
                const lines = sec.body.split('\n');
                // etiquetas da ficha = as que aparecem fora das linhas de cartão (uma etiqueta na linha vale só para aquele cartão)
                const secTags = new Set();
                lines.forEach(line => { if (!SRS_GRIM_RE.test(line)) for (const x of line.matchAll(SRS_TAG_RE)) secTags.add(x[1].toLowerCase()); });
                lines.forEach(line => {
                const m = line.match(SRS_GRIM_RE); if (!m) return;
                const lineTags = [...line.matchAll(SRS_TAG_RE)].map(x => x[1].toLowerCase());
                const q = m[1].replace(SRS_TAG_RE, ' ').replace(/\s+/g, ' ').trim();
                const a = m[2].replace(SRS_TAG_RE, ' ').replace(/\s+/g, ' ').trim();
                if (!q || !a || q.length > 400) return;
                const id = 'G' + srsHash(q.toLowerCase());
                if (seen.has(id)) return; seen.add(id);
                out.push({ id, f: q, b: a, s: 'Ficha: ' + sec.title, txt: true, tags: [...new Set([...secTags, ...lineTags])] });
                });
            });
            return out;
        }
        function srsDeckCards(deck, tag) {
            deck = deck || LANG.srsDeck;
            if (deck === 'letras') return AR_LETTERS.map(L => ({ id: 'L' + L.c, f: L.c, b: L.t, s: L.s.split('.')[0] + '.', say: L.n }));
            if (deck === 'fichas') { const all = srsGrimCards(); return tag ? all.filter(c => c.tags.includes(tag)) : all; }
            if (deck === 'erros') return srsData().err.map(e => ({ id: e.id, f: e.f, b: e.b, s: e.s || 'Pergunta que você errou', txt: true, tags: [] }));
            const own = srsData().own.map(o => ({ id: 'W' + o[0], f: o[0], b: o[1], s: o[2], say: o[0] }));
            const roots = [];
            AR_ROOTS.forEach(R => R.w.forEach(w => roots.push({ id: 'W' + w[0], f: w[0], b: w[1], s: w[2] + ' · raiz ' + R.r, say: w[0] })));
            const seen = new Set();
            return own.concat(roots).filter(c => !seen.has(c.id) && seen.add(c.id));
        }
        function srsInit() { srsData(); srsEnsureLib(); srsStart(); }
        function srsDeck(d) {
            LANG.srsDeck = SRS_DECKS[d] ? d : 'letras'; LANG.srsTag = '';
            document.querySelectorAll('[data-srs-deck]').forEach(b => b.classList.toggle('is-on', b.dataset.srsDeck === LANG.srsDeck));
            srsStart();
        }
        function srsTag(t) { LANG.srsTag = t || ''; srsStart(); }
        function srsSay() { const c = LANG.srsCard; if (c && c.say) langSpeak(c.say, c.f); }
        function srsAddWord(w, t, pt) {
            const D = srsData();
            if (D.own.some(o => o[0] === w)) { showToast('Essa palavra já tem cartão em "Palavras".'); return; }
            D.own.unshift([w, t, pt]); srsSave();
            showToast('Cartão criado em "Palavras".');
            if (LANG.srsDeck === 'palavras') srsStart();
            srsRenderHoje();
        }
        // 3.6.0: pergunta errada (ou acertada no chute) vira cartão no baralho Erros e volta no dia seguinte
        function srsTomorrow() { const d = new Date(); d.setDate(d.getDate() + 1); d.setHours(6, 0, 0, 0); return +d; }
        function srsAddErr(f, b, src) {
            f = String(f || '').replace(/\s+/g, ' ').trim().slice(0, 400);
            b = String(b || '').replace(/\s+/g, ' ').trim().slice(0, 700);
            if (!f || !b) return null;
            const D = srsData(), id = 'E' + srsHash(f.toLowerCase()), now = Date.now();
            const old = D.err.find(e => e.id === id);
            if (old) { old.b = b; old.s = src || old.s; old.n = (old.n || 1) + 1; old.at = now; }
            else { D.err.unshift({ id, f, b, s: src || '', at: now, n: 1 }); if (D.err.length > 600) D.err.length = 600; }
            const t = srsTomorrow(), x = D.cards[id];
            if (!x) D.cards[id] = { due: t, s: 0, d: 0, sd: 0, r: 0, l: 0, ls: 0, st: 0, lr: null };
            else if (x.due > t) x.due = t;
            srsSave();
            try { srsRenderHoje(); } catch (e) {}
            return id;
        }
        function srsGoErr() {
            switchTab('arabe');
            setTimeout(() => {
                langInit(); srsDeck('erros');
                const sec = document.getElementById('lang-cartoes');
                if (sec && sec.scrollIntoView) sec.scrollIntoView({ behavior: motionOff() ? 'auto' : 'smooth', block: 'start' });
            }, 120);
        }
        function srsAddRoot(ri, wi) { const w = AR_ROOTS[ri].w[wi]; if (w) srsAddWord(w[0], w[1], w[2]); }
        function srsReset() {
            const nome = SRS_DECKS[LANG.srsDeck] + (LANG.srsTag ? ' #' + LANG.srsTag : '');
            if (!confirm(`Zerar o progresso do baralho ${nome}? Os cartões continuam, só voltam a ser novos.`)) return;
            const D = srsData();
            srsDeckCards(LANG.srsDeck, LANG.srsTag).forEach(c => delete D.cards[c.id]); srsSave(); srsStart(); srsRenderHoje();
        }
        function srsSummary() {
            const D = srsData(), now = Date.now(), out = { due: 0, fresh: 0, by: {}, next: Infinity };
            Object.keys(SRS_DECKS).forEach(k => {
                let due = 0, fresh = 0;
                srsDeckCards(k, '').forEach(c => { const x = D.cards[c.id]; if (!x) fresh++; else if (x.due <= now) due++; else out.next = Math.min(out.next, x.due); });
                out.by[k] = { due, fresh }; out.due += due; out.fresh += fresh;
            });
            return out;
        }
        // página Hoje: quantos cartões venceram e um botão que abre a rodada
        function srsRenderHoje() {
            const el = document.getElementById('hoje-srs'); if (!el) return;
            let S; try { S = srsSummary(); } catch (e) { el.innerHTML = ''; return; }
            const st = srsStreak();
            const parts = Object.keys(SRS_DECKS).filter(k => S.by[k].due).map(k => `${S.by[k].due} em ${SRS_DECKS[k]}`);
            let h;
            if (S.due) h = `<p class="hoje-srs-n"><b>${S.due}</b> ${S.due === 1 ? 'cartão esperando revisão' : 'cartões esperando revisão'}</p><p class="hoje-muted">${parts.join(', ')}.</p>`;
            else h = `<p class="hoje-srs-n"><b>0</b> cartões para revisar agora</p><p class="hoje-muted">${isFinite(S.next) ? 'O próximo volta ' + srsWhen(S.next - Date.now()) + '.' : 'Nenhum cartão foi estudado ainda.'}${S.fresh ? ` Há ${S.fresh} cartões novos para ver pela primeira vez.` : ''}</p>`;
            const btn = S.due ? 'Revisar agora' : (S.fresh ? 'Estudar cartões novos' : 'Abrir os cartões');
            el.innerHTML = h + `<div class="hoje-srs-act"><button class="hist-play" onclick="srsGoReview()">${btn}</button>${st >= 2 ? `<span class="hoje-muted">Você revisou ${st} dias seguidos.</span>` : ''}</div>`;
        }
        function srsGoReview() {
            const S = srsSummary();
            const best = Object.keys(SRS_DECKS).sort((a, b) => (S.by[b].due - S.by[a].due) || (S.by[b].fresh - S.by[a].fresh))[0] || 'letras';
            switchTab('arabe');
            setTimeout(() => {
                langInit(); srsDeck(best);
                const sec = document.getElementById('lang-cartoes');
                if (sec && sec.scrollIntoView) sec.scrollIntoView({ behavior: motionOff() ? 'auto' : 'smooth', block: 'start' });
            }, 120);
        }

