// Fora dos 53: reserva de lesionados (p.ir) e time de treino (p.t === -3, sempre do seu time)
const MAX_TT = 16, MAX_VET = 4, MAX_IR = 8, MIN_IR = 4, SAL_TT = .3;
const timeTreino = () => Object.values(G.ps).filter(p => p.t === -3);
const jovemTT = p => p.exp <= 2 || p.idade <= 24;
const vetTT = () => timeTreino().filter(p => !jovemTT(p)).length;
// devolve o motivo de não poder, ou ''
function naoTT(p) {
  if (!(G.fase === 'reg' || G.fase === 'po' || (G.fase === 'off' && G.et === 'camp'))) return 'O time de treino só recebe jogadores a partir dos treinos e cortes.'; if (timeTreino().length >= MAX_TT) return `O time de treino já tem ${MAX_TT} jogadores.`; if (p.inj > 0 || p.ir) return 'Jogador machucado não pode ir para o time de treino.';
  if (p.o > 71) return `${p.n} é bom demais para o time de treino e quer vaga no elenco.`; if (!jovemTT(p) && vetTT() >= MAX_VET) return `O limite é de ${MAX_VET} jogadores com mais de dois anos de liga.`; if (espaco(G.eu) < SAL_TT) return 'Não há espaço no teto salarial.'; return '';
}
// chance de outro time ficar com ele na passagem pela lista de dispensas
const riscoTT = p => cl((p.o - 60) * .045 + Math.max(0, p.pot - 72) * .025, .02, .75);
function entraTT(p) { delete p.re; delete p.tag; delete p.ir; p.t = -3; p.sal = 1; p.anos = 0; p.lst = 0; p.mor = 66; p.ttd = { a: anoAlvo(), s: G.sem }; mexeu(); }
function querem(p) { return shuf(G.ts.filter(t => t.i !== G.eu && espaco(t.i) > 1.5)).map(t => { const L = elenco(t.i).filter(q => q.pos === p.pos).sort((a, z) => a.o - z.o); return { t, x: L.length ? p.o - L[0].o : 9 }; }).filter(z => z.x > 0).sort((a, z) => z.x - a.x)[0]; }
function vaiPara(p, i) { const L = elenco(i).filter(q => q.pos === p.pos).sort((a, z) => a.o - z.o); if (elenco(i).length >= 53 && L[0]) { L[0].t = -1; L[0].anos = 0; } contrata(p, i, Math.max(1, cent(salMerc(p) * .7)), 2); }
// do elenco para o time de treino: passa pela lista de dispensas
function mandaTT(p) { const q = R() < riscoTT(p) ? querem(p) : null; if (typeof saiuPer === 'function') saiuPer(p); if (q) { soltaRe(p); vaiPara(p, q.t.i); acertaDep(meu()); return q.t; } prende(meu(), custoDisp(p)); entraTT(p); acertaDep(meu()); return null; }
const salProm = p => Math.max(1, cent(salMerc(p) * .65));
function naoProm(p) { return G.fase !== 'off' && naAtiva(G.eu).length >= 53 ? 'O elenco tem 53 jogadores. Abra uma vaga antes.' : espaco(G.eu) < salProm(p) - SAL_TT ? 'Não há espaço no teto salarial.' : ''; }
function promoveTT(p) { const s = salProm(p); if (G.ttp && G.ttp.p === p.id) G.ttp = null; delete p.ttd; contrata(p, G.eu, s, 2); p.mor = 82; return s; }
function saiTT(p) { p.t = -1; p.anos = 0; delete p.ttd; if (G.ttp && G.ttp.p === p.id) G.ttp = null; mexeu(); }
// o auxiliar completa com os jovens livres de maior futuro
function encheTT(ate = MAX_TT) { let n = 0; const c = {}; timeTreino().forEach(p => c[p.pos] = (c[p.pos] || 0) + 1); for (const p of Object.values(G.ps).filter(p => p.t === -1 && jovemTT(p) && p.pot >= 64).sort((a, z) => (z.pot * 1.2 + z.o) - (a.pot * 1.2 + a.o))) { if (timeTreino().length >= ate) break; if ((c[p.pos] || 0) >= 2 || naoTT(p)) continue; entraTT(p); c[p.pos] = (c[p.pos] || 0) + 1; n++; } return n; }

// ---- reserva de lesionados ----
const naIR = () => elenco(G.eu).filter(p => p.ir);
const podeIR = p => p.t === G.eu && !p.ir && p.inj >= 3 && G.fase !== 'off' && naIR().length < MAX_IR;
const voltaIR = p => p.ir ? Math.max(p.ir.s + MIN_IR, G.sem + (p.inj || 0)) : 0;
const prontoIR = p => !!p.ir && !(p.inj > 0) && G.sem >= p.ir.s + MIN_IR;
function poeIR(p) { p.ir = { s: G.sem, a: G.ano }; acertaDep(meu()); mexeu(); }
function tiraIR(p) { delete p.ir; acertaDep(meu()); mexeu(); }

// ---- a cada semana ----
function semanaTT() {
  const L = timeTreino(), x = G.ttp && Pj(G.ttp.p);
  if (G.ttp && (!x || x.t !== -3)) G.ttp = null;
  if (G.ttp && G.sem > G.ttp.s) { const t = T(G.ttp.t); vaiPara(x, t.i); G.ttp = null; msg('Time de treino', `${x.n} foi para o ${t.no}`, `Ele não foi promovido a tempo e assinou com o ${t.no}, que ofereceu vaga no elenco principal.`, 'fora'); }
  for (const p of L) if (p.t === -3) for (let k = 0; k < 2; k++) { if (!p.tp) p.tp = { i: melhorAt(p).i, v: 0 }; const i = p.tp.i; p.tp.v += ganhoTr(p, i, 1) * (.75 + R() * .4); if (p.tp.v >= 100 && p.a[i] < 99) { const o = p.o; sobeAt(p, i); p.tp = { i: melhorAt(p).i, v: 0 }; if (p.o > o && p.o >= 68) msg('Time de treino', `${p.n} está crescendo`, `Chegou a ${p.o} de geral no time de treino. Talvez seja hora de dar uma chance.`, 'fora'); } }
  if (!G.ttp && G.fase === 'reg' && G.sem >= 2 && G.sem <= 15 && R() < .4) { const c = timeTreino().filter(p => p.o >= 60 && R() < riscoTT(p) * 1.5).sort((a, z) => z.o - a.o)[0], q = c && querem(c); if (q) { G.ttp = { p: c.id, t: q.t.i, s: G.sem }; msg('Time de treino', `O ${q.t.no} quer ${c.n}`, `Eles oferecem vaga no elenco principal. Promova ainda nesta semana ou ele vai embora.`, 'fora'); } }
  for (const p of naIR()) if (prontoIR({ ...p, ir: { ...p.ir, s: p.ir.s - 1 } }) && !p.ir.av) { p.ir.av = 1; msg('Departamento médico', `${p.n} pode sair da reserva`, 'Ele está recuperado. Reative quando quiser: ele volta a ocupar uma vaga entre os 53.', 'fora'); }
}
// no fim da temporada todos os lesionados voltam à conta; no começo da outra, quem passou da idade sai do time de treino
function viraReservas() { for (const p of elenco(G.eu)) delete p.ir; }
function abreReservas() { for (const p of elenco(G.eu)) delete p.ir; for (const p of timeTreino()) if (!jovemTT(p) && p.o < 66) saiTT(p); G.ttp = null; if (G.ttaux !== 0) encheTT(10); }

// ---- tela ----
function vFora() {
  G.ttv = 1; const I = naIR().sort((a, z) => z.o - a.o), T_ = timeTreino().sort((a, z) => z.pot - a.pot || z.o - a.o), can = elenco(G.eu).filter(podeIR).sort((a, z) => z.o - a.o), n = naAtiva(G.eu).length, x = G.ttp && Pj(G.ttp.p);
  const livres = Object.values(G.ps).filter(p => p.t === -1 && jovemTT(p) && p.o <= 71 && !(p.inj > 0)).sort((a, z) => (z.pot * 1.2 + z.o) - (a.pot * 1.2 + a.o)).slice(0, 8), corte = elenco(G.eu).filter(p => jovemTT(p) && p.o <= 71 && !titular(p) && !p.ir && !(p.inj > 0)).sort((a, z) => a.o - z.o).slice(0, 6), pode = naoTT({ n: '', o: 60, idade: 22, exp: 0 });
  const les_ = `<section class="p"><div class="cab"><h3>Reserva de lesionados</h3><span class="sm mu">${I.length} de ${MAX_IR}</span></div>${I.map(p => `<div class="item"><div>${chip(p.pos)} ${pl(p)}, geral ${p.o}<div class="sm mu">${prontoIR(p) ? '<b class="bom">Pronto para voltar</b>' : p.inj > 0 ? `${esc(p.lq || 'Lesão')}, volta a partir da semana ${voltaIR(p)}` : `Recuperado, pode voltar na semana ${voltaIR(p)}`}</div></div>${b('irsai', 'Reativar', p.id, 'mi go', prontoIR(p) ? '' : 'disabled')}</div>`).join('') || '<p class="mu">Vazia.</p>'}
  ${can.length ? `<h3 style="margin-top:14px">Podem entrar</h3>${can.map(p => `<div class="item"><div>${chip(p.pos)} ${pl(p)}, geral ${p.o}<div class="sm mu">${esc(p.lq || 'Lesão')}, ${p.inj} semanas fora</div></div>${b('irpoe', 'Pôr na reserva', p.id, 'mi')}</div>`).join('')}` : ''}</section>`;
  return `${x ? `<section class="p ptag"><div class="cab" style="margin:0"><div><h3>O ${esc(T(G.ttp.t).no)} quer ${pl(x)}</h3><p class="sm mu">${POS[x.pos].n}, geral ${x.o}, potencial ${x.pot}. Promova nesta semana ou ele vai embora.</p></div><div class="li">${b('ttprom', `Promover por ${din(salProm(x))}`, x.id, 'go')}</div></div></section>` : ''}
  <div class="g21"><div class="col">${I.length || can.length ? les_ : ''}<section class="p"><div class="cab"><h3>Time de treino</h3><span class="sm mu">${T_.length} de ${MAX_TT}, ${din(T_.length * SAL_TT)} no teto</span></div>
  ${T_.length ? `<div class="scroll"><table><thead><tr><th class="e">Jogador</th><th>Geral</th><th>Pot.</th><th></th><th class="e">Pos</th><th>Idade</th><th class="e">Treinando</th><th></th></tr></thead><tbody>${T_.map(p => `<tr class="${x === p ? 'eu' : ''}"><td class="e" style="white-space:nowrap">${icoPerJ(p)}${pl(p)}</td><td><span class="o ${ct(p.o)}">${p.o}</span></td><td>${p.pot}</td><td class="e">${b('ttprom', 'Promover', p.id, 'mi')}</td><td class="e">${chip(p.pos)}</td><td>${p.idade}</td><td class="e sm">${p.tp ? `${POS[p.pos].at[p.tp.i][0]} <span class="mu">${Math.round(p.tp.v)}%</span>` : ''}</td><td>${b('ttsai', 'Liberar', p.id, 'mi')}</td></tr>`).join('')}</tbody></table></div>` : '<p class="mu">Ninguém por enquanto. Guarde aqui os jovens que ainda não têm lugar entre os 53.</p>'}
  <label class="ck"><input type="checkbox" data-c="ttaux" ${G.ttaux !== 0 ? 'checked' : ''}><span>O auxiliar completa no começo da temporada<small>Traz jovens livres até ter dez jogadores</small></span></label><div class="li" style="margin-top:8px">${T_.length < MAX_TT ? b('ttauto', 'Completar com o auxiliar', '', T_.length ? '' : 'go', pode ? 'disabled' : '') : ''}</div></section>${I.length || can.length ? '' : les_}</div>
  <div class="col"><section class="p"><div class="nums"><div><b>${n}<small class="mu">/53</small></b><span>no elenco</span></div><div><b>${Math.max(0, 53 - n)}</b><span>${53 - n === 1 ? 'vaga livre' : 'vagas livres'}</span></div></div><p class="sm mu" style="margin-top:6px">Quem está aqui não ocupa vaga entre os 53. Na reserva, o salário continua no teto e a volta leva pelo menos ${MIN_IR} semanas.</p></section>
  <section class="p"><h3>Do elenco para o time de treino</h3>${pode ? `<p class="mu sm">${pode}</p>` : corte.map(p => `<div class="item"><div>${chip(p.pos)} ${pl(p)}, ${p.o}/${p.pot}<div class="sm mu">Risco de perder: ${Math.round(riscoTT(p) * 100)}%</div></div>${b('ttmanda', 'Mandar', p.id, 'mi')}</div>`).join('') || '<p class="mu sm">Nenhum reserva jovem que se encaixe.</p>'}</section>
  <section class="p"><h3>Jovens livres</h3>${livres.map(p => `<div class="item"><div>${chip(p.pos)} ${pl(p)}, ${p.o}/${p.pot}<div class="sm mu">${p.idade} anos, ${esc(p.fac)}</div></div>${b('ttassina', 'Trazer', p.id, 'mi', pode ? 'disabled' : '')}</div>`).join('') || '<p class="mu sm">Nenhum agora.</p>'}</section></div></div>`;
}
function acoesReservas() {
  Object.assign(CH, { ttaux(e) { G.ttaux = e.checked ? 1 : 0; muda(); } });
  const fim = t => { fechaD(); acertaDep(meu()); muda(); aviso(t); };
  Object.assign(AC, {
    irpoe(x) { const p = Pj(+x); if (!podeIR(p)) return aviso(naIR().length >= MAX_IR ? 'A reserva de lesionados está cheia.' : 'Só lesões de três semanas ou mais.'); poeIR(p); fim(`${p.n} foi para a reserva. O elenco tem ${naAtiva(G.eu).length} de 53.`); },
    irsai(x) { const p = Pj(+x); if (!prontoIR(p)) return; if (naAtiva(G.eu).length >= 53) return aviso('O elenco tem 53 jogadores. Abra uma vaga antes de reativar.'); tiraIR(p); fim(`${p.n} está de volta ao elenco.`); },
    ttprom(x) { const p = Pj(+x), m = p && p.t === -3 ? naoProm(p) : 'Este jogador não está mais no time de treino.'; if (m) return aviso(m); const s = promoveTT(p); fim(`${p.n} subiu para o elenco por ${din(s)}, com contrato de dois anos.`); },
    ttsai(x) { const p = Pj(+x); if (!p || p.t !== -3) return; saiTT(p); fim(`${p.n} foi liberado.`); }, ttauto() { const n = encheTT(); fim(n ? `${n} jogador${n > 1 ? 'es' : ''} no time de treino.` : 'Nenhum jovem livre se encaixa agora.'); },
    ttassina(x) { const p = Pj(+x); if (!p || p.t !== -1) return; const m = naoTT(p); if (m) return aviso(m); entraTT(p); fim(`${p.n} entrou no time de treino.`); },
    ttmanda(x) { const p = Pj(+x), m = naoTT(p); if (m) return aviso(m); const c = custoDisp(p); pergunta(`Mandar ${esc(p.n)} para o time de treino`, `Ele perde a vaga entre os 53 e passa pela lista de dispensas: há ${Math.round(riscoTT(p) * 100)}% de chance de outro time ficar com ele. Se ninguém quiser, ${din(c)} do contrato ficam presos no teto.`, 'Mandar', 'ttmandasim', x); },
    ttmandasim(x) { const p = Pj(+x); if (!p || p.t !== G.eu || naoTT(p)) return; const t = mandaTT(p); fim(t ? `O ${t.no} ficou com ${p.n}.` : `${p.n} está no time de treino.`); },
  });
}
