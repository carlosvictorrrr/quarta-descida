// Sala do draft: as escolhas acontecem sozinhas, com relógio e revelação, até chegar a sua vez.
const DRV = { on: true, vel: 1, t: 0, fase: 'relogio', ult: null, dur: 0 };
const drAtivo = () => G && !P && G.fase === 'off' && G.et === 'draft' && G.dr && G.dr.k < G.dr.seq.length;
const drMeu = () => drAtivo() && G.dr.seq[G.dr.k].d === G.eu;
const drTempo = f => { const r = G.dr.seq[Math.min(G.dr.k, G.dr.seq.length - 1)].r, x = r === 1 ? [1500, 1500] : r <= 3 ? [750, 850] : [380, 480]; return x[f] / DRV.vel; };
function salaHTML() {
  const d = G.dr, x = d.seq[d.k], meuT = x && x.d === G.eu, t = x && T(x.d), u = DRV.ult && d.f.find(f => f.p === DRV.ult), p = u && Pj(u.p), kt = u && (u.t === G.eu ? kitId(G.eu, uniT().casa) : UNIS[u.t][0]), prox = d.seq.slice(d.k + 1, d.k + 7);
  const minhas = d.seq.map((s, i) => ({ s, i })).filter(z => z.s.d === G.eu && z.i >= d.k), falta = minhas.length ? minhas[0].i - d.k : -1;
  return `<div class="sl1 ${meuT ? 'vez' : ''}" style="--sc:${cor(t.c1)};--so:${sobre(cor(t.c1))}"><div class="slt">${escudo(t, 78)}<div><span>${x.r}ª rodada, escolha ${d.k + 1}</span><h2>${meuT ? 'É a sua vez' : esc(t.no)}</h2><span>${meuT ? 'Escolha um jogador na lista abaixo' : DRV.on ? 'no relógio' : 'em pausa'}</span></div></div>${meuT ? '' : `<div class="rel"><i class="${DRV.on && DRV.fase === 'relogio' ? 'anda' : ''}" style="animation-duration:${DRV.dur || 1}ms"></i></div>`}</div>
  <div class="sl2 ${p ? 'tem' : ''} ${DRV.fase === 'revela' ? 'nova' : ''}" ${p ? `style="--sc:${cor(T(u.t).c1)};--so:${sobre(cor(T(u.t).c1))}"` : ''}>${p ? `<div class="slb">${boneco(kt, p.num || 1, 58)}</div><div><span>Escolha ${u.n}, ${esc(T(u.t).no)}</span><h2>${esc(p.n)}</h2><span>${POS[p.pos].n}${p.fac ? ', ' + esc(p.fac) : ''}</span></div>${escudo(T(u.t), 54)}` : `<p>As escolhas aparecem aqui, uma a uma.</p>`}</div>
  <div class="slp"><div class="prx2"><span class="sm mu">A seguir</span>${prox.map((s, i) => `<span class="${s.d === G.eu ? 'eu' : ''}" title="${esc(T(s.d).no)}">${escudo(T(s.d), 30)}<small>${d.k + 2 + i}</small></span>`).join('')}</div>
  <div class="li">${meuT ? b('dauto', 'Deixar o auxiliar escolher') : `${b('drpausa', DRV.on ? 'Pausar' : 'Continuar', '', DRV.on ? '' : 'go')}${[1, 2, 4].map(v => `<button class="b" data-a="drvel" data-x="${v}" aria-pressed="${DRV.vel === v}">${v}x</button>`).join('')}${falta > 0 ? b('dvez', 'Pular até a minha vez') : ''}`}${b('dfim', 'Simular o draft inteiro')}</div>
  <p class="sm mu">${minhas.length ? (falta > 0 ? `Faltam ${falta} escolha${falta > 1 ? 's' : ''} para a sua vez. ` : '') + 'Suas escolhas: ' + minhas.map(z => 'nº ' + (z.i + 1)).join(', ') : 'Você não tem mais escolhas.'}</p></div>`;
}
function pintaSala() { const s = $('#sala'); if (s && drAtivo()) s.innerHTML = salaHTML(); }
// tira da lista quem saiu e acrescenta em "Escolhas feitas", sem redesenhar a tela toda
function anotaEscolha(f) { const p = Pj(f.p), r = document.querySelector(`tr[data-p="${f.p}"]`), fe = $('#dfeed'); if (r) r.remove(); if (fe) fe.insertAdjacentHTML('afterbegin', linhaEsc(f)); return p; }
const linhaEsc = f => { const p = Pj(f.p); return p ? `<p class="${f.t === G.eu ? 'pt' : ''}">${f.n}. ${tl(f.t, 1)}: ${chip(p.pos)} ${pl(p)}</p>` : ''; };
function ligaDraft() {   // chamado depois de cada desenho da tela
  clearTimeout(DRV.t); if (!drAtivo() || !DRV.on || !$('#sala')) return; if (drMeu()) { DRV.fase = 'relogio'; return; }
  DRV.t = setTimeout(passoSala, DRV.fase === 'revela' ? drTempo(1) : (DRV.dur = drTempo(0)));
}
function passoSala() {
  if (!drAtivo() || !DRV.on || !$('#sala')) return; if ($('#dlg').open || TU || TP || document.hidden) { DRV.t = setTimeout(passoSala, 350); return; }
  if (DRV.fase === 'relogio') { const cheio = !$('#dfeed'); draftPasso(); mexeu(); const f = G.dr.f[G.dr.f.length - 1]; DRV.ult = f.p; DRV.fase = 'revela'; if (!drAtivo()) { DRV.fase = 'relogio'; autosave(); return render(); } if (cheio) { render(); return; } anotaEscolha(f); pintaSala(); if (G.dr.k % 8 === 0) autosave(); DRV.t = setTimeout(passoSala, drTempo(1)); }
  else { DRV.fase = 'relogio'; if (drMeu()) { autosave(); render(); const s = $('#sala'); if (s && s.getBoundingClientRect().top < 0) s.scrollIntoView({ block: 'start', behavior: calmo() ? 'auto' : 'smooth' }); aviso('É a sua vez de escolher.'); return; } DRV.dur = drTempo(0); pintaSala(); DRV.t = setTimeout(passoSala, DRV.dur); }
}
function acoesSala() { Object.assign(AC, { drpausa() { DRV.on = !DRV.on; DRV.fase = 'relogio'; DRV.dur = drTempo(0); pintaSala(); ligaDraft(); }, drvel(x) { DRV.vel = +x; DRV.dur = drTempo(0); pintaSala(); ligaDraft(); } }); }
