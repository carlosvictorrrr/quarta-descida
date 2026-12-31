// Resumo da temporada: fotografia do ano guardada na carreira, tela própria e imagem para compartilhar.
const FASE_R = { 19: 'Caiu na primeira rodada dos playoffs', 20: 'Caiu na semifinal de conferência', 21: 'Caiu na final de conferência', 22: 'Vice-campeão do Super Bowl' };
const resDe = a => (G.res || []).find(r => r.a === a);
// lances e jogos do ano ficam na carreira só dos últimos anos, para o save não crescer
const ANOS_LANCE = 6;
function fechaResumo(tardio) {
  const h = G.hist[0]; if (!h || resDe(h.ano)) return; const eu = h.eu, t = T(eu), A = h.ano, S = resumo(), ord = f => [...S].sort(f).map(x => x.i).indexOf(eu) + 1, x = S[eu];
  const jg = G.jogos.filter(j => j.d && (j.h === eu || j.a === eu)).sort((a, z) => a.s - z.s), J = jg.map(j => { const c = j.h === eu, m = c ? j.hs : j.as, z = c ? j.as : j.hs, e = c ? 0 : 1; let at = 0; for (const p of j.pts || []) at = Math.max(at, p.sc[1 - e] - p.sc[e]); return { s: j.s, o: c ? j.a : j.h, m, z, h: c ? 1 : 0, ot: j.ot ? 1 : 0, at }; });
  const po = J.filter(j => j.s > 18), ult = po[po.length - 1], fim = ult ? (ult.m > ult.z ? 'Campeão do Super Bowl' : FASE_R[ult.s]) : t.seed ? FASE_R[20] : h.nv > 0 ? 'Campanha positiva, fora dos playoffs' : 'Fora dos playoffs';
  const mx = (L, f) => L.length ? [...L].sort((a, z) => f(z) - f(a))[0] : null, ix = j => j ? J.indexOf(j) : -1, V = J.filter(j => j.m > j.z), D = J.filter(j => j.m < j.z);
  const emo = mx(V.filter(j => j.at >= 7 || j.ot || j.m - j.z <= 3), j => j.at + (j.ot ? 6 : 0) + (j.m - j.z <= 3 ? 4 : 0) + (j.s > 18 ? 4 : 0) + (j.s === 22 ? 6 : 0));
  // jogadores que fizeram o ano no time: a ficha guarda ano, time, nota e números
  const E = Object.values(G.ps).filter(p => p.h[0] && p.h[0].ano === A && p.h[0].t === eu && p.s), pbs = new Set(), g = (p, k) => p.s[k] || 0;
  if (G.pb && G.pb.ano === A) for (const c of CONF2) for (const k of PK) for (const y of G.pb.sel[c][k]) if (y.t === eu) pbs.add(y.id);
  const JS = {}; if (G.jsem && G.jsem.a === A) G.jsem.L.forEach(s => s.L.forEach(y => { if (y.t === eu) (JS[y.id] = JS[y.id] || { n: y.n, pos: y.pos, q: 0 }).q++; }));
  const fi = (p, l, tx) => p && { l, id: p.id, n: p.n, pos: p.pos, num: p.num, x: (tx || p.h[0].x).replace(/\b(\d)(\d{3}) /g, '$1.$2 ').replace(/(\d) (TDs?|INTs?)\b/g, '$1\u00a0$2'), nt: p.h[0].nt, o: p.h[0].o }, pr = h.pr, ps = [['mvp', 'MVP da temporada'], ['op', 'Jogador ofensivo do ano'], ['dp', 'Jogador defensivo do ano'], ['ro', 'Calouro ofensivo do ano'], ['rd', 'Calouro defensivo do ano']].filter(([k]) => pr[k] && pr[k].t === eu).map(([k, n]) => ({ n: pr[k].n, p: n, id: pr[k].id }));
  const cr = mx(E.filter(p => p.h[0].j >= 8 && !['OT', 'OG', 'C', 'P'].includes(p.pos)), p => p.h[0].nt * 1.6 + p.h[0].o * .05 + (JS[p.id] ? JS[p.id].q * .8 : 0) + (pbs.has(p.id) ? 1.5 : 0) + ps.filter(y => y.id === p.id).length * 4 + (p.pos === 'QB' ? .4 : p.pos === 'K' ? -1.5 : 0));
  const lid = (k, l, tx) => { const p = mx(E.filter(p => g(p, k) > 0), p => g(p, k)); return fi(p, l, p && tx(p)); }, n_ = v => v.toLocaleString('pt-BR');
  const L = [lid('py', 'Passe', p => `${n_(g(p, 'py'))} jardas, ${g(p, 'pt')} TDs, ${g(p, 'pi')} INTs`), lid('ry', 'Corrida', p => `${n_(g(p, 'ry'))} jardas, ${g(p, 'rt')} TDs`), lid('cy', 'Recepção', p => `${g(p, 'rc')} recepções, ${n_(g(p, 'cy'))} jardas, ${g(p, 'ct')} TDs`), lid('sk', 'Sacks', p => `${n1(g(p, 'sk')).replace(',0', '')} sacks, ${g(p, 'tk')} tackles`), lid('in', 'Interceptações', p => `${g(p, 'in')} INTs, ${g(p, 'tk')} tackles`), fi(mx(E.filter(p => p.dr && p.dr.ano === A && p.h[0].j >= 6), p => p.h[0].nt + p.h[0].o * .06), 'Melhor calouro')].filter(Boolean);
  // o lance do ano: o que mais mudou a chance de vitória a favor do time, um por jogo
  const la = []; for (const j of jg) { if (!temLances(j)) continue; const e = j.h === eu ? 0 : 1, b_ = mx(j.mm.L.filter(y => y.g === e), y => Math.abs(y.w[1] - y.w[0]) + (y.td ? 6 : 0)); if (b_) la.push({ v: (Math.abs(b_.w[1] - b_.w[0]) + (b_.td ? 6 : 0)) * (j.s === 22 ? 1.6 : j.s > 18 ? 1.3 : 1) * (venc(j) === eu ? 1.25 : .7), j, l: b_ }); }
  const lan = la.sort((a, z) => z.v - a.v).slice(0, 3).map(({ j, l }) => ({ t: tituloLance(j, l), x: l.txt, s: j.s, j: { h: j.h, a: j.a, hs: j.hs, as: j.as, cl: j.cl, hr: j.hr, s: j.s, d: 1, kt: kitsPartida(j), mm: { n: j.mm.n, L: [l] } } }));
  const k = G.tec, r = { a: A, t: eu, n: k.n, v: x.v, d: x.d, e: x.e, fim, tit: h.c === eu ? 1 : 0, conf: `${t.conf} ${t.div}`, seed: t.seed || 0, c: h.c, vi: h.v, pl: h.pl, meta: G.meta && !tardio ? [G.meta.n, h.nv >= G.meta.k ? 1 : 0] : null, J, big: ix(mx(V, j => j.m - j.z)), pior: ix(mx(D, j => j.z - j.m)), emo: ix(emo), pp: x.pp, pc: x.pc, ra: ord((a, z) => z.pp - a.pp), rd: ord((a, z) => a.pc - z.pc), cr: fi(cr, 'Craque do time'), L, js: Object.values(JS).sort((a, z) => z.q - a.q), pb: E.filter(p => pbs.has(p.id)).map(p => ({ n: p.n, pos: p.pos, id: p.id })), pr: ps, tec: pr.tec && pr.tec.t === eu ? 1 : 0, lan, cq: Object.keys(CONQ).filter(q => k.conq[q] === A).map(q => CONQ[q][0]), rep: [G.rep0 && G.rep0.a === A && G.rep0.t === eu ? G.rep0.v : null, Math.round(k.rep)] };
  G.res = [r, ...(G.res || [])].slice(0, 40); G.res.slice(ANOS_LANCE).forEach(y => y.lan.forEach(l => { delete l.j; }));
}
// carreira que chegou aqui já na intertemporada, antes desta novidade
function garanteResumo() { if (G.fase === 'off' && !G.pre && G.hist[0] && G.hist[0].ano === G.ano && G.jogos.some(j => j.s === 22 && j.d)) try { fechaResumo(true); } catch (e) { console.warn('Resumo:', e.message); } }
const recR = r => `${r.v}-${r.d}${r.e ? '-' + r.e : ''}`;
const placarR = (r, i) => { const j = r.J[i]; return `${j.m} a ${j.z} ${j.m > j.z ? 'sobre' : j.m < j.z ? 'contra' : 'com'} o ${T(j.o).no}`; };
const txJogoR = (r, j) => `${nomeSem(j.s)}, ${j.s === 22 ? '' : j.h ? 'em casa, ' : 'fora, '}${j.m > j.z ? 'vitória sobre' : j.m < j.z ? 'derrota para' : 'empate com'} o ${T(j.o).no} por ${j.m} a ${j.z}${j.ot ? ', na prorrogação' : ''}`;

// ---- tela ----
function barrasR(r) {
  const mx = Math.max(14, ...r.J.map(j => Math.abs(j.m - j.z)));
  return `<div class="rsb" role="group" aria-label="Saldo de pontos em cada jogo">${r.J.map((j, i) => { const d = j.m - j.z, h = d ? Math.max(6, Math.abs(d) / mx * 100) : 3; return `<button class="${d > 0 ? 'v' : d < 0 ? 'd' : 'e'} ${j.s > 18 && r.J[i - 1].s <= 18 ? 'po' : ''}" data-a="rsj" data-x="${i}" aria-pressed="${U.rj === i}" title="${esc(txJogoR(r, j))}" aria-label="${esc(txJogoR(r, j))}"><span class="up"><i style="height:${d > 0 ? h : 0}%"></i></span><span class="dn"><i style="height:${d < 0 ? h : d ? 0 : 3}%"></i></span><small>${j.s > 18 ? ['WC', 'DV', 'FC', 'SB'][j.s - 19] : j.s}</small></button>`; }).join('')}</div><p class="sm rsx" aria-live="polite">${U.rj != null && r.J[U.rj] ? esc(txJogoR(r, r.J[U.rj])) + '.' : `<span class="mu">Para cima, vitórias; para baixo, derrotas. Quanto maior a barra, maior a diferença. Toque num jogo.</span>`}</p>`;
}
function vResumo() {
  const R_ = G.res || [], r = resDe(U.ra) || R_[0]; if (!r) return `<section class="p"><h2>Resumo da temporada</h2><p>O primeiro resumo fica pronto depois do Super Bowl.</p></section>`;
  const t = T(r.t), jog = p => Pj(p.id) ? `<button class="lk" data-a="jog" data-x="${p.id}">${esc(p.n)}</button>` : `<b>${esc(p.n)}</b>`, n = r.J.filter(j => j.s <= 18).length || 1, mar = [['Maior vitória', r.big], ['Mais emocionante', r.emo], ['Pior derrota', r.pior]].filter(x => x[1] >= 0), dr = r.rep[0] != null ? Math.round(r.rep[1] - r.rep[0]) : null;
  const vir = j => j.at >= 7 && j.m > j.z ? ` Virou depois de estar ${j.at} pontos atrás.` : '';
  return `<section class="rsh" style="--rc:${cor(t.c1)};--ro:${sobre(cor(t.c1))};--rf:${cor(t.c2)}"><div class="rse">${escudo(t, 128)}</div><div><span>Temporada ${r.a}, ${esc(nomeT(t))}</span><h2>${r.fim}</h2><p>${r.conf}${r.seed ? `, cabeça de chave ${r.seed}` : ''}. ${r.tit ? `Venceu o ${esc(T(r.vi).no)} por ${r.pl} na final.` : `O campeão foi o ${esc(T(r.c).no)}.`}</p></div><b class="rsr">${recR(r)}</b></section>
  <section class="p"><div class="cab"><h3>Jogo a jogo</h3>${R_.length > 1 ? `<label class="f rsa"><span class="sr">Temporada</span><select id="rsano" data-c="rsano">${R_.map(y => `<option value="${y.a}" ${y === r ? 'selected' : ''}>${y.a}, ${esc(T(y.t).no)}</option>`).join('')}</select></label>` : ''}</div>${barrasR(r)}<div class="nums"><div><b>${n1(r.pp / n)}</b><span>Pontos por jogo, ${r.ra}º ataque</span></div><div><b>${n1(r.pc / n)}</b><span>Sofridos por jogo, ${r.rd}ª defesa</span></div><div><b>${r.js.reduce((s, y) => s + y.q, 0)}</b><span>Prêmios de jogador da semana</span></div><div><b>${r.pb.length}</b><span>Convocados ao Pro Bowl</span></div>${dr != null ? `<div><b>${dr > 0 ? '+' : ''}${dr}</b><span>Na sua reputação</span></div>` : ''}</div></section>
  <div class="g21"><div class="col">
  ${r.lan.length ? `<section class="p"><h3>Lances do ano</h3>${r.lan.map((l, i) => `<div class="item"><div><b>${esc(l.t)}</b><div class="sm mu">${nomeSem(l.s)}. ${esc(l.x)}</div></div>${l.j ? b('hl', 'Rever', `r|${r.a}|${i}`, i ? 'mi' : 'mi go') : ''}</div>`).join('')}</section>` : ''}
  <section class="p"><h3>Destaques do time</h3>${r.cr ? `<div class="item rsc">${boneco(kitId(r.t, uniT(r.t).casa), r.cr.num, 58)}<div><span class="sm mu">Craque do time</span><div>${chip(r.cr.pos)} ${jog(r.cr)}</div><div class="sm">${r.cr.x}. Nota média ${String(r.cr.nt).replace('.', ',')}.</div></div></div>` : ''}<div class="rsl">${r.L.map(p => `<div class="item"><div><span class="sm mu">${p.l}</span><div>${chip(p.pos)} ${jog(p)}</div><div class="sm">${p.x}</div></div></div>`).join('')}</div></section>
  </div><div class="col">
  <section class="p"><div class="cab"><h3>Imagem para compartilhar</h3></div><canvas id="rsimg" class="rsi" width="1080" height="1350" role="img" aria-label="Cartão da temporada ${r.a} do ${esc(t.no)}: ${recR(r)}, ${r.fim.toLowerCase()}"></canvas><div class="li" style="margin-top:10px">${podeMandar() ? b('rsmanda', 'Compartilhar', r.a, 'go') : ''}${b('rsbaixa', 'Salvar imagem', r.a, podeMandar() ? '' : 'go')}</div></section>
  <section class="p"><h3>Jogos marcantes</h3>${mar.map(([h, i]) => `<div class="item"><div><span class="sm mu">${h}, ${nomeSem(r.J[i].s).toLowerCase()}</span><div><b>${esc(placarR(r, i))}</b>${r.J[i].ot ? ', na prorrogação' : ''}</div>${vir(r.J[i]) ? `<div class="sm">${vir(r.J[i]).trim()}</div>` : ''}</div></div>`).join('')}</section>
  <section class="p"><h3>Prêmios e conquistas</h3>${[r.tec ? `<b>${esc(r.n)}</b>, técnico do ano` : '', ...r.pr.map(y => `<b>${esc(y.n)}</b>, ${y.p.replace(/^[A-Z](?=[a-z])/, c => c.toLowerCase())}`), r.pb.length ? `Pro Bowl: ${r.pb.map(y => esc(y.n)).join(', ')}` : '', r.js.length ? `Jogador da semana: ${r.js.map(y => esc(y.n) + (y.q > 1 ? ` (${y.q})` : '')).join(', ')}` : '', r.cq.length ? `Conquistas: ${r.cq.join(', ')}` : ''].filter(Boolean).map(x => `<div class="item"><div>${x}.</div></div>`).join('') || '<p class="mu">Nenhum prêmio neste ano.</p>'}${r.meta ? `<div class="item"><div>Meta da diretoria: ${r.meta[0].toLowerCase()}, <b class="${r.meta[1] ? 'bom' : 'ruim'}">${r.meta[1] ? 'cumprida' : 'não cumprida'}</b>.</div></div>` : ''}</section>
  </div></div>`;
}
// ---- imagem ----
const imgDe = src => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });
const svgImg = s => imgDe('data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s.includes('xmlns=') ? s : s.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ')));
async function pintaResumo(r, cv, semLogo) {
  const W = 1080, H = 1350, t = T(r.t), x = cv.getContext('2d'), c1 = cor(t.c1), on = sobre(c1), F = (w, s, n) => `${w} ${s}px "${n ? 'Saira Semi Condensed' : 'Saira Extra Condensed'}","Arial Narrow",sans-serif`;
  try { await Promise.all([document.fonts.load(F(800, 90)), document.fonts.load(F(700, 40)), document.fonts.load(F(600, 30, 1)), document.fonts.load(F(500, 30, 1))]); } catch (e) { /* segue com a letra do aparelho */ }
  const lg = !semLogo && logoDe(t.i), [esc_, marca, bon] = await Promise.all([lg ? imgDe(lg).catch(() => svgImg(helm(t, 440))) : svgImg(helm(t, 440)), imgDe('img/logo.svg').catch(() => null), r.cr ? svgImg(boneco(kitId(r.t, uniT(r.t).casa), r.cr.num, 240).replace(/<text[\s\S]*?<\/text>/, '')) : null]);
  // texto que nunca passa da largura: diminui a letra até caber
  const tx = (s, px, py, w, tam, peso, corT, n, al = 'left') => { let k = tam; x.textAlign = al; x.fillStyle = corT; do { x.font = F(peso, k, n); } while (x.measureText(s).width > w && --k > 16); x.fillText(s, px, py); return x.measureText(s).width; };
  const cx = (px, py, w, h, c, rr = 14) => { x.fillStyle = c; x.beginPath(); x.roundRect ? x.roundRect(px, py, w, h, rr) : x.rect(px, py, w, h); x.fill(); };
  x.fillStyle = c1; x.fillRect(0, 0, W, H); x.save(); x.globalAlpha = .1; x.fillStyle = on; for (let k = -2; k < 14; k++) { x.save(); x.transform(1, 0, -.35, 1, 0, 0); x.fillRect(k * 130, 0, 5, 760); x.restore(); } x.restore();
  const P_ = '#12171a', TXT = '#ffffff', MU = '#b9c0c2', AM = '#ffd21f'; x.fillStyle = P_; x.fillRect(0, 690, W, H - 690); x.fillStyle = r.tit ? AM : cor(t.c2); x.fillRect(0, 682, W, 10);
  tx(`Temporada ${r.a}`, 60, 96, 520, 52, 700, on); if (marca) { cx(W - 60 - 250, 40, 250, 92, P_, 12); x.drawImage(marca, W - 60 - 235, 45, 220, 220 * 262 / 731); }
  const f = Math.min(400 / esc_.width, 330 / esc_.height), lw = esc_.width * f, lh = esc_.height * f; if (lg) { x.save(); x.shadowColor = '#fff'; x.shadowBlur = 0; for (const [a, z] of [[4, 0], [-4, 0], [0, 4], [0, -4]]) { x.shadowOffsetX = a; x.shadowOffsetY = z; x.drawImage(esc_, 60 + (400 - lw) / 2, 150 + (330 - lh) / 2, lw, lh); } x.restore(); } x.drawImage(esc_, 60 + (400 - lw) / 2, 150 + (330 - lh) / 2, lw, lh);
  tx(recR(r), 505, 420, 520, 330, 800, on); tx(nomeT(t), 60, 570, 960, 84, 800, on); const lf = tx(r.fim, 60, 648, 960, 56, 700, on);
  if (r.tit) { x.strokeStyle = on; x.lineWidth = 6; x.beginPath(); x.moveTo(60, 662); x.lineTo(60 + lf, 662); x.stroke(); }
  // saldo de pontos, jogo a jogo
  tx('Jogo a jogo', 60, 742, 400, 34, 700, TXT); tx('Vitórias para cima, derrotas para baixo', 1020, 742, 560, 25, 500, MU, 1, 'right');
  const n = r.J.length, pw = 960 / n, mx = Math.max(14, ...r.J.map(j => Math.abs(j.m - j.z))), y0 = 836; r.J.forEach((j, i) => { const d = j.m - j.z, h = d ? Math.max(7, Math.abs(d) / mx * 74) : 4, w = Math.min(34, pw - 8), px = 60 + i * pw + (pw - w) / 2; cx(px, d >= 0 ? y0 - h - 1 : y0 + 1, w, h, d > 0 ? '#3fbf73' : d < 0 ? '#e8705f' : MU, 4); }); x.fillStyle = '#4a5356'; x.fillRect(60, y0 - 1, 960, 2);
  // craque e lance do ano
  const y1 = 936, hb = 232, C2 = '#20282c'; cx(60, y1, 470, hb, C2); cx(550, y1, 470, hb, C2);
  if (bon) { const bh = 204, bw = bh * 120 / 206; x.drawImage(bon, 76, y1 + 14, bw, bh); x.font = F(800, 38 * bw / 120); x.textAlign = 'center'; x.fillStyle = cor(kitId(r.t, uniT(r.t).casa).nu); x.fillText(r.cr.num, 76 + bw / 2, y1 + 14 + 97 * bh / 206); const px = 212, pw_ = 302; tx('Craque do time', px, y1 + 48, pw_, 26, 500, MU, 1); tx(r.cr.n, px, y1 + 96, pw_, 46, 700, TXT); quebra(x, r.cr.x, px, y1 + 138, pw_, 27, 3, F(600, 25, 1), TXT); }
  const L = r.lan[0], g = L ? ['Lance do ano', L.t, `${nomeSem(L.s)}. ${L.x}`] : r.big >= 0 ? ['Maior vitória', `${r.J[r.big].m} a ${r.J[r.big].z}`, `Sobre o ${T(r.J[r.big].o).no}`] : ['Campeão do ano', T(r.c).no, r.pl]; tx(g[0], 574, y1 + 48, 420, 26, 500, MU, 1); tx(g[1], 574, y1 + 96, 420, 46, 700, TXT); quebra(x, g[2], 574, y1 + 138, 422, 29, 3, F(500, 25, 1), TXT);
  const ng = r.J.filter(j => j.s <= 18).length || 1; [[n1(r.pp / ng), 'pontos por jogo'], [n1(r.pc / ng), 'sofridos por jogo'], [r.js.reduce((s, y) => s + y.q, 0), 'prêmios semanais'], [r.pb.length, 'no Pro Bowl']].forEach(([v, l], i) => { const px = 60 + i * 240 + 120; tx(String(v), px, 1244, 220, 66, 800, AM, 0, 'center'); tx(l, px, 1278, 226, 25, 500, MU, 1, 'center'); });
  if (!/^Técnic[oa]$/.test(r.n)) tx(`${G.tec.gen === 'f' ? 'Técnica' : 'Técnico'}: ${r.n}`, 540, 1326, 900, 28, 600, TXT, 1, 'center'); return cv;
}
function quebra(x, s, px, py, w, al, n, fonte, c) { x.font = fonte; x.fillStyle = c; x.textAlign = 'left'; let l = '', k = 0; const P_ = s.split(' '); for (let i = 0; i < P_.length; i++) { const t = l ? l + ' ' + P_[i] : P_[i]; if (x.measureText(t).width <= w) { l = t; continue; } if (k === n - 1) { while (x.measureText(l + '…').width > w) l = l.slice(0, -1); x.fillText(l.replace(/[ ,.]+$/, '') + '…', px, py + k * al); return; } x.fillText(l, px, py + k++ * al); l = P_[i]; } x.fillText(l, px, py + k * al); }
async function mostraImagem() { const c = $('#rsimg'), r = c && (resDe(U.ra) || G.res[0]); if (!r) return; try { const o = document.createElement('canvas'); o.width = 1080; o.height = 1350; await pintaResumo(r, o); if (c.isConnected) c.getContext('2d').drawImage(o, 0, 0); } catch (e) { console.warn('Imagem:', e.message); } }
async function arquivoResumo(r) {
  const faz = async s => { const c = document.createElement('canvas'); c.width = 1080; c.height = 1350; await pintaResumo(r, c, s); return new Promise((ok, no) => { try { c.toBlob(b_ => b_ ? ok(b_) : no(new Error('vazia')), 'image/png'); } catch (e) { no(e); } }); };
  try { return await faz(false); } catch (e) { return faz(true); }   // logo de outro endereço trava a exportação: refaz com o capacete
}
const nomeImg = r => `quarta-descida-${T(r.t).ab.toLowerCase()}-${r.a}.png`;
const noApp = () => !!window.QDApp, appImg = () => noApp() && typeof QDApp.imagem === 'function';
function podeMandar() { if (noApp()) return appImg(); if (naClaude() || !navigator.canShare) return false; try { return matchMedia('(pointer:coarse)').matches && navigator.canShare({ files: [new File([''], 'a.png', { type: 'image/png' })] }); } catch (e) { return false; } }
const em64 = b_ => new Promise((ok, no) => { const f = new FileReader(); f.onload = () => ok(f.result.split(',')[1]); f.onerror = no; f.readAsDataURL(b_); });
async function saiImagem(a, manda) {
  const r = resDe(+a); if (!r) return; const nome = nomeImg(r);
  if (noApp() && !appImg()) return dlg('<div><h2>Atualize o aplicativo</h2></div>', '<p>A versão do aplicativo neste celular ainda não salva imagens. Instale a nova por cima da antiga: as carreiras continuam guardadas. Enquanto isso, um print da tela também serve.</p><div class="li"><a class="b go" href="https://github.com/carlosvictorrrr/quarta-descida/raw/main/quarta-descida.apk">Baixar a versão nova</a></div>');
  try {
    const f = await arquivoResumo(r); if (appImg()) return QDApp.imagem(nome, await em64(f), !!manda);
    if (manda) { try { return await navigator.share({ files: [new File([f], nome, { type: 'image/png' })], title: `Temporada ${r.a}` }); } catch (e) { if (e.name === 'AbortError') return; } }
    const d = await dls(); if (d === null) return aviso('Esta página não pode salvar arquivos. Abra o jogo no site para guardar a imagem.'); if (d) { try { await d.save({ filename: nome, data: f }); aviso('Imagem pronta.'); } catch (e) { if (e.code !== 'declined') aviso('A imagem não foi salva. Tente de novo.'); } return; }
    const l = document.createElement('a'); l.href = URL.createObjectURL(f); l.download = nome; document.body.append(l); l.click(); l.remove(); setTimeout(() => URL.revokeObjectURL(l.href), 4000); aviso('Imagem salva: ' + nome);
  } catch (e) { aviso('Não foi possível criar a imagem aqui.'); }
}
const abreResumo = a => { U.ra = +a || ((G.res || [])[0] || {}).a; U.rj = null; vai('resumo'); };
function acoesResumo() { VIEWS.resumo = vResumo; Object.assign(AC, { resumo: abreResumo, rsj(i) { U.rj = U.rj === +i ? null : +i; render(); }, rsmanda: a => saiImagem(a, true), rsbaixa: a => saiImagem(a) }); CH.rsano = e => { U.ra = +e.value; U.rj = null; render(); }; }
