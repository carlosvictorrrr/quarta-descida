// Utilidades e motor da partida, jogada a jogada.
// sorteio do jogo inteiro: o modo desafio troca por um com semente enquanto monta a situação
let R=Math.random;const ri=(a,b)=>a+Math.floor(R()*(b-a+1)), pick=a=>a[Math.floor(R()*a.length)], cl=(x,a,b)=>x<a?a:x>b?b:x;
const gau=(m=0,s=1)=>m+s*Math.sqrt(-2*Math.log(1-R()))*Math.cos(6.283185*R()), expo=m=>-m*Math.log(1-R());
const wpick=(arr,w)=>{let t=0;for(const x of w)t+=x;let r=R()*t;for(let i=0;i<arr.length;i++){r-=w[i];if(r<=0)return arr[i]}return arr[arr.length-1]};
const shuf=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(R()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const curto=n=>{const p=String(n).split(' ');return p.length>1?p[0][0]+'. '+p.slice(1).join(' '):n};
const calcO=(pos,a)=>Math.round(POS[pos].at.reduce((s,x,i)=>s+x[1]*a[i],0));
const jd=n=>Math.abs(n)===1?n+' jarda':n+' jardas';

const TATICA0=()=>({of:'equil',rp:46,tempo:1,risco:1,prof:1,df:'d43',cob:0,blitz:1,foco:0,alvo:0,dupla:false,espiao:false,rod:1,ord:[]});

// Média de um atributo entre titulares, para medir o encaixe do esquema
function encaixe(esq,dep){let s=0;for(const [p,i] of esq.fit){const L=dep[p].slice(0,POS[p].st);s+=L.reduce((x,q)=>x+q.a[i],0)/(L.length||1)}
  return cl(Math.round(50+(s/esq.fit.length-74)*3.2),5,99)}

const efe=p=>p.o*(.87+.13*(p.en??100)/100);
const med=(L,f=efe)=>L.length?L.reduce((s,p)=>s+f(p),0)/L.length:45;

class Partida{
 // lado: {t:time, dep:{pos:[jogadores]}, tat, bo, bd, be}  bônus de comissão
 constructor(casa,fora,op={}){
  this.L=[casa,fora];this.op=op;this.q=1;this.clk=900;this.sc=[0,0];this.to=[3,3];this.fase='kick';
  this.pq=[[0,0,0,0,0],[0,0,0,0,0]];
  this.pos=R()<.5?0:1;this.recebe2=1-this.pos;this.chuta=1-this.pos;this.down=1;this.dist=10;this.yl=30;
  this.mom=0;this.log=[];this.pts=[];this.ps={};this.lesoes=[];this.fora=new Set();this.over=false;this.ot=0;this.otn=0;this.two=[false,false];
  this.st=[0,1].map(()=>({pl:0,py:0,ry:0,fd:0,t3:0,c3:0,t4:0,c4:0,to:0,sk:0,pen:0,pj:0,pos:0}));
  this.grito=[null,null];this.ex=[];this.elap=0;this.feitas=[new Set(),new Set()];this.tend=[{r:0,n:0},{r:0,n:0}];
  this.calc();
 }
 disp(i,pos){return this.L[i].dep[pos].filter(p=>!this.fora.has(p.id)&&!(p.inj>0))}
 calc(){
  this.un=[0,1].map(i=>{
   const L=this.L[i],T=L.tat,d={};for(const p of PK)d[p]=this.disp(i,p);
   for(const p of PK)if(!d[p].length){const alt=L.dep[p][0]||L.dep.WR[0];d[p]=[{...alt,o:48,a:POS[p].at.map(()=>48),en:100}]}
   const at=(p,k,n=POS[p].st)=>med(d[p].slice(0,n),x=>x.a[k]*(efe(x)/x.o));
   const ea=ESQ_A[T.of],ed=ESQ_D[T.df],fa=(encaixe(ea,d)-50)/50,fd=(encaixe(ed,d)-50)/50;
   const rb=d.RB[0],sc=L.sc,bo=(L.bo||0)+(sc?(T.of===sc.of.k?sc.of.m:sc.of.o):0),bd=(L.bd||0)+(!sc||T.df==='dime'?0:T.df===sc.df.k?sc.df.m:sc.df.o);
   return{d,fa,fd,qb:d.QB[0],rb,
    qbP:at('QB',0)*.45+at('QB',1)*.55+bo,arm:at('QB',2),mob:at('QB',3),
    olP:at('OT',0)*.5+at('OG',1)*.33+at('C',0)*.17+bo*.6,olR:at('OT',1)*.35+at('OG',0)*.42+at('C',1)*.23+bo*.6,
    rbR:med(d.RB.slice(0,2))*1,wr:med(d.WR.slice(0,3)),spd:at('WR',1),te:efe(d.TE[0]),teB:at('TE',1),
    rush:at('EDGE',0)*.62+at('DT',2)*.38+ed.rush+bd*.6+fd*1.5,
    runD:at('DT',0)*.42+at('EDGE',2)*.23+at('LB',0)*.27+at('S',2)*.08+ed.run+bd*.6+fd*1.5,
    cov:at('CB',0,3)*.5+at('S',0)*.3+at('LB',2)*.2+ed.cov+bd*.6+fd*1.5,
    k:d.K[0],p:d.P[0],be:L.be||0};
  });
 }
 S(p){return this.ps[p.id]||(this.ps[p.id]={t:p.t})}
 ad(p,k,v=1){const s=this.S(p);s[k]=(s[k]||0)+v}
 rel(){const m=Math.floor(this.clk/60),s=Math.floor(this.clk%60);return m+':'+String(s).padStart(2,'0')}
 ev(o){Object.assign(o,{wc:Math.round(this.chance()*1000)/1000,q:this.q,clk:this.rel(),sc:[...this.sc],el:this.elap});this.log.push(o);return o}
 marca(i,n,txt){this.sc[i]+=n;this.pq[i][Math.min(this.q,5)-1]+=n;this.pts.push({i,n,txt,q:this.q,clk:this.rel(),el:this.elap,sc:[...this.sc]});this.mom=cl(this.mom+(i?-1:1)*n*.05,-1,1)}
 gasta(s){s=Math.min(s,this.clk);this.clk-=s;this.elap+=s;this.st[this.pos].pos+=s}
 // ---- IA de decisão ----
 dif(){return this.sc[this.pos]-this.sc[1-this.pos]}
 finalMeio(){return (this.q===2||this.q===4||this.q>4)&&this.clk<=120}
 pressa(){const d=this.dif();return (this.q===4&&((d<0&&this.clk<300&&(d<-8||this.clk<150))||(d===0&&this.clk<100)))||(this.q===2&&this.clk<110&&this.yl>25)||(this.q>4&&(d<0||(d===0&&this.clk<270)))}
 quarta(){ // decisão na quarta descida
  const r=this.L[this.pos].tat.risco,fgd=100-this.yl+17,d=this.dif(),fim=this.q>=4;
  const alc=this.un[this.pos].k.a[1]*.34+27.5+(this.op.vento?-4:0);
  if(this.q===5&&this.otn>=1&&d<0){if(d>=-3&&fgd<=alc-4)return'fg';return'go'}
  if(fim&&d<0){const pos2=Math.ceil(-d/8);
   if(this.clk<150||(pos2>1&&this.clk<420)){if(d>=-3&&fgd<=alc&&(this.clk<150))return'fg';if(pos2>1&&d>=-11&&fgd<=alc-3&&this.clk<200)return'fg';if(this.clk<150||this.dist<6)return'go'}}
  if(this.q===2&&this.clk<25&&fgd<=alc)return'fg';
  const lim=[.4,1.1,3.2][r]+(this.yl>50?.8:0)+(this.yl>=98?1:0);
  if(this.dist<=lim&&this.yl>=(r===2?35:r?45:55)&&!(fim&&d>=0&&d<=3&&fgd<=40))return'go';
  if(fgd<=alc-(r===0?3:0))return'fg';
  if(this.yl>62&&this.dist<=2+r*2)return'go';
  return'pu';
 }
 chama(){ // jogada ofensiva automática
  const T=this.L[this.pos].tat,d=this.dif(),E=T.of;
  if(this.q===4&&d>0&&this.podeAjoelhar())return'kn';
  let run=T.rp/100-.01;
  if(E==='air')run-=.09;if(E==='power')run+=.1;if(E==='zone')run+=.05;if(E==='vert')run-=.05;if(E==='rpo')run+=.03;
  if(this.down===1)run+=.07;if(this.down===2)run+=this.dist<=4?.12:this.dist>8?-.05:0;
  if(this.down>=3)run=this.dist<=2?run+.2:this.dist<=4?run-.16:.09;
  if(this.yl>=96)run+=.12;
  if(this.q===4){if(d>0)run+=d>8?.22:.1;if(d>0&&this.clk<240)run+=.15;if(d<0)run-=d<-8?.25:.08}
  if(this.pressa())run=Math.min(run,.09);
  run=cl(run,.03,.93);
  if(R()<run)return R()<(E==='power'?.7:E==='zone'?.35:.52)?'ri':'re';
  let w={ps:.4,sc:.08,pm:.29,pa:.11,pl:.12};
  if(T.prof===0){w.ps+=.12;w.pl-=.06}if(T.prof===2){w.pl+=.09;w.ps-=.1}
  if(E==='west'){w.ps+=.12;w.pl-=.04}if(E==='vert'){w.pl+=.08;w.ps-=.08}if(E==='zone'||E==='power')w.pa+=.08;if(E==='rpo')w.sc+=.05;
  if(this.down>=3&&this.dist>6){w.pm+=.16;w.pl+=.07;w.ps-=.14;w.pa-=.06}
  if(this.pressa()){w.pm+=.12;w.pl+=.08;w.pa=.01;w.sc=.04}
  if(this.yl>82){w.pl=.02;w.ps+=.1}if(this.yl>92)w.pm*=.6;
  const k=Object.keys(w);return wpick(k,k.map(x=>Math.max(.01,w[x])));
 }
 chamaD(){
  const T=this.L[1-this.pos].tat,te=this.tend[this.pos],pr=te.n>8?te.r/te.n:.42;
  let w={base:.4,corrida:.12+(pr-.42)*.5+(T.foco===1?.13:0),blitz:[.05,.14,.27][T.blitz],curta:.14+(T.foco===2?.05:0),funda:.13+(T.foco===2?.09:0)};
  if(this.dist<=2)w.corrida+=.22;if(this.down>=3&&this.dist>7){w.funda+=.15;w.corrida=.02;w.blitz+=.06}if(this.pressa()){w.funda+=.2;w.corrida=.01}
  if(this.yl>88){w.funda=.01;w.curta+=.12}
  const k=Object.keys(w);return wpick(k,k.map(x=>Math.max(.01,w[x])));
 }
 podeAjoelhar(){const d=this.dif(),to=this.to[1-this.pos];return d>0&&this.q===4&&this.clk<=Math.max(0,(4-this.down)*42-to*38)+3}
 // ---- o que falta decidir (para a interface) ----
 pend(){if(this.over)return null;if(this.fase==='kick')return'kick';if(this.fase==='pat')return'pat';return this.down===4?'quarta':'jogada'}
 aplicaOrdens(){for(const i of [0,1]){const T=this.L[i].tat;if(!T.ord||!T.ord.length)continue;const min=Math.floor(this.elap/60),d=this.sc[i]-this.sc[1-i];
   T.ord.forEach((o,k)=>{if(!o.on||this.feitas[i].has(k)||min<o.min)return;const ok=o.pl==='any'||(o.pl==='g'&&d>0&&d>=o.dif)||(o.pl==='e'&&d===0)||(o.pl==='p'&&d<0&&-d>=o.dif);
    const ac=ok?o.ent:o.sen;if(!ok&&!(o.sen&&o.sen.k)&&this.q<5&&min<59)return; if(!ok&&!(o.sen&&o.sen.k))return;
    this.feitas[i].add(k);if(ac&&ac.k){T[ac.k]=ac.v;this.calc();this.ev({tp:'ordem',i,txt:`Ordem cumprida: ${o.n}.`})}})}}
 passo(dec={}){
  if(this.over)return null;
  if(this.q<=4)this.aplicaOrdens();
  if(this.ex.length)this.ex=this.ex.filter(x=>--x.n>0);
  for(const i of[0,1])if(this.grito[i]&&--this.grito[i].n<=0)this.grito[i]=null;
  if(this.fase==='kick')return this.kickoff(dec);
  if(this.fase==='pat')return this.pat(dec.pat);
  if(this.clk<=0)return this.fimQuarto();
  // aviso de dois minutos
  let j=dec.j;
  if(!j){if(this.down===4&&!this.podeAjoelhar()){const q=dec.quarta||this.quarta();j=q==='go'?(this.dist<=2?wpick(['ri','ps','pm'],[.5,.35,.15]):wpick(['ps','pm','pl'],[.35,.5,.15])):q}
   else if(this.finalMeio()&&this.fgAgora())j='fg';else j=this.chama()}
  if(j==='go')j=this.dist<=2?'ri':'pm';
  const df=dec.d||this.chamaD();
  return this.joga(j,df);
 }
 fgAgora(){const d=this.dif(),f=100-this.yl+17,alc=this.un[this.pos].k.a[1]*.34+27.5;return f<=alc&&this.clk<(this.q===2?11:7)&&(this.q===2||(this.q>=4&&d<=0&&d>=-3))}
 bon(i,k){const g=this.grito[i];let v=(g?(g[k]||0):0)+(this.L[i].hab||0);for(const x of this.ex)if(x.i===i)v+=x[k]||0;return v}
 adv(){return (this.pos?-1:1)*(1.1+this.mom*1.4)*(this.op.neutro?.25:1)}
 corrida(ext,df,qb){
  const o=this.pos,A=this.un[o],D=this.un[1-o],T=this.L[o].tat,E=T.of;
  const car=qb?A.qb:wpick(A.d.RB.slice(0,3),[[.74,.2,.06],[.61,.3,.09],[.45,.36,.19]][T.rod].slice(0,Math.min(3,A.d.RB.length)));
  const rb=qb?A.mob*.5+38:efe(car);
  let ad=(A.olR*.5+rb*.38+A.teB*.12)-(D.runD+0)+this.adv()+this.bon(o,'a')-this.bon(1-o,'d');
  if(E==='power'&&!ext)ad+=2.5+A.fa*4;if(E==='zone'&&ext)ad+=2.5+A.fa*4;if(E==='rpo')ad+=A.fa*2;if(E==='air')ad-=3;if(E==='equil')ad+=.8+A.fa*1.5;
  if(this.L[1-o].tat.foco===1)ad-=2.2;if(this.L[1-o].tat.foco===2)ad+=2.2;
  let m={base:0,corrida:-1.5,blitz:.15,curta:.3,funda:1.1}[df],st=.19-ad*.004+(ext?.035:0)+(df==='corrida'?.08:df==='blitz'?.07:0);
  if(this.L[1-o].tat.espiao&&qb)m-=2;
  let y;const u=R();
  if(u<cl(st,.06,.42))y=-Math.floor(expo(ext?1.7:1.1));
  else if(u>1-cl(.024+ad*.0007+(ext?.01:0)+(car.a[1]-75)*.0004,.008,.05))y=Math.round(11+expo(13));
  else y=Math.round(Math.max(0,gau(4.9+m+ad*.068+(ext?.35:0),2.7)));
  return{y:Math.max(y,-6),car};
 }
 alvos(tipo){const o=this.pos,A=this.un[o],T=this.L[o].tat,D=this.L[1-o].tat;
  const c=[...A.d.WR.slice(0,4),...A.d.TE.slice(0,2),...A.d.RB.slice(0,2)];
  const bw={sc:[.25,.15,.12,.03,.08,.0,1.1,.3],ps:[.94,.85,.74,.24,.78,.22,.46,.15],pm:[1.04,.94,.76,.24,.7,.16,.14,.04],pa:[1.06,.94,.62,.16,.82,.18,.13,.03],pl:[1.2,1.06,.76,.22,.3,.05,.03,.0]}[tipo];
  const nW=Math.min(4,A.d.WR.length),nT=Math.min(2,A.d.TE.length);
  const best=A.d.WR.slice(0,3).reduce((a,b)=>b.o>a.o?b:a,A.d.WR[0]);
  const w=c.map((p,i)=>{const k=i<nW?i:i<nW+nT?4+i-nW:6+i-nW-nT;let x=(bw[k]||.02)*Math.exp((p.o-74)*.013);if(T.alvo===p.id)x*=1.65;if(D.dupla&&p===best)x*=.62;return x});
  const r=wpick(c,w);return{r,dup:D.dupla&&r===best}}
 tack(tipo){const D=this.un[1-this.pos].d;
  const g=tipo==='sack'?[['EDGE',3,.62],['DT',3,.26],['LB',3,.12]]:tipo==='int'?[['CB',3,.5],['S',2,.33],['LB',3,.17]]:tipo==='longe'?[['CB',3,.4],['S',2,.38],['LB',3,.22]]:[['LB',3,.37],['DT',3,.16],['EDGE',3,.16],['S',2,.17],['CB',3,.14]];
  const x=wpick(g,g.map(z=>z[2])),L=D[x[0]].slice(0,x[1]);return wpick(L,L.map((p,i)=>Math.exp((p.o-74)*.03)*[1,.92,.75][i]))}
 lesao(L){if(this.op.semLesao)return null;const i=R()<.5?this.pos:1-this.pos,A=this.un[i];
  if(R()>.0062)return null;const pk=pick(this.pos===i?['RB','WR','WR','TE','OT','OG','C','QB','WR','RB']:['EDGE','DT','LB','LB','CB','CB','S','EDGE']);
  const p=A.d[pk][Math.min(ri(0,POS[pk].st-1),A.d[pk].length-1)];if(!p||!p.id||this.fora.has(p.id)||R()<(this.L[i].med||0)*.05)return null;
  const s=Math.max(1,Math.round(R()<.6?ri(1,3):R()<.8?ri(4,8):ri(9,20)));this.fora.add(p.id);const x={p,i,s,oq:pick(['tornozelo','joelho','ombro','posterior da coxa','costelas','mão','concussão','virilha'])};this.lesoes.push(x);this.calc();return x}
 joga(j,df){
  const o=this.pos,d=1-o,A=this.un[o],D=this.un[d],so=this.st[o],sd=this.st[d],T=this.L[o].tat,de=this.yl,desc=this.down,dist=this.dist;
  const e={tp:'jogada',j,df,o,de,desc,dist,para:de};
  if(j==='pu')return this.punt(e);if(j==='fg')return this.fg(e);
  if(j==='kn'){this.gasta(42);this.yl=Math.max(1,this.yl-1);this.down++;this.ad(A.qb,'ra');e.para=this.yl;e.y=-1;e.txt=`${curto(A.qb.n)} ajoelha para gastar o relógio.`;if(this.down>4)this.troca(100-this.yl);return this.fecha(e)}
  if(j==='sp'){this.gasta(1);this.down++;e.y=0;e.txt=`${curto(A.qb.n)} joga a bola no chão e para o relógio.`;if(this.down>4)this.troca(100-this.yl);return this.fecha(e)}
  if(desc===3)so.t3++;if(desc===4)so.t4++;
  // faltas antes ou durante a jogada
  if(R()<.062){const r=R();let y=0,tx,quem=o,auto=false;
   if(r<.3){y=-5;tx='Saída falsa do ataque'}else if(r<.58){y=-10;tx='Holding do ataque'}else if(r<.75){y=5;quem=d;tx='Impedimento da defesa'}else if(r<.9){y=5;quem=d;auto=true;tx='Holding da defesa'}else{y=ri(10,24);quem=d;auto=true;tx='Interferência no passe'}
   if(y<0)y=Math.max(y,-Math.floor(de/2));else y=Math.min(y,de>=99?0:Math.max(1,Math.floor((100-de)/2)>y?y:Math.floor((100-de)/2)));
   if(desc===3)so.t3--;if(desc===4)so.t4--;
   this.st[quem].pen++;this.st[quem].pj+=Math.abs(y);this.yl=cl(de+y,1,99);this.gasta(4);
   if(auto||y>=dist){this.down=1;this.dist=Math.min(10,100-this.yl);so.fd++}else this.dist=dist-y;
   Object.assign(e,{falta:true,y,para:this.yl,quem,txt:`Flag: ${tx}, ${jd(Math.abs(y))}.`});return this.fecha(e)}
  so.pl++;const passe=!!{ps:1,sc:1,pm:1,pa:1,pl:1}[j];const te=this.tend[o];te.n++;if(!passe)te.r++;
  let y=0,para=true,tov=null,car=null,txt='',tdD=false;
  const ent=(dd)=>{e.fumble=true;this.ad(car,'fu')};
  const esc=passe&&R()<cl(.03+(A.mob-65)*.0025+(T.of==='rpo'?.035+A.fa*.02:0),.008,.13);
  if(!passe||esc){
   const qbk=!passe&&T.of==='rpo'&&R()<cl((A.mob-60)*.008,.02,.28);
   const r=this.corrida(j==='re'||esc,df,esc||qbk);y=r.y;car=r.car;if(esc&&y<0)y=ri(0,4);
   y=Math.min(y,100-de);this.ad(car,'ra');this.ad(car,'ry',y);so.ry+=y;e.car=car.id;e.cn=car.num;
   const tk=this.tack(y>12?'longe':'run');if(de+y<100){this.ad(tk,'tk');if(y<0)this.ad(tk,'tl')}
   const c=curto(car.n);
   txt=esc?`${c} escapa da pressão e corre ${jd(y)}`:y<0?`${c} é derrubado atrás da linha por ${curto(tk.n)}, perda de ${jd(-y)}`:y===0?`${c} não sai do lugar, parado por ${curto(tk.n)}`:y>=15?`${c} acha o espaço e dispara ${jd(y)}`:`${c} corre ${j==='re'?'por fora':'pelo meio'} e ganha ${jd(y)}`;
   if(de+y<100&&R()<.0085+(this.op.chuva?.004:0)){const f=this.tack('run');this.ad(f,'ff');ent();if(R()<.52){tov='fum';this.ad(f,'fr');txt+=`. Fumble! ${curto(f.n)} recupera para ${this.L[d].t.ab}`}else txt+='. Fumble, mas o ataque recupera'}
   e.tipo='corrida';
  }else{
   e.tipo='passe';
   const V=D.rush+this.bon(d,'d')*.6-(A.olP+this.bon(o,'a')*.4);
   const bz=this.L[d].tat.cob===1?.004:0;
   let ps=.064*({ps:.62,sc:.4,pm:1.05,pa:1.2,pl:1.45}[j])*Math.exp(V*.036)*Math.exp(-(A.mob-68)*.009)*(df==='blitz'?1.75:df==='funda'?.85:1);
   if(R()<cl(ps,.012,.24)){
    y=-ri(4,9);y=Math.max(y,-de);const k=this.tack('sack');this.ad(k,'sk');this.ad(k,'tk');this.ad(A.qb,'sd');so.py+=y;sd.sk++;car=A.qb;e.sack=true;e.car=car.id;e.cn=car.num;
    txt=`Sack! ${curto(k.n)} derruba ${curto(A.qb.n)}, perda de ${jd(-y)}`;
    if(R()<.075){this.ad(k,'ff');ent();if(R()<.55){tov='fum';txt+=`. Bola solta, ${this.L[d].t.ab} recupera`}}
   }else{
    const {r,dup}=this.alvos(j);const rq=efe(r);
    let ad=(A.qbP*.5+rq*.32+A.olP*.18)-(D.cov*.66+D.rush*.34)+this.adv()+this.bon(o,'a')-this.bon(1-o,'d');
    const E=T.of;let bc=0,bi=1,ya=1;
    if(E==='west'&&(j==='ps'||j==='sc'))bc+=.02+A.fa*.04;if(E==='vert'&&j==='pl')bc+=.03+A.fa*.05;if(E==='air')bc+=.012+A.fa*.035;if((E==='zone'||E==='power')&&j==='pa')bc+=.03+A.fa*.03;if(E==='rpo')bc+=A.fa*.02;if(E==='equil')bc+=.008+A.fa*.02;
    if(j==='pl')bc+=(A.arm-74)*.003+(A.spd-74)*.002;
    const Dt=this.L[d].tat;if(Dt.foco===2)bc-=.018;if(Dt.foco===1)bc+=.02;
    if(Dt.cob===1){bi*=1.12;ya*=1.12;bc-=.012}if(Dt.cob===2){bi*=1.05;ya*=.9;bc+=.008}
    const mx={ps:{base:0,corrida:.03,blitz:.03,curta:-.1,funda:.07},sc:{base:0,corrida:-.02,blitz:.06,curta:-.12,funda:.03},pm:{base:0,corrida:.05,blitz:.02,curta:.05,funda:-.05},pa:{base:.01,corrida:.12,blitz:-.02,curta:.02,funda:-.06},pl:{base:0,corrida:.08,blitz:.05,curta:.07,funda:-.13}}[j][df];
    if(dup)bc-=.08;if(this.op.chuva)bc-=.025;if(this.op.neve)bc-=.04;if(this.op.vento&&j==='pl')bc-=.05;if(this.op.nevoa&&(j==='pl'||j==='pm'))bc-=.03;
    const pc=cl({ps:.735,sc:.79,pm:.605,pa:.62,pl:.385}[j]+ad*.0054+bc+mx,.12,.93);
    const ar=j==='sc'?ri(-3,1):Math.round({ps:gau(4,2.2),pm:gau(10.6,2.8),pa:gau(11.5,4.5),pl:gau(24.5,6.5)}[j]);
    const air=Math.min(ar,100-de+ri(1,6));e.ar=air;e.alvo=r.id;e.an=r.num;
    this.ad(A.qb,'pa');this.ad(r,'tg');
    const pin=cl(.0205*{ps:.65,sc:.35,pm:1.15,pa:1.1,pl:2.1}[j]*Math.exp(-ad*.042)*bi*(df==='funda'&&j==='pl'?1.5:1)*(this.pressa()?1.25:1),.002,.11);
    const u=R();const nq=curto(A.qb.n),nr=curto(r.n);
    if(u<pin){tov='int';const k=this.tack('int');this.ad(k,'in');this.ad(A.qb,'pi');e.int=true;y=Math.min(air,99-de);txt=`Interceptado! ${curto(k.n)} lê o passe de ${nq} para ${nr}`;car=k;e.cn=k.num}
    else if(u<pin+pc){let yac=expo({ps:3.15,sc:6.1,pm:2.3,pa:2.7,pl:2.9}[j]*ya*(1+(r.a[1]-74)*.008));if(R()<.013)yac+=ri(12,40);
     y=Math.min(Math.round(air+yac),100-de);if(j==='sc'&&df==='blitz')y=Math.min(y+ri(1,6),100-de);y=Math.max(y,-5);
     this.ad(A.qb,'pc');this.ad(A.qb,'py',y);this.ad(r,'rc');this.ad(r,'cy',y);so.py+=y;car=r;e.car=r.id;e.cn=r.num;e.comp=true;
     if(de+y<100){const k=this.tack(y>9?'longe':'run');this.ad(k,'tk')}
     txt=y>=25?`${nq} solta o braço e acha ${nr} para ${jd(y)}`:j==='sc'?`Screen para ${nr}, ${jd(y)}`:`${nq} completa para ${nr}, ${jd(y)}`;
     if(de+y<100&&R()<.006){ent();if(R()<.5){tov='fum';txt+=`. Fumble depois da recepção, bola de ${this.L[d].t.ab}`}}
     if(R()<(this.pressa()?.32:.14))para='lat';
    }else{y=0;para=false;const k=this.tack('int');if(R()<.42){this.ad(k,'pd');txt=`${nq} tenta ${nr}, mas ${curto(k.n)} desvia`}else txt=pick([`Passe incompleto de ${nq} para ${nr}`,`${nr} não segura o passe de ${nq}`,`${nq} é pressionado e joga fora`])}
   }
  }
  e.y=y;let nova=de+y;
  // relógio
  let g=ri(4,7);if(para===true||para==='lat'){const late=(this.q===2&&this.clk<120)||(this.q>=4&&this.clk<300);
    if(!(para==='lat'&&late)&&!tov&&nova<100){let ro=[37,33,17][T.tempo];if(this.pressa())ro=13;else if(this.q===4&&this.dif()>0&&this.clk<360)ro=39;
     if(this.clk<=125&&(this.q===2||this.q>=4)){const quer=this.dif()>0?d:this.dif()<0||this.q===2?o:-1;if(quer>=0&&this.to[quer]>0&&this.clk-g>4&&(quer===o?this.pressa():true)&&!this.semTO?.[quer]){this.to[quer]--;ro=0;e.tempo=quer}}
     if(this.pedeTO!=null&&this.to[this.pedeTO]>0&&ro){this.to[this.pedeTO]--;e.tempo=this.pedeTO;this.pedeTO=null;ro=0}
     if(para==='lat')ro*=.45;g+=ro+ri(-3,3)*(ro?1:0)}}
  const antes=this.clk;this.gasta(Math.max(2,g));
  if((this.q===2||this.q===4)&&antes>120&&this.clk<120){const c=Math.max(this.clk,Math.min(120,antes-7));this.elap-=c-this.clk;this.st[this.pos].pos-=c-this.clk;this.clk=c}
  e.les=this.lesao();
  if(tov){so.to++;this.mom=cl(this.mom+(d?-1:1)*.35,-1,1);
   let ret=tov==='int'?Math.round(expo(11)):Math.round(expo(3));let y0=100-cl(nova,1,99);
   if(nova>=100||y0<=0)y0=20,ret=0;
   if(R()<(tov==='int'?.075:.06)||y0+ret>=100){tdD=true}
   e.tov=tov;
   if(tdD){this.pos=d;this.yl=100;e.para=0;e.td=true;this.ad(car&&tov==='int'?car:this.tack('int'),'dt');txt+='. Retorna até a end zone, TOUCHDOWN da defesa!';this.marca(d,6,(tov==='int'?'Interceptação':'Fumble')+' retornado para touchdown');this.fase='pat';e.txt=txt;return this.fecha(e)}
   e.para=cl(100-(y0+ret),1,99);this.troca(cl(y0+ret,1,99));e.txt=txt+'.';return this.fecha(e)}
  if(nova>=100){e.td=true;e.para=100;if(e.tipo==='passe'){this.ad(A.qb,'pt');this.ad(car,'ct')}else this.ad(car,'rt');
   if(desc===3)so.c3++;if(desc===4)so.c4++;if(y>=dist)so.fd++;
   txt+='. TOUCHDOWN!';this.marca(o,6,e.tipo==='passe'?`${curto(car.n)}, passe de ${jd(y)} de ${curto(A.qb.n)}`:`${curto(car.n)}, corrida de ${jd(y)}`);this.yl=100;this.fase='pat';e.txt=txt;return this.fecha(e)}
  if(nova<=0){e.saf=true;e.para=0;this.marca(d,2,'Safety');e.txt=txt+' na própria end zone. SAFETY!';this.fase='kick';this.chuta=o;this.saf=true;this.yl=1;this.fimPosse();return this.fecha(e)}
  this.yl=nova;e.para=nova;
  if(y>=this.dist){this.down=1;this.dist=Math.min(10,100-nova);so.fd++;e.fd=true;if(desc===3)so.c3++;if(desc===4)so.c4++}
  else{this.dist-=y;this.down++;if(this.down>4){e.downs=true;txt+=`. ${this.L[d].t.ab} para na quarta descida`;so.dw=(so.dw||0)+1;this.mom=cl(this.mom+(d?-1:1)*.2,-1,1);this.troca(100-nova)}}
  e.txt=txt+'.';return this.fecha(e);
 }
 troca(y){this.pos=1-this.pos;this.yl=cl(Math.round(y),1,99);this.down=1;this.dist=Math.min(10,100-this.yl);this.fimPosse()}
 fimPosse(){if(this.ot){this.otn++;this.checaOT()}}
 checaOT(){if(!this.ot)return;if(this.sc[0]!==this.sc[1]&&(this.otn>=2||(this.otn===1&&this.sc[this.ot1]<this.sc[1-this.ot1])))this.fim()}
 pChute(d,k){const p=1.03-Math.pow(Math.max(0,d-18)/48,2.3)*.82+(k.a[0]-78)*.0045+(k.a[1]-78)*(d>47?.008:0)-(this.op.vento?.05+(d>45?.07:0):0)-(this.op.neve?.07:this.op.chuva?.03:0);return cl(p,.03,.985)}
 fg(e){const o=this.pos,k=this.un[o].k,d=100-this.yl+17,p=this.pChute(d,k)+this.un[o].be*.004;this.gasta(5);this.ad(k,'fa');const ok=R()<p;Object.assign(e,{tipo:'fg',ok,para:100,fd:false,dk:d});
  if(ok){this.ad(k,'fm');this.S(k).fl=Math.max(this.S(k).fl||0,d);this.marca(o,3,`${curto(k.n)}, field goal de ${jd(d)}`);e.txt=`${curto(k.n)} acerta o field goal de ${jd(d)}.`;this.fase='kick';this.chuta=o;this.fimPosse()}
  else{e.txt=`${curto(k.n)} erra o field goal de ${jd(d)}.`;this.troca(Math.max(20,100-this.yl+7))}return this.fecha(e)}
 punt(e){const o=this.pos,P=this.un[o].p;this.gasta(ri(9,13));let d=Math.round(gau(46+(P.a[1]-76)*.18+(this.op.vento?-3:0),6)),y=this.yl+d;this.ad(P,'pn');let ret=0,tx;
  if(y>=100){const pin=R()<.3+(P.a[0]-76)*.012;y=pin?ri(90,97):80;tx=pin?'e prende o adversário perto da end zone':'para touchback'}
  else if(R()<.55){ret=Math.max(0,Math.round(expo(8)));if(R()<.008)ret=100}
  this.ad(P,'pj',Math.min(d,100-this.yl));const r=y-ret;
  Object.assign(e,{tipo:'punt',para:cl(y,1,99),y:d});
  if(r<=0){const i=1-o,rt=this.un[i].d.WR[Math.min(2,this.un[i].d.WR.length-1)];this.pos=i;this.yl=100;this.ad(rt,'dt');this.marca(i,6,`${curto(rt.n)}, retorno de punt`);e.td=true;e.para=0;e.txt=`Punt de ${curto(P.n)} e ${curto(rt.n)} retorna tudo. TOUCHDOWN!`;this.fase='pat';return this.fecha(e)}
  e.txt=`${curto(P.n)} chuta o punt de ${jd(d)}${tx?' '+tx:ret>3?`, com retorno de ${ret}`:''}.`;e.para=cl(r,1,99);this.troca(100-r);return this.fecha(e)}
 pat(q){const o=this.pos,d=this.sc[o]-this.sc[1-o];if(this.ot&&this.otn>=1&&d>0){this.fase='kick';this.chuta=o;this.otn++;this.fim();return this.fecha({tp:'jogada',tipo:'fim',o,de:98,para:98,txt:'O touchdown decide a prorrogação.'})}
  let dois=q?q==='2':(this.q>=4&&[-2,-5,-10,1,5,-13,-18].includes(d))||(this.L[o].tat.risco===2&&this.q>=3&&d===-8);const e={tp:'jogada',o,de:dois?98:85,para:100,pat:true};
  if(dois){const A=this.un[o],D=this.un[1-o],p=cl(.475+((A.qbP+A.olR+A.wr)/3-(D.runD+D.cov)/2)*.01,.25,.7),ok=R()<p;e.tipo=R()<.6?'passe':'corrida';e.comp=ok;e.ok=ok;e.y=2;e.ar=2;e.j='ps';e.cn=e.an=A.d.WR[0].num;if(!ok)e.para=99;if(ok)this.marca(o,2,'Conversão de dois pontos');e.txt=ok?'Conversão de dois pontos boa!':'A conversão de dois pontos falha.'}
  else{const k=this.un[o].k,ok=R()<cl(.94+(k.a[0]-78)*.003-(this.op.vento?.03:0),.8,.995);this.ad(k,'xa');e.tipo='fg';e.ok=ok;e.dk=33;if(ok){this.ad(k,'xm');this.sc[o]++;this.pq[o][Math.min(this.q,5)-1]++;if(this.pts.length)this.pts[this.pts.length-1].sc=[...this.sc]}e.txt=ok?`${curto(k.n)} converte o ponto extra.`:`${curto(k.n)} erra o ponto extra!`}
  this.fase='kick';this.chuta=o;if(this.ot){this.otn++;this.checaOT()}return this.fecha(e)}
 kickoff(dec){const c=this.chuta,r=1-c;this.fase='jogo';this.pos=r;const saf=this.saf;this.saf=false;
  if(this.ot&&this.otn===0)this.ot1=r;
  const d=this.sc[c]-this.sc[r];const on=dec.onside!==undefined?dec.onside:(this.q===4&&d<0&&d>=-16&&this.clk<(d<-8?240:115)&&this.to[c]<3);
  const e={tp:'jogada',tipo:'kick',o:c,de:35,txt:''};
  if(on&&!saf){this.pos=c;this.gasta(4);if(R()<.07+this.un[c].be*.003){this.yl=47;this.down=1;this.dist=10;e.para=47;e.on=true;e.txt=`Onside kick recuperado por ${this.L[c].t.ab}!`}else{this.pos=r;this.yl=54;this.down=1;this.dist=10;e.para=46;e.on=true;e.txt=`Onside kick, mas ${this.L[r].t.ab} fica com a bola.`}return this.fecha(e)}
  let y;if(R()<.34){y=35;e.txt=`Kickoff para touchback. ${this.L[r].t.ab} começa na própria linha de 35.`}
  else{y=cl(Math.round(gau(27.5+(this.un[r].be-this.un[c].be)*.15,5.5)),8,60);if(R()<.012)y=ri(55,100);const A=this.un[r].d,rt=A.WR[Math.min(3,A.WR.length-1)];this.pos=c;this.gasta(ri(5,8));this.pos=r;
   if(y>=100){this.yl=100;e.para=0;e.td=true;this.ad(rt,'dt');this.marca(r,6,`${curto(rt.n)}, retorno de kickoff`);e.txt=`${curto(rt.n)} retorna o kickoff até o fim. TOUCHDOWN!`;this.fase='pat';return this.fecha(e)}
   e.txt=`${curto(rt.n)} retorna o kickoff até a linha de ${y>50?100-y+' do adversário':y}.`}
  if(saf)y=Math.min(60,y+12);this.yl=y;this.down=1;this.dist=10;e.para=100-y;return this.fecha(e)}
 fecha(e){this.ev(e);return e}
 fimQuarto(){
  const q=this.q;
  if(q===1||q===3){this.q++;this.clk=900;return this.ev({tp:'info',txt:`Fim do ${q}º quarto.`})}
  if(q===2){this.q=3;this.clk=900;this.to=[3,3];this.fase='kick';this.pos=this.recebe2;this.chuta=1-this.recebe2;this.mom*=.4;return this.ev({tp:'info',meio:true,txt:'Fim do primeiro tempo.'})}
  if(this.sc[0]===this.sc[1]&&(q===4||this.op.mata)){this.q=q+1;this.ot=1;if(q===4)this.otn=0;this.clk=this.op.mata?900:600;this.to=[2,2];if(q===4){this.chuta=R()<.5?0:1;this.fase='kick'}return this.ev({tp:'info',txt:'Empate! Vamos para a prorrogação.'})}
  if(this.sc[0]===this.sc[1]||q>=4){this.fim();return this.ev({tp:'info',fim:true,txt:'Fim de jogo.'})}
 }
 fim(){this.over=true}
 tudo(){let n=0;while(!this.over&&n++<700)this.passo();return this}
 // chance de vitória do mandante (aproximação)
 chance(){if(this.over)return this.sc[0]>this.sc[1]?1:this.sc[0]<this.sc[1]?0:.5;
  const tot=this.q>4?this.clk:(4-this.q)*900+this.clk;const u=this.un,f=((u[0].qbP+u[0].wr+u[0].olP+u[0].rush+u[0].cov+u[0].runD)-(u[1].qbP+u[1].wr+u[1].olP+u[1].rush+u[1].cov+u[1].runD))/6+(this.op.neutro?0:1.2);
  let ep=this.fase==='jogo'?(this.yl-22)*.062:this.fase==='kick'?(this.chuta===this.pos?-.9:.9):.5;ep*=this.pos?-1:1;
  const m=this.sc[0]-this.sc[1]+ep+f*.75*tot/3600;return cl(1/(1+Math.exp(-m/(1.1+6.6*Math.sqrt(tot/3600)))),.003,.997)}
}
// Nota do jogador na partida, de 0 a 10
function notaJogo(p,s,venceu){let n=6;const g=k=>s[k]||0;
 if(p.pos==='QB'){if(!g('pa'))return 0;n=5+(g('py')/g('pa')-6.6)*.55+g('pt')*.6-g('pi')*.9+(g('pc')/g('pa')-.63)*5+g('ry')*.012+g('rt')*.5-g('sd')*.1}
 else if(p.pos==='RB')n=5.4+g('ry')*.016+g('cy')*.016+(g('rt')+g('ct'))*.7-g('fu')*.8;
 else if(p.pos==='WR'||p.pos==='TE')n=5.4+g('cy')*.018+g('rc')*.08+g('ct')*.7-(g('tg')-g('rc'))*.08+g('dt');
 else if(p.pos==='K'){if(!g('fa')&&!g('xa'))return 0;n=6+g('fm')*.6-(g('fa')-g('fm'))*1.2-(g('xa')-g('xm'))*.8}
 else if(p.pos==='P'){if(!g('pn'))return 0;n=6+(g('pj')/g('pn')-45)*.12}
 else if(POS[p.pos].u==='D')n=5.5+g('tk')*.14+g('sk')*.85+g('in')*1.3+g('pd')*.3+g('ff')*.6+g('dt')*1.2;
 return Math.round(cl(n+(venceu?.3:-.1),1,10)*10)/10}
const rating=s=>{const a=s.pa||0;if(!a)return 0;const c=x=>cl(x,0,2.375);return Math.round((c(((s.pc||0)/a-.3)*5)+c(((s.py||0)/a-3)*.25)+c((s.pt||0)/a*20)+c(2.375-(s.pi||0)/a*25))/6*1000)/10};
