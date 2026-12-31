// Sincronização das carreiras entre aparelhos. Tudo sai daqui cifrado com o código do jogador.
const SINC_URL = 'https://sinc.quarta-descida.workers.dev';   // endereço do servidor (servidor/sinc.js); vazio, a opção não aparece
let SN = { cod: '', b: {}, mortos: [] }, SNK = null, SNE = { q: 0, erro: '', vai: false, vaga: 0 }, SNT = 0, SN0 = 0, SNF = null, SNC = [];
const ALF = '0123456789ABCDEFGHJKMNPQRSTVWXYZ', podeSinc = () => !!SINC_URL && !naClaude() && !!(window.crypto && crypto.subtle && window.CompressionStream), sincOn = () => podeSinc() && !!SN.cod;
const digito = s => ALF[[...s].reduce((a, c, i) => (a + ALF.indexOf(c) * (i * 2 + 3)) % 31, 7)];
function novoCod() { const v = crypto.getRandomValues(new Uint8Array(15)), s = [...v].map(x => ALF[x & 31]).join(''); return s + digito(s); }
function lerCod(t) { const s = t.toUpperCase().replace(/O/g, '0').replace(/[IL]/g, '1').replace(/[^0-9A-Z]/g, ''); return s.length === 16 && [...s].every(c => ALF.includes(c)) && digito(s.slice(0, 15)) === s[15] ? s : ''; }
const mostraCod = c => c.match(/.{4}/g).join('-');
const guardaSN = () => dbOp('readwrite', s => s.put(JSON.parse(JSON.stringify(SN)), 'sinc')).catch(() => {});
async function chaveSN(cod) {
  if (SNK && SNK.cod === cod) return SNK; const te = new TextEncoder(), m = await crypto.subtle.importKey('raw', te.encode(cod), 'PBKDF2', false, ['deriveBits']), v = new Uint8Array(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: te.encode('quarta-descida/sinc/1'), iterations: 120000 }, m, 384));
  return SNK = { cod, id: hexa(v.slice(0, 16)), k: await crypto.subtle.importKey('raw', v.slice(16), 'AES-GCM', false, ['encrypt', 'decrypt']) };
}
const hexa = u => [...u].map(x => x.toString(16).padStart(2, '0')).join(''), hashSN = async s => hexa(new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s))).slice(0, 12));
const p64 = u => { let s = ''; for (let i = 0; i < u.length; i += 32768) s += String.fromCharCode(...u.subarray(i, i + 32768)); return btoa(s); }, de64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
const passa = async (u, t) => new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(t)).arrayBuffer());
async function cifra(txt, cid) { const iv = crypto.getRandomValues(new Uint8Array(12)), c = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv, additionalData: new TextEncoder().encode(cid) }, SNK.k, await passa(new TextEncoder().encode(txt), new CompressionStream('gzip')))), o = new Uint8Array(12 + c.length); o.set(iv); o.set(c, 12); return p64(o); }
async function decifra(s, cid) { const u = de64(s); return new TextDecoder().decode(await passa(new Uint8Array(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: u.slice(0, 12), additionalData: new TextEncoder().encode(cid) }, SNK.k, u.slice(12))), new DecompressionStream('gzip'))); }
async function pedeSN(cam, op = {}) {
  const c = new AbortController(), t = setTimeout(() => c.abort(), 25000); let r; try { r = await fetch(SINC_URL + '/s/' + SNK.id + cam, { ...op, cache: 'no-store', signal: c.signal }); } catch (e) { throw Object.assign(new Error('Sem internet. O jogo tenta de novo sozinho.'), { rede: 1 }); } finally { clearTimeout(t); }
  if (r.ok || r.status === 409 || r.status === 404) return r; throw new Error(r.status === 413 ? 'Não cabe mais nada neste código.' : r.status === 429 ? 'Muitos códigos novos hoje nesta conexão. Tente amanhã.' : 'O serviço de sincronização não respondeu. O jogo tenta de novo sozinho.');
}

// ---- carreiras deste aparelho ----
// toda carreira gravada leva a própria identificação na ficha do espaço
async function fichas() {
  const L = await lista(); for (const i in L) { const m = L[i]; if (!m || (m.c && m.d !== undefined)) continue; try { const t = await dbOp('readonly', s => s.get('g' + i)); if (!t) continue; const o = JSON.parse(t); if (!o.cid) { o.cid = novoCid(); if (G && slotAtual === +i) G.cid = o.cid; await dbOp('readwrite', s => s.put(JSON.stringify(o), 'g' + i)); } m.c = o.cid; m.d = o.op.dif; await dbOp('readwrite', s => s.put(m, 'm' + i)); } catch (e) {} } return L;
}
const cidDoSlot = async i => { try { return ((await dbOp('readonly', s => s.get('m' + i))) || {}).c || ''; } catch (e) { return ''; } };
// uma carreira saiu de um espaço (apagada ou coberta por outra)
async function saiuDoSlot(c) { if (!sincOn() || !c || SN.mortos.includes(c)) return; const L = await lista(); if (Object.values(L).some(m => m && m.c === c)) return; SN.mortos.push(c); await guardaSN(); sincMudou(); }
function sincMudou() { if (!sincOn()) return; const a = Date.now(); if (!SN0) SN0 = a; clearTimeout(SNT); SNT = setTimeout(() => sincroniza(), Math.max(400, Math.min(7000, SN0 + 25000 - a))); }
const ocupadoSN = () => !!P || !!TU || !!TP || $('#dlg').open;

// ---- sincronizar ----
// junta pedidos: nunca há duas rodadas ao mesmo tempo
function sincroniza() { if (!sincOn()) return Promise.resolve(false); if (SNF) { SNF.outra = 1; return SNF; } clearTimeout(SNT); SN0 = 0; SNE.vai = true; pintaSN(); const f = SNF = rodada().then(m => { SNE.q = Date.now(); SNE.erro = ''; return m; }, e => { SNE.erro = e.message; if (!e.rede) console.warn('Sincronização:', e.message); return false; }).then(m => { SNF = null; SNE.vai = false; pintaSN(); if (f.outra) sincMudou(); if (m && !G && $('.ini')) menu(); perguntaSN(); return m; }); return f; }
async function rodada() {
  const mt = [...SN.mortos]; await chaveSN(SN.cod); if (G && !P && _sv) { clearTimeout(_sv); _sv = 0; await gravaQuieto(); } const R = {}; for (const x of (await (await pedeSN('')).json()).L) R[x.k] = x; const L = await fichas(), meus = {}; let mudou = false; SNC = []; SNE.vaga = 0;
  for (const i in L) if (L[i] && L[i].c && !meus[L[i].c]) meus[L[i].c] = +i;
  for (const c in meus) {
    const slot = meus[c], r = R[c], bs = SN.b[c], txt = await dbOp('readonly', s => s.get('g' + slot)); if (!txt) continue; const h = await hashSN(txt), local = !bs || bs.h !== h, fora = r && (!bs || bs.r !== r.r), aberta = G && slotAtual === slot;
    if (!r) await envia(c, slot, txt, h, 0);
    else if (r.del) { if (!local && !aberta) { await apagaQuieto(slot); delete SN.b[c]; mudou = true; } else await envia(c, slot, txt, h, r.r); }
    else if (local && !fora) await envia(c, slot, txt, h, r.r);
    else if (fora) { const m = await fichaDe(r, c); if (m.h === h) SN.b[c] = { r: r.r, h }; else if (local) SNC.push({ c, slot, r, m }); else if (!aberta || !ocupadoSN()) mudou = await recebe(c, slot, r) || mudou; else sincDepois(); }
  }
  for (const c in R) { if (meus[c] || R[c].del) continue; const bs = SN.b[c];
    if (mt.includes(c) && bs && bs.r === R[c].r) { await pedeSN('/' + c, { method: 'DELETE', headers: { 'X-Base': String(R[c].r) } }); delete SN.b[c]; continue; }
    const L2 = await lista(), v = [1, 2, 3, 4, 5, 6].find(i => !L2[i]); if (!v) { SNE.vaga++; continue; } mudou = await recebe(c, v, R[c]) || mudou; }
  SN.mortos = SN.mortos.filter(c => !mt.includes(c)); await guardaSN(); return mudou;
}
const sincDepois = () => { clearTimeout(SNT); SNT = setTimeout(() => sincroniza(), 6000); };
async function fichaDe(r, c) { try { return JSON.parse(await decifra(r.m, c)); } catch (e) { throw new Error('O código não abre esta carreira.'); } }
async function envia(c, slot, txt, h, base) {
  const m = (await lista())[slot], r = await pedeSN('/' + c, { method: 'PUT', headers: { 'Content-Type': 'text/plain', 'X-Base': String(base), 'X-Meta': await cifra(JSON.stringify({ ...m, h }), c) }, body: await cifra(txt, c) });
  if (r.status !== 200) { if (r.status === 409 && SNF) SNF.outra = 1; return; } SN.b[c] = { r: (await r.json()).r, h }; await guardaSN();
}
// lê um texto de carreira vindo de fora do mesmo jeito que o arquivo importado
function leSave(t) { const c = JSON.parse(t), bl = c && typeof c.bl === 'string' ? limpaTexto(c.bl).slice(0, 900000) : null, o = limpa(c); if (bl) o.bl = bl; else if (o) delete o.bl; if (!valido(o)) throw new Error('A carreira da nuvem não pôde ser lida.'); return o; }
async function recebe(c, slot, r) {
  const q = await pedeSN('/' + c); if (q.status !== 200) return false; const rev = +q.headers.get('X-Rev') || r.r, o = leSave(await decifra(await q.text(), c)); o.cid = c; const m = await fichaDe(r, c), txt = JSON.stringify(o), aberta = G && slotAtual === slot;
  if (aberta) { if (ocupadoSN()) { sincDepois(); return false; } const bs = SN.b[c]; if (bs && bs.h !== await hashSN(JSON.stringify(G)) && !r.forca) { await gravaQuieto(); sincDepois(); return false; } }
  delete m.h; await dbOp('readwrite', s => { s.put(txt, 'g' + slot); return s.put({ ...m, c, d: o.op.dif }, 'm' + slot); }); SN.b[c] = { r: rev, h: await hashSN(txt) }; await guardaSN();
  if (aberta && G && slotAtual === slot) { G = JSON.parse(txt); U.sel = null; mexeu(); render(); aviso('Carreira atualizada com o que você jogou no outro aparelho.'); } return true;
}
const gravaQuieto = async () => { const s = slotAtual, cp = JSON.stringify(G), m = meta(); await dbOp('readwrite', x => { x.put(cp, 'g' + s); return x.put(m, 'm' + s); }); };
const apagaQuieto = slot => dbOp('readwrite', s => { s.delete('g' + slot); s.delete('c' + slot); return s.delete('m' + slot); });

// ---- a mesma carreira andou nos dois aparelhos ----
const resumoCar = m => `${TIMES[m.t][2]}, ${m.ano}, ${m.pre ? 'antes da temporada' : m.fase === 'off' ? 'intertemporada' : nomeSem(m.sem).toLowerCase()}, ${m.r}`;
async function perguntaSN() {
  if (!SNC.length) return; if (ocupadoSN()) { setTimeout(perguntaSN, 4000); return; } const x = SNC[0], L = await lista(), m = L[x.slot]; if (!m) return; const vaga = [1, 2, 3, 4, 5, 6].some(i => !L[i]), q = z => new Date(z.q).toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' });
  dlg('<div><h2>Esta carreira andou nos dois aparelhos</h2></div>', `<p>Escolha com qual você quer continuar.</p><div class="op"><button data-a="sncq" data-x="local"><b>Deste aparelho</b><small>${esc(resumoCar(m))}<br>Salva em ${q(m)}</small></button><button data-a="sncq" data-x="nuvem"><b>Do outro aparelho</b><small>${esc(resumoCar(x.m))}<br>Salva em ${q(x.m)}</small></button>${vaga ? '<button data-a="sncq" data-x="duas"><b>Guardar as duas</b><small>A deste aparelho vai para outro espaço</small></button>' : ''}</div>`);
}
async function resolveSN(como) {
  const x = SNC.shift(); fechaD(); if (!x) return; if (SNF) await SNF; await chaveSN(SN.cod); const { c, slot, r } = x;
  try {
    if (como === 'local') { SN.b[c] = { r: r.r, h: '' }; await guardaSN(); return sincroniza(); }
    if (como === 'duas') { const L = await lista(), v = [1, 2, 3, 4, 5, 6].find(i => !L[i]); if (!v) return; const o = JSON.parse(await dbOp('readonly', s => s.get('g' + slot))); o.cid = novoCid(); await dbOp('readwrite', s => { s.put(JSON.stringify(o), 'g' + v); return s.put({ ...L[slot], c: o.cid }, 'm' + v); }); }
    await recebe(c, slot, { ...r, forca: 1 }); if (!G) menu(); sincMudou();
  } catch (e) { aviso(e.message); }
}

// ---- tela ----
function estSN() { return SNE.vai ? 'Sincronizando…' : SNE.erro ? `<span class="ruim">${esc(SNE.erro)}</span>` : SNE.vaga ? `<span class="ruim">Os seis espaços estão cheios: ${SNE.vaga} carreira${SNE.vaga > 1 ? 's' : ''} da nuvem não cou${SNE.vaga > 1 ? 'beram' : 'be'}.</span>` : SNE.q ? `<span class="bom">Tudo sincronizado</span> às ${new Date(SNE.q).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}.` : ''; }
function pintaSN() { document.querySelectorAll('.snest').forEach(e => e.innerHTML = estSN()); }
function sincHTML() {
  if (!SN.cod) return `<p class="mu">Jogue no celular e continue no computador, sem passar arquivo. Um código liga os seus aparelhos.</p><div class="li" style="margin:12px 0">${b('sncria', 'Criar meu código', '', 'go')}</div><label class="f"><span>Já tem um código do outro aparelho?</span><input id="sncod" maxlength="24" placeholder="XXXX-XXXX-XXXX-XXXX" autocomplete="off" autocapitalize="characters" spellcheck="false"></label><div class="li" style="margin-top:8px">${b('snentra', 'Usar este código')}</div>`;
  return `<p class="mu">No outro aparelho, abra o jogo, toque em Continuar de outro aparelho e digite este código.</p><p class="codsn" translate="no">${mostraCod(SN.cod)}</p><p class="snest">${estSN()}</p><div class="li" style="margin-top:10px">${b('snagora', 'Sincronizar agora', '', 'go')}${b('sncopia', 'Copiar código')}${b('snsai', 'Desligar neste aparelho')}</div><p class="sm mu" style="margin-top:10px">Guarde o código e mostre só para quem pode mexer nas suas carreiras. Sem ele, ninguém consegue abrir o que está guardado, nem para recuperar. ${b('snlimpa', 'Apagar tudo da nuvem', '', 'lk sm')}</p>`;
}
const cSinc = () => podeSinc() ? `<section class="p" id="csinc"><h2>Jogar em outro aparelho</h2>${sincHTML()}</section>` : '';
const dSinc = () => dlg('<div><h2>Jogar em outro aparelho</h2></div>', sincHTML());
const refazSN = () => { if ($('#dlg').open) dSinc(); else if (G) render(); };
async function ligaSN(cod) { SN = { cod, b: {}, mortos: [] }; SNE = { q: 0, erro: '', vai: false, vaga: 0 }; await chaveSN(cod); await guardaSN(); }
function acoesSinc() {
  Object.assign(AC, { sinc: dSinc, snagora: () => sincroniza(), sncq: x => resolveSN(x),
    async sncria() { await ligaSN(novoCod()); refazSN(); await sincroniza(); },
    async snentra() {
      const c = lerCod($('#sncod').value); if (!c) return aviso('Este código não está certo. Confira os 16 caracteres.'); aviso('Procurando as suas carreiras…');
      try { await chaveSN(c); const r = await (await pedeSN('')).json(); if (!r.L.some(x => !x.del)) return aviso('Nenhuma carreira com este código ainda. Confira se o outro aparelho já sincronizou.'); } catch (e) { return aviso(e.message); }
      await ligaSN(c); fechaD(); await sincroniza(); if (SNE.erro) return aviso(SNE.erro); if (G) render(); else await menu(); aviso('Pronto. As carreiras dos dois aparelhos agora são as mesmas.');
    },
    async sncopia() { try { await navigator.clipboard.writeText(mostraCod(SN.cod)); aviso('Código copiado.'); } catch (e) { aviso('Não deu para copiar. Anote o código.'); } },
    snsai: () => pergunta('Desligar neste aparelho', `As carreiras continuam aqui e na nuvem, mas param de se atualizar neste aparelho. Para ligar de novo você vai precisar do código <b>${mostraCod(SN.cod)}</b>.`, 'Desligar', 'snsaisim'), async snsaisim() { SN = { cod: '', b: {}, mortos: [] }; SNK = null; clearTimeout(SNT); await guardaSN(); fechaD(); if (G) render(); else menu(); },
    snlimpa: () => pergunta('Apagar tudo da nuvem', 'As carreiras guardadas na nuvem são apagadas e a sincronização desliga neste aparelho. O que está gravado nos aparelhos continua. Desligue também no outro, senão ele envia tudo de novo.', 'Apagar da nuvem', 'snlimpasim'), async snlimpasim() { try { await chaveSN(SN.cod); await pedeSN('', { method: 'DELETE' }); } catch (e) { return aviso(e.message); } await AC.snsaisim(); aviso('Nada mais está guardado na nuvem.'); } });
}
async function comecaSinc() { try { const s = await dbOp('readonly', x => x.get('sinc')); if (s && s.cod && lerCod(s.cod)) SN = { cod: s.cod, b: s.b || {}, mortos: s.mortos || [] }; } catch (e) {} }
// antes de abrir uma carreira, espera um pouco a versão mais nova chegar
const sincAntes = () => sincOn() ? Promise.race([sincroniza(), new Promise(ok => setTimeout(ok, 6000))]) : null;
addEventListener('visibilitychange', () => { if (!sincOn()) return; if (!document.hidden || SN0) sincroniza(); }); addEventListener('online', () => { if (sincOn()) sincroniza(); }); setInterval(() => { if (sincOn() && !document.hidden && Date.now() - SNE.q > 80000) sincroniza(); }, 45000);
