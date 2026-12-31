# Al-Mizan NOVO: contexto do projeto
Atualizado em 30/12/2026. Começou como cópia da 4.9.3; virou o oficial na 5.6.0.

## Regras que não mudam
- Só se mexe em `novo/`. O oficial (raiz) só muda com o ok do Vitor. `classico/` e `teste/` estão congelados na 4.9.4.
- Regressão zero: nada da lista abaixo some. Nada é reescrito do zero.
- ALCOA: todo número tem fonte e data na tela. O que não se achou é escrito "Não encontrado". Nada inventado.
- Texto curto, palavras simples. O resto fica em caixas que abrem. Peça nova diz o que tem a ver com a Palestina.
- Sem chave privada no site (GitHub Pages é público).
- Dados salvos: só chaves novas `almizan_*`; não apagar nem mudar formato das antigas; chave nova entra no backup e na restauração (`js/estudo-backup.js`).

## O que é
Site estático, sem build: `index.html`, `css/`, `js/` (scripts clássicos, funções globais), `data/`, `vendor/`. Bibliotecas comuns em `../vendor/`.
- `js/separa.js` é o PRIMEIRO script: dá memória própria ao novo (marca `novo:` em localStorage, sessionStorage e IndexedDB; teto de 2 milhões de letras). Tirar só se o novo virar oficial.
- Versão: `APP_VERSION` e lista de novidades em `js/navegacao.js`; `?v=` no `index.html`. Ao passar para a raiz, trocar também `VERSION` no `sw.js` e a versão no `README.md`. Função nova ganha entrada em `js/ajuda.js`.
- Carregamento sob demanda: `capitalArmar`, `antartidaArmar`, `blocosCarregar`, `ceuCarregar` em `js/navegacao.js`; `libLoad` em `js/base.js`.
- Conteúdo de fora passa por `esc()` e `safeUrl()`.

## Recursos protegidos (conferidos no código em 26/12/2026)
| Aba | Chave | O que não pode sumir |
|---|---|---|
| Hoje | `hoje` | contadores, últimas notícias, revisar agora, treino misturado, o que você sabe, verbete, neste dia, continuar no grimório |
| Atlas | `mapa` | mapa, câmeras, fundos, camadas, Nakba (Wikidata), medir distância, dossiês, soberania vertical, rotas do capital, terra em bloco, visto do céu, quem fotografa Gaza (órbita), soberania vertical em 3D (js/soberania-3d.js, usa o perfil de soberania.js), setores de Gaza |
| Território | `territorio` | A Palestina no tempo, comparar fases, fotos de 1940, da órbita à folha, teste rápido |
| Notícias | `timemachine` | ao vivo e arquivo |
| Economia | `economia` | seis fases, trabalho, atividades |
| Capital | `capital` | seis cenas 3D, ensaios, empresas com fontes |
| Estante | `estante` | textos guiados |
| Livros | `livros` | 200 livros, leitura, download, Kindle |
| Pensamento | `filosofia` | mil anos, quem conversa com quem, conceitos, desafio, estudos, nota contra anacronismo, busca Crossref |
| Árabe | `arabe` | alfabeto, oficina, raízes, lugares, desafio, caligrafia, números, cartões |
| Artes | `artes` | cinema, oficinas, tatreez, estrelas, maqam, ritmos, instrumentos, vozes |
| Cozinha | `cozinha` | receitas, fotos, áudio |
| Clemesha | `clemesha` | acompanhamento da historiadora Arlene Clemesha (não é tema espacial) |
| Clima | `clima` | temperaturas, mapa térmico, corte, El Niño, falha metabólica, água e IA |
| Antártida | `antartida` | gelo, donos, degelo, comparação de fotos |
| Grimório | `biblioteca` | notas, versões, teia, aparência, backup |
Também: Ajustes, busca do site na barra do topo (`js/busca.js`: peça nova entra em `fontes()`, sinônimo em `SIN`; `responde()` monta a resposta só com frases que já estão no site, com a origem, e diz quando não há; nada do que se escreve sai do aparelho, salvo ao tocar em "Wikipédia"), ajuda "!", relato de erro, avisos de método de cada quadro.

## Unidades e referenciais
- SI. Distância em km, altura em m (km na órbita). Ângulo em graus na tela e em radianos na conta. Data dd/mm/aaaa.
- Mapas: WGS84. Órbita: ver `MISSION.md`.

## Serviços de fora e limites
| Serviço | Uso | Limite | Fonte |
|---|---|---|---|
| Open-Meteo (e Marine) | clima e mar | 600/min, 5.000/h, 10.000/dia, 300.000/mês; uso não comercial | open-meteo.com/en/terms |
| Crossref | artigos | público: 5 pedidos por janela, 1 por vez; com e-mail: 10 e 3. Janela no cabeçalho `x-rate-limit-interval` | crossref.org, Access and authentication |
| CelesTrak | órbitas | 1 download a cada 2 h por conjunto; parar em erro 403 | celestrak.org, gp-data-formats |
| GDELT DOC 2.0 | notícias | taxa: Não encontrado na página oficial; o site espaça os pedidos (`gdeltFetch`) | blog.gdeltproject.org |
| NOAA CPC | ONI e RONI | taxa: Não encontrado; arquivo mensal | cpc.ncep.noaa.gov/data/indices |
| NASA GIBS, Esri, Terrain Tiles, Wikipédia, Wikidata, Wikimedia, Banco Mundial, rss2json, Internet Archive | imagens, textos, dados | limite: Não encontrado (falta conferir) | |
Leitura barrada pelo navegador usa `fetchOfficialText` (`js/clima-elnino.js`), que confere o formato antes de aceitar.

## Testes
Rodar antes de publicar: fumaça nas 16 abas, separação da memória e o teste da peça mudada, em 390 e 1280 px. Sem aparelho real, sem Safari e sem os serviços de fora: dizer isso no relato.

## Testes
`npm i --no-save @playwright/test && npx playwright test -c novo/testes` (na raiz): 16 abas em celular e computador, Crossref, cartões, órbitas guardadas, maquete e valores que faltam.

## Satélites aposentados
Terra parou em 01/12/2026 e Suomi NPP em 02/11/2026. `js/ceu.js` troca para o NOAA-20 nessas datas; à noite usa `VIIRS_NOAA20_DayNightBand_At_Sensor_Radiance`, a mesma medida da antiga.

## Endereços (30/12/2026)
Raiz: oficial (5.7.1, saído de `novo/`). `classico/`: 4.9.4 guardada; lê os dados do oficial e escreve só na gaveta `classico:`. `teste/`: 4.9.4 congelada. `novo/`: 5.9.0-novo, onde se constrói; gaveta `novo:`. Ao passar a 5.9.0 para a raiz, pôr `js/busca.js` e `css/busca.css` na lista CORE do `sw.js`. Nada passa de `novo/` para a raiz sem o ok do Vitor.
