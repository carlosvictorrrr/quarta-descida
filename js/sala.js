// Sala do draft: as escolhas acontecem sozinhas, com relógio e revelação, até chegar a sua vez.
const DRV = { on: true, vel: 1, t: 0, fase: 'relogio', ult: null, dur: 0 };
// numa carreira nova o draft espera: a pessoa vê o aviso e começa quando quiser
const drEspera = () => !!(G && G.pre && G.fase === 'off' && G.et === 'draft' && G.dr && !G.dr.ok && !G.dr.k);
const drAtivo = () => G && !P && G.fase === 'off' && G.et === 'draft' && G.dr && G.dr.k < G.dr.seq.length && !drEspera();
const drMeu = () => drAtivo() && G.dr.seq[G.dr.k].d === G.eu && !auxOn('draft');
const drTempo = f => { const r = G.dr.seq[Math.min(G.dr.k, G.dr.seq.length - 1)].r, x = r === 1 ? [1500, 1500] : r <= 3 ? [750, 850] : [380, 480]; return x[f] / DRV.vel; };
function salaHTML() {
  const d = G.dr, x = d.seq[d.k], meuT = x && x.d === G.eu && !auxOn('draft'), t = x && T(x.d), u = DRV.ult && d.f.find(f => f.p === DRV.ult), p = u && Pj(u.p), kt = u && (u.t === G.eu ? kitId(G.eu, uniT().casa) : UNIS[u.t][0]), prox = d.seq.slice(d.k + 1, d.k + 7);
  const minhas = d.seq.map((s, i) => ({ s, i })).filter(z => z.s.d === G.eu && z.i >= d.k), falta = minhas.length ? minhas[0].i - d.k : -1;
  return `<div class="sl1 ${meuT ? 'vez' : ''}" style="--sc:${cor(t.c1)};--so:${sobre(cor(t.c1))}"><div class="slt">${escudo(t, 78)}<div><span>${x.r}ª rodada, escolha ${d.k + 1}</span><h2>${meuT ? 'É a sua vez' : esc(t.no)}</h2><span>${meuT ? 'Escolha um jogador na lista abaixo' : DRV.on ? 'no relógio' : 'em pausa'}</span></div></div>${meuT ? '' : `<div class="rel"><i class="${DRV.on && DRV.fase === 'relogio' ? 'anda' : ''}" style="animation-duration:${DRV.dur || 1}ms"></i></div>`}</div>
  <div class="sl2 ${p ? 'tem' : ''} ${DRV.fase === 'revela' ? 'nova' : ''}" ${p ? `style="--sc:${cor(T(u.t).c1)};--so:${sobre(cor(T(u.t).c1))}"` : ''}>${p ? `<div class="slb">${boneco(kt, p.num || 1, 58)}</div><div><span>Escolha ${u.n}, ${esc(T(u.t).no)}</span><h2>${esc(p.n)}</h2><span>${POS[p.pos].n}${p.fac ? ', ' + esc(p.fac) : ''}</span></div>${escudo(T(u.t), 54)}` : `<p>As escolhas aparecem aqui, uma a uma.</p>`}</div>
  <div class="slp"><div class="prx2"><span class="sm mu">A seguir</span>${prox.map((s, i) => `<span class="${s.d === G.eu ? 'eu' : ''}" title="${esc(T(s.d).no)}">${escudo(T(s.d), 30)}<small>${d.k + 2 + i}</small></span>`).join('')}</div>
  <div class="li">${meuT ? b('dauto', 'Deixar o auxiliar escolher') : `${b('drpausa', DRV.on ? 'Pausar' : 'Continuar', '', DRV.on ? '' : 'go')}${[1, 2, 4].map(v => `<button class="b" data-a="drvel" data-x="${v}" aria-pressed="${DRV.vel === v}">${v}x</button>`).join('')}${falta > 0 ? b('dvez', 'Pular até a minha vez') : ''}`}${b('dfim', 'Simular o draft inteiro')}</div>
  <p class="sm mu">${minhas.length ? (falta > 0 ? `Faltam ${falta} escolha${falta > 1 ? 's' : ''} para a sua vez. ` : '') + 'Suas escolhas: ' + minhas.map(z => 'nº ' + (z.i + 1)).join(', ') : 'Você não tem mais escolhas.'}</p></div>`;
}
function avisoDraft() {
  const t = meu(), m = G.dr.seq.map((s, i) => ({ s, i })).filter(z => z.s.d === G.eu), pr = m[0], nx = PK.map(k => ({ k, q: nec(G.eu, k) })).sort((a, z) => (a.q.b - POS[a.k].m * 2) - (z.q.b - POS[z.k].m * 2)).slice(0, 4), ord = G.dr.seq.slice(0, 8);
  return `<section class="duelo avd">${cena(t, T(ord[0].d), { k: 'limpo' }, 1)}<div class="avt">${escudo(t, 118)}<div><h2>Primeiro vem o draft</h2><p>Antes do primeiro jogo de ${G.ano + 1}, os 32 times se revezam para escolher os calouros que saem da universidade. ${pr ? `O ${esc(t.no)} escolhe em <b>${pr.i + 1}º lugar</b>.` : 'Você trocou todas as suas escolhas.'}</p><div class="li">${b('drcomeca', 'Começar o draft', '', 'go big')}${b('ir', 'Conhecer os calouros', 'draft')}${b('dfim', 'Deixar tudo com o auxiliar')}</div></div></div></section>
  <section class="p"><ol class="psd"><li class="on"><b>Draft</b><span>Sete rodadas. As escolhas passam sozinhas e param na sua vez.</span></li><li><b>Treinos e cortes</b><span>O elenco precisa ficar com 53 jogadores.</span></li><li><b>Semana 1</b><span>Começa a temporada, um dia de cada vez.</span></li></ol></section>
  <div class="g2"><section class="p"><h3>Suas escolhas</h3>${m.length ? `<div class="nums">${m.map(z => `<div><b>${z.i + 1}</b><span>${z.s.r}ª rodada</span></div>`).join('')}</div>` : '<p class="mu">Nenhuma.</p>'}</section><section class="p"><h3>Onde o elenco precisa</h3>${nx.map(z => `<div class="item"><div>${chip(z.k)} ${POS[z.k].n}</div><span>média ${n1(z.q.b)}</span></div>`).join('')}</section><section class="p"><h3>Quem escolhe primeiro</h3>${ord.slice(0, 5).map((s, i) => `<div class="item"><div class="li" style="gap:8px"><b>${i + 1}</b>${escudo(T(s.d), 30)}${tl(s.d)}</div></div>`).join('')}</section></div>`;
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
function acoesSala() { Object.assign(AC, { drcomeca() { if (!drEspera()) return; G.dr.ok = 1; DRV.on = true; DRV.fase = 'relogio'; DRV.ult = null; DRV.dur = drTempo(0); U.v = 'painel'; autosave(); render(1); const s = $('#sala'); if (s && !calmo()) s.animate([{ transform: 'translateY(26px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 380, easing: 'cubic-bezier(.2,.8,.3,1)' }); }, drpausa() { DRV.on = !DRV.on; DRV.fase = 'relogio'; DRV.dur = drTempo(0); pintaSala(); ligaDraft(); }, drvel(x) { DRV.vel = +x; DRV.dur = drTempo(0); pintaSala(); ligaDraft(); } }); }
