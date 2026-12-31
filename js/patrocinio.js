// Patrocínios: marcas inventadas que brincam com nomes conhecidos, e contratos que nunca saem iguais.
// nome;ramo;cor do selo
const MARCAS = `Naique;material esportivo;#111111
Adibas;material esportivo;#1d4fa3
Under Armadura;material esportivo;#7a1420
Pepsa;refrigerantes;#17479e
Coca-Gola;refrigerantes;#c8102e
Gatorata;isotônicos;#e8730c
Red Búfalo;energéticos;#1b2a6b
Monstro Energia;energéticos;#3d8b1f
Budvaiser;cervejas;#a3161c
Cooros Leve;cervejas;#5f7f95
McDonaldo;lanchonetes;#c58a00
Burguer Quingue;lanchonetes;#b5481c
Subuei;lanchonetes;#0f7a3d
Istarbaques;cafés;#0b5a3c
Dorritos;salgadinhos;#c9481b
Microsófita;tecnologia;#2f6fb5
Amazonas Prime;loja virtual;#2b3a4a
Appou;celulares;#5b5f66
Samsungue;celulares;#1a3fa0
Góguel;tecnologia;#2f8a4e
Netfliques;séries e filmes;#a30f16
Ubér;transporte;#1a1a1a
Forde;carros e picapes;#123f86
Toiota;carros e picapes;#b0141e
Tésila;carros elétricos;#8c1a22
Vissa;cartões;#1c2f86
Mastercarde;cartões;#c4561a
Fedéx Expresso;entregas;#4b2a86
Verizonte;internet e telefonia;#b3202a
Gueico Lagarto;seguros;#2c7a4b
Uolmarte;supermercados;#1f5fae
Rome Depot;construção;#c55a12`.split('\n').map(l => { const [n, r, c] = l.split(';'); return { n, r, c }; });
// cada tipo de contrato: rótulo, explicação e as partes, em proporção do valor base [mínimo, máximo]
const TIPOS_PAT = [
  { k: 'fixo', n: 'Garantido', d: 'Tudo fixo, aconteça o que acontecer', p: { f: [.9, 1.12] } },
  { k: 'vit', n: 'Por vitória', d: 'Fixo médio e um bônus a cada vitória', p: { f: [.5, .68], v: [.041, .069] } },
  { k: 'po', n: 'Playoffs', d: 'Fixo baixo e um prêmio se for aos playoffs', p: { f: [.36, .54], p: [.86, 1.32] } },
  { k: 'tit', n: 'Título', d: 'Fixo médio e uma fortuna se vencer o Super Bowl', p: { f: [.6, .76], t: [2.3, 3.7] } },
  { k: 'show', n: 'Espetáculo', d: 'Paga a cada jogo em que o time faz 30 pontos ou mais', p: { f: [.48, .64], x: [.085, .15] } },
  { k: 'meta', n: 'Meta', d: 'Fixo médio e um bônus se cumprir a meta da diretoria', p: { f: [.55, .72], g: [.4, .72] } },
  { k: 'casa', n: 'Estádio cheio', d: 'Paga a cada jogo em casa com 90% de público', p: { f: [.52, .7], c: [.05, .094] } },
];
const PARTES_PAT = { f: 'Fixo na temporada', v: 'Por vitória', p: 'Se for aos playoffs', t: 'Se vencer o Super Bowl', x: 'Por jogo com 30 pontos', g: 'Se cumprir a meta', c: 'Por jogo em casa cheio' };
function ofertasPat() {
  const t = meu(), h = G.hist && G.hist[0], ant = new Set((G.ofPat || []).map(o => o.n)); if (G.patr) ant.add(G.patr.n);
  // vale mais quem é de mercado grande, tem nome e foi bem no ano anterior
  const base = 24 + t.mk * 3.6 + t.rep * .36 + (h && h.eu === G.eu ? Math.max(0, h.nv) * 1.7 : 0), M = shuf(MARCAS.filter(m => !ant.has(m.n))), usados = new Set(), ramos = new Set(), L = [];
  const valor_ = (a, b) => { for (let k = 0; k < 40; k++) { const v = Math.round(base * (a + R() * (b - a)) * 10) / 10; if (v % 1 && !usados.has(v)) { usados.add(v); return v; } } return Math.round(base * b * 10) / 10; };
  for (const y of [TIPOS_PAT[0], ...shuf(TIPOS_PAT.slice(1)).slice(0, 5)]) { const i = M.findIndex(m => !ramos.has(m.r)), m = M.splice(Math.max(0, i), 1)[0]; ramos.add(m.r); const o = { n: m.n, r: m.r, cor: m.c, k: y.k }; for (const p in y.p) o[p] = valor_(...y.p[p]); L.push(o); }
  return shuf(L);
}
// o que cai no caixa depois de cada partida e no fim do ano
function pagaPat(j) {
  const o = G.patr; if (!o) return; const casa = j.h === G.eu, meuP = casa ? j.hs : j.as; if (o.v && venc(j) === G.eu) lanca(meu(), 'Patrocínio', o.v); if (o.x && meuP >= 30) lanca(meu(), 'Patrocínio', o.x); if (o.c && casa && j.s <= 18 && j.pub >= capac(meu()) * .9) lanca(meu(), 'Patrocínio', o.c);
}
function pagaPatFim(ok, campeao) { const o = G.patr; if (!o) return; if (o.g && ok) lanca(meu(), 'Patrocínio', o.g); if (o.t && campeao) lanca(meu(), 'Patrocínio', o.t); }
// quanto pode render num ano muito bom
const tetoPat = o => (o.f || 0) + (o.v || 0) * 14 + (o.p || 0) + (o.t || 0) + (o.x || 0) * 9 + (o.g || 0) + (o.c || 0) * 8;
// carreiras com as propostas antigas recebem as novas, se ainda não assinaram
function renovaPat() { if (G.fase !== 'off' && !G.patr && !(G.ofPat || []).every(o => o.k) || (G.fase !== 'off' && !G.patr && !(G.ofPat || []).length)) G.ofPat = ofertasPat(); }

// ---- tela ----
const selo = o => `<span class="slo" style="background:${cor(o.cor, '#3a4a40')};color:${sobre(cor(o.cor, '#3a4a40'))}">${esc(String(o.n).split(/[\s-]/).map(p => p[0]).join('').slice(0, 2).toUpperCase())}</span>`;
function vPatrocinio() {
  const o = G.patr, val = (o, k) => `<div><b>${din(o[k])}</b><span>${PARTES_PAT[k]}</span></div>`, ks = o => Object.keys(PARTES_PAT).filter(k => o[k]);
  if (o) return `<section class="p"><div class="pth">${selo(o)}<div><h3>${esc(o.n)}</h3><p class="mu">${o.r ? 'Marca de ' + esc(o.r) + '. ' : ''}Contrato até o fim de ${G.ano}.</p></div></div><div class="nums" style="margin:10px 0">${ks(o).map(k => val(o, k)).join('')}</div><p>Já entrou no caixa: <b>${din(meu().fin['Patrocínio'] || 0)}</b>.</p></section>`;
  if (!(G.ofPat || []).length) return '<section class="p"><p>As propostas de patrocínio chegam quando a temporada começar.</p></section>';
  const pode = G.patS !== G.ano + '-' + G.sem; return `<section class="p cab"><p>Escolha uma marca para ${G.ano}. O valor fixo é pago aos poucos, a cada semana: quanto antes assinar, mais entra.</p>${b('patnova', pode ? 'Buscar outras marcas' : 'Novas marcas na próxima semana', '', '', pode ? '' : 'disabled')}</section>
  <div class="g2 pts">${G.ofPat.map((o, i) => { const y = TIPOS_PAT.find(y => y.k === o.k) || {}; return `<section class="p"><div class="pth">${selo(o)}<div><h3>${esc(o.n)}</h3><p class="mu sm">${esc(o.r || '')}</p></div><span class="ptt">${y.n || 'Contrato'}</span></div><p class="sm" style="margin:7px 0">${y.d || esc(o.d || '')}.</p><div class="nums">${ks(o).map(k => val(o, k)).join('')}</div><div class="cab" style="margin:9px 0 0"><span class="sm mu">Num ano ótimo: até ${din(tetoPat(o))}</span>${b('patr', 'Assinar', i, 'go')}</div></section>`; }).join('')}</div>`;
}
function acoesPat() { Object.assign(AC, { patnova() { const k = G.ano + '-' + G.sem; if (G.patr || G.patS === k) return; G.patS = k; G.ofPat = ofertasPat(); muda(); aviso('Seis marcas novas mandaram propostas.'); } }); }
