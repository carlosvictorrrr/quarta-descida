// Versão nova chega sem misturar arquivos, com o cache do GitHub Pages (10 minutos): node teste/versao.test.js
const { chromium } = require('playwright'), fs = require('fs'), path = require('path'), http = require('http'), os = require('os'), { execFileSync } = require('child_process');
const falhas = [], confere = (c, m) => { console.log(c ? 'ok    ' : 'FALHOU', m); if (!c) falhas.push(m); }, raiz = path.resolve(__dirname, '..');
console.log(execFileSync('node', [raiz + '/ferramentas/versao.js', 'confere']).toString().trim());
const site = fs.mkdtempSync(path.join(os.tmpdir(), 'qd-v-')); for (const x of ['index.html', 'versao.json', 'css', 'js', 'img', 'nuvem', 'ferramentas']) fs.cpSync(path.join(raiz, x), path.join(site, x), { recursive: true });
const T = { html: 'text/html', js: 'text/javascript', css: 'text/css', json: 'application/json', svg: 'image/svg+xml', png: 'image/png' };
const srv = http.createServer((q, r) => { const f = path.join(site, q.url.split('?')[0].replace(/\/$/, '/index.html')); if (!fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': T[f.split('.').pop()] || 'text/plain', 'cache-control': 'max-age=600' }); r.end(fs.readFileSync(f)); });
(async () => {
  await new Promise(r => srv.listen(0, '127.0.0.1', r)); const url = `http://127.0.0.1:${srv.address().port}/`, b = await chromium.launch(), er = [], c = await b.newContext({ ignoreHTTPSErrors: true }), p = await c.newPage(); p.on('pageerror', e => er.push(e.stack));
  let cargas = 0; p.on('load', () => cargas++); await p.goto(url); await p.waitForSelector('.ini h1'); const v0 = await p.evaluate(() => VERSAO); await p.waitForTimeout(400); confere(cargas === 1 && v0.length === 10, 'mesma versão não recarrega');
  await p.evaluate(async () => { N.t = 4; N.draft = false; N.tut = false; N.ev = false; await cria(); await salva(); });
  // publica uma versão nova: muda JS e CSS
  const troca = s => { fs.writeFileSync(site + '/js/personagem.js', fs.readFileSync(site + '/js/personagem.js', 'utf8').replace(/Comece uma carreira realista como treinador iniciante[^']*/, 'Comece uma carreira realista como treinador iniciante' + s)); fs.appendFileSync(site + '/css/estilo.css', '\n:root{--teste:"' + s + '"}\n'); execFileSync('node', [site + '/ferramentas/versao.js']); };
  const le = () => p.evaluate(() => [MODOS_C[1][2], getComputedStyle(document.documentElement).getPropertyValue('--teste'), VERSAO]);
  troca(' DOIS'); await p.evaluate(() => { _conf = 0; return procura(); }); confere(await p.isVisible('#nova'), 'com a carreira aberta aparece o aviso, sem recarregar sozinho'); await p.click('[data-a=versaoja]'); await p.waitForSelector('.ini h1'); let r = await le(); confere(/DOIS$/.test(r[0]) && /DOIS/.test(r[1]) && r[2] !== v0, 'atualizar traz textos e visual da mesma versão'); confere(await p.isVisible('[data-a=carregar]'), 'a carreira continua salva');
  // visita comum, com index.html ainda guardado no cache
  troca(' TRES'); cargas = 0; const p2 = await c.newPage(); p2.on('load', () => cargas++); await p2.goto(url); await p2.waitForFunction(() => / TRES$/.test(MODOS_C[1][2]), null, { timeout: 8000 }); await p2.waitForSelector('.ini h1'); r = await p2.evaluate(() => [MODOS_C[1][2], getComputedStyle(document.documentElement).getPropertyValue('--teste')]); confere(/TRES/.test(r[1]) && cargas <= 2, `quem volta ao site recebe a versão nova sozinho (${cargas} cargas)`);
  // versao.json diferente do index (publicação pela metade) não pode virar ciclo
  fs.writeFileSync(site + '/versao.json', '{"v":"abcdef1234"}'); const p3 = await c.newPage(); let n3 = 0; p3.on('load', () => n3++); await p3.goto(url); await p3.waitForTimeout(1800); confere(n3 <= 2 && await p3.isVisible('.ini h1'), `sem ciclo de recarga (${n3} cargas)`);
  console.log('ERROS', er.length, er.slice(0, 4).join('\n')); console.log(falhas.length || er.length ? 'COM FALHAS' : 'TUDO CERTO'); await b.close(); srv.close();
})().catch(e => { console.log('FALHOU', e.message); process.exit(1); });
