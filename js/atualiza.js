// Leva cada atualização (times, estádios, cores e jogadores) para a carreira que já existe.
// Compara a lista que a carreira já recebeu (G.bl) com a lista de agora e aplica só a diferença,
// por isso trocas, evolução e edições feitas dentro da carreira continuam valendo.
const ANO_LISTA = +ELENCOS_DIA.slice(0, 4);
// nomes de estádio que versões antigas do jogo usavam
const ANTIGOS = { HOU: 'NRG Stadium', DEN: 'Empower Field', KC: 'Arrowhead Stadium' };
const chaveJ = x => x.n + '|' + x.pos + '|' + (x.fac || '');   // a universidade separa homônimos
function marcaTexto(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); return (h >>> 0).toString(36) + s.length; }
const timesAgora = () => TIMES.map(x => [x[1], x[2], x[5], x[6], x[7]]);
const versaoBase = () => marcaTexto(JSON.stringify(timesAgora()) + (G.lista === 'reais' ? listaBase() : ''));

// leva o geral até o alvo mexendo nos atributos por igual
function levaGeral(p, alvo) { alvo = cl(alvo, 40, 99); for (let k = 0; k < 30; k++) { const d = alvo - p.o; if (!d) break; p.a = p.a.map(v => cl(v + Math.sign(d) * Math.max(1, Math.round(Math.abs(d) * .6)), 35, 99)); p.o = calcO(p.pos, p.a); } }

function atualizaTimes() {
  const CP = ['ci', 'no', 'c1', 'c2', 'est'], novo = timesAgora(), r = [];
  G.ts.forEach((t, i) => { const velho = G.bt ? G.bt[i] : [1, 2, 5, 6, 7].map(k => TORIG[i][k]); let m = false;
    CP.forEach((k, c) => { if (t[k] === novo[i][c]) return; if (t[k] === velho[c] || (!G.bt && (k === 'est' && t[k] === ANTIGOS[siglaDe(i)] || i === 11 && t[k] === { c1: '#0C2340', c2: '#4B92DB' }[k]))) { t[k] = novo[i][c]; m = true; } }); if (m) r.push(t.no); });
  G.bt = novo; return r;
}

function atualizaJogadores(r) {
  const nova = listaBase(); if (!G.bl) { G.bl = nova; return; } if (G.bl === nova) return;
  const A = lerBase(G.bl).out, B = lerBase(nova).out;
  const jog = new Map(); for (const p of Object.values(G.ps)) if (p.bk) jog.set(p.bk, p);
  // encontra cada jogador nas duas listas, da comparação mais segura para a menos segura
  const pares = [], achados = [chaveJ, x => x.n + '|' + x.pos, x => x.n + '|' + (x.fac || ''), x => x.num === undefined ? null : ['vaga', x.t, x.pos, x.num, x.idade, x.fac].join('|')];
  let va = A, vb = B;
  for (const k of achados) { const m = new Map(), rep = new Set(); for (const x of va) { const c = k(x); if (c) m.has(c) ? rep.add(c) : m.set(c, x); } const ja = new Set(), usados = new Set();
    for (const x of vb) { const c = k(x), v = c && !rep.has(c) && m.get(c); if (v && !usados.has(v)) { usados.add(v); ja.add(x); pares.push([v, x]); } } va = va.filter(x => !usados.has(x)); vb = vb.filter(x => !ja.has(x)); }
  const novos = vb;
  // se a lista toda ficou um ano mais velha, isso é o calendário real, não uma correção
  const dif = pares.map(([v, x]) => x.idade - v.idade).sort((a, b) => a - b), anos = dif.length ? dif[dif.length >> 1] : 0;
  const mesmoAno = G.ano === ANO_LISTA && G.fase !== 'off', mexidos = new Set();
  for (const [v, x] of pares) { const p = jog.get(chaveJ(v)); if (!p) continue; p.bk = chaveJ(x); if (p.ed) continue; let m = false;
    if (x.n !== v.n) { r.nomes.push(`${p.n} agora é ${x.n}`); p.n = x.n; }
    if (x.pos !== v.pos && p.pos === v.pos && p.t !== G.eu) { const o = p.o; p.pos = x.pos; p.a = atribs(x.pos, o); p.o = calcO(x.pos, p.a); if (p.t >= 0) mexidos.add(p.t); m = true; }
    if (x.o !== v.o) { const o = p.o; levaGeral(p, p.o + x.o - v.o); p.pot = Math.max(p.o, p.pot); if (p.o !== o) r.notas.push({ n: p.n, t: p.t, d: p.o - o, o: p.o }); }
    if (x.pot !== undefined && v.pot !== undefined && x.pot !== v.pot) { p.pot = cl(p.pot + x.pot - v.pot, p.o, 99); m = true; }
    if (x.idade - v.idade !== anos) { p.idade = cl(p.idade + x.idade - v.idade - anos, 20, 48); m = true; }
    if (x.fac && x.fac !== v.fac) { p.fac = x.fac; m = true; }
    if (x.num !== undefined && x.num !== v.num && p.t === v.t && x.t === v.t) { p.num = x.num; m = true; }
    if (m) r.dados++;
    if (x.t !== v.t && p.t === v.t) { const de = v.t < 0 ? 'livre' : T(v.t).no, pa = x.t < 0 ? 'livre' : T(x.t).no;
      if (v.t === G.eu || x.t === G.eu || !mesmoAno) { if (v.t === G.eu || x.t === G.eu) r.seus.push(`${x.n} (${de} para ${pa})`); }
      else { [v.t, x.t].forEach(i => i >= 0 && mexidos.add(i)); p.t = x.t; p.lst = 0; if (x.t < 0) p.anos = 0; else { p.anos = Math.max(1, p.anos); if (x.num !== undefined) p.num = x.num; else numera(p); } r.trocas.push(`${x.n}: ${de} para ${pa}`); } } }
  for (const x of novos) { const vai = x.t >= 0 && x.t !== G.eu && mesmoAno, p = novoJog(x.pos, x.o, x.idade, vai ? x.t : -1); veste(p, x); if (vai) mexidos.add(x.t); else p.anos = 0; r.novos.push(`${x.n} (${vai ? T(x.t).no : 'agente livre'})`); }
  mexeu(); mexidos.forEach(i => { completa(i); acertaDep(T(i)); }); G.bl = nova; mexeu();
}

const nada = r => !r.times.length && !r.nomes.length && !r.notas.length && !r.trocas.length && !r.novos.length && !r.dados;
const frase = (n, um, v) => n ? [`${n} ${n > 1 ? v : um}`] : [];
const novoCid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
async function atualizaSave(op = {}) {
  if (!G || P) return false; G.cid = G.cid || novoCid();
  // carreiras de versões antigas não diziam de onde vinham os jogadores
  if (!G.lista) { const m = new Map(lerBase(listaBase()).out.map(x => [chaveJ(x), 1])), L = Object.values(G.ps).filter(p => m.has(chaveJ(p))); if (L.length > 300) { G.lista = 'reais'; L.forEach(p => p.bk = p.bk || chaveJ(p)); G.bl = listaBase(); } }
  if ((G.bem || 0) > (NUV.em || 0) && !pendentes()) return false;   // o site ainda não terminou de publicar
  const vs = versaoBase(); if (G.bv === vs) { if (op.avisa) aviso('Esta carreira já está atualizada.'); return false; }
  const copia = JSON.stringify(G), r = { times: [], nomes: [], notas: [], trocas: [], novos: [], seus: [], dados: 0 };
  try { r.times = atualizaTimes(); if (G.lista === 'reais') atualizaJogadores(r); G.bv = vs; G.bem = NUV.em || 0; }
  catch (e) { console.error(e); G = JSON.parse(copia); mexeu(); aviso('A atualização não pôde ser aplicada. A carreira continua como estava.'); return false; }
  if (nada(r)) { if (r.seus.length) avisaSeus(r); autosave(); if (op.avisa) aviso('Esta carreira já está atualizada.'); return false; }
  await guardaCopia(copia);
  const f = [...frase(r.times.length, 'time', 'times'), ...frase(r.nomes.length, 'nome trocado', 'nomes trocados'), ...frase(r.notas.length, 'nota', 'notas'), ...frase(r.trocas.length, 'transferência', 'transferências'), ...frase(r.novos.length, 'jogador novo', 'jogadores novos'), ...frase(r.dados, 'ficha corrigida', 'fichas corrigidas')].join(', ');
  const meus = r.notas.filter(x => x.t === G.eu), ex = (h, L) => L.length ? ` ${h}: ${L.slice(0, 8).join('; ')}${L.length > 8 ? ` e mais ${L.length - 8}` : ''}.` : '';
  msg('Atualização do jogo', 'Sua carreira foi atualizada', `Recebeu: ${f}.` + ex('Notas do seu elenco', meus.map(x => `${x.n} ${x.d > 0 ? '+' : ''}${x.d} (${x.o})`)) + ex('Nomes', r.nomes) + ex('Transferências', r.trocas) + ex('Novos', r.novos));
  if (r.seus.length) avisaSeus(r); await salva(); aviso(`Carreira atualizada: ${f}.`); return true;
}
function avisaSeus(r) { msg('Atualização do jogo', 'Mudanças reais que não mexem no seu elenco', `Na vida real houve: ${r.seus.slice(0, 12).join('; ')}. Na sua carreira o seu elenco só muda por decisão sua.`); }

// ---- cópia de segurança, uma por espaço ----
async function guardaCopia(txt) { try { await dbOp('readwrite', s => s.put({ q: Date.now(), txt }, 'c' + slotAtual)); } catch (e) { _mem['c' + slotAtual] = { q: Date.now(), txt }; } }
async function leCopia() { try { return await dbOp('readonly', s => s.get('c' + slotAtual)) || _mem['c' + slotAtual]; } catch (e) { return _mem['c' + slotAtual]; } }
async function voltaCopia() {
  const c = await leCopia(); if (!c) return aviso('Não há cópia guardada para este espaço.'); const o = JSON.parse(c.txt);
  if (o.cid !== G.cid) return aviso('A cópia guardada é de outra carreira.');
  G = o; mexeu(); G.bv = versaoBase(); G.bem = NUV.em || 0; fechaD(); await salva(); render(1); aviso('A carreira voltou ao que era antes da última atualização.');
}

// ---- carreira com jogadores inventados ----
function perguntaReais() { dlg('<div><h2>Trazer os elencos da NFL?</h2></div>', `<p>Esta carreira começou com jogadores inventados. Os elencos atuais da NFL podem entrar no lugar deles, posição por posição: o melhor quarterback real de cada time assume a vaga do melhor quarterback de hoje, e assim por diante.</p><p>Nomes, idades, notas e números mudam. Campanha, contratos, escolhas de draft, dinheiro e história continuam iguais. Dá para desfazer em Opções.</p><div class="li">${b('trazreais', 'Trazer elencos reais', '', 'go')}${b('ficainv', 'Continuar com os inventados')}</div>`); }
async function trazReais() {
  G.cid = G.cid || novoCid(); const copia = JSON.stringify(G); await guardaCopia(copia);
  try { const L = lerBase(listaBase()).out; aplicaBase(L);
    const us = new Set(Object.values(G.ps).map(p => p.bk).filter(Boolean)); // agentes livres, também por ordem de nota
    for (const pos of PK) { const l = L.filter(x => x.t < 0 && x.pos === pos && !us.has(chaveJ(x))).sort((a, z) => z.o - a.o), f = Object.values(G.ps).filter(p => p.t === -1 && p.pos === pos && !p.bk).sort((a, z) => z.o - a.o); l.forEach((x, i) => { if (f[i]) veste(f[i], x); }); }
    Object.values(G.ps).forEach(p => { delete p.ed; }); G.lista = 'reais'; G.bl = listaBase(); atualizaTimes(); G.bv = versaoBase(); G.bem = NUV.em || 0; if (meu().auto) ordAuto(meu(), true); else acertaDep(meu()); mexeu();
  } catch (e) { console.error(e); G = JSON.parse(copia); mexeu(); return aviso('Não foi possível trocar os jogadores. A carreira continua como estava.'); }
  msg('Atualização do jogo', 'Os elencos da NFL chegaram à sua carreira', 'Os jogadores inventados deram lugar aos reais. Para desfazer, abra Opções, Atualizações.'); fechaD(); await salva(); render(1); aviso('Elencos da NFL aplicados nesta carreira.');
}

// ---- versão do jogo ----
// o navegador guarda arquivos por alguns minutos: aqui o jogo descobre que saiu versão nova e recarrega
const VERSAO = (document.querySelector('meta[name=versao]') || {}).content || '';
let versaoNova = '';
async function temVersaoNova() {
  if (!VERSAO || naClaude() || location.protocol === 'file:') return false;
  try { const r = await Promise.race([fetch('versao.json?t=' + Date.now(), { cache: 'no-store' }), new Promise((_, n) => setTimeout(n, 4000))]); if (!r.ok) return false; const v = (await r.json()).v; if (typeof v !== 'string' || !/^\w{6,20}$/.test(v) || v === VERSAO) return false; versaoNova = v; return true; } catch (e) { return false; }
}
// devolve true se a página vai recarregar; tenta uma vez só por versão, para nunca entrar em ciclo
async function trocaVersao() { if (!await temVersaoNova()) return false; try { if (sessionStorage.getItem('qd-versao') === versaoNova) return false; sessionStorage.setItem('qd-versao', versaoNova); } catch (e) { return false; } location.reload(); return true; }
function avisaVersao() { if (!versaoNova || $('#nova') || P) return; const d = document.createElement('div'); d.id = 'nova'; d.innerHTML = `<span><b>Tem atualização do jogo.</b> Sua carreira fica salva.</span>${b('versaoja', 'Atualizar', '', 'go')}`; document.body.prepend(d); }

// ---- quando conferir ----
let _conf = 0;
async function abriuCarreira() { garanteRiv(); garanteCoord(); garanteResumo(); if (!G.psem) G.psem = 1 + Math.floor(Math.random() * 1e9); if (G.op.ev === undefined) G.op.ev = true; if (G.op.cal === undefined) G.op.cal = true; if (G.jogos.some(j => j.dt === undefined)) marcaTemporada(); renovaPat(); const m = desOn() ? 0 : await atualizaSave(); render(1); if (!G.lista) perguntaReais(); else if (G.tut && !G.tut.ini) tutCarreira(); return m; }
// procura novidades com a página aberta: ao voltar para a aba e ao terminar uma partida
async function procura(agora) {
  if (!agora && Date.now() - _conf < 60000) return; _conf = Date.now(); if (versaoNova || await temVersaoNova()) avisaVersao(); if (await baixaNuvem()) aplicaNuvem();
  if (G && !P && await atualizaSave({ avisa: agora }) && !$('#dlg').open && $('.topo')) render();
}
addEventListener('visibilitychange', () => { if (!document.hidden) procura(); }, true); addEventListener('focus', () => procura());
setInterval(() => { if (!document.hidden) procura(); }, 90000);   // com a página aberta, confere de tempos em tempos
function cAtualiza() {
  const re = G.lista === 'reais'; return `<section class="p"><h2>Atualizações</h2><p class="mu">Logos, nomes de times e estádios novos entram nesta carreira sozinhos.${re ? ' As mudanças na lista de jogadores também.' : ''}</p>
  ${re || G.att === 0 ? `<label class="ck"><input type="checkbox" data-c="att" ${re ? 'checked' : ''}><span>Receber atualizações de jogadores<small>Nomes, notas, idades e transferências. O seu elenco nunca perde nem ganha jogador sozinho.</small></span></label>` : ''}<div class="li" style="margin-top:8px">${b('procura', 'Procurar atualização agora')}${re || G.att === 0 ? '' : b('perguntareais', 'Trazer os elencos da NFL', '', 'go')}${b('desfazatt', 'Desfazer a última atualização')}</div>${VERSAO ? `<p class="sm mu" style="margin-top:10px">Versão do jogo: ${esc(VERSAO)}${versaoNova ? '. Há uma mais nova' : ''}</p>${versaoNova ? b('versaoja', 'Atualizar', '', 'go') : ''}` : ''}</section>`;
}
function acoesAtualiza() {
  Object.assign(AC, { async versaoja() { if (G) await salva(); try { sessionStorage.removeItem('qd-versao'); } catch (e) {} location.reload(); }, trazreais: trazReais, ficainv() { G.lista = 'inv'; fechaD(); muda(); }, perguntareais: perguntaReais, procura: () => procura(true),
    async desfazatt() { const c = await leCopia(); if (!c) return aviso('Esta carreira ainda não recebeu nenhuma atualização.'); pergunta('Desfazer a última atualização', `A carreira volta exatamente ao que era em ${new Date(c.q).toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' })}. O que você jogou depois disso se perde.`, 'Voltar a carreira', 'desfazattsim'); }, desfazattsim: voltaCopia });
  Object.assign(CH, { async att(e) { if (e.checked) { G.lista = 'reais'; delete G.att; G.bv = 0; await atualizaSave(); } else { G.lista = 'pausa'; G.att = 0; } muda(); } });
}
