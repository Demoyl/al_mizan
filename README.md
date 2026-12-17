# Al-Mizan

Atlas de estudos de geografia da Palestina, crítica do valor, pensamento árabe, cinema e música, com dados que se atualizam sozinhos.

Feito por Vitor, para Julha.

- Site: https://demoyl.github.io/al_mizan/
- Versão atual: 3.7.0
- Página de teste: https://demoyl.github.io/al_mizan/teste/
- Áudios: pasta `audio/` (pronúncia árabe e narração), gerados com `ferramentas/audio/gerar_audios.bat` no PC.
- As anotações (grimório, cofre, lista de filmes) ficam guardadas só no navegador de cada aparelho. Para levar de um aparelho a outro, use Ajustes → Baixar backup completo / Restaurar backup.

## Modo offline e instalação (desde a 3.7.0)

- `sw.js` (service worker) guarda o site, as bibliotecas de `vendor/` e os áudios no aparelho, para abrir sem internet. Notícias e dados ao vivo nunca ficam presos no cache.
- Ao publicar uma versão nova, mude `VERSION` no topo do `sw.js` junto com `APP_VERSION` no `index.html`; assim os aparelhos trocam o cache antigo.
- Para desligar o modo offline numa emergência: troque o conteúdo do `sw.js` por `self.addEventListener('install', () => self.skipWaiting()); self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.map(k => caches.delete(k)))).then(() => self.registration.unregister())));` e publique.
- `manifest.webmanifest` e a pasta `icons/` permitem instalar na tela inicial.
- O estilo (Tailwind 2.2.19) vai embutido no `index.html`, só com as classes usadas. Para refazer depois de usar classes novas: veja `tools/tailwind/` (o comando está no comentário do `tailwind.config.js`).

