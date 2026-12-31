// Atualizações entrando em carreiras existentes: node teste/atualiza.test.js PASTA_DAS_IMAGENS
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path'), http = require('http'), vm = require('vm');
const pasta = process.argv[2] || '.', raiz = path.resolve(__dirname, '..'), falhas = [];
const confere = (c, m) => { console.log(c ? 'ok    ' : 'FALHOU', m); if (!c) falhas.push(m); };
const ELENCOS = vm.runInNewContext(fs.readFileSync(raiz + '/js/elencos.js', 'utf8') + ';ELENCOS'), linhas = ELENCOS.split('\n');
let base = { v: 1, times: {}, jogadores: null };
const TIPO = { html: 'text/html', js: 'text/javascript', css: 'text/css', json: 'application/json', svg: 'image/svg+xml', png: 'image/png' };
const srv = http.createServer((q, r) => { const u = q.url.split('?')[0].replace(/\/$/, '/index.html'), f = path.join(raiz, u); if (u.endsWith('base.json')) { r.writeHead(200, { 'content-type': TIPO.json }); return r.end(JSON.stringify(base)); } if (!fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': TIPO[f.split('.').pop()] || 'text/plain' }); r.end(fs.readFileSync(f)); });
const campo = (l, k, v) => { const c = l.split(';'); c[k] = v; return c.join(';'); };

(async () => {
  await new Promise(r => srv.listen(0, '127.0.0.1', r)); const url = `http://127.0.0.1:${srv.address().port}/`, b = await chromium.launch(), er = [];
  const abre = async () => { const p = await (await b.newContext({ viewport: { width: 1200, height: 900 }, ignoreHTTPSErrors: true })).newPage(); p.on('pageerror', e => er.push(e.stack)); p.on('console', m => m.type() === 'error' && er.push(m.text())); await p.goto(url); await p.waitForSelector('.ini h1'); return p; };
  const cria = (p, t, lista) => p.evaluate(async ([t, lista]) => { N.t = t; N.lista = lista; N.draft = false; N.tut = false; N.ev = false; N.cal = false; await cria(); await salva(); }, [t, lista]);
  const volta = async p => { await p.evaluate(() => salva()); await p.reload(); await p.waitForSelector('[data-a=carregar]'); await p.click('[data-a=carregar]'); await p.waitForSelector('.topo'); await p.waitForTimeout(150); };

  // 1. carreira com elencos reais, três rodadas jogadas, uma troca e uma edição feitas pela pessoa
  let p = await abre(); await cria(p, 13, 'reais');
  const ini = await p.evaluate(() => { for (let i = 0; i < 3; i++) { completa(G.eu); fechaSemana(); }
    const acha = n => Object.values(G.ps).find(q => q.bk && q.bk.startsWith(n + '|')); const burrow = acha('Joe Burrow'), allen = acha('Josh Allen'); allen.n = 'Meu Allen'; allen.ed = 1;
    const chase = acha("Ja'Marr Chase"); chase.t = SIGLA0.indexOf('SEA'); elenco(chase.t).filter(q => q.pos === 'WR' && q !== chase).pop().t = SIGLA0.indexOf('CIN'); G.ts[8].est = 'Meu Estádio'; render(); return { v: camp(meu()), eu: elenco(G.eu).map(q => q.id).sort().join(), o: burrow.o, al: allen.o, sal: folha(G.eu), n: Object.keys(G.ps).length }; });
  await volta(p); confere(await p.evaluate(() => !G.inbox.some(m => m.de === 'Atualização do jogo')), 'sem novidade, nada muda');
  const meuKC = linhas.find(l => l.startsWith('KC;') && l.split(';')[2] === 'TE'), nKC = meuKC.split(';')[1];
  base = { v: 1, em: 1000, times: { KC: { est: 'Novo Arrowhead' }, HOU: { est: 'Outro Estádio' } }, jogadores: linhas.map(l => { const c = l.split(';');
    if (c[1] === 'Joe Burrow') return campo(l, 4, +c[4] - 5); if (c[1] === 'Josh Allen') return campo(l, 4, 60); if (c[1] === "Ja'Marr Chase") return campo(l, 0, 'MIA'); if (c[1] === 'Quinn Meinerz') return campo(l, 2, 'C'); if (c[1] === 'Justin Jefferson' && c[2] === 'WR') return campo(l, 0, 'DEN');
    if (l === meuKC) return campo(l, 0, 'NYJ'); if (c[1] === 'Fred Warner') return campo(l, 1, 'Frederico Warner'); return l; }).concat('BUF;Zé da Silva;RB;23;88;33;95;USP;1').join('\n') };
  await p.evaluate(() => { _conf = 0; return procura(); }); await p.waitForTimeout(200);
  let r = await p.evaluate(nKC => { const a = n => Object.values(G.ps).find(q => q.n === n); return { est: meu().est, bal: G.ts[8].est === undefined ? '' : G.ts[TIMES.findIndex((x, i) => SIGLA0[i] === 'BAL')].est, b8: SIGLA0[8], burrow: a('Joe Burrow').o, allen: a('Meu Allen').o, chase: SIGLA0[a("Ja'Marr Chase").t], jj: SIGLA0[a('Justin Jefferson').t], kc: SIGLA0[a(nKC).t], fred: !!a('Frederico Warner') && !a('Fred Warner'), ze: a('Zé da Silva') && SIGLA0[a('Zé da Silva').t], v: camp(meu()), eu: elenco(G.eu).map(q => q.id).sort().join(), sal: folha(G.eu), max: Math.max(...G.ts.map(t => elenco(t.i).length)), min: Math.min(...G.ts.map(t => elenco(t.i).length)), msg: G.inbox.filter(m => m.de === 'Atualização do jogo').map(m => m.x) }; }, nKC); r.trocas = +(/(\d+) transferência/.exec(r.msg.join(' ')) || [])[1];
  confere(r.est === 'Novo Arrowhead', 'estádio novo entra no save com a página aberta'); confere(r.burrow === ini.o - 5, `nota muda no save (${ini.o} para ${r.burrow})`); confere(r.allen === ini.al, 'jogador editado na carreira não é tocado');
  confere(r.chase === 'SEA', 'troca feita na carreira continua valendo'); confere(r.jj === 'DEN', 'transferência real entra nos outros times'); confere(r.kc === 'KC' && r.eu === ini.eu, 'elenco da pessoa não perde nem ganha ninguém'); confere(r.fred, 'nome trocado'); confere(r.ze === 'BUF', 'jogador novo entra: ' + r.ze);
  confere(r.v === ini.v && r.sal === ini.sal, 'campanha e folha iguais'); confere(r.min >= 52 && r.max === 53, `elencos com 53 (${r.min} a ${r.max})`); confere(r.msg.length === 2, 'mensagem com o resumo'); console.log('       ' + r.msg.join('\n       ').slice(0, 700));
  confere(await p.evaluate(() => G.ts[8].est) === 'Meu Estádio', 'estádio editado na carreira não é tocado');
  confere(r.trocas === 1, 'homônimos não se misturam'); confere(await p.evaluate(() => { const q = Object.values(G.ps).filter(q => q.n === 'Quinn Meinerz'); return q.length === 1 && q[0].pos === 'C'; }), 'mudança de posição não duplica o jogador');
  await p.evaluate(() => AC.ir('msgs')); await p.screenshot({ path: pasta + '/u-msgs.png' });
  await volta(p); confere(await p.evaluate(() => G.inbox.filter(m => m.de === 'Atualização do jogo').length) === 2, 'não aplica a mesma atualização duas vezes');
  await p.evaluate(() => AC.ir('opcoes')); await p.screenshot({ path: pasta + '/u-opcoes.png', fullPage: true });
  // site ainda com a versão velha logo depois de publicar
  base = { ...base, em: 500, jogadores: null }; await volta(p); confere(await p.evaluate(() => !!Object.values(G.ps).find(q => q.n === 'Frederico Warner')), 'versão atrasada do site não desfaz a atualização');
  // desfazer
  await p.evaluate(() => AC.ir('opcoes')); await p.click('[data-a=desfazatt]'); await p.click('[data-a=desfazattsim]'); await p.waitForTimeout(300);
  confere(await p.evaluate(() => !!Object.values(G.ps).find(q => q.n === 'Fred Warner') && G.sem === 4), 'desfazer devolve a carreira de antes');
  // exportar e importar mantém a lista de comparação
  confere(await p.evaluate(async () => { const f = new File([JSON.stringify(G)], 'x.json'); const n = G.bl.length; await importa(f); return G.bl.length === n && slotAtual === 2; }), 'importar guarda a lista de comparação inteira');
  await p.context().close();

  // 2. save da primeira versão do jogo: jogadores inventados, sem marcas, estádio antigo; na segunda temporada
  base = { v: 1, times: {}, jogadores: null }; p = await abre(); await cria(p, 12, 'inv');
  const velho = await p.evaluate(async () => { G.op.dem = false; for (let i = 0; i < 22; i++) { completa(G.eu); fechaSemana(); } let g = 0; while (G.ano === 2026 && g++ < 15) { if (G.et === 'camp') { completa(G.eu); while (espaco(G.eu) < 0) { dispensa(elenco(G.eu).sort((a, b) => b.sal - a.sal)[2]); completa(G.eu); } } avancaEtapa(); }
    for (let i = 0; i < 2; i++) { completa(G.eu); fechaSemana(); } for (const k of ['lista', 'bl', 'bt', 'bv', 'bem', 'cid']) delete G[k]; Object.values(G.ps).forEach(q => delete q.bk); G.ts[8].est = 'NRG Stadium'; clearTimeout(_sv); return { v: camp(meu()), sal: folha(G.eu), cx: meu().caixa, h: G.hist.length, ano: G.ano }; });
  await volta(p); confere(await p.evaluate(() => G.ts[8].est) === 'Reliant Stadium', 'save antigo recebe o estádio atual'); confere(await p.isVisible('[data-a=trazreais]'), 'save antigo oferece os elencos reais'); await p.screenshot({ path: pasta + '/u-pergunta.png' });
  await p.click('[data-a=trazreais]'); await p.waitForTimeout(400);
  const d = await p.evaluate(() => { const nm = new Set(lerBase(ELENCOS).out.map(x => x.n)), L = Object.values(G.ps).filter(q => q.t >= 0); return { v: camp(meu()), sal: folha(G.eu), cx: meu().caixa, h: G.hist.length, ano: G.ano, r: L.filter(q => nm.has(q.n)).length / L.length, cj: Object.values(G.ps).filter(q => q.n === 'Will Anderson Jr.').map(q => SIGLA0[q.t]).join(), dup: L.length - new Set(L.filter(q => q.bk).map(q => q.bk)).size - L.filter(q => !q.bk).length, eu: elenco(G.eu).length }; });
  confere(d.r > .95 && d.cj === 'HOU' && !d.dup, `elencos reais no save antigo (${Math.round(d.r * 100)}% dos nomes, sem repetição)`); confere(['v', 'sal', 'cx', 'h', 'ano'].every(k => d[k] === velho[k]) && d.eu <= 53, 'campanha, folha, caixa e história iguais');
  await p.evaluate(() => { for (let i = 0; i < 3; i++) { completa(G.eu); fechaSemana(); } render(1); }); await p.screenshot({ path: pasta + '/u-depois.png' });
  // correção em outra temporada: a nota muda, a idade do jogo não
  const x0 = await p.evaluate(() => { const q = Object.values(G.ps).find(q => q.n === 'Will Anderson Jr.'); return [q.o, q.idade]; }); base = { v: 1, em: 9, times: {}, jogadores: linhas.map(l => { const c = l.split(';'); return campo(c[1] === 'Will Anderson Jr.' ? campo(l, 4, +c[4] - 3) : l, 3, Math.min(48, +c[3] + 1)); }).join('\n') };
  await volta(p); const x1 = await p.evaluate(() => { const q = Object.values(G.ps).find(q => q.n === 'Will Anderson Jr.'); return [q.o, q.idade]; }); confere(x1[0] === x0[0] - 3 && x1[1] === x0[1], `lista de outro ano não envelhece o elenco (${x0} para ${x1})`);
  await p.context().close();

  // 3. save feito ontem, com elencos reais mas sem marcas
  base = { v: 1, times: {}, jogadores: null }; p = await abre(); await cria(p, 0, 'reais'); await p.evaluate(() => { for (const k of ['lista', 'bl', 'bt', 'bv', 'cid']) delete G[k]; Object.values(G.ps).forEach(q => delete q.bk); }); await volta(p);
  confere(await p.evaluate(() => G.lista === 'reais' && !document.querySelector('#dlg').open), 'save com elencos reais é reconhecido sem perguntar'); base = { v: 1, em: 5, times: {}, jogadores: linhas.map(l => l.includes(';Josh Allen;') ? campo(l, 4, 99) : l).join('\n') }; await volta(p); confere(await p.evaluate(() => Object.values(G.ps).find(q => q.n === 'Josh Allen').o) >= 97, 'e passa a receber as próximas atualizações');
  console.log('ERROS', er.length, er.slice(0, 5).join('\n')); console.log(falhas.length || er.length ? 'COM FALHAS' : 'TUDO CERTO'); await b.close(); srv.close();
})().catch(e => { console.log('FALHOU', e.message); process.exit(1); });
