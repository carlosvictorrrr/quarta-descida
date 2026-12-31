// Carreira gravada antes do calendário dia a dia: node teste/saveantigo.test.js
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(), er = [], p = await (await b.newContext({ viewport: { width: 1200, height: 760 } })).newPage(); p.on('pageerror', e => er.push(e.stack));
  await p.goto('file://' + require('path').resolve(__dirname, '../index.html')); await p.waitForSelector('.ini h1');
  await p.evaluate(async () => { N.t = 3; N.draft = false; N.tut = false; N.ev = false; await cria(); G.op.dem = false; for (let i = 0; i < 6; i++) { completa(G.eu); fechaSemana(); } G.jogos.forEach(j => { delete j.dt; delete j.hr; delete j.esp; j.cl = { k: 'limpo', n: 'Tempo bom' }; }); delete G.ds; delete G.tr; delete G.tnf; delete G.colu; delete G.op.cal; return salva(); });
  await p.reload(); await p.click('[data-a=carregar]'); await p.waitForSelector('.topo');
  const r = await p.evaluate(() => { const o = [G.sem === 7, G.jogos.every(j => j.dt !== undefined), G.op.cal === true]; for (const v of ['painel', 'treino', 'agenda', 'tatica', 'elenco']) { vai(v); o.push(!/undefined|NaN|Invalid/.test($('main').textContent)); } while (G.fase !== 'off') { completa(G.eu); fechaSemana(); } o.push(G.jogos.every(j => j.d)); return o; });
  console.log(r.join()); console.log('ERROS', er.length, er[0] || ''); console.log(r.every(Boolean) && !er.length ? 'TUDO CERTO' : 'COM FALHAS'); await b.close();
})().catch(e => { console.log('FALHOU', e.message); process.exit(1); });
