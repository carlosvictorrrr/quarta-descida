// Rivalidades: cada par de times tem um calor de 0 a 100. Parte da divisão e dos clássicos conhecidos, e muda com os jogos do seu time.
const CLASSICOS = 'CHI-GB:74 BAL-PIT:74 DAL-PHI:74 DAL-WAS:70 KC-LV:70 DAL-NYG:66 NYG-PHI:68 SF-SEA:68 LAR-SF:68 NE-NYJ:70 BUF-MIA:66 CLE-PIT:68 GB-MIN:68 ATL-NO:72 DEN-LV:66 CIN-PIT:64 BAL-CLE:62 PHI-WAS:62 CHI-DET:58 DET-GB:60 CHI-MIN:58 DEN-KC:60 HOU-IND:56 BUF-NE:62 CAR-ATL:56 LAC-LV:58 LAR-SEA:60 DAL-SF:56 BUF-KC:58 IND-NE:48 CIN-KC:50 DAL-GB:48 BAL-KC:46 LV-PIT:40 NYG-SF:38 NO-MIN:40'.split(' ').reduce((o, x) => { const [p, v] = x.split(':'); o[p.split('-').sort().join('-')] = +v; return o; }, {});
const baseRiv = (a, b) => CLASSICOS[[SIGLA0[a], SIGLA0[b]].sort().join('-')] || (T(a).conf === T(b).conf && T(a).div === T(b).div ? 50 : 0);
const livroRiv = () => { G.rv = G.rv || {}; return G.rv[G.eu] = G.rv[G.eu] || {}; };
const fichaRiv = i => livroRiv()[i] || (livroRiv()[i] = { q: 0, v: 0, d: 0, e: 0, pv: 0, pd: 0, sq: 0, L: [] });
function calor(a, b) { if (a === b) return 0; let v = baseRiv(a, b); const o = a === G.eu ? b : b === G.eu ? a : -1; if (o >= 0 && G.rv && G.rv[G.eu] && G.rv[G.eu][o]) v += G.rv[G.eu][o].q; return cl(Math.round(v), 0, 100); }
const calorJ = j => calor(j.h, j.a), advDe = j => j.h === G.eu ? j.a : j.h;
const NIV_RIV = [[72, 'Grande clássico', 3], [55, 'Clássico', 2], [35, 'Rival', 1]], nivRiv = h => NIV_RIV.find(x => h >= x[0]);
const chama = (on, w) => `<svg width="${w}" height="${w}" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2c1 4.500 7 6.500 7 12.500a7 7 0 01-14 0c0-3 1.700-4.800 3-6 .4 1.800 1.600 2.500 2.200 2.500C9.500 8 11 5 12 2z" fill="${on ? '#f0601a' : 'currentColor'}" ${on ? '' : 'opacity=".25"'}/>${on ? '<path d="M12 12c.6 2 3 2.800 3 5.200a3 3 0 01-6 0c0-1.400.8-2.200 1.400-2.800.3.8.8 1 1 1-.3-1.200.1-2.500.6-3.400z" fill="#ffd21f"/>' : ''}</svg>`;
const chamas = (h, w = 17, todas) => { const n = (nivRiv(h) || [0, '', 0])[2]; return n || todas ? `<span class="chamas" role="img" aria-label="Rivalidade ${h} de 100">${[1, 2, 3].filter(k => todas || k <= n).map(k => chama(k <= n, w)).join('')}</span>` : ''; };

// ---- efeitos ----
// clássico aperta o jogo: o time mais fraco cresce um pouco
function apertaRiv(j, p) { const h = calorJ(j); if (h < 50) return; const f = forcaT(j.h).tot - forcaT(j.a).tot, i = f > 0 ? 1 : 0; p.L[i].hab = (p.L[i].hab || 0) + Math.min(.8, Math.abs(f) * .16) * h / 100; }
const pubRiv = j => { const h = calorJ(j); return h >= 50 ? h / 1000 : 0; };
// anota o confronto e devolve o que ele representou
function anotaRiv(j) {
  const o = advDe(j), f = fichaRiv(o), c = j.h === G.eu, m = c ? j.hs : j.as, z = c ? j.as : j.hs, r = m > z ? 1 : m < z ? -1 : 0, po = j.s > 18, base = baseRiv(G.eu, o), antes = f.sq, x = { a: G.ano, s: j.s, m, z, c: c ? 1 : 0 };
  r > 0 ? f.v++ : r < 0 ? f.d++ : f.e++; if (po) r > 0 ? f.pv++ : f.pd++; f.sq = r > 0 ? Math.max(1, antes + 1) : r < 0 ? Math.min(-1, antes - 1) : 0; f.L.unshift(x); if (f.L.length > 12) f.L.pop(); if (r > 0 && m - z > ((f.mg || {}).d || 0)) f.mg = { d: m - z, a: G.ano, m, z };
  const dif = Math.abs(m - z); let q = dif <= 3 ? 5 : dif <= 8 ? 3 : base ? 1.5 : 0; if (j.ot) q += 3; if (r < 0 && dif >= 24) q += 4; if (po) q += r < 0 ? 24 : 14; f.q = cl(f.q + q, 0, 45); return { o, f, r, m, z, po, antes };
}
function resultadoRiv(j) {
  const h = calorJ(j), R_ = anotaRiv(j), { o, f, r, m, z, po, antes } = R_, t = meu(), a = T(o), k = h >= 50 ? h / 70 : 0, c = G.tec.conq, ganha = q => { if (!c[q]) { c[q] = G.ano; msg('Conquista', CONQ[q][0], CONQ[q][1]); } };
  if (k && r) { t.tor = cl(t.tor + (r > 0 ? 2.5 : -3) * k, 0, 100); t.dir = cl(t.dir + (r > 0 ? 1.4 : -1.4) * k, 0, 100); elenco(G.eu).forEach(p => p.mor = cl(p.mor + (r > 0 ? 2 : -2.200) * k, 10, 100)); }
  const ano = f.L.filter(x => x.a === G.ano && x.s <= 18);
  if (h >= 55 && r) { const nome = nivRiv(h)[1].toLowerCase(), t_ = r > 0 ? antes <= -3 ? `Fim do tabu: ${t.no} volta a vencer o ${a.no}` : f.sq >= 3 ? `${t.no} manda no ${a.no}: ${f.sq} vitórias seguidas` : `O ${nome} é do ${t.no}` : f.sq <= -3 ? `Tabu aumenta: ${-f.sq} derrotas seguidas para o ${a.no}` : `${a.no} leva o ${nome}`; noticia(t_, `${m} a ${z}. ${txRetro(o)}`, 'clube', j.id); }
  if (r > 0 && !po && ano.length === 2 && ano.every(x => x.m > x.z)) { G.tec.rep = cl(G.tec.rep + .8, 1, 99); t.tor = cl(t.tor + 2, 0, 100); msg('Torcida', `${a.no} varrido em ${G.ano}`, 'Duas vitórias em dois jogos contra o rival. A cidade está em festa.', 'rivais'); }
  if (po && r < 0) msg('Vestiário', `O ${a.no} virou assunto`, 'A eliminação doeu. O grupo já pergunta quando será o próximo encontro.', 'rivais');
  if (f.sq >= 5 && h >= 50) ganha('fregues'); if (po && r > 0 && f.pd > 0) ganha('vinga'); const dv = G.jogos.filter(x => x.s <= 18 && x.d && (x.h === G.eu || x.a === G.eu) && T(advDe(x)).conf === t.conf && T(advDe(x)).div === t.div); if (dv.length === 6 && dv.every(x => venc(x) === G.eu)) ganha('div6');
}
Object.assign(CONQ, { fregues: ['Freguês', 'Venceu o mesmo rival cinco vezes seguidas'], div6: ['Dono da divisão', 'Venceu os seis jogos contra a divisão numa temporada'], vinga: ['Vingança', 'Venceu nos playoffs um time que já tinha eliminado o seu'] });
const esfriaRiv = () => { for (const e in G.rv || {}) for (const o in G.rv[e]) G.rv[e][o].q = Math.round(G.rv[e][o].q * .8 * 10) / 10; };
// carreira de antes desta novidade: aproveita os jogos da temporada
function garanteRiv() { if (G.rv) return; G.rv = {}; if (G.fase !== 'off' || !G.mov) G.jogos.filter(j => j.d && (j.h === G.eu || j.a === G.eu)).sort((a, z) => a.s - z.s).forEach(anotaRiv); }

// ---- textos e telas ----
const retro = o => { const f = livroRiv()[o]; return f ? `${f.v}-${f.d}${f.e ? '-' + f.e : ''}` : ''; };
function txRetro(o) { const f = livroRiv()[o]; if (!f || !f.L.length) return 'Primeiro encontro da sua carreira.'; const u = f.L[0], n = f.v + f.d + f.e; return n === 1 ? `No único encontro, ${u.m > u.z ? 'vitória' : u.m < u.z ? 'derrota' : 'empate'} por ${u.m} a ${u.z}.` : `Retrospecto: ${f.v} vitória${f.v === 1 ? '' : 's'} e ${f.d} derrota${f.d === 1 ? '' : 's'}${f.e ? ` e ${f.e} empate${f.e > 1 ? 's' : ''}` : ''}. ${Math.abs(f.sq) > 1 ? `${Math.abs(f.sq)} ${f.sq > 0 ? 'vitórias' : 'derrotas'} seguidas.` : `Último: ${u.m} a ${u.z}.`}`; }
const fitaRiv = j => { const h = calorJ(j), n = nivRiv(h); return n && n[2] > 1 ? `<span class="fita frv">${n[1]} ${chamas(h, 16)}</span>` : ''; };
const linhaRiv = j => { const o = advDe(j), f = livroRiv()[o]; return calorJ(j) >= 35 || (f && f.L.length) ? `<p class="sm hh">${txRetro(o)}</p>` : ''; };
function cartaRiv(o, grande) {
  const f = livroRiv()[o] || { v: 0, d: 0, e: 0, L: [], sq: 0, pv: 0, pd: 0 }, h = calor(G.eu, o), n = nivRiv(h), t = T(o), px = G.jogos.filter(j => !j.d && (j.h === G.eu || j.a === G.eu) && advDe(j) === o).sort((a, z) => a.s - z.s)[0];
  return `<section class="p"><div class="rvt">${escudo(t, grande ? 76 : 54)}<div><h3>${tl(o)}</h3><div class="li" style="gap:7px">${chamas(h, 18, 1)}<span class="sm">${n ? n[1] : 'Morno'}</span></div></div><div class="rvr"><b>${f.v}-${f.d}${f.e ? '-' + f.e : ''}</b><span class="sm mu">na carreira</span></div></div><div class="bar" style="margin:9px 0"><i style="width:${h}%;background:#f0601a"></i></div>
  ${f.L.length ? `<div class="li" style="gap:5px">${f.L.slice(0, 8).map(x => `<span class="rvj ${x.m > x.z ? 'v' : x.m < x.z ? 'd' : ''}" title="${x.a}, ${esc(nomeSem(x.s).toLowerCase())}">${x.m > x.z ? 'V' : x.m < x.z ? 'D' : 'E'} ${x.m}-${x.z}</span>`).join('')}</div>` : '<p class="sm mu">Ainda não se enfrentaram na sua carreira.</p>'}
  <p class="sm mu" style="margin-top:7px">${[Math.abs(f.sq) > 1 ? `${Math.abs(f.sq)} ${f.sq > 0 ? 'vitórias' : 'derrotas'} seguidas` : '', f.pv + f.pd ? `Playoffs: ${f.pv}-${f.pd}` : '', f.mg ? `Maior vitória: ${f.mg.m} a ${f.mg.z} em ${f.mg.a}` : '', px ? `Próximo: ${diaTxt(dataJogo(px), 1)}, ${px.h === G.eu ? 'em casa' : 'fora'}` : ''].filter(Boolean).join('. ')}${px || f.mg || f.L.length ? '.' : ''}</p></section>`;
}
function vRivais() {
  const L = G.ts.map(t => t.i).filter(i => i !== G.eu).map(i => ({ i, h: calor(G.eu, i), n: (livroRiv()[i] || { L: [] }).L.length })).filter(x => x.h >= 35 || (x.n && x.h >= 15)).sort((a, z) => z.h - a.h).slice(0, 10), Lg = []; for (let a = 0; a < 32; a++) for (let z = a + 1; z < 32; z++) { const h = baseRiv(a, z); if (h >= 66) Lg.push([a, z, h]); }
  return `<div class="g2">${L.map((x, k) => cartaRiv(x.i, k === 0)).join('')}</div><div class="g2"><section class="p"><h3>O que esquenta</h3><p class="sm">Jogo decidido no fim, prorrogação, goleada sofrida e, acima de tudo, playoffs. Uma eliminação pode criar um rival novo. A cada temporada a rivalidade esfria um pouco.</p></section><section class="p"><h3>O que está em jogo</h3><p class="sm">Num clássico, o resultado pesa mais na torcida, na diretoria e no vestiário, o estádio enche mais e o time mais fraco cresce.</p></section></div>
  <section class="p"><h3>Grandes clássicos da liga</h3><div class="g2" style="gap:0 24px">${Lg.sort((a, z) => z[2] - a[2]).slice(0, 12).map(([a, z, h]) => `<div class="item"><div class="li" style="gap:8px">${escudo(T(a), 30)}<span>${tl(a)} e ${tl(z)}</span>${escudo(T(z), 30)}</div>${chamas(h, 15)}</div>`).join('')}</div></section>`;
}

// ---- semana de clássico: perguntas e acontecimentos ----
const ehClass = c => c.j && calorJ(c.j) >= 55;
COLETIVAS.push(...[
  { id: 'r1', se: ehClass, x: c => `Semana de ${nivRiv(calorJ(c.j))[1].toLowerCase()} contra o ${c.a.no}. É um jogo como os outros?`, o: [['É o jogo do ano', 'Torcida e time ligados, pressão também', e => junta(e.tor(4), e.jogo(1, 1, 20), e.dir(-1))], ['Vale o mesmo que os outros', 'Cabeça fria', e => junta(e.moral(2), e.dir(1))]] },
  { id: 'r2', se: c => ehClass(c) && (livroRiv()[c.a.i] || {}).sq <= -2, x: c => `São ${-livroRiv()[c.a.i].sq} derrotas seguidas para o ${c.a.no}. Isso mexe com o grupo?`, o: [['Mexe, e é bom que mexa', 'Time entra mordido', e => junta(e.jogo(1.4, 1.4, 20), e.moral(-1))], ['Não olho para trás', 'Tira o peso', e => junta(e.moral(3))]] },
  { id: 'r3', se: c => ehClass(c) && (livroRiv()[c.a.i] || {}).sq >= 2, x: c => `Vocês venceram os últimos ${livroRiv()[c.a.i].sq} contra o ${c.a.no}. Viraram fregueses?`, o: [['Eu não disse isso, você disse', 'A torcida adora, o outro lado anota', e => junta(e.tor(4), e.jogo(-.6, 0, 15))], ['Cada jogo começa do zero', 'Respeito', e => junta(e.dir(2))]] },
].map(e => ({ ...e, q: 'tec', col: 1, rv: 1, t: 'Pergunta da imprensa', o: [...e.o, ['Mandar o auxiliar', 'Sem efeito', () => 'O auxiliar respondeu por você, sem sustos.']] })));
EV_SEMANA.push(
  { id: 'rcartaz', q: 'est', se: ehClass, t: 'Provocação na cidade', x: c => `Apareceu um painel gigante com as cores do ${c.a.no} na avenida que leva ao centro de treinamento.`, o: [['Pendurar uma foto no vestiário', 'Combustível para o grupo', e => junta(e.moral(3), e.jogo(.8, .8, 15))], ['Responder com outro painel', 'Custa 1 milhão, a torcida delira', e => junta(e.cx(-1), e.tor(5))], ['Ignorar', 'Foco no jogo', e => junta(e.dir(1))]] },
  { id: 'rtreino', q: 'time', se: ehClass, t: 'Treino aberto lotado', x: c => `Milhares de torcedores querem ver o último treino antes do jogo com o ${c.a.no}.`, o: [['Abrir os portões', 'Festa, mas o plano pode vazar', e => sorte(.65, () => junta(e.tor(5), e.moral(3)), () => 'Alguém filmou uma jogada ensaiada: ' + junta(e.tor(3), e.jogo(-1, 0, 20)))], ['Treinar a portas fechadas', 'Preparação completa', e => junta(e.jogo(1, 1, 15), e.tor(-2))]] },
  { id: 'rveterano', q: 'jog', se: ehClass, p: () => estrela(p => p.exp >= 5), t: 'Quem conhece, conta', x: c => `${c.p.n} já viveu muitos jogos contra o ${c.a.no} e se ofereceu para falar com os mais novos.`, o: [['Dar a palavra', 'Os jovens entram ligados', e => junta(e.mp(5), e.moral(2), e.jogo(.6, .6, 15))], ['Preferir vídeo', 'Estudo do adversário', e => junta(e.jogo(1, 0, 18))]] },
);
