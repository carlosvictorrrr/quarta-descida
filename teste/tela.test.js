// Percorre o jogo no navegador: node teste/tela.test.js PASTA_DAS_IMAGENS
const { chromium } = require('playwright');
const pasta = process.argv[2] || '.';

(async () => {
  const b = await chromium.launch();
  const c = await b.newContext({ viewport: { width: 1280, height: 800 }, colorScheme: 'light', ignoreHTTPSErrors: true });
  const p = await c.newPage();
  const er = [];
  p.on('pageerror', e => er.push(e.stack));
  p.on('console', m => m.type() === 'error' && er.push('console: ' + m.text()));
  const foto = (n, cheia) => p.screenshot({ path: pasta + '/' + n + '.png', fullPage: !!cheia });
  const espera = ms => p.waitForTimeout(ms);

  await p.goto('file://' + require('path').resolve(__dirname, '../index.html'));
  await p.waitForSelector('.ini h1');
  await espera(700);
  await foto('a0');
  await p.click('text=Nova carreira');
  await p.fill('#nn', 'Téc <b>X</b>');
  await p.click('.tm[data-x="3"]');
  await foto('a1');
  await p.uncheck('[data-n=draft]'); await p.uncheck('[data-n=tut]'); await p.evaluate(() => { N.ev = false; N.cal = false; });
  await p.click('[data-a=cria]');
  await p.waitForSelector('.duelo');
  await espera(400);
  await foto('v-painel', 1);

  for (const v of ['elenco', 'tatica', 'agenda', 'tabela', 'stats', 'mercado', 'draft', 'clube', 'carreira', 'msgs', 'opcoes']) {
    await p.click('.nav [data-x=' + v + ']');
    await espera(60);
    await foto('v-' + v);
    const abas = await p.$$eval('main .seg [data-a=sub]', e => e.map(x => x.dataset.x));
    for (const n of abas) {
      const t = await p.$('[data-a=sub][data-x="' + n + '"]');
      if (!t) continue;
      await t.click();
      await espera(40);
      if (['tatica|plano', 'clube|com', 'clube|patr', 'carreira|conq'].includes(n)) await foto('v-' + n.replace('|', '_'));
    }
  }
  await p.click('.nav [data-x=elenco]');
  await p.evaluate(() => AC.sub('elenco|jog')); await p.click('td .lk');
  await espera(100);
  await foto('d-jog');
  await p.click('.x');
  await p.click('.nav [data-x=painel]');
  await p.click('[data-a=dossie]');
  await espera(100);
  await foto('d-dos');
  await p.click('.x');

  await p.click('.topo [data-a=jogar]');
  await foto('d-pre');
  await p.click('[data-a=modo][data-x=tudo]');
  await p.click('[data-a=comeca]');
  await espera(800);
  await foto('m0');
  for (let n = 0; n < 12; n++) {
    await p.waitForSelector('[data-a=mdec]:not(.b)', { timeout: 30000 });
    await foto('m' + (n % 4 + 1), 1);
    const op = await p.$$('[data-a=mdec]:not(.b)');
    await op[n % op.length].click();
    await espera(900);
    if (n === 4) await foto('mx');
  }
  await p.click('[data-a=mtat]');
  await espera(100);
  await p.click('[data-a=tat][data-x="of|air"]');
  await foto('m-tat');
  await p.click('.x');
  await p.click('[data-a=msub]');
  await foto('m-sub');
  await p.click('.x');
  await p.click('[data-a=mquarto]');
  await espera(500);
  for (const x of ['num', 'jog', 'liga']) {
    await p.click('[data-a=maba][data-x=' + x + ']');
    await espera(50);
    await foto('mt-' + x, 1);
  }
  await p.click('[data-a=mfim]');
  await p.waitForSelector('[data-a=msai]', { timeout: 20000 });
  await espera(200);
  await foto('m-fim', 1);
  await p.click('[data-a=msum]');
  await espera(100);
  await foto('m-sum');
  await p.click('.x');
  await p.click('[data-a=msai]');
  await espera(200);
  await foto('v-painel2', 1);
  console.log(await p.evaluate(() => JSON.stringify({ sem: G.sem, rec: camp(meu()), n: G.jogos.filter(j => j.d).length })));
  console.log('ERROS', er.length, er.slice(0, 8).join('\n'));
  await b.close();
})().catch(e => { console.log('FALHOU', e.message); process.exit(1); });
