// Melhores momentos: os lances que mais mexeram na chance de vitória, guardados com a partida para rever quando quiser.
let HL = null;   // exibição em andamento: { j, k, campo, vez, auto }
const CAMPOS_L = ['tp', 'tipo', 'j', 'o', 'de', 'para', 'dist', 'desc', 'ar', 'alvo', 'sack', 'td', 'saf', 'int', 'comp', 'ok', 'pat', 'tov', 'downs', 'txt', 'q', 'clk', 'sc'];
function guardaLances(m) {
  const g = m.log, C = []; let w = .5, sc = [0, 0];
  g.forEach((e, i) => {
    const w0 = w, s0 = sc; w = e.wc === undefined ? w : e.wc; sc = e.sc; if (e.tp !== 'jogada' || e.falta || e.tipo === 'fim' || e.j === 'kn' || e.j === 'sp' || (e.tipo === 'kick' && !e.td && !e.tov)) return; const d = Math.abs(w - w0), df = s => Math.sign(s[0] - s[1]); if (e.pat && d < .1) return;
    C.push({ i, w0, w1: w, s0, e, p: d + (e.td ? .07 : 0) + (e.tipo === 'fg' && e.ok && !e.pat ? .02 : 0) + (e.tov ? .05 : 0) + (df(s0) !== df(e.sc) ? .07 : 0) + (e.para - e.de >= 40 ? .04 : 0) });
  });
  const top = [...C].sort((a, b) => b.p - a.p), L = top.slice(0, Math.max(3, Math.min(5, top.filter(x => x.p > .1).length))).sort((a, b) => a.i - b.i); if (!L.length) return null;
  return { n: Campo.prototype.nums(m), L: L.map(x => { const o = {}; for (const k of CAMPOS_L) if (x.e[k] !== undefined && x.e[k] !== null && x.e[k] !== false) o[k] = x.e[k]; o.s0 = x.s0; o.w = [x.w0, x.w1].map(v => Math.round(v * 100)); o.qb = m.un[x.e.o].qb.id === x.e.car ? 1 : 0; o.g = x.e.sc[0] - x.s0[0] ? 0 : x.e.sc[1] - x.s0[1] ? 1 : x.e.tov || x.e.sack || x.e.downs || (x.e.tipo === 'fg' && !x.e.ok) ? 1 - x.e.o : x.e.o; return o; }) };
}
function tituloLance(j, e) {
  const i_ = e.g ? j.a : j.h, t = T(i_).no, d_ = i_ >= 90 ? 'da' : 'do', a = e.s0[e.g] - e.s0[1 - e.g], z = e.sc[e.g] - e.sc[1 - e.g];
  if (z !== a) return a < 0 && z > 0 ? `Virada ${d_} ${t}` : a < 0 && z === 0 ? `${t} empata` : a === 0 && !(e.s0[0] + e.s0[1]) ? `${t} abre o placar` : a === 0 ? `${t} passa à frente` : e.pat ? `${e.tipo === 'fg' ? 'Ponto extra' : 'Conversão de dois pontos'} ${d_} ${t}` : e.td ? `Touchdown ${d_} ${t}` : e.saf ? `Safety ${d_} ${t}` : `Field goal ${d_} ${t}`;
  if (e.pat) return e.tipo === 'fg' ? 'Ponto extra perdido' : 'Conversão de dois pontos falha';
  return e.int || e.tov === 'int' ? `Interceptação ${d_} ${t}` : e.tov ? `${t} recupera o fumble` : e.tipo === 'fg' ? 'Field goal perdido' : e.downs ? `${t} segura na quarta descida` : e.sack ? `Sack ${d_} ${t}` : e.para - e.de >= 20 ? `Grande jogada ${d_} ${t}` : 'Lance decisivo';
}
const temLances = j => !!(j && j.mm && j.mm.L && j.mm.L.length);
const barraW = (j, w) => `<i style="width:${100 - w}%;background:${cor(T(j.a).c1)}"></i><i style="width:3px;background:#ffd21f"></i><i style="flex:1;background:${cor(T(j.h).c1)}"></i>`;
function abreLances(id) {
  const rs = typeof id === 'string' && id.startsWith('r|') ? id.split('|') : null, j = rs ? ((resDe(+rs[1]) || { lan: [] }).lan[+rs[2]] || {}).j : id === 'pb' ? G.pb && G.pb.j : G.jogos[id]; if (!temLances(j)) return aviso('Esta partida não tem lances guardados.'); fechaLances(); const n = j.mm.L.length, H = T(j.h), A = T(j.a);
  dlg(`<div><h2>${rs ? `Lance de ${rs[1]}` : id === 'pb' ? 'Pro Bowl' : 'Melhores momentos'}</h2><span>${esc(A.no)} ${j.as}, ${esc(H.no)} ${j.hs}</span></div>`, `<div class="hl"><div class="hlt" aria-live="polite"><h3 id="hlt"></h3><span id="hlq"></span></div><div class="cv"><canvas id="hlc" role="img" aria-label="Repetição do lance"></canvas></div><div class="ch-v" id="hlw"></div><p class="hlx" id="hlx"></p><div class="hlp">${j.mm.L.map((e, i) => `<button data-a="hlvai" data-x="${i}" aria-label="Lance ${i + 1} de ${n}: ${esc(tituloLance(j, e))}">${i + 1}</button>`).join('')}</div><div class="li" style="justify-content:center"><button class="b" data-a="hlpausa" id="hlb">Pausar</button>${b('hlde', 'Repetir o lance')}${b('hlprox', 'Próximo', '', 'go')}${botaoSom()}</div></div>`, cor(meu().c1));
  const eu = HL = { j, k: 0, vez: 0, auto: true }; eu.campo = new Campo($('#hlc'), H, A, j.cl, id === 'pb' ? KITS_PB : j.kt || kitsPartida(j)); eu.campo.noite = j.hr === 'n'; comecaAmbiente(j.cl, .8); $('#dlg').addEventListener('close', fechaLances, { once: true }); passaLance(0);
}
function fechaLances() { if (!HL) return; HL.campo.fim(); HL = null; $('#dlg').removeEventListener('close', fechaLances); paraAmbiente(); }
async function passaLance(k) {
  const eu = HL; if (!eu) return; const vez = ++eu.vez, L = eu.j.mm.L, e = L[k], vale = () => HL === eu && eu.vez === vez; eu.k = k; eu.fim = false;
  document.querySelectorAll('.hlp button').forEach((x, i) => x.setAttribute('aria-pressed', i === k)); $('#hlt').textContent = tituloLance(eu.j, e); $('#hlq').textContent = `${e.q > 4 ? 'Prorrogação' : e.q + 'º quarto'}, ${e.clk}. ${T(eu.j.a).ab} ${e.s0[1]}, ${T(eu.j.h).ab} ${e.s0[0]}`; $('#hlx').textContent = ''; $('#hlw').innerHTML = barraW(eu.j, e.w[0]); pintaHL();
  const m = { nums: eu.j.mm.n, over: true, pos: e.o, yl: e.para, q: e.q, pts: [{ i: e.g }], un: [{ qb: { id: -1 } }, { qb: { id: -1 } }] }; nivelAmbiente(.5); const ms = semCampo() ? 120 : e.td ? 3300 : 2800; if (!semCampo()) tocaLance(e, ms, e.g, eu.j.h === G.eu ? 0 : 1);
  await eu.campo.anima({ ...e, car: e.qb ? -1 : -2 }, m, ms); if (!vale()) return; $('#hlx').textContent = e.txt; $('#hlw').firstChild.style.width = 100 - e.w[1] + '%'; $('#hlw').title = `Chance de vitória: ${T(eu.j.a).ab} de ${100 - e.w[0]}% para ${100 - e.w[1]}%`; $('#hlq').textContent = `${e.q > 4 ? 'Prorrogação' : e.q + 'º quarto'}, ${e.clk}. ${T(eu.j.a).ab} ${e.sc[1]}, ${T(eu.j.h).ab} ${e.sc[0]}`; nivelAmbiente(.15);
  for (let i = 0; i < 26; i++) { await dorme(100); if (!vale()) return; } while (vale() && !eu.auto) await dorme(150); if (!vale()) return; if (k + 1 < L.length) passaLance(k + 1); else { eu.fim = true; pintaHL(); }
}
function pintaHL() { const x = $('#hlb'); if (x && HL) x.textContent = HL.fim ? 'Ver de novo' : HL.auto ? 'Pausar' : 'Continuar'; const p = document.querySelector('[data-a=hlprox]'); if (p) p.disabled = HL.k >= HL.j.mm.L.length - 1; }
function acoesLances() { Object.assign(AC, { hl: x => abreLances(isNaN(+x) ? x : +x), hlvai: x => { if (HL) passaLance(+x); }, hlde: () => { if (HL) passaLance(HL.k); }, hlprox: () => { if (HL && HL.k + 1 < HL.j.mm.L.length) passaLance(HL.k + 1); }, hlpausa() { if (!HL) return; if (HL.fim) return passaLance(0); HL.auto = !HL.auto; pintaHL(); } }); }
