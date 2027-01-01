// Menu em cinco grupos. No computador todas as telas ficam numa linha, separadas por grupo; em telas menores há uma barra fixa embaixo.
const PAGS = { painel: 'Painel', msgs: 'Mensagens', guia: 'Guia', opcoes: 'Opções', elenco: 'Elenco', tatica: 'Tática', treino: 'Treino', aux: 'Auxiliar', agenda: 'Jogos', tabela: 'Classificação', stats: 'Estatísticas', mercado: 'Mercado', draft: 'Draft', clube: 'Clube', carreira: 'Carreira' };
const GRUPOS_M = [['ini', 'Início', ['painel', 'msgs', 'guia', 'opcoes']], ['time', 'Time', ['elenco', 'tatica', 'treino', 'aux']], ['liga', 'Liga', ['agenda', 'tabela', 'stats']], ['merc', 'Mercado', ['mercado', 'draft']], ['club', 'Clube', ['clube', 'carreira']]];
const grupoDe = v => v === 'resumo' ? 'club' : (GRUPOS_M.find(g => g[2].includes(v)) || GRUPOS_M[0])[0];
const ICM = {
  ini: '<path d="M3.500 11L12 4l8.500 7M6 9.500V20h12V9.500M10 20v-5.500h4V20"/>', time: '<path d="M12 3l7.500 2.500V11c0 5-3.200 8.300-7.500 10-4.300-1.700-7.500-5-7.500-10V5.500zM9 11.500h6M12 8.500v6"/>', liga: '<path d="M7.500 4h9v5.500a4.500 4.500 0 01-9 0zM7.500 6H4c0 3 1.200 4.800 3.800 5M16.500 6H20c0 3-1.200 4.800-3.800 5M12 14v3.500M8.500 20.500h7M9.500 20.500c0-2 1-3 2.500-3s2.500 1 2.500 3"/>',
  merc: '<path d="M4 8.500h14.500M15 4.500l4 4-4 4M20 15.500H5.500M9 11.500l-4 4 4 4"/>', club: '<path d="M3 20h18M5 20V9.500L12 5l7 4.500V20M9 20v-5h6v5M9 11.500h.1M15 11.500h.1"/>', guia: '<circle cx="12" cy="12" r="9"/><path d="M9.300 9.300a2.800 2.800 0 115 1.700c-.8.8-2.300 1.200-2.300 2.700M12 17h.1"/>', opcoes: '<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2.200"/><circle cx="9" cy="17" r="2.200"/>',
};
const icm = (k, w = 24) => `<svg width="${w}" height="${w}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICM[k]}</svg>`;
// o que pede atenção em cada grupo
function avisosMenu() { const n = G.inbox.filter(m => !m.l).length, P_ = (G.prop || []).length; return { ini: n, merc: P_, time: (G.ttp ? 1 : 0) + (G.fase !== 'off' && problemas().length ? 1 : 0), msgs: n, mercado: P_ }; }
const selo_n = n => n ? `<span class="n">${n > 99 ? '99+' : n}</span>` : '';
function menuTopo(av) {
  const g0 = grupoDe(U.v), bt = (k, ic) => `<button data-a="ir" data-x="${k}" ${U.v === k || (k === 'guia' && U.v === 'novid') ? 'aria-current="page"' : ''} ${ic ? `class="nic" title="${PAGS[k]}"` : ''}>${ic ? icm(k, 23) : ''}<span class="ntx">${PAGS[k]}</span>${k === 'msgs' || k === 'mercado' ? selo_n(av[k]) : ''}</button>`;
  return `<nav class="nav" aria-label="Telas"><div class="in">${GRUPOS_M.map(([g, n, L]) => `<div class="ng ${g === g0 ? 'at' : ''}" role="group" aria-label="${n}">${L.filter(k => k !== 'guia' && k !== 'opcoes').map(k => bt(k)).join('')}</div>`).join('')}<div class="ng ut ${g0 === 'ini' ? 'at' : ''}">${bt('guia', 1)}${bt('opcoes', 1)}</div><img class="marca" src="img/logo.svg" alt="Quarta Descida"></div></nav>`;
}
function menuBaixo(av) { const g0 = grupoDe(U.v); return `<nav class="barra" aria-label="Grupos">${GRUPOS_M.map(([g, n]) => `<button data-a="grupo" data-x="${g}" ${g === g0 ? 'aria-current="true"' : ''}><span class="bi">${icm(g)}${selo_n(av[g])}</span>${n}</button>`).join('')}</nav>`; }

// ---- dicas: na primeira visita a cada tela ----
const SUB_0 = { elenco: 'jog', tatica: 'esc', agenda: 'cal', stats: 'jog', mercado: 'livres', clube: 'fin', carreira: 'eu' };
const DICAS = {
  'elenco|jog': ['Seu elenco', 'Toque no título de uma coluna para ordenar e no nome para abrir a ficha, onde você renova, negocia, conversa ou dispensa. O desenho ao lado do nome é a personalidade.'],
  'elenco|vest': ['Vestiário', 'A moral do grupo vale na partida. Você conversa com até três jogadores por semana, e a mesma fala funciona com uns e irrita outros.'],
  'elenco|fora': ['Fora dos 53', 'Machucados de três semanas ou mais podem ir para a reserva e liberar a vaga. No time de treino, jovens evoluem sozinhos até você promover.'],
  'tatica|esc': ['Escalação', 'O auxiliar escala os melhores. Para mudar, toque em dois jogadores da mesma posição e eles trocam de lugar.'],
  'tatica|plano': ['Plano de jogo', 'Procure esquemas com encaixe alto: o número diz quanto o seu elenco combina com cada um.'],
  'tatica|ordens': ['Ordens automáticas', 'São regras que o auxiliar cumpre sozinho na partida, como segurar o relógio quando você vence no fim.'],
  treino: ['Treino', 'Cada jogador em treino melhora um atributo aos poucos. O auxiliar já cuida disso. Se quiser decidir, toque em Eu escolho.'],
  aux: ['Auxiliar', 'Escolha o que é seu e o que ele resolve. Dá para mudar quando quiser, e ele anota tudo o que faz.'],
  'agenda|cal': ['Calendário', 'Toque num dia para ver o que acontece nele. As outras abas trazem os seus jogos e as rodadas da liga.'],
  tabela: ['Classificação', 'Os quatro campeões de divisão e mais três times de cada conferência vão aos playoffs. O primeiro folga na rodada inicial.'],
  'stats|jog': ['Líderes da liga', 'Mude a categoria para ver quem lidera em cada número. Em Prêmios ficam os jogadores da semana e o Pro Bowl.'],
  'stats|premios': ['Prêmios', 'Seis jogadores são premiados por rodada. Da semana 12 à 16 você indica até três dos seus para o Pro Bowl.'],
  'mercado|livres': ['Contratar', 'Agentes livres assinam na hora se couberem no teto. Em Situação você também procura jogadores de outros times.'],
  'mercado|trocas': ['Trocas', 'Escolha um time e marque o que cada lado entrega. A avaliação diz se eles aceitam. A janela fecha depois da semana 9.'],
  draft: ['Draft', 'Você ganha pontos de observação toda semana. Use nos calouros que interessam: as notas ficam mais exatas e a personalidade aparece.'],
  'clube|fin': ['Finanças', 'Mexa na barra do ingresso e veja na hora a satisfação da torcida, o público e a renda.'],
  'clube|pra': ['Pranchetas', 'São a moeda de gestão: você ganha trabalhando e vencendo, e gasta em obras, técnicos, conversas extras e agentes livres de destaque.'],
  'clube|obras': ['Estrutura', 'Cada melhoria leva semanas para ficar pronta. O clube toca uma obra e uma busca de olheiros por vez, com até três melhorias por temporada. Custa dinheiro e pranchetas.'],
  'clube|contr': ['Contratos', 'A projeção mostra quanto do teto já está gasto nos próximos anos. Reestruturar alivia agora e custa mais depois.'],
  'clube|com': ['Comissão técnica', 'Cada coordenador tem um esquema e um estilo. Jogar no esquema dele rende mais e aumenta o entrosamento. Os melhores acabam chamados para comandar outro time.'],
  'clube|patr': ['Patrocínio', 'O valor fixo entra um pouco por semana, então assine cedo. Se não gostar das marcas, busque outras.'],
  'clube|uni': ['Uniformes', 'Escolha os de casa e de fora ou monte o seu. A cor da camisa vai para os botões no campo.'],
  'carreira|eu': ['Sua carreira', 'Vencer aumenta a sua reputação, e com ela chegam propostas de times maiores.'],
  'carreira|riv': ['Rivais', 'As chamas mostram o calor de cada rivalidade. Num clássico, o resultado pesa mais em tudo.'],
};
const chaveDica = () => { const s = SUB_0[U.v]; return s ? U.v + '|' + (U.sub[U.v] || s) : U.v; };
const dicasOn = () => !!(G.tut && Array.isArray(G.tut.d));
function dicaTela() {
  if (!dicasOn() || G.demitido) return ''; const k = chaveDica(), d = G.tut.d; if (U.dk && U.dk !== k && !d.includes(U.dk)) d.push(U.dk); if (!DICAS[k] || d.includes(k)) { U.dk = null; return ''; } if (TU) return ''; U.dk = k;
  return `<section class="p dica" role="note"><span class="dic" aria-hidden="true">?</span><p><b>${DICAS[k][0]}.</b> ${DICAS[k][1]}</p><div class="li">${b('dicaok', 'Entendi', k, 'mi go')}${b('dicaoff', 'Sem dicas', '', 'mi')}</div></section>`;
}
function acoesMenu() {
  Object.assign(AC, {
    grupo(g) { const x = GRUPOS_M.find(q => q[0] === g); if (!x) return; const v = grupoDe(U.v) === g ? x[2][0] : (U.gr && U.gr[g]) || x[2][0]; vai(v); },
    dicaok(k) { if (dicasOn() && !G.tut.d.includes(k)) G.tut.d.push(k); U.dk = null; muda(); }, dicaoff() { G.tut = { ...(G.tut || { ini: 1, jogo: 1 }), d: 'off' }; U.dk = null; muda(); aviso('Dicas desligadas. Dá para ligar de novo no Guia.'); },
    dicason() { G.tut = { ...(G.tut || { ini: 1, jogo: 1 }), d: [] }; muda(); aviso('Cada tela mostra uma dica na próxima visita.'); },
  });
}
