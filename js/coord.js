// Coordenadores: esquema próprio, estilo, entrosamento, evolução, contrato e saída para comandar outro time.
const COORD_K = ['oc', 'dc', 'st'];
const COORD_L = { oc: 'coordenador ofensivo', dc: 'coordenador defensivo', st: 'coordenador dos times especiais' };
const ESTILO_C = {
  estrat: ['Estrategista', 'Prepara bem cada partida: o time rende mais em campo'],
  forma: ['Formador', 'Jovens de até 25 anos evoluem mais entre as temporadas'],
  motiv: ['Motivador', 'Levanta a moral dos jogadores dele durante a temporada'],
  adapt: ['Adaptável', 'Trabalha bem em qualquer esquema e quase não perde quando você muda'],
};
const nomeEsq = (k, e) => k === 'oc' ? ESQ_A[e].n : k === 'dc' ? ESQ_D[e].n : '';
const salC = q => Math.round(Math.pow(Math.max(1, q - 40) / 20, 1.8) * 1.5 * 10) / 10 + .4;
const unidadeC = (k, p) => k === 'st' ? p.pos === 'K' || p.pos === 'P' : (POS[p.pos].u === 'D') === (k === 'dc') && p.pos !== 'K' && p.pos !== 'P';
// completa o cadastro de um profissional: serve para gente nova e para carreiras antigas
function perfilC(c, k) {
  if (c.est) return c;
  c.id = ri(33, 62); c.pot = cl(Math.round(c.q + Math.max(0, gau(c.id < 45 ? 5 : 2, 4))), c.q, 97); c.amb = ri(15, 95); c.x = 0; c.ent = 20; c.sat = 65; c.c = 3;
  c.est = pick(k === 'st' ? ['estrat', 'forma', 'motiv'] : ['estrat', 'forma', 'motiv', 'adapt']);
  if (k === 'oc') c.esq = pick(['equil', 'west', 'west', 'vert', 'air', 'power', 'zone', 'zone', 'rpo']); if (k === 'dc') c.esq = pick(['d43', 'd43', 'd34', 'd34', 'd425', 'd425', 'd46']);
  return c;
}
const depDe = i => { const t = T(i); if (!t.dep) ordAuto(t); const d = {}; for (const p of PK) d[p] = (t.dep[p] || []).map(Pj).filter(Boolean); return d; };
// todo time tem três coordenadores completos; quem já estava no cargo segue no esquema que o time usa
function garanteCoord(novo) {
  for (const t of G.ts) for (const k of COORD_K) {
    const c = t.staff[k]; if (c.est) continue; perfilC(c, k); c.x = ri(0, 4); c.ent = cl(30 + c.x * 14, 0, 100); c.c = ri(1, 3);
    if (novo && t.i === G.eu && k !== 'st') { const d = depDe(t.i), O = k === 'oc' ? ESQ_A : ESQ_D, L = Object.keys(O).filter(e => e !== 'dime').sort((a, z) => encaixe(O[z], d) - encaixe(O[a], d)); c.esq = pick(L.slice(0, 3)); t.tat[k === 'oc' ? 'of' : 'df'] = c.esq; }
    else if (k === 'oc') c.esq = t.tat.of; else if (k === 'dc' && t.tat.df !== 'dime') c.esq = t.tat.df;
  }
  G.arv = G.arv || []; G.decC = G.decC || [];
}
const alinhaC = t => { if (t.staff.oc.esq) t.tat.of = t.staff.oc.esq; if (t.staff.dc.esq) t.tat.df = t.staff.dc.esq; };
// quanto o coordenador soma na partida: m no esquema dele, o fora dele
function sinergC(c) { if (!c.est) return { k: '', m: 0, o: 0 }; const e = c.ent / 100, b_ = c.est === 'estrat' ? .35 : 0; return c.est === 'adapt' ? { k: c.esq, m: .2 + .3 * e, o: .15 + .15 * e } : { k: c.esq, m: b_ + .25 + .45 * e, o: b_ - .2 }; }
const bonusST = c => c.est ? (c.est === 'estrat' ? .8 : 0) + c.ent * .006 : 0;
const ladoC = s => ({ of: sinergC(s.oc), df: sinergC(s.dc) });
// formador: entra na conta da evolução anual
const formaC = (t, p) => { if (p.idade > 25) return 0; const k = p.pos === 'K' || p.pos === 'P' ? 'st' : POS[p.pos].u === 'D' ? 'dc' : 'oc'; return t.staff[k].est === 'forma' ? .5 : 0; };
const noEsqC = (t, k) => { const c = t.staff[k]; return k === 'st' || c.esq === t.tat[k === 'oc' ? 'of' : 'df'] || (k === 'dc' && t.tat.df === 'dime'); };
// ---- toda semana ----
function semanaCoord(r, s) {
  garanteCoord(); const t = meu();
  for (const k of COORD_K) {
    const c = t.staff[k], ok = noEsqC(t, k); c.ent = cl(c.ent + (ok ? 1.5 : .3), 0, 100); c.sat = cl(c.sat + r * 1.6 + (ok ? .4 : c.est === 'adapt' ? 0 : -1.8), 0, 100);
    if (c.est === 'motiv') for (const p of elenco(G.eu)) if (unidadeC(k, p) && p.mor < 75 && R() < .5) p.mor = cl(p.mor + 1, 0, 100);
    if (c.sat < 30 && !c.av) { c.av = 1; msg('Comissão técnica', `${c.n} está incomodado`, `O ${COORD_L[k]} ${ok ? 'sente o peso dos resultados' : `prefere trabalhar com o ${nomeEsq(k, c.esq)}, e o time joga em outro esquema`}. Insatisfeito, ele pode não renovar o contrato.`, 'comissao'); } else if (c.sat > 50) c.av = 0;
  }
  const j = s < 18 && jogoDe(G.eu, s + 1), o = j && T(j.h === G.eu ? j.a : j.h), a = o && G.arv.find(a => !a.fim && a.t === o.i && T(a.t).coach.n === a.n);
  if (a) noticia(`Reencontro: ${a.n} do outro lado`, `O técnico do ${o.no} trabalhou com você como ${COORD_L[a.k]}. Os dois se enfrentam na próxima semana.`, 'clube');
}
// ---- fim da temporada ----
const assistenteC = (k, c) => { const q = cl(c.q - ri(4, 11), 48, 88), n = perfilC({ n: novoNome(), q, sal: salC(q) }, k); if (c.esq) n.esq = c.esq; n.id = ri(33, 44); n.pot = cl(q + ri(5, 15), q, 97); n.ent = Math.round(c.ent * .6); n.int = 1; return n; };
function assumeTime(c, k, de, i, dz) { const t = T(i); t.coach = { n: c.n, a: 0, de }; if (k === 'oc') { t.tat.of = c.esq; t.staff.oc.esq = c.esq; } if (k === 'dc') { t.tat.df = c.esq; t.staff.dc.esq = c.esq; } const d = G.danca.find(d => d.t === i); if (d) { d.ent = c.n; d.de = de; d.k = k; } T(de).staff[k] = assistenteC(k, c); }
function fimCoord() {
  garanteCoord(); G.decC = []; const S = resumo(), oA = [...S].sort((a, z) => z.pp - a.pp).map(x => x.i), oD = [...S].sort((a, z) => a.pc - z.pc).map(x => x.i), rk = (i, k) => k === 'st' ? 16.5 : (k === 'oc' ? oA : oD).indexOf(i) + 1, cand = [];
  for (const a of G.arv) { if (a.fim) continue; const t = T(a.t), h = t.hist[0]; a.v += h.v; a.d += h.d; a.e += h.e; if (h.c) a.tit++; if (t.coach.n !== a.n) a.fim = G.ano; }
  for (const t of G.ts) for (const k of COORD_K) {
    const c = t.staff[k], x = (16.5 - rk(t.i, k)) / 16, q0 = c.q;
    if (c.int) delete c.int;
    c.q = cl(c.q + Math.round(cl(gau((c.pot - c.q) * .22 * (c.id < 56 ? 1 : .4) + x * 1.4 - (c.id > 60 ? 1.2 : 0), 1.1), -4, 5)), 40, 97); c.pot = Math.max(c.q, c.id > 58 ? c.q : c.pot); c.id++; c.x++; c.dq = c.q - q0; c.rk = k === 'st' ? 0 : rk(t.i, k); if (t.i !== G.eu) c.ent = cl(c.ent + 22, 0, 100);
    if (k !== 'st') { const f = q0 + x * 8 + (G.hist[0].c === t.i ? 4 : 0); if (f >= 72) cand.push({ t: t.i, k, c, w: Math.exp((f - 72) / 5) * (t.i === G.eu ? 2.2 : 1) }); }
  }
  // times que trocaram de técnico procuram os melhores coordenadores da liga
  for (const d of G.danca) {
    if (R() > .62) continue; const L = cand.filter(x => x.t !== d.t && !x.foi); if (!L.length) break; let r = R() * L.reduce((s, x) => s + x.w, 0), x = L[L.length - 1]; for (const y of L) { r -= y.w; if (r <= 0) { x = y; break; } } x.foi = 1;
    if (x.t === G.eu) G.decC.push({ tp: 'tec', k: x.k, t: d.t }); else assumeTime(x.c, x.k, x.t, d.t);
  }
  for (const k of COORD_K) { const c = meu().staff[k]; c.c--; if (c.c <= 0 && !G.decC.some(d => d.k === k)) G.decC.push({ tp: 'ctr', k, s: pedeC(c) }); }
  for (const d of G.decC) { const c = meu().staff[d.k]; msg('Comissão técnica', d.tp === 'tec' ? `${T(d.t).no} quer ${c.n}` : `Contrato de ${c.n} acabou`, d.tp === 'tec' ? `O seu ${COORD_L[d.k]} recebeu convite para ser o técnico principal. Responda antes de encerrar o balanço.` : `O ${COORD_L[d.k]} ${d.s ? `pede ${din(d.s)} por ano para ficar` : 'não quer renovar'}. Responda antes de encerrar o balanço.`, 'comissao'); }
}
// salário pedido na renovação; 0 quer dizer que ele não aceita ficar
const pedeC = c => c.sat < 22 ? 0 : Math.round(Math.max(c.sal * .9, salC(c.q)) * (c.sat < 45 ? 1.25 : c.sat > 75 ? 1 : 1.1) * 10) / 10;
const chanceFica = c => cl(.2 + c.sat / 100 * .35 - c.amb / 100 * .3 + (c.x >= 4 ? .08 : 0), .05, .6);
const sobeC = c => Math.round(c.sal * 1.6 * 10) / 10;
function resolveC(d, op) {
  const t = meu(), k = d.k, c = t.staff[k]; G.decC = G.decC.filter(x => x !== d); let r;
  if (d.tp === 'tec') {
    if (op === 'cobre' && R() < chanceFica(c)) { c.sal = sobeC(c); c.c = 3; c.sat = cl(c.sat + 12, 0, 100); r = `${c.n} recusou o convite e fica, por ${din(c.sal)} ao ano.`; noticia(`${c.n} fica no ${t.no}`, `O ${COORD_L[k]} recusou ser técnico do ${T(d.t).no}.`, 'clube'); }
    else {
      assumeTime(c, k, G.eu, d.t); G.arv.unshift({ n: c.n, k, t: d.t, ano: G.ano + 1, x: c.x, v: 0, d: 0, e: 0, tit: 0 }); G.tec.rep = cl(G.tec.rep + 2, 1, 99); const q = G.tec.conq, ganha = z => { if (!q[z]) { q[z] = G.ano; msg('Conquista', CONQ[z][0], CONQ[z][1]); } }; ganha('arv1'); if (G.arv.length >= 3) ganha('arv3');
      r = `${c.n} vai comandar o ${T(d.t).no}. ${t.staff[k].n}, o assistente, assume o cargo.`; noticia(`${T(d.t).no} contrata ${c.n}`, `O ex-${COORD_L[k]} do ${t.no} vira técnico principal.`, 'liga');
    }
  } else if (op === 'renova' && d.s) { c.sal = d.s; c.c = 3; c.sat = cl(c.sat + 8, 0, 100); r = `${c.n} renovou por três anos, ${din(c.sal)} ao ano.`; }
  else { t.staff[k] = assistenteC(k, c); r = `${c.n} deixou o clube. ${t.staff[k].n}, o assistente, assume o cargo.`; }
  return r;
}
// quem não respondeu: o convite é aceito e o contrato é renovado, se ele quiser ficar
function fechaCoord() { for (const d of [...(G.decC || [])]) { const r = resolveC(d, d.tp === 'tec' ? 'vai' : 'renova'); msg('Comissão técnica', 'Mudança na comissão', r, 'comissao'); } }
Object.assign(CONQ, { arv1: ['Professor', 'Um coordenador seu virou técnico de outro time'], arv3: ['Árvore de técnicos', 'Três coordenadores seus viraram técnicos'] });

// ---- telas ----
const txC = x => `${x > 0 ? '+' : x < 0 ? '-' : ''}${n1(Math.abs(x))}`;
function cDecC() {
  const L = G.decC || []; if (!L.length) return '';
  return `<section class="p dest"><h3>Decisões da comissão técnica</h3>${L.map(d => {
    const c = meu().staff[d.k], i = d.k;
    return `<div class="item cdec"><div>${d.tp === 'tec' ? `<b>${T(d.t).no} quer ${esc(c.n)} como técnico</b><div class="sm mu">O seu ${COORD_L[d.k]}, nota ${c.q}. Se ele for, o assistente assume com o mesmo esquema e você ganha reputação.</div>` : `<b>O contrato de ${esc(c.n)} acabou</b><div class="sm mu">O seu ${COORD_L[d.k]}, nota ${c.q}. ${d.s ? `Pede ${din(d.s)} por ano, por três anos. Hoje ganha ${din(c.sal)}.` : 'Está insatisfeito e não quer renovar.'}</div>`}</div><div class="li">${d.tp === 'tec' ? b('cdec', 'Deixar ir', i + '|vai', 'go') + b('cdec', `Tentar segurar por ${din(sobeC(c))} (${Math.round(chanceFica(c) * 100)}%) ${pcP(P_SEGURA)}`, i + '|cobre', '', saldoP() < P_SEGURA ? 'disabled' : '') : d.s ? b('cdec', 'Renovar', i + '|renova', 'go') + b('cdec', 'Deixar sair', i + '|sai') : b('cdec', 'Promover o assistente', i + '|sai', 'go')}</div></div>`;
  }).join('')}</section>`;
}
function vComissao() {
  garanteCoord(); G.cand = G.cand || {}; const t = meu(), dep = depDe(G.eu), dem = G.fase === 'off' && G.et !== 'camp' ? (G.danca || []).filter(d => d.t !== G.eu) : [];
  const enc = (k, e) => encaixe(k === 'oc' ? ESQ_A[e] : ESQ_D[e], dep);
  for (const k in COMISSAO) { const ch = `${G.ano}-${G.sem}-${G.fase === 'off' ? 'f' : ''}`; if (!G.cand[k] || G.cand[k].ch !== ch || (COORD_K.includes(k) && G.cand[k].L.some(x => !x.est))) { G.cand[k] = { ch, L: [0, 1, 2].map(() => novoStaff(k, cl(gau(66 + t.rep * .08, 9), 45, 96))) }; const d = k === 'oc' ? dem[0] : k === 'dc' ? dem[1] : null; if (d) { const c = novoStaff(k, cl(gau(78, 4), 68, 90)); c.n = d.saiu; c.ex = d.t; c.id = ri(46, 63); c.pot = c.q; G.cand[k].L[0] = c; } } }
  const nota = (q, cl_ = '') => `<span class="o ${cl_}" style="font:700 24px var(--disp)">${q}</span>`;
  const lin = (k, f, x, i) => `<div class="item"><div><b>${esc(x.n)}</b><div class="sm mu">${x.est ? `${x.ex != null ? `Ex-técnico do ${T(x.ex).no}. ` : ''}${x.esq ? `${nomeEsq(k, x.esq)}, encaixe ${enc(k, x.esq)}. ` : ''}${ESTILO_C[x.est][0]}, ${x.id} anos. ` : ''}${din(x.sal)} por ano</div></div>${nota(x.q, x.q > f.q ? 'bom' : 'mu')}${b('staff', `Contratar ${pcP(pchTec(k, x.q))}`, k + '|' + i, 'mi', saldoP() < pchTec(k, x.q) ? 'disabled' : '')}</div>`;
  const card = k => {
    const c = t.staff[k], s = k === 'st' ? null : sinergC(c), ok = noEsqC(t, k), tot = k === 'st' ? (c.q - 60) * .1 + bonusST(c) : (c.q - 60) * .045 + (k === 'dc' && t.tat.df === 'dime' ? 0 : ok ? s.m : s.o), at = k === 'oc' ? t.tat.of : t.tat.df;
    return `<section class="p coo"><div class="coc">${treinador('h', t.c1, t.c2, 66, c.n)}<div><span class="sm mu">${COMISSAO[k][0]}</span><h3>${esc(c.n)}</h3><span class="sm">${c.id} anos, ${c.x ? `${c.x} ${c.x > 1 ? 'anos' : 'ano'} no clube` : 'primeiro ano no clube'}${c.int ? ', promovido a assistente do cargo' : ''}</span></div><div class="cq">${nota(c.q)}${c.dq ? `<small class="${c.dq > 0 ? 'bom' : 'ruim'}">${c.dq > 0 ? '+' : ''}${c.dq}</small>` : ''}</div></div>
    <p class="sm"><b>${ESTILO_C[c.est][0]}.</b> ${ESTILO_C[c.est][1]}.</p>
    ${k === 'st' ? '' : `<div class="cab ces"><div><span class="sm mu">Esquema dele</span><b>${nomeEsq(k, c.esq)}</b> <span class="sm">encaixe ${enc(k, c.esq)}</span></div>${c.esq === at ? '<span class="bom sm"><b>Em uso</b></span>' : b('cesq', 'Usar este', k, 'mi')}</div>${ok ? '' : `<p class="sm ${c.est === 'adapt' ? 'mu' : 'ruim'}">O time joga no ${nomeEsq(k, at)}, encaixe ${enc(k, at)}.${c.est === 'adapt' ? '' : ' Ele rende menos e fica insatisfeito.'}</p>`}`}
    <div class="kv"><span>Entrosamento</span>${bar(c.ent)}<b>${Math.round(c.ent)}%</b><span>Satisfação</span>${bar(c.sat)}<b>${Math.round(c.sat)}%</b></div>
    <p class="sm mu">Soma <b class="${tot >= 0 ? 'bom' : 'ruim'}">${txC(tot)}</b> ${k === 'oc' ? 'ao ataque' : k === 'dc' ? 'à defesa' : 'aos chutes'} em cada jogo. ${din(c.sal)} por ano, ${c.c > 0 ? `contrato até ${G.ano + c.c - (G.fase === 'off' ? 0 : 1)}` : 'contrato encerrado'}.</p>
    <details data-k="${k}" ${U.cc === k ? 'open' : ''}><summary>Candidatos ao cargo</summary>${G.cand[k].L.map((x, i) => lin(k, c, x, i)).join('')}</details></section>`;
  };
  const simples = k => { const f = t.staff[k]; return `<section class="p"><h3>${COMISSAO[k][0]}</h3><p class="sm mu">${COMISSAO[k][1]}.</p><div class="item"><div><b>${esc(f.n)}</b><div class="sm mu">No cargo, ${din(f.sal)} por ano</div></div>${nota(f.q)}</div>${G.cand[k].L.map((x, i) => lin(k, f, x, i)).join('')}</section>`; };
  return `${cDecC()}<div class="gco">${COORD_K.map(card).join('')}</div><p class="p sm">Contratar custa pranchetas, conforme a nota, e a multa é metade do salário anual de quem sai, menos no caso de um assistente recém-promovido. Quem chega começa com pouco entrosamento. Novos nomes aparecem toda semana.</p><div class="g2">${['pf', 'ol'].map(simples).join('')}</div>${arvoreC()}`;
}
function arvoreC() { const A = G.arv || []; return `<section class="p"><h3>Sua árvore de técnicos</h3>${A.length ? `<div class="scroll"><table><thead><tr><th class="e">Técnico</th><th class="e">Time</th><th>Desde</th><th>Campanha</th><th>Títulos</th></tr></thead><tbody>${A.map(a => `<tr><td class="e"><b>${esc(a.n)}</b><div class="sm mu">Foi seu ${COORD_L[a.k]}</div></td><td class="e">${tl(a.t)}${a.fim ? `<div class="sm mu">Saiu em ${a.fim}</div>` : ''}</td><td>${a.ano}</td><td>${a.v}-${a.d}${a.e ? '-' + a.e : ''}</td><td>${a.tit}</td></tr>`).join('')}</tbody></table></div>` : '<p class="mu">Quando um coordenador seu virar técnico de outro time, a carreira dele aparece aqui.</p>'}</section>`; }
function acoesCoord() {
  Object.assign(AC, {
    cdec(x) { const [k, op] = x.split('|'), d = (G.decC || []).find(d => d.k === k); if (!d) return; if (op === 'cobre' && !gastaP(P_SEGURA, `Proposta para segurar ${meu().staff[k].n}`)) return aviso(faltaP(P_SEGURA)); const r = resolveC(d, op); mexeu(); muda(); aviso(r); },
    cesq(k) { const c = meu().staff[k]; if (!c || !c.esq) return; meu().tat[k === 'oc' ? 'of' : 'df'] = c.esq; muda(); aviso(`O time passa a jogar no ${nomeEsq(k, c.esq)}.`); },
    staff(x) {
      const [k, i] = x.split('|'), t = meu(), n = G.cand[k].L[+i]; if (!n) return; if (!gastaP(pchTec(k, n.q), `Contratou ${n.n}`)) return aviso(faltaP(pchTec(k, n.q))); const v = t.staff[k], m = v.int ? 0 : v.sal / 2; if (m) lanca(t, 'Comissão técnica', -m); t.staff[k] = n; G.cand[k].L.splice(+i, 1); G.decC = (G.decC || []).filter(d => d.k !== k); U.cc = null; muda();
      aviso(`${n.n} entra no lugar de ${v.n}${m ? `. Multa de ${din(m)}` : ''}.${n.esq && !noEsqC(t, k) ? ` O esquema dele é o ${nomeEsq(k, n.esq)}.` : ''}`);
    },
  });
  document.addEventListener('toggle', e => { const d = e.target; if (d.matches && d.matches('.coo details')) { if (d.open) U.cc = d.dataset.k; else if (U.cc === d.dataset.k) U.cc = null; } }, true);
}
