# Al-Mizan

Atlas de estudos de geografia da Palestina, crítica do valor, pensamento árabe, cinema e música, com dados que se atualizam sozinhos.

Feito por Vitor, para Julha.

- Versão atual: 5.7.1 (30/12/2026). O que mudou em cada versão aparece no site, em Ajustes → Dados e versão.
- Versão de destaque: 5.6.0, quando o site novo virou o oficial.

| Endereço | Pasta | Versão | Para que serve |
|---|---|---|---|
| https://demoyl.github.io/al_mizan/ | raiz | 5.7.1 | site oficial |
| https://demoyl.github.io/al_mizan/novo/ | `novo/` | 5.9.0-novo | prévia, onde se constrói a próxima versão; tem memória separada |
| https://demoyl.github.io/al_mizan/classico/ | `classico/` | 4.9.4-guardada | o site anterior, guardado |
| https://demoyl.github.io/al_mizan/teste/ | `teste/` | 4.9.4-teste | página de teste antiga, congelada |

- Áudios: pasta `audio/` (pronúncia árabe e narração), gerados no PC. O programa que gera os áudios não está neste repositório.
- As anotações (grimório, cofre, lista de filmes) ficam guardadas só no navegador de cada aparelho. Para levar de um aparelho a outro, use Ajustes → Baixar backup completo / Restaurar backup.

## Modo offline e instalação (desde a 3.7.0)

- `sw.js` (service worker) guarda o site, as bibliotecas de `vendor/` e os áudios no aparelho, para abrir sem internet. Notícias e dados ao vivo nunca ficam presos no cache.
- Ao publicar uma versão nova, mude `VERSION` no topo do `sw.js` junto com `APP_VERSION` em `js/navegacao.js`; assim os aparelhos trocam o cache antigo.
- Para desligar o modo offline numa emergência: troque o conteúdo do `sw.js` por `self.addEventListener('install', () => self.skipWaiting()); self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.map(k => caches.delete(k)))).then(() => self.registration.unregister())));` e publique.
- `manifest.webmanifest` e a pasta `icons/` permitem instalar na tela inicial.
- O estilo (Tailwind 2.2.19) fica em `css/tailwind.css`, só com as classes usadas. Para refazer depois de usar classes novas: veja `tools/tailwind/` (o comando está no comentário do `tailwind.config.js`).

## Onde fica cada coisa (desde a 3.8.0)

- `index.html`: só a estrutura das páginas.
- `css/app.css`: o estilo próprio do site. `css/tailwind.css`: o Tailwind enxuto.
- `js/`: o código, dividido por aba. As partes carregam em ordem pelo `index.html` e dividem as mesmas variáveis globais, então a ordem das tags `<script>` importa.
- `data/dados-base.js`: os dados grandes (regiões do Atlas, Capital, pensadores, tarot, biblioteca). Ficou em `.js`, não em JSON, para continuar carregando junto com a página, sem espera.
- `novo/`, `classico/` e `teste/` têm `css/`, `js/` e `data/` próprios.

## Ao publicar uma versão nova

O mesmo número tem que aparecer em todos estes lugares:

1. `APP_VERSION` e a lista de novidades (`APP_CHANGELOG`) em `js/navegacao.js`.
2. O `?v=` das tags no `index.html`.
3. `VERSION` no `sw.js`. Arquivo novo também entra nas listas dele.
4. "Versão atual" e a tabela no começo deste README.

O trabalho é feito e testado em `novo/` e só depois passa para a raiz.
