// O que mudou em cada atualização e como funciona. A mais nova vem primeiro: toda mudança no jogo ganha uma entrada aqui.
// x: [título, como funciona, tela para abrir]
const NOVID = [
  { id: 'pranchetas', d: '1 de janeiro de 2027', t: 'Pranchetas e finanças', r: 'Uma moeda de gestão para você escolher o que é mais importante, e um caixa que exige planejamento.', x: [
    ['Pranchetas', 'É a moeda da sua carreira. Começa com 10, não tem limite e cada jogo salvo tem a sua. Você ganha com o trabalho de cada três semanas, em vitórias, clássicos, prêmios, metas e títulos.', 'clube|pra'],
    ['Onde elas entram', 'Obras, olheiros, contratação de técnicos, segurar um coordenador, conversas extras no vestiário e agentes livres de geral 80 ou mais. Também apressam uma obra ou a volta de um lesionado.', 'clube|pra'],
    ['Manutenção', 'Quanto maior o nível da estrutura, mais ela custa por ano. Antes de ampliar, veja se o caixa aguenta.', 'clube|fin'],
    ['Repasse da liga', 'Uma parte do dinheiro é dividida entre os times, e quem vence menos recebe mais. Assim uma temporada ruim não afunda o clube.', 'clube|fin'],
    ['Bônus de assinatura', 'Contratos a partir de US$ 8 mi por ano pagam um bônus na hora, em dinheiro do caixa. Aparece na negociação.', 'mercado|livres'],
    ['Relatório financeiro', 'Saldo inicial, receitas, despesas e saldo atual, com os anos anteriores para comparar. Com o caixa negativo, a diretoria perde a confiança.', 'clube|fin']] },
  { id: 'obras', d: '1 de janeiro de 2027', t: 'Obras com prazo', r: 'Melhorar a estrutura leva semanas.', x: [['Prazo', 'Cada melhoria tem um tempo de construção, e o nível só sobe quando fica pronta. Uma obra e uma busca de olheiros por vez, até três por temporada.', 'clube|obras']] },
  { id: 'extra', d: '1 de janeiro de 2027', t: 'Ponto extra à vista', r: 'O campo e o placar dizem se entrou ou não.', x: [['Faixa e selo', 'Depois do touchdown, uma faixa mostra o resultado do chute de 1 ponto ou da conversão de 2, e um selo no placar mostra o que mudou.', '']] },
  { id: 'cenas', d: '1 de janeiro de 2027', t: 'Simulações com cena', r: 'O jogo simulado passa em poucos segundos.', x: [['Só o resultado', 'A bola anda, o placar sobe e a chance de vitória muda. Dá para pular.', ''], ['Avançar semanas', 'Cada semana mostra o confronto, e a faixa da temporada vai sendo pintada.', 'painel'], ['Som sem cortes', 'A música e o estádio são preparados antes, para não travar no celular.', 'opcoes']] },
  { id: 'musica', d: '31 de dezembro de 2026', t: 'Música, sons e animações', r: 'Música calma no menu e torcida que comemora os seus pontos.', x: [['Controles', 'Em Opções você liga, desliga e regula cada som, e escolhe quanta animação quer.', 'opcoes']] },
  { id: 'desafios', d: '31 de dezembro de 2026', t: 'Modo desafio', r: 'Onze situações prontas com medalhas.', x: [['Onde fica', 'No menu inicial. O desafio da semana começa igual para todo mundo.', '']] },
  { id: 'ritmo', d: '31 de dezembro de 2026', t: 'Equilíbrio e ritmo', r: 'Dificuldades mais distintas e avanço de várias semanas.', x: [['Avançar semanas', 'No Painel, ao lado de Jogar. Para sozinho quando algo precisa de você.', 'painel']] },
  { id: 'resumo', d: '31 de dezembro de 2026', t: 'Resumo da temporada', r: 'O ano inteiro numa tela, com imagem para compartilhar.', x: [['Quando sai', 'Depois do Super Bowl, no balanço do ano. Os antigos ficam em Carreira.', 'carreira|eu']] },
  { id: 'coord', d: '31 de dezembro de 2026', t: 'Coordenadores e auxiliar', r: 'Uma comissão com esquema próprio e um auxiliar que assume o que você não quer fazer.', x: [['Coordenadores', 'Cada um tem esquema e estilo. Jogar no esquema dele rende mais.', 'clube|com'], ['Auxiliar', 'Ligue as áreas que ele deve cuidar sozinho.', 'aux']] },
];
const vistaNov = () => { try { return localStorage.getItem('qd-novid') === NOVID[0].id; } catch (e) { return true; } }, marcaNov = () => { try { localStorage.setItem('qd-novid', NOVID[0].id); } catch (e) {} };
const abreNov = v => v.includes('|') ? b('sub', 'Abrir', v, 'mi') : b('ir', 'Abrir', v, 'mi');
const itensNov = (n, bt = 1) => n.x.map(([t, x, v]) => `<div class="item"><div><b>${t}</b><div class="mu">${x}</div></div>${bt && v ? abreNov(v) : ''}</div>`).join('');
const segGuia = at => `<div class="seg" style="margin-top:12px">${[['guia', 'Guia'], ['novid', 'Atualizações']].map(([k, n]) => `<button data-a="ir" data-x="${k}" aria-pressed="${at === k}">${n}</button>`).join('')}</div>`;
function vNovid() {
  const n = NOVID[0]; marcaNov(); return `<section class="p"><h2>Atualizações</h2><p class="mu">O que mudou no jogo e como funciona.</p>${segGuia('novid')}</section>
  <section class="p nov1"><span class="sm">Última atualização, ${n.d}</span><h2>${n.t}</h2><p>${n.r}</p>${itensNov(n)}</section>
  ${NOVID.slice(1).map((n, i) => `<details class="p gu" ${i ? '' : 'open'}><summary><h3>${n.t}</h3></summary><p class="sm mu">${n.d}. ${n.r}</p>${itensNov(n)}</details>`).join('')}${VERSAO ? `<p class="sm mu" style="text-align:center">Versão do jogo: ${VERSAO}</p>` : ''}`;
}
// aviso no Painel até a pessoa abrir; quem acabou de começar não precisa dele
const cardNov = () => vistaNov() || (G.sem === 1 && !G.hist.length && !G.jogos.some(j => j.d)) ? '' : `<section class="p nov0"><div><b>O jogo foi atualizado: ${NOVID[0].t.toLowerCase()}</b><div class="sm">${NOVID[0].r}</div></div><div class="li">${b('ir', 'Ver como funciona', 'novid', 'go')}${b('novok', 'Depois', '', 'mi')}</div></section>`;
function acoesNovid() { VIEWS.novid = vNovid; Object.assign(AC, { novok() { marcaNov(); render(); }, novdlg() { const n = NOVID[0]; marcaNov(); dlg(`<div><h2>${n.t}</h2><span>${n.d}</span></div>`, `<p>${n.r}</p>${itensNov(n, 0)}<p class="sm mu">As anteriores ficam dentro da carreira, em Guia, Atualizações.</p>`); } }); }
