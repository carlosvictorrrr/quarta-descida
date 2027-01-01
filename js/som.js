// Som da partida, criado na hora com Web Audio: nenhum arquivo para baixar. O estádio torce para o mandante.
let SOM = { on: true, ui: true, mus: true, vol: .7, vmus: .5, vib: true }, AU = null;
try { SOM = { ...SOM, ...JSON.parse(localStorage.getItem('qd-som') || '{}') }; } catch (e) {}
const guardaSom = () => { try { localStorage.setItem('qd-som', JSON.stringify(SOM)); } catch (e) {} };
const temSom = () => typeof (window.AudioContext || window.webkitAudioContext) === 'function';
const vibra = p => { if (SOM.vib && navigator.vibrate) try { navigator.vibrate(p); } catch (e) {} };

// mesa de som: tudo passa por um volume e um compressor, para nada estourar
function mesa(c) {
  const m = c.createGain(), k = c.createDynamicsCompressor(); m.gain.value = SOM.vol; k.threshold.value = -12; k.ratio.value = 6; k.attack.value = .004; k.release.value = .22; const z = c.createDynamicsCompressor(); z.threshold.value = -7; z.knee.value = 0; z.ratio.value = 20; z.attack.value = .001; z.release.value = .08; const g = c.createGain(); g.gain.value = .72; m.connect(k); k.connect(z); z.connect(g); g.connect(c.destination);
  const n = c.sampleRate * 3, bf = c.createBuffer(1, n, c.sampleRate), d = bf.getChannelData(0); let a = 0, b = 0, e = 0; for (let i = 0; i < n; i++) { const w = Math.random() * 2 - 1; a = .997 * a + .03 * w; b = .963 * b + .08 * w; e = .57 * e + .3 * w; d[i] = (a * 2.2 + b * 1.4 + e + w * .12) * .5; } for (let i = 0; i < 2000; i++) { const u = i / 2000; d[i] = d[i] * u + d[n - 2000 + i] * (1 - u); }
  return { c, m, bf, amb: null };
}
// ---- sons prontos ----
// Calcular tudo ao vivo pesa demais num celular e o som picota. O que é longo ou cheio de camadas é calculado uma vez, fora do tempo real, e depois só toca.
const TAXA_P = 24000, PRONTOS = {}, FAZENDO = {}, NAO_DEU = {};
function assa(nome, dur, f) {
  if (PRONTOS[nome] || NAO_DEU[nome]) return Promise.resolve(PRONTOS[nome] || null); if (FAZENDO[nome]) return FAZENDO[nome]; if (!AU || typeof OfflineAudioContext !== 'function') return Promise.resolve(null);
  return FAZENDO[nome] = (async () => { try { const c = new OfflineAudioContext(1, Math.ceil(TAXA_P * dur), TAXA_P), m = c.createGain(); m.connect(c.destination); f({ c, m, bf: AU.bf, amb: null }); return PRONTOS[nome] = await c.startRendering(); } catch (e) { NAO_DEU[nome] = 1; console.warn('Som:', nome, e.message); return null; } finally { delete FAZENDO[nome]; } })();
}
// emenda o fim no começo, para o laço não dar estalo. soma: a cauda continua por cima (música); senão, uma parte entra enquanto a outra sai (ruído)
function emLaco(b, volta, soma) {
  const n = Math.round(volta * b.sampleRate), d = b.getChannelData(0), x = d.length - n; for (let i = 0; i < x; i++) { const u = i / x; d[i] = soma ? d[i] + d[n + i] : d[i] * Math.sqrt(u) + d[n + i] * Math.sqrt(1 - u); } b.volta = volta; return b;
}
function tocaPronto(A, b, t, v = 1, laco, de = 0) { const s = A.c.createBufferSource(), g = A.c.createGain(); s.buffer = b; g.gain.value = v; s.connect(g); if (laco) { s.loop = true; s.loopEnd = b.volta; } s.start(t, de); return { s, g }; }
// comemorações que se repetem muito: nome, duração, como calcular
const FESTAS = { tdc1: [7.2, A => { X.buzina(A, .15); X.comemora(A, 0, 1, 5.6, true); }], tdc2: [7.2, A => { X.buzina(A, .15); X.comemora(A, 0, 1, 5.6, true); }], tdf1: [6.4, A => X.comemora(A, 0, .9, 5.6, false)], tdf2: [6.4, A => X.comemora(A, 0, .9, 5.6, false)], fgc: [6.4, A => X.comemora(A, 0, .62, 3.8, true)], fgf: [5.4, A => X.comemora(A, 0, .62, 3.8, false)], pat: [2.4, A => X.comemora(A, 0, .32, 1.8, true)], f2: [2.2, A => X.festa(A, 0, .2, 1.7)], f5: [3.4, A => X.festa(A, 0, .5, 2.9)], f9: [5, A => X.festa(A, 0, .95, 4.4)] };
async function assaFestas() { for (const k in FESTAS) { if (!AU) return; await assa(k, ...FESTAS[k]); await new Promise(r => setTimeout(r, 30)); } }
// toca a versão pronta quando existe; A.vivo marca a mesa de verdade, e não a de cálculo
function solta_p(A, t, k, v = 1) { const b = A.vivo && PRONTOS[k]; if (!b) return false; tocaPronto(A, b, Math.max(t, A.c.currentTime), v).g.connect(A.m); return true; }
const X = {
  // ruído filtrado com envelope: [tempo, volume] em segundos a partir de t
  ruido(A, t, tipo, f, q, env, f2) { const { c } = A, s = c.createBufferSource(), l = c.createBiquadFilter(), g = c.createGain(), fim = env[env.length - 1][0]; s.buffer = A.bf; s.loop = true; l.type = tipo; l.Q.value = q; l.frequency.setValueAtTime(f, t); if (f2) l.frequency.linearRampToValueAtTime(f2, t + fim); g.gain.setValueAtTime(.0001, t); for (const [x, v] of env) g.gain.linearRampToValueAtTime(Math.max(.0001, v), t + x); s.connect(l); l.connect(g); g.connect(A.m); s.start(t, Math.random() * 2); s.stop(t + fim + .05); },
  tom(A, t, onda, f, f2, dur, v, atq = .005) { const { c } = A, o = c.createOscillator(), g = c.createGain(); o.type = onda; o.frequency.setValueAtTime(f, t); if (f2 !== f) o.frequency.exponentialRampToValueAtTime(f2, t + dur); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v, t + atq); g.gain.exponentialRampToValueAtTime(.0001, t + dur); o.connect(g); g.connect(A.m); o.start(t); o.stop(t + dur + .03); },
  apito(A, t, v = .16) { const { c } = A; for (const f of [2350, 2820]) { const o = c.createOscillator(), g = c.createGain(), l = c.createOscillator(), lg = c.createGain(); o.frequency.value = f; l.frequency.value = 38; lg.gain.value = 70; l.connect(lg); lg.connect(o.frequency); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v * .5, t + .015); g.gain.setValueAtTime(v * .5, t + .2); g.gain.linearRampToValueAtTime(.0001, t + .27); o.connect(g); g.connect(A.m); o.start(t); l.start(t); o.stop(t + .3); l.stop(t + .3); } X.ruido(A, t, 'bandpass', 2600, 3, [[.015, v * .5], [.2, v * .4], [.27, 0]]); },
  pancada(A, t, v = .5) { X.ruido(A, t, 'lowpass', 900, .6, [[.006, v], [.05, v * .4], [.16, 0]], 200); X.tom(A, t, 'sine', 120, 45, .18, v * .9); X.ruido(A, t, 'bandpass', 2300, 1, [[.004, v * .28], [.05, 0]]); },
  chute(A, t, v = .55) { X.tom(A, t, 'sine', 190, 55, .13, v); X.ruido(A, t, 'bandpass', 1200, .8, [[.004, v * .5], [.05, 0]]); },
  estalo(A, t, v = .14) { X.ruido(A, t, 'bandpass', 1500, 1.2, [[.004, v], [.04, 0]]); },
  trave(A, t) { [[520, .2], [1310, .13], [2170, .07]].forEach(([f, v]) => X.tom(A, t, 'sine', f, f * .995, .9, v)); },
  // festa: n de 0 a 1, cresce e some, com palmas e assobios
  festa(A, t, n, dur) { const fk = n < .33 ? ['f2', .2] : n < .75 ? ['f5', .5] : ['f9', .95]; if (solta_p(A, t, fk[0], (.5 + n * 2) / (.5 + fk[1] * 2))) return; const v = .5 + n * 2; X.ruido(A, t, 'bandpass', 620, .7, [[.18, v * .8], [dur * .5, v], [dur, 0]], 820); X.ruido(A, t, 'bandpass', 1350, .9, [[.22, v * .7], [dur * .45, v * .75], [dur, 0]], 1050); X.ruido(A, t + .05, 'highpass', 3200, .5, [[.3, v * .06], [dur * .7, v * .05], [dur, 0]]); for (let i = 0; i < n * 7; i++) { const q = t + .3 + Math.random() * dur * .6, f = 1700 + Math.random() * 1100; X.tom(A, q, 'sine', f, f * (1.12 + Math.random() * .3), .22 + Math.random() * .25, .022 + n * .016, .05); } for (let i = 0; i < n * 40; i++) X.ruido(A, t + .4 + Math.random() * dur * .75, 'bandpass', 1100 + Math.random() * 900, 2, [[.003, .1], [.03, 0]]); },
  lamento(A, t, n = .6) { const v = .35 + n * .75; X.ruido(A, t, 'bandpass', 780, 1.3, [[.12, v], [.5, v * .8], [1.5, 0]], 330); X.ruido(A, t, 'bandpass', 420, 1.2, [[.15, v * .8], [.7, v * .6], [1.7, 0]], 240); },
  vaia(A, t, n = .6) { const { c } = A, l = c.createBiquadFilter(), g = c.createGain(); l.type = 'lowpass'; l.frequency.value = 520; g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(.1 + n * .12, t + .35); g.gain.setValueAtTime(.1 + n * .12, t + 1.3); g.gain.linearRampToValueAtTime(.0001, t + 2.3); l.connect(g); g.connect(A.m); for (let i = 0; i < 9; i++) { const o = c.createOscillator(), f = 135 + Math.random() * 95, a = c.createGain(); a.gain.value = .3; o.type = 'sawtooth'; o.frequency.setValueAtTime(f, t); o.frequency.linearRampToValueAtTime(f * .9, t + 2.3); o.connect(a); a.connect(l); o.start(t + Math.random() * .2); o.stop(t + 2.4); } X.ruido(A, t, 'bandpass', 380, 1, [[.3, .2 + n * .5], [1.3, .2 + n * .45], [2.3, 0]]); },
  // vozes gritando juntas, por baixo do ruído da torcida
  vozes(A, t, n, dur) { const { c } = A, g = c.createGain(), fs = [[640, 2.2, 1], [1150, 3, .6]].map(([f, q, v]) => { const l = c.createBiquadFilter(), h = c.createGain(); l.type = 'bandpass'; l.frequency.value = f; l.Q.value = q; h.gain.value = v; l.connect(h); h.connect(g); return l; }); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(.34 * n, t + .25); g.gain.setValueAtTime(.34 * n, t + dur * .45); g.gain.linearRampToValueAtTime(.0001, t + dur); g.connect(A.m); for (let i = 0; i < 12; i++) { const o = c.createOscillator(), f = 170 + Math.random() * 230, a = c.createGain(), i0 = t + Math.random() * .25; a.gain.value = .16; o.type = 'sawtooth'; o.frequency.setValueAtTime(f * .85, i0); o.frequency.linearRampToValueAtTime(f * 1.12, i0 + .5); o.frequency.linearRampToValueAtTime(f * .95, t + dur); o.connect(a); fs.forEach(l => a.connect(l)); o.start(i0); o.stop(t + dur + .05); } },
  // bumbo e palmas no ritmo: tum, tum, pá
  batuque(A, t, n, voltas) { for (let v = 0; v < voltas; v++) { const q = t + v * 1.08; for (const d of [0, .27]) X.tom(A, q + d, 'sine', 130, 52, .2, .5 * n, .004); for (let i = 0; i < 9; i++) X.ruido(A, q + .54 + Math.random() * .035, 'bandpass', 1000 + Math.random() * 1100, 1.6, [[.003, .34 * n], [.05, 0]]); } },
  // a sua torcida depois de um ponto do seu time, em casa ou na arquibancada de visitante
  comemora(A, t, n, dur, casa) { if (solta_p(A, t, n > .85 ? (casa ? 'tdc' : 'tdf') + (Math.random() < .5 ? 1 : 2) : n > .5 ? casa ? 'fgc' : 'fgf' : 'pat')) return; X.festa(A, t, n, dur); X.vozes(A, t + .05, n, dur * .8); if (n > .6) X.batuque(A, t + 1.7, n * (casa ? 1 : .85), casa ? 4 : 3); },
  // buzina do estádio no touchdown do mandante
  buzina(A, t) { const { c } = A, l = c.createBiquadFilter(), g = c.createGain(); l.type = 'lowpass'; l.frequency.value = 1500; g.gain.setValueAtTime(.0001, t); for (const [i, d] of [[0, .32], [.4, 1.15]]) { g.gain.linearRampToValueAtTime(.2, t + i + .03); g.gain.setValueAtTime(.2, t + i + d - .06); g.gain.linearRampToValueAtTime(.0001, t + i + d); } l.connect(g); g.connect(A.m); for (const f of [147, 185, 220, 294]) for (const k of [.997, 1.003]) { const o = c.createOscillator(), a = c.createGain(); a.gain.value = .17; o.type = 'sawtooth'; o.frequency.value = f * k; o.connect(a); a.connect(l); o.start(t); o.stop(t + 1.65); } },
  fanfarra(A, t) { [[0, 392], [.14, 392], [.28, 392], [.42, 523], [.78, 466], [.96, 523], [1.14, 659]].forEach(([d, f], i) => { const u = i === 6 ? 1 : .24; X.tom(A, t + d, 'triangle', f, f, u, .2, .012); X.tom(A, t + d, 'sawtooth', f / 2, f / 2, u, .05, .012); }); },
  sino(A, t, f = 880) { X.tom(A, t, 'sine', f, f, .5, .15); X.tom(A, t + .09, 'sine', f * 1.5, f * 1.5, .6, .12); },
  trovao(A, t) { X.ruido(A, t, 'lowpass', 260, .5, [[.05, .6], [.4, .35], [.9, .45], [2.8, 0]], 70); },
};
// k: qual som pede passagem: 'on' (partida), 'ui' (botões) ou 'mus' (música)
function ligaAudio(k = 'on') {
  if (!SOM[k] || !temSom()) return null; if (!AU) { try { AU = mesa(new (window.AudioContext || window.webkitAudioContext)({ latencyHint: matchMedia('(pointer:coarse)').matches ? .09 : 'interactive' })); AU.vivo = true; } catch (e) { return null; } } if (AU.c.state === 'suspended' && !document.hidden) AU.c.resume().catch(() => {}); return AU;
}
// murmúrio do estádio, com chuva ou vento quando há: 15 segundos calculados uma vez e repetidos sem emenda
const VOLTA_A = 15, nomeAmb = cl_ => 'amb' + (cl_.chuva ? 'c' : '') + (cl_.vento ? 'v' : '');
function montaAmb(A, cl_) {
  const { c } = A, liga = (tipo, f, q, v, lfo, prof) => { const s = c.createBufferSource(), l = c.createBiquadFilter(), a = c.createGain(), o = c.createOscillator(), d = c.createGain(); s.buffer = A.bf; s.loop = true; l.type = tipo; l.frequency.value = f; l.Q.value = q; a.gain.value = v; s.connect(l); l.connect(a); a.connect(A.m); s.start(0, Math.random() * 2.5); o.frequency.value = lfo; d.gain.value = v * prof; o.connect(d); d.connect(a.gain); o.start(); };
  liga('bandpass', 480, .7, .55, .11, .3); liga('bandpass', 900, .9, .36, .17, .35); liga('bandpass', 1700, 1, .14, .07, .5); if (cl_.chuva) liga('highpass', 2600, .4, 1.1, .05, .2); if (cl_.vento) liga('bandpass', 420, 2.200, 1.2, .13, .8);
}
const assaAmb = (cl_ = {}) => { const k = nomeAmb(cl_); return assa(k, VOLTA_A + 2, A => montaAmb(A, cl_)).then(b => b && !b.volta ? emLaco(b, VOLTA_A) : b); };
function comecaAmbiente(cl_ = {}, cheio = .8) {
  const A = ligaAudio(); if (!A || A.amb) return; const g = A.c.createGain(), eu = A.amb = { g, L: [], base: .1 + .16 * cheio, cl: cl_ }; g.gain.value = .0001; g.connect(A.m); nivelAmbiente(0);
  const entra = b => { if (!b || A.amb !== eu) return; const x = tocaPronto(A, b, A.c.currentTime + .02, 1, true, Math.random() * VOLTA_A); x.g.connect(g); eu.L.push(x.s); }, b = PRONTOS[nomeAmb(cl_)]; if (b && b.volta) entra(b); else assaAmb(cl_).then(entra); if (A.vivo) assaFestas();
}
// tensão de 0 a 1: terceira e quarta descida do adversário, fim de jogo apertado
function nivelAmbiente(x) { if (AU && AU.amb) { const g = AU.amb.g.gain, t = AU.c.currentTime; g.cancelScheduledValues(t); g.setTargetAtTime(AU.amb.base * (1 + x * 2.2), t, .5); } }
function paraAmbiente() { if (!AU || !AU.amb) return; const { g, L } = AU.amb, t = AU.c.currentTime; AU.amb = null; g.gain.cancelScheduledValues(t); g.gain.setTargetAtTime(.0001, t, .25); L.forEach(o => { try { o.stop(t + 1.5); } catch (e) {} }); }
const tensao = m => { if (m.over || m.fase !== 'jogo') return .1; const fim = m.q >= 4 && Math.abs(m.sc[0] - m.sc[1]) <= 8 ? .35 : 0; return cl((m.pos === 1 ? (m.down >= 3 ? .65 : .2) : m.yl >= 80 ? .3 : .05) + fim, 0, 1); };

// o som de um lance, no mesmo ritmo da animação. i = 0 mandante; qt = quem saiu ganhando; eu = lado do seu time
function somLance(A, e, ms, qt, eu, t0) {
  const t = u => t0 + ms / 1000 * u, rapido = ms < 700, tp = e.tipo, bom = qt === 0;
  if (e.falta || tp === 'fim') { if (!rapido) X.apito(A, t(.4), .2); return; }
  if (!rapido) {
    if (tp === 'kick' || tp === 'punt' || tp === 'fg') { X.chute(A, t(.22)); if (tp !== 'fg') { X.pancada(A, t(.98), .28); X.apito(A, t(1.05), .1); } }
    else { X.estalo(A, t(.12)); if (e.sack) X.pancada(A, t(.84), .65); else if (tp === 'corrida') { X.pancada(A, t(.36), .2); if (!e.td) X.pancada(A, t(.93), .38); } else if (e.comp) { X.estalo(A, t(.62), .2); if (!e.td) X.pancada(A, t(.93), .36); } else if (!e.int) X.estalo(A, t(.64), .1); if (e.tov === 'fum') X.pancada(A, t(.92), .6); X.apito(A, t(e.td ? .99 : 1.02), e.td ? .16 : .11); }
  }
  const f = t(1), y = e.o === 1 ? e.de - e.para : e.para - e.de;
  // ponto do seu time: a torcida dele sempre comemora, também fora de casa
  const meuP = eu !== undefined && qt === eu, dele = eu !== undefined && qt !== eu && bom;
  if (meuP && e.td) { if (bom && !(A.vivo && PRONTOS.tdc1 && PRONTOS.tdc2)) X.buzina(A, f + .15); X.comemora(A, f, bom ? 1 : .9, 5.6, bom); }
  else if (meuP && tp === 'fg' && !e.pat && e.ok) X.comemora(A, t(.78), .62, 3.8, bom);
  else if (meuP && e.pat && e.ok !== false) X.comemora(A, t(.85), .32, 1.8, bom);
  else if (meuP && e.saf) X.comemora(A, f, .8, 4, bom);
  else if (dele && e.td) { X.festa(A, f, .55, 3); X.lamento(A, f + .1, .5); }
  else if (e.td) { if (bom) { X.buzina(A, f + .15); X.festa(A, f, 1, 4.5); } else { X.lamento(A, f, .9); X.festa(A, f + .5, .12, 2.2); } }
  else if (tp === 'fg' && !e.pat) { if (e.ok) bom ? X.festa(A, t(.78), .45, 2.8) : X.lamento(A, t(.8), .5); else { X.trave(A, t(.75)); bom ? X.festa(A, t(.85), .7, 2.8) : X.lamento(A, t(.85), .8); } }
  else if (e.pat && !e.ok) { if (tp === 'fg') X.trave(A, t(.75)); if (meuP) X.comemora(A, t(.85), .32, 1.8, bom); else X.lamento(A, t(.85), .6); }
  else if (e.pat) { if (e.ok !== false && qt === 0) X.festa(A, t(.85), .2, 1.4); }
  else if (e.saf || e.tov || e.downs) bom ? X.festa(A, e.int ? t(.62) : f, .62, 3.2) : X.lamento(A, e.int ? t(.62) : f, .85);
  else if (e.sack) bom ? X.festa(A, t(.88), .28, 2) : X.lamento(A, t(.88), .5);
  else if (!rapido && tp !== 'kick' && tp !== 'punt') { const g = e.para - e.de, r = g >= 15 ? Math.min(.6, .25 + g / 100) : g >= e.dist ? .16 : 0; if (r) e.o === 0 ? X.festa(A, t(.7), r, 1.5 + r) : g >= 15 && X.lamento(A, t(.75), r * .7); }
  if (eu !== undefined && !rapido) { const p = e.td ? (qt === eu ? [90, 50, 90, 50, 220] : [260]) : e.tov || e.saf ? (qt === eu ? [70, 40, 120] : [200]) : e.sack ? [80] : null; if (p) setTimeout(() => vibra(p), ms); }
  if (A.amb && A.amb.cl.k === 'tempestade' && Math.random() < .1) X.trovao(A, t(.5));
}
const tocaLance = (e, ms, qt, eu) => { const A = ligaAudio(); if (A) somLance(A, e, ms, qt, eu, A.c.currentTime + .02); else if (SOM.vib && eu !== undefined && ms >= 700 && (e.td || e.tov)) setTimeout(() => vibra(qt === eu ? [90, 50, 160] : [220]), ms); };
function somVez() { const A = ligaAudio(); if (A) X.sino(A, A.c.currentTime + .01, 660); vibra(35); }
function somFinal(d) { const A = ligaAudio(); if (!A) return; const t = A.c.currentTime + .05, casa = P && P.e === 0; X.apito(A, t, .2); X.apito(A, t + .35, .2); if (d > 0) { X.fanfarra(A, t + .8); X.festa(A, t + .5, casa ? 1 : .3, casa ? 5 : 3); vibra([120, 60, 120, 60, 300]); } else if (d < 0) casa ? X.vaia(A, t + .6, .7) : X.festa(A, t + .5, .8, 4); }

// ---- controles ----
const icoSom = on => `<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500z" fill="currentColor"/>${on ? '<path d="M15.500 9a4.200 4.200 0 010 6M18.300 6.300a8 8 0 010 11.400"/>' : '<path d="M16 9.500l5 5M21 9.500l-5 5"/>'}</svg>`;
const botaoSom = () => temSom() ? `<button data-a="somliga" aria-pressed="${SOM.on}" aria-label="${SOM.on ? 'Desligar o som' : 'Ligar o som'}" class="bsom">${icoSom(SOM.on)}</button>` : '';
const cSom = () => temSom() ? `<section class="p"><h2>Som e vibração</h2><label class="ck"><input type="checkbox" data-c="somon" ${SOM.on ? 'checked' : ''}><span>Som na partida<small>Torcida, apito, pancadas e chutes. A sua torcida comemora cada ponto do seu time, em casa ou fora</small></span></label><label class="f" style="margin:6px 0 10px"><span>Volume geral</span><input type="range" min="0" max="100" step="5" value="${Math.round(SOM.vol * 100)}" data-c="somvol" id="somvol"></label><label class="ck"><input type="checkbox" data-c="uion" ${SOM.ui ? 'checked' : ''}><span>Sons dos botões<small>Toques curtos ao navegar pelas telas</small></span></label><label class="ck"><input type="checkbox" data-c="musicaon" ${SOM.mus ? 'checked' : ''}><span>Música nas telas<small>Calma, para o menu e a gestão do time. Para sozinha durante as partidas</small></span></label><label class="f" style="margin:6px 0 10px"><span>Volume da música</span><input type="range" min="0" max="100" step="5" value="${Math.round(SOM.vmus * 100)}" data-c="musvol" id="musvol"></label>${navigator.vibrate ? `<label class="ck"><input type="checkbox" data-c="somvib" ${SOM.vib ? 'checked' : ''}><span>Vibração<small>Touchdowns, perdas de bola e quando a decisão é sua</small></span></label>` : ''}<div class="li" style="margin-top:8px">${b('somprova', 'Ouvir um touchdown')}</div></section>` : '';
function ligaSom(on) { SOM.on = on; guardaSom(); if (!on) { paraAmbiente(); if (AU && !MU) { AU.m.gain.setTargetAtTime(0, AU.c.currentTime, .04); const v = AU; AU = null; setTimeout(() => v.c.close().catch(() => {}), 300); } } else if (P && !P.m.over) { comecaAmbiente(P.j.cl, .8); nivelAmbiente(tensao(P.m)); } }
function acoesSom() {
  Object.assign(AC, { somliga() { ligaSom(!SOM.on); document.querySelectorAll('.bsom').forEach(e => { e.setAttribute('aria-pressed', SOM.on); e.setAttribute('aria-label', SOM.on ? 'Desligar o som' : 'Ligar o som'); e.innerHTML = icoSom(SOM.on); }); aviso(SOM.on ? 'Som ligado.' : 'Som desligado.'); }, somprova() { if (!SOM.on) return aviso('Ligue o som para ouvir.'); const A = ligaAudio(); if (A) somLance(A, { tipo: 'corrida', td: 1, o: 0, de: 60, para: 100, dist: 10 }, 1500, 0, 0, A.c.currentTime + .05); } });
  Object.assign(CH, { somon(e) { ligaSom(e.checked); }, somvib(e) { SOM.vib = e.checked; guardaSom(); if (SOM.vib) vibra(80); }, somvol(e) { SOM.vol = +e.value / 100; guardaSom(); const A = ligaAudio(); if (A) { A.m.gain.value = SOM.vol; X.festa(A, A.c.currentTime + .02, .3, 1); } } });
}
document.addEventListener('visibilitychange', () => { if (!AU) return; if (document.hidden) AU.c.suspend().catch(() => {}); else if (P || HL || SOM.mus) AU.c.resume().catch(() => {}); });
