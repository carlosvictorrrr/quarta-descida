// Uniformes, botões do campo e logos: node teste/uniformes.test.js PASTA_DAS_IMAGENS
const { chromium } = require('playwright');
const pasta = process.argv[2] || '.', falhas = [];
const confere = (c, m) => { console.log(c ? 'ok    ' : 'FALHOU', m); if (!c) falhas.push(m); };
(async () => {
  const b = await chromium.launch(), er = [];
  const abre = async (w, h, tema) => { const p = await (await b.newContext({ viewport: { width: w, height: h }, colorScheme: tema, ignoreHTTPSErrors: true })).newPage(); p.on('pageerror', e => er.push(e.stack)); p.on('console', m => m.type() === 'error' && er.push(m.text())); await p.goto('file://' + require('path').resolve(__dirname, '../index.html')); await p.waitForSelector('.ini h1'); return p; };
  const larg = async (p, n) => { const x = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth); confere(x <= 0, 'sem rolagem lateral: ' + n); };
  let p = await abre(1280, 900, 'light');
  await p.evaluate(async () => { N.t = 4; N.draft = false; N.tut = false; N.ev = false; N.cal = false; await cria(); });
  // todos os confrontos têm camisas que se distinguem
  confere(await p.evaluate(() => { let pior = 999; for (const e of G.ts) { G.eu = e.i; for (const k of UNIS[e.i]) for (const r of G.ts) if (r.i !== e.i) for (const casa of [0, 1]) for (const id of [3, 8, 14]) { const j = casa ? { h: e.i, a: r.i, id, s: 1 } : { h: r.i, a: e.i, id, s: 1 }; pior = Math.min(pior, distCor(kitRival(j, k).ca, k.ca)); } } G.eu = 4; return Math.round(pior); }) >= 90, 'camisas sempre diferentes, em qualquer confronto');
  await p.evaluate(() => { document.title = 'x'; app().innerHTML = '<main style="max-width:none"><section class="p" style="display:grid;grid-template-columns:repeat(17,1fr);gap:4px">' + UNIS.flatMap((L, i) => L.map(k => `<div style="font-size:11px;text-align:center">${boneco(k, 12, 62)}${SIGLA0[i]} ${k.n}</div>`)).join('') + '</section></main>'; });
  await p.setViewportSize({ width: 1500, height: 900 }); await p.screenshot({ path: pasta + '/k-todos.png', fullPage: true }); await p.setViewportSize({ width: 1280, height: 900 });
  // logos: um time com, outro sem
  const cor = c => p.evaluate(c => { const k = document.createElement('canvas'); k.width = k.height = 200; const x = k.getContext('2d'); x.fillStyle = c; x.beginPath(); x.moveTo(100, 5); x.lineTo(195, 190); x.lineTo(5, 190); x.fill(); return k.toDataURL(); }, c);
  const l1 = await cor('#241773'), l2 = await cor('#ff8800');
  await p.evaluate(async ([a, r]) => { const j = jogoDe(G.eu), o = j.h === G.eu ? j.a : j.h; mudaTime(G.eu, { logo: a }); await guardaLocal(); render(); window.O = o; }, [l1, l2]);
  let q = await p.evaluate(() => [document.querySelectorAll('.topo .esc').length, document.querySelectorAll('.duelo .esc').length, document.querySelectorAll('.duelo .hm').length]); confere(q.join() === '1,1,1', 'time com logo mostra a logo, time sem logo mostra o capacete ' + q);
  await p.evaluate(async l => { mudaTime(O, { logo: l }); await guardaLocal(); render(); }, l2); q = await p.evaluate(() => [document.querySelectorAll('.duelo .esc').length, document.querySelectorAll('.duelo .hm').length]); confere(q.join() === '2,0', 'com o pacote, as duas logos no confronto'); await p.waitForTimeout(200); await p.screenshot({ path: pasta + '/k-painel.png' });
  await p.evaluate(() => AC.ir('opcoes')); await p.click('[data-c=logos]'); await p.evaluate(() => AC.ir('painel')); confere(await p.evaluate(() => document.querySelectorAll('.esc').length) === 0, 'pacote desligado volta aos capacetes'); await p.screenshot({ path: pasta + '/k-painel2.png' }); await p.evaluate(() => AC.ir('opcoes')); await p.click('[data-c=logos]');
  // tela de uniformes e editor
  await p.evaluate(() => { U.sub.clube = 'uni'; AC.ir('clube'); }); await p.screenshot({ path: pasta + '/k-clube.png' });
  await p.click('[data-a=unidef][data-x="casa|o2"]'); confere(await p.evaluate(() => uniT().casa) === 'o2', 'uniforme de casa trocado');
  await p.click('.cab [data-a=uniedita]'); await p.fill('#edn', 'Rosa <i>teste</i>'); await p.evaluate(() => { const e = document.querySelector('#edca'); e.value = '#ff2fa0'; e.dispatchEvent(new Event('input', { bubbles: true })); }); await p.click('[data-a=edsw][data-x="cl|#111111"]'); await p.click('[data-a=edsw][data-x="me|#ffffff"]'); await p.evaluate(() => { const e = document.querySelector('#edcp'); e.value = '#22ddaa'; e.dispatchEvent(new Event('input', { bubbles: true })); });
  await p.screenshot({ path: pasta + '/k-editor.png' }); await p.click('[data-a=edok]'); const m = await p.evaluate(() => uniT().meus[0]); confere(m && m.ca === '#ff2fa0' && m.cl === '#111111' && m.me === '#ffffff' && m.cp === '#22ddaa' && !/[<>]/.test(m.n), 'camisa, calça, meião e capacete personalizados e salvos');
  // antes da partida e em campo
  await p.click('.topo [data-a=jogar]'); await p.click(`[data-a=uniescolhe][data-x="${m.id}"]`); await p.screenshot({ path: pasta + '/k-pre.png' }); await p.click('[data-a=comeca]'); await p.waitForTimeout(3000);
  const temCor = (r, g, bl) => p.evaluate(([r, g, bl]) => { const c = document.querySelector('#mcv'), d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let n = 0; for (let i = 0; i < d.length; i += 4) if (Math.abs(d[i] - r) < 6 && Math.abs(d[i + 1] - g) < 6 && Math.abs(d[i + 2] - bl) < 6) n++; return n; }, [r, g, bl]);
  confere(await temCor(255, 47, 160) > 300, 'botões do campo na cor da camisa escolhida'); await p.screenshot({ path: pasta + '/k-jogo.png' });
  await p.click('[data-a=muni]'); await p.click('[data-a=uniagora][data-x="o1"]'); await p.waitForTimeout(100); confere(await p.evaluate(() => P.campo.kits[P.e].id) === 'o1' && await temCor(255, 47, 160) === 0, 'trocar durante a partida muda os botões na hora'); await p.screenshot({ path: pasta + '/k-meio.png' });
  await p.click('.x'); await p.click('[data-a=mfim]'); await p.waitForSelector('[data-a=msai]'); await p.click('[data-a=msai]'); confere(await p.evaluate(() => { const j = G.jogos.find(j => j.s > 1 && j.h === G.eu); return kitJogo(j).id; }) === 'o2', 'a escolha de um jogo não muda o uniforme dos próximos');
  await p.evaluate(() => salva()); await p.reload(); await p.waitForSelector('[data-a=carregar]'); await p.click('[data-a=carregar]'); await p.waitForSelector('.topo'); confere(await p.evaluate(() => uniT().meus.length === 1 && uniT().casa === 'o2'), 'uniformes ficam no save'); await p.context().close();
  // celular
  p = await abre(390, 844, 'dark'); await p.evaluate(async () => { N.t = 20; N.draft = false; N.tut = false; N.ev = false; N.cal = false; await cria(); U.sub.clube = 'uni'; AC.ir('clube'); }); await larg(p, 'uniformes'); await p.screenshot({ path: pasta + '/k-c1.png' }); await p.click('.cab [data-a=uniedita]'); await larg(p, 'editor'); await p.screenshot({ path: pasta + '/k-c2.png' }); await p.click('[data-a=edsai]'); await p.click('.topo [data-a=jogar]'); await p.screenshot({ path: pasta + '/k-c3.png' }); await p.click('[data-a=comeca]'); await p.waitForTimeout(1500); await larg(p, 'partida'); await p.screenshot({ path: pasta + '/k-c4.png' });
  console.log('ERROS', er.length, er.slice(0, 5).join('\n')); console.log(falhas.length || er.length ? 'COM FALHAS' : 'TUDO CERTO'); await b.close();
})().catch(e => { console.log('FALHOU', e.message); process.exit(1); });
