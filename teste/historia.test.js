// Campeões, recordes e nomes sob as logos: node teste/historia.test.js PASTA_DAS_IMAGENS
const { chromium } = require('playwright');
const pasta = process.argv[2] || '.', falhas = [];
const confere = (c, m) => { console.log(c ? 'ok    ' : 'FALHOU', m); if (!c) falhas.push(m); };
(async () => {
  const b = await chromium.launch(), er = [];
  const abre = async (w, h, tema) => { const p = await (await b.newContext({ viewport: { width: w, height: h }, colorScheme: tema, ignoreHTTPSErrors: true })).newPage(); p.on('pageerror', e => er.push(e.stack)); p.on('console', m => m.type() === 'error' && er.push(m.text())); await p.goto('file://' + require('path').resolve(__dirname, '../index.html')); await p.waitForSelector('.ini h1'); return p; };
  const larg = async (p, n) => { const x = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth); confere(x <= 0, 'sem rolagem lateral: ' + n); };
  const vai = (p, s) => p.evaluate(s => { U.sub.carreira = s; AC.ir('carreira'); }, s);
  let p = await abre(1425, 900, 'dark'); await p.waitForTimeout(300); await p.screenshot({ path: pasta + '/h-ini.png' });
  await p.evaluate(async () => { N.t = 4; N.draft = false; await cria(); G.op.dem = false; G.op.les = false; }); await p.waitForTimeout(200); await p.screenshot({ path: pasta + '/h-painel.png' });
  confere((await p.$$eval('.duelo .nt', e => e.map(x => x.textContent))).includes('Ravens'), 'nome do time sob a logo no confronto');
  await vai(p, 'hist'); confere((await p.$$('table tbody tr:not(.gr)')).length === 60, '60 finais listadas'); await p.screenshot({ path: pasta + '/h-hist.png' }); await vai(p, 'rec'); await p.screenshot({ path: pasta + '/h-rec0.png' });
  confere(/Aaron Rodgers|Matthew Stafford/.test(await p.evaluate(() => vRecordes())), 'carreira começa com os números reais');
  const r = await p.evaluate(() => {
    const out = {}, acha = n => Object.values(G.ps).find(q => q.n === n), ano = () => { for (let i = 0; i < 22; i++) { completa(G.eu); fechaSemana(); } }, off = () => { const a = G.ano; let g = 0; while (G.ano === a && g++ < 15) { if (G.et === 'camp') { completa(G.eu); while (espaco(G.eu) < 0) { dispensa(elenco(G.eu).sort((a, b) => b.sal - a.sal)[2]); completa(G.eu); } } avancaEtapa(); } };
    const h = acha('Lamar Jackson'), i0 = totCarr(h, 'py'); let soma = 0;
    for (let i = 0; i < 18; i++) { completa(G.eu); fechaSemana(); } soma = h.s.py || 0; out.meio = totCarr(h, 'py') === i0 + soma; for (let i = 0; i < 4; i++) fechaSemana(); out.fim = totCarr(h, 'py') === i0 + soma; off(); out.virou = totCarr(h, 'py') === i0 + soma && G.ano === 2027;
    out.mel = Object.fromEntries(RNFL.map(r => [r.id, G.mel[r.id] && G.mel[r.id].v])); const S = G.hist[0]; out.sb = [S.pl, !!S.mvpsb];
    // força uma quebra de recorde do próprio time
    const q = elenco(G.eu).find(x => x.pos === 'QB'); completa(G.eu); delete G.mel.temp_py; Object.values(G.ps).forEach(x => { if (x !== q) x.s.py = 0; }); q.s.py = 5600; const n0 = G.inbox.filter(m => m.de === 'Recorde').length; fechaSemana(); out.msg = G.inbox.filter(m => m.de === 'Recorde').map(m => m.t + ' | ' + m.x); out.novas = out.msg.length - n0; out.b = G.mel.temp_py.b; fechaSemana(); out.repete = G.inbox.filter(m => m.de === 'Recorde' && /passadas numa temporada/.test(m.t)).length;
    meu().tit.push(2026); G.tec.tit = 1; return out; });
  console.log('      ', JSON.stringify(r.mel)); confere(r.meio && r.fim && r.virou, 'total da carreira não conta temporada em dobro'); confere(r.novas >= 1 && r.b === 2027 && r.repete === 1, 'recorde batido avisa uma vez: ' + r.msg[0]); confere(r.sb[1], 'final da carreira entra na história com MVP');
  await vai(p, 'hist'); confere((await p.$$('table tbody tr:not(.gr)')).length === 61, 'final da carreira somada às reais'); await p.screenshot({ path: pasta + '/h-hist1.png' }); await vai(p, 'rec'); await p.screenshot({ path: pasta + '/h-rec1.png', fullPage: true });
  // save antigo: sem marcas, só o texto das temporadas
  const v = await p.evaluate(() => { const q = Object.values(G.ps).find(x => x.n === 'Lamar Jackson'), antes = totCarr(q, 'py'); delete G.mel; Object.values(G.ps).forEach(x => { delete x.c; delete x.cb; }); vRecordes(); return [antes, totCarr(q, 'py')]; }); confere(v[0] === v[1], 'save antigo recupera os números das temporadas ' + v);
  await p.context().close(); p = await abre(390, 844, 'light'); await p.waitForTimeout(300); await larg(p, 'início'); await p.screenshot({ path: pasta + '/h-c0.png' }); await p.evaluate(async () => { N.t = 9; N.draft = false; await cria(); fechaSemana(); render(); }); await larg(p, 'painel'); await p.screenshot({ path: pasta + '/h-c1.png' }); await vai(p, 'hist'); await larg(p, 'história'); await p.screenshot({ path: pasta + '/h-c2.png' }); await vai(p, 'rec'); await larg(p, 'recordes'); await p.evaluate(() => scrollTo(0, 420)); await p.screenshot({ path: pasta + '/h-c3.png' });
  console.log('ERROS', er.length, er.slice(0, 5).join('\n')); console.log(falhas.length || er.length ? 'COM FALHAS' : 'TUDO CERTO'); await b.close();
})().catch(e => { console.log('FALHOU', e.message); process.exit(1); });
