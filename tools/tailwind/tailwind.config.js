// Gera o Tailwind 2.2.19 só com as classes que aparecem no index.html, em js/ e em data/ (usado desde a 3.7.0).
// Como rodar (de dentro desta pasta, com o Node instalado):
//   npm install tailwindcss@2.2.19 postcss@8 autoprefixer@10
//   BROWSERSLIST="> 0.2%, last 2 versions, Firefox ESR, not dead, iOS >= 12, Safari >= 12" \
//     NODE_ENV=production npx tailwindcss -c ./tailwind.config.js -i ./entrada.css -o ./saida.css --minify
// Depois, troque o conteúdo de css/tailwind.css pelo saida.css e copie css/ para teste/.
module.exports = {
  purge: {
    enabled: true,
    content: ['../../index.html', '../../js/*.js', '../../data/*.js'],
    // qualquer palavra do arquivo conta como classe possível, inclusive as que o JavaScript monta em texto
    options: { defaultExtractor: c => c.match(/[^<>"'`\s]*[^<>"'`\s:]/g) || [] }
  },
  darkMode: false,
  theme: { extend: {} },
  variants: { extend: {} },
  plugins: []
};
