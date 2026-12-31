// Temporada completa pela interface, saves, importação e telas estreitas.
// node teste/temporada.test.js PASTA_DAS_IMAGENS
const { chromium } = require('playwright');
const pasta = process.argv[2] || '.';
const falhas = [];
const confere = (c, m) => { if (!c) { falhas.push(m); console.log('FALHOU:', m); } };

(async () => {
  const b = await chromium.launch();
  const c = await b.newContext({ viewport: { width: 390, height: 844 }, colorScheme: 'dark', ignoreHTTPSErrors: true, acceptDownloads: true, hasTouch: true });
  const p = await c.newPage();
  const er = [];
  p.on('pageerror', e => er.push(e.stack));
  p.on('console', m => m.type() === 'error' && er.push('console: ' + m.text()));
  const foto = (n, cheia) => p.screenshot({ path: pasta + '/' + n + '.png', fullPage: !!cheia });
  const espera = ms => p.waitForTimeout(ms);
  const largura = async n => { const w = await p.evaluate(() => [document.documentElement.scrollWidth, innerWidth]); if (w[0] > w[1]) console.log(await p.evaluate(() => [...document.querySelectorAll('body *')].filter(e => e.getBoundingClientRect().right > innerWidth && !e.closest('.scroll')).slice(0, 6).map(e => e.tagName + '.' + e.className + '#' + e.id + ' ' + Math.round(e.getBoundingClientRect().right) + ' ' + e.textContent.slice(0, 40)))); confere(w[0] <= w[1], 'rolagem lateral em ' + n + ' ' + w); };
  const url = 'file://' + require('path').resolve(__dirname, '../index.html');
  const TELAS = ['painel', 'elenco', 'tatica', 'agenda', 'tabela', 'stats', 'mercado', 'draft', 'clube', 'carreira', 'msgs', 'opcoes'];

  await p.goto(url);
  await p.waitForSelector('.ini h1');
  await espera(500);
  await foto('c-ini'); await largura('inicio');
  await p.click('[data-a=novo]');
  await p.waitForSelector('#nn'); await foto('c-novo'); await largura('novo');
  await p.click('.tm[data-x="14"]');
  await p.uncheck('[data-n=draft]'); await p.uncheck('[data-n=tut]'); await p.evaluate(() => { N.ev = false; N.cal = false; });
  await p.click('[data-a=cria]');
  await p.waitForSelector('.duelo');
  await espera(300);
  for (const v of TELAS) { await p.evaluate(v => AC.ir(v), v); await espera(40); await largura(v); await foto('c-' + v); }

  // partida no celular
  await p.evaluate(() => AC.ir('painel'));
  await p.click('.topo [data-a=jogar]');
  await espera(100); await foto('c-pre');
  await p.click('[data-a=modo][data-x=tudo]');
  await p.click('[data-a=comeca]');
  await p.waitForSelector('[data-a=mdec]:not(.b)', { timeout: 20000 });
  await foto('c-jogo'); await largura('jogo');
  await p.click('[data-a=mfim]');
  await p.waitForSelector('[data-a=msai]');
  await p.click('[data-a=msai]');

  // o resto da temporada sem demissão, com checagem de todas as telas no fim de cada fase
  const semana = () => p.evaluate(() => {
    G.op.dem = false;
    if (problemas().length) { completa(G.eu); let g = 0; while (espaco(G.eu) < 0 && g++ < 20) { const q = elenco(G.eu).sort((a, b) => b.sal - a.sal)[2]; dispensa(q); completa(G.eu); } }
    const s = G.sem; fechaSemana(); render(1); return [s, G.fase, G.sem];
  });
  await p.evaluate(() => AC.patr('1'));
  let fase = 'reg', n = 0;
  while (fase !== 'off' && n++ < 30) {
    const r = await semana();
    if (r[0] === 18 || r[0] === 21) { for (const x of ['po', 'forca', 'conf']) { await p.evaluate(x => { AC.ir('tabela'); AC.tab(x); }, x); await largura('tabela ' + x); } await foto('c-po' + r[0]); }
    fase = r[1];
  }
  confere(fase === 'off', 'chegou na intertemporada');
  await p.evaluate(() => AC.ir('painel')); await espera(50); await foto('o-balanco', 1); await largura('balanco');
  await p.evaluate(() => { const v = {}; for (const k of ['tds', 'nt', 'rt_', 'fm', 'py']) { U.stat = k; v[k] = vStats().length; } return v; });
  await p.click('.topo [data-a=jogar]'); await espera(100);
  if (await p.evaluate(() => (G.decC || []).length)) { confere(await p.evaluate(() => G.et === 'balanco'), 'o balanço espera a resposta sobre os coordenadores'); while (await p.$('[data-a=cdec]')) { await p.click('[data-a=cdec]'); await espera(60); } await p.click('.topo [data-a=jogar]'); await espera(100); }
  confere(await p.evaluate(() => G.et) === 'draft', 'draft logo depois do balanço');
  if (await p.$('[data-a=dvez]')) await p.click('[data-a=dvez]'); await espera(100); await foto('o-draft', 0); await largura('draft');
  await p.click('[data-a=dpick]'); await espera(100);
  confere(await p.evaluate(() => G.dr.f.some(f => f.t === G.eu)), 'escolha no draft');
  await p.click('[data-a=dfim]');
  await p.click('.topo [data-a=jogar]'); await espera(100);
  confere(await p.evaluate(() => G.et) === 'renov', 'renovações depois do draft');
  await foto('o-renov'); await largura('renov');
  // renovação pela tela
  await p.click('[data-a=contrato]');
  await p.evaluate(() => { document.querySelector('#csal').value = Math.ceil(pedida(Pj(U.con.id)) * 1.1); });
  await foto('d-contrato');
  await p.click('[data-a=propc]'); await espera(80);
  await p.evaluate(() => fechaD());
  await p.click('.topo [data-a=jogar]');
  if (await p.$('[data-a=etapa]')) await p.click('[data-a=etapa]');
  confere(await p.evaluate(() => G.et) === 'fa', 'agentes livres');
  confere(await p.evaluate(() => elenco(G.eu).filter(q => q.dr && q.dr.ano === G.ano + 1).every(q => q.anos === 4)), 'calouro fica com 4 anos de contrato');
  await p.evaluate(() => { for (let i = 0; i < 4; i++) etapa(); }); await foto('o-fa'); await largura('fa');
  await p.evaluate(() => etapa()); await espera(100);
  confere(await p.evaluate(() => G.et) === 'camp', 'treinos por último');
  await foto('o-camp'); await largura('camp');
  if (await p.$('main [data-a=cortar]')) await p.click('main [data-a=cortar]');
  if (await p.$('main [data-a=preencher]')) await p.click('main [data-a=preencher]');
  await p.evaluate(() => { let g = 0; while (espaco(G.eu) < 0 && g++ < 20) dispensa(elenco(G.eu).sort((a, b) => b.sal - a.sal)[2]); render(); });
  await p.click('.topo [data-a=jogar]'); await espera(300);
  confere(await p.evaluate(() => G.ano) === 2027, 'virou o ano');
  await foto('c-2027');

  // saves: recarrega, continua, exporta, importa um arquivo com marcação maliciosa
  await espera(900);
  const antes = await p.evaluate(() => JSON.stringify([G.ano, G.sem, G.eu, folha(G.eu), G.tec.v]));
  await p.reload(); await p.waitForSelector('[data-a=carregar]'); await p.click('[data-a=carregar]'); await p.waitForSelector('.topo');
  confere(await p.evaluate(() => JSON.stringify([G.ano, G.sem, G.eu, folha(G.eu), G.tec.v])) === antes, 'save igual depois de recarregar');
  await p.evaluate(() => AC.ir('opcoes'));
  const [dl] = await Promise.all([p.waitForEvent('download'), p.click('[data-a=exporta]')]);
  const arq = pasta + '/save.json'; await dl.saveAs(arq);
  const fs = require('fs'); const o = JSON.parse(fs.readFileSync(arq, 'utf8'));
  const id = Object.keys(o.ps).find(k => o.ps[k].t === o.eu); o.ps[id].n = '<img src=x onerror="window.XSS=1">Zed'; o.ps[id].fac = '<img src=x onerror="window.XSS=1">'; o.ts[3].no = '<svg onload="window.XSS=1">';
  fs.writeFileSync(arq, JSON.stringify(o));
  await p.click('[data-a=saves]'); await p.waitForSelector('#arq', { state: 'attached' }); await foto('c-saves');
  await p.setInputFiles('#arq', arq); await espera(900);
  for (const v of TELAS) await p.evaluate(v => AC.ir(v), v);
  await p.evaluate(id => dJog(+id), id); await espera(200);
  confere(!(await p.evaluate(() => window.XSS)), 'marcação do arquivo importado foi neutralizada');
  confere(await p.evaluate(() => slotAtual) === 2, 'importou em outro espaço');
  await p.evaluate(() => { fechaD(); demite('Teste.', true); render(1); }); await foto('c-demitido');
  await p.click('[data-a=assumir]'); await espera(100);
  confere(!(await p.evaluate(() => G.demitido)), 'assumiu novo time');
  await p.setInputFiles('#arq', arq).catch(() => {});
  console.log('ERROS', er.length, er.slice(0, 6).join('\n'));
  console.log(falhas.length || er.length ? 'COM FALHAS' : 'TUDO CERTO');
  await b.close();
})().catch(e => { console.log('FALHOU', e.message); process.exit(1); });
