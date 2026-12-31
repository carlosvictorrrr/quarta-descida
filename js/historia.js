// Super Bowls de verdade, recordes da NFL e a caça a eles dentro da carreira.
// ano da temporada;campeão;pontos;vice;pontos;MVP da final;P se teve prorrogação;nome da época do campeão;nome da época do vice
const FINAIS = `1966;GB;35;KC;10;Bart Starr
1967;GB;33;LV;14;Bart Starr;;;Oakland Raiders
1968;NYJ;16;IND;7;Joe Namath;;;Baltimore Colts
1969;KC;23;MIN;7;Len Dawson
1970;IND;16;DAL;13;Chuck Howley;;Baltimore Colts
1971;DAL;24;MIA;3;Roger Staubach
1972;MIA;14;WAS;7;Jake Scott;;;Washington
1973;MIA;24;MIN;7;Larry Csonka
1974;PIT;16;MIN;6;Franco Harris
1975;PIT;21;DAL;17;Lynn Swann
1976;LV;32;MIN;14;Fred Biletnikoff;;Oakland Raiders
1977;DAL;27;DEN;10;Harvey Martin e Randy White
1978;PIT;35;DAL;31;Terry Bradshaw
1979;PIT;31;LAR;19;Terry Bradshaw
1980;LV;27;PHI;10;Jim Plunkett;;Oakland Raiders
1981;SF;26;CIN;21;Joe Montana
1982;WAS;27;MIA;17;John Riggins;;Washington
1983;LV;38;WAS;9;Marcus Allen;;Los Angeles Raiders;Washington
1984;SF;38;MIA;16;Joe Montana
1985;CHI;46;NE;10;Richard Dent
1986;NYG;39;DEN;20;Phil Simms
1987;WAS;42;DEN;10;Doug Williams;;Washington
1988;SF;20;CIN;16;Jerry Rice
1989;SF;55;DEN;10;Joe Montana
1990;NYG;20;BUF;19;Ottis Anderson
1991;WAS;37;BUF;24;Mark Rypien;;Washington
1992;DAL;52;BUF;17;Troy Aikman
1993;DAL;30;BUF;13;Emmitt Smith
1994;SF;49;LAC;26;Steve Young;;;San Diego Chargers
1995;DAL;27;PIT;17;Larry Brown
1996;GB;35;NE;21;Desmond Howard
1997;DEN;31;GB;24;Terrell Davis
1998;DEN;34;ATL;19;John Elway
1999;LAR;23;TEN;16;Kurt Warner;;St. Louis Rams
2000;BAL;34;NYG;7;Ray Lewis
2001;NE;20;LAR;17;Tom Brady;;;St. Louis Rams
2002;TB;48;LV;21;Dexter Jackson;;;Oakland Raiders
2003;NE;32;CAR;29;Tom Brady
2004;NE;24;PHI;21;Deion Branch
2005;PIT;21;SEA;10;Hines Ward
2006;IND;29;CHI;17;Peyton Manning
2007;NYG;17;NE;14;Eli Manning
2008;PIT;27;ARI;23;Santonio Holmes
2009;NO;31;IND;17;Drew Brees
2010;GB;31;PIT;25;Aaron Rodgers
2011;NYG;21;NE;17;Eli Manning
2012;BAL;34;SF;31;Joe Flacco
2013;SEA;43;DEN;8;Malcolm Smith
2014;NE;28;SEA;24;Tom Brady
2015;DEN;24;CAR;10;Von Miller
2016;NE;34;ATL;28;Tom Brady;P
2017;PHI;41;NE;33;Nick Foles
2018;NE;13;LAR;3;Julian Edelman
2019;KC;31;SF;20;Patrick Mahomes
2020;TB;31;KC;9;Tom Brady
2021;LAR;23;CIN;20;Cooper Kupp
2022;KC;38;PHI;35;Patrick Mahomes
2023;KC;25;SF;22;Patrick Mahomes;P
2024;PHI;40;KC;22;Jalen Hurts
2025;SEA;29;NE;13;Kenneth Walker III`.split('\n').map(l => { const c = l.split(';'); return { ano: +c[0], c: SIGLA0.indexOf(c[1]), pc: +c[2], v: SIGLA0.indexOf(c[3]), pv: +c[4], mvp: c[5], ot: c[6] === 'P', nc: c[7] || '', nv: c[8] || '' }; });
const romano = n => [[50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']].reduce((s, [v, r]) => { while (n >= v) { s += r; n -= v; } return s; }, '');
const nmr = v => (Math.round(v * 10) / 10).toLocaleString("pt-BR");
const titReais = i => FINAIS.filter(f => f.c === i).length;

// técnicos com dois ou mais Super Bowls; as temporadas apontam para FINAIS, de onde vem o time
const TEC_SB = { 'Bill Belichick': [2001, 2003, 2004, 2014, 2016, 2018], 'Chuck Noll': [1974, 1975, 1978, 1979], 'Bill Walsh': [1981, 1984, 1988], 'Joe Gibbs': [1982, 1987, 1991], 'Andy Reid': [2019, 2022, 2023], 'Vince Lombardi': [1966, 1967], 'Tom Landry': [1971, 1977], 'Don Shula': [1972, 1973], 'Tom Flores': [1980, 1983], 'Bill Parcells': [1986, 1990], 'George Seifert': [1989, 1994], 'Jimmy Johnson': [1992, 1993], 'Mike Shanahan': [1997, 1998], 'Tom Coughlin': [2007, 2011] };
function hallFama(min = 2) {
  const L = Object.entries(TEC_SB).map(([n, a]) => ({ n, tit: a.map(ano => ({ ano, t: FINAIS.find(f => f.ano === ano).c })) })), jogo = {};
  G.ts.forEach(t => t.hist.forEach(h => { if (h.c) (jogo[h.tec] = jogo[h.tec] || []).push({ ano: h.ano, t: t.i }); }));
  for (const n in jogo) L.push({ n, meu: n === G.tec.n, jogo: 1, tit: jogo[n].sort((a, b) => a.ano - b.ano) });
  L.sort((a, b) => b.tit.length - a.tit.length || a.tit[0].ano - b.tit[0].ano); return L.filter(x => x.tit.length >= min).map((x, i, R) => ({ ...x, pos: R.findIndex(y => y.tit.length === x.tit.length) + 1 }));
}

// ---- recordes da NFL ----
// grupo;chave;nome;marca;dono (n: quanto menor, melhor)
const RNFL = [
  ['jogo', 'py', 'Jardas passadas', 554, 'Norm Van Brocklin, 1951'], ['jogo', 'pt', 'Touchdowns de passe', 7, 'Oito quarterbacks, Nick Foles e Drew Brees entre eles'], ['jogo', 'ry', 'Jardas corridas', 296, 'Adrian Peterson, 2007'], ['jogo', 'cy', 'Jardas recebidas', 336, 'Flipper Anderson, 1989'], ['jogo', 'rc', 'Recepções', 21, 'Brandon Marshall, 2009'],
  ['jogo', 'td', 'Touchdowns de um jogador', 6, 'Ernie Nevers, Dub Jones, Gale Sayers e Alvin Kamara'], ['jogo', 'sk', 'Sacks', 7, 'Derrick Thomas, 1990'], ['jogo', 'in', 'Interceptações', 4, 'Vários jogadores'], ['jogo', 'fm', 'Field goals', 8, 'Rob Bironas, 2007'], ['jogo', 'fl', 'Field goal mais longo', 68, 'Cam Little, 2025'],
  ['temp', 'py', 'Jardas passadas', 5477, 'Peyton Manning, 2013'], ['temp', 'pt', 'Touchdowns de passe', 55, 'Peyton Manning, 2013'], ['temp', 'ry', 'Jardas corridas', 2105, 'Eric Dickerson, 1984'], ['temp', 'rt', 'Touchdowns corridos', 28, 'LaDainian Tomlinson, 2006'], ['temp', 'cy', 'Jardas recebidas', 1964, 'Calvin Johnson, 2012'], ['temp', 'rc', 'Recepções', 149, 'Michael Thomas, 2019'], ['temp', 'ct', 'Touchdowns recebidos', 23, 'Randy Moss, 2007'],
  ['temp', 'td', 'Touchdowns no total', 31, 'LaDainian Tomlinson, 2006'], ['temp', 'sk', 'Sacks', 23, 'Myles Garrett, 2025'], ['temp', 'in', 'Interceptações', 14, 'Dick “Night Train” Lane, 1952'], ['temp', 'fm', 'Field goals', 44, 'David Akers, 2011, e Ka’imi Fairbairn, 2025'],
  ['carr', 'py', 'Jardas passadas', 89214, 'Tom Brady'], ['carr', 'pt', 'Touchdowns de passe', 649, 'Tom Brady'], ['carr', 'ry', 'Jardas corridas', 18355, 'Emmitt Smith'], ['carr', 'rt', 'Touchdowns corridos', 164, 'Emmitt Smith'], ['carr', 'cy', 'Jardas recebidas', 22895, 'Jerry Rice'], ['carr', 'rc', 'Recepções', 1549, 'Jerry Rice'], ['carr', 'ct', 'Touchdowns recebidos', 197, 'Jerry Rice'], ['carr', 'td', 'Touchdowns no total', 208, 'Jerry Rice'], ['carr', 'sk', 'Sacks', 200, 'Bruce Smith'], ['carr', 'in', 'Interceptações', 81, 'Paul Krause'], ['carr', 'fm', 'Field goals', 599, 'Adam Vinatieri'],
  ['time', 'pj', 'Pontos num jogo', 73, 'Chicago Bears, final de 1940'], ['time', 'dj', 'Maior diferença num jogo', 73, 'Chicago Bears, final de 1940'], ['time', 'pp', 'Pontos na temporada regular', 606, 'Denver Broncos, 2013'], ['time', 'pc', 'Menos pontos sofridos na temporada regular', 165, 'Baltimore Ravens, 2000, em 16 jogos', 'n'], ['time', 'vt', 'Vitórias numa temporada, com playoffs', 18, '49ers de 1984, Bears de 1985 e Patriots de 2007'],
  ['tec', 'v', 'Vitórias na carreira, com playoffs', 347, 'Don Shula'], ['tec', 't', 'Super Bowls vencidos', 6, 'Bill Belichick'], ['tec', 's', 'Super Bowls seguidos', 2, 'Vários técnicos. Ninguém venceu três seguidos'], ['tec', 'f', 'Super Bowls da franquia', 6, 'New England Patriots e Pittsburgh Steelers'],
].map(([g, k, n, v, q, m]) => ({ id: g + '_' + k, g, k, n, v, q, menor: m === 'n' }));
const GRUPOS = { jogo: ['Num jogo', 'Vale qualquer partida, dos playoffs também.'], temp: ['Numa temporada', 'Só temporada regular.'], carr: ['Na carreira do jogador', 'Só temporada regular. Os jogadores reais já começam com o que fizeram na NFL até 2025.'], time: ['De um time', ''], tec: ['Seus, no comando do time', ''] };
const KCAR = ['py', 'pt', 'ry', 'rt', 'rc', 'cy', 'ct', 'sk', 'in', 'fm'];
let _carr = null;
const carrReal = bk => { if (!_carr) { _carr = new Map(); CARREIRAS.split('\n').forEach(l => { const c = l.split(';'), o = {}; KCAR.forEach((k, i) => { if (+c[i + 1]) o[k] = +c[i + 1]; }); _carr.set(c[0], o); }); } return _carr.get(bk); };
const deStat = (s, k) => k === 'td' ? (s.rt || 0) + (s.ct || 0) + (s.dt || 0) : s[k] || 0;
const totCarr = (p, k) => (p.cb ? deStat(p.cb, k) : 0) + (p.c ? deStat(p.c, k) : 0) + (G.fase !== 'off' ? deStat(p.s, k) : 0);

// saves antigos guardavam as temporadas só em texto: recupera o que dá
function leTemporada(p, h) {
  const n = String(h.x || '').match(/\d+/g) || [], o = {}; const q = (k, i) => { if (+n[i]) o[k] = +n[i]; };
  if (p.pos === 'QB') { q('py', 0); q('pt', 1); } else if (p.pos === 'RB') { q('ry', 0); q('rt', 1); } else if (p.pos === 'WR' || p.pos === 'TE') { q('rc', 0); q('cy', 1); q('ct', 2); } else if (p.pos === 'K') q('fm', 0); else if (POS[p.pos].u === 'D') { q('sk', 1); q('in', 2); } return o;
}
function preparaMarcas() {
  if (!G.mel) { G.mel = {};
    for (const p of Object.values(G.ps)) for (const h of p.h) { const o = leTemporada(p, h); p.c = p.c || {}; for (const k in o) { p.c[k] = (p.c[k] || 0) + o[k]; marca('temp_' + k, o[k], { n: p.n, id: p.id, t: h.t, ano: h.ano }, 1); } }
    for (const [a, z] of [['py', 'py'], ['ry', 'ry'], ['cy', 'cy']]) if (G.rec[a]) marca('jogo_' + z, G.rec[a].v, { n: G.rec[a].txt.replace(/ \([A-Z]+\)$/, ''), t: -1, ano: G.rec[a].ano }, 1);
    for (const [a, z] of [['pts', 'pj'], ['dif', 'dj']]) if (G.rec[a]) marca('time_' + z, G.rec[a].v, { n: G.rec[a].txt, t: -1, ano: G.rec[a].ano }, 1); }
  for (const p of Object.values(G.ps)) if (p.cb === undefined && p.bk) p.cb = carrReal(p.bk) || 0;
}
function marca(id, v, q, quieto) {
  const r = RNFL.find(x => x.id === id), a = G.mel[id]; if (!r || !v) return; const melhor = (x, y) => r.menor ? x < y : x > y; if (a && !melhor(v, a.v)) return;
  const caiu = melhor(v, r.v) && !(a && a.b); G.mel[id] = { v, ...q, b: a && a.b || (melhor(v, r.v) ? q.ano || G.ano : 0) };
  if (caiu && !quieto) { const tx = `${r.n} ${{ jogo: 'num jogo', temp: 'numa temporada', carr: 'na carreira', time: '', tec: '' }[r.g]}`.trim(), meuR = q.t === G.eu || r.g === 'tec'; noticia(`Recorde da NFL: ${q.n}`, `${tx}: ${nmr(v)}. A marca antiga era ${nmr(r.v)}, de ${r.q}.`, meuR ? 'clube' : 'liga'); if (meuR) msg('Recorde', `Você faz história: ${tx.toLowerCase()}`, `${q.n} chega a ${nmr(v)} e passa a marca de ${nmr(r.v)}, de ${r.q}.`); }
}
// depois de cada partida gravada
function marcasJogo(L, j) {
  if (!G.mel) return; for (const x of L) for (const r of RNFL) if (r.g === 'jogo') { const v = deStat(x.s, r.k); if (v) marca(r.id, v, { n: x.n, id: x.id, t: x.i ? j.a : j.h, ano: G.ano }); }
  const w = venc(j); marca('time_pj', Math.max(j.hs, j.as), { n: nomeT(T(j.hs >= j.as ? j.h : j.a)), t: j.hs >= j.as ? j.h : j.a, ano: G.ano }); if (w >= 0) marca('time_dj', Math.abs(j.hs - j.as), { n: nomeT(T(w)), t: w, ano: G.ano });
}
const melhorAgora = (id, L) => { const [g, k] = id.split('_'); let b = null, v = 0; for (const p of L) { const x = g === 'temp' ? deStat(p.s, k) : totCarr(p, k); if (x > v) { v = x; b = p; } } return b && { p: b, v }; };
// depois de cada semana
function marcasSemana() {
  preparaMarcas(); const L = Object.values(G.ps).filter(p => p.t >= -1), S = G.sem <= 18 || G.fase !== 'off' ? resumo() : [];
  for (const r of RNFL) if (r.g === 'temp' || r.g === 'carr') { const m = melhorAgora(r.id, r.g === 'temp' ? L.filter(p => p.t >= 0) : L); if (m) marca(r.id, m.v, { n: m.p.n, id: m.p.id, t: m.p.t, ano: G.ano }); }
  for (const x of S) { const q = { n: nomeT(x.t), t: x.i, ano: G.ano }; marca('time_pp', x.pp, q); if (G.sem === 18) marca('time_pc', x.pc, q); if (G.sem >= 18) marca('time_vt', x.v + G.jogos.filter(j => j.s > 18 && j.d && venc(j) === x.i).length, q); }
  marcasTec();
}
function seguidos() { let m = 0, n = 0; for (const h of [...G.tec.h].reverse()) { n = h.nv === 6 ? n + 1 : 0; m = Math.max(m, n); } return m; }
function marcasTec() { const q = { n: G.tec.n, t: G.eu, ano: G.ano }; marca('tec_v', G.tec.v, q); marca('tec_t', G.tec.tit, q); marca('tec_s', seguidos(), q); const f = titReais(G.eu) + meu().tit.length; if (meu().tit.length) marca('tec_f', f, { ...q, n: nomeT(meu()) }); }

// ---- telas ----
function vHistoria() {
  const jogo = G.hist.map(h => ({ ano: h.ano, c: h.c, v: h.v, pl: h.pl, mvp: h.mvpsb ? h.mvpsb.n : '', eu: h.eu, rec: h.rec })), real = [...FINAIS].reverse(), tit = G.ts.map(t => ({ t, r: titReais(t.i), g: t.tit.length })).filter(x => x.r + x.g).sort((a, b) => b.r + b.g - a.r - a.g || a.t.no.localeCompare(b.t.no)), mx = tit[0].r + tit[0].g;
  const sb = a => a === 2015 ? '50' : romano(a - 1965), nm = (i, n) => `<span class="li" style="flex-wrap:nowrap">${helm(T(i), 28)}${n ? `<button class="lk" data-a="time" data-x="${i}">${esc(n)}</button>` : tl(i)}</span>`;
  return `<div class="g21"><section class="p"><div class="cab"><h3>Todos os campeões do Super Bowl</h3><span class="mu sm">${FINAIS.length + jogo.length} finais</span></div><div class="scroll"><table><thead><tr><th class="e">Super Bowl</th><th class="e">Campeão</th><th class="e">Placar</th><th class="e">Vice</th><th class="e">MVP da final</th></tr></thead><tbody>
  ${jogo.length ? '<tr class="gr"><td colspan="5">Na sua carreira</td></tr>' : ''}${jogo.map(x => `<tr class="${x.c === x.eu ? 'eu' : ''}"><td class="e"><b>${sb(x.ano)}</b> <span class="mu sm">${x.ano}</span></td><td class="e">${nm(x.c)}</td><td class="e">${x.pl}</td><td class="e">${nm(x.v)}</td><td class="e">${esc(x.mvp)}</td></tr>`).join('')}
  <tr class="gr"><td colspan="5">Na história da NFL</td></tr>${real.map(x => `<tr class="${x.c === G.eu ? 'eu' : ''}"><td class="e"><b>${sb(x.ano)}</b> <span class="mu sm">${x.ano}</span></td><td class="e">${nm(x.c, x.nc)}</td><td class="e">${x.pc} a ${x.pv}${x.ot ? '<div class="mu sm">na prorrogação</div>' : ''}</td><td class="e">${nm(x.v, x.nv)}</td><td class="e">${esc(x.mvp)}</td></tr>`).join('')}</tbody></table></div></section>
  <div class="col"><section class="p"><h3>Títulos por franquia</h3>${tit.map(x => `<div class="fq ${x.t.i === G.eu ? 'eu' : ''}">${helm(x.t, 30)}<div>${tl(x.t.i)}<div class="bar"><i style="width:${x.r / mx * 100}%;float:left"></i><i style="width:${x.g / mx * 100}%;background:var(--flag)"></i></div></div><b>${x.r + x.g}</b></div>`).join('')}<p class="sm mu" style="margin-top:10px">${G.ts.some(t => t.tit.length) ? 'Em amarelo, os títulos ganhos na sua carreira. ' : ''}Ainda sem título: ${G.ts.filter(t => !titReais(t.i) && !t.tit.length).map(t => esc(t.no)).join(', ') || 'ninguém'}.</p></section>
  ${G.hist.length ? `<section class="p"><h3>Suas temporadas</h3>${G.hist.map(x => `<div class="item"><div><b>${x.ano}</b>, ${esc(T(x.eu).no)} ${x.rec}<div class="sm mu">${x.pr.mvp ? `MVP da temporada: ${esc(x.pr.mvp.n)}, ${T(x.pr.mvp.t).ab}` : ''}</div></div></div>`).join('')}</section>` : ''}</div></div>`;
}
const TROFEU = '<svg width="24" height="30" viewBox="0 0 24 30" aria-hidden="true"><path d="M9 13l-4 15h14l-4-15z" fill="#d9a900"/><path d="M12 13l1 15h6l-4-15z" fill="#a87f00"/><g transform="rotate(-24 12 9)"><path d="M1 9C5 3.500 8.500 2 12 2s7 1.500 11 7c-4 5.500-7.500 7-11 7S5 14.500 1 9z" fill="#ffd21f"/><path d="M7.500 9h9M9.500 7v4M12 7v4M14.500 7v4" stroke="#6b4f00" stroke-width="1.300" stroke-linecap="round"/></g></svg>';
function vHall() {
  const L = hallFama(), eu = L.find(x => x.meu), k = G.tec.tit, anos = x => { const g = []; x.tit.forEach(s => { const u = g.find(q => q.t === s.t); u ? u.a.push(s.ano) : g.push({ t: s.t, a: [s.ano] }); }); return g.map(q => `<span class="li" style="flex-wrap:nowrap;align-items:center">${helm(T(q.t), 28)}<span>${tl(q.t)} <span class="mu sm">${q.a.join(', ')}</span></span></span>`).join(''); };
  return `<section class="p"><div class="cab"><div><h3>Hall da Fama</h3><p class="mu">Técnicos com dois ou mais Super Bowls. Os anos são os das temporadas.</p></div><span class="mu">${L.length} técnicos</span></div>
  <p class="hfe ${eu ? 'sim' : ''}">${eu ? `<b>Você está aqui, em ${eu.pos}º lugar</b>, com ${k} títulos.` : k === 1 ? '<b>Falta um.</b> Vença mais um Super Bowl para entrar.' : '<b>Seu nome cabe aqui.</b> Vença dois Super Bowls para entrar.'}</p>
  <div class="hfs">${L.map(x => `<div class="hf ${x.meu ? 'eu' : ''}"><b class="hp">${x.pos}º</b><div><b class="hn">${esc(x.n)}</b>${x.jogo ? ` <span class="mu sm">${x.meu ? 'você' : 'da sua carreira'}</span>` : ''}<div class="ha">${anos(x)}</div></div><div class="ht" role="img" aria-label="${x.tit.length} Super Bowls">${TROFEU.repeat(Math.min(x.tit.length, 10))}<b>${x.tit.length}</b></div></div>`).join('')}</div></section>`;
}
function vRecordes() {
  preparaMarcas(); const E = elenco(G.eu), L = Object.values(G.ps).filter(p => p.t >= -1), n = RNFL.filter(r => G.mel[r.id] && G.mel[r.id].b).length;
  const linha = r => { let m = G.mel[r.id]; if (r.g === 'carr') { const a = melhorAgora(r.id, L); if (a && (!m || a.v > m.v)) m = { v: a.v, n: a.p.n, id: a.p.id, t: a.p.t }; }
    if (r.g === 'tec') m = { v: { v: G.tec.v, t: G.tec.tit, s: seguidos(), f: titReais(G.eu) + meu().tit.length }[r.k], n: r.k === 'f' ? nomeT(meu()) : G.tec.n, t: G.eu, b: m && m.b };
    const pc = m && m.v ? cl(r.menor ? r.v / m.v * 100 : m.v / r.v * 100, 0, 100) : 0, me = r.g === 'temp' || r.g === 'carr' ? melhorAgora(r.id, E) : null, quem = m && m.v ? `${Pj(m.id) ? pl(Pj(m.id)) : esc(m.n)}${m.t >= 0 && r.g !== 'time' && r.g !== 'tec' ? ', ' + T(m.t).ab : ''}${m.ano && r.g !== 'carr' && r.g !== 'tec' ? ', ' + m.ano : ''}` : 'Ninguém ainda';
    const ig = m && m.v === r.v; return `<div class="rn ${m && m.b ? 'caiu' : ''}"><div><b>${r.n}</b><div class="sm mu">${esc(r.q)}</div></div><span class="rv">${nmr(r.v)}</span><div><div class="cab" style="margin:0 0 4px;flex-wrap:nowrap"><span class="sm">${quem}</span><b>${m && m.v ? nmr(m.v) : '–'}</b></div><div class="bar"><i class="${m && m.b ? 'ou' : cor3(pc)}" style="width:${pc}%"></i></div>${m && m.b ? `<div class="sm"><b>Recorde batido em ${m.b}</b></div>` : ig ? '<div class="sm"><b>Recorde igualado</b></div>' : ''}${me && !(m && m.id === me.p.id) ? `<div class="sm mu">No seu time: ${esc(me.p.n)}, ${nmr(me.v)}</div>` : ''}</div></div>`; };
  return `<section class="p"><div class="cab"><div><h3>Recordes da NFL</h3><p class="mu">À esquerda, a marca que vale hoje. À direita, quem está mais perto dela na sua carreira.</p></div><span style="font:700 30px var(--disp)">${n} de ${RNFL.length} <small class="mu" style="font-size:18px">batidos</small></span></div></section>
  <div class="gr3">${Object.entries(GRUPOS).sort((a, z) => (z[0] === 'tec') - (a[0] === 'tec')).map(([g, [h, d]]) => `<section class="p rg"><h3>${h}</h3>${d ? `<p class="sm mu" style="margin-bottom:6px">${d}</p>` : ''}${RNFL.filter(r => r.g === g).map(linha).join('')}</section>`).join('')}</div>
  ${Object.values(G.rec).length ? `<section class="p"><h3>Maiores marcas da sua carreira</h3>${Object.values(G.rec).map(r => `<div class="item"><div><span class="sm mu">${r.n}</span><div><b>${esc(r.txt)}</b></div></div><span style="font:700 26px var(--disp)">${nmr(r.v)}</span><span class="sm mu">${r.ano}, S${r.s}</span></div>`).join('')}</section>` : ''}`;
}
