// Mede os desafios: node ferramentas/desafios.js [tentativas] [ids]. Quem joga é o auxiliar, sem trocas: serve de piso.
const { chromium } = require('playwright'), [n = '8', ids = ''] = process.argv.slice(2);
(async () => {
  const b = await chromium.launch(), abre = async () => { const p = await (await b.newContext()).newPage(); p.on('pageerror', e => console.log('ERRO', e.message)); await p.goto('file://' + require('path').resolve(__dirname, '../index.html')); await p.waitForSelector('.ini h1'); return p; };
  const p0 = await abre(), L = ids ? ids.split(',') : await p0.evaluate(() => Object.keys(DES)), fila = L.flatMap(id => Array.from({ length: +n }, (_, k) => [id, k])), R = {}; await p0.context().close();
  await Promise.all([0, 1, 2, 3].map(async () => { const p = await abre(); while (fila.length) { const [id, k] = fila.shift(), r = await p.evaluate(([id, k]) => {
    autosave = () => {}; salva = async () => true; slotAtual = 'D'; const D = DES[id]; mundoDes(id, (k * 11 + 3) % 32, k * 1009 + 7);
    if (D.partida) { const c = []; for (let i = 0; i < 30; i++) { const j = jogoDe(G.eu), m = simula(j, true); D.prepara(m, 0); m.tudo ? m.tudo() : 0; c.push(D.nivel(m, 0)); } return c; }
    const t = meu(), ini = [t.ab, camp(t), Math.round(espaco(G.eu)), forcaT(G.eu).rk]; AC.auxpre('tudo'); let g = 0; while (!G.des.fim && g++ < 90) { if (G.fase === 'off') { const e = avancaEtapa(); if (e) { while (espaco(G.eu) < 0) dispensa(elenco(G.eu).sort((a, z) => z.sal - a.sal)[0]); completa(G.eu); } } else { completa(G.eu); fechaSemana(); } } return { nv: G.des.nv, fim: G.des.fim, ini, r: G.des.r, x: D.prog ? D.prog() : '' };
  }, [id, k]); (R[id] = R[id] || []).push(...(Array.isArray(r) ? r.map(nv => ({ nv })) : [r])); } await p.context().close(); }));
  for (const id of L) { const a = R[id], c = k => Math.round(a.filter(x => x.nv >= k).length / a.length * 100) + '%'; console.log(id.padEnd(9), 'bronze', c(1).padStart(4), 'prata', c(2).padStart(4), 'ouro', c(3).padStart(4), a[0].ini ? a.slice(0, 5).map(x => `${x.ini.join(' ')} > ${x.r} ${x.x}`).join(' | ') : a.length + ' jogos', a.every(x => x.fim || !x.ini) ? '' : 'SEM FIM'); } await b.close();
})();
