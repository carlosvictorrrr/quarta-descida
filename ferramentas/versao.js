// Carimba a versão: node ferramentas/versao.js   (rode antes de cada publicação)
// Cada arquivo ganha ?v=versão no index.html, para o navegador nunca misturar arquivos de versões diferentes.
const fs = require('fs'), path = require('path'), raiz = path.join(__dirname, '..');
const arqs = ['css', 'js', 'img'].flatMap(d => fs.readdirSync(path.join(raiz, d)).sort().map(f => d + '/' + f)), h = require('crypto').createHash('sha1');
let html = fs.readFileSync(path.join(raiz, 'index.html'), 'utf8').replace(/((?:src|href)="(?:css|js|img)\/[^"?]+)(?:\?v=\w+)?"/g, '$1"').replace(/(<meta name="versao" content=")\w*"/, '$1"');
// todos os arquivos dividem os mesmos nomes: um nome repetido derruba o jogo inteiro, então é acusado aqui
try { new (require('vm').Script)([...html.matchAll(/src="(js\/[^"?]+)"/g)].map(m => fs.readFileSync(path.join(raiz, m[1]), 'utf8')).join('\n;')); } catch (e) { console.log('FALHOU:', e.message); process.exit(1); }
arqs.forEach(f => h.update(f).update(fs.readFileSync(path.join(raiz, f)))); h.update(html); const v = h.digest('hex').slice(0, 10);
const novo = html.replace(/((?:src|href)="(?:css|js|img)\/[^"]+)"/g, `$1?v=${v}"`).replace(/(<meta name="versao" content=")"/, `$1${v}"`);
if (process.argv[2] === 'confere') { const ok = fs.readFileSync(path.join(raiz, 'index.html'), 'utf8') === novo && JSON.parse(fs.readFileSync(path.join(raiz, 'versao.json'), 'utf8')).v === v; console.log(ok ? 'TUDO CERTO' : 'FALHOU: rode node ferramentas/versao.js'); process.exit(ok ? 0 : 1); }
fs.writeFileSync(path.join(raiz, 'index.html'), novo); fs.writeFileSync(path.join(raiz, 'versao.json'), JSON.stringify({ v }) + '\n'); console.log('versão', v);
