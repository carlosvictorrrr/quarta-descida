// Ritmo: avançar várias semanas de uma vez e juntar os avisos pequenos num resumo semanal.
// ---- mensagens ----
const PEQUENAS = [/está de volta$/, /sentiu no treino$/, /está crescendo$/, /é o jogador da semana$/];
function agrupaMsg(de, t, x) {
  if (!G || G.fase === 'off') return false; const foi = de === 'Time de treino' && /^(.+) foi para o /.exec(t); if (foi) G.inbox = G.inbox.filter(m => !(m.de === de && m.t.endsWith(` quer ${foi[1]}`)));
  let p = PEQUENAS.some(r => r.test(t));
  if (!p && / se machucou$/.test(t)) { const n = +(/volta em (\d+)/.exec(x) || [])[1]; p = n < 4 || auxOn('les'); } if (!p) return false;
  const id = `r${G.ano}-${G.sem}`; let m = G.inbox.find(m => m.id === id);
  if (!m) { G.inbox.forEach(m => { if (m.L) m.l = 1; }); m = { id, de: 'Resumo da semana', t: '', x: '', s: G.sem, ano: G.ano, l: 0, L: [] }; G.inbox.unshift(m); if (G.inbox.length > 80) G.inbox.pop(); }
  m.L.push([t, x]); m.l = 0; m.t = m.L.length === 1 ? t : `${m.L.length} avisos rápidos`; return true;
}
const linhasMsg = m => m.L && m.L.length === 1 ? `<p>${esc(m.L[0][1])}</p>` : m.L ? `<ul class="avr">${m.L.map(([t, x]) => `<li><b>${esc(t)}.</b> <span class="mu">${esc(x)}</span></li>`).join('')}</ul>` : `<p>${esc(m.x)}</p>`;

// ---- avançar semanas ----
function destinosAv() {
  const s = G.sem, L = [], pos = (k, n, d, q) => { if (q > s) L.push({ k, n, d, s: q }); };
  if (G.fase === 'reg') {
    pos('4', 'Quatro semanas', `Até a semana ${Math.min(18, s + 4)}`, Math.min(18, s + 4));
    const c = G.jogos.filter(j => j.s > s && j.s <= 18 && !j.d && (j.h === G.eu || j.a === G.eu) && calorJ(j) >= 50).sort((a, z) => a.s - z.s)[0]; if (c) pos('cl', 'Próximo clássico', `${T(c.h === G.eu ? c.a : c.h).no}, semana ${c.s}`, c.s);
    if (s < 9) pos('tr', 'Última semana de trocas', 'Semana 9, antes de a janela fechar', 9); if (s < PB_INI) pos('pb', 'Votação do Pro Bowl', `Abre na semana ${PB_INI}`, PB_INI); pos('po', 'Fim da temporada regular', 'Para antes dos playoffs', 19);
  } else if (G.fase === 'po') pos('fim', 'Fim da temporada', jogoDe(G.eu) ? 'Joga o que falta dos playoffs' : 'O resto dos playoffs, até o balanço', 23);
  return L;
}
const paradaLeve = () => !(G.op && G.op.av === false);
// o que faz o avanço parar: devolve [texto, ação, argumento, rótulo] ou nada
function motivoParar(a) {
  if (desOn() && G.des.fim) return ['O desafio terminou.', 'desfim', '', 'Ver o resultado'];
  if (G.demitido) return ['A diretoria trocou o comando do time.', 'ir', 'painel', 'Ver convites']; if (G.fase === 'off') return ['A temporada acabou.', 'ir', 'painel', 'Ver o balanço'];
  cuidaAux('les'); cuidaAux('vagas'); const p = problemas()[0]; if (p) return [p, 'ir', /Faltam/.test(p) ? 'mercado' : 'elenco', 'Resolver'];
  if (evLigado() && evAtual()) { if (!paradaLeve()) G.ev = null; else return ['Um acontecimento pede a sua decisão.', 'evver', '', 'Decidir']; }
  if (G.fase !== a.fase) return [meu().seed ? 'Seu time está nos playoffs.' : 'A temporada regular acabou, e o seu time ficou fora dos playoffs.', 'ir', 'tabela', 'Ver classificação']; if (a.fase === 'po' && a.vivo && !G.jogos.some(j => j.s >= G.sem && (j.h === G.eu || j.a === G.eu)) && !(meu().seed === 1 && G.sem === 19)) return ['Fim da linha nos playoffs.', 'ir', 'painel', 'Ver o Painel'];
  if (meu().dir < 25 && a.dir >= 25) return [`A confiança da diretoria caiu para ${Math.round(meu().dir)}%.`, 'ir', 'painel', 'Ver o Painel'];
  if (!paradaLeve()) return null; const n = elenco(G.eu).filter(q => q.inj >= 4 && !a.inj.has(q.id) && (q.pos === 'QB' || q.o >= 80) && !q.ir)[0]; if (n) return [`${n.n} (${n.pos}) se machucou e volta em ${n.inj} semanas.`, 'jog', n.id, 'Ver a ficha'];
  const o = (G.prop || []).find(x => !a.prop.has(x.id)); if (o && Pj(o.p)) return [`O ${T(o.t).no} fez uma proposta por ${Pj(o.p).n}.`, 'sub', 'mercado|prop', 'Ver a proposta']; if (G.ttp && G.ttp.p !== a.ttp && !auxOn('tt') && Pj(G.ttp.p)) return [`O ${T(G.ttp.t).no} quer ${Pj(G.ttp.p).n}, do time de treino.`, 'sub', 'elenco|fora', 'Decidir']; return null;
}
const fotoAv = () => ({ fase: G.fase, vivo: !!jogoDe(G.eu), dir: meu().dir, inj: new Set(elenco(G.eu).filter(p => p.inj > 0).map(p => p.id)), prop: new Set((G.prop || []).map(x => x.id)), ttp: G.ttp ? G.ttp.p : 0 });
let AV = null;   // avanço em andamento
function dAvanca() {
  if (G.demitido || G.fase === 'off' || P) return; const L = destinosAv(); if (!L.length) return aviso('Não há para onde avançar agora.');
  dlg('<div><h2>Avançar semanas</h2></div>', `<p>O auxiliar comanda as partidas até lá. O avanço para sozinho se algo precisar de você.</p><div class="op">${L.map(x => `<button data-a="avvai" data-x="${x.k}"><b>${x.n}</b><small>${x.d}</small></button>`).join('')}</div><label class="ck"><input type="checkbox" data-c="avleve" ${paradaLeve() ? 'checked' : ''}><span>Parar também por acontecimentos, lesões graves e propostas<small>Desligado, você vai mais longe e os acontecimentos passam sem efeito</small></span></label>`);
}
async function avancaAte(k) {
  const d = destinosAv().find(x => x.k === k); if (!d || AV) return; if (problemas().length) { cuidaAux('les'); cuidaAux('vagas'); if (problemas().length) { fechaD(); return jogar(); } } if (evLigado() && evAtual() && !paradaLeve()) G.ev = null; if (evLigado() && evAtual()) { fechaD(); return evPendente(() => { dAvanca(); }); }
  const eu = AV = { para: 0 }, v0 = [meu().v, meu().d, meu().e], D_ = $('#dlg'); dlg(`<div><h2>${d.n}</h2><span>${d.d}</span></div>`, (semCampo() ? '' : palcoAv()) + '<ol id="avl" class="avl" aria-live="polite"></ol><div class="li" id="avb">' + b('avpara', 'Parar') + '</div>'); const fecha = () => { eu.para = 1; }; D_.addEventListener('close', fecha, { once: true }); let m = null;
  while (!eu.para && G.sem < d.s && G.fase !== 'off' && !G.demitido) {
    const s = G.sem, a = fotoAv(), { j, m: mm } = fechaVendo(); await cenaSemana(j, mm, s, eu); const w = j && j.d ? venc(j) : -2, meuP = j && (j.h === G.eu ? [j.hs, j.as] : [j.as, j.hs]), l = $('#avl');
    if (l && D_.open) { l.insertAdjacentHTML('beforeend', `<li class="${w === G.eu ? 'v' : w === -1 ? 'e' : w === -2 ? 'f' : 'd'}"><span>${s > 18 ? nomeSem(s) : s}</span> ${w === -2 ? (s > 18 ? 'Sem jogo do seu time' : 'Folga') : `${w === G.eu ? 'Vitória sobre' : w === -1 ? 'Empate com' : 'Derrota para'} o ${esc(T(j.h === G.eu ? j.a : j.h).no)}, ${meuP[0]} a ${meuP[1]}`}</li>`); l.lastElementChild.scrollIntoView({ block: 'nearest' }); }
    m = motivoParar(a); if (m) break; await dorme(semCampo() ? 0 : 60);
  }
  D_.removeEventListener('close', fecha); AV = null; autosave(); U.v = 'painel'; render(1); if (!D_.open) return; const t = meu(), n = [t.v - v0[0], t.d - v0[1], t.e - v0[2]], falta = !G.demitido && G.fase !== 'off' && destinosAv().some(x => x.k === k) && G.sem < d.s;
  const pal = document.querySelector('.avp .seg'); if (pal) pal.remove();
  $('#avb').outerHTML = `<div class="avf"><p><b>${G.fase === 'off' || G.demitido ? '' : `${nomeSem(G.sem)}. `}${n[0] + n[1] + n[2] ? `Nesse trecho: ${n[0]} vitória${n[0] === 1 ? '' : 's'} e ${n[1]} derrota${n[1] === 1 ? '' : 's'}${n[2] ? `, ${n[2]} empate${n[2] > 1 ? 's' : ''}` : ''}.` : ''}</b></p>${m ? `<p>${esc(m[0])}</p>` : G.sem >= d.s ? '<p>Chegou aonde você pediu.</p>' : ''}<div class="li">${m ? b('avir', m[3], `${m[1]}~${m[2]}`, 'go') : ''}${falta ? b('avvai', 'Continuar avançando', k, m ? '' : 'go') : ''}${b('fecha', 'Fechar')}</div></div>`; const f = $('.avf button'); if (f) f.focus();
}
function acoesRitmo() {
  Object.assign(AC, { avanca: dAvanca, avvai: k => { avancaAte(k); }, avpara() { if (AV) AV.para = 1; }, avir(x) { const [a, q] = x.split('~'); fechaD(); if (AC[a]) AC[a](q); } }); CH.avleve = e => { G.op.av = e.checked; autosave(); };
}
