import { test, expect, Page } from '@playwright/test';

const ABAS = ['hoje', 'mapa', 'territorio', 'timemachine', 'economia', 'capital', 'estante', 'livros', 'filosofia', 'arabe', 'artes', 'cozinha', 'clemesha', 'clima', 'antartida', 'biblioteca'];
type Rede = { crossref: 'ok' | 'vazio' | '429' | 'cai' };
let rede: Rede, erros: string[];

// Nada sai para a internet: o que é de fora recebe uma resposta combinada ou cai.
async function abre(page: Page) {
  rede = { crossref: 'cai' }; erros = [];
  page.on('pageerror', e => erros.push(String(e)));
  page.on('console', m => { if (m.type() === 'error' && !/ERR_|Failed to load resource|CORS|blocked by/i.test(m.text())) erros.push(m.text()); });
  await page.route('**/*', async r => {
    const u = r.request().url(), cors = { 'access-control-allow-origin': '*' };
    if (u.startsWith('http://127.0.0.1')) return r.continue();
    if (u.includes('api.crossref.org')) {
      if (rede.crossref === '429') return r.fulfill({ status: 429, body: '', headers: cors });
      if (rede.crossref !== 'cai') return r.fulfill({ json: { message: { items: rede.crossref === 'vazio' ? [] : [{ title: ['Título <b>de teste</b>'], author: [{ family: 'Teste', given: 'T' }], URL: 'https://doi.org/10.1/x', DOI: '10.1/x' }] } }, headers: cors });
    }
    return r.abort();
  });
  await page.goto('index.html');
  await page.waitForFunction(() => typeof (window as any).switchTab === 'function');
  await page.waitForTimeout(800);
  await page.evaluate(() => document.querySelectorAll('#intro-overlay').forEach(e => e.remove()));
}
const vai = async (page: Page, aba: string) => {
  await page.evaluate(a => (window as any).switchTab(a), aba);
  await expect(page.locator('#sec-' + aba)).toHaveClass(/active/, { timeout: 25_000 });
};
test.beforeEach(async ({ page }) => { await abre(page); });
test.afterEach(() => { expect(erros, 'erros na página').toEqual([]); });

for (const aba of ABAS) {
  test(`aba ${aba}: abre, tem conteúdo e cabe na tela`, async ({ page }) => {
    await vai(page, aba); await page.waitForTimeout(1500);
    expect((await page.locator('#sec-' + aba).innerText()).trim().length).toBeGreaterThan(200);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
    // todo texto em árabe diz a língua e a direção
    const semLingua = await page.evaluate(a => { const w = document.createTreeWalker(document.getElementById('sec-' + a)!, NodeFilter.SHOW_TEXT), o: string[] = []; while (w.nextNode()) { const n = w.currentNode, t = n.textContent!.trim(); if (/[\u0600-\u06FF]{3,}/.test(t) && t.replace(/[^\u0600-\u06FF]/g, '').length > t.length * .6 && !n.parentElement!.closest('[lang^=ar], script, style, textarea, option')) o.push(t.slice(0, 40)); } return o; }, aba);
    expect(semLingua, 'árabe sem lang="ar"').toEqual([]);
    // imagem sem alt, botão sem nome
    const semNome = await page.evaluate(a => [...document.querySelectorAll(`#sec-${a} img:not([alt]), #sec-${a} button`)].filter(e => (e as HTMLElement).offsetParent && (e.tagName === 'IMG' || !(e.textContent!.trim() || e.getAttribute('aria-label') || e.getAttribute('title') || e.querySelector('img[alt]')))).map(e => e.outerHTML.slice(0, 90)), aba);
    expect(semNome, 'sem nome para leitor de tela').toEqual([]);
  });
}

test('Crossref: acha, vem vazio, recusa (429) e cai', async ({ page }) => {
  await vai(page, 'filosofia'); const c = page.locator('#live-papers-container'), busca = async (m: Rede['crossref']) => { rede.crossref = m; await page.evaluate(() => (window as any).fetchLiveAcademicPapers()); };
  await busca('cai'); await expect(c).toContainText('Tentar de novo');
  await busca('ok'); await expect(c).toContainText(/teste/i); await expect(c.locator('b', { hasText: 'de teste' })).toHaveCount(0);
  await busca('429'); await expect(c).toContainText('429');
  await busca('vazio'); await expect(c).toContainText('Nenhum artigo');
});

test('cartões: virar, responder, e a resposta continua depois de recarregar', async ({ page }) => {
  await vai(page, 'arabe'); const carta = page.locator('#srs-card'); await carta.scrollIntoViewIfNeeded();
  await page.waitForFunction(() => typeof (window as any).FSRS?.fsrs === 'function', null, { timeout: 20_000 });
  await carta.click(); await expect(carta).toHaveClass(/is-flip/);
  await expect(page.locator('#srs-r3')).toContainText('volta');
  const id = await page.evaluate('LANG.srsCard && LANG.srsCard.id') as string; expect(id).toBeTruthy();
  await page.locator('.srs-btn.r2').click(); await page.waitForTimeout(500);
  const guardado = () => page.evaluate(() => JSON.parse(localStorage.getItem('almizan_srs_v2') || '{}').cards || {});
  const antes = await guardado(); expect(Object.keys(antes)).toContain(id);
  await page.reload(); await page.waitForFunction(() => typeof (window as any).switchTab === 'function'); await page.waitForTimeout(800);
  expect(await guardado()).toEqual(antes);
});

test('Quem fotografa Gaza: sem CelesTrak usa as órbitas guardadas e diz a data', async ({ page }) => {
  await vai(page, 'mapa'); await page.locator('#orb').scrollIntoViewIfNeeded();
  await expect(page.locator('#ob-lista button')).toHaveCount(5, { timeout: 60_000 });
  await expect(page.locator('#ob-de')).toContainText('25/12/2026');
});

test('Soberania vertical: maquete, três cartões e o desenho de reserva', async ({ page }) => {
  await vai(page, 'mapa'); await page.locator('#sv').scrollIntoViewIfNeeded();
  await page.waitForFunction(() => (window as any).SV3D?.E, null, { timeout: 90_000 });
  await expect(page.locator('#sv-aviso')).toContainText('altura exagerada');
  for (const f of ['ceu', 'sup', 'sub']) { await page.evaluate(i => document.getElementById('sv-b-' + i)!.click(), f); await expect(page.locator(`#sv-p-${f} .sv-c-h`)).toBeVisible(); }
  await page.evaluate(() => (document.querySelector('[data-sv-modo=corte]') as HTMLElement).click());
  await expect(page.locator('#sv-corpo svg.sv-corte')).toBeVisible();
});

test('Clima: valor que falta aparece como "Não encontrado"', async ({ page }) => {
  await vai(page, 'clima'); await page.locator('#en-graf').scrollIntoViewIfNeeded();
  await page.evaluate(() => (document.querySelector('[data-en=oni]') as HTMLElement).click());
  await expect(page.locator('#en-le')).toContainText('Não encontrado');
});

// ---------- 5.8.0: busca do site ----------
test('Busca: entende a frase, a grafia e o erro de digitação', async ({ page }) => {
  await page.evaluate(() => (window as any).BUSCA.baixa());
  const topo = (q: string) => page.evaluate(x => { const r = (window as any).BUSCA.procura(x).R[0]; return r ? r.o.c + '|' + r.o.t : ''; }, q);
  for (const [q, certo] of [['quem foi Darwich', 'pessoa|Mahmoud Darwish'], ['kanafany', 'pessoa|Ghassan Kanafani'], ['receita com beringela', 'coz|Maqluba'], ['receita de grao de bico sem carne', 'coz|Hummus'], ['casa em árabe', 'arabe|bayt: casa'], ['دير ياسين', 'lugar|Deir Yassin'], ['onde fica Hebron', 'lugar|Hebron'], ['qual a área da Cisjordânia', 'num|Área: Cisjordânia'], ['nakba', 'tempo|Guerra de 1948 / Nakba'], ['sabao de nablus', 'arte|Sabão de Nablus'], ['receitas', 'parte|Cozinha']])
    expect(await topo(q), q).toContain(certo);
  expect(await topo('zzzxqw')).toBe('');
});

test('Busca: abre pela barra e pelo teclado, filtra, leva ao lugar e não manda nada para fora', async ({ page }) => {
  const fora: string[] = []; page.on('request', r => { if (!r.url().includes('127.0.0.1') && /darwish/i.test(r.url())) fora.push(r.url()); });
  await page.locator('.bu-campo').click(); await expect(page.locator('#bu-q')).toBeFocused();
  await page.evaluate(() => (window as any).BUSCA.baixa()); await page.fill('#bu-q', 'darwish');
  await expect(page.locator('#bu-o0')).toContainText('Mahmoud Darwish'); await expect(page.locator('#bu-q')).toHaveAttribute('aria-activedescendant', 'bu-o0');
  await page.locator('.bu-chips [data-c="livro"]').click(); await expect(page.locator('#bu-res [role=group]')).toHaveCount(1);
  await page.locator('.bu-chips [data-c=""]').click(); expect(fora).toEqual([]);
  await page.locator('#bu-q').press('Enter'); await expect(page.locator('#bu')).toBeHidden(); await expect(page.locator('#sec-filosofia')).toBeVisible(); await expect(page.locator('#th-panel h3')).toContainText('Darwish');
  await page.keyboard.press('Control+k'); await expect(page.locator('#bu')).toBeVisible(); await page.fill('#bu-q', '<img src=x onerror=alert(1)>'); await expect(page.locator('#bu img')).toHaveCount(0);
  await page.keyboard.press('Escape'); await expect(page.locator('#bu')).toBeHidden();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test('Busca: responde ali mesmo, com a origem, e diz quando o site não sabe', async ({ page }) => {
  await page.evaluate(() => (window as any).BUSCA.baixa());
  const r = (q: string) => page.evaluate(x => { const a = (window as any).BUSCA.responde(x); return a && [a.t, a.nada, a.nota, a.v, a.tx, ...(a.itens || []).map((i: any) => i.r + ' ' + i.tx + ' ' + i.de)].filter(Boolean).join(' | '); }, q);
  for (const [q, certo] of [['quem foi Darwish', 'O poeta nacional palestino'], ['o que é a Nakba', 'mais de 700 mil palestinos'], ['como se diz água em árabe', '“água” em árabe: māʾ'], ['casa em árabe', 'ou dār'], ['qual a área da Cisjordânia', '5.655 km²'], ['população de Gaza', '2,1 milhões'], ['filmes do Elia Suleiman', 'O site tem 4 filmes para “Elia Suleiman”'], ['musakhan', 'serve 4 pessoas'], ['lenin', 'Não achei “lenin” escrito assim'], ['quem foi lenin', 'O site não explica “lenin”'], ['quem foi arafat', 'O site não explica “arafat”'], ['hamas', 'não tem uma página só sobre isto'], ['quantos habitantes tem Hebron', 'não tem esse número'], ['como se diz cachorro em árabe', 'não ensina a dizer “cachorro”'], ['zzzxqw', 'O site não tem nada sobre “zzzxqw”']])
    expect(await r(q), q).toContain(certo);
  const fora: string[] = []; page.on('request', q => { if (q.url().includes('wikipedia.org') && q.url().includes('gsrsearch')) fora.push(q.url()); });
  await page.route('https://pt.wikipedia.org/w/api.php**', q => q.fulfill({ headers: { 'access-control-allow-origin': '*' }, json: { query: { pages: { 1: { title: 'Albert <b>Einstein</b>', extract: 'Foi um físico. <img src=x onerror=alert(1)>', fullurl: 'https://pt.wikipedia.org/wiki/Albert_Einstein' } } } } }));
  await page.evaluate(() => (window as any).BUSCA.abre('quem foi einstein')); await expect(page.locator('.bu-ra')).toContainText('O site não tem nada sobre “einstein”'); expect(fora).toEqual([]);
  await page.locator('.bu-ra [data-wk]').click(); await expect(page.locator('.bu-wk')).toContainText('Foi um físico.'); await expect(page.locator('.bu-wk img, .bu-wk b')).toHaveCount(0); expect(fora.length).toBe(1);
  await page.fill('#bu-q', 'gaza'); await expect(page.locator('.bu-ra h2')).toContainText('Faixa de Gaza'); await expect(page.locator('.bu-wk')).toBeEmpty(); await expect(page.locator('.bu-ra')).toContainText('365 km²');
  await page.locator('.bu-ra li button').last().click(); await expect(page.locator('#bu')).toBeHidden();
});

test('Busca: acha o que ela escreveu no grimório', async ({ page }) => {
  await vai(page, 'biblioteca'); await page.locator('#grimoire-notes').fill('=== Ideia sobre pedreiras ===\nA marmoraria de Hebron e o calcário.');
  await page.evaluate(() => (window as any).BUSCA.abre('marmoraria')); await expect(page.locator('#bu-o0')).toContainText('Ideia sobre pedreiras');
});

// ---------- 5.7.1 ----------
test('Gaza agora: hora de Gaza, e uma estação que falha não derruba as outras', async ({ page }) => {
  await page.clock.setFixedTime(new Date('2026-12-30T16:26:00Z'));   // 13:26 no Brasil, 18:26 em Gaza
  await page.route('https://api.open-meteo.com/**', r => r.request().url().includes('latitude=32.82') ? r.fulfill({ status: 429, json: { error: true }, headers: { 'access-control-allow-origin': '*' } }) : r.fulfill({ json: { current: { temperature_2m: 17.3, relative_humidity_2m: 60, wind_speed_10m: 5, surface_temperature: 16, shortwave_radiation: 0 } }, headers: { 'access-control-allow-origin': '*' } }));
  await page.evaluate(() => (window as any).fetchLiveLevanteWeather());
  await expect(page.locator('#hoje-stat-temp-l')).toContainText('18:26'); await expect(page.locator('#hoje-stat-temp')).toContainText('17,3');
  expect(await page.evaluate('liveStationsData.map(s => s.live)')).toEqual([true, true, true, false, true]);
});

test('Clemesha: referências aparecem enquanto as fontes não respondem, e os temas acertam a palavra', async ({ page }) => {
  await page.route(/allorigins|corsproxy|codetabs|rss2json|gdelt|piped|invidious|nadeko|yewtu/, () => { /* não responde */ });
  await page.evaluate('CLEM.items = []; CLEM.loading = false; void clemFetch()');
  await vai(page, 'clemesha'); await expect(page.locator('#clem-feed article')).toHaveCount(4, { timeout: 4000 });
  const t = (s: string) => page.evaluate(x => (window as any).eval('clemThemesOf')({ title: x }), s);
  expect(await t('Desfazendo mitos sobre o Irã')).toEqual(['Irã']); expect(await t('A primeira aula do monumento')).toEqual([]); expect(await t('ONU vota sobre Gaza')).toEqual(['Gaza', 'Direito internacional']);
  expect(await page.evaluate('clemRel(0)')).toBe('sem data');
});

test('Notícias: filtro do tema e resposta atrasada de outra fonte', async ({ page }) => {
  const rel = (s: string) => page.evaluate(x => (window as any).eval('isRelevantToPalestineStudies')(x, ''), s);
  expect(await rel('Um debate relevante sobre a Rocha')).toBe(false); expect(await rel('OCHA: cinema árabe')).toBe(true); expect(await rel('Arabs in Gaza')).toBe(true);
  const f = await page.evaluate(`(async () => { const o = fetchRssSource; const um = (t, ms) => new Promise(r => setTimeout(() => r([{ title: t, url: 'https://x.org/' + t, ts: Date.now(), source: t, summary: '', fullContent: '', coords: [31, 34] }]), ms));
    fetchRssSource = k => k === 'mee' ? um('lenta', 600) : um('rapida', 50); const a = fetchLiveNewsFeed('mee', true); await fetchLiveNewsFeed('un', true); await a; fetchRssSource = o; return liveNewsItems.map(n => n.title); })()`);
  expect(f).toEqual(['rapida']);
});

test('Mapa de calor: grade nova com outra hora inicial continua na hora certa', async ({ page }) => {
  const v = await page.evaluate(`(() => { const h = n => Array.from({ length: 5 }, (_, i) => '2026-12-30T' + String(n + i).padStart(2, '0') + ':00'); const F = { g: { b: { s: 0, n: 1, w: 0, e: 1 }, step: 1 }, lats: [0, 1], lons: [0, 1], T: [10, 11, 12, 13, 14].map(x => [[x, x], [x, x]]), t0: h(10)[0] };
    const antes = HEAT.times; HEAT.times = h(12); const r = [heatFieldAt(F, .5, .5, 0), heatFieldAt(F, .5, .5, 2), heatFieldAt(F, .5, .5, 3)]; HEAT.times = antes; return r.map(String); })()`);
  expect(v).toEqual(['12', '14', 'NaN']);
});

for (const parte of ['sv', 'rc', 'tb', 'vc', 'orb', 'cf']) {
  test(`atalho do Atlas leva para ${parte}`, async ({ page }) => {
    await vai(page, 'mapa'); await page.evaluate(() => scrollTo(0, 0)); await page.locator(`.at-ir [data-ir=${parte}]`).click();
    await expect.poll(() => page.evaluate(k => Math.round(document.getElementById(k)!.getBoundingClientRect().top - document.querySelector('.atlas-header')!.getBoundingClientRect().bottom), parte).then(d => Math.abs(d - 10) <= 3), { timeout: 25_000 }).toBe(true);
  });
}
