// Quanta animação mostrar. O movimento do campo é o próprio jogo: só some se a pessoa pedir, mesmo num aparelho com as animações do sistema reduzidas.
const NIV_ANI = [['tudo', 'Completas', 'Campo, clima, calendário e trocas de tela'], ['campo', 'Só no campo', 'Jogadores, bola e clima se movem; as telas não'], ['nada', 'Desligadas', 'Cada lance aparece já pronto']];
let ANI = ''; try { ANI = localStorage.getItem('qd-anim') || ''; } catch (e) {}
const sistCalmo = () => matchMedia('(prefers-reduced-motion:reduce)').matches, nivelAni = () => ANI || (sistCalmo() ? 'campo' : 'tudo');
const calmo = () => nivelAni() !== 'tudo', semCampo = () => nivelAni() === 'nada';
const marcaAni = () => { document.documentElement.dataset.anim = nivelAni(); }; marcaAni();
try { matchMedia('(prefers-reduced-motion:reduce)').addEventListener('change', marcaAni); } catch (e) {}
const cAni = () => `<section class="p"><h2>Animações</h2><div class="op">${NIV_ANI.map(([k, n, d]) => `<button data-a="anim" data-x="${k}" aria-pressed="${nivelAni() === k}"><b>${n}</b><small>${d}</small></button>`).join('')}</div>${sistCalmo() ? '<p class="sm mu" style="margin-top:8px">Este aparelho está com as animações reduzidas nas configurações do sistema. A escolha acima vale só para o jogo.</p>' : ''}</section>`;
