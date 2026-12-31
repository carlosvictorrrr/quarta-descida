// Partidas inteiras ao vivo, sem pular: node teste/partida.test.js PASTA_DAS_IMAGENS
const { chromium } = require('playwright');
const pasta = process.argv[2] || '.';

async function joga(b, modo, clima, vel) {
  const p = await (await b.newContext({ viewport: { width: 720, height: 1100 }, ignoreHTTPSErrors: true })).newPage();
  const er = [];
  p.on('pageerror', e => er.push(e.stack));
  p.on('console', m => m.type() === 'error' && er.push('console: ' + m.text()));
  await p.goto('file://' + require('path').resolve(__dirname, '../index.html'));
  await p.waitForSelector('.ini h1');
  await p.click('[data-a=novo]');
  await p.click('.tm[data-x="8"]');
  await p.uncheck('[data-n=draft]'); await p.uncheck('[data-n=tut]'); await p.evaluate(() => { N.ev = false; N.cal = false; });
  await p.click('[data-a=cria]');
  await p.waitForSelector('.duelo');
  await p.evaluate(([modo, clima, vel]) => {
    const j = jogoDe(G.eu); j.cl = clima; G.modo = modo; G.vel = vel;
    meu().tat.ord.push({ n: 'Teste', on: true, min: 5, pl: 'any', dif: 1, ent: { k: 'rp', v: 66 }, sen: null });
    comeca();
  }, [modo, clima, vel]);
  const r = { modo, decisoes: 0, intervalo: 0, tipos: {}, meio: null };
  const t0 = Date.now();
  let foto = 0;
  while (Date.now() - t0 < 85000) {
    const s = await p.evaluate(() => ({ fim: P.fim, dlg: !!document.querySelector('#dlg[open] [data-a=mfala]'), esp: !!P.esp, q: P.m.q, faixa: P.campo.faixa && P.campo.faixa.t }));
    if (s.fim) break;
    if (s.dlg) { r.intervalo++; await p.screenshot({ path: pasta + '/p-intervalo.png' }); await p.click('[data-a=mfala][data-x="1"]'); await p.evaluate(() => { AC.mgrito('0'); AC.mtempo(); }); }
    else if (s.esp) { r.decisoes++; if (foto < 1) { foto++; await p.screenshot({ path: pasta + '/p-' + modo + '.png' }); } await p.evaluate(() => { const L = [...document.querySelectorAll('#mac [data-a=mdec]')]; const x = document.querySelector('#mac .sug') || L[Math.floor(Math.random() * L.length)]; if (x) x.click(); }); }
    else if (s.faixa && !r.faixa) { r.faixa = s.faixa; await p.screenshot({ path: pasta + '/p-faixa.png' }); }
    await p.waitForTimeout(20);
  }
  Object.assign(r, await p.evaluate(() => { const t = {}; P.m.log.forEach(e => { const k = e.tipo || e.tp; t[k] = (t[k] || 0) + 1; }); return { fim: P.fim, sc: P.m.sc, sem: G.sem, tipos: t, rec: camp(meu()), ordem: t.ordem }; }));
  if (r.fim) { await p.click('[data-a=msai]'); await p.waitForSelector('.topo'); }
  await p.waitForTimeout(100);
  console.log(JSON.stringify(r), 'ERROS', er.length, er.slice(0, 4).join('\n'));
  return r.fim && r.sem === 2 && !er.length;
}

(async () => {
  const b = await chromium.launch();
  const ok = await Promise.all([
    joga(b, 'tudo', { k: 'neve', n: 'Neve', neve: 1 }, '16'),
    joga(b, 'quartas', { k: 'chuva', n: 'Chuva', chuva: 1 }, '16'),
  ]);
  console.log(ok.every(Boolean) ? 'TUDO CERTO' : 'COM FALHAS');
  await b.close();
})().catch(e => { console.log('FALHOU', e.message); process.exit(1); });
