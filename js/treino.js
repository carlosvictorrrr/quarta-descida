// Treino individual: cada jogador em treino melhora um atributo aos poucos, nos dias de treino da semana.
const INT_TR = [['Leve', 'Evolui devagar e poupa energia', .7, 0, 0], ['Normal', 'Equilíbrio entre ganho e desgaste', 1, -1, 0], ['Forte', 'Evolui mais, cansa e pode machucar', 1.35, -3, .004]];
const treinoG = () => G.tr = G.tr || { modo: 'aux', int: 1, pl: {}, log: [] };
const vagasTr = () => 5 + meu().obra.ct;
// pontos por sessão; a cada 100, o atributo sobe 1
function ganhoTr(p, i, int = treinoG().int) {
  if (p.a[i] >= 99) return 0; const id = p.idade <= 23 ? 1.5 : p.idade <= 26 ? 1.2 : p.idade <= 29 ? .9 : p.idade <= 32 ? .6 : .35, t = T(p.t < 0 ? G.eu : p.t), q = POS[p.pos].u === 'D' ? t.staff.dc.q : POS[p.pos].u === 'E' ? t.staff.st.q : t.staff.oc.q;
  return 11 * id * (typeof treinoPer === 'function' ? treinoPer(p) : 1) * (p.pot > p.o ? 1 + Math.min(.5, (p.pot - p.o) * .05) : .45) * (1 + (q - 60) * .008) * (1 + (t.obra.ct - 1) * .06) * (p.a[i] > 88 ? .6 : 1) * INT_TR[int][2];
}
// onde uma sessão rende mais para o geral do jogador
const melhorAt = p => POS[p.pos].at.map((x, i) => ({ i, v: x[1] * ganhoTr(p, i, 1) * (p.a[i] >= 95 ? .3 : 1) * (1 + (90 - p.a[i]) * .008) })).sort((a, b) => b.v - a.v)[0];
function escolheAuxiliar() {
  const G_ = treinoG(), dep = meu().dep || {}, L = elenco(G.eu).filter(p => !(p.inj > 0)).map(p => { const m = melhorAt(p), k = (dep[p.pos] || []).indexOf(p.id); return { p, i: m.i, v: m.v * POS[p.pos].m * (k >= 0 && k < POS[p.pos].st ? 1.5 : 1) * (p.pot - p.o > 5 ? 1.25 : 1) }; }).sort((a, b) => b.v - a.v), pos = {}, pl = {};
  for (const x of L) { if (Object.keys(pl).length >= vagasTr()) break; if ((pos[x.p.pos] = (pos[x.p.pos] || 0) + 1) > 2) continue; pl[x.p.id] = x.p.tp && x.p.tp.v > 30 ? x.p.tp.i : x.i; } G_.pl = pl;
}
function sobeAt(p, i) { p.a[i] = Math.min(99, p.a[i] + 1); const o = p.o; p.o = calcO(p.pos, p.a); if (p.o > p.pot) p.pot = p.o; return p.o - o; }
// uma sessão do elenco; devolve as frases de quem evoluiu
function treinaDia() {
  const g = treinoG(), r = []; if (g.modo === 'aux') escolheAuxiliar(); const n = INT_TR[g.int];
  for (const id of Object.keys(g.pl)) { const p = Pj(+id); if (!p || p.t !== G.eu) { delete g.pl[id]; continue; } if (p.inj > 0) continue; const i = g.pl[id]; if (!p.tp || p.tp.i !== i) p.tp = { i, v: 0 }; p.tp.v += ganhoTr(p, i) * (.8 + R() * .4); p.en = cl(p.en + n[3], 30, 100);
    if (n[4] && !(!G.op.les) && R() < n[4]) { p.inj = ri(1, 2); p.lq = 'dor muscular'; msg('Departamento médico', `${p.n} sentiu no treino`, `Dor muscular. Previsão de volta em ${p.inj} semana${p.inj > 1 ? 's' : ''}. O treino forte aumenta esse risco.`); }
    while (p.tp.v >= 100 && p.a[i] < 99) { p.tp.v -= 100; const d = sobeAt(p, i), at = POS[p.pos].at[i][0]; g.log.unshift({ n: p.n, id: p.id, at, v: p.a[i], d, s: G.sem, ano: G.ano }); r.push(`${p.n} +1 em ${at.toLowerCase()}`); } }
  if (g.log.length > 40) g.log.length = 40; if (r.length) mexeu(); return r;
}
// os outros times também treinam
function treinaRivais() { for (const t of G.ts) { if (t.i === G.eu) continue; const L = elenco(t.i).filter(p => p.idade <= 27 && p.pot > p.o && !(p.inj > 0)); for (let k = 0; k < 2 && L.length; k++) { const p = pick(L); sobeAt(p, wpick([...p.a.keys()], POS[p.pos].at.map(x => x[1]))); } } }

// ---- tela ----
function vTreino() {
  const g = treinoG(); if (g.modo === 'aux' && !Object.keys(g.pl).length) escolheAuxiliar(); const aux = g.modo === 'aux', E = elenco(G.eu), n = Object.keys(g.pl).filter(id => Pj(+id) && Pj(+id).t === G.eu).length, vg = vagasTr(), f = U.ftr ?? (n ? 'T' : ''), dias = G.fase === 'off' ? 0 : diasDe(G.sem).filter((x, i) => x.tp === 'treino' && i >= (G.ds || 0)).length;
  const L = E.filter(p => f === 'T' ? g.pl[p.id] !== undefined : !f || POS[p.pos].u === f || p.pos === f).sort((a, b) => (g.pl[b.id] !== undefined) - (g.pl[a.id] !== undefined) || (b.pot - b.o) - (a.pot - a.o) || b.o - a.o);
  const linha = p => { const i = g.pl[p.id], on = i !== undefined, tp = on && p.tp && p.tp.i === i ? p.tp.v : 0, s = on ? Math.max(1, Math.ceil((100 - tp) / Math.max(.5, ganhoTr(p, i)) / 2)) : 0; return `<tr class="${on ? 'eu' : ''}"><td class="e">${pl(p)}${p.inj > 0 ? ' <span class="ruim sm">machucado</span>' : ''}</td><td class="e">${chip(p.pos)}</td><td class="e"><select data-c="trat" data-x="${p.id}" id="trat${p.id}" aria-label="Treino de ${esc(p.n)}" ${aux ? 'disabled' : ''}><option value="">Sem treino</option>${POS[p.pos].at.map((a, k) => `<option value="${k}" ${i === k ? 'selected' : ''}>${a[0]} (${p.a[k]})</option>`).join('')}</select></td><td style="min-width:90px">${on ? bar(tp) : ''}</td><td class="sm mu">${on ? (p.a[i] >= 99 ? 'no máximo' : p.inj > 0 ? 'parado' : `+1 em ${s} sem.`) : ''}</td><td>${p.idade}</td><td><span class="o ${ct(p.o)}">${p.o}</span></td><td>${p.pot}</td></tr>`; };
  return `<section class="p"><div class="cab"><h2>Treino</h2><span><b>${n}</b> de ${vg} vagas${dias ? `, ${dias} ${dias > 1 ? 'sessões' : 'sessão'} nesta semana` : ''}</span></div>
  <div class="trg"><div><h3>Quem decide</h3><div class="op">${[['aux', 'O auxiliar', 'Ele escolhe os jogadores e os atributos toda semana'], ['eu', 'Eu escolho', 'Você define o treino de cada um']].map(([k, h, d]) => `<button data-a="trmodo" data-x="${k}" aria-pressed="${g.modo === k}"><b>${h}</b><small>${d}</small></button>`).join('')}</div></div><div><h3>Intensidade</h3><div class="op">${INT_TR.map((x, k) => `<button data-a="trint" data-x="${k}" aria-pressed="${g.int === k}"><b>${x[0]}</b><small>${x[1]}</small></button>`).join('')}</div></div></div></section>
  <div class="g21"><section class="p"><div class="seg">${[['T', `Em treino ${n}`], ['', 'Todos'], ['A', 'Ataque'], ['D', 'Defesa'], ['E', 'Especialistas'], ...PK.map(k => [k, k])].map(([k, h]) => `<button data-a="ftr" data-x="${k}" aria-pressed="${f === k}">${h}</button>`).join('')}</div>${aux ? '<p class="sm mu" style="margin-bottom:6px">Escolhas do auxiliar. Para mudar, toque em Eu escolho: a lista dele fica como ponto de partida.</p>' : ''}
  <div class="scroll"><table><thead><tr><th class="e">Jogador</th><th class="e">Pos</th><th class="e">Atributo</th><th class="e">Progresso</th><th>Previsão</th><th>Idade</th><th>Geral</th><th>Pot.</th></tr></thead><tbody>${L.map(linha).join('') || '<tr><td class="e mu" colspan="8">Ninguém em treino. Toque em Todos para escolher.</td></tr>'}</tbody></table></div></section>
  <section class="p"><h3>Resultados</h3>${g.log.length ? g.log.slice(0, 14).map(x => `<div class="item"><div>${Pj(x.id) ? pl(Pj(x.id)) : esc(x.n)}<div class="sm mu">${esc(x.at)} agora em ${x.v}${x.d > 0 ? ', geral +' + x.d : ''}</div></div><span class="sm mu">S${x.s}</span></div>`).join('') : '<p class="mu">Os ganhos aparecem aqui depois dos dias de treino.</p>'}<p class="sm mu" style="margin-top:8px">Jovens com potencial evoluem mais rápido. O centro de treinamento dá mais vagas.</p></section></div>`;
}
function acoesTreino() {
  Object.assign(AC, { trmodo(x) { treinoG().modo = x; if (x === 'aux') { escolheAuxiliar(); U.ftr = 'T'; } muda(); }, trint(x) { treinoG().int = +x; muda(); }, ftr(x) { U.ftr = x; render(); } });
  Object.assign(CH, { trat(e) { const g = treinoG(), id = e.dataset.x; if (e.value === '') delete g.pl[id]; else { if (g.pl[id] === undefined && Object.keys(g.pl).length >= vagasTr()) { render(); return aviso(`As ${vagasTr()} vagas estão ocupadas. Tire alguém ou melhore o centro de treinamento.`); } g.pl[id] = +e.value; } muda(); } });
}
