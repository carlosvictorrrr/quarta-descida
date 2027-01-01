// Estrutura do clube: cada melhoria leva semanas, com uma obra e uma busca de olheiros por vez e um limite por temporada.
const MAX_OBRAS = 3;
// semanas para sair do nível n para o seguinte
const PRAZO_OBRA = { est: n => 8 + n * 2, ct: n => 6 + n * 2, med: n => 5 + n, olh: n => 3 + n };
const custoObra = (t, k) => t.obra[k] * 24 + 10, prazoObra = (t, k) => PRAZO_OBRA[k](t.obra[k]);
const filaObra = k => k === 'olh' ? 'olh' : 'obra', emObras = t => t.cons || [], obraDe = (t, k) => emObras(t).find(x => x.k === k);
const feitasAno = t => t.consA && t.consA.a === G.ano ? t.consA.n : 0;
const txSem = n => `${n} semana${n === 1 ? '' : 's'}`;
// por que não dá para começar agora; vazio quando dá
function naoObra(t, k) {
  if (t.obra[k] >= 6) return 'Nível máximo.'; if (obraDe(t, k)) return 'Já está em andamento.'; const o = emObras(t).find(x => filaObra(x.k) === filaObra(k));
  if (o) return `Uma obra por vez: ${OBRAS[o.k][0].toLowerCase()} termina em ${txSem(o.f)}.`; if (feitasAno(t) >= MAX_OBRAS) return `Limite de ${MAX_OBRAS} melhorias nesta temporada.`; if (t.caixa < custoObra(t, k)) return `Faltam ${din(custoObra(t, k) - t.caixa)} em caixa.`; return saldoP() < pchObra(t, k) ? faltaP(pchObra(t, k)) : '';
}
function comecaObra(t, k) { if (naoObra(t, k)) return false; gastaP(pchObra(t, k), `${k === 'olh' ? 'Busca de olheiros' : 'Obra: ' + OBRAS[k][0].toLowerCase()}`); const s = prazoObra(t, k); lanca(t, k === 'olh' ? 'Olheiros' : 'Obras', -custoObra(t, k)); t.consA = { a: G.ano, n: feitasAno(t) + 1 }; t.cons = [...emObras(t), { k, f: s, tot: s }]; return true; }
// n semanas passaram. Cada etapa da intertemporada vale duas
function andaObras(n) {
  for (const t of G.ts) { if (!t.cons || !t.cons.length) continue; for (const o of t.cons) { o.f -= n; if (o.f > 0) continue; t.obra[o.k] = Math.min(6, t.obra[o.k] + 1); if (t.i === G.eu) { const x = PRONTA[o.k]; msg('Clube', x[0], `${x[1]} Agora no nível ${t.obra[o.k]} de 6.`, 'obras'); noticia(x[0], x[1], 'clube'); } } t.cons = t.cons.filter(o => o.f > 0); }
}
const PRONTA = { est: ['Ampliação do estádio pronta', 'Mais 2.200 lugares já recebem a torcida.'], ct: ['Novo centro de treinamento aberto', 'Os treinos rendem mais a partir desta semana.'], med: ['Departamento médico reformado', 'Lesões mais curtas e recuperação mais rápida.'], olh: ['Novos olheiros contratados', 'A rede traz mais pontos de observação por semana.'] };
const quandoObra = o => { if (G.fase === 'off') return 'pronto até o começo da próxima temporada'; const s = G.sem + o.f; return s <= 18 ? `pronto na semana ${s}` : s <= 22 ? 'pronto durante os playoffs' : 'pronto na intertemporada'; };
const icObra = '<svg class="ico" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 21h9M6 21V4M6 4h13l-3 3M6 8L10 4M16 4v6M14.500 10h3v3h-3zM6 13l3-3"/></svg>', icBusca = '<svg class="ico" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="10.500" cy="10.500" r="6.500"/><path d="M15.500 15.500L21 21M8 11.500c.7-1.300 4.300-1.300 5 0M10.500 8.500h.1"/></svg>';
function vObras() {
  const t = meu(), L = emObras(t), n = feitasAno(t), vaga = (f, nome) => { const o = L.find(x => filaObra(x.k) === f); return `<div class="obv ${o ? 'on' : ''}">${f === 'olh' ? icBusca : icObra}<div><b>${o ? OBRAS[o.k][0] : nome}</b><span>${o ? `faltam ${txSem(o.f)}` : 'livre'}</span></div></div>`; };
  return `<section class="p"><div class="cab"><h3>Em andamento</h3><span class="sm"><b>${n}</b> de ${MAX_OBRAS} melhorias nesta temporada</span></div><div class="obvs">${vaga('obra', 'Equipe de obras')}${vaga('olh', 'Busca de olheiros')}</div><p class="sm mu" style="margin-top:8px">O clube toca uma obra e uma busca de olheiros por vez. O pagamento é no começo, e o efeito só vem quando fica pronto.</p></section>
  <div class="g2">${Object.entries(OBRAS).map(([k, o]) => {
    const q = t.obra[k], e = obraDe(t, k), nao = naoObra(t, k), p = e ? Math.round((e.tot - e.f) / e.tot * 100) : 0, olh = k === 'olh';
    return `<section class="p obc ${e ? 'on' : ''}"><h3>${o[0]}</h3><p>${o[1]}.</p><div class="obn"><span>Nível ${q} de 6</span><div class="obs_" aria-hidden="true">${[1, 2, 3, 4, 5, 6].map(i => `<i class="${i <= q ? 'f' : e && i === q + 1 ? 'c' : ''}"></i>`).join('')}</div></div>${k === 'est' ? `<p class="sm mu">${esc(t.est)}, ${mil(capac(t))} lugares</p>` : ''}
    ${e ? `<div class="obp"><div class="cab" style="margin:0"><b>${olh ? 'Procurando olheiros' : 'Em obras'}</b><span class="sm">faltam ${txSem(e.f)}</span></div><div class="obb" role="progressbar" aria-valuenow="${p}" aria-valuemin="0" aria-valuemax="100" aria-label="${o[0]}"><i style="width:${Math.max(4, p)}%"></i></div><p class="sm mu">Nível ${q + 1} ${quandoObra(e)}.</p>${e.f > 2 ? `<div class="li">${b('apressa', `Adiantar 2 semanas ${pcP(P_APRESSA)}`, k, 'mi', saldoP() < P_APRESSA ? 'disabled' : '')}</div>` : ''}</div>`
      : q >= 6 ? '<b>Nível máximo</b>' : `<div class="obf">${b('obra', `${olh ? 'Buscar' : 'Melhorar'} por ${din(custoObra(t, k))} ${pcP(pchObra(t, k))}`, k, 'go', nao ? 'disabled' : '')}<span class="sm">${olh ? 'Busca' : 'Obra'} de ${txSem(prazoObra(t, k))}</span></div>${nao ? `<p class="sm mu">${nao}</p>` : ''}`}</section>`;
  }).join('')}</div>`;
}
function acoesObras() {
  Object.assign(AC, {
    obra(k) { const t = meu(); if (!OBRAS[k]) return; const nao = naoObra(t, k); if (nao) return aviso(nao); const olh = k === 'olh'; pergunta(olh ? 'Buscar novos olheiros' : `Melhorar: ${OBRAS[k][0].toLowerCase()}`, `Custa ${din(custoObra(t, k))} e ${txP(pchObra(t, k))} agora e leva ${txSem(prazoObra(t, k))}. ${olh ? 'Até terminar, não dá para abrir outra busca.' : 'Até terminar, as outras obras esperam.'} Será a ${feitasAno(t) + 1}ª de ${MAX_OBRAS} melhorias desta temporada.`, olh ? 'Começar a busca' : 'Começar a obra', 'obrasim', k); },
    obrasim(k) { const t = meu(), s = OBRAS[k] && prazoObra(t, k); fechaD(); if (!comecaObra(t, k)) return; muda(); aviso(`${k === 'olh' ? 'Busca de olheiros' : OBRAS[k][0]}: pronto em ${txSem(s)}.`); },
  });
}
