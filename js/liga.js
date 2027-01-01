// Mundo do jogo: geração, calendário, temporada, mercado, finanças e carreira.
let G=null;
// texto no masculino ou no feminino, conforme a pessoa se definiu
const gx=(h,m)=>G&&G.tec&&G.tec.gen==='f'?m:h;
const SEM_REG=18, TETO0=301;
const T=i=>i>=90&&typeof PBT!=='undefined'?PBT[i-90]:G.ts[i], Pj=id=>G.ps[id], eu=()=>G.eu, meu=()=>G.ts[G.eu];
const elenco=i=>Object.values(G.ps).filter(p=>p.t===i);
// quem conta entre os 53: todos menos a reserva de lesionados
const naAtiva=i=>elenco(i).filter(p=>!p.ir),custoTT=i=>i===G.eu&&typeof timeTreino==='function'?timeTreino().length*SAL_TT:0;
const din=m=>{const s=m<0?'-':'';m=Math.abs(m);return s+'US$ '+(m>=1000?(m/1000).toFixed(2).replace('.',',')+' bi':m>=100?Math.round(m)+' mi':m.toFixed(1).replace('.',',')+' mi')};
const nomeT=t=>t.ci+' '+t.no;
function novoNome(){return pick(NOMES)+' '+pick(SOBRE)}
function atribs(pos,o){const n=POS[pos].at.length;let a=[];for(let i=0;i<n;i++)a.push(cl(Math.round(gau(o,6)),35,99));
  for(let k=0;k<14;k++){const d=o-calcO(pos,a);if(!d)break;for(let i=0;i<n;i++)a[i]=cl(a[i]+Math.sign(d)*Math.ceil(Math.abs(d)*.6),35,99)}return a}
function salMerc(p){const f=POS[p.pos].m,x=Math.max(0,p.o-58)/37;let v=1+Math.pow(x,1.75)*21*f;if(p.idade>POS[p.pos].d)v*=.72;if(p.idade>POS[p.pos].d+2)v*=.75;return Math.round(Math.max(1,v*G.teto/TETO0)*10)/10}
function valor(p){const po=POS[p.pos],pm={QB:2.1,EDGE:1.35,OT:1.2,WR:1.2,CB:1.15,DT:1.05,LB:.85,S:.85,TE:.8,OG:.8,C:.75,RB:.7,K:.2,P:.12}[p.pos];
  const fut=p.idade<=25?Math.max(0,p.pot-p.o)*.55:0;const e=p.o+fut-Math.max(0,p.idade-(po.d-3))*1.3;
  let v=Math.pow(Math.max(0,e-56)/10,2.7)*pm;const sob=(salMerc(p)-p.sal)*Math.min(3,Math.max(1,p.anos))/3*.35;v+=v>1.2?cl(sob,-v*.6,v*.5):0;return Math.max(.05,v)}
const VPICK=[17,8.2,4.8,2.9,1.8,1.1,.7];
function valorPick(r,t){return VPICK[r-1]*(r===1?1.75-forcaT(t).rk/32*1.25:1.15-forcaT(t).rk/32*.3)}
function novoJog(pos,o,idade,t,x={}){const id=G.pid++;o=cl(Math.round(o),40,99);const a=atribs(pos,o),rn=NUMS[pos];
  const oo=calcO(pos,a),dec=POS[pos].d;const pot=cl(Math.round(idade>=dec-3?oo:oo+Math.max(0,gau((28-idade)*1.25,3.4))),oo,99);
  const p=Object.assign({id,n:novoNome(),pos,idade,a,o:oo,pot,num:0,t,sal:1,anos:1,en:100,inj:0,mor:70,exp:Math.max(0,idade-22),fac:pick(FACUL),s:{},h:[],alt:0},x);
  p.sal=Math.max(1,Math.round(salMerc(p)*(idade<=24&&idade-21<4?.42:.7+R()*.45)*10)/10);p.anos=ri(1,4);G.ps[id]=p;if(t>=0)numera(p);return p}
function numera(p){const us=new Set(elenco(p.t).filter(x=>x!==p).map(x=>x.num));const r=NUMS[p.pos];for(let k=0;k<r.length;k+=2){const L=[];for(let i=r[k];i<=r[k+1];i++)if(!us.has(i))L.push(i);if(L.length){p.num=pick(L);return}}for(let i=1;i<100;i++)if(!us.has(i)){p.num=i;return}}
// ---- profundidade ----
function ordAuto(t,poupa){const d={};const es=naAtiva(t.i);for(const pos of PK)d[pos]=es.filter(p=>p.pos===pos).sort((a,b)=>(b.o*(poupa?.7+.3*b.en/100:1))-(a.o*(poupa?.7+.3*a.en/100:1))).map(p=>p.id);t.dep=d}
function acertaDep(t){if(!t.dep)return ordAuto(t);const es=naAtiva(t.i);for(const pos of PK){const ids=new Set(es.filter(p=>p.pos===pos).map(p=>p.id));const L=(t.dep[pos]||[]).filter(i=>ids.has(i));for(const p of es)if(p.pos===pos&&!L.includes(p.id)){let k=L.length;while(k>0&&Pj(L[k-1]).o<p.o&&k>POS[pos].st)k--;L.splice(k,0,p.id)}t.dep[pos]=L}}
function lado(i){const t=T(i);if(t.i!==G.eu||t.auto)ordAuto(t,true);else acertaDep(t);const dep={};for(const pos of PK)dep[pos]=t.dep[pos].map(Pj);const s=t.staff;
  const dif=i===G.eu?[1.6,0,-2.1][G.op.dif]:0;
  return{t,dep,tat:t.i===G.eu?JSON.parse(JSON.stringify(t.tat)):t.tat,bo:(s.oc.q-60)*.045,bd:(s.dc.q-60)*.045,be:(s.st.q-60)*.1+(typeof bonusST==='function'?bonusST(s.st):0),sc:typeof ladoC==='function'?ladoC(s):null,hab:dif+(i===G.eu?G.pesoD||0:0)+(typeof forcaPer==='function'?forcaPer(i):0),med:t.obra.med}}
let _fc=null;
function forcaT(i){if(!_fc){const L=G.ts.map(t=>{const es=naAtiva(t.i),b={};for(const p of es)(b[p.pos]=b[p.pos]||[]).push(p.o);const m=(pos,n)=>{const l=(b[pos]||[]).sort((x,y)=>y-x).slice(0,n);while(l.length<n)l.push(50);return l.reduce((a,c)=>a+c,0)/n};
   const atk=m('QB',1)*.34+m('WR',3)*.18+m('OT',2)*.14+m('OG',2)*.1+m('C',1)*.05+m('RB',2)*.09+m('TE',1)*.1,def=m('EDGE',2)*.22+m('DT',2)*.18+m('LB',3)*.18+m('CB',3)*.24+m('S',2)*.18,esp=(m('K',1)+m('P',1))/2;return{i:t.i,atk,def,esp,tot:atk*.52+def*.43+esp*.05}});
  const o=[...L].sort((a,b)=>b.tot-a.tot);o.forEach((x,k)=>x.rk=k+1);_fc=L}return _fc[i]}
const mexeu=()=>{_fc=null};
const folha=i=>Math.round((elenco(i).reduce((s,p)=>s+p.sal,0)+custoTT(i))*10)/10;
const morto=i=>T(i).morto||0;
const espaco=i=>G.op.semTeto&&i===G.eu?999:Math.round((G.teto-folha(i)-morto(i))*10)/10;
// ---- criação do mundo ----
function criaMundo(op){
 const fz=op.base&&typeof forcasLista==='function'?forcasLista(op.base):null;
 G={v:1,ps:{},pid:1,ts:[],eu:op.time,ano:2026,fase:'pre',sem:1,op:op.op,teto:TETO0,jogos:[],news:[],inbox:[],hist:[],rec:{},fav:[],obs:0,dc:null,modoC:op.modoC||'fav',tec:{n:op.tec||(op.gen==='f'?'Técnica':'Técnico'),gen:op.gen||'h',rep:op.rep,v:0,d:0,e:0,tit:0,sb:0,po:0,h:[],conq:{},ini:2026},alvoDraft:[],psem:1+Math.floor(R()*1e9)};
 TIMES.forEach((x,i)=>{const[ab,ci,no,conf,div,c1,c2,est,cap,dome,frio,f00,mk]=x,f0=fz?fz[i]:f00;
  G.ts.push({i,ab,ci,no,conf,div,c1,c2,est,cap,dome,frio,mk,f0,rep:cl(f0-6+mk,50,96),tat:{...TATICA0(),of:pick(['equil','west','west','vert','air','power','zone','zone','rpo']),df:pick(['d43','d43','d34','d34','d425','d425','d46']),rp:ri(42,49),risco:ri(0,2),blitz:ri(0,2),cob:ri(0,2),prof:ri(0,2),rod:ri(0,2)},
   caixa:60+mk*10+ri(0,20),obra:{est:ri(1,3),ct:ri(1,3),med:ri(1,3),olh:ri(1,3)},ing:90+mk*6,dir:65,tor:65,staff:{},coach:{n:novoNome(),a:0},v:0,d:0,e:0,morto:0,tit:[],fin:{},hist:[]})});
 for(const t of G.ts){for(const k in COMISSAO)t.staff[k]=novoStaff(k,cl(gau(t.f0-8,7),45,92));
  const base=74+(t.f0-76)*.5;
  for(const pos of PK){const po=POS[pos];for(let k=0;k<po.k;k++){const st=k<po.st;let o=st?gau(base+(pos==='QB'?1:0),5.2):gau(base-7.5-(k-po.st)*2.2,3.6);
    o=cl(o,46,96);const idade=st?cl(Math.round(gau(27,2.8)),22,po.d+3):cl(Math.round(gau(25,2.4)),21,33);novoJog(pos,o,idade,t.i)}}
  acertaFolha(t);
  ordAuto(t)}
 for(let k=0;k<190;k++){const pos=pick(PK);novoJog(pos,cl(gau(62,5),48,77),ri(23,33),-1)}
 for(const pos of PK)for(let k=0;k<3;k++)novoJog(pos,cl(gau(61,3),52,70),ri(23,32),-1);
 G.jt=[];TIMES.forEach((x,i)=>G.jt[i]=0);
 G.ord0=[...G.ts].sort((a,b)=>b.f0-a.f0).map(t=>t.i);
 G.picks={};[2027,2028].forEach(novosPicks);
 if(op.base)aplicaBase(op.base,true);
 G.m0=mediaLiga();meu().coach={n:G.tec.n,a:0};meu().auto=true;meu().tat=TATICA0();mexeu();
 if(op.draft)preDraft(op.base);else abreTemporada();
 return G}
// a carreira começa pelo draft: os calouros reais saem dos times e voltam para a lista, na ordem de escolha verdadeira
function preDraft(base){const prim=G.ano;G.ano=prim-1;G.pre=1;G.fase='off';G.et='draft';G.obs=30;G.evo=[];G.picks={};[prim,prim+1].forEach(novosPicks);
 const real=base&&typeof DRAFT_REAL==='string'&&DRAFT_ANO===prim;
 if(real){const ch=(n,p,f)=>n+'|'+p+'|'+(f||''),na=new Map(base.map(x=>[ch(x.n,x.pos,x.fac),x])),dono=new Map(Object.values(G.ps).filter(p=>p.bk).map(p=>[p.bk,p])),ids=[],seq=[];
  DRAFT_REAL.split('\n').forEach(l=>{const c=l.split(';');if(c[0])seq.push({r:+c[0],o:SIGLA0.indexOf(c[1]),d:SIGLA0.indexOf(c[1])});if(!c[2])return;
   const b=ch(c[2],c[3],c[8]),x=na.get(b)||{n:c[2],pos:c[3],idade:+c[4],o:+c[5],num:+c[6]||undefined,pot:+c[7],fac:c[8]},v=dono.get(b);if(v)delete G.ps[v.id];
   const p=novoJog(x.pos,x.o,x.idade,-2);veste(p,x);p.t=-2;p.num=0;p.exp=0;p.sc=0;p.eo=Math.round(gau(0,4));p.ep=Math.round(gau(0,6));p.proj=ids.length+1;ids.push(p.id)});
  // vaga de calouro não pode sobrar com jogador inventado
  for(const p of Object.values(G.ps))if(p.t>=0&&!p.bk)delete G.ps[p.id];
  G.dc={ano:prim,ids};G.dr={seq,k:0,f:[]};G.ts.forEach(t=>ordAuto(t));mexeu();G.ts.forEach(acertaFolha)}
 else{geraDraft();G.ordD=[...G.ord0].reverse();iniciaDraft()}
 mexeu();defineMeta();G.ofPat=[];
 noticia(`Chegou o draft de ${prim}`,'Antes do primeiro jogo, os 32 times escolhem os calouros.','liga');msg('Olheiros',`O draft de ${prim} abre a sua carreira`,'Você tem 30 pontos para observar calouros antes de escolher. Depois do draft, feche o elenco em 53 e comece a temporada.')}
// salários somam o valor de mercado do elenco, dentro do teto
function acertaFolha(t){const es=elenco(t.i);const mc=es.reduce((s,p)=>s+salMerc(p),0);let f=folha(t.i),alvo=cl(mc*(.93+R()*.14),G.teto*.6,G.teto*(.9+R()*.05));for(let k=0;k<6&&Math.abs(f-alvo)>4;k++){const q=(alvo-53)/(f-53);es.forEach(p=>p.sal=Math.max(1,Math.round((1+(p.sal-1)*q)*10)/10));f=folha(t.i)}}
function novoStaff(k,q){q=Math.round(q);const c={n:novoNome(),q,sal:Math.round(Math.pow(Math.max(1,q-40)/20,1.8)*1.5*10)/10+.4};return typeof perfilC==='function'&&G.arv&&COORD_K.includes(k)?perfilC(c,k):c}
function novosPicks(a){G.picks[a]=[];for(let r=1;r<=7;r++)for(let t=0;t<32;t++)G.picks[a].push({r,o:t,d:t})}
// Base externa: "sigla;nome;posição;idade;geral" e, se houver, ";número;potencial;universidade;anos de liga;atributos fixos"
const SIGLA0=TIMES.map(x=>x[0]);
function lerBase(txt){const out=[],err=[];String(txt).split(/\r?\n/).forEach((l,i)=>{l=l.trim();if(!l||l[0]==='#')return;const c=l.split(/[;\t]/).map(x=>x.trim()),sg=(c[0]||'').toUpperCase(),t=sg==='LIVRE'?-1:SIGLA0.indexOf(sg),pos=(c[2]||'').toUpperCase(),id=+c[3],o=+c[4];
  if((t<0&&sg!=='LIVRE')||!c[1]||!POS[pos]||!(id>=20&&id<=48)||!(o>=40&&o<=99)){if(i||t>=0)err.push(i+1);return}
  const x={t,n:c[1].slice(0,40),pos,idade:Math.round(id),o:Math.round(o)},n=(k,a,z)=>c[k]!==undefined&&c[k]!==''&&+c[k]>=a&&+c[k]<=z?Math.round(+c[k]):undefined;
  x.num=n(5,0,99);x.pot=n(6,40,99);x.fac=c[7]?c[7].slice(0,40):undefined;x.exp=n(8,0,30);if(c[9])x.at=c[9].split('/').map(v=>+v>=35&&+v<=99?Math.round(+v):0);out.push(x)});return{out,err}}
// atributos que somam o geral pedido, respeitando os que vieram fixos
function atribsFixos(pos,o,fx){const a=atribs(pos,o);if(!fx||!fx.some(Boolean))return a;a.forEach((_,i)=>{if(fx[i])a[i]=fx[i]});for(let k=0;k<20;k++){const d=o-calcO(pos,a);if(!d)break;a.forEach((_,i)=>{if(!fx[i])a[i]=cl(a[i]+Math.sign(d)*Math.ceil(Math.abs(d)*.6),35,99)})}return a}
function veste(p,x){p.bk=x.n+'|'+x.pos+'|'+(x.fac||'');delete p.cb;p.n=x.n;p.idade=x.idade;p.a=atribsFixos(x.pos,x.o,x.at);p.o=calcO(x.pos,p.a);p.pot=Math.max(p.o,x.pot??(x.idade<27?p.o+ri(0,7):p.o));if(x.num!==undefined)p.num=x.num;if(x.fac)p.fac=x.fac;p.exp=x.exp??Math.max(0,x.idade-22)}
function aplicaBase(L,novo){const g={};L.forEach(x=>{if(x.t>=0)(g[x.t+x.pos]=g[x.t+x.pos]||[]).push(x)});for(const k in g){const N=g[k].sort((a,b)=>b.o-a.o),E=elenco(N[0].t).filter(p=>p.pos===N[0].pos).sort((a,b)=>b.o-a.o);
  N.forEach((x,i)=>{const p=E[i]||(elenco(x.t).length<53?novoJog(x.pos,x.o,x.idade,x.t):null);if(p)veste(p,x)})}
 if(novo){const lv=L.filter(x=>x.t<0);if(lv.length){const ps=new Set(lv.map(x=>x.pos));for(const p of Object.values(G.ps))if(p.t===-1&&ps.has(p.pos))delete G.ps[p.id];for(const x of lv){const p=novoJog(x.pos,x.o,x.idade,-1);veste(p,x);p.anos=0}}
  for(const p of Object.values(G.ps))if(p.t>=0)p.sal=Math.max(1,Math.round(salMerc(p)*(p.exp<4?.42:.7+R()*.45)*10)/10);mexeu();G.ts.forEach(acertaFolha)}
 G.ts.forEach(t=>ordAuto(t));mexeu()}
// ---- calendário: fórmula de confrontos da liga, 17 jogos em 18 semanas ----
function calendario(ano,rank){
 const D={};CONFS.forEach((c,a)=>DIVS.forEach((d,b)=>D[a+'-'+b]=G.ts.filter(t=>t.conf===c&&t.div===d).map(t=>t.i).sort((x,y)=>rank.indexOf(x)-rank.indexOf(y))));
 const J=[],add=(h,a)=>J.push([h,a]);const y=ano-2026;
 const intra=[[1,0,3,2],[2,3,0,1],[3,2,1,0]];const A=intra[((y%3)+3)%3];
 for(let c=0;c<2;c++){for(let b=0;b<4;b++){const L=D[c+'-'+b];for(let i=0;i<4;i++)for(let j=0;j<4;j++)if(i!==j)add(L[i],L[j]);
   const o=A[b];if(o>b){const M=D[c+'-'+o];for(let i=0;i<4;i++)for(let j=0;j<4;j++)((i+j+y)%4<2)?add(L[i],M[j]):add(M[j],L[i])}
   for(let e=b+1;e<4;e++)if(e!==o){const M=D[c+'-'+e];for(let i=0;i<4;i++)((b+e+i+y)%2)?add(L[i],M[i]):add(M[i],L[i])}}}
 for(let b=0;b<4;b++){const o=(b+y+400)%4,L=D['0-'+b],M=D['1-'+o];for(let i=0;i<4;i++)for(let j=0;j<4;j++)((i+j)%4<2)?add(L[i],M[j]):add(M[j],L[i]);
  const e=(b+y+402)%4,N=D['1-'+e];for(let i=0;i<4;i++)(y%2===0)?add(L[i],N[i]):add(N[i],L[i])}
 equilibra(J);
 // coloração de arestas com 18 semanas (trocas de cadeias de Kempe)
 const N=18;let best=null;
 for(let tent=0;tent<60&&!best;tent++){
  const at=Array.from({length:32},()=>Array(N).fill(-1)),cor=Array(J.length).fill(-1),ord=shuf(J.map((_,i)=>i));let ok=true;
  const cadeia=(v,a,b)=>{const S=[];let x=v,c=a,k=0;const vis=new Set();while(k++<200){const e=at[x][c];if(e<0||vis.has(e))break;vis.add(e);S.push(e);x=J[e][0]===x?J[e][1]:J[e][0];c=c===a?b:a}
   return S};
  const troca=(S,a,b)=>{S.forEach(e=>{const[c,d]=J[e];if(at[c][cor[e]]===e)at[c][cor[e]]=-1;if(at[d][cor[e]]===e)at[d][cor[e]]=-1});S.forEach(e=>{cor[e]=cor[e]===a?b:a;at[J[e][0]][cor[e]]=e;at[J[e][1]][cor[e]]=e})};
  for(const e of ord){const[u,v]=J[e];let feito=false;for(let z=0;z<300&&!feito;z++){const fu=[],fv=[];for(let c=0;c<N;c++){if(at[u][c]<0)fu.push(c);if(at[v][c]<0)fv.push(c)}const cm=fu.filter(c=>fv.includes(c));if(cm.length){const c=pick(cm);cor[e]=c;at[u][c]=e;at[v][c]=e;feito=true;break}
     const a=pick(fu),b=pick(fv);const S=cadeia(v,a,b);troca(S,a,b);if(at[u][a]<0&&at[v][a]<0){cor[e]=a;at[u][a]=e;at[v][a]=e;feito=true}else if(z%5===4){const q=ri(0,31),a2=ri(0,17),b2=ri(0,17);if(a2!==b2&&at[q][a2]<0)troca(cadeia(q,b2,a2),a2,b2)}}
   if(!feito){ok=false;break}}
  if(!ok)continue;
  const falta=c=>{let n=0;for(let v=0;v<32;v++)if(at[v][c]<0)n++;return n};
  for(let z=0;z<30000;z++){const F=[...Array(N).keys()].sort((a,b)=>falta(b)-falta(a));const ruins=F.slice(10).filter(c=>falta(c)>0);if(!ruins.length){best={cor,bye:F.slice(0,10),cheias:F.slice(10)};break}
   const a=pick(ruins),b=pick(F.slice(0,10)),vs=[];for(let v=0;v<32;v++)if(at[v][a]<0)vs.push(v);const v=pick(vs);
   const antes=falta(a),S=cadeia(v,b,a);troca(S,a,b);if(falta(a)>antes&&R()<.7)troca(S,a,b)}
 }
 if(!best)return calendario(ano,shuf([...rank]));
 // ordem das semanas: folgas entre 5 e 14, evitando revanches seguidas
 const sAc=typeof semanaAcao==='function'?semanaAcao(ano):0,emCasa=['DET','DAL'].map(x=>SIGLA0.indexOf(x));
 let m=null,mc=1e9;for(let k=0;k<400;k++){const c=shuf([...best.cheias]),f=shuf([...best.bye]),W={};[1,2,3,4,15,16,17,18].forEach((w,i)=>W[c[i]]=w);[5,6,7,8,9,10,11,12,13,14].forEach((w,i)=>W[f[i]]=w);
  const par={};let cu=0;J.forEach((j,i)=>{const a=Math.min(...j)*32+Math.max(...j);(par[a]=par[a]||[]).push(W[best.cor[i]])});for(const a in par)if(par[a].length===2){const d=Math.abs(par[a][0]-par[a][1]);if(d<4)cu+=5-d}if(sAc)for(const x of emCasa){const j=J.find((j,i)=>(j[0]===x||j[1]===x)&&W[best.cor[i]]===sAc);cu+=!j||emCasa.every(e=>j.includes(e))?60:j[0]===x?0:3}J.forEach((j,i)=>{if(W[best.cor[i]]===18&&T(j[0]).div===T(j[1]).div&&T(j[0]).conf===T(j[1]).conf)cu-=1});
  if(cu<mc){mc=cu;m=W}}
 if(sAc)for(const x of emCasa)poeEmCasa(J,J.findIndex((j,i)=>j[1]===x&&m[best.cor[i]]===sAc),emCasa,i=>m[best.cor[i]]===sAc);
 return J.map((j,i)=>({s:m[best.cor[i]],h:j[0],a:j[1]})).sort((a,b)=>a.s-b.s)}
// inverte o mando do jogo k sem tirar ninguém dos 8 ou 9 jogos em casa: rivais de divisão trocam os dois jogos; os outros compensam por um caminho de jogos
function poeEmCasa(J,k,fixos,trava){if(k<0||fixos.includes(J[k][0]))return;const[h,x]=J[k],vira=i=>J[i]=[J[i][1],J[i][0]],volta=J.findIndex(j=>j[0]===x&&j[1]===h);if(volta>=0){vira(k);vira(volta);return}
 const n=Array(32).fill(0);J.forEach(j=>n[j[0]]++);vira(k);n[x]++;n[h]--;if(n[x]<=9&&n[h]>=8)return;
 // cada passo tira um mando de quem está no fim do caminho e dá ao adversário
 const div=j=>J.some(q=>q[0]===j[1]&&q[1]===j[0]),ini=n[x]>9?x:-1,de=new Map(),F=[];if(ini>=0){F.push(x);de.set(x,null)}else for(let t=0;t<32;t++)if(n[t]===9&&t!==h){F.push(t);de.set(t,null)}
 while(F.length){const t=F.shift(),fim=n[h]<8?t===h:(n[t]<9&&t!==ini);if(fim){for(let q=t;de.get(q);){const[i,p]=de.get(q);vira(i);q=p}return}
  J.forEach((j,i)=>{if(i!==k&&j[0]===t&&!de.has(j[1])&&!trava(i)&&!div(j)){de.set(j[1],[i,t]);F.push(j[1])}})}}
function equilibra(J){for(let z=0;z<4000;z++){const n=Array(32).fill(0);J.forEach(j=>n[j[0]]++);const alto=n.findIndex(x=>x>9);const baixo=n.findIndex(x=>x<8);if(alto<0&&baixo<0)return;
  const c=J.filter(j=>{const mesma=T(j[0]).div===T(j[1]).div&&T(j[0]).conf===T(j[1]).conf;return !mesma&&(alto>=0?j[0]===alto&&n[j[1]]<9:j[1]===baixo&&n[j[0]]>8)});const j=c.length?pick(c):pick(J.filter(j=>!(T(j[0]).div===T(j[1]).div&&T(j[0]).conf===T(j[1]).conf)));j.reverse()}}
function dataSem(s,ano=G.ano){const d=new Date(ano,8,1);while(d.getDay()!==1)d.setDate(d.getDate()+1);d.setDate(d.getDate()+6+(s-1)*7);if(s>=22)d.setDate(d.getDate()+7);return d}
const dataTxt=s=>dataSem(s).toLocaleDateString('pt-BR',{day:'numeric',month:'short',year:'numeric'});
const nomeSem=s=>s<=18?'Semana '+s:['Wild Card','Divisional','Final de conferência','Super Bowl'][s-19];
// clima do jogo: tipo, nome, temperatura (g) e os efeitos no motor
function clima(t,s){if(t.dome)return{k:'coberto',n:'Estádio coberto',g:21};const m=(dataSem(Math.min(s,21)).getMonth()+4)%12,g=Math.round(gau([[30,25,22,19,18,19],[25,19,12,7,5,7],[21,14,6,0,-3,0]][t.frio][Math.min(5,m)],3.6)),r=R();
 if(g<=1&&r<.36)return g<-4&&r<.13?{k:'nevasca',n:'Nevasca',neve:1,vento:1,g}:{k:'neve',n:'Neve',neve:1,g};
 if(g>1&&r<.115)return{k:'chuva',n:'Chuva',chuva:1,g};if(g>9&&r<.15)return{k:'tempestade',n:'Tempestade',chuva:1,vento:1,g};
 if(r>.91)return{k:'vento',n:'Vento forte',vento:1,g};if(r>.865&&g<22)return{k:'nevoa',n:'Neblina',nevoa:1,g};
 if(g>=30)return{k:'calor',n:'Calor forte',calor:1,g};if(r>.68)return{k:'nublado',n:'Nublado',g};if(g<=3)return{k:'frio',n:'Frio intenso',g};return{k:'limpo',n:'Tempo aberto',g}}
// ---- temporada ----
function abreTemporada(){if(typeof fechaRelatorio==='function')fechaRelatorio(G.ano-1);for(const p of elenco(G.eu)){p.mor=Math.round(66+(p.mor-66)*.55);delete p.prom}const rk=G.ultRank||G.ord0;
 G.jogos=calendario(G.ano,rk).map((j,i)=>({...j,id:i,cl:clima(T(j.h),j.s)}));G.sem=1;G.ds=0;G.fase='reg';G.rep0={a:G.ano,t:G.eu,v:Math.round(G.tec.rep)};if(typeof marcaTemporada==='function')marcaTemporada();
 for(const t of G.ts){t.v=t.d=t.e=0;t.ms=null;t.fin={};t.pf=0;t.seed=0;if(!t.fc)t.fc=forcaT(t.i).tot}
 for(const p of Object.values(G.ps)){p.s={};p.inj=0;p.en=100}
 if(!G.dc||G.dc.ano!==G.ano+1)geraDraft();
 G.ofPat=ofertasPat();G.patr=null;defineMeta();
 noticia(`Começa a temporada ${G.ano}`,`Trinta e dois times, 18 semanas e uma vaga no Super Bowl. ${nomeT(T([...G.ts].sort((a,b)=>forcaT(a.i).rk-forcaT(b.i).rk)[0].i))} aparece como time mais forte no papel.`,'liga');
 msg('Diretoria',`Meta da temporada: ${G.meta.n}`,`A diretoria do ${meu().no} espera: ${G.meta.n.toLowerCase()}. Ficar longe disso coloca o seu cargo em risco.`);
 msg('Marketing','Escolha o patrocinador',`Há seis marcas na mesa, cada uma com um tipo de contrato. Sem escolha, o clube joga sem essa receita.`,'patrocinio');if(typeof abreReservas==='function')abreReservas();if(typeof esfriaRiv==='function'){G.rv=G.rv||{};esfriaRiv()}}
function defineMeta(){const r=forcaT(G.eu).rk;let k=r<=4?4:r<=9?3:r<=16?2:r<=24?1:0;
 // no início de carreira a cobrança cresce por etapas, conforme os anos no time
 if(G.modoC==='ini'){let a=0;for(const h of G.tec.h){if(h.t!==G.eu)break;a++}k=Math.max(Math.min(k+1,a,4),Math.min(k,2))}
 G.meta={k,n:['Vencer pelo menos 5 jogos','Ter campanha positiva','Ir aos playoffs','Vencer um jogo de playoffs','Chegar à final de conferência'][k]}}
function nivelMeta(){const t=meu(),g=G.jogos.filter(j=>j.s>18&&j.d&&(j.h===G.eu||j.a===G.eu));let n=t.v>=5?0:-1;if(t.v>t.d)n=1;if(g.length||t.seed)n=Math.max(n,2);const w=g.filter(j=>venc(j)===G.eu).length;if(w>=1||t.seed===1)n=Math.max(n,w>=1?3:2);if(g.some(j=>j.s===21))n=4;if(g.some(j=>j.s===22))n=5;if(g.some(j=>j.s===22&&venc(j)===G.eu))n=6;return n}
const venc=j=>!j.d?-1:j.hs>j.as?j.h:j.as>j.hs?j.a:-1;
const jogoDe=(i,s=G.sem)=>G.jogos.find(j=>j.s===s&&(j.h===i||j.a===i));
const pct=t=>{const n=t.v+t.d+t.e;return n?(t.v+t.e/2)/n:0};
function resumo(){const S=G.ts.map(t=>({t,i:t.i,v:0,d:0,e:0,pp:0,pc:0,dv:0,dd:0,cv:0,cd:0,cs:0,cf:0,seq:[],h2h:{},hv:0,hd:0}));
 for(const j of G.jogos){if(!j.d||j.s>18)continue;const H=S[j.h],A=S[j.a],w=venc(j);H.pp+=j.hs;H.pc+=j.as;A.pp+=j.as;A.pc+=j.hs;const dv=H.t.div===A.t.div&&H.t.conf===A.t.conf,cf=H.t.conf===A.t.conf;
  for(const[x,y,c]of[[H,A,1],[A,H,0]]){const r=w<0?'E':w===x.i?'V':'D';x.seq.push(r);if(r==='V'){x.v++;if(dv)x.dv++;if(cf)x.cv++;x.h2h[y.i]=(x.h2h[y.i]||0)+1;if(c)x.hv++}else if(r==='D'){x.d++;if(dv)x.dd++;if(cf)x.cd++;x.h2h[y.i]=(x.h2h[y.i]||0)-1;if(c)x.hd++}else{x.e++}}}
 S.forEach(x=>{const n=x.v+x.d+x.e;x.p=n?(x.v+x.e/2)/n:0;x.dp=(x.dv+x.dd)?x.dv/(x.dv+x.dd):0;x.cp=(x.cv+x.cd)?x.cv/(x.cv+x.cd):0});return S}
const desemp=(a,b)=>b.p-a.p||((b.h2h[a.i]||0)-(a.h2h[b.i]||0))/2||b.dp-a.dp||b.cp-a.cp||(b.pp-b.pc)-(a.pp-a.pc)||a.i-b.i;
const desConf=(a,b)=>b.p-a.p||((b.h2h[a.i]||0)-(a.h2h[b.i]||0))/2||b.cp-a.cp||(b.pp-b.pc)-(a.pp-a.pc)||a.i-b.i;
function tabela(){const S=resumo(),o={};for(const c of CONFS){o[c]={};const lid=[];for(const d of DIVS){o[c][d]=S.filter(x=>x.t.conf===c&&x.t.div===d).sort(desemp);lid.push(o[c][d][0])}
  lid.sort(desConf);const rest=S.filter(x=>x.t.conf===c&&!lid.includes(x)).sort(desConf);o[c].seeds=[...lid,...rest]}return o}
function simula(j,aoVivo){const p=new Partida(lado(j.h),lado(j.a),{...j.cl,mata:j.s>18,neutro:j.s===22,semLesao:!G.op.les});if(typeof apertaRiv==='function')apertaRiv(j,p);if(G.jb&&(j.h===G.eu||j.a===G.eu))G.jb.forEach(x=>p.ex.push({i:j.h===G.eu?0:1,...x}));return aoVivo?p:p.tudo()}
function grava(j,m){if((j.h===G.eu||j.a===G.eu)&&typeof guardaLances==='function'){try{const x=guardaLances(m);if(x)j.mm=x}catch(e){console.warn('Melhores momentos:',e.message)}}j.d=1;j.hs=m.sc[0];j.as=m.sc[1];j.ot=m.ot;j.pq=m.pq;j.st=m.st;j.pts=m.pts.map(x=>({i:x.i,n:x.n,txt:x.txt,q:x.q,clk:x.clk,sc:x.sc}));
 const H=T(j.h),A=T(j.a),w=venc(j),reg=j.s<=18;if(reg){if(w<0){H.e++;A.e++}else{T(w).v++;T(w===j.h?j.a:j.h).d++}}
 const L=[];for(const id in m.ps){const p=Pj(id),s=m.ps[id];if(!p)continue;const i=s.t===j.h?0:1;delete s.t;const nt=notaJogo(p,s,w===p.t);s.nt=nt;if(reg){for(const k in s)if(k!=='nt'){if(k==='fl')p.s.fl=Math.max(p.s.fl||0,s.fl);else p.s[k]=(p.s[k]||0)+s[k]}}
   L.push({id:+id,n:p.n,pos:p.pos,num:p.num,i,s})}
 for(const i of[0,1]){const Lx=m.L[i];for(const pos of PK)Lx.dep[pos].forEach((p,k)=>{if(!p.id||p.inj>0)return;const jogou=k<POS[pos].st+(POS[pos].u==='E'?0:1);if(jogou&&!m.fora.has(p.id)||k<POS[pos].st){if(reg)p.s.j=(p.s.j||0)+1;const g=k<POS[pos].st?ri(12,19):ri(5,9);p.en=cl(p.en-(pos==='K'||pos==='P'||pos==='QB'?g*.45:g)-(j.cl.calor?2:0),35,100)}});
  Lx.t.morM=0}
 for(const x of L)if(x.s.nt>0&&reg){const p=Pj(x.id);p.s.ns=(p.s.ns||0)+x.s.nt;p.s.nn=(p.s.nn||0)+1;p.ult=x.s.nt}
 for(const l of m.lesoes){const p=l.p;if(Pj(p.id)){p.inj=Math.max(1,l.s-Math.floor((T(p.t).obra.med-1)*.2*l.s/2));p.lq=l.oq;if(p.t===G.eu)msg('Departamento médico',`${p.n} se machucou`,`Lesão: ${p.lq}. Previsão de volta em ${p.inj} semana${p.inj>1?'s':''}.`)}}
 L.sort((a,b)=>b.s.nt-a.s.nt);const vL=L.filter(x=>w<0||(x.i===0?j.h:j.a)===w);j.mvp=(vL[0]||L[0])&&{id:(vL[0]||L[0]).id,n:(vL[0]||L[0]).n,nt:(vL[0]||L[0]).s.nt};
 const best=(i,f)=>{const q=L.filter(x=>x.i===i).sort((a,b)=>f(b.s)-f(a.s))[0];return q&&f(q.s)>0?{id:q.id,n:q.n,s:q.s}:null};
 j.top=[0,1].map(i=>({pa:best(i,s=>s.py||0),ru:best(i,s=>s.ry||0),re:best(i,s=>s.cy||0),de:best(i,s=>(s.sk||0)*3+(s.in||0)*4+(s.tk||0)*.5+(s.ff||0)*2)}));
 if(j.h===G.eu||j.a===G.eu||j.s===22)j.box=L;if(typeof candSemana==='function')candSemana(j,L);if(typeof marcasJogo==='function')marcasJogo(L,j);
 publico(j)}
// satisfação da torcida com o ingresso, de 0 a 100: compara o preço com o que parece justo para o time. Em 72 a torcida nem ganha nem perde
const ingJusto=t=>90+t.mk*6+(t.obra.est-1)*5+(t.v+t.d>=3?(pct(t)-.5)*30:0),satIng=t=>cl(Math.round(72-(t.ing/ingJusto(t)-1)*110),0,100),efIng=t=>Math.round(cl((satIng(t)-72)*.05,-3,1.4)*10)/10;
const NIV_ING=[[80,'Encantada','A torcida acha barato'],[60,'Satisfeita','O preço parece justo'],[42,'Dividida','Parte da torcida acha caro'],[24,'Irritada','A maioria acha caro demais'],[0,'Revoltada','A torcida ameaça boicotar os jogos']],nivIng=s=>NIV_ING.findIndex(x=>s>=x[0]);
const prevPub=t=>capac(t)*cl(.52+t.tor*.0042+(pct(t)-.5)*.16-(t.ing-(90+t.mk*6))*.0042,.3,1);
function publico(j){const t=T(j.h),cap=capac(t);const q=cl(.52+t.tor*.0042+(T(j.a).rep-70)*.004+(pct(t)-.5)*.16-(t.ing-(90+t.mk*6))*.0042,.3,1);j.pub=Math.round(cap*Math.min(1,q+(j.esp?.05:0)+(typeof pubRiv==='function'?pubRiv(j):0)));
 if(j.s===22)return;const r=j.pub*t.ing/1e6*(j.s>18?1.6:1);lanca(t,'Bilheteria',r);
 if(j.h===G.eu){t.tor=cl(t.tor+efIng(t),0,100);if(satIng(t)<24&&G.ingAv!==G.ano){G.ingAv=G.ano;msg('Torcida','Protesto contra o preço',`Faixas no ${t.est} reclamaram do ingresso a US$ ${t.ing}. Enquanto o preço ficar assim, a torcida perde a paciência a cada jogo em casa.`,'ingresso')}}}
const capac=t=>t.cap+(t.obra.est-1)*2200;
function lanca(t,k,v){t.caixa+=v;t.fin[k]=(t.fin[k]||0)+v}
function chanceV(j){const f=forcaT(j.h).tot-forcaT(j.a).tot+(j.s===22?0:1.2);return 1/(1+Math.exp(-f*.2))}
// fecha a semana: todos os outros jogos já simulados em ms (Map id->Partida)
function fechaSemana(ms){const s=G.sem;if(typeof restoSemana==='function')restoSemana();const js=G.jogos.filter(j=>j.s===s&&!j.d);
 const mj=js.find(j=>j.h===G.eu||j.a===G.eu),pv=mj?(mj.h===G.eu?chanceV(mj):1-chanceV(mj)):0;
 js.forEach(j=>grava(j,ms&&ms.get(j.id)||simula(j)));mexeu();
 // energia, lesões, finanças
 for(const p of Object.values(G.ps)){if(p.t<0)continue;const t=T(p.t);if(p.inj>0){p.inj--;if(!p.inj){delete p.rh;p.en=78;if(p.t===G.eu&&!p.ir)msg('Departamento médico',`${p.n} está de volta`,`${p.n} foi liberado e pode jogar na próxima semana.`)}}
  p.en=cl(p.en+11+t.obra.med*1.1+(t.staff.pf.q-60)*.09+(jogoDe(p.t,s)?0:16),30,100)}
 for(const t of G.ts){const x=1/18,cr=G.teto/TETO0;if(s<=18){lanca(t,'Direitos de TV',352*cr*x);lanca(t,'Loja e sócios',(14+t.mk*3.2+t.tor*.22)*x);lanca(t,'Salários',-(folha(t.i)+(t.morto||0))*x);lanca(t,'Comissão técnica',-Object.values(t.staff).reduce((a,b)=>a+b.sal,0)*x);lanca(t,'Operação',-(238*cr+Object.values(t.obra).reduce((a,b)=>a+b,0)*2.6)*x);if(t.i===G.eu&&typeof manutencao==='function'){lanca(t,'Manutenção',-manutencao(t)*cr*x);lanca(t,'Repasse da liga',repasseLiga(t)*cr*x)}if(t.i!==G.eu){lanca(t,'Patrocínio',(30+t.mk*4)*x);t.caixa=cl(t.caixa,15,400)}}
  if(t.i===G.eu&&G.patr&&s<=18)lanca(t,'Patrocínio',G.patr.f*x)}
 if(mj&&mj.d){G.jb=null;G.rouco=0;const w=venc(mj),win=w===G.eu,t=meu(),k=G.tec;if(w<0){k.e++;}else win?k.v++:k.d++;
  pagaPat(mj);
  const dl=w<0?0:win?(1-pv)*13+1.5:-pv*12-1;t.dir=cl(t.dir+dl*(s>18?1.4:.8),0,100);t.tor=cl(t.tor+dl*1.1,0,100);k.rep=cl(k.rep+(win?.35+(1-pv)*.7:-pv*.55),1,99);if(s>18)k.po=(k.po||0)+(win?1:0);
  if(win&&s>18)k.rep=cl(k.rep+1.5,1,99);
  const adv=T(mj.h===G.eu?mj.a:mj.h);const my=mj.h===G.eu?mj.hs:mj.as,ot=mj.h===G.eu?mj.as:mj.hs;
  noticia(win?`${t.no} vence ${adv.no} por ${my} a ${ot}`:w<0?`${t.no} e ${adv.no} empatam em ${my}`:`${adv.no} bate ${t.no} por ${ot} a ${my}`,`${mj.mvp?mj.mvp.n+' foi o melhor em campo, com nota '+String(mj.mvp.nt).replace('.',',')+'. ':''}${j2txt(mj)}`,'clube',mj.id);conquistas(mj,win,my,ot);if(typeof resultadoRiv==='function')resultadoRiv(mj)}
 const des=js.filter(j=>j!==mj&&j.d);const zeb=des.map(j=>({j,p:venc(j)===j.h?chanceV(j):1-chanceV(j)})).sort((a,b)=>a.p-b.p)[0];if(zeb&&zeb.p<.33&&venc(zeb.j)>=0){const j=zeb.j,w=venc(j);noticia(`Zebra: ${T(w).no} derruba ${T(w===j.h?j.a:j.h).no}`,`Placar final: ${T(j.a).ab} ${j.as}, ${T(j.h).ab} ${j.hs}.`,'liga',j.id)}
 recordes(js);if(typeof marcasSemana==='function')marcasSemana();
 // moral
 if(typeof semanaPch==='function')semanaPch(mj,s,pv);if(meu().caixa<0)meu().dir=cl(meu().dir-.8,0,100);if(typeof semanaCoord==='function'&&G.fase!=='off')semanaCoord(!mj||venc(mj)<0?0:venc(mj)===G.eu?1:-1,s);if(typeof semanaPers==='function'&&G.fase!=='off')semanaPers(!mj||venc(mj)<0?0:venc(mj)===G.eu?1:-1);
 G.obs+=2+meu().obra.olh+Math.round((meu().staff.ol.q-55)/12);
 if(s<=9)propostasIA();if(typeof treinaRivais==='function'&&s<=18)treinaRivais();if(typeof premiaSemana==='function'){if(s<=18)premiaSemana(s);if(s===PB_FIM)anunciaPB()}if(typeof semanaTT==='function'&&G.fase!=='off')semanaTT();aiSemana();
 if(s>=8&&s<18&&G.op.dem&&meu().dir<7&&!(G.modoC==='ini'&&!G.tec.h.length))return demite('A diretoria perdeu a confiança no seu trabalho.');
 G.sem++;
 if(s===18)montaPO(19);else if(s>18&&s<22){montaPO(s+1);if(s===21&&typeof jogaPB==='function')jogaPB()}else if(s===22)fimTemporada();
 if(typeof sorteiaSemana==='function')sorteiaSemana();if(typeof andaObras==='function')andaObras(1);if(typeof cuidaAux==='function')cuidaAux();if(typeof confereDes==='function')confereDes();
 mexeu();autosave();return true}
const j2txt=j=>`Jardas totais: ${T(j.a).ab} ${j.st[1].py+j.st[1].ry}, ${T(j.h).ab} ${j.st[0].py+j.st[0].ry}.`;
function montaPO(s){const jg=(h,a)=>{const id=G.jogos.length;G.jogos.push({id,s,h,a,cl:clima(T(h),s)})},marca=()=>{if(typeof marcaDias==='function')marcaDias(G.jogos.filter(j=>j.s===s),s)};
 if(s===19){const tb=tabela();for(const c of CONFS){const S=tb[c].seeds.slice(0,7);S.forEach((x,i)=>{x.t.seed=i+1;x.t.pf=1});jg(S[1].i,S[6].i);jg(S[2].i,S[5].i);jg(S[3].i,S[4].i)}
   G.ultRank=[...G.ts].sort((a,b)=>desConf(resumo()[a.i],resumo()[b.i])).map(t=>t.i);
   if(meu().seed){noticia(`${meu().no} está nos playoffs`,`A equipe entra como cabeça de chave ${meu().seed} da ${meu().conf}.`,'clube');if(G.patr&&G.patr.p)lanca(meu(),'Patrocínio',G.patr.p);G.tec.pog=(G.tec.pog||0)+1}G.fase='po'}
 else if(s<22){for(const c of CONFS){const viv=G.jogos.filter(j=>j.s===s-1&&T(j.h).conf===c).map(venc);if(s===20)viv.push(G.ts.find(t=>t.conf===c&&t.seed===1).i);viv.sort((a,b)=>T(a).seed-T(b).seed);while(viv.length)jg(viv.shift(),viv.pop())}}
 else{const f=CONFS.map(c=>venc(G.jogos.find(j=>j.s===21&&T(j.h).conf===c)));const h=G.ano%2?f[0]:f[1],a=h===f[0]?f[1]:f[0];jg(h,a);G.jogos[G.jogos.length-1].cl={k:'limpo',n:'Tempo aberto',g:18};noticia('Super Bowl definido',`${nomeT(T(a))} e ${nomeT(T(h))} decidem o título de ${G.ano}.`,'liga')}
 marca()}
// ---- prêmios e fim ----
function pontosMVP(p){const s=p.s,g=k=>s[k]||0,w=pct(T(p.t));const base={QB:()=>g('py')*.032+g('pt')*4.2-g('pi')*4+g('ry')*.05+g('rt')*4,RB:()=>g('ry')*.085+g('cy')*.05+(g('rt')+g('ct'))*4.5,WR:()=>g('cy')*.085+g('ct')*5+g('rc')*.3,TE:()=>g('cy')*.09+g('ct')*5+g('rc')*.3}[p.pos];return base?base()*(.72+w*.5):0}
function pontosDef(p){const s=p.s,g=k=>s[k]||0;return POS[p.pos].u==='D'?g('sk')*6+g('tk')*.55+g('in')*9+g('pd')*1.6+g('ff')*5+g('dt')*8:0}
const mediaN=p=>p.s.nn?p.s.ns/p.s.nn:0;
function premios(){const A=Object.values(G.ps).filter(p=>p.t>=0&&p.s.j>5);const mx=(L,f)=>[...L].sort((a,b)=>f(b)-f(a))[0];const ref=(p,x)=>p&&{id:p.id,n:p.n,t:p.t,pos:p.pos,x:x||resumoS(p)};
 const mvp=mx(A,p=>pontosMVP(p)*(p.pos==='QB'?1:.86)),op=mx(A.filter(p=>p.pos!=='QB'),pontosMVP),dp=mx(A,pontosDef),nv=A.filter(p=>p.cal===G.ano),ro=mx(nv,pontosMVP),rd=mx(nv,pontosDef);
 const sel={};for(const pos of PK){const po=POS[pos],n=po.st;const f=['OT','OG','C'].includes(pos)?p=>p.o*2+pct(T(p.t))*6:pos==='K'?p=>(p.s.fm||0)*3-((p.s.fa||0)-(p.s.fm||0))*4:pos==='P'?p=>(p.s.pj||0)/(p.s.pn||1):po.u==='D'?pontosDef:pontosMVP;sel[pos]=A.filter(p=>p.pos===pos).sort((a,b)=>f(b)-f(a)).slice(0,n).map(p=>ref(p))}
 const tc=[...G.ts].sort((a,b)=>(pct(b)*40+(b.fc?-b.fc:0))-(pct(a)*40+(a.fc?-a.fc:0)))[0];
 return{mvp:ref(mvp),op:ref(op),dp:ref(dp),ro:ref(ro),rd:ref(rd),tec:{n:tc.coach.n,t:tc.i,x:`${tc.v}-${tc.d}${tc.e?'-'+tc.e:''}`},sel}}
function resumoS(p){const s=p.s,g=k=>s[k]||0;if(p.pos==='QB')return`${g('py')} jardas, ${g('pt')} TDs, ${g('pi')} INTs`;if(p.pos==='RB')return`${g('ry')} jardas, ${g('rt')+g('ct')} TDs`;if(p.pos==='WR'||p.pos==='TE')return`${g('rc')} recepções, ${g('cy')} jardas, ${g('ct')} TDs`;if(p.pos==='K')return`${g('fm')}/${g('fa')} FGs`;if(p.pos==='P')return`${g('pn')} punts`;if(POS[p.pos].u==='D')return`${g('tk')} tackles, ${g('sk')} sacks, ${g('in')} INTs`;return`${g('j')} jogos`}
function recordes(js){const chk=(k,n,v,txt)=>{if(!G.rec[k]||v>G.rec[k].v)G.rec[k]={n,v,txt,ano:G.ano,s:G.sem}};
 js.forEach(j=>{if(!j.d)return;const nm=`${T(j.a).ab} ${j.as} x ${j.hs} ${T(j.h).ab}`;chk('pts','Mais pontos de um time num jogo',Math.max(j.hs,j.as),nm);chk('dif','Maior goleada',Math.abs(j.hs-j.as),nm);
  j.top.forEach((x,i)=>{const t=T(i?j.a:j.h).ab;x.pa&&chk('py','Jardas passadas num jogo',x.pa.s.py,`${x.pa.n} (${t})`);x.ru&&chk('ry','Jardas corridas num jogo',x.ru.s.ry,`${x.ru.n} (${t})`);x.re&&chk('cy','Jardas recebidas num jogo',x.re.s.cy,`${x.re.n} (${t})`)})})}
function fimTemporada(){const f=G.jogos.find(j=>j.s===22),c=venc(f),v=c===f.h?f.a:f.h;T(c).tit.push(G.ano);const pr=premios();const nv=nivelMeta();
 const sb=f.box&&f.mvp;G.hist.unshift({ano:G.ano,c,v,pl:`${Math.max(f.hs,f.as)} a ${Math.min(f.hs,f.as)}`,mvpsb:sb,pr,eu:G.eu,rec:`${meu().v}-${meu().d}${meu().e?'-'+meu().e:''}`,nv});
 G.ts.forEach(t=>{t.hist.unshift({ano:G.ano,v:t.v,d:t.d,e:t.e,seed:t.seed,c:t.i===c,tec:t.coach.n});if(t.hist.length>25)t.hist.pop();t.rep=cl(t.rep+(t.i===c?3:t.seed?1:0)+(pct(t)-.5)*4,45,99)});
 noticia(`${nomeT(T(c))} é campeão do Super Bowl`,`Vitória por ${G.hist[0].pl} sobre ${nomeT(T(v))}.`,'liga',f.id);
 if(pr.mvp)noticia(`${pr.mvp.n} é o MVP da temporada`,`${pr.mvp.x}. Joga no ${T(pr.mvp.t).no}.`,'liga');
 const k=G.tec;if(c===G.eu){k.tit++;k.rep=cl(k.rep+8,1,99);k.conq.sb=k.conq.sb||G.ano;meu().dir=100;meu().tor=100}
 k.h.unshift({ano:G.ano,t:G.eu,v:meu().v,d:meu().d,e:meu().e,nv,rk:0});
 const ok=nv>=G.meta.k;meu().dir=cl(meu().dir+(ok?14+(nv-G.meta.k)*5:-12-(G.meta.k-nv)*7),0,100);if(ok&&nv>G.meta.k)k.rep=cl(k.rep+3,1,99);
 msg('Diretoria',ok?'Meta cumprida':'Meta não cumprida',ok?`A meta era ${G.meta.n.toLowerCase()} e o time chegou lá.`:`A meta era ${G.meta.n.toLowerCase()}. A diretoria esperava mais.`);
 for(const p of Object.values(G.ps)){if(p.s.j){p.c=p.c||{};for(const c of['py','pt','ry','rt','rc','cy','ct','sk','in','fm','dt'])if(p.s[c])p.c[c]=(p.c[c]||0)+p.s[c];p.h.unshift({ano:G.ano,t:p.t,j:p.s.j,x:resumoS(p),nt:Math.round(mediaN(p)*10)/10,o:p.o});if(p.h.length>16)p.h.pop()}}
 if(typeof marcasTec==='function'&&G.mel)marcasTec();
 if(typeof metaPch==='function')metaPch(ok,nv);pagaPatFim(ok,c===G.eu);if(typeof relatorioF==='function')msg('Finanças',`Relatório de ${G.ano}`,txRel(relatorioF())+'.','ingresso');if(typeof fechaResumo==='function')try{fechaResumo()}catch(e){console.warn('Resumo:',e.message)}
 // ordem do draft
 const S=resumo(),fase=i=>{const g=G.jogos.filter(j=>j.s>18&&j.d&&(j.h===i||j.a===i));if(!g.length)return T(i).seed?1:0;return i===c?9:Math.max(...g.map(j=>j.s))};
 G.ordD=[...G.ts].sort((a,b)=>fase(a.i)-fase(b.i)||S[a.i].p-S[b.i].p||S[a.i].pp-S[a.i].pc-(S[b.i].pp-S[b.i].pc)).map(t=>t.i);
 G.fase='off';G.et='balanco';
 // dança dos técnicos
 G.danca=[];G.ts.forEach(t=>{if(t.i===G.eu)return;const e=pct(t)-(t.fc-74)*.03;t.coach.a++;if((e<.33&&R()<.6)||(pct(t)<.25&&R()<.5)){G.danca.push({t:t.i,saiu:t.coach.n});t.coach={n:novoNome(),a:0};G.danca[G.danca.length-1].ent=t.coach.n;t.tat.of=pick(Object.keys(ESQ_A));t.tat.df=pick(['d43','d34','d425','d46'])}});if(typeof fimCoord==='function')fimCoord();
 G.convites=ofertasTec(nv,ok);
 if(G.op.dem&&!ok&&meu().dir<22&&!(G.modoC==='ini'&&G.tec.h.length<2))demite('A temporada ficou longe da meta e a diretoria decidiu trocar o comando.')}
// franquias que procuram a pessoa: só as que estão ao alcance da reputação, primeiro as que trocaram de técnico
function ofertasTec(nv,ok){const k=G.tec,al=G.ts.filter(t=>t.i!==G.eu&&t.rep<=k.rep+14),vg=al.filter(t=>G.danca.some(d=>d.t===t.i)),mais=nv-G.meta.k;
 let n=mais>0||nv>=4?Math.min(3,1+Math.max(1,mais)):ok?(R()<.55?1:0):meu().dir<30?1:0;if(!n||!al.length)return[];
 const L=[...shuf([...vg]).sort((a,b)=>b.rep-a.rep),...[...al].sort((a,b)=>b.rep-a.rep).slice(0,6).filter(t=>!vg.includes(t))].slice(0,n);
 if(L.length)msg('Empresário',L.length>1?`${L.length} times querem você`:`${L[0].no} quer você`,`${L.map(nomeT).join(', ')} ${L.length>1?'mandaram propostas':'mandou uma proposta'}. Você pode assumir ou continuar no ${meu().no}. A resposta vale até a próxima temporada começar.`,'convites');return L.map(t=>t.i)}
function demite(m,pediu){const t=meu();G.demitido={de:G.eu,m};G.tec.rep=cl(G.tec.rep-6,1,99);G.tec.dem=(G.tec.dem||0)+1;t.coach={n:novoNome(),a:0};const c=G.ts.filter(x=>x.i!==G.eu).sort((a,b)=>Math.abs(a.rep-G.tec.rep-4)-Math.abs(b.rep-G.tec.rep-4)).slice(0,9);G.convites=shuf(c).slice(0,4).map(x=>x.i);noticia(`${t.no} demite ${G.tec.n}`,m,'clube');
 if(!pediu&&G.fase!=='off'){G.sem++;if(G.sem===19)montaPO(19)}autosave();return true}
function assume(i){if(typeof viraReservas==='function'){viraReservas();timeTreino().forEach(saiTT)}const de=meu();if(!G.demitido)de.coach={n:novoNome(),a:0};de.auto=false;de.tat={...TATICA0(),of:pick(Object.keys(ESQ_A)),rp:ri(42,49)};G.eu=i;const t=meu();t.coach={n:G.tec.n,a:0};t.auto=true;t.tat={...TATICA0()};G.decC=[];if(typeof alinhaC==='function')alinhaC(t);t.dir=70;t.tor=62;G.demitido=null;G.convites=[];G.patr=null;G.ofPat=ofertasPat();mexeu();defineMeta();G.inbox=[];msg('Diretoria',`${gx('Bem-vindo','Bem-vinda')} ao ${t.no}`,`A meta é ${G.meta.n.toLowerCase()}.`);noticia(`${G.tec.n} assume o ${nomeT(t)}`,gx('O novo técnico','A nova técnica')+' já trabalha com o elenco.','clube');autosave()}
function conquistas(j,win,my,ot){const c=G.tec.conq,s=(k)=>{if(!c[k]){c[k]=G.ano;msg('Conquista',CONQ[k][0],CONQ[k][1])}};if(!win)return;s('v1');if(ot===0)s('shut');if(my>=50)s('p50');if(my-ot>=30)s('gol');if(j.ot)s('ot');if(j.s>18)s('po');if(j.s===21)s('conf');if(meu().v>=13)s('v13');if(meu().v===17)s('inv');if(G.tec.v>=50)s('c50');if(j.box&&j.box.some(x=>(x.i===0?j.h:j.a)===G.eu&&(x.s.py||0)>=400))s('py4')}
const CONQ={v1:['Primeira vitória','Venceu o primeiro jogo da carreira'],shut:['Nada passa','Venceu sem sofrer pontos'],p50:['Meia centena','Marcou 50 pontos ou mais num jogo'],gol:['Atropelo','Venceu por 30 pontos ou mais'],ot:['Nervos de aço','Venceu na prorrogação'],py4:['Aéreo','Um QB seu passou de 400 jardas num jogo'],v13:['Máquina','13 vitórias na temporada regular'],inv:['Temporada perfeita','17 vitórias e nenhuma derrota'],po:['Janeiro é nosso','Venceu um jogo de playoffs'],conf:['Rumo ao Super Bowl','Venceu a final de conferência'],sb:['Campeão','Venceu o Super Bowl'],c50:['Estrada longa','50 vitórias na carreira']};
function noticia(t,x,k,j){G.news.unshift({t,x,k,j,ano:G.ano,s:G.sem});if(G.news.length>120)G.news.pop()}
function msg(de,t,x,ac){if(de==='Conquista'&&typeof ganhaP==='function')ganhaP(1,`Conquista: ${t}`);if(typeof agrupaMsg==='function'&&agrupaMsg(de,t,x))return;G.inbox.unshift({id:R().toString(36).slice(2),de,t,x,ac,s:G.sem,ano:G.ano,l:0});if(G.inbox.length>80)G.inbox.pop()}
// ---- mercado ----
function podeAssinar(i,sal){return espaco(i)>=sal&&(elenco(i).length<53||G.fase==='off')}
function dispensa(p){if(typeof saiuPer==='function')saiuPer(p);const t=T(p.t),m=custoDisp(p);prende(t,m);soltaRe(p);delete p.ir;p.t=-1;p.lst=0;p.anos=0;mexeu();return m}
// ---- contratos reestruturados ----
// p.re = { a: temporada aliviada, b: salário cheio, d: valor adiado, m: acréscimo por ano depois }. O salário volta ao cheio mais o acréscimo na virada
const JURO_RE=1.1,cent=v=>Math.round(v*10)/10;
// temporada que as contas olham agora, quantas o jogador ainda tem a partir dela e quanto pesa em cada uma
const anoAlvo=()=>G.fase==='off'?G.ano+1:G.ano,tempRest=p=>viraAno()?p.anos-1:p.anos;
const salEm=(p,k=0)=>p.re&&(p.re.a<anoAlvo()?p.re.a===G.ano&&viraAno():k>0)?cent(p.re.b+p.re.m):p.sal;
const adiado=p=>p.re?cent(p.re.m*Math.max(0,tempRest(p)-(p.re.a===anoAlvo()?1:0))):0;
const podeRe=p=>p.t===G.eu&&!G.op.semTeto&&tempRest(p)>=2&&!(p.re&&p.re.a===anoAlvo())&&salEm(p)>=4;
function contaRe(p,f){const s=salEm(p),n=tempRest(p)-1,d=cent((s-1)*f);return{d,m:cent(d*JURO_RE/n),n,s:cent(s-d)}}
function reestrutura(p,f){const v=salEm(p),c=contaRe(p,f);p.re={a:anoAlvo(),b:v,d:c.d,m:c.m};p.sal=c.s;mexeu();return c}
// dinheiro preso: antes da virada vai para o teto do ano seguinte
const presos=()=>viraAno()?meu().mortoP||0:morto(G.eu);
function prende(t,v){if(v>0)viraAno()?t.mortoP=cent((t.mortoP||0)+v):t.morto=cent((t.morto||0)+v)}
const custoDisp=p=>{const s=p.re?p.re.b:p.sal;return cent((viraAno()&&p.anos<=1?0:tempRest(p)>1?s*.4:s*.15)+(p.t===G.eu?adiado(p):0))};
function soltaRe(p){if(!p.re)return;p.sal=p.re.b;delete p.re}
// ---- franchise tag ----
// média dos cinco maiores salários da posição, ou 20% de aumento, o que for maior. Repetir encarece
const vezTag=p=>p.tag&&p.tag.a===G.ano?p.tag.n+1:1;
function valorTag(p){const L=Object.values(G.ps).filter(q=>q.t>=0&&q.pos===p.pos&&q!==p).map(q=>q.sal).sort((a,b)=>b-a).slice(0,5),md=L.length?L.reduce((a,b)=>a+b,0)/L.length:salMerc(p),n=vezTag(p),s=p.re?p.re.b:p.sal;return cent(Math.max(md*1.055,s*(n>=3?1.44:1.2),1.5))}
const tagUsada=()=>G.tag&&G.tag.a===G.ano?Pj(G.tag.p):null,janelaTag=()=>viraAno()&&!G.pre;
const podeTag=p=>janelaTag()&&!(G.tag&&G.tag.a===G.ano)&&p.t===G.eu&&p.anos<=1;
function poeTag(p){const v=valorTag(p),n=vezTag(p);G.tag={a:G.ano,p:p.id,s:p.sal,m:p.mor,t:p.tag||null};p.tag={a:G.ano+1,n};delete p.re;p.sal=v;p.anos=2;mexeu();return v}
function tiraTag(){const p=tagUsada();if(!p||!janelaTag()||p.anos!==2||!p.tag)return false;p.sal=G.tag.s;p.anos=1;p.mor=G.tag.m;if(G.tag.t)p.tag=G.tag.t;else delete p.tag;G.tag=null;mexeu();return true}
// antes da virada de contratos, renovações contam no teto do ano seguinte
const antesVirada=()=>!(G.fase==='off'&&(virou()||G.et==='camp'));
const viraAno=()=>G.fase==='off'&&antesVirada();
function tetoLivre(p){if(G.op.semTeto)return 999;const m=p.t===G.eu;if(viraAno())return Math.round((G.teto*1.055-elenco(G.eu).filter(x=>x!==p&&x.anos>1).reduce((s,x)=>s+salEm(x),0)-(meu().mortoP||0))*10)/10;return Math.round((espaco(G.eu)+(m?p.sal:0))*10)/10}
function pedida(p,i=G.eu){const b=salMerc(p),t=T(i);const x=1.04-(t.rep-70)*.0022-(pct(t)>.6?.03:0)+(p.t===i&&p.mor<45?.12:0);return Math.max(1,Math.round(b*x*(typeof pedePer==='function'?pedePer(p,i):1)*(typeof valPB==='function'?valPB(p):1)*10)/10)}
function contrata(p,i,sal,anos){delete p.ir;delete p.re;delete p.tag;p.t=i;p.sal=sal;p.anos=anos;p.mor=72;p.lst=0;numera(p);acertaDep(T(i));mexeu()}
function interesse(p,sal,anos,i=G.eu){const pd=pedida(p,i);let r=sal/pd;if(p.idade<27&&anos>4)r-=.05;if(p.idade>30&&anos>=2)r+=.03;if(p.idade>=33&&anos>3)r-=.02;if(anos===1&&p.o>75)r-=.05;return r}
function respProposta(p,sal,anos){const r=interesse(p,sal,anos);if(r>=1)return{ok:1};if(r>.93&&R()<(typeof cedePer==='function'?cedePer(p):.4))return{ok:1};return{ok:0,c:Math.round(pedida(p)*(1+(anos===1&&p.o>75?.05:0))*10)/10}}
const nec=(i,pos)=>{const L=elenco(i).filter(p=>p.pos===pos).sort((a,b)=>b.o-a.o),st=POS[pos].st;return{n:L.length,b:L.length>=st?L.slice(0,st).reduce((s,p)=>s+p.o,0)/st:45,p:L[st-1]?L[st-1].o:40}};
function trocaVale(i,dou,rec){// IA i: recebe "dou" (do usuário), entrega "rec"
 // na temporada, quem briga por título não vende titular barato; reserva pronto que não jogaria vale menos
 const briga=G.fase!=='off'&&forcaT(i).rk<=12?.13:0;
 const v=(x,rece)=>{if(x.r)return valorPick(x.r,x.o);const n=nec(i,x.pos).p;return valor(x)*(rece?(1+cl((x.o-n)*.025,-.35,.3))*(x.o<n-4&&x.pot<n?.7:1):x.o>=n?1.12+briga+(x.o>=88?.1:0):.95)};
 const ord=(L,f)=>L.map(f).sort((a,b)=>b-a).reduce((s,a,k)=>s+a*Math.pow(.86,k),0);
 return{g:ord(dou,x=>v(x,true)),p:ord(rec,x=>v(x,false))}}
function avaliaTroca(i,dou,rec){const{g,p}=trocaVale(i,dou,rec);const jd=dou.filter(x=>!x.r),jr=rec.filter(x=>!x.r);const m=[1.02,1.12,1.3][G.op.dif];
 const ei=espaco(i)+jr.reduce((s,x)=>s+x.sal,0)-jd.reduce((s,x)=>s+x.sal,0),eu=espaco(G.eu)+jd.reduce((s,x)=>s+x.sal-(viraAno()?0:adiado(x)),0)-jr.reduce((s,x)=>s+x.sal,0);
 if(!dou.length||!rec.length)return{ok:0,m:'Escolha o que cada lado entrega.'};
 if(eu<0)return{ok:0,m:'O seu time estoura o teto salarial com essa troca.'};if(ei<0)return{ok:0,m:`${T(i).no} não tem espaço no teto salarial.`};
 if(G.fase!=='off'){if(naAtiva(G.eu).length-jd.filter(x=>!x.ir).length+jr.length>53)return{ok:0,m:'O seu elenco passaria de 53 jogadores.'};if(elenco(i).length-jr.length+jd.length>53)return{ok:0,m:`O elenco do ${T(i).no} passaria de 53 jogadores.`}}
 const q=g/(p*m);return{ok:q>=1,q,m:q>=1?`${T(i).no} aceita.`:q>.85?`${T(i).no} está perto de aceitar. Falta pouco.`:q>.6?`${T(i).no} quer bem mais.`:`${T(i).no} não vê vantagem nenhuma.`}}
function fazTroca(i,dou,rec){if(typeof saiuPer==='function')dou.forEach(x=>x.r||saiuPer(x));for(const x of dou)if(!x.r&&x.re){prende(meu(),adiado(x));x.re.m=0}for(const x of dou)if(!x.r)delete x.ir;for(const x of dou)x.r?x.d=i:(x.t=i,x.lst=0,numera(x));for(const x of rec)x.r?x.d=G.eu:(x.t=G.eu,x.mor=70,numera(x));acertaDep(meu());ordAuto(T(i));mexeu();const f=x=>x.r?`escolha de ${x.r}ª rodada`:x.n;noticia(`Troca entre ${meu().no} e ${T(i).no}`,`${meu().no} recebe ${rec.map(f).join(', ')}. ${T(i).no} recebe ${dou.map(f).join(', ')}.`,'mercado')}
function propostasIA(){const L=elenco(G.eu).filter(p=>p.lst||R()<.004);G.prop=(G.prop||[]).filter(x=>x.ate>=G.sem&&Pj(x.p)&&Pj(x.p).t===G.eu);
 for(const p of L){if(R()>.75)continue;const c=shuf(G.ts.filter(t=>t.i!==G.eu&&espaco(t.i)>p.sal&&elenco(t.i).length<=53)).slice(0,12).sort((a,b)=>nec(a.i,p.pos).p-nec(b.i,p.pos).p)[0];if(!c||nec(c.i,p.pos).p>p.o+4)continue;
  const v=valor(p)*(.8+R()*.3);const pk=G.picks[G.ano+1].filter(x=>x.d===c.i).map(x=>({x,v:valorPick(x.r,x.o)})).filter(x=>x.v<=v*1.15).sort((a,b)=>b.v-a.v)[0];if(!pk||G.prop.some(z=>z.p===p.id&&z.t===c.i))continue;
  G.prop.push({id:R().toString(36).slice(2),p:p.id,t:c.i,r:pk.x.r,o:pk.x.o,ate:G.sem+2});msg('Mercado',`${c.no} quer ${p.n}`,`Oferta: escolha de ${pk.x.r}ª rodada do próximo draft. Responda em Mercado, Propostas.`,'propostas')}}
function aiSemana(){for(const t of G.ts){if(t.i===G.eu)continue;completa(t.i)}
 if(G.sem<=9&&R()<.5){const[a,b]=shuf(G.ts.filter(t=>t.i!==G.eu)).slice(0,2);const p=pick(elenco(a.i).filter(p=>p.o>=70&&p.o<=84));if(p&&espaco(b.i)>=p.sal&&nec(b.i,p.pos).p<p.o-3){const v=valor(p);const k=G.picks[G.ano+1].filter(x=>x.d===b.i&&Math.abs(valorPick(x.r,x.o)-v)<v*.4)[0];if(k){k.d=a.i;p.t=b.i;numera(p);const cor=elenco(b.i).sort((x,y)=>x.o-y.o);if(cor.length>53){cor[0].t=-1}completa(a.i);noticia(`${b.no} compra ${p.n}`,`${a.no} recebe uma escolha de ${k.r}ª rodada.`,'mercado')}}}
 const fa=Object.values(G.ps).filter(p=>p.t===-1&&p.o>=71);if(fa.length&&R()<.4){const p=pick(fa);const t=shuf(G.ts.filter(t=>t.i!==G.eu&&espaco(t.i)>pedida(p,t.i)&&nec(t.i,p.pos).p<p.o))[0];if(t){const pior=elenco(t.i).filter(x=>x.pos===p.pos).sort((a,b)=>a.o-b.o)[0];if(pior){pior.t=-1;pior.anos=0}contrata(p,t.i,pedida(p,t.i),1)}}}
// garante o mínimo por posição e o elenco de 53
// quem sai do seu time conta como dispensa de verdade, e contratos reestruturados ou com tag são os últimos a sair
function completa(i,cheio=true){const lim=53,sai=d=>{if(i===G.eu)dispensa(d);else{d.t=-1;d.anos=0}},preso=p=>p.re||p.tag?50:0;let L=naAtiva(i);
 const ok=pos=>L.filter(p=>p.pos===pos&&!(p.inj>0)).length;const min=pos=>Math.max(POS[pos].st+(POS[pos].u==='E'?0:1),1);
 const acha=pos=>{const fa=Object.values(G.ps).filter(p=>p.t===-1&&p.pos===pos).sort((a,b)=>b.o-a.o);return fa.find(p=>pedida(p,i)<=Math.max(1.2,espaco(i)))||novoJog(pos,ri(52,60),ri(23,28),-1)};
 for(const pos of PK){let g=0;while(ok(pos)<min(pos)&&g++<6){if(L.length>=lim){const c=PK.map(q=>({q,x:L.filter(p=>p.pos===q).length-POS[q].k})).sort((a,b)=>b.x-a.x)[0].q;const d=L.filter(p=>p.pos===c&&!(p.inj>0)&&ok(c)>min(c)).sort((a,b)=>a.o+preso(a)-b.o-preso(b))[0]||L.filter(p=>p.o<74).sort((a,b)=>a.o+preso(a)-b.o-preso(b))[0];if(!d)break;sai(d);L=naAtiva(i)}const p=acha(pos);contrata(p,i,Math.max(1,Math.min(pedida(p,i),Math.max(1,espaco(i)))),1);L=naAtiva(i)}}
 if(cheio){let g=0;while(L.length<lim&&g++<60){const pos=PK.map(q=>({q,x:POS[q].k-L.filter(p=>p.pos===q).length})).sort((a,b)=>b.x-a.x)[0].q;const p=acha(pos);contrata(p,i,Math.max(1,Math.min(pedida(p,i),Math.max(1,espaco(i)))),1);L=naAtiva(i)}}
 while(L.length>lim){const d=L.map(p=>({p,x:valor(p)+(L.filter(q=>q.pos===p.pos).length<=POS[p.pos].k?3:0)+preso(p)})).sort((a,b)=>a.x-b.x)[0].p;sai(d);L=naAtiva(i)}mexeu()}
function problemas(){const L=naAtiva(G.eu),r=[];if(G.fase!=='off'){if(L.length>53)r.push(`O elenco tem ${L.length} jogadores e o limite é 53.`);for(const pos of PK){const n=L.filter(p=>p.pos===pos&&!(p.inj>0)).length;if(n<POS[pos].st)r.push(`Faltam jogadores disponíveis: ${POS[pos].n} (${n} de ${POS[pos].st}).`)}}if(espaco(G.eu)<0)r.push(`A folha passa do teto em ${din(-espaco(G.eu))}.`);return r}
// ---- draft ----
function geraDraft(){const ano=G.ano+1;Object.values(G.ps).forEach(p=>{if(p.t===-2)delete G.ps[p.id]});const L=[];const w=[13,20,34,15,22,20,9,27,24,27,29,21,3,3];
 for(let k=0;k<262;k++){const pos=wpick(PK,w);const q=Math.pow(k/262,.55);let o=gau(76-q*21,2.6);if(pos==='K'||pos==='P')o+=4;const p=novoJog(pos,cl(o,46,82),pick([21,21,22,22,22,23,23]),-2);p.pot=cl(Math.round(p.o+Math.max(1,gau(14-q*6,4.5))),p.o+1,99);p.eo=Math.round(gau(0,4));p.ep=Math.round(gau(0,6));p.sc=0;L.push(p)}
 L.sort((a,b)=>notaDr(b)-notaDr(a));L.forEach((p,i)=>{p.proj=i+1;p.num=0});G.dc={ano,ids:L.map(p=>p.id)}}
const notaDr=p=>valor({...p,o:p.o+(p.eo||0)*.6,pot:p.pot+(p.ep||0)*.6,sal:1,anos:4});
function faixa(p,k){const err=[7,4,2,0][p.sc||0],m=[1,.5,.2,0][p.sc||0],g=cl(p.o+Math.round((p.eo||0)*m),40+err,99-err);if(!k)return err?[g-err,g+err]:[p.o,p.o];const v=cl(p.pot+Math.round((p.ep||0)*m),g,99-err);return err?[v-err,v+err]:[p.pot,p.pot]}
function iniciaDraft(){const a=G.ano+1;const seq=[];for(let r=1;r<=7;r++)for(const t of G.ordD){const x=G.picks[a].find(q=>q.r===r&&q.o===t);seq.push({r,o:t,d:x.d})}G.dr={seq,k:0,f:[]}}
function escolhe(p,i,r,n){p.t=i;p.cal=G.ano+1;p.dr={ano:G.ano+1,r,n};p.anos=virou()?4:5;p.sal=Math.max(1,Math.round((r===1?9.2-Math.min(n,32)*.18:r===2?2.3:r===3?1.6:1.1)*(G.teto/TETO0)*10)/10);p.exp=0;p.mor=80;numera(p);G.dr.f.push({n,r,t:i,p:p.id});}
function iaEscolhe(i){const D=G.dc.ids.map(Pj).filter(p=>p&&p.t===-2);let b=null,bv=-1;for(const p of D.slice(0,40)){const q=nec(i,p.pos);let v=notaDr(p)*(1+cl((74-q.p)*.03,-.45,.5))*(.92+R()*.16);if(p.pos==='QB'&&q.b>80)v*=.25;if(v>bv){bv=v;b=p}}return b}
function draftPasso(){const d=G.dr,x=d.seq[d.k];if(!x)return null;const p=iaEscolhe(x.d);escolhe(p,x.d,x.r,d.k+1);d.k++;return p}
// ---- intertemporada ----
const ETAPAS=[['balanco','Balanço'],['draft','Draft'],['renov','Renovações'],['fa','Agentes livres'],['camp','Treinos e cortes']];
// contratos já viraram nesta intertemporada? (G.mov só existe depois disso)
const virou=()=>!!G.pre||Array.isArray(G.mov);
function aoCamp(){G.et='camp';if(G.pre)G.evo=[];else treinos();for(const t of G.ts)if(t.i!==G.eu)completa(t.i)}
function avancaEtapa(){
 if(typeof auxCamp==='function')auxCamp();
 if(G.et==='balanco'){if(typeof fechaCoord==='function')fechaCoord();if(typeof viraReservas==='function')viraReservas();G.aposent=[];for(const p of Object.values(G.ps)){if(p.t===-2)continue;const x=p.idade-POS[p.pos].d;if(x>=1&&R()<.13*x+(p.t===-1?.35:0)){G.aposent.push({n:p.n,pos:p.pos,t:p.t,o:p.o});if(p.t===G.eu&&p.re)prende(meu(),adiado(p));delete G.ps[p.id]}}G.ts.forEach(t=>acertaDep(t));mexeu();G.et='draft';iniciaDraft()}
 else if(G.et==='draft'){while(G.dr.k<G.dr.seq.length)draftPasso();G.dc.ids.forEach(id=>{const p=Pj(id);if(p&&p.t===-2){p.t=-1;p.cal=G.ano+1;p.anos=0}});G.dfeito=G.ano;if(virou())aoCamp();else G.et='renov'}
 else if(G.et==='renov'){const usou=new Set();for(const p of Object.values(G.ps)){if(p.t<0)continue;p.anos--;if(p.re&&p.re.a===G.ano)p.sal=cent(p.re.b+p.re.m);if(p.anos<=0){delete p.re;if(p.t!==G.eu){const sal=pedida(p,p.t);const L=nec(p.t,p.pos);if(p.o>=L.p-1&&p.o>63&&R()<.68&&folha(p.t)+sal-p.sal<G.teto*.94){p.sal=sal;p.anos=ri(1,4);continue}if(p.o>=83&&!usou.has(p.t)&&R()<.55){const v=valorTag(p);if(folha(p.t)+v-p.sal<G.teto*.98){usou.add(p.t);p.sal=v;p.anos=1;p.tag={a:G.ano+1,n:vezTag(p)};if(usou.size<=4)noticia(`${T(p.t).no} segura ${p.n} com a franchise tag`,`${POS[p.pos].n}, geral ${p.o}, fica por mais um ano e recebe ${din(v)}.`,'mercado');continue}}}else if(p.auto){}
    p.de=p.t;p.t=-1;p.anos=0}}
  G.teto=Math.round(G.teto*1.055);G.ts.forEach(t=>{t.morto=t.mortoP||0;t.mortoP=0;acertaDep(t);
   if(t.i!==G.eu){let g=0;while(espaco(t.i)<8&&g++<14){const p=elenco(t.i).filter(p=>p.sal>2).sort((a,b)=>(salMerc(a)-a.sal)-(salMerc(b)-b.sal))[0];if(!p)break;p.t=-1;p.anos=0;mexeu()}}});
  G.et='fa';G.dia=1;G.mov=[];mexeu()}
 // carreiras salvas na ordem antiga chegam aqui sem ter feito o draft
 else if(G.et==='fa'){diaFA();if(G.dia<5)G.dia++;else if(G.dfeito!==G.ano){G.et='draft';iniciaDraft()}else aoCamp()}
 else if(G.et==='camp'){const L=naAtiva(G.eu).length;if(L>53)return'Corte o elenco para 53 jogadores antes de começar a temporada.';if(espaco(G.eu)<0)return'A folha está acima do teto salarial.';completa(G.eu,false);
  G.ano++;G.pre=0;delete G.picks[G.ano];novosPicks(G.ano+2);if(!G.picks[G.ano+1])novosPicks(G.ano+1);const fas=Object.values(G.ps).filter(p=>p.t===-1).sort((a,b)=>b.o-a.o);const cnt={};fas.forEach((p,i)=>{cnt[p.pos]=(cnt[p.pos]||0)+1;if(i>260&&cnt[p.pos]>6)delete G.ps[p.id]});
  G.ts.forEach(t=>{t.fc=forcaT(t.i).tot;if(t.i!==G.eu){for(const k in t.staff)if(R()<.25)t.staff[k]=novoStaff(k,cl(gau(68,9),45,95));if(typeof alinhaC==='function')alinhaC(t);if(t.caixa>90&&R()<.4){const k=pick(Object.keys(OBRAS));if(t.obra[k]<6){t.obra[k]++;t.caixa-=40}}}});G.dr=null;G.prop=[];G.mov=null;G.evo=null;G.convites=[];abreTemporada()}
 if(typeof andaObras==='function')andaObras(2);if(typeof cuidaAux==='function')cuidaAux();if(typeof confereDes==='function')confereDes();
 autosave()}
function diaFA(){const L=Object.values(G.ps).filter(p=>p.t===-1&&p.o>=64).sort((a,b)=>b.o-a.o);const n=[26,34,44,60,80][G.dia-1];let c=0;for(const p of L){if(c>=n)break;const C=G.ts.filter(t=>t.i!==G.eu&&elenco(t.i).length<62&&espaco(t.i)>pedida(p,t.i)+4).map(t=>({t,x:p.o-nec(t.i,p.pos).p+R()*7+(elenco(t.i).filter(q=>q.pos===p.pos).length<POS[p.pos].k?5:-4)})).sort((a,b)=>b.x-a.x)[0];if(C&&C.x>0){const s=pedida(p,C.t.i);contrata(p,C.t.i,s,ri(1,4));G.mov.unshift({n:p.n,pos:p.pos,o:p.o,de:p.de??-1,p:C.t.i,s});c++}}G.mov=G.mov.slice(0,120)}
function mediaLiga(){const L=Object.values(G.ps).filter(p=>p.t>=0);return L.reduce((a,p)=>a+p.o,0)/L.length}
function treinos(){G.evo=[];const aj=cl(((G.m0||69)-mediaLiga())*.55,-2,1);for(const p of Object.values(G.ps)){if(p.t===-2)continue;const o0=p.o,po=POS[p.pos],t=p.t>=0?T(p.t):p.t===-3?meu():null;p.idade++;p.exp++;const ct=t?(t.obra.ct-2)*.25+((POS[p.pos].u==='D'?t.staff.dc.q:t.staff.oc.q)-65)*.015+(typeof formaC==='function'?formaC(t,p):0):-.4;const jogou=(p.h[0]&&p.h[0].ano===G.ano)?Math.min(1,p.h[0].j/12):p.t===-3?.35:0;
  let d;if(p.idade<=po.d-3){const f=Math.max(0,p.pot-p.o);d=gau(f*(p.idade<=23?.36:p.idade<=25?.3:.2)*(.65+jogou*.5)+ct*(f>1?1:.3),1.5);d=Math.min(d,f+1)}else if(p.idade<=po.d)d=gau(-.35+ct*.4,1.3);else d=gau(-2.1-(p.idade-po.d)*.55+ct*.4,1.5);
  d=Math.round(cl(d+aj,-9,11));if(d){p.a=p.a.map((x,i)=>cl(x+d+(R()<.3?ri(-1,1):0)-(d<0&&/Velocidade|Mobilidade/.test(po.at[i][0])?1:0),35,99));p.o=calcO(p.pos,p.a)}p.pot=Math.max(p.o,p.idade>=po.d-3?p.o:p.pot);p.en=100;p.inj=0;p.eo=0;p.ep=0;if(p.t===G.eu)G.evo.push({id:p.id,d:p.o-o0})}mexeu();G.ts.forEach(t=>acertaDep(t))}
// ---- saves ----
let _sv=null,slotAtual=1;const DBN='quarta-descida';let _mem={};
function idb(){return new Promise((ok,no)=>{try{const r=indexedDB.open(DBN,1);r.onupgradeneeded=()=>r.result.createObjectStore('s');r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)}catch(e){no(e)}})}
async function dbOp(m,f){const d=await idb();return new Promise((ok,no)=>{const t=d.transaction('s',m),q=f(t.objectStore('s'));t.oncomplete=()=>{d.close();ok(q&&q.result)};t.onerror=t.onabort=()=>{d.close();no(t.error)}})}
// dificuldade: nome e cor (verde, azul e vermelho) em css .dif
const DIFS=['Fácil','Normal','Difícil'],selo_dif=d=>DIFS[d]?`<span class="dif d${d}">${DIFS[d]}</span>`:'';
const meta=()=>({c:G.cid||'',d:G.op.dif,t:G.eu,ano:G.ano+(G.pre?1:0),pre:G.pre?1:0,sem:G.sem,fase:G.fase,et:G.et,n:G.tec.n,q:Date.now(),r:`${meu().v}-${meu().d}`,des:G.des&&!G.des.livre?{id:G.des.id,nv:G.des.nv,fim:G.des.fim}:undefined});
let estadoSave='';
async function salva(slot=slotAtual){if(G.des&&G.des.partida)return true;if(!G.cid&&typeof novoCid==='function')G.cid=novoCid();const cp=JSON.stringify(G),m=meta(),sn=typeof sincOn==='function'&&sincOn(),an=sn?await cidDoSlot(slot):'';try{await dbOp('readwrite',s=>{s.put(cp,'g'+slot);return s.put(m,'m'+slot)});estadoSave='ok';if(sn){if(an&&an!==m.c)saiuDoSlot(an);sincMudou()}return true}catch(e){_mem['g'+slot]=cp;_mem['m'+slot]=m;estadoSave='mem';return false}}
async function lista(){const o={};for(let i=1;i<=6;i++){try{o[i]=await dbOp('readonly',s=>s.get('m'+i))||_mem['m'+i]}catch(e){o[i]=_mem['m'+i]}}return o}
async function carrega(slot){let s;try{s=await dbOp('readonly',x=>x.get('g'+slot))}catch(e){}s=s||_mem['g'+slot];if(!s)return false;G=JSON.parse(s);slotAtual=slot;mexeu();return true}
async function apaga(slot){const sc=typeof sincOn==='function'&&sincOn()?await cidDoSlot(slot):'';delete _mem['g'+slot];delete _mem['m'+slot];delete _mem['c'+slot];try{await dbOp('readwrite',s=>{s.delete('g'+slot);s.delete('c'+slot);return s.delete('m'+slot)})}catch(e){}if(sc)await saiuDoSlot(sc)}
function autosave(){if(typeof indexedDB==='undefined')return;clearTimeout(_sv);_sv=setTimeout(()=>{_sv=0;if(G)salva()},500)}
function valido(o){return !!(o&&o.v===1&&Array.isArray(o.ts)&&o.ts.length===32&&o.ps&&o.tec&&Array.isArray(o.jogos)&&Number.isInteger(o.eu))}
