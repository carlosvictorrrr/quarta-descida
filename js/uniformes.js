// Uniformes da temporada 2026, em cores aproximadas para tela.
// Cada linha: nome|camisa|número|calça|meião|capacete|máscara|faixa. A 1ª é a de casa e a 2ª a de fora.
const UNI_TXT = {
BUF: ['Casa|#00338d|#fff|#fff|#00338d|#fff|#fff|#c60c30', 'Fora|#fff|#00338d|#fff|#00338d|#fff|#fff|#c60c30', 'Vermelho|#c60c30|#fff|#c60c30|#c60c30|#fff|#fff|#00338d', 'Nickel City|#a2a8ad|#00338d|#a2a8ad|#a2a8ad|#00338d|#00338d|#c60c30', 'Cold Front|#f3f8fc|#9fb8cc|#f3f8fc|#f3f8fc|#fff|#fff|#9fb8cc'],
MIA: ['Casa|#008e97|#fff|#fff|#008e97|#fff|#fff|#fc4c02', 'Fora|#fff|#008e97|#fff|#008e97|#fff|#fff|#fc4c02', 'Aqua total|#008e97|#fff|#008e97|#008e97|#fff|#fff|#fc4c02', 'Dark Waters|#0b2233|#3fd0c9|#0b2233|#0b2233|#0b2233|#0b2233|#fc4c02'],
NE: ['Casa|#002244|#fff|#002244|#002244|#b0b7bc|#c60c30|#c60c30', 'Fora|#fff|#002244|#002244|#002244|#b0b7bc|#c60c30|#c60c30', 'Pat Patriot|#c8102e|#fff|#fff|#c8102e|#fff|#9aa0a6|#c8102e', 'Prata|#b0b7bc|#002244|#b0b7bc|#002244|#b0b7bc|#c60c30|#002244'],
NYJ: ['Casa|#125740|#fff|#fff|#125740|#125740|#fff|#fff', 'Fora|#fff|#125740|#125740|#fff|#125740|#fff|#fff', 'Preto|#111111|#fff|#111111|#111111|#111111|#111111|#125740', 'Branco total|#fff|#125740|#fff|#fff|#fff|#fff|#125740', 'Gotham City|#0c2c22|#7f8a86|#0c2c22|#0c2c22|#0c2c22|#111111|#7f8a86'],
BAL: ['Casa|#241773|#fff|#fff|#111111|#111111|#111111|#241773', 'Fora|#fff|#241773|#111111|#111111|#111111|#111111|#241773', 'Darkness|#141414|#fff|#141414|#141414|#1b1b1d|#141414|#9e1b32', 'Purple Rising|#241773|#fff|#241773|#241773|#3a2a94|#9e7c0c|#9e7c0c'],
CIN: ['Casa|#111111|#fff|#fff|#111111|#fb4f14|#111111|#111111', 'Fora|#fff|#111111|#111111|#fb4f14|#fb4f14|#111111|#111111', 'Laranja|#fb4f14|#111111|#fff|#fb4f14|#fb4f14|#111111|#111111', 'White Bengal|#fff|#111111|#fff|#fff|#fff|#111111|#111111'],
CLE: ['Casa|#311d00|#fff|#fff|#311d00|#ff3c00|#fff|#311d00', 'Fora|#fff|#311d00|#fff|#311d00|#ff3c00|#fff|#311d00', 'Branco e laranja|#fff|#311d00|#ff3c00|#ff3c00|#ff3c00|#fff|#311d00', 'Marrom total|#311d00|#ff3c00|#311d00|#311d00|#311d00|#311d00|#ff3c00'],
PIT: ['Casa|#101820|#fff|#ffb612|#101820|#101820|#101820|#ffb612', 'Fora|#fff|#101820|#ffb612|#101820|#101820|#101820|#ffb612', 'Preto total|#101820|#ffb612|#101820|#101820|#101820|#101820|#ffb612', 'Retrô dourado|#ffb612|#101820|#c9b48a|#101820|#ffb612|#101820|#101820'],
HOU: ['Casa|#03202f|#fff|#fff|#03202f|#03202f|#03202f|#a71930', 'Fora|#fff|#03202f|#03202f|#03202f|#03202f|#03202f|#a71930', 'Battle Red|#a71930|#fff|#fff|#a71930|#a71930|#a71930|#03202f', 'Marinho H-Town|#03202f|#6cace4|#03202f|#03202f|#03202f|#6cace4|#6cace4', 'Rivalries|#fff|#6cace4|#fff|#6cace4|#fff|#5b9fd6|#6cace4'],
IND: ['Casa|#003a78|#fff|#fff|#003a78|#fff|#9aa0a6|#003a78', 'Fora|#fff|#003a78|#fff|#003a78|#fff|#9aa0a6|#003a78', 'Indiana Nights|#002c5f|#fff|#002c5f|#111111|#111111|#111111|#003a78', 'Anvil Strike|#3a3d42|#fff|#3a3d42|#3a3d42|#1f55a8|#3a3d42|#fff'],
JAX: ['Casa|#006778|#fff|#fff|#006778|#111111|#111111|#d7a22a', 'Fora|#fff|#006778|#fff|#006778|#111111|#111111|#d7a22a', 'Preto|#111111|#fff|#111111|#111111|#111111|#111111|#006778', 'Prowler|#00839c|#fff|#fff|#111111|#111111|#111111|#d7a22a', 'Bold City|#f1efe6|#006778|#111111|#006778|#007f8f|#d7a22a|#d7a22a'],
TEN: ['Casa|#4b92db|#fff|#fff|#4b92db|#fff|#4b92db|#c8102e', 'Fora|#fff|#4b92db|#fff|#4b92db|#fff|#4b92db|#c8102e', 'Branco e azul|#fff|#4b92db|#4b92db|#4b92db|#fff|#4b92db|#c8102e', 'Music City|#0c2340|#4b92db|#0c2340|#0c2340|#4b92db|#0c2340|#0c2340'],
DEN: ['Casa|#fb4f14|#fff|#fff|#fb4f14|#0a2343|#0a2343|#fb4f14', 'Fora|#fff|#0a2343|#fff|#fb4f14|#0a2343|#0a2343|#fb4f14', 'Marinho|#0a2343|#fb4f14|#0a2343|#0a2343|#0a2343|#0a2343|#fb4f14', 'Retrô 1977|#fc4c02|#fff|#fff|#fc4c02|#1d4f91|#9aa0a6|#fc4c02', 'Neve|#fff|#fb4f14|#fff|#fff|#fff|#fff|#fb4f14'],
KC: ['Casa|#e31837|#fff|#fff|#e31837|#e31837|#fff|#e31837', 'Fora|#fff|#e31837|#e31837|#e31837|#e31837|#fff|#e31837', 'Vermelho total|#e31837|#fff|#e31837|#e31837|#e31837|#fff|#e31837', 'Branco total|#fff|#e31837|#fff|#e31837|#e31837|#fff|#e31837'],
LV: ['Casa|#0a0a0a|#fff|#a5acaf|#0a0a0a|#b4babd|#8b9296|#0a0a0a', 'Fora|#fff|#0a0a0a|#a5acaf|#0a0a0a|#b4babd|#8b9296|#0a0a0a', 'Branco e prata|#fff|#8b9296|#fff|#fff|#b4babd|#8b9296|#0a0a0a'],
LAC: ['Casa|#0080c6|#fff|#ffc20e|#0080c6|#fff|#ffc20e|#ffc20e', 'Fora|#fff|#0080c6|#ffc20e|#0080c6|#fff|#ffc20e|#ffc20e', 'Super Chargers|#0c2340|#fff|#0c2340|#0c2340|#0c2340|#0c2340|#ffc20e', 'Charger Power|#ffc20e|#0080c6|#ffc20e|#ffc20e|#fff|#ffc20e|#0080c6', 'Azul e branco|#0080c6|#fff|#fff|#0080c6|#fff|#ffc20e|#ffc20e'],
DAL: ['Casa|#fff|#003594|#a9b7b5|#003594|#b0b7bc|#9aa0a6|#003594', 'Marinho|#041e42|#fff|#b0b7bc|#041e42|#b0b7bc|#9aa0a6|#003594', 'Branco total|#fff|#003594|#fff|#fff|#fff|#fff|#003594', 'Retrô de Ação de Graças|#0a2f6b|#fff|#fff|#0a2f6b|#fff|#9aa0a6|#0a2f6b'],
NYG: ['Casa|#0b2f86|#fff|#fff|#0b2f86|#0b2265|#9aa0a6|#a71930', 'Fora|#fff|#a71930|#b7bcc0|#a71930|#0b2265|#9aa0a6|#a71930', 'Retrô anos 80|#1b3f9c|#fff|#fff|#a71930|#0b2f86|#fff|#a71930', 'Branco total|#fff|#0b2265|#fff|#0b2265|#0b2265|#9aa0a6|#a71930'],
PHI: ['Casa|#004c54|#fff|#fff|#004c54|#004c54|#0a0a0a|#a5acaf', 'Fora|#fff|#004c54|#004c54|#004c54|#004c54|#0a0a0a|#a5acaf', 'Preto|#111111|#fff|#111111|#111111|#111111|#111111|#a5acaf', 'Kelly Green|#00703c|#fff|#b7bcc0|#00703c|#00703c|#9aa0a6|#b7bcc0'],
WAS: ['Casa|#5a1414|#fff|#ffb612|#5a1414|#5a1414|#ffb612|#ffb612', 'Fora|#fff|#5a1414|#5a1414|#5a1414|#5a1414|#ffb612|#ffb612', 'Bordô e branco|#5a1414|#fff|#fff|#5a1414|#5a1414|#ffb612|#ffb612', 'Branco total|#fff|#5a1414|#fff|#5a1414|#5a1414|#ffb612|#ffb612', 'Hail Raiser|#141414|#ffb612|#141414|#141414|#1b1b1d|#141414|#ffb612'],
CHI: ['Casa|#0b162a|#fff|#fff|#0b162a|#0b162a|#0b162a|#c83803', 'Fora|#fff|#0b162a|#0b162a|#0b162a|#0b162a|#0b162a|#c83803', 'Laranja|#c83803|#fff|#fff|#0b162a|#c83803|#0b162a|#0b162a', 'Retrô 1936|#0b162a|#c83803|#e9e3d2|#c83803|#0b162a|#9aa0a6|#c83803', 'Rivalries|#0b162a|#c83803|#c83803|#0b162a|#c83803|#0b162a|#0b162a'],
DET: ['Casa|#0076b6|#fff|#0076b6|#0076b6|#b0b7bc|#0076b6|#0076b6', 'Fora|#fff|#0076b6|#0076b6|#0076b6|#b0b7bc|#0076b6|#0076b6', 'Azul e prata|#0076b6|#fff|#b0b7bc|#0076b6|#b0b7bc|#0076b6|#0076b6', 'Motor City Muscle|#141414|#0076b6|#141414|#141414|#0076b6|#141414|#141414', 'Rivalries|#a9b0b5|#22272b|#a9b0b5|#0076b6|#0a84d0|#22272b|#22272b'],
GB: ['Casa|#203731|#fff|#ffb612|#203731|#ffb612|#203731|#203731', 'Fora|#fff|#203731|#ffb612|#203731|#ffb612|#203731|#203731', 'Winter Warning|#fff|#203731|#fff|#fff|#fff|#fff|#203731', 'Retrô marinho|#12284b|#ffb612|#c9a46a|#12284b|#c9a46a|#203731|#c9a46a'],
MIN: ['Casa|#4f2683|#fff|#fff|#4f2683|#4f2683|#4f2683|#fff', 'Fora|#fff|#4f2683|#fff|#4f2683|#4f2683|#4f2683|#fff', 'Roxo total|#4f2683|#ffc62f|#4f2683|#4f2683|#4f2683|#4f2683|#ffc62f', 'Winter Warrior|#fff|#4f2683|#fff|#fff|#fff|#fff|#4f2683', 'Clássico|#582c94|#fff|#fff|#582c94|#582c94|#9aa0a6|#fff'],
ATL: ['Casa|#a71930|#fff|#fff|#a71930|#111111|#111111|#a71930', 'Fora|#fff|#a71930|#111111|#111111|#111111|#111111|#a71930', 'Branco total|#fff|#a71930|#fff|#fff|#111111|#111111|#a71930', 'Retrô 1966|#111111|#fff|#fff|#111111|#a71930|#9aa0a6|#fff'],
CAR: ['Casa|#101820|#fff|#b7bcc0|#101820|#b7bcc0|#101820|#101820', 'Fora|#fff|#101820|#fff|#0085ca|#b7bcc0|#101820|#101820', 'Azul|#0085ca|#fff|#b7bcc0|#0085ca|#b7bcc0|#101820|#101820', 'Preto total|#101820|#0085ca|#101820|#101820|#101820|#101820|#0085ca'],
NO: ['Casa|#101820|#d3bc8d|#d3bc8d|#101820|#d3bc8d|#101820|#101820', 'Fora|#fff|#a98d54|#101820|#101820|#d3bc8d|#101820|#101820', 'Preto total|#101820|#d3bc8d|#101820|#101820|#101820|#101820|#d3bc8d', 'Branco e ouro|#fff|#a98d54|#fff|#fff|#d3bc8d|#101820|#101820'],
TB: ['Casa|#d50a0a|#fff|#5a534c|#d50a0a|#6b635b|#34302b|#d50a0a', 'Fora|#fff|#d50a0a|#fff|#d50a0a|#6b635b|#34302b|#d50a0a', 'Pewter|#4a443e|#fff|#4a443e|#4a443e|#6b635b|#34302b|#d50a0a', 'Creamsicle|#ff7900|#fff|#fff|#ff7900|#fff|#9aa0a6|#ff7900'],
ARI: ['Casa|#97233f|#fff|#97233f|#97233f|#fff|#8b9296|#97233f', 'Fora|#fff|#97233f|#fff|#97233f|#fff|#8b9296|#97233f', 'Preto|#111111|#fff|#111111|#111111|#111111|#111111|#97233f', 'Built to Last|#f2e9da|#b0673a|#f2e9da|#f2e9da|#fff|#b0673a|#b0673a'],
LAR: ['Casa|#003594|#fff|#ffd100|#003594|#003594|#003594|#ffd100', 'Fora|#fff|#003594|#fff|#fff|#003594|#003594|#ffd100', 'Sol|#ffd100|#003594|#003594|#ffd100|#003594|#003594|#ffd100', 'Fearsome|#fff|#003594|#fff|#003594|#12367a|#9aa0a6|#fff', 'Midnight Mode|#0d1b36|#fff|#0d1b36|#0d1b36|#0d1b36|#0d1b36|#ffd100'],
SF: ['Casa|#aa0000|#fff|#b3995d|#aa0000|#b3995d|#8b9296|#aa0000', 'Fora|#fff|#aa0000|#b3995d|#aa0000|#b3995d|#8b9296|#aa0000', 'Retrô 1994|#c8102e|#fff|#fff|#c8102e|#b3995d|#8b9296|#c8102e', 'Rivalries preto|#111111|#b3995d|#111111|#111111|#111111|#111111|#b3995d'],
SEA: ['Casa|#0a2342|#fff|#0a2342|#0a2342|#0a2342|#0a2342|#69be28', 'Fora|#fff|#0a2342|#0a2342|#0a2342|#0a2342|#0a2342|#69be28', 'Action Green|#69be28|#0a2342|#69be28|#69be28|#0a2342|#0a2342|#69be28', 'Retrô anos 90|#1f4fa3|#fff|#b7bcc0|#1f4fa3|#b7bcc0|#1f4fa3|#1e8449'],
};
const PARTES = [['ca', 'Camisa'], ['nu', 'Número e detalhes'], ['cl', 'Calça'], ['me', 'Meião'], ['cp', 'Capacete'], ['mk', 'Grade do capacete'], ['fx', 'Faixa do capacete']];
const hex6 = c => /^#[0-9a-f]{3}$/i.test(c) ? '#' + c.slice(1).replace(/./g, '$&$&') : c;
const UNIS = TIMES.map(x => (UNI_TXT[x[0]] || []).map((l, k) => { const c = l.split('|'); return { id: 'o' + k, n: c[0], ...Object.fromEntries(PARTES.map(([p], i) => [p, hex6(c[i + 1])])) }; }));

// ---- escolhas da pessoa: por time, dentro da carreira ----
const uniT = (i = G.eu) => { G.uni = G.uni || {}; return G.uni[i] = G.uni[i] || { casa: 'o0', fora: 'o1', meus: [] }; };
const kitsDe = i => [...UNIS[i], ...(G && i === G.eu ? uniT(i).meus : [])];
const kitId = (i, id) => kitsDe(i).find(k => k.id === id) || UNIS[i][0];
const kitJogo = j => { const c = j.h === G.eu, u = uniT(); return kitId(G.eu, G.uj && G.uj.a === G.ano && G.uj.s === j.s ? G.uj.id : c ? u.casa : u.fora); };
const distCor = (a, b) => { const p = c => [1, 3, 5].map(k => parseInt(cor(c).slice(k, k + 2), 16)), x = p(a), y = p(b); return Math.hypot((x[0] - y[0]) * .9, (x[1] - y[1]) * 1.2, (x[2] - y[2]) * .8); };
// o adversário veste o uniforme normal dele, às vezes um alternativo em casa, e troca se as camisas se confundirem
function kitRival(j, meu) {
  const i = j.h === G.eu ? j.a : j.h, L = UNIS[i], casa = j.h === i; let k = casa ? (L.length > 2 && (j.id * 7919 + G.ano) % 7 === 0 ? L[2 + j.id % (L.length - 2)] : L[0]) : L[1];
  if (distCor(k.ca, meu.ca) < 120) { const o = [L[0], L[1]].filter(x => distCor(x.ca, meu.ca) >= 120)[0]; k = o || [...L].sort((a, b) => distCor(b.ca, meu.ca) - distCor(a.ca, meu.ca))[0]; }
  if (distCor(k.ca, meu.ca) < 90) k = lum(cor(meu.ca)) > .5 ? { ...k, ca: '#1b1b1d', nu: '#ffffff' } : { ...k, ca: '#ffffff', nu: '#1b1b1d' };
  return k;
}
const kitsPartida = j => { const m = kitJogo(j), r = kitRival(j, m); return j.h === G.eu ? [m, r] : [r, m]; };
// capacete mostrado fora de campo: o de casa, a não ser que as cores do time tenham sido trocadas
function capaceteDe(t) { if (t.i === undefined || !UNIS[t.i] || String(t.c1).toLowerCase() !== TORIG[t.i][5].toLowerCase()) return null; return G && t.i === G.eu ? kitId(t.i, uniT().casa) : UNIS[t.i][0]; }
// anel do botão: a calça, ou outra cor do uniforme que apareça sobre a camisa
const anelDe = k => [k.cl, k.cp, k.nu].find(c => distCor(c, k.ca) > 90) || (lum(cor(k.ca)) > .5 ? '#15150f' : '#ffffff');

// ---- desenhos ----
function boneco(k, num = 12, w = 110) {
  const c = p => cor(k[p]), O = 'stroke="#15150f" stroke-width="2.4" stroke-linejoin="round"', T_ = c('nu');
  return `<svg class="bon" width="${w}" height="${w * 1.72}" viewBox="0 0 120 206" aria-hidden="true">
  <path d="M42 170l-3 20h17l3-20zM78 170l3 20H64l-3-20z" fill="${c('me')}" ${O}/><path d="M38 188h18l1 10H31c0-5 3-8 7-10zM82 188H64l-1 10h26c0-5-3-8-7-10z" fill="#1c1c1a" ${O}/>
  <path d="M37 112h46l3 28-4 32H62l-2-34-2 34H38l-4-32z" fill="${c('cl')}" ${O}/><path d="M37 116l-1 26 3 28M83 116l1 26-3 28" fill="none" stroke="${T_}" stroke-width="3.4"/><path d="M37 112h46v5H37z" fill="#1c1c1a"/>
  <path d="M19 78l-3 24 5 16 9-2-2-14 5-20zM101 78l3 24-5 16-9-2 2-14-5-20z" fill="#5a4a3e" ${O}/><path d="M15 100l1 14 6 9 9-4-2-12zM105 100l-1 14-6 9-9-4 2-12z" fill="#f4f1e6" ${O}/>
  <path d="M44 46L24 53c-7 4-10 14-10 28l18 5 4-10 1 37h46l1-37 4 10 18-5c0-14-3-24-10-28l-20-7z" fill="${c('ca')}" ${O}/>
  <path d="M15.500 74l18 5M104.500 74l-18 5" stroke="${T_}" stroke-width="4"/><path d="M45 46q15 13 30 0" fill="none" stroke="${T_}" stroke-width="4"/>
  <text x="60" y="97" font-family="Saira Extra Condensed,Arial Narrow,sans-serif" font-weight="800" font-size="38" text-anchor="middle" fill="${T_}">${num}</text>
  <path d="M36 33C34 14 46 4 60 4s26 10 24 29l-3 13q-21 9-42 0z" fill="${c('cp')}" ${O}/><path d="M56 4.500h8V24h-8z" fill="${c('fx')}"/><path d="M44 27q16-7 32 0l-2 15q-14 7-28 0z" fill="#1c1c1a"/>
  <path d="M43 33h34M44 40h32M52 26v20M60 25v22M68 26v20" stroke="${c('mk')}" stroke-width="2.600" stroke-linecap="round"/><path d="M42 16q4-6 10-8" stroke="#fff" stroke-width="3" stroke-linecap="round" fill="none" opacity=".45"/></svg>`;
}
const botao = (k, num = 12, w = 34) => `<svg width="${w}" height="${w}" viewBox="0 0 34 34" aria-hidden="true"><circle cx="17" cy="17" r="15.500" fill="${cor(anelDe(k))}" stroke="#15150f" stroke-width="1.600"/><circle cx="17" cy="17" r="11.500" fill="${cor(k.ca)}"/><text x="17" y="22.500" font-family="Saira Extra Condensed,Arial Narrow,sans-serif" font-weight="800" font-size="16" text-anchor="middle" fill="${cor(k.nu)}">${num}</text></svg>`;

// ---- logos no lugar dos capacetes ----
let usaLogos = true; try { usaLogos = localStorage.getItem('qd-logos') !== '0'; } catch (e) {}
const logoDe = i => usaLogos && i !== undefined ? LOGO[i] : undefined;
const escudo = (t, w, flip) => logoDe(t.i) ? `<img class="esc" src="${logoDe(t.i)}" alt="" style="width:${w}px;height:${Math.round(w * .86)}px">` : helm(t, w, flip);
const ckLogos = () => `<label class="ck"><input type="checkbox" data-c="logos" ${usaLogos ? 'checked' : ''}><span>Usar o pacote de logos<small>Mostra as logos no confronto, no topo e no placar. Sem o pacote aparecem os capacetes.</small></span></label>`;

// ---- telas ----
const numU = () => { const q = Pj(meu().dep && meu().dep.QB && meu().dep.QB[0]); return q ? q.num : 12; };
const cartaU = (k, at, a, x) => `<button data-a="${a}" data-x="${x}" aria-pressed="${at}" class="ku">${boneco(k, numU(), 62)}<b>${esc(k.n)}</b></button>`;
function vUniformes() {
  const u = uniT(), t = meu(); return `<section class="p"><div class="cab"><div><h3>Uniformes do ${esc(t.no)}</h3><p class="mu">O botão de cada jogador em campo usa a cor da camisa, com a calça no anel.</p></div>${b('uniedita', 'Criar uniforme', 'novo', 'go')}</div>
  <div class="unis">${kitsDe(G.eu).map(k => `<div class="uni"><div class="uf">${boneco(k, numU(), 112)}${botao(k, numU(), 40)}</div><b>${esc(k.n)}</b><div class="li"><button class="b mi" data-a="unidef" data-x="casa|${k.id}" aria-pressed="${u.casa === k.id}">Em casa</button><button class="b mi" data-a="unidef" data-x="fora|${k.id}" aria-pressed="${u.fora === k.id}">Fora</button>${b('uniedita', 'Personalizar', k.id, 'mi')}</div></div>`).join('')}</div>
  <p class="sm mu" style="margin-top:12px">Cores aproximadas dos uniformes de 2026. Antes de cada partida dá para escolher outro.</p></section>`;
}
// escolha antes do jogo e durante a partida
function escolheU(j, acao) { const K = kitsPartida(j), m = j.h === G.eu ? 0 : 1, r = T(m ? j.h : j.a); return `<div><div class="cab"><h3>Uniforme</h3><div class="li sm">${botao(K[m], numU())} contra ${botao(K[1 - m], 10)} <span>${esc(r.no)}, ${esc(K[1 - m].n.toLowerCase())}</span></div></div><div class="kus">${kitsDe(G.eu).map(k => cartaU(k, k.id === K[m].id, acao, k.id)).join('')}<button class="ku" data-a="uniedita" data-x="${K[m].id}"><span class="mais">+</span><b>Personalizar</b></button></div></div>`; }
let ED = null;   // uniforme em edição
function dEditaU() {
  const y = $('#dlg').open ? $('#dlg').scrollTop : 0, t = meu(), base = [...new Set([t.c1, t.c2, '#ffffff', '#111111', '#a5acaf', ...UNIS[G.eu].flatMap(k => PARTES.map(([p]) => k[p]))].map(c => cor(c).toLowerCase()))].reduce((L, c) => L.every(x => distCor(x, c) > 34) ? [...L, c] : L, []).slice(0, 8);
  dlg('<div><h2>Personalizar uniforme</h2></div>', `<div class="edu"><div class="uf fixa" id="eduf">${boneco(ED.k, numU(), 150)}${botao(ED.k, numU(), 52)}</div><div style="display:grid;gap:12px"><label class="f"><span>Nome</span><input id="edn" value="${esc(ED.k.n)}" maxlength="28" autocomplete="off"></label>
  ${PARTES.map(([p, n]) => `<div class="pt"><label for="ed${p}">${n}</label><input type="color" id="ed${p}" data-i="edcor" data-x="${p}" value="${cor(ED.k[p])}"><div class="sws">${base.map(c => `<button data-a="edsw" data-x="${p}|${c}" aria-label="${n} ${c}" aria-pressed="${c === cor(ED.k[p]).toLowerCase()}" style="background:${c}"></button>`).join('')}</div></div>`).join('')}</div></div>
  <div class="li">${b('edok', 'Salvar uniforme', '', 'go')}${ED.k.id[0] === 'm' && !ED.novo ? b('edapaga', 'Apagar', '', 'no') : ''}${b('edsai', 'Cancelar')}</div>`, cor(t.c1)); $('#dlg').scrollTop = y;
}
function marcaEd(p) { document.querySelectorAll(`[data-a=edsw][data-x^="${p}|"]`).forEach(e => e.setAttribute('aria-pressed', e.dataset.x === p + '|' + ED.k[p].toLowerCase())); }
function pintaEd() { const e = $('#eduf'); if (e) e.innerHTML = boneco(ED.k, numU(), 150) + botao(ED.k, numU(), 52); }
function voltaEd() { const v = ED.de; ED = null; if (v === 'pre') jogar(); else if (v === 'jogo') dUniM(); else { fechaD(); render(); } }
function dUniM() { dlg('<div><h2>Uniforme da partida</h2><span>Troca os botões na hora</span></div>', escolheU(P.j, 'uniagora')); }
function vesteCampo() { P.kits = kitsPartida(P.j); P.campo.kits = P.kits; P.campo.pinta(); pPlacar(); }
function acoesUni() {
  Object.assign(AC, {
    unidef(x) { const [k, id] = x.split('|'); uniT()[k] = id; muda(); },
    uniescolhe(x) { const j = jogoDe(G.eu); G.uj = { a: G.ano, s: j.s, id: x }; autosave(); const y = $('#dlg').scrollTop; jogar(); $('#dlg').scrollTop = y; const e = [...document.querySelectorAll('[data-a=uniescolhe]')].find(e => e.dataset.x === x); if (e) e.focus({ preventScroll: true }); },
    uniagora(x) { G.uj = { a: P.ano, s: P.j.s, id: x }; vesteCampo(); dUniM(); }, muni: dUniM,
    uniedita(x) { const o = x === 'novo' ? UNIS[G.eu][0] : kitId(G.eu, x), meuK = o.id[0] === 'm' && x !== 'novo', n = uniT().meus.length + 1; ED = { novo: !meuK, de: P ? 'jogo' : $('#dlg').open ? 'pre' : 'clube', k: { ...o, id: meuK ? o.id : 'm' + Date.now().toString(36), n: meuK ? o.n : 'Meu uniforme ' + n } }; dEditaU(); },
    edsw(x) { const [p, c] = x.split('|'); ED.k.n = $('#edn').value; ED.k[p] = c; $('#ed' + p).value = c; pintaEd(); marcaEd(p); },
    edok() { const u = uniT(); ED.k.n = limpaTexto($('#edn').value.trim()).slice(0, 28) || 'Meu uniforme'; const i = u.meus.findIndex(k => k.id === ED.k.id); if (i >= 0) u.meus[i] = ED.k; else { if (u.meus.length >= 12) return aviso('Você já tem 12 uniformes próprios. Apague um antes de criar outro.'); u.meus.push(ED.k); }
      if (ED.de !== 'clube') { const j = P ? P.j : jogoDe(G.eu); G.uj = { a: P ? P.ano : G.ano, s: j.s, id: ED.k.id }; } const n = ED.k.n; autosave(); if (P) vesteCampo(); voltaEd(); aviso(`${n} salvo.`); },
    edapaga() { const u = uniT(); u.meus = u.meus.filter(k => k.id !== ED.k.id); if (u.casa === ED.k.id) u.casa = 'o0'; if (u.fora === ED.k.id) u.fora = 'o1'; autosave(); if (P) vesteCampo(); voltaEd(); }, edsai: voltaEd,
  });
  Object.assign(CH, { logos(e) { usaLogos = e.checked; try { localStorage.setItem('qd-logos', usaLogos ? '1' : '0'); } catch (x) {} if ($('#plogos')) personaliza(true); else render(); } });
}
