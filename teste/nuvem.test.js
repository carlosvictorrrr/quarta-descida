// Logos e base compartilhada com um GitHub simulado: node teste/nuvem.test.js PASTA_DAS_IMAGENS
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path'), http = require('http'), os = require('os');
const pasta = process.argv[2] || '.', falhas = [];
const confere = (c, m) => { console.log(c ? 'ok    ' : 'FALHOU', m); if (!c) falhas.push(m); };
const raiz = path.resolve(__dirname, '..'), site = fs.mkdtempSync(path.join(os.tmpdir(), 'qd-site-'));
for (const x of ['index.html', 'css', 'js', 'nuvem', 'img', 'versao.json']) fs.cpSync(path.join(raiz, x), path.join(site, x), { recursive: true });
fs.writeFileSync(site + '/nuvem/base.json', '{"v":1,"times":{"SEA":{"est":"Já Publicado"}},"jogadores":null}');
const TIPO = { html: 'text/html', js: 'text/javascript', css: 'text/css', json: 'application/json', png: 'image/png', svg: 'image/svg+xml' };
const srv = http.createServer((q, r) => { const f = path.join(site, decodeURIComponent(q.url.split('?')[0]).replace(/\/$/, '/index.html')); if (!f.startsWith(site) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': TIPO[f.split('.').pop()] || 'text/plain' }); r.end(fs.readFileSync(f)); });

// só o que a página usa da API do GitHub; grava em "site" quando o ramo é atualizado
const git = { blobs: {}, arvores: {}, commits: {}, n: 0, pedidos: [] };
async function github(rota) {
  const q = rota.request(), u = new URL(q.url()), c = u.pathname.replace('/repos/fulano/jogo', ''), cab = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*' };
  const re = (o, status = 200) => rota.fulfill({ status, headers: cab, contentType: 'application/json', body: JSON.stringify(o) });
  if (q.method() === 'OPTIONS') return rota.fulfill({ status: 204, headers: cab });
  if (q.headers().authorization !== 'Bearer chave-certa') return re({}, 401);
  git.pedidos.push(q.method() + ' ' + c); const b = q.postData() ? JSON.parse(q.postData()) : null, id = p => p + (++git.n);
  if (c === '') return re({ default_branch: 'main' });
  if (c === '/git/ref/heads/main') return re({ object: { sha: 'topo' } });
  if (c === '/git/commits/topo') return re({ tree: { sha: 'arv0' } });
  if (c === '/contents/nuvem/base.json') return re({ sha: 'base' });
  if (c === '/git/blobs/base') return re({ content: fs.readFileSync(site + '/nuvem/base.json').toString('base64') });
  if (c === '/git/blobs') { const i = id('b'); git.blobs[i] = Buffer.from(b.content, b.encoding); return re({ sha: i }, 201); }
  if (c === '/git/trees') { const i = id('t'); git.arvores[i] = b.tree; return re({ sha: i }, 201); }
  if (c === '/git/commits') { const i = id('c'); git.commits[i] = b; return re({ sha: i }, 201); }
  if (c === '/git/refs/heads/main') { for (const x of git.arvores[git.commits[b.sha].tree]) fs.writeFileSync(path.join(site, x.path), x.sha ? git.blobs[x.sha] : x.content); return re({}); }
  return re({}, 404);
}

(async () => {
  await new Promise(r => srv.listen(0, '127.0.0.1', r)); const url = `http://127.0.0.1:${srv.address().port}/`;
  const b = await chromium.launch(), er = [];
  const abre = async (op = {}) => { const c = await b.newContext({ viewport: { width: 1280, height: 850 }, ignoreHTTPSErrors: true, ...op }); await c.route('https://api.github.com/**', github); const p = await c.newPage(); p.on('pageerror', e => er.push(e.stack)); p.on('console', m => m.type() === 'error' && !/401/.test(m.text()) && er.push(m.text())); await p.goto(url); await p.waitForSelector('.ini h1'); return p; };
  const larg = async (p, n) => { const w = await p.evaluate(() => [document.documentElement.scrollWidth, innerWidth]); if (w[0] > w[1]) console.log(await p.evaluate(() => [...document.querySelectorAll('body *')].filter(e => e.getBoundingClientRect().right > innerWidth && !e.closest('.scroll')).slice(0, 6).map(e => e.tagName + '.' + e.className + '#' + e.id + ' ' + Math.round(e.getBoundingClientRect().right) + ' ' + e.textContent.slice(0, 40)))); confere(w[0] <= w[1], 'sem rolagem lateral: ' + n); };

  let p = await abre();
  // desenhos de teste: um com fundo branco (JPG), um SVG transparente e um nome desconhecido
  const jpg = Buffer.from((await p.evaluate(() => { const c = document.createElement('canvas'); c.width = 600; c.height = 400; const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, 600, 400); x.fillStyle = '#e01070'; x.beginPath(); x.arc(300, 200, 150, 0, 7); x.fill(); x.fillStyle = '#fff'; x.fillRect(260, 160, 80, 80); return c.toDataURL('image/jpeg', .95); })).split(',')[1], 'base64');
  const svg = Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300"><path d="M150 10L290 280H10z" fill="#19c37d" stroke="#fff" stroke-width="12"/></svg>');
  await p.click('[data-a=personaliza]'); await p.waitForSelector('#plogos', { state: 'attached' });
  await p.setInputFiles('#plogos', [{ name: 'kansas-city-chiefs.jpg', mimeType: 'image/jpeg', buffer: jpg }, { name: 'BUF.svg', mimeType: 'image/svg+xml', buffer: svg }, { name: 'foto.png', mimeType: 'image/png', buffer: jpg }]);
  await p.waitForFunction(() => Object.keys(LOGO).length === 2);
  await p.waitForTimeout(300); confere((await p.textContent('#aviso')).includes('foto.png'), 'avisa o arquivo que não reconheceu');
  const px = await p.evaluate(async () => { const i = new Image(); i.src = LOC.times.KC.logo; await i.decode(); const c = document.createElement('canvas'); c.width = i.width; c.height = i.height; const x = c.getContext('2d'); x.drawImage(i, 0, 0); const a = (u, v) => x.getImageData(u, v, 1, 1).data[3]; return [i.width, i.height, a(1, 1), a(i.width / 2, i.height / 2)]; });
  confere(px[2] === 0 && px[3] === 255 && Math.abs(px[0] - px[1]) < 6 && px[0] <= 420, 'fundo branco sai, branco de dentro fica, imagem recortada ' + px);
  await p.setInputFiles('#pl9', { name: 'qualquer.svg', mimeType: 'image/svg+xml', buffer: svg }); await p.waitForFunction(() => Object.keys(LOGO).length === 3);
  await p.click('[data-a=pedita][data-x="13"]'); await p.fill('#qe', 'Estádio <b>Novo</b>'); await p.click('[data-a=peditaok]'); await p.waitForTimeout(200);
  await p.fill('#plista', (await p.inputValue('#plista')).replace('Patrick Mahomes', 'Nome Trocado')); await p.click('[data-a=plistaok]'); await p.waitForTimeout(200);
  await p.evaluate(() => scrollTo(0, 0)); await p.screenshot({ path: pasta + '/n-tela.png', fullPage: false });
  await p.reload(); await p.waitForSelector('.ini h1'); confere(await p.evaluate(() => Object.keys(LOGO).length) === 3, 'mudanças ficam neste navegador');
  const antes = await abre(); confere(await antes.evaluate(() => Object.keys(LOGO).length) === 0, 'antes de publicar outro visitante não vê'); await antes.context().close();
  await p.click('[data-a=personaliza]'); await p.fill('#ghrepo', 'fulano/jogo'); await p.fill('#ghchave', 'errada'); await p.click('[data-a=ppublica]'); await p.waitForFunction(() => /não aceitou a chave/.test(document.querySelector('#ghmsg').textContent)); confere(true, 'chave errada tem explicação');
  await p.fill('#ghchave', 'chave-certa'); await p.click('[data-a=ppublica]'); await p.waitForFunction(() => /^Publicado/.test(document.querySelector('#ghmsg').textContent), null, { timeout: 10000 });
  confere(await p.evaluate(() => pendentes()) === 0, 'nada pendente depois de publicar');
  confere(!(await p.evaluate(async () => JSON.stringify(await dbOp('readonly', s => s.getAll())) + JSON.stringify(localStorage))).includes('chave-certa'), 'a chave não fica gravada');
  confere(['KC', 'BUF'].every(s => fs.existsSync(`${site}/nuvem/logos/${s}.png`)), 'arquivos das logos no repositório');
  await p.context().close();

  // outro visitante, no celular
  p = await abre({ viewport: { width: 390, height: 844 }, colorScheme: 'dark' });
  const v = await p.evaluate(() => ({ n: Object.keys(LOGO).length, kc: TIMES[13][7], sea: TIMES[31][7], l: listaBase().includes('Nome Trocado'), u: LOGO[13] }));
  confere(v.n === 3 && /^nuvem\/logos\/KC\.png/.test(v.u), 'visitante vê as logos'); confere(v.kc === 'Estádio bNovo/b', 'visitante vê o estádio, sem marcação: ' + v.kc); confere(v.sea === 'Já Publicado', 'publicar não apaga o que já estava lá'); confere(v.l, 'visitante recebe a lista de jogadores');
  await p.click('[data-a=personaliza]'); await p.waitForTimeout(200); await larg(p, 'times e logos'); await p.screenshot({ path: pasta + '/n-cel.png' });
  await p.click('[data-a=pvolta]'); await p.click('[data-a=novo]'); await p.waitForSelector('.tm'); await larg(p, 'nova carreira'); await p.screenshot({ path: pasta + '/n-novo.png' });
  await p.selectOption('#nj', 'inv'); await p.waitForTimeout(150); await p.selectOption('#nj', 'reais'); await p.waitForTimeout(150);
  await p.click('.tm[data-x="13"]'); await p.uncheck('[data-n=draft]'); await p.uncheck('[data-n=tut]'); await p.evaluate(() => { N.ev = false; N.cal = false; }); await p.click('[data-a=cria]'); await p.waitForSelector('.duelo'); await p.waitForTimeout(300); await larg(p, 'painel'); await p.screenshot({ path: pasta + '/n-painel.png' });
  confere(await p.evaluate(() => meu().est === TIMES[13][7] && elenco(G.eu).some(q => q.n === 'Nome Trocado') && elenco(G.eu).some(q => q.n === 'Chris Jones')), 'carreira nova com elenco e estádio publicados');
  await p.evaluate(() => { const j = jogoDe(G.eu); if (j.h !== G.eu) [j.h, j.a] = [j.a, j.h]; G.modo = 'auto'; comeca(); }); await p.setViewportSize({ width: 1280, height: 850 }); await p.waitForTimeout(1500); await p.screenshot({ path: pasta + '/n-jogo.png' });
  // base publicada com conteúdo hostil
  fs.writeFileSync(site + '/nuvem/base.json', JSON.stringify({ v: 1, times: { BUF: { no: '<img src=x onerror=window.X=1>', est: '"><img src=x onerror=window.X=1>', logo: 'x" onload="window.X=1', c1: 'red;}' }, ZZZ: {} }, jogadores: 5 }));
  p = await abre(); await p.click('[data-a=personaliza]'); await p.waitForTimeout(200); await p.click('[data-a=pvolta]'); await p.click('[data-a=novo]'); await p.waitForTimeout(300);
  confere(!(await p.evaluate(() => window.X)) && await p.evaluate(() => !LOGO[0] && TIMES[0][5] === TORIG[0][5]), 'base hostil é neutralizada');
  console.log('ERROS', er.length, er.slice(0, 5).join('\n')); console.log(falhas.length || er.length ? 'COM FALHAS' : 'TUDO CERTO');
  await b.close(); srv.close();
})().catch(e => { console.log('FALHOU', e.message); process.exit(1); });
