// Auxiliar por área: o que está ligado ele resolve sozinho, a cada semana e nas etapas do ano, e anota o que fez.
const AREAS = {
  esc: ['Escalação', 'Escala os melhores e poupa quem está cansado', 'sem'], treino: ['Treino', 'Escolhe quem treina e o quê', 'sem'], vagas: ['Vagas do elenco', 'Contrata quando falta gente, corta para 53 e reestrutura um contrato se a folha passar do teto', 'sem'],
  les: ['Lesionados', 'Põe na reserva quem fica fora por muito tempo e reativa quando volta', 'sem'], tt: ['Time de treino', 'Mantém o grupo completo e promove quem outro time quer levar', 'sem'], vest: ['Vestiário', 'Conversa com os mais insatisfeitos, sempre no tom seguro', 'sem'], col: ['Entrevistas', 'Responde à imprensa por você, sem ganhar nem perder nada', 'sem'],
  ing: ['Ingresso', 'Cobra o preço justo, um pouco mais quando a torcida está feliz', 'club'], patr: ['Patrocínio', 'Assina com a marca que mais deve render para o seu time', 'club'],
  olh: ['Olheiros', 'Gasta os pontos de observação nos melhores calouros', 'ano'], draft: ['Draft', 'Faz as suas escolhas quando chega a sua vez', 'ano'], renov: ['Renovações', 'Renova com titulares e bons reservas, sem estourar o teto', 'ano'], pb: ['Pro Bowl', 'Indica os três jogadores com mais chance', 'ano'],
};
const SEC_AUX = [['sem', 'Toda semana'], ['club', 'Clube'], ['ano', 'Ao longo do ano']];
const PRESET = [['eu', 'Eu cuido de tudo', []], ['meio', 'Ele cuida do dia a dia', ['esc', 'treino', 'vagas', 'les', 'tt', 'vest', 'ing', 'olh', 'pb']], ['tudo', 'Ele cuida de tudo', Object.keys(AREAS)]];
const auxG = () => G.aux = G.aux || { on: {}, log: [] };
// três áreas já existiam em outras telas: a chave é a mesma, para nunca discordarem
function auxOn(k) { if (!G) return false; return k === 'esc' ? !!meu().auto : k === 'treino' ? treinoG().modo === 'aux' : k === 'tt' ? !!(auxG().on.tt) : !!auxG().on[k]; }
function ligaAux(k, v) { if (k === 'esc') { meu().auto = v; if (v) ordAuto(meu(), true); } else if (k === 'treino') { treinoG().modo = v ? 'aux' : 'eu'; if (v) escolheAuxiliar(); } else { auxG().on[k] = v ? 1 : 0; if (k === 'tt' && v) G.ttaux = 1; } }
function anotaAux(k, t) { const L = auxG().log; L.unshift({ k, t, a: G.ano, s: G.sem, f: G.fase === 'off' ? 1 : 0 }); if (L.length > 40) L.pop(); }
const nomesA = L => L.length > 3 ? `${L.slice(0, 3).join(', ')} e mais ${L.length - 3}` : L.join(', ').replace(/, ([^,]*)$/, ' e $1');

// ---- o que ele faz ----
// reserva mais dispensável, para abrir vaga
const piorReserva = () => naAtiva(G.eu).filter(p => !titular(p) && !p.re && !p.tag && !(p.inj > 0) && p.sal <= 3 && naAtiva(G.eu).filter(q => q.pos === p.pos).length > POS[p.pos].st + (POS[p.pos].u === 'E' ? 0 : 1)).sort((a, z) => (a.o + Math.max(0, a.pot - a.o) * .5) - (z.o + Math.max(0, z.pot - z.o) * .5))[0];
function abreVagaPara(p) { if (naAtiva(G.eu).length < 53) return true; const x = piorReserva(); if (!x || x.o >= p.o) return false; dispensa(x); anotaAux('vagas', `Dispensou ${x.n} para abrir vaga para ${p.n}`); return true; }
// folha acima do teto: reestrutura o menor contrato que resolve; se nenhum serve, troca reserva caro por mínimo
function voltaTeto() {
  let g = 0; const re = [];
  while (espaco(G.eu) < 0 && g++ < 6) { const L = elenco(G.eu).filter(p => podeRe(p) && p.mor >= 30).sort((a, z) => salEm(a) - salEm(z)); if (!L.length) break; const antes = espaco(G.eu), p = L.find(p => salEm(p) * OPC_RE[0][0] >= -antes) || L[L.length - 1]; reestrutura(p, OPC_RE[0][0]); mexeu(); if (espaco(G.eu) <= antes) break; re.push(p.n); }
  if (re.length) anotaAux('vagas', `Reestruturou ${nomesA(re)} para caber no teto`);
}
const FAZ = {
  les() { const v = [], e = []; for (const p of naIR().filter(prontoIR).sort((a, z) => z.o - a.o)) if (abreVagaPara(p)) { tiraIR(p); v.push(p.n); } for (const p of elenco(G.eu).filter(p => podeIR(p) && p.inj >= 4).sort((a, z) => z.inj - a.inj)) if (podeIR(p)) { poeIR(p); e.push(p.n); } if (v.length) anotaAux('les', `Reativou ${nomesA(v)}`); if (e.length) anotaAux('les', `Pôs ${nomesA(e)} na reserva de lesionados`); },
  tt() { const x = G.ttp && Pj(G.ttp.p); if (x && x.t === -3 && (x.o >= 68 || x.pot >= 75) && abreVagaPara(x) && !naoProm(x)) { const t = T(G.ttp.t).no, s = promoveTT(x); anotaAux('tt', `Promoveu ${x.n} por ${din(s)} para o ${t} não levar`); } if (G.fase === 'reg' && G.sem <= 14 && timeTreino().length < 10) { const n = encheTT(10); if (n) anotaAux('tt', `Trouxe ${n} jove${n > 1 ? 'ns' : 'm'} para o time de treino`); } },
  vagas() { if (G.fase === 'off') return; if (espaco(G.eu) < 0) voltaTeto(); const falta = problemas().some(x => /Faltam|limite/.test(x)) || naAtiva(G.eu).length < 53; if (!falta) return; const an = elenco(G.eu), id = new Set(an.map(p => p.id)); completa(G.eu); acertaDep(meu()); const n = elenco(G.eu).filter(p => !id.has(p.id)).map(p => `${p.n} (${p.pos})`), f = an.filter(p => p.t !== G.eu).map(p => p.n); if (n.length) anotaAux('vagas', `Contratou ${nomesA(n)}`); if (f.length) anotaAux('vagas', `Dispensou ${nomesA(f)}`); if (espaco(G.eu) < 0) voltaTeto(); },
  vest() { const c = convG(), L = []; for (const p of elenco(G.eu).filter(p => p.mor < 52 && !c.ids.includes(p.id)).sort((a, z) => titular(z) - titular(a) || a.mor - z.mor)) { if (c.ids.length >= MAX_CONV) break; fazConversa(p, 'elogio'); L.push(p.n); } if (vestiario() < 60 && c.ids.length < MAX_CONV) { const l = comPer(G.eu, 'lider').find(p => !c.ids.includes(p.id)); if (l) { fazConversa(l, 'lidera'); L.push(l.n); } } if (L.length) anotaAux('vest', `Conversou com ${nomesA(L)}`); },
  ing() { const t = meu(), v = Math.max(50, Math.min(280, Math.round(ingJusto(t) * (t.tor >= 78 ? 1.1 : t.tor < 40 ? .92 : 1) / 5) * 5)); if (Math.abs(v - t.ing) >= 10) { anotaAux('ing', `Mudou o ingresso de US$ ${t.ing} para US$ ${v}`); t.ing = v; } },
  patr() { if (G.patr || G.fase === 'off' || !(G.ofPat || []).length) return; const rk = forcaT(G.eu).rk, w = 17 * (.73 - .46 * (rk - 1) / 31), v = o => (o.f || 0) + (o.v || 0) * w + (o.p || 0) * (rk <= 12 ? .65 : rk <= 20 ? .35 : .12) + (o.t || 0) * (rk <= 3 ? .13 : rk <= 8 ? .05 : .01) + (o.x || 0) * (rk <= 10 ? 5 : 3) + (o.g || 0) * .45 + (o.c || 0) * 5, o = [...G.ofPat].sort((a, z) => v(z) - v(a))[0]; G.patr = o; anotaAux('patr', `Assinou com ${o.n}`); },
  olh() { if (!G.dc || !(G.obs >= 1)) return; let n = 0; const L = G.dc.ids.map(Pj).filter(p => p && p.t === -2 && (p.sc || 0) < 3).slice(0, 45); if (!L.length) return; const val = p => (60 - p.proj) + Math.max(0, 76 - nec(G.eu, p.pos).b) * 2 - (p.sc || 0) * 22; let g = 0; while (g++ < 60) { const p = L.filter(p => (p.sc || 0) < 3 && G.obs >= (p.sc || 0) + 1).sort((a, z) => val(z) - val(a))[0]; if (!p) break; const c = (p.sc || 0) + 1; G.obs -= c; p.sc = c; n++; } if (n && G.fase === 'off') anotaAux('olh', `Observou calouros ${n} vez${n > 1 ? 'es' : ''}`); else if (n && G.sem % 4 === 0) anotaAux('olh', 'Seguiu observando os melhores calouros'); },
  pb() { if (!janelaPB() || indic().length >= 3) return; const I = indic(), L = elenco(G.eu).filter(p => (p.s.j || 0) >= 6 && !I.includes(p.id)).map(p => ({ p, l: lugarPB(p), v: VAGAS_PB[p.pos] })).filter(x => x.l && x.l <= x.v * 2 + 1).sort((a, z) => Math.abs(a.l - a.v - .5) - Math.abs(z.l - z.v - .5)); const n = []; for (const x of L) { if (I.length >= 3) break; I.push(x.p.id); n.push(x.p.n); } if (n.length) anotaAux('pb', `Indicou ${nomesA(n)} ao Pro Bowl`); },
  renov() {
    if (!(G.fase === 'off' && G.et === 'renov')) return; const L = elenco(G.eu).filter(p => p.anos <= 1 && (titular(p) || p.o >= 72) && p.o >= 66 && p.idade <= POS[p.pos].d + 2).sort((a, z) => z.o * (titular(z) ? 1.05 : 1) - a.o * (titular(a) ? 1.05 : 1)), ok = []; let tot = 0;
    for (const p of L) { const anos = p.idade >= POS[p.pos].d ? 1 : p.idade <= 26 ? 4 : 3, livre = tetoLivre(p), reserva = (53 - elenco(G.eu).filter(q => q.anos > 1).length) * .9; let s = pedida(p); if (interesse(p, s, anos) < 1) s = cent(s * 1.06); const ad = adiado(p), f = ad ? cent(s + ad / anos) : s; if (f > livre - reserva * .6 || p.mor < 22) continue; if (!respProposta(p, s, anos).ok) continue; p.sal = f; p.anos = anos + 1; delete p.re; delete p.tag; p.mor = cl(p.mor + 15, 0, 100); mexeu(); ok.push(p.n); tot += f; }
    if (ok.length) { anotaAux('renov', `Renovou com ${nomesA(ok)}, ${din(tot)} por ano no total`); msg('Auxiliar', `${ok.length} contrato${ok.length > 1 ? 's' : ''} renovado${ok.length > 1 ? 's' : ''}`, `${ok.join(', ')}. Você ainda pode renovar com outros antes de encerrar os contratos.`, 'aux'); }
  },
};
const ORDEM_AUX = ['les', 'tt', 'vagas', 'renov', 'patr', 'ing', 'vest', 'olh', 'pb'];
function cuidaAux(so) { if (!G || G.demitido || P) return; for (const k of ORDEM_AUX) if ((!so || so === k) && auxOn(k)) { try { FAZ[k](); } catch (e) { console.warn('Auxiliar:', k, e.message); } } }
// antes da temporada, com vagas ligadas, deixa o elenco em 53 e dentro do teto
function auxCamp() { if (!auxOn('vagas') || !(G.fase === 'off' && G.et === 'camp')) return; const f = []; let g = 0; while (naAtiva(G.eu).length > 53 && g++ < 60) { const L = naAtiva(G.eu), d = L.map(p => ({ p, x: valor(p) + (L.filter(q => q.pos === p.pos).length <= POS[p.pos].k ? 3 : 0) + (p.re || p.tag ? 50 : 0) })).sort((a, z) => a.x - z.x)[0].p; if (auxOn('tt') && !naoTT(d) && d.pot >= 70) { mandaTT(d); if (d.t === -3) { f.push(`${d.n} (time de treino)`); continue; } } else dispensa(d); f.push(d.n); } if (f.length) anotaAux('vagas', `Cortou para 53: ${nomesA(f)}`); const q = [];
  // ainda acima do teto: sai quem mais alivia por ponto de qualidade, e a vaga é preenchida por salário mínimo
  if (espaco(G.eu) < 0) voltaTeto(); g = 0;
  while (espaco(G.eu) < 0 && g++ < 12) { const d = naAtiva(G.eu).map(p => ({ p, x: p.sal - custoDisp(p) - 1 })).filter(y => y.x > .2).sort((a, z) => z.x / Math.max(4, z.p.o - 55) - a.x / Math.max(4, a.p.o - 55))[0]; if (!d) break; dispensa(d.p); q.push(d.p.n); }
  if (q.length) anotaAux('vagas', `Dispensou ${nomesA(q)} para caber no teto`); acertaDep(meu()); }

// ---- tela ----
function vAux() {
  const A = auxG(), n = Object.keys(AREAS).filter(auxOn).length, igual = p => Object.keys(AREAS).every(k => auxOn(k) === p[2].includes(k)), quando = x => x.f ? `Fora de temporada, ${x.a}` : `${nomeSem(x.s)}, ${x.a}`;
  return `<section class="p"><div class="cab"><h2>Auxiliar</h2><span><b>${n}</b> de ${Object.keys(AREAS).length} áreas com ele</span></div><p class="mu">Ligue o que você prefere não fazer. Ele resolve sozinho e anota ao lado. Trocas, propostas, tática e o plano de jogo continuam com você.</p><div class="seg" style="margin-top:10px">${PRESET.map(p => `<button data-a="auxpre" data-x="${p[0]}" aria-pressed="${igual(p)}">${p[1]}</button>`).join('')}</div></section>
  <div class="g21"><div class="col">${SEC_AUX.map(([s, h]) => `<section class="p"><h3>${h}</h3><div class="gaux">${Object.entries(AREAS).filter(x => x[1][2] === s).map(([k, x]) => { const o = auxOn(k); return `<button class="ax" data-a="auxliga" data-x="${k}" role="switch" aria-checked="${o}"><span class="axs" aria-hidden="true"></span><span><b>${x[0]}</b><small>${x[1]}</small></span></button>`; }).join('')}</div></section>`).join('')}</div>
  <section class="p"><h3>O que ele fez</h3>${A.log.length ? A.log.slice(0, 18).map(x => `<div class="item"><div>${esc(x.t)}.<div class="sm mu">${AREAS[x.k] ? AREAS[x.k][0] : ''}, ${quando(x).toLowerCase()}</div></div></div>`).join('') : '<p class="mu">Nada ainda. As ações dele aparecem aqui a cada semana.</p>'}<p class="sm mu" style="margin-top:8px">Quem chama as jogadas você escolhe antes e durante cada partida.</p></section></div>`;
}
function acoesAux() {
  const feito = () => { cuidaAux(); mexeu(); muda(); };
  Object.assign(AC, { auxliga(k) { if (!AREAS[k]) return; const v = !auxOn(k); ligaAux(k, v); if (v) cuidaAux(k); mexeu(); muda(); aviso(v ? `${AREAS[k][0]}: o auxiliar assume.` : `${AREAS[k][0]}: agora é com você.`); }, auxpre(x) { const p = PRESET.find(q => q[0] === x); if (!p) return; Object.keys(AREAS).forEach(k => { if (auxOn(k) !== p[2].includes(k)) ligaAux(k, p[2].includes(k)); }); feito(); aviso(`${p[1]}.`); } });
}
