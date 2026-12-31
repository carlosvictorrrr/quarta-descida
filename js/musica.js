// Música calma do menu e sons dos botões, criados na hora com Web Audio, sem arquivos.
// ---- música: acordes suaves de piano elétrico, um fundo macio e uma melodia que nunca se repete igual ----
const TEMPO_M = .92, ACORDES_M = [[41, [57, 60, 64, 67]], [41, [57, 60, 64, 67]], [40, [55, 59, 62, 64]], [45, [55, 60, 64, 71]], [38, [53, 57, 60, 64]], [38, [53, 57, 60, 65]], [43, [53, 57, 60, 64]], [48, [52, 55, 59, 62]]], ESCALA_M = [67, 69, 72, 74, 76, 79, 81, 84];
let MU = null, liberado = false;   // MU: música tocando. liberado: a pessoa já tocou na página, e o navegador deixa sair som
const hz = m => 440 * 2 ** ((m - 69) / 12);
function criaMusica(A, t0) {
  const { c } = A, g = c.createGain(), f = c.createBiquadFilter(), r = c.createConvolver(), w = c.createGain(), n = Math.floor(c.sampleRate * 2.2), b_ = c.createBuffer(1, n, c.sampleRate), d = b_.getChannelData(0);
  let q = 0; for (let i = 0; i < n; i++) { q = q * .6 + (Math.random() * 2 - 1) * .4; d[i] = q * (1 - i / n) ** 2.6; } r.buffer = b_; w.gain.value = .5; f.type = 'lowpass'; f.frequency.value = 3400; f.connect(g); f.connect(r); r.connect(w); w.connect(g); g.connect(A.m);
  g.gain.setValueAtTime(.0001, t0); g.gain.linearRampToValueAtTime(volMus(), t0 + 2.5); return { c, g, e: f, t: t0 + .1, k: 0, mot: null, p: 3 };
}
const volMus = () => Math.max(.0001, SOM.vmus * 1.6);
function notaM(M, t, m, dur, v, tipo) {
  const { c, e } = M, f = hz(m), g = c.createGain(), osc = (o, fr, a) => { const s = c.createOscillator(), h = c.createGain(); s.type = o; s.frequency.value = fr; h.gain.value = a; s.connect(h); h.connect(g); s.start(t); s.stop(t + dur + .1); };
  g.gain.setValueAtTime(.0001, t); g.connect(e);
  if (tipo === 'fundo') { g.gain.linearRampToValueAtTime(v, t + 1.3); g.gain.setValueAtTime(v, t + dur - 1.4); g.gain.linearRampToValueAtTime(.0001, t + dur); osc('triangle', f * .997, .5); osc('sine', f * 1.003, .6); }
  else if (tipo === 'baixo') { g.gain.linearRampToValueAtTime(v, t + .03); g.gain.exponentialRampToValueAtTime(.0001, t + dur); osc('sine', f, 1); osc('triangle', f * 2, .16); }
  else { g.gain.linearRampToValueAtTime(v, t + .012); g.gain.exponentialRampToValueAtTime(v * .3, t + dur * .35); g.gain.exponentialRampToValueAtTime(.0001, t + dur); osc('sine', f, 1); osc('sine', f * 2, .2); osc('triangle', f, .2); }
}
function compassoM(M) {
  const t = M.t, B = TEMPO_M, [bx, ac] = ACORDES_M[M.k % 8], rn = Math.random, hum = () => (rn() - .5) * .02;
  ac.forEach((m, i) => { notaM(M, t, m, B * 4 + 1.2, .026, 'fundo'); notaM(M, t + .02 + i * .035 + rn() * .01, m, 3.2, .06 - i * .006, 'piano'); }); notaM(M, t, bx, B * 2.6, .13, 'baixo'); if (M.k % 2) notaM(M, t + B * 2.5, bx + 7 > 50 ? bx : bx + 7, B * 1.4, .08, 'baixo');
  ac.slice(1).forEach((m, i) => notaM(M, t + B * 2.5 + i * .03 + hum(), m, 2, .03, 'piano'));
  // melodia: um motivo de dois compassos, repetido com pequenas mudanças; descansa um pouco a cada volta
  if (M.k % 4 === 0 || !M.mot) M.mot = [[0, 0], [1.5, 1], [2, 2], [3, 1], [4.5, 0], [6, -1]].filter((_, i) => i === 0 || rn() < .62).map(([q, d]) => [q + (rn() < .2 ? .5 : 0), d + Math.floor(rn() * 3) - 1]);
  if (M.k % 8 < 6 || rn() < .4) { const parte = M.k % 2; for (const [q, d] of M.mot) { if ((q >= 4) !== !!parte) continue; M.p = cl(M.p + Math.sign(d) * (rn() < .8 ? 1 : 2), 0, 7); const nt = ESCALA_M[M.p]; notaM(M, t + (q % 4) * B + hum(), bx === 40 && nt % 12 === 0 ? nt - 1 : nt, 2.4, .058, 'piano'); } if (parte === 0 && M.p > 5) M.p -= 2; }
  M.t += B * 4; M.k++;
}
const deveTocar = () => SOM.mus && !P && !HL && !document.hidden;
function pulsoMusica() {
  if (!deveTocar()) { if (MU) paraMusica(); return; } if (!liberado) return; const A = ligaAudio('mus'); if (!A || A.c.state !== 'running') return;
  if (!MU || MU.c !== A.c) MU = criaMusica(A, A.c.currentTime + .05); while (MU.t < A.c.currentTime + 4) { if (MU.t < A.c.currentTime) MU.t = A.c.currentTime + .1; compassoM(MU); }
}
function paraMusica() { if (!MU) return; const M = MU, t = M.c.currentTime; MU = null; try { M.g.gain.cancelScheduledValues(t); M.g.gain.setTargetAtTime(.0001, t, .35); setTimeout(() => M.g.disconnect(), 2200); } catch (e) {} }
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
