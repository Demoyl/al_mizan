// Testes do Al-Mizan novo. Uso, na raiz do repositório:
//   npm i --no-save @playwright/test && npx playwright test -c novo/testes
import { defineConfig } from '@playwright/test';
export default defineConfig({
  testDir: '.', timeout: 120_000, workers: 1, retries: 0, reporter: [['list']],
  use: {
    baseURL: 'http://127.0.0.1:8899/novo/', locale: 'pt-BR', timezoneId: 'America/Sao_Paulo', serviceWorkers: 'block',
    channel: 'chrome', reducedMotion: 'reduce',
    launchOptions: { args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] },
  } as any,
  projects: [
    { name: 'celular', use: { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true } },
    { name: 'computador', use: { viewport: { width: 1280, height: 860 } } },
  ],
  webServer: { command: 'python3 -m http.server 8899 --bind 127.0.0.1', cwd: '../..', url: 'http://127.0.0.1:8899/novo/index.html', reuseExistingServer: true, stderr: 'ignore' },
});
