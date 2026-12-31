// Listas de opções com o visual do jogo. O <select> continua na página, então formulários, teclado e leitores de tela seguem valendo.
let LISTA = null;   // lista aberta: { sel, id, d, i, L }
const nativa = /iP(hone|ad|od)/.test(navigator.userAgent) || typeof HTMLElement.prototype.showPopover !== 'function';   // no iPhone a roleta do sistema já é boa
function abreLista(sel) {
  if (sel.disabled || (LISTA && LISTA.sel === sel)) return; fechaLista(); const L = [...sel.options]; if (!L.length) return;
  const d = document.createElement('div'), nome = sel.getAttribute('aria-label') || (sel.closest('label') && sel.closest('label').querySelector('span') || {}).textContent || 'Opções'; d.className = 'lista'; d.id = 'lista'; d.tabIndex = -1; d.popover = 'manual'; d.setAttribute('role', 'listbox'); d.setAttribute('aria-label', nome);
  d.innerHTML = L.map((o, i) => { const t = o.dataset.t; return `<div class="lo" role="option" id="lo${i}" data-i="${i}" aria-selected="${o.selected}" ${o.disabled ? 'aria-disabled="true"' : ''}>${o.dataset.c ? `<span class="dif ${o.dataset.c} pt"></span>` : ''}${t !== undefined ? `<span class="le">${escudo(T(+t), 30)}</span>` : ''}<span class="lt">${esc(o.textContent)}${o.dataset.d ? `<small>${esc(o.dataset.d)}</small>` : ''}</span><svg class="lv" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 13l5 5L20 7"/></svg></div>`; }).join('');
  (sel.closest('dialog') || document.body).append(d); d.style.width = 'max-content'; d.showPopover(); LISTA = { sel, id: sel.id, d, i: Math.max(0, sel.selectedIndex), L, txt: '', t: 0 }; sel.classList.add('aberta'); sel.setAttribute('aria-expanded', 'true');
  const r = sel.getBoundingClientRect(), g = 8, w = Math.min(innerWidth - 2 * g, Math.max(r.width, Math.min(d.scrollWidth + 20, 420))), baixo = innerHeight - r.bottom - g - 6, cima = r.top - g - 6, sobe = baixo < Math.min(d.scrollHeight, 240) && cima > baixo, h = Math.min(d.scrollHeight + 4, 380, Math.max(110, sobe ? cima : baixo));
  d.style.cssText = `left:${Math.max(g, Math.min(r.left, innerWidth - w - g))}px;width:${w}px;max-height:${h}px;${sobe ? `bottom:${innerHeight - r.top + 5}px` : `top:${r.bottom + 5}px`}`; d.classList.toggle('sobe', sobe); marcaLo(LISTA.i, true); d.focus({ preventScroll: true });
}
function marcaLo(i, centro) {
  if (!LISTA) return; const e = LISTA.d.children[i]; if (!e) return; const a = LISTA.d.querySelector('.ativa'); if (a) a.classList.remove('ativa'); e.classList.add('ativa'); LISTA.i = i; LISTA.d.setAttribute('aria-activedescendant', e.id);
  const t = e.offsetTop, b = t + e.offsetHeight, v = LISTA.d; if (centro) v.scrollTop = t - v.clientHeight / 2 + e.offsetHeight / 2; else if (t < v.scrollTop) v.scrollTop = t - 5; else if (b > v.scrollTop + v.clientHeight) v.scrollTop = b - v.clientHeight + 5;
}
function fechaLista(foco) { if (!LISTA) return; const { sel, id, d } = LISTA; LISTA = null; d.remove(); sel.classList.remove('aberta'); sel.removeAttribute('aria-expanded'); if (foco) { const e = sel.isConnected ? sel : id && document.getElementById(id); if (e) e.focus({ preventScroll: true }); } }
function escolheLo(i) {
  const o = LISTA.L[i]; if (!o || o.disabled) return; const { id } = LISTA, sel = LISTA.sel.isConnected ? LISTA.sel : id && document.getElementById(id), v = o.value; fechaLista(true); if (!sel || sel.value === v) return;
  sel.value = v; for (const t of ['input', 'change']) sel.dispatchEvent(new Event(t, { bubbles: true })); const n = id && document.getElementById(id); if (n && n !== document.activeElement && !$('#dlg').open) n.focus({ preventScroll: true });
}
if (!nativa) {
  // o navegador abre a lista dele ao apertar o botão: isso é impedido aqui, e a do jogo abre no lugar
  document.addEventListener('mousedown', e => { const s = e.target.closest && e.target.closest('select'); if (s && e.button === 0) { e.preventDefault(); if (LISTA && LISTA.sel === s) return fechaLista(true); s.focus({ preventScroll: true }); abreLista(s); } else if (LISTA && !LISTA.d.contains(e.target)) fechaLista(); }, true);
  document.addEventListener('click', e => { const o = LISTA && e.target.closest && e.target.closest('.lo'); if (o) { e.preventDefault(); e.stopPropagation(); escolheLo(+o.dataset.i); } }, true);
  document.addEventListener('pointermove', e => { const o = LISTA && e.pointerType === 'mouse' && e.target.closest && e.target.closest('.lo'); if (o && +o.dataset.i !== LISTA.i) { const y = LISTA.d.scrollTop; marcaLo(+o.dataset.i); LISTA.d.scrollTop = y; } });
  document.addEventListener('keydown', e => {
    if (!LISTA) { if (e.target.tagName === 'SELECT' && [' ', 'Enter', 'ArrowDown', 'ArrowUp', 'F4'].includes(e.key)) { e.preventDefault(); e.stopPropagation(); abreLista(e.target); } return; }
    const n = LISTA.L.length, k = e.key; if (e.ctrlKey || e.metaKey) return; e.stopPropagation(); if (k !== 'Tab') e.preventDefault();
    if (k === 'Escape' || k === 'Tab') return fechaLista(true); if (k === 'Enter' || (k === ' ' && !LISTA.txt)) return escolheLo(LISTA.i);
    const i = { ArrowDown: LISTA.i + 1, ArrowUp: LISTA.i - 1, Home: 0, End: n - 1, PageDown: LISTA.i + 8, PageUp: LISTA.i - 8 }[k]; if (i !== undefined) return marcaLo(Math.max(0, Math.min(n - 1, i)));
    if (k.length === 1) { const lim = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(); clearTimeout(LISTA.t); LISTA.txt += k; const q = lim(LISTA.txt), a = LISTA.L.findIndex(o => lim(o.textContent).startsWith(q)); if (a >= 0) marcaLo(a); LISTA.t = setTimeout(() => { if (LISTA) LISTA.txt = ''; }, 700); }
  }, true);
  addEventListener('resize', () => fechaLista()); addEventListener('scroll', e => { if (LISTA && e.target !== LISTA.d) fechaLista(); }, true); addEventListener('blur', () => fechaLista());
}
