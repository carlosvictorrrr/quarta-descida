// Música calma do menu e sons dos botões, criados na hora com Web Audio, sem arquivos.
// ---- música: acordes suaves de piano elétrico, um fundo macio e uma melodia que nunca se repete igual ----
const TEMPO_M = .92, COMP_M = 24, VOLTA_M = COMP_M * 4 * TEMPO_M, ACORDES_M = [[41, [57, 60, 64, 67]], [41, [57, 60, 64, 67]], [40, [55, 59, 62, 64]], [45, [55, 60, 64, 71]], [38, [53, 57, 60, 64]], [38, [53, 57, 60, 65]], [43, [53, 57, 60, 64]], [48, [52, 55, 59, 62]]], ESCALA_M = [67, 69, 72, 74, 76, 79, 81, 84];
let MU = null, liberado = false;   // MU: música tocando. liberado: a pessoa já tocou na página, e o navegador deixa sair som
const volMus = () => Math.max(.0001, SOM.vmus * 1.6);
// escreve a partitura: [tempo, nota, duração, volume, tipo]. 24 compassos, uns 90 segundos, diferente a cada abertura do jogo
function partitura() {
  const L = [], B = TEMPO_M, rn = Math.random, hum = () => (rn() - .5) * .02; let mot = null, p = 3;
  for (let k = 0; k < COMP_M; k++) {
    const t = k * B * 4, [bx, ac] = ACORDES_M[k % 8];
    ac.forEach((m, i) => { L.push([t, m, B * 4 + 1.2, .026, 0], [t + .02 + i * .035 + rn() * .01, m, 3.2, .06 - i * .006, 1]); }); L.push([t, bx, B * 2.6, .13, 2]); if (k % 2) L.push([t + B * 2.5, bx + 7 > 50 ? bx : bx + 7, B * 1.4, .08, 2]);
    ac.slice(1).forEach((m, i) => L.push([t + B * 2.5 + i * .03 + hum(), m, 2, .03, 1]));
    // melodia: um motivo de dois compassos, repetido com pequenas mudanças; descansa um pouco a cada volta
    if (k % 4 === 0 || !mot) mot = [[0, 0], [1.5, 1], [2, 2], [3, 1], [4.5, 0], [6, -1]].filter((_, i) => i === 0 || rn() < .62).map(([q, d]) => [q + (rn() < .2 ? .5 : 0), d + Math.floor(rn() * 3) - 1]);
    if (k % 8 < 6 || rn() < .4) { const parte = k % 2; for (const [q, d] of mot) { if ((q >= 4) !== !!parte) continue; p = cl(p + Math.sign(d) * (rn() < .8 ? 1 : 2), 0, 7); const nt = ESCALA_M[p]; L.push([t + (q % 4) * B + hum(), bx === 40 && nt % 12 === 0 ? nt - 1 : nt, 2.4, .058, 1]); } if (!parte && p > 5) p -= 2; }
  }
  return L;
}
// transforma a partitura em som. Roda numa tarefa separada: não pode usar nada de fora. O fim emenda no começo sozinho
function calculaMusica(L, volta, sr) {
  const n = Math.round(volta * sr), x = new Float32Array(n), T3 = .81;
  // cada tipo: [múltiplo da nota, volume]; o triângulo é aproximado por três senoides
  const tri = (m, v) => [[m, v * T3], [m * 3, -v * T3 / 9], [m * 5, v * T3 / 25]], SOMS = [[...tri(.997, .5), [1.003, .6]], [[1, 1], [2, .2], ...tri(1, .2)], [[1, 1], ...tri(2, .16)]];
  for (const [t, m, dur, v, tp] of L) {
    const f0 = 440 * Math.pow(2, (m - 69) / 12), i0 = Math.round((t + volta) * sr), N = Math.round(dur * sr), env = new Float32Array(N), at = Math.round([1.3, .012, .03][tp] * sr);
    for (let i = 0; i < at && i < N; i++) env[i] = v * i / at;
    if (!tp) { const r = N - Math.round(1.4 * sr); for (let i = at; i < N; i++) env[i] = i < r ? v : v * (N - i) / (N - r); }
    else { const meio = tp === 1 ? Math.round(dur * .35 * sr) : at, a = tp === 1 ? Math.pow(.3, 1 / (meio - at)) : 1, ini = tp === 1 ? v * .3 : v, b = Math.pow(.0001 / ini, 1 / (N - meio)); let e = v; for (let i = at; i < N; i++) { env[i] = e; e *= i < meio ? a : b; } }
    for (const [k, g] of SOMS[tp]) { const w = 2 * Math.PI * f0 * k / sr; if (w > 2.6) continue; const c = 2 * Math.cos(w); let y1 = 0, y2 = -Math.sin(w); for (let i = 0, q = i0 % n; i < N; i++) { x[q] += y1 * env[i] * g; const y = c * y1 - y2; y2 = y1; y1 = y; if (++q === n) q = 0; } }
  }
  // tira o brilho e soma a reverberação de uma sala: quatro ecos e dois difusores. Começa 3 s antes para a emenda já vir com a cauda
  const o = new Float32Array(n), a = 1 - Math.exp(-2 * Math.PI * 3000 / sr), C = [.0297, .0371, .0411, .0437].map(d => ({ b: new Float32Array(Math.round(d * sr)), i: 0, l: 0 })), D = [.005, .0017].map(d => ({ b: new Float32Array(Math.round(d * sr)), i: 0 })), aq = Math.round(3 * sr); let l1 = 0;
  for (let i = -aq; i < n; i++) { const q = i < 0 ? i + n : i; l1 += a * (x[q] - l1); let r = 0; for (const c of C) { const y = c.b[c.i]; c.l += .45 * (y - c.l); c.b[c.i] = l1 + c.l * .84; if (++c.i === c.b.length) c.i = 0; r += y; } for (const d of D) { const y = d.b[d.i], z = r + y * -.6; d.b[d.i] = z; r = y + z * .6; if (++d.i === d.b.length) d.i = 0; } if (i >= 0) o[i] = l1 + r * .11; }
  return o;
}
function assaMusica() {
  const sr = TAXA_P; if (PRONTOS.musica || NAO_DEU.musica) return Promise.resolve(PRONTOS.musica || null); if (FAZENDO.musica) return FAZENDO.musica; if (!AU) return Promise.resolve(null);
  return FAZENDO.musica = new Promise(ok => {
    const L = partitura(), aqui = () => { try { ok(calculaMusica(L, VOLTA_M, sr)); } catch (e) { ok(null); } }; let w;
    try { const u = URL.createObjectURL(new Blob([`${calculaMusica};onmessage=e=>{const o=calculaMusica(...e.data);postMessage(o,[o.buffer])}`], { type: 'text/javascript' })); w = new Worker(u); w.onmessage = e => { ok(e.data); w.terminate(); URL.revokeObjectURL(u); }; w.onerror = e => { e.preventDefault(); w.terminate(); aqui(); }; w.postMessage([L, VOLTA_M, sr]); } catch (e) { aqui(); }
  }).then(d => { delete FAZENDO.musica; if (!d || !AU) { if (!d) NAO_DEU.musica = 1; return null; } const b = AU.c.createBuffer(1, d.length, sr); b.copyToChannel(d, 0); b.volta = VOLTA_M; return PRONTOS.musica = b; });
}
// de onde a música continua ao voltar de uma partida
let posM = 0, adianta = false;   // adianta: os sons da partida já foram pedidos, enquanto a pessoa está no menu
function entraMusica(A, b) {
  const c = A.c, t = c.currentTime + .05, x = tocaPronto(A, b, t, .0001, true, posM % VOLTA_M); x.g.connect(A.m); x.g.gain.setValueAtTime(.0001, t); x.g.gain.linearRampToValueAtTime(volMus(), t + 2.5); return { c, g: x.g, s: x.s, t0: t - posM };
}
const deveTocar = () => SOM.mus && !P && !HL && !SIM && !document.hidden;
function pulsoMusica() {
  if (!deveTocar()) { if (MU) paraMusica(); return; } if (!liberado) return; const A = ligaAudio('mus'); if (!A || A.c.state !== 'running') return;
  if (MU && MU.c === A.c) return; const b = PRONTOS.musica; if (b && b.volta) { MU = entraMusica(A, b); if (!adianta && SOM.on) { adianta = true; setTimeout(() => { assaAmb().then(assaFestas); }, 1500); } } else if (!FAZENDO.musica && !NAO_DEU.musica) assaMusica();
}
function paraMusica() { if (!MU) return; const M = MU, t = M.c.currentTime; MU = null; posM = Math.max(0, t - M.t0); try { M.g.gain.cancelScheduledValues(t); M.g.gain.setTargetAtTime(.0001, t, .35); M.s.stop(t + 2); } catch (e) {} }
// ---- sons dos botões ----
const TOQUES = {
  toque: (A, t) => { X.tom(A, t, 'sine', 560, 430, .09, .42); X.ruido(A, t, 'highpass', 3000, .6, [[.002, .12], [.018, 0]]); }, aba: (A, t) => X.tom(A, t, 'triangle', 640, 720, .08, .36), confirma: (A, t) => { X.tom(A, t, 'triangle', 523, 523, .12, .26); X.tom(A, t + .07, 'triangle', 784, 784, .24, .26); }, fecha: (A, t) => X.tom(A, t, 'sine', 470, 310, .12, .38), liga: (A, t) => X.tom(A, t, 'triangle', 520, 880, .12, .34), desliga: (A, t) => X.tom(A, t, 'triangle', 620, 360, .12, .34),
  premio: (A, t) => [523, 659, 784, 1047, 1319].forEach((f, i) => { X.tom(A, t + i * .1, 'triangle', f, f, i === 4 ? .9 : .28, .3); X.tom(A, t + i * .1, 'sine', f * 2, f * 2, .2, .04); }),
};
// os toques saem mais fortes que o resto da mesa pede, para aparecerem por cima da música
function somUI(k) { if (P && !SOM.on) return; const A = ligaAudio('ui'); if (A && TOQUES[k]) TOQUES[k](A, A.c.currentTime + .005); }
function queToque(e) {
  const t = e.target; if (t.matches('label.ck input')) return t.checked ? 'liga' : 'desliga'; if (t.closest('label.ck')) return ''; const q = t.closest('button,[data-a],summary,a[href],label.b'); if (!q || q.disabled || q.getAttribute('aria-disabled') === 'true') return '';
  if (q.getAttribute('role') === 'switch') return q.getAttribute('aria-checked') === 'true' ? 'desliga' : 'liga'; if (q.matches('.x,[data-a=fecha],[data-a=menu],[data-a=tutfim]')) return 'fecha'; if (q.closest('.nav,.barra,.seg')) return 'aba'; return q.matches('.go') ? 'confirma' : 'toque';
}
// ---- controles ----
const icoMus = on => `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18V6l10-2v11.500"/><circle cx="6.500" cy="18" r="2.500" fill="currentColor"/><circle cx="16.500" cy="15.500" r="2.500" fill="currentColor"/>${on ? '' : '<path d="M3 3l18 18"/>'}</svg>`;
const botaoMus = () => temSom() ? `<button class="bmus" data-a="musliga" aria-pressed="${SOM.mus}" aria-label="${SOM.mus ? 'Desligar a música' : 'Ligar a música'}">${icoMus(SOM.mus)}</button>` : '';
function ligaMus(on) { SOM.mus = on; guardaSom(); pulsoMusica(); document.querySelectorAll('.bmus').forEach(e => { e.outerHTML = botaoMus(); }); }
function acoesMusica() {
  Object.assign(AC, { musliga() { ligaMus(!SOM.mus); aviso(SOM.mus ? 'Música ligada.' : 'Música desligada.'); }, anim(k) { ANI = k; try { localStorage.setItem('qd-anim', k); } catch (e) {} marcaAni(); render(); aviso(`Animações: ${NIV_ANI.find(x => x[0] === k)[1].toLowerCase()}.`); } });
  Object.assign(CH, { musicaon: e => ligaMus(e.checked), uion(e) { SOM.ui = e.checked; guardaSom(); }, musvol(e) { SOM.vmus = +e.value / 100; guardaSom(); if (MU) MU.g.gain.setTargetAtTime(volMus(), MU.c.currentTime, .1); } });
  const solta_ = () => { if (!liberado) { liberado = true; setTimeout(pulsoMusica, 60); } }; for (const n of ['pointerdown', 'keydown']) document.addEventListener(n, solta_, { capture: true, passive: true }); if (window.QDApp) liberado = true;
  document.addEventListener('click', e => { const k = queToque(e); if (k) somUI(k); }, true); setInterval(pulsoMusica, 450); document.addEventListener('visibilitychange', () => setTimeout(pulsoMusica, 80));
}
