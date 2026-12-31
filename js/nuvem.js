// Base compartilhada: logos, nomes, estádios, cores e lista de jogadores.
// O que está em nuvem/base.json e nuvem/logos/ aparece para todo mundo que abre o site.
// Mudanças ficam primeiro neste navegador; "Publicar para todos" grava no repositório do GitHub.
const REPO = 'carlosvictorrrr/quarta-descida';  // dono/repositorio, usado quando o endereço não é *.github.io
const TORIG = TIMES.map(x => [...x]);
const LOGO = {};            // índice do time -> endereço da imagem
const CAMPOS = { ci: 1, no: 2, c1: 5, c2: 6, est: 7 };
const RE_DATA = /^data:image\/png;base64,[A-Za-z0-9+/=]+$/, RE_ARQ = /^nuvem\/logos\/[A-Z]{2,3}\.png(\?v=\d+)?$/;
let NUV = { v: 1, times: {}, jogadores: null };   // publicado
let LOC = { times: {}, jogadores: undefined };    // só neste navegador
const GHX = { repo: '', chave: '', ramo: '', ocupado: false, msg: '' };

const naClaude = () => !!(window.claude && window.claude.use);
const siglaDe = i => TORIG[i][0];
const pendentes = () => Object.values(LOC.times).reduce((s, t) => s + Object.keys(t).length, 0) + (LOC.jogadores !== undefined ? 1 : 0);
const listaBase = () => LOC.jogadores || (LOC.jogadores === undefined && NUV.jogadores) || ELENCOS;

function limpaNuvem(o) {
  o = limpaTexto(o) || {}; const r = { v: 1, em: +o.em || 0, times: {}, jogadores: typeof o.jogadores === 'string' && o.jogadores ? o.jogadores : null };
  for (const x of TORIG) {
    const t = o.times && o.times[x[0]]; if (!t || typeof t !== 'object') continue; const q = {};
    for (const k of ['ci', 'no', 'est']) if (typeof t[k] === 'string' && t[k].trim()) q[k] = t[k].trim().slice(0, 45);
    for (const k of ['c1', 'c2']) if (/^#[0-9a-f]{6}$/i.test(t[k] || '')) q[k] = t[k];
    if (t.logo === '' || RE_DATA.test(t.logo || '') || RE_ARQ.test(t.logo || '')) q.logo = t.logo;
    if (Object.keys(q).length) r.times[x[0]] = q;
  }
  return r;
}
// tira marcação de textos que vêm de fora
function limpaTexto(o) {
  if (typeof o === 'string') return o.replace(/[<>"`]/g, '');
  if (Array.isArray(o)) return o.map(limpaTexto);
  if (o && typeof o === 'object') { const r = {}; for (const k of Object.keys(o)) if (k !== '__proto__') r[k.replace(/[<>"'`]/g, '')] = limpaTexto(o[k]); return r; }
  return o;
}
function blobDe(url) { const b = atob(url.split(',')[1]), a = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) a[i] = b.charCodeAt(i); return new Blob([a], { type: 'image/png' }); }

function aplicaNuvem() {
  TIMES.forEach((x, i) => {
    const s = siglaDe(i), t = { ...NUV.times[s], ...LOC.times[s] };
    for (const k in CAMPOS) x[CAMPOS[k]] = t[k] || TORIG[i][CAMPOS[k]];
    if (LOGO[i] && LOGO[i].startsWith('blob:')) URL.revokeObjectURL(LOGO[i]);
    delete LOGO[i];
    if (t.logo) LOGO[i] = t.logo.startsWith('data:') ? URL.createObjectURL(blobDe(t.logo)) : t.logo;
  });
  _forca = null;
}
// baixa a base publicada; devolve true quando veio algo diferente
async function baixaNuvem() {
  if (location.protocol === 'file:') return false;
  try {
    const r = await Promise.race([fetch('nuvem/base.json', { cache: 'no-cache' }), new Promise((_, n) => setTimeout(() => n(new Error('demorou')), 5000))]);
    if (!r.ok) return false; const n = limpaNuvem(await r.json()); if (n.em < (NUV.em || 0) || JSON.stringify(n) === JSON.stringify(NUV)) return false; NUV = n; return true;
  } catch (e) { console.warn('Base compartilhada indisponível:', e.message); return false; }
}
async function carregaNuvem() {
  await baixaNuvem();
  try { const l = await dbOp('readonly', s => s.get('nuvem')); if (l) { const q = limpaNuvem(l); LOC = { times: q.times, jogadores: l.jogadores === undefined ? undefined : q.jogadores }; } } catch (e) {}
  aplicaNuvem();
}
async function guardaLocal() { aplicaNuvem(); try { await dbOp('readwrite', s => s.put(JSON.parse(JSON.stringify(LOC)), 'nuvem')); return true; } catch (e) { aviso('Este navegador não deixou guardar. Publique ou baixe o pacote antes de fechar.'); return false; } }
function mudaTime(i, m) { const s = siglaDe(i), t = LOC.times[s] = { ...LOC.times[s], ...m }; for (const k in t) if (t[k] === ((NUV.times[s] || {})[k] ?? (k === 'logo' ? '' : TORIG[i][CAMPOS[k]]))) delete t[k]; if (!Object.keys(t).length) delete LOC.times[s]; }

// força de cada time segundo a lista de jogadores, na mesma escala usada na escolha do time
let _forca = null;
function forcasLista(L, cru) {
  const g = {}; L.forEach(x => { if (x.t >= 0) (g[x.t + x.pos] = g[x.t + x.pos] || []).push(x.o); });
  const P = { QB: 6, WR: 4, OT: 2.6, OG: 1.8, C: .9, RB: 1.6, TE: 1.8, EDGE: 4, DT: 3.2, LB: 3.2, CB: 4.2, S: 3.2, K: .5, P: .5 };
  const v = TORIG.map((_, i) => { let s = 0, w = 0; for (const p in P) { const q = (g[i + p] || []).sort((a, b) => b - a).slice(0, POS[p].st); while (q.length < POS[p].st) q.push(58); s += P[p] * q.reduce((a, b) => a + b, 0) / q.length; w += P[p]; } return s / w; });
  const m = v.reduce((a, b) => a + b, 0) / 32, d = Math.sqrt(v.reduce((a, b) => a + (b - m) ** 2, 0) / 32) || 1;
  if (cru) return v; return v.map(x => Math.round(cl(77 + (x - m) / d * 5, 64, 90)));
}
const forcasReais = () => _forca || (_forca = forcasLista(lerBase(listaBase()).out));

// ---- imagem enviada: recorta, tira fundo branco e reduz ----
async function preparaLogo(file, tira) {
  if (!/^image\//.test(file.type)) throw new Error('não é imagem');
  const u = URL.createObjectURL(file);
  try {
    const im = new Image(); im.src = u; await im.decode();
    const w0 = im.naturalWidth || 512, h0 = im.naturalHeight || 512, e = Math.min(1, 700 / Math.max(w0, h0)), w = Math.max(1, Math.round(w0 * e)), h = Math.max(1, Math.round(h0 * e));
    const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(im, 0, 0, w, h);
    const d = x.getImageData(0, 0, w, h), a = d.data, branco = p => a[p * 4 + 3] > 20 && a[p * 4] > 238 && a[p * 4 + 1] > 238 && a[p * 4 + 2] > 238;
    if (tira && [0, w - 1, (h - 1) * w, h * w - 1].every(branco)) { // só o branco ligado às bordas
      const f = []; for (let i = 0; i < w; i++) f.push(i, (h - 1) * w + i); for (let i = 0; i < h; i++) f.push(i * w, i * w + w - 1);
      while (f.length) { const p = f.pop(); if (!branco(p)) continue; a[p * 4 + 3] = 0; const q = p % w; if (q) f.push(p - 1); if (q < w - 1) f.push(p + 1); if (p >= w) f.push(p - w); if (p < w * (h - 1)) f.push(p + w); }
      x.putImageData(d, 0, 0);
    }
    let l = w, t = h, r = -1, b = -1; for (let p = 0; p < w * h; p++) if (a[p * 4 + 3] > 12) { const i = p % w, j = (p / w) | 0; if (i < l) l = i; if (i > r) r = i; if (j < t) t = j; if (j > b) b = j; }
    if (r < 0) throw new Error('imagem vazia');
    const lw = r - l + 1, lh = b - t + 1, z = Math.min(1, 420 / Math.max(lw, lh)), s = document.createElement('canvas'); s.width = Math.max(1, Math.round(lw * z)); s.height = Math.max(1, Math.round(lh * z));
    const y = s.getContext('2d'); y.imageSmoothingQuality = 'high'; y.drawImage(c, l, t, lw, lh, 0, 0, s.width, s.height); return s.toDataURL('image/png');
  } finally { URL.revokeObjectURL(u); }
}
const semAcento = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]/g, '');
// descobre o time pelo nome do arquivo: BUF.png, bills.png, buffalo-bills.svg
function timeDoArquivo(n) {
  const b = n.replace(/\.[^.]+$/, ''), s = semAcento(b), p = b.toUpperCase().split(/[^A-Z]+/);
  let i = TORIG.findIndex(x => s.includes(semAcento(x[2]))); if (i < 0) i = TORIG.findIndex(x => p.includes(x[0]));
  if (i < 0) i = TORIG.findIndex((x, k) => s.includes(semAcento(x[1])) && TORIG.filter(z => z[1] === x[1]).length === 1); return i;
}
async function enviaLogos(files, alvo) {
  const ok = [], ruim = [], tira = $('#tirabr') ? $('#tirabr').checked : true;
  for (const f of files) { const i = alvo ?? timeDoArquivo(f.name); if (i < 0) { ruim.push(f.name); continue; } try { mudaTime(i, { logo: await preparaLogo(f, tira) }); ok.push(TIMES[i][2]); } catch (e) { ruim.push(f.name); } }
  if (ok.length) await guardaLocal(); personaliza(true);
  aviso((ok.length ? `Logo guardada: ${ok.slice(0, 4).join(', ')}${ok.length > 4 ? ` e mais ${ok.length - 4}` : ''}. ` : '') + (ruim.length ? `Não reconheci: ${ruim.slice(0, 3).join(', ')}${ruim.length > 3 ? '…' : ''}.` : ''));
}

// ---- publicação no GitHub ----
function repoAtual() { if (GHX.repo) return GHX.repo; const h = location.hostname; if (h.endsWith('.github.io')) { const u = h.split('.')[0], r = location.pathname.split('/')[1]; return `${u}/${r || h}`; } return REPO; }
async function gh(cam, op = {}) {
  let r; try { r = await fetch('https://api.github.com/repos/' + repoAtual() + cam, { ...op, cache: 'no-store', headers: { Accept: 'application/vnd.github+json', Authorization: 'Bearer ' + GHX.chave, ...(op.body ? { 'Content-Type': 'application/json' } : {}) } }); } catch (e) { throw new Error('Não consegui falar com o GitHub. Confira a internet.'); }
  if (r.ok) return r.json();
  throw Object.assign(new Error({ 401: 'O GitHub não aceitou a chave. Confira se ela foi copiada inteira e se não venceu.', 403: 'A chave não tem permissão para gravar. Ela precisa de Contents: Read and write neste repositório.', 404: `Não encontrei o repositório ${repoAtual()}, ou a chave não tem acesso a ele.`, 409: 'Alguém publicou ao mesmo tempo. Tente de novo.', 422: 'Alguém publicou ao mesmo tempo. Tente de novo.' }[r.status] || `O GitHub respondeu com erro ${r.status}.`), { status: r.status });
}
async function publica() {
  if (GHX.ocupado) return; const m = t => { GHX.msg = t; const e = $('#ghmsg'); if (e) e.textContent = t; };
  if (!/^[\w.-]+\/[\w.-]+$/.test(repoAtual())) return m('Escreva o repositório como dono/nome.');
  if (!GHX.chave) return m('Cole a chave de acesso do GitHub.');
  if (!pendentes()) return m('Nada novo para publicar.');
  GHX.ocupado = true; m('Publicando…');
  try {
    const ramo = (await gh('')).default_branch, topo = (await gh('/git/ref/heads/' + ramo)).object.sha, arv = (await gh('/git/commits/' + topo)).tree.sha;
    // parte do que já está publicado agora, para não apagar mudanças feitas em outro aparelho
    let base = { v: 1, times: {}, jogadores: null };
    try { const a = await gh('/contents/nuvem/base.json?ref=' + topo); base = limpaNuvem(JSON.parse(new TextDecoder().decode(Uint8Array.from(atob((await gh('/git/blobs/' + a.sha)).content.replace(/\s/g, '')), c => c.charCodeAt(0))))); } catch (e) { if (e.status !== 404) throw e; }
    const itens = [], v = Date.now();
    for (const s in LOC.times) { const t = { ...LOC.times[s] };
      if (t.logo) { const b = await gh('/git/blobs', { method: 'POST', body: JSON.stringify({ content: t.logo.split(',')[1], encoding: 'base64' }) }); itens.push({ path: `nuvem/logos/${s}.png`, mode: '100644', type: 'blob', sha: b.sha }); t.logo = `nuvem/logos/${s}.png?v=${v}`; }
      base.times[s] = { ...base.times[s], ...t }; if (base.times[s].logo === '') delete base.times[s].logo; }
    if (LOC.jogadores !== undefined) base.jogadores = LOC.jogadores;
    base.em = v; itens.push({ path: 'nuvem/base.json', mode: '100644', type: 'blob', content: JSON.stringify(base, null, 1) });
    const nova = await gh('/git/trees', { method: 'POST', body: JSON.stringify({ base_tree: arv, tree: itens }) }), n = pendentes();
    const c = await gh('/git/commits', { method: 'POST', body: JSON.stringify({ message: `Atualiza logos, estádios e jogadores (${n} ${n > 1 ? 'mudanças' : 'mudança'})`, tree: nova.sha, parents: [topo] }) });
    await gh('/git/refs/heads/' + ramo, { method: 'PATCH', body: JSON.stringify({ sha: c.sha }) });
    // até o site atualizar, este navegador continua mostrando a imagem local
    for (const s in LOC.times) if (LOC.times[s].logo) base.times[s] = { ...base.times[s], logo: LOC.times[s].logo };
    NUV = base; LOC = { times: {}, jogadores: undefined }; await guardaLocal(); GHX.ocupado = false; GHX.msg = 'Publicado. O site leva cerca de um minuto para mostrar as mudanças a todos.'; personaliza(true);
  } catch (e) { m(e.message); } finally { GHX.ocupado = false; }
}

// ---- tela ----
function personaliza(fica) {
  const y = fica ? scrollY : 0, n = pendentes(), nl = Object.keys(LOGO).length, L = lerBase(listaBase()).out, meuTxt = LOC.jogadores || (LOC.jogadores === undefined && NUV.jogadores);
  app().innerHTML = `<main><section class="p"><div class="cab"><h2>Times, logos e jogadores</h2>${b('pvolta', 'Voltar')}</div>
  <p>O que você mudar aqui fica primeiro neste navegador. Depois de publicar, aparece para todos que abrirem o site do jogo.</p>
  <div class="nums" style="margin:14px 0"><div><b>${nl}<small class="mu">/32</small></b><span>Logos</span></div><div><b>${mil(L.length)}</b><span>Jogadores na lista</span></div><div><b>${n}</b><span>${n === 1 ? 'Mudança' : 'Mudanças'} por publicar</span></div></div>
  <div class="li"><label class="b go up">Enviar várias logos<input type="file" id="plogos" accept="image/*" multiple data-c="plogos"></label><label class="ck" style="padding:0"><input type="checkbox" id="tirabr" checked><span>Tirar fundo branco<small>Só o branco em volta da imagem</small></span></label></div>
  ${ckLogos()}<p class="sm mu" style="margin-top:10px">Para enviar várias de uma vez, dê a cada arquivo a sigla ou o nome do time, como BUF.png ou bills.png. PNG com fundo transparente fica melhor.</p></section>
  <section class="p"><h2>Publicar para todos</h2>${naClaude() ? `<p>Esta cópia dentro do Claude não consegue gravar no GitHub. Baixe o pacote aqui e abra no site do jogo para publicar.</p>` : `<div class="form"><label class="f"><span>Repositório no GitHub</span><input id="ghrepo" value="${esc(repoAtual())}" placeholder="dono/repositorio" autocomplete="off" autocapitalize="off" spellcheck="false"></label><label class="f"><span>Chave de acesso</span><input id="ghchave" type="password" value="${esc(GHX.chave)}" autocomplete="off" placeholder="github_pat_…"></label></div>
  <p class="sm mu" style="margin:8px 0">A chave não fica guardada: some quando você fecha a página. Só quem tem uma chave deste repositório consegue publicar.</p>
  <details><summary style="cursor:pointer;font-weight:600;padding:8px 0">Como criar a chave</summary><ol style="margin:0 0 10px;padding-left:22px"><li>Abra <a href="https://github.com/settings/personal-access-tokens/new" target="_blank" rel="noopener" style="color:var(--link)">github.com/settings/personal-access-tokens/new</a>.</li><li>Em Repository access, escolha Only select repositories e marque só o repositório do jogo.</li><li>Em Permissions, abra Repository permissions e deixe Contents em Read and write.</li><li>Gere, copie e cole a chave aqui. Não mande essa chave para ninguém.</li></ol></details>`}
  <div class="li">${naClaude() ? '' : b('ppublica', 'Publicar para todos', '', 'go')}${b('pbaixa', 'Baixar pacote de logos')}<label class="b up">Abrir pacote de logos<input type="file" id="ppac" accept=".json,application/json" data-c="ppac"></label>${n ? b('pdesfaz', 'Descartar mudanças', '', 'no') : ''}</div><p id="ghmsg" role="status" style="margin-top:10px;font-weight:600">${esc(GHX.msg)}</p></section>
  <section class="p"><h2>Times e estádios</h2><div class="g2" style="gap:0 28px">${TIMES.map((x, i) => `<div class="item">${mini(i, 74)}<div><b>${esc(x[1])} ${esc(x[2])}</b><div class="sm mu">${esc(x[7])}</div><div class="li" style="margin-top:6px"><label class="b mi up">${LOGO[i] ? 'Trocar logo' : 'Enviar logo'}<input type="file" id="pl${i}" accept="image/*" data-c="plogo" data-x="${i}" aria-label="Logo do ${esc(x[2])}"></label>${LOGO[i] ? b('ptira', 'Tirar', i, 'mi no') : ''}${b('pedita', 'Editar', i, 'mi')}</div></div></div>`).join('')}</div></section>
  <section class="p"><h2>Jogadores</h2><p>${meuTxt ? 'Em uso: a sua lista.' : `Em uso: os elencos da NFL em ${ELENCOS_DIA.split('-').reverse().join('/')}.`} As notas são estimativas a partir de produção, tempo em campo, contrato e draft. A lista vale para carreiras novas, e cada mudança entra também nas carreiras que já usam os elencos da NFL.</p>
  <p class="sm mu" style="margin:8px 0">Uma linha por jogador: sigla;nome;posição;idade;geral;número;potencial;universidade;anos de liga. Só as cinco primeiras são obrigatórias. Use LIVRE no lugar da sigla para agentes livres.</p>
  <textarea id="plista" rows="9" aria-label="Lista de jogadores" spellcheck="false" style="font-size:16px">${esc(listaBase())}</textarea><div class="li" style="margin-top:8px">${b('plistaok', 'Usar esta lista', '', 'go')}${b('plistabx', 'Baixar lista')}${meuTxt ? b('plistaor', 'Voltar aos elencos originais') : ''}</div></section></main>`;
  scrollTo(0, y);
}
function acoesNuvem() {
  Object.assign(AC, {
    personaliza() { fechaD(); GHX.msg = ''; personaliza(); }, pvolta() { G ? abriuCarreira() : menu(); },
    ppublica() { GHX.repo = $('#ghrepo').value.trim(); GHX.chave = $('#ghchave').value.trim(); publica(); },
    pbaixa() { const t = {}; for (const s of new Set([...Object.keys(NUV.times), ...Object.keys(LOC.times)])) { t[s] = { ...NUV.times[s], ...LOC.times[s] }; if (t[s].logo && !t[s].logo.startsWith('data:')) delete t[s].logo; } baixa('quarta-descida-times.json', JSON.stringify({ v: 1, times: t, jogadores: LOC.jogadores ?? NUV.jogadores }), 'application/json'); },
    pdesfaz: () => pergunta('Descartar mudanças', 'As logos e os nomes ainda não publicados somem deste navegador.', 'Descartar', 'pdesfazsim'), async pdesfazsim() { fechaD(); LOC = { times: {}, jogadores: undefined }; await guardaLocal(); personaliza(true); },
    async ptira(x) { mudaTime(+x, { logo: '' }); await guardaLocal(); personaliza(true); },
    pedita(x) { const t = TIMES[+x]; dlg('<div><h2>Editar time</h2></div>', `<div class="form"><label class="f"><span>Cidade</span><input id="qc" value="${esc(t[1])}" maxlength="30"></label><label class="f"><span>Nome</span><input id="qn" value="${esc(t[2])}" maxlength="24"></label><label class="f"><span>Estádio</span><input id="qe" value="${esc(t[7])}" maxlength="45"></label><label class="f"><span>Cor principal</span><input id="q1" type="color" value="${cor(t[5])}"></label><label class="f"><span>Cor secundária</span><input id="q2" type="color" value="${cor(t[6])}"></label></div><div class="li">${b('peditaok', 'Salvar time', x, 'go')}</div>`); },
    async peditaok(x) { const i = +x, g = k => limpaTexto($('#' + k).value.trim()), o = TIMES[i]; mudaTime(i, { ci: g('qc') || o[1], no: g('qn') || o[2], est: g('qe') || o[7], c1: g('q1').toLowerCase() === o[5].toLowerCase() ? o[5] : g('q1'), c2: g('q2').toLowerCase() === o[6].toLowerCase() ? o[6] : g('q2') }); fechaD(); await guardaLocal(); personaliza(true); aviso('Time salvo neste navegador.'); },
    async plistaok() { const t = limpaTexto($('#plista').value), r = lerBase(t); if (r.err.length) return aviso(`Confira as linhas ${r.err.slice(0, 6).join(', ')}.`); if (!r.out.length) return aviso('A lista está vazia.'); LOC.jogadores = t.trim() === ELENCOS.trim() ? null : t; if (LOC.jogadores === NUV.jogadores) LOC.jogadores = undefined; await guardaLocal(); personaliza(true); aviso('Lista guardada neste navegador.'); },
    async plistaor() { LOC.jogadores = NUV.jogadores ? null : undefined; await guardaLocal(); personaliza(true); }, plistabx: () => baixa('jogadores.csv', listaBase(), 'text/csv'),
  });
  Object.assign(CH, {
    plogo(e) { if (e.files[0]) enviaLogos([e.files[0]], +e.dataset.x); }, plogos(e) { if (e.files.length) enviaLogos([...e.files]); },
    async ppac(e) { let o; try { o = JSON.parse(await e.files[0].text()); if (!o || !o.times) throw 0; } catch (x) { return aviso('Este arquivo não é um pacote de times do Quarta Descida.'); }
      const q = limpaNuvem(o); for (const s in q.times) { if (RE_ARQ.test(q.times[s].logo || '')) delete q.times[s].logo; mudaTime(TORIG.findIndex(x => x[0] === s), q.times[s]); } if (q.jogadores && q.jogadores !== NUV.jogadores) LOC.jogadores = q.jogadores; await guardaLocal(); personaliza(true); aviso('Pacote aberto. Confira e publique.'); },
  });
}
