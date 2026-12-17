# Bibliotecas copiadas para o repositório

- `ts-fsrs.umd.js`: ts-fsrs 6.0.1 (Open Spaced Repetition), arquivo `dist/index.umd.js` do pacote npm, sem alterações. Licença MIT em `ts-fsrs.LICENSE.txt`. SHA-256 do pacote `ts-fsrs-6.0.1.tgz`: `34651023d81777304ee9f07bd456620e0cccd823e36f0e5c667b234ce204e3e1`. Usada pelos cartões de memória (agendador FSRS) desde a versão 3.5.0.
- `leaflet/`: Leaflet 1.9.4, arquivos `dist/leaflet.js`, `dist/leaflet.css` e `dist/images/` do pacote npm, sem alterações. Licença BSD-2 em `leaflet/LICENSE.txt`. Usada pelos mapas (Mapa, Clima, Território) desde a 3.7.0, carregada só quando a aba precisa.
- `chart/`: Chart.js 4.6.3, arquivo `dist/chart.umd.min.js` do pacote npm, sem alterações. Licença MIT em `chart/LICENSE.md`. Usada pelos gráficos da Economia desde a 3.7.0, carregada só quando a aba abre.
- Se um arquivo daqui faltar, o site tenta o mesmo arquivo pela CDN (unpkg ou jsDelivr), com a mesma conferência de integridade (SRI).

