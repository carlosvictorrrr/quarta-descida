// Personalidade: cada jogador tem um jeito, sorteado por carreira, que muda moral, contrato, treino e vestiário.
// A cor e o desenho ajudam a reconhecer; o nome sempre aparece escrito.
const PERS = {
  lider: ['Líder', '#c98a00', 'Puxa o grupo', 'Como titular, melhora a moral do time toda semana. Se sair, o vestiário sente.', '<path d="M12 3l2.600 5.500 6 .8-4.400 4.200 1.100 6L12 16.600 6.700 19.500l1.100-6L3.400 9.300l6-.8z"/>'],
  leal: ['Leal', '#1f6fd6', 'Veste a camisa', 'Renova por menos e quase não reclama do banco. Não perdoa promessa quebrada.', '<path d="M12 20S4 15 4 9.500A4 4 0 0112 8a4 4 0 018 1.500C20 15 12 20 12 20z"/>'],
  ambicioso: ['Ambicioso', '#7a3fc4', 'Quer ganhar sempre', 'Vitórias e derrotas pesam em dobro. Pede menos para ficar em time que vence, e mais em time que perde.', '<path d="M4 17l5-6 4 3 7-9M15 5h5v5"/>'],
  negociador: ['Negociador', '#1c8a45', 'Conhece o próprio preço', 'Pede cerca de 10% a mais e quase não cede na conversa.', '<path d="M12 3v18M16.500 7.500C16 6 14 5.500 12 5.500c-2.500 0-4.500 1-4.500 3s2 2.800 4.500 3.500 4.500 1.500 4.500 3.500-2 3-4.500 3-4.500-1-5-2.500"/>'],
  intenso: ['Intenso', '#d0451b', 'Tudo no limite', 'A moral sobe e desce muito mais rápido. Cobrança pode acender ou estourar.', '<path d="M12 3c1 4 6 6 6 11a6 6 0 01-12 0c0-2.500 1.500-4 2.500-5 .5 1.500 1.500 2 2 2C10 8 11 5 12 3z"/>'],
  tranquilo: ['Tranquilo', '#2a8c9c', 'Nada abala', 'A moral quase não se mexe, para o bem e para o mal.', '<path d="M3 9c3-3 6 3 9 0s6 3 9 0M3 15c3-3 6 3 9 0s6 3 9 0"/>'],
  trabalhador: ['Trabalhador', '#6b5b45', 'Primeiro a chegar', 'Treina 25% melhor e aceita o banco sem reclamar.', '<path d="M3 12h18M6 7v10M18 7v10M3 9.500v5M21 9.500v5"/>'],
  popular: ['Popular', '#c2307a', 'A torcida ama', 'Como titular, anima a torcida e vende camisa. Se sair, a cidade protesta.', '<path d="M4 8l4-4h8l4 4-3 3v9H7v-9z"/>'],
  decisivo: ['Decisivo', '#a3192b', 'Cresce na hora grande', 'Rende mais nos playoffs. Gosta de ser desafiado.', '<path d="M13 3L5 14h6l-1 7 8-11h-6z"/>'],
};
const PESO_PER = [['trabalhador', 17], ['tranquilo', 16], ['leal', 14], ['ambicioso', 13], ['negociador', 11], ['intenso', 11], ['popular', 7], ['lider', 6], ['decisivo', 5]];
function perDe(p) {
  if (!G.psem) G.psem = 1 + Math.floor(R() * 1e9); let h = (p.id * 2654435761 ^ G.psem) >>> 0; h = Math.imul(h ^ h >>> 15, 2246822519) >>> 0; h = Math.imul(h ^ h >>> 13, 3266489917) >>> 0; let x = ((h ^ h >>> 16) >>> 0) % 100; for (const [k, w] of PESO_PER) { if (x < w) return k; x -= w; } return 'trabalhador';
}
// calouro só mostra o jeito depois de observado
const perVe = p => p.t !== -2 || p.sc > 0;
const titular = p => p.t >= 0 && T(p.t).dep && (T(p.t).dep[p.pos] || []).indexOf(p.id) >= 0 && T(p.t).dep[p.pos].indexOf(p.id) < POS[p.pos].st;
const comPer = (i, k) => elenco(i).filter(p => perDe(p) === k && titular(p) && !(p.inj > 0));

// ---- efeitos no jogo ----
const pedePer = (p, i) => { const k = perDe(p); return k === 'leal' ? (p.t === i ? .9 : 1) : k === 'negociador' ? 1.1 : k === 'ambicioso' ? (pct(T(i)) >= .55 ? .95 : pct(T(i)) < .4 && T(i).v + T(i).d > 3 ? 1.1 : 1) : k === 'popular' ? 1.03 : 1; };
const cedePer = p => ({ leal: .7, negociador: .12 }[perDe(p)] ?? .4);
const treinoPer = p => perDe(p) === 'trabalhador' ? 1.25 : comPer(p.t < 0 ? G.eu : p.t, 'lider').some(l => l.pos === p.pos && l.id !== p.id) ? 1.12 : 1;
// clima do vestiário: titulares pesam o dobro. Vale até 0,7 ponto de força na partida
function vestiario(i = G.eu) { let s = 0, w = 0; for (const p of elenco(i)) { const k = titular(p) ? 2 : 1; s += p.mor * k; w += k; } return w ? Math.round(s / w) : 70; }
const forcaVest = v => cl((v - 70) * .03, -.7, .7);
function forcaPer(i) { return (i === G.eu ? forcaVest(vestiario(i)) : 0) + (G.fase === 'po' ? Math.min(3, comPer(i, 'decisivo').length) * .25 : 0); }
// mudança de moral de uma semana. r: 1 vitória, -1 derrota, 0 sem jogo
function moralSemana(p, r, nl) {
  const k = perDe(p), st = titular(p); let a = p.inj > 0 || p.ir ? 0 : st ? .7 : p.o >= (k === 'ambicioso' ? 70 : 74) ? -2.700 : 0, b = r > 0 ? 1.6 : r < 0 ? -2.1 : 0;
  if (k === 'trabalhador' && !st) a = 0; if (k === 'negociador' && p.exp > 3 && (p.re ? p.re.b : p.sal) < salMerc(p) * .75) a -= .9; if (k === 'ambicioso') b *= 1.8; let d = a + b; if (k === 'intenso') d *= 1.6; if (k === 'tranquilo') d *= .45; if (k === 'leal' && d < 0) d *= .5; if (k !== 'lider') d += nl * .3; return d + (64 - p.mor) * .035;
}
function semanaPers(r) {
  const t = meu(), nl = Math.min(2, comPer(G.eu, 'lider').length), po = Math.min(3, comPer(G.eu, 'popular').length); if (po) { t.tor = cl(t.tor + po * .2, 0, 100); lanca(t, 'Loja e sócios', po * .12); }
  for (const p of elenco(G.eu)) {
    p.mor = cl(p.mor + moralSemana(p, r, nl), 10, 100);
    if (p.prom) { if (titular(p)) { delete p.prom; p.mor = cl(p.mor + 5, 10, 100); msg('Vestiário', `Promessa cumprida com ${p.n}`, `${p.n} virou titular, como você prometeu, e está grato.`); } else if (G.ano > p.prom.a || G.sem >= p.prom.s) { delete p.prom; const x = perDe(p) === 'leal' ? 28 : 18; p.mor = cl(p.mor - x, 10, 100); msg('Vestiário', `${p.n} cobra a promessa`, `Você prometeu mais espaço e ${p.n} continua no banco. A confiança caiu bastante.`, 'vestiario'); } }
    if (p.mor < 32 && !p.rec) { p.rec = 1; msg('Vestiário', `${p.n} está insatisfeito`, `${{ ambicioso: 'Ele quer brigar por títulos', negociador: 'Ele acha que merece um contrato melhor', popular: 'Ele sente falta de protagonismo' }[perDe(p)] || 'Ele quer mais espaço'} e pediu para ser ouvido. Converse, escale, renove ou negocie.`, 'vestiario'); } if (p.mor > 50) p.rec = 0;
  }
}
// quando um jogador deixa o seu time por decisão sua
function saiuPer(p) {
  if (!p || p.t !== G.eu || !(p.id in G.ps)) return; const k = perDe(p); if (k === 'lider' && titular(p)) { elenco(G.eu).forEach(q => { if (q !== p) q.mor = cl(q.mor - 5, 10, 100); }); msg('Vestiário', 'O grupo perdeu um líder', `A saída de ${p.n} caiu mal no vestiário. A moral de todos baixou.`, 'vestiario'); }
  else if (k === 'popular' && p.o >= 70) { meu().tor = cl(meu().tor - 5, 0, 100); msg('Torcida', `A cidade queria ${p.n}`, `Um dos favoritos da torcida foi embora. O humor da arquibancada caiu.`); }
}

// ---- conversa ----
const CONV = {
  elogio: ['Elogiar o trabalho', 'Seguro com quase todos'], cobra: ['Cobrar mais', 'Uns crescem, outros se fecham'], promete: ['Prometer mais espaço', 'Ele precisa ser titular em três semanas'], lidera: ['Pedir que lidere o grupo', 'Só funciona com quem tem perfil'],
};
const convG = () => { const c = G.conv; return c && c.s === G.sem && c.a === G.ano && c.f === G.fase ? c : (G.conv = { s: G.sem, a: G.ano, f: G.fase, ids: [] }); };
const MAX_CONV = 3;
function fazConversa(p, o) {
  const k = perDe(p), c = convG(), mais = n => { p.mor = cl(p.mor + n, 10, 100); return n; }; c.ids.push(p.id); let n, t, x = ''; const boost = () => { (G.jb = G.jb || []).push({ a: .5, d: .5, n: 15 }); return ' O time entra mais ligado no próximo jogo.'; };
  if (o === 'elogio') { n = mais({ popular: 10, ambicioso: 7, intenso: 9, trabalhador: 8, leal: 7, tranquilo: 3, negociador: 3, lider: 5, decisivo: 5 }[k]); t = { negociador: 'Ele agradeceu e disse que vai lembrar disso na renovação.', tranquilo: 'Ele agradeceu com um aceno e voltou ao treino.', popular: 'Saiu sorrindo e postou foto do treino.' }[k] || 'Ele saiu da sala de cabeça erguida.'; }
  if (o === 'cobra') { const boa = { decisivo: .95, ambicioso: .85, trabalhador: .85, lider: .8, leal: .7, tranquilo: .6, intenso: .5, negociador: .35, popular: .2 }[k]; if (R() < boa) { n = mais(k === 'intenso' ? 10 : k === 'tranquilo' ? 2 : 6); t = k === 'decisivo' ? 'Ele gostou do desafio e pediu a bola na hora difícil.' : 'Ele aceitou o desafio e puxou o treino.'; x = boost(); } else { n = mais(k === 'tranquilo' ? -2 : k === 'intenso' ? -13 : -8); t = k === 'popular' ? 'Ele fechou a cara e a história vazou para a imprensa.' : k === 'intenso' ? 'A conversa esquentou e terminou com a porta batendo.' : 'Ele achou injusto e saiu calado.'; } }
  if (o === 'promete') { n = mais(k === 'ambicioso' || k === 'popular' ? 16 : 12); p.prom = { s: G.sem + 3, a: G.ano }; t = `Ele gostou de ouvir e vai cobrar. Espera ser titular até a ${nomeSem(Math.min(22, G.sem + 3)).toLowerCase()}.`; }
  if (o === 'lidera') { if (k === 'lider') { n = mais(6); elenco(G.eu).forEach(q => { if (q !== p) q.mor = cl(q.mor + 3, 10, 100); }); t = 'Ele reuniu o time e falou por dez minutos. Ninguém piscou.'; x = ' Moral do grupo +3.'; } else if (k === 'decisivo' || k === 'leal' || p.idade >= 30) { n = mais(4); elenco(G.eu).forEach(q => { if (q !== p) q.mor = cl(q.mor + 1, 10, 100); }); t = 'Não é de discurso, mas deu o recado.'; x = ' Moral do grupo +1.'; } else { n = mais(-3); t = 'Ele ficou sem jeito. Esse não é o papel dele.'; } }
  return { t: t + x, n };
}
function dConversa(id, r) {
  const p = Pj(id); if (!p || p.t !== G.eu) return; const k = perDe(p), c = convG(), ja = c.ids.includes(id), cheio = c.ids.length >= MAX_CONV, L = Object.keys(CONV).filter(o => (o !== 'promete' || (!titular(p) && !p.prom && G.fase === 'reg' && G.sem <= 15)) && (o !== 'lidera' || G.fase !== 'off'));
  dlg(`<div><h2>Conversa com ${esc(p.n)}</h2><span>${POS[p.pos].n}, ${titular(p) ? 'titular' : 'reserva'}</span></div>`, `<div class="ev"><div class="evf">${boneco(kitId(G.eu, uniT().casa), p.num, 66)}</div><div>${chipPer(p, 1)}<p style="margin-top:8px">${r ? esc(r.t) : esc(falaDe(p))}</p>${r ? `<p><b class="${r.n >= 0 ? 'bom' : 'ruim'}">Moral de ${esc(curto(p.n))} ${r.n > 0 ? '+' : ''}${r.n}.</b></p>` : ''}</div></div><div class="kv"><span>Moral</span>${bar(p.mor)}<b>${Math.round(p.mor)}</b></div>${r || ja || cheio ? `<p class="mu sm">${r ? '' : ja ? 'Vocês já conversaram nesta semana. ' : 'Você já conversou com três jogadores nesta semana. '}${Math.max(0, MAX_CONV - c.ids.length)} conversa${MAX_CONV - c.ids.length === 1 ? '' : 's'} restante${MAX_CONV - c.ids.length === 1 ? '' : 's'} nesta semana.</p><div class="li">${b('jog', 'Ver a ficha', id)}${b('fecha', 'Fechar', '', 'go')}</div>` : `<div class="op">${L.map(o => `<button data-a="convop" data-x="${id}|${o}"><b>${CONV[o][0]}</b><small>${CONV[o][1]}</small></button>`).join('')}</div>`}`, cor(meu().c1));
}
const falaDe = p => p.prom ? 'Ele lembra do que vocês combinaram e está esperando.' : p.mor < 32 ? { ambicioso: 'Ele quer brigar por títulos e acha que o time está longe disso.', negociador: 'Ele acha que ganha pouco e avisa que o mercado está de olho.', popular: 'Ele sente falta de protagonismo e do carinho da torcida.', tranquilo: 'Ele diz que está tudo bem, mas queria jogar mais.', trabalhador: 'Ele se dedica nos treinos e quer ver isso contar.' }[perDe(p)] || 'Ele não está feliz e preferiu dizer isso pessoalmente.' : p.mor < 60 ? 'Ele acha que podia estar melhor, mas segue comprometido.' : { lider: 'Ele diz que o grupo está unido e se oferece para ajudar.', ambicioso: 'Ele gosta do caminho do time e quer mais.', intenso: 'Ele está cheio de energia e quer entrar em campo já.', popular: 'Ele está animado: a camisa dele é a mais vista na arquibancada.', decisivo: 'Ele quer a bola nos jogos grandes.', negociador: 'Está tudo certo, e ele confia que os números vão ajudar na renovação.', leal: 'Ele se sente em casa e diz que você pode contar com ele.' }[perDe(p)] || 'Está tudo bem com ele.';

// ---- tela ----
const icoPer = (k, w = 18) => `<svg width="${w}" height="${w}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${PERS[k][4]}</svg>`;
const chipPer = (p, grande) => { const k = perDe(p), x = PERS[k]; return `<span class="per ${grande ? 'gr' : ''}" style="--pc:${x[1]}" title="${x[0]}: ${x[3]}">${icoPer(k, grande ? 20 : 15)}<span>${x[0]}</span></span>`; };
const icoPerJ = p => { const k = perDe(p); return `<span class="per so" style="--pc:${PERS[k][1]}" role="img" aria-label="${PERS[k][0]}" title="${PERS[k][0]}: ${PERS[k][3]}">${icoPer(k, 14)}</span>`; };
function fichaPer(p) {
  if (!perVe(p)) return '<p class="sm mu">Personalidade: observe o calouro para descobrir.</p>'; const x = PERS[perDe(p)], me = p.t === G.eu;
  return `<div class="fper" style="--pc:${x[1]}">${me ? rosto(p.mor, 46) : `<span class="per so gg" style="--pc:${x[1]}">${icoPer(perDe(p), 28)}</span>`}<div><div class="li" style="gap:8px">${chipPer(p, 1)}<b>${x[2]}</b></div><p class="sm mu" style="margin-top:4px">${x[3]}${p.prom ? ' <b class="med">Espera virar titular, como você prometeu.</b>' : ''}</p></div>${me ? b('conv', 'Conversar', p.id, '') : ''}</div>`;
}
const NIV_VEST = [[82, 'Unido', 'O grupo joga um pelo outro'], [62, 'Bom ambiente', 'Tudo tranquilo no dia a dia'], [52, 'Dividido', 'Há reclamações pelos cantos'], [40, 'Tenso', 'O clima atrapalha em campo'], [0, 'Rachado', 'O time joga desunido']];
function vVest() {
  const E = elenco(G.eu), v = vestiario(), n = NIV_VEST.find(x => v >= x[0]), f = forcaVest(v), c = convG(), rest = Math.max(0, MAX_CONV - c.ids.length), ruins = E.filter(p => p.mor < 50 || p.prom).sort((a, z) => a.mor - z.mor).slice(0, 8), chave = E.filter(p => ['lider', 'popular', 'decisivo'].includes(perDe(p))).sort((a, z) => titular(z) - titular(a) || z.o - a.o).slice(0, 8), linha = p => `<div class="item"><div>${chip(p.pos)} ${pl(p)} ${chipPer(p)}<div class="sm mu">${titular(p) ? 'Titular' : 'Reserva'}, geral ${p.o}, moral ${Math.round(p.mor)}${p.prom ? ', cobra a promessa' : ''}</div></div>${c.ids.includes(p.id) ? '<span class="sm mu">Já conversou</span>' : b('conv', 'Conversar', p.id, 'mi', rest ? '' : 'disabled')}</div>`, sinal_ = Math.round(f * 10) / 10;
  return `<div class="g21"><div class="col"><section class="p"><div class="sat" style="margin:0;--ci:${COR_ING[NIV_VEST.indexOf(n)]}">${rosto([92, 70, 50, 32, 12][NIV_VEST.indexOf(n)])}<div><div class="satn"><b>${n[1]}</b><span>${v}%</span></div><div class="bar" role="img" aria-label="Clima do vestiário: ${v} de 100"><i style="width:${v}%"></i></div><p class="sm mu">${n[2]}. ${sinal_ ? `Na partida, força ${sinal_ > 0 ? '+' : ''}${n1(sinal_)}.` : 'Sem efeito na partida.'}</p></div></div></section>
  <section class="p"><div class="cab"><h3>Precisam de atenção</h3><span class="sm mu">${rest} de ${MAX_CONV} conversas nesta semana, ${!rest ? 'limite atingido' : c.ids.length ? `a próxima custa ${pcP(1)}` : 'a primeira é grátis'}</span></div>${ruins.map(linha).join('') || '<p class="mu">Ninguém insatisfeito. Bom trabalho.</p>'}</section><section class="p"><h3>Peças do grupo</h3><p class="sm mu">Líderes, ídolos e jogadores decisivos fazem mais efeito como titulares.</p>${chave.map(linha).join('') || '<p class="mu">Nenhum no elenco.</p>'}</section></div>
  <section class="p"><h3>Jeitos do elenco</h3>${Object.keys(PERS).map(k => [k, E.filter(p => perDe(p) === k).length]).sort((a, z) => z[1] - a[1]).map(([k, q]) => `<div class="item"><div><span class="per" style="--pc:${PERS[k][1]}">${icoPer(k, 15)}<span>${PERS[k][0]}</span></span><div class="sm mu" style="margin-top:3px">${PERS[k][3]}</div></div><b>${q}</b></div>`).join('')}</section></div>`;
}
function acoesPers() { Object.assign(AC, { conv: x => dConversa(+x), convop(x) { const [id, o] = x.split('|'), p = Pj(+id), c = convG(); if (!p || p.t !== G.eu || !CONV[o] || c.ids.includes(p.id) || c.ids.length >= MAX_CONV) return; if (!gastaP(pchConv(), `Conversa com ${p.n}`)) return aviso(faltaP(1)); const r = fazConversa(p, o); mexeu(); muda(); dConversa(p.id, r); } }); }
