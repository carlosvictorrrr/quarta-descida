// Quem comanda o time: aparência, nível na profissão e as três propostas do início de carreira.
const MODOS_C = [['fav', 'Time favorito', 'Comande qualquer uma das 32 franquias desde o primeiro dia.'], ['ini', 'Início de carreira', 'Comece uma carreira realista como treinador iniciante', 'Comece uma carreira realista como treinadora iniciante']];
const FRASE_INI = 'Você recebe três propostas, dos três piores times da liga. Faça um deles crescer e atraia franquias maiores.';
// no início de carreira estas regras valem sempre e não aparecem na tela
const REGRAS_INI = { draft: true, dem: true, les: true, ev: true, semTeto: false };
const regra = k => N.modoC === 'ini' ? REGRAS_INI[k] : N[k];
// tons de pele, sombra, cabelo e nariz; quem tem nome recebe sempre o mesmo
const TONS_T = [['#b9835a', '#a06f49', '#33231a', '#8a5a38'], ['#8d5b3b', '#75492e', '#1d1512', '#613a22'], ['#e2b08a', '#c99570', '#7a4a26', '#a97450'], ['#5f3d2a', '#4c2f1f', '#14100e', '#3d2517'], ['#d9a27a', '#bf8a63', '#8f8f8a', '#9c6a47'], ['#a56f49', '#8b5b39', '#4d4d4a', '#75492c']];
function treinador(gen, c1, c2, w = 90, quem) {
  const tm = TONS_T[quem ? [...quem].reduce((s, x) => (s * 31 + x.charCodeAt(0)) >>> 0, 7) % TONS_T.length : 0], a = cor(c1), z = distCor(c2, c1) > 70 ? cor(c2) : sobre(a), O = 'stroke="#15150f" stroke-width="2.4" stroke-linejoin="round"', f = gen === 'f', pele = tm[0], cab = tm[2];
  return `<svg class="tr" width="${w}" height="${w}" viewBox="0 0 110 110" aria-hidden="true">${f ? `<path d="M30 44c-3 20-6 36-1 46 9 5 14 3 17-2V46zM80 44c3 20 6 36 1 46-9 5-14 3-17-2V46z" fill="${cab}" ${O}/>` : ''}
  <path d="M10 110c1-22 11-30 31-33l14 9 14-9c20 3 30 11 31 33z" fill="${a}" ${O}/><path d="M41 77l14 12 14-12 5 4-19 20-19-20z" fill="${z}" ${O}/><path d="M55 100v10" stroke="#15150f" stroke-width="2.4"/>
  <path d="M46 64h18v15l-9 8-9-8z" fill="${tm[1]}" ${O}/><path d="M33 40c0-18 10-26 22-26s22 8 22 26c0 17-9 30-22 30S33 57 33 40z" fill="${pele}" ${O}/>
  ${f ? `<path d="M33 45c0-6 1-10 4-13l-2 22zM77 45c0-6-1-10-4-13l2 22z" fill="${cab}"/>` : `<path d="M33 38v13l5 2V36zM77 38v13l-5 2V36z" fill="${cab}"/><path d="M36 54c3 12 10 17 19 17s16-5 19-17c-4 4-7 6-10 6-5-3-13-3-18 0-3 0-6-2-10-6z" fill="${cab}" opacity=".5"/>`}
  <circle cx="46.500" cy="45" r="2.300" fill="#15150f"/><circle cx="63.500" cy="45" r="2.300" fill="#15150f"/><path d="M42 39.500q4-2.500 8 0M60 39.500q4-2.500 8 0" fill="none" stroke="${cab}" stroke-width="2.200" stroke-linecap="round"/><path d="M55 46v6h-3" fill="none" stroke="${tm[3]}" stroke-width="1.800" stroke-linecap="round"/><path d="M48 58q7 5 14 0" fill="none" stroke="${f ? '#a8433f' : '#7a3f2c'}" stroke-width="2.600" stroke-linecap="round"/>
  <path d="M31 34C31 14 42 6 55 6s24 8 24 28c-15-5-33-5-48 0z" fill="${a}" ${O}/><path d="M28 35c17-8 37-8 54 0-3 5-12 3-27 3s-24 2-27-3z" fill="${z}" ${O}/>
  <path d="M29 44C24 16 40 3 55 3s31 13 26 41" fill="none" stroke="#15150f" stroke-width="3.600"/><rect x="24" y="40" width="10" height="17" rx="4.500" fill="#2c2c2a" ${O}/><rect x="76" y="40" width="10" height="17" rx="4.500" fill="#2c2c2a" ${O}/><path d="M29 56c1 9 8 12 17 11" fill="none" stroke="#15150f" stroke-width="2.600"/><circle cx="47" cy="66.500" r="3.200" fill="#15150f"/></svg>`;
}

// ---- nível na profissão: decide que franquias procuram a pessoa ----
const NIVEIS = [[0, 'Iniciante', 'Iniciante'], [52, 'Em ascensão', 'Em ascensão'], [64, 'Respeitado', 'Respeitada'], [76, 'Consagrado', 'Consagrada'], [88, 'Lenda', 'Lenda']];
const nivelTec = r => { let k = 0; NIVEIS.forEach((n, i) => { if (r >= n[0]) k = i; }); return k; };
function vEvolucao() {
  const k = G.tec, i = nivelTec(k.rep), px = NIVEIS[i + 1], nm = n => gx(n[1], n[2]), al = G.ts.filter(t => t.i !== G.eu && t.rep <= k.rep + 14).sort((a, b) => b.rep - a.rep);
  const feito = Math.max(-1, ...k.h.map(h => h.nv)), etapas = [['Vencer pelo menos 5 jogos', 0], ['Terminar com campanha positiva', 1], ['Ir aos playoffs', 2], ['Vencer um jogo de playoffs', 3], ['Chegar à final de conferência', 4], ['Vencer o Super Bowl', 6]];
  return `<div class="g2"><section class="p"><div class="evo">${treinador(k.gen, meu().c1, meu().c2, 104)}<div><h3>${esc(k.n)}</h3><p>${nm(NIVEIS[i])}, no ${esc(meu().no)}</p><div class="bar" style="margin:10px 0 6px"><i style="width:${px ? cl((k.rep - NIVEIS[i][0]) / (px[0] - NIVEIS[i][0]) * 100, 2, 100) : 100}%"></i></div><p class="sm mu">Reputação ${Math.round(k.rep)}. ${px ? `Próximo nível, ${nm(px).toLowerCase()}, com ${px[0]}.` : 'Você está no nível mais alto.'}</p></div></div>
  <p style="margin-top:12px">${al.length ? `<b>${al.length} ${al.length > 1 ? 'franquias podem' : 'franquia pode'} procurar você</b> no fim da temporada. As maiores: ${al.slice(0, 4).map(t => tl(t.i)).join(', ')}.` : '<b>Nenhuma outra franquia procura você ainda.</b> Vença mais do que esperam para a sua reputação subir.'}</p></section>
  ${G.modoC === 'ini' ? `<section class="p"><h3>Sua escalada</h3>${etapas.map(([n, v]) => `<div class="et ${feito >= v ? 'ok' : ''}"><i>${feito >= v ? '✓' : ''}</i>${n}</div>`).join('')}</section>` : ''}</div>`;
}

// ---- início de carreira: as três propostas ----
function piores3() {
  const f = N.lista === 'inv' ? TIMES.map(x => x[11]) : (() => { const r = N.lista === 'minha' ? lerBase(N.base).out : lerBase(listaBase()).out; return r.length ? forcasLista(r, true) : TIMES.map(x => x[11]); })();
  return f.map((v, i) => ({ v, i })).sort((a, b) => a.v - b.v || a.i - b.i).slice(0, 3).map(x => x.i);
}
function vPropostas(fr) {
  const L = N.lista === 'reais' ? lerBase(listaBase()).out : []; return `<section class="p"><h2>Suas três propostas</h2><p class="mu">Os três times mais fracos da liga. A diretoria de todos pede 5 vitórias no primeiro ano.</p><div class="prs">${piores3().map((i, k) => {
    const x = TIMES[i], e = L.filter(p => p.t === i).sort((a, b) => b.o - a.o), ped = PK.filter(p => POS[p].u !== 'E').map(p => { const q = e.filter(z => z.pos === p).slice(0, POS[p].st); return { p, m: q.reduce((s, z) => s + z.o, 0) / (q.length || 1) }; }).sort((a, b) => a.m - b.m)[0], esc1 = N.lista === 'reais' ? DRAFT_REAL.split('\n').findIndex(l => l.split(';')[1] === siglaDe(i)) + 1 : 0;
    return `<button class="tm pr" data-a="ntime" data-x="${i}" aria-pressed="${N.t === i}">${grande({ i, ab: x[0], c1: x[5], c2: x[6] }, 58)}<span class="pn"><b>${esc(x[1])} ${esc(x[2])}</b><small>${32 - k}º de 32, força ${fr[i]}</small></span><span class="prx">${e[0] ? `<span>Destaque: ${esc(e[0].n)}, ${e[0].pos} ${e[0].o}</span><span>Ponto fraco: ${POS[ped.p].n.toLowerCase()}</span>` : ''}${esc1 ? `<span>Primeira escolha no draft: nº ${esc1}</span>` : ''}</span></button>`; }).join('')}</div></section>`;
}
