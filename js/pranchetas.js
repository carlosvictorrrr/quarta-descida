// Pranchetas: a moeda de gestão. Cada carreira guarda a sua, começa com 10 e não tem limite.
const PCH_INI = 10;
const saldoP = () => G.pch ? G.pch.n : PCH_INI;
function movP(n, x) { G.pch = G.pch || { n: PCH_INI, L: [] }; G.pch.n += n; G.pch.L.unshift({ n, x, a: G.ano, s: G.sem, f: G.fase === 'off' ? 1 : 0 }); if (G.pch.L.length > 80) G.pch.L.pop(); }
const ganhaP = (n, x) => { if (n > 0) movP(n, x); };
const gastaP = (n, x) => { if (n <= 0) return true; if (saldoP() < n) return false; movP(-n, x); return true; };
const icP = (w = 18) => `<svg class="icp" width="${w}" height="${w}" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h14v17H5z" fill="#ffd21f" stroke="#15150f" stroke-width="1.800" stroke-linejoin="round"/><path d="M9 2.500h6V6H9z" fill="#d8d2c4" stroke="#15150f" stroke-width="1.600" stroke-linejoin="round"/><path d="M8 11l3 3M11 11l-3 3M13 16.500c2.500 0 3-1.500 3-5M14.300 13l1.700-1.800 1.700 1.800" fill="none" stroke="#15150f" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const txP = n => `${n} prancheta${n === 1 ? '' : 's'}`, pcP = n => `<span class="pcp">${icP(16)}${n}</span>`, faltaP = n => `Faltam ${txP(n - saldoP())}.`.replace('Faltam 1 ', 'Falta 1 ');
// ---- preços ----
const pchObra = (t, k) => t.obra[k] + (k === 'olh' ? 1 : 3), pchConv = () => convG().ids.length ? 1 : 0, pchLivre = p => p.o >= 90 ? 7 : p.o >= 85 ? 5 : p.o >= 80 ? 3 : 0;
const pchTec = (k, q) => { const v = q >= 84 ? 7 : q >= 78 ? 5 : q >= 72 ? 3 : q >= 65 ? 2 : 1; return ['pf', 'ol'].includes(k) ? Math.ceil(v / 2) : v; };
const P_SEGURA = 3, P_APRESSA = 2, P_CURA = 3;
// bônus de assinatura, em dinheiro: só contratos de peso
const bonusAss = (sal, anos) => sal >= 8 ? Math.round(sal * anos * .4) / 10 : 0;
const custoContrato = (p, sal, anos) => { const n = p.t === G.eu ? 0 : pchLivre(p), v = bonusAss(sal, anos), L = [n ? `${pcP(n)} ${n === 1 ? 'prancheta' : 'pranchetas'} (você tem ${saldoP()})` : '', v ? `${din(v)} de bônus de assinatura, pagos agora pelo caixa` : ''].filter(Boolean); return L.length ? `Custa ainda ${L.join(' e ')}.` : ''; };
// manutenção anual: cresce depressa com o nível da estrutura
const manutencao = t => [['est', 2], ['ct', 1.5], ['med', 1.2], ['olh', .9]].reduce((s, [k, c]) => s + c * (Math.pow(t.obra[k], 1.5) - 1), 0);
// dinheiro dividido pela liga: quem vence menos recebe mais, para nenhum time ficar preso no vermelho
const repasseLiga = t => 36 + 32 * (t.v + t.d + t.e < 3 ? .5 : 1 - pct(t));
// ---- ganhos ----
function semanaPch(j, s, pv) {
  if (s <= 18 && s % 3 === 0) ganhaP(1, 'Trabalho da comissão'); if (s <= 18 && s % 6 === 0 && meu().tor >= 75) ganhaP(1, 'Torcida satisfeita'); if (!j || !j.d || venc(j) !== G.eu) return;
  const o = T(j.h === G.eu ? j.a : j.h).no; ganhaP(1, `Vitória sobre o ${o}${s > 18 ? ' nos playoffs' : ''}`); if (calorJ(j) >= 55) ganhaP(1, `Clássico vencido contra o ${o}`); else if (pv < .35) ganhaP(1, `Zebra contra o ${o}`); if (s === 22) ganhaP(4, 'Campeão do Super Bowl');
}
const metaPch = (ok, nv) => { if (ok) ganhaP(3 + Math.min(1, Math.max(0, nv - G.meta.k)), 'Meta da diretoria cumprida'); };
const podeCura = p => p.t === G.eu && p.inj >= 3 && !p.rh && !p.ir && G.fase !== 'off';
// ---- caixa: relatório do ano ----
function relatorioF(t = meu()) { const V = Object.values(t.fin), rec = V.filter(v => v > 0).reduce((a, v) => a + v, 0), desp = -V.filter(v => v < 0).reduce((a, v) => a + v, 0); return { ini: t.caixa - rec + desp, rec, desp, fim: t.caixa }; }
function fechaRelatorio(ano) { if (!Object.keys(meu().fin).length) return; const r = relatorioF(); for (const k in r) r[k] = Math.round(r[k] * 10) / 10; G.relF = [{ a: ano, t: G.eu, ...r }, ...(G.relF || []).filter(x => x.a !== ano)].slice(0, 20); }
const txRel = r => `Saldo inicial ${din(r.ini)}, receitas ${din(r.rec)}, despesas ${din(r.desp)}, saldo final ${din(r.fim)}`;
const cRelatorio = () => { const r = relatorioF(); return `<div class="relf">${[['Saldo inicial', r.ini, ''], ['Receitas', r.rec, 'bom'], ['Despesas', -r.desp, 'ruim'], ['Saldo atual', r.fim, '']].map(([n, v, c]) => `<div><span>${n}</span><b class="${c || (v < 0 ? 'ruim' : '')}">${din(v)}</b></div>`).join('')}</div>`; };
const cRelAnt = () => (G.relF || []).length ? `<h3 style="margin-top:18px">Anos anteriores</h3><div class="scroll"><table><thead><tr><th class="e">Ano</th><th>Inicial</th><th>Receitas</th><th>Despesas</th><th>Final</th></tr></thead><tbody>${G.relF.map(r => `<tr><td class="e">${r.a}${r.t !== G.eu ? ', ' + T(r.t).ab : ''}</td><td>${din(r.ini)}</td><td>${din(r.rec)}</td><td>${din(r.desp)}</td><td><b class="${r.fim >= r.ini ? 'bom' : 'ruim'}">${din(r.fim)}</b></td></tr>`).join('')}</tbody></table></div>` : '';
// ---- topo e tela ----
let PV = null, PVT = 0;   // último saldo mostrado e desde quando o aviso de mudança está na tela
function topoP() {
  const n = saldoP(), c = G.cid || ''; if (!PV || PV.c !== c) PV = { c, n, d: 0 }; if (n !== PV.n) { PV.d = n - PV.n; PV.n = n; PVT = Date.now(); } const mostra_ = PV.d && Date.now() - PVT < 2600;
  return `<div class="dpch"><dt>Pranchetas</dt><dd><button data-a="sub" data-x="clube|pra" aria-label="${txP(n)}: ver extrato">${icP(20)}<span class="${mostra_ ? 'subiu' : ''}">${n}</span>${mostra_ ? `<em class="${PV.d > 0 ? 'mais' : 'menos'}">${PV.d > 0 ? '+' : ''}${PV.d}</em>` : ''}</button></dd></div>`;
}
const GANHOS_P = [['Trabalho da comissão', 'A cada três semanas, mesmo perdendo', 1], ['Vitória', 'Em qualquer jogo, também nos playoffs', 1], ['Clássico ou zebra', 'Vencer um clássico, ou um time bem mais forte', '+1'], ['Jogador da semana', 'Uma por semana em que alguém do seu time for premiado', 1], ['Torcida satisfeita', '75% ou mais nas semanas 6, 12 e 18', 1], ['Conquista', 'Cada uma, na primeira vez', 1], ['Meta da diretoria', 'Mais, se você passar da meta', '3 ou 4'], ['Super Bowl', 'Além da vitória', 4]];
function vPranchetas() {
  const t = meu(), L = (G.pch || {}).L || [], A = L.filter(x => x.a === G.ano), g = A.filter(x => x.n > 0).reduce((s, x) => s + x.n, 0), d = -A.filter(x => x.n < 0).reduce((s, x) => s + x.n, 0), on = x => x.f ? `Fora de temporada, ${x.a}` : `${nomeSem(x.s)}, ${x.a}`;
  const U_ = [['Obras', `De ${Math.min(...['est', 'ct', 'med'].map(k => pchObra(t, k)))} a 8, conforme o nível`, 'clube|obras'], ['Buscar olheiros', `${pchObra(t, 'olh')} agora`, 'clube|obras'], ['Apressar uma obra', `${P_APRESSA}, adianta duas semanas`, 'clube|obras'], ['Comissão técnica', 'De 1 a 7, conforme a nota de quem chega', 'clube|com'], ['Segurar um coordenador', `${P_SEGURA}, quando outro time quer levá-lo`, 'clube|com'], ['Conversas no vestiário', 'A primeira da semana é grátis; as outras custam 1', 'elenco|vest'], ['Agentes livres de destaque', '3 com geral 80, 5 com 85, 7 com 90', 'mercado|livres'], ['Recuperar um lesionado', `${P_CURA}, volta duas semanas antes. Fica na ficha dele`, 'elenco|jog']];
  return `<section class="p"><div class="psal">${icP(64)}<div><b>${saldoP()}</b><span>pranchetas</span></div><p class="mu">São a sua capacidade de mudar o clube. Você ganha trabalhando e vencendo, e gasta no que considera mais importante. São só desta carreira, não têm limite e não vencem. O auxiliar nunca gasta as suas.</p></div><div class="nums" style="margin-top:12px"><div><b class="bom">+${g}</b><span>Ganhas em ${G.ano}</span></div><div><b class="ruim">${d ? '-' + d : 0}</b><span>Gastas em ${G.ano}</span></div></div></section>
  <div class="g2"><section class="p"><h3>Onde gastar</h3>${U_.map(([n, x, v]) => `<div class="item"><div><b>${n}</b><div class="sm mu">${x}.</div></div>${b('sub', 'Abrir', v, 'mi')}</div>`).join('')}</section><section class="p"><h3>Como ganhar</h3>${GANHOS_P.map(([n, x, v]) => `<div class="item"><div><b>${n}</b><div class="sm mu">${x}.</div></div>${pcP(v)}</div>`).join('')}</section>
  <section class="p"><h3>Extrato</h3>${L.slice(0, 24).map(x => `<div class="item"><div>${esc(x.x)}<div class="sm mu">${on(x)}</div></div><b class="${x.n > 0 ? 'bom' : 'ruim'}" style="font:700 21px var(--disp)">${x.n > 0 ? '+' : ''}${x.n}</b></div>`).join('')}<div class="item"><div>Saldo inicial<div class="sm mu">Toda carreira começa assim</div></div><b style="font:700 21px var(--disp)">${PCH_INI}</b></div></section></div>`;
}
function acoesP() {
  for (const ev of ['input', 'change']) document.addEventListener(ev, e => { if (!/^(csal|canos)$/.test(e.target.id) || !U.con) return; const p = Pj(U.con.id), q = $('#cbon'); if (p && q) q.innerHTML = custoContrato(p, +String($('#csal').value).replace(',', '.') || 1, +$('#canos').value); });
  Object.assign(AC, {
    apressa(k) { const o = obraDe(meu(), k); if (!o || o.f <= 2) return; if (saldoP() < P_APRESSA) return aviso(faltaP(P_APRESSA)); gastaP(P_APRESSA, `Apressou: ${OBRAS[k][0].toLowerCase()}`); o.f = Math.max(1, o.f - 2); muda(); aviso(`${OBRAS[k][0]}: faltam ${txSem(o.f)}.`); },
    cura(x) { const p = Pj(+x); if (!p || !podeCura(p)) return; if (saldoP() < P_CURA) return aviso(faltaP(P_CURA)); gastaP(P_CURA, `Recuperação de ${p.n}`); p.inj = Math.max(1, p.inj - 2); p.rh = 1; mexeu(); muda(); dJog(p.id); aviso(`${p.n} volta em ${txSem(p.inj)}.`); },
  });
}
