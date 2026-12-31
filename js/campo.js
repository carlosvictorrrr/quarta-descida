// Campo animado em canvas. O mandante sempre ataca para a direita.
const lum=h=>{const n=parseInt(h.slice(1),16);return(.299*(n>>16)+.587*((n>>8)&255)+.114*(n&255))/255};
const cor=(c,d='#444444')=>/^#[0-9a-f]{6}$/i.test(c)?c:d;
const sobre=c=>lum(cor(c))>.58?'#111111':'#ffffff';
class Campo{
 constructor(cv,h,a,cl,kits){this.kits=kits;this.cv=cv;this.c=cv.getContext('2d');this.t=[h,a];this.cl=cl||{};if(logoDe(h.i)){const g=new Image();g.onload=()=>{this.logo=g;this.pinta()};g.src=logoDe(h.i)}this.cam=60;this.raf=0;this.est=null;this.faixa=null;this.gera();this.ro=new ResizeObserver(()=>requestAnimationFrame(()=>{if(this.cv.parentElement&&this.cv.parentElement.clientWidth!==this.W)this.tam()}));this.ro.observe(cv.parentElement);this.tam()}
 gera(){this.gente=Array.from({length:900},()=>[Math.random()*140-10,Math.random(),Math.random()]);this.neve=Array.from({length:90},()=>[Math.random(),Math.random(),.5+Math.random()])}
 tam(){const w=this.cv.parentElement.clientWidth;if(!w)return;const h=Math.round(cl(w*.34,250,420)),d=Math.min(2,devicePixelRatio||1);this.W=w;this.H=h;this.cv.width=w*d;this.cv.height=h*d;this.cv.style.height=h+'px';this.c.setTransform(d,0,0,d,0,0);this.v=h/57;this.k=Math.max(this.v*1.2,w/126);this.pinta()}
 x(y){return(y-this.cam)*this.k+this.W/2} y(v){return(v-26.65)*this.v+this.H/2}
 abs(o,yl){return o===0?10+yl:110-yl}
 mira(x){const m=this.W/2/this.k;this.cam=m>=64?60:cl(x,m-4,124-m)}
 fundo(){const c=this.c,k=this.k,w=this.v,X=v=>this.x(v),Y=v=>this.y(v);const[h,a]=this.t;
  c.fillStyle='#23231f';c.fillRect(0,0,this.W,this.H);
  // torcida
  const cs=[cor(h.c1),cor(h.c2),'#d8d2c4','#8b7f6e',cor(a.c1)];for(const g of this.gente){const x=X(g[0]);if(x<-4||x>this.W+4)continue;const topo=Y(-2.5),b=Y(55.8);const y=g[1]<.5?topo*g[1]*2:b+(this.H-b)*(g[1]-.5)*2;c.fillStyle=cs[Math.floor(g[2]*cs.length)];c.globalAlpha=.75;c.fillRect(x,y,2.6,3)}c.globalAlpha=1;
  const nv=this.cl.neve;c.fillStyle='#e9e5da';c.fillRect(X(-1.5),Y(-1.7),k*123,w*56.7);
  for(let i=0;i<20;i++){c.fillStyle=nv?(i%2?'#cfd9d3':'#dbe4de'):(i%2?'#2f7a45':'#2a6f3e');c.fillRect(X(10+i*5),Y(0),k*5+.6,w*53.3)}
  [[0,h],[110,a]].forEach(([x,t],i)=>{c.fillStyle=cor(t.c1);c.fillRect(X(x),Y(0),k*10,w*53.3);c.save();c.translate(X(x+5),Y(26.65));c.rotate(i?Math.PI/2:-Math.PI/2);c.fillStyle=sobre(t.c1);c.globalAlpha=.92;c.font=`800 ${k*6.4}px "Saira Extra Condensed",Impact,sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillText(t.no.toUpperCase(),0,k*.4,w*48);c.restore()});
  const ln=nv?'#5b7a68':'#ffffff';c.strokeStyle=ln;c.fillStyle=ln;c.lineWidth=Math.max(1,k*.16);
  for(let i=0;i<=20;i++){c.globalAlpha=i%2?.55:.85;c.beginPath();c.moveTo(X(10+i*5),Y(0));c.lineTo(X(10+i*5),Y(53.3));c.stroke()}
  c.globalAlpha=.6;for(let i=1;i<100;i++)if(i%5)for(const v of[.4,22.9,29.7,52.2])c.fillRect(X(10+i)-.5,Y(v),1,w*.7);
  c.globalAlpha=.8;c.font=`700 ${k*3.6}px "Saira Extra Condensed",Impact,sans-serif`;c.textAlign='center';c.textBaseline='middle';for(let i=1;i<10;i++){const n=i<=5?i*10:100-i*10;c.fillText(n,X(10+i*10),Y(44.5));c.save();c.translate(X(10+i*10),Y(8.8));c.rotate(Math.PI);c.fillText(n,0,0);c.restore()}
  if(this.logo){const g=this.logo,e=Math.min(k*17/g.width,w*17/g.height);c.globalAlpha=.9;c.drawImage(g,X(60)-g.width*e/2,Y(26.65)-g.height*e/2,g.width*e,g.height*e)}
  c.globalAlpha=1;c.strokeStyle='#ffd21f';c.lineWidth=Math.max(2,k*.35);for(const x of[0,120]){c.beginPath();c.moveTo(X(x),Y(23.5));c.lineTo(X(x),Y(29.8));c.stroke()}
 }
 pinta(s=this.est){if(!this.W)return;this.fundo();const c=this.c,k=this.k,w=this.v,X=v=>this.x(v),Y=v=>this.y(v);if(s){
  if(s.los!=null){c.fillStyle='#3d8bff';c.fillRect(X(s.los)-1.5,Y(0),3,w*53.3)}if(s.fd!=null&&s.fd>10&&s.fd<110){c.fillStyle='#ffd21f';c.fillRect(X(s.fd)-1.5,Y(0),3,w*53.3)}
  const r=Math.max(6.2,w*1.18),K=this.kits.map(q=>[cor(q.ca),cor(anelDe(q)),cor(q.nu)]);for(const p of s.pl||[]){const[a,an,nu]=K[p.i],px=X(p.x),py=Y(p.y);c.fillStyle='rgba(0,0,0,.34)';c.beginPath();c.ellipse(px+r*.22,py+r*.42,r,r*.85,0,0,7);c.fill();
   c.fillStyle=an;c.beginPath();c.arc(px,py,r,0,7);c.fill();c.lineWidth=1;c.strokeStyle='rgba(10,10,8,.75)';c.stroke();c.fillStyle=a;c.beginPath();c.arc(px,py,r*.8,0,7);c.fill();
   if(r>6.2&&p.n){c.fillStyle=nu;c.font=`800 ${r*1.12}px "Saira Extra Condensed",Arial Narrow,sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillText(p.n,px,py+.5)}}
  if(s.b){const bx=X(s.b.x),by=Y(s.b.y),z=s.b.z||0;c.fillStyle='rgba(0,0,0,.35)';c.beginPath();c.ellipse(bx,by+2,k*.55,k*.3,0,0,7);c.fill();c.fillStyle='#8a3b1e';c.strokeStyle='#fff';c.lineWidth=1;const e=1+z*.05;c.beginPath();c.ellipse(bx,by-z*w*.55,Math.max(4,k*.8)*e,Math.max(2.6,k*.48)*e,-.35,0,7);c.fill();c.stroke()}}
  const n=this.cl;if(n.neve||n.chuva){c.strokeStyle=n.neve?'#fff':'rgba(200,220,255,.4)';c.fillStyle='#fff';const q=performance.now()/1000;for(const f of this.neve){const y=((f[1]+q*(n.neve?.07:.8)*f[2])%1)*this.H,x=((f[0]+q*.02)%1)*this.W;if(n.neve){c.beginPath();c.arc(x,y,f[2]*1.4,0,7);c.fill()}else{c.beginPath();c.moveTo(x,y);c.lineTo(x-2,y+9);c.stroke()}}}
  if(this.faixa){const f=this.faixa,h=Math.min(92,this.H*.3),y=this.H/2-h/2;c.fillStyle=cor(f.c);c.fillRect(0,y,this.W,h);c.fillStyle=cor(f.d,'#ffffff');c.fillRect(0,y,this.W,4);c.fillRect(0,y+h-4,this.W,4);c.fillStyle=sobre(f.c);c.font=`800 ${h*.66}px "Saira Extra Condensed",Impact,sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillText(f.t,this.W/2,this.H/2+2,this.W*.94)}
 }
 nums(m){return m.un.map(u=>{const d=u.d,n=(p,k)=>(d[p][Math.min(k,d[p].length-1)]||{}).num||'';return{A:[n('C',0),n('OG',0),n('OG',1),n('OT',0),n('OT',1),n('QB',0),n('RB',0),n('TE',0),n('WR',0),n('WR',1),n('WR',2)],D:[n('DT',0),n('DT',1),n('EDGE',0),n('EDGE',1),n('LB',0),n('LB',1),n('LB',2),n('CB',0),n('CB',1),n('S',0),n('S',1)]}})}
 forma(o,los,m){const s=o===0?1:-1,N=this.nums(m),c=26.65;const A=[[-.9,0],[-1,1.9],[-1,-1.9],[-1.3,3.9],[-1.3,-3.9],[-5,0],[-5.6,2.6],[-1.2,-6],[-1,-21],[-1,21],[-1.8,13]],D=[[1.1,1.1],[1.1,-1.3],[1.2,4.8],[1.2,-4.8],[4.8,5.2],[5,0],[4.8,-5.2],[5.5,21],[5.5,-21],[13,9],[13,-9]];
  return[...A.map((p,k)=>({i:o,x:los+s*p[0],y:c+p[1],n:N[o].A[k]})),...D.map((p,k)=>({i:1-o,x:los+s*p[0],y:c+p[1],n:N[1-o].D[k]}))]}
 posa(m){ // posição parada antes da próxima jogada
  if(m.over||m.fase!=='jogo'){this.est={pl:[],b:{x:this.abs(m.pos,cl(m.yl,0,100)),y:26.65}};this.mira(60);this.pinta();return}
  const los=this.abs(m.pos,m.yl),s=m.pos?-1:1;this.est={los,fd:los+s*m.dist,pl:this.forma(m.pos,los,m),b:{x:los,y:26.65}};this.mira(los);this.pinta()}
 anima(e,m,ms){cancelAnimationFrame(this.raf);if(ms<130||!this.W||!e||e.tp!=='jogada'){this.faixa=null;this.posa(m);return new Promise(r=>setTimeout(r,Math.max(0,ms*.5)))}
  const o=e.o,s=o?-1:1,los=this.abs(o,cl(e.de,1,100)),fim=this.abs(o,e.para),c=26.65,F=this.forma(o,los,m);const tr=F.map(p=>[[0,p.x,p.y],[.12,p.x,p.y]]);let b=[[0,los,c,0],[.12,los,c,0]];const j=(a)=>(Math.random()-.5)*a,lane=c+j(20);
  const vai=(k,t,x,y)=>tr[k].push([t,cl(x,-1,121),cl(y,.8,52.5)]);const t=e.tipo,chute=t==='kick'||t==='punt'||t==='fg';let fd=e.pat||chute?null:los+s*e.dist;
  if(e.falta||t==='fim'){tr.forEach((q,k)=>vai(k,1,q[0][1],q[0][2]));b.push([1,los,c,0])}
  else if(chute){const tiro=t==='kick'?this.abs(o,35):los,pou=t==='fg'?(o?-2:122):fim;
   if(t==='kick')F.forEach((p,k)=>{const at=k<11;p.x=at?tiro-s*1.5:tiro+s*(k<17?28:k<20?42:62);p.y=at?3+k*4.7:4+((k-11)%6)*9;tr[k]=[[0,p.x,p.y]];vai(k,.12,p.x,p.y)});
   tr.forEach((q,k)=>{const at=k<11;if(t==='fg')vai(k,1,q[0][1]+s*(at?.6:-.4),q[0][2]);else vai(k,1,at?fim-s*(3+Math.random()*7):fim+s*(-2+Math.random()*9)*(at?1:-1),c+j(30))});
   b=[[0,tiro,c,0],[.12,tiro-(t==='kick'?0:s*8),c,0],[.22,tiro-(t==='kick'?0:s*7),c,1],[.45,tiro+(pou-tiro)*.5,c,t==='fg'?13:18],[.75,pou,t==='fg'&&!e.ok?c+(Math.random()<.5?-9:9):c+(t==='fg'?j(3):0),t==='fg'?7:0],[1,t==='fg'?pou:fim,t==='fg'&&!e.ok?c+9:c,t==='fg'?5:0]]}
  else{const corre=t==='corrida',sack=e.sack,alvo=e.j==='sc'?6:e.j==='pl'?(e.alvo%2?8:9):[7,8,9,10][(e.alvo||0)%4];const car=corre?(m.un[o].qb.id===e.car?5:6):sack?5:alvo;
   const cx=corre?los+s*.5:sack?fim:los+s*(e.ar||0),cy=corre?lane:sack?c+j(4):cl(F[alvo].y+j(8)+(e.j==='sc'?9:0),3,50);
   for(let k=0;k<5;k++)vai(k,1,F[k].x+s*(corre?2.4:-1.6)+j(1),F[k].y+j(2));
   F.forEach((p,k)=>{if(k<5||k===car)return;if(k===5)return vai(k,.4,p.x-s*(corre?.5:3),p.y),vai(k,1,p.x-s*(corre?1:2.5),p.y+j(2));if(k<11){const d=corre?5+Math.random()*7:[2,14,17,12,9][k%5];vai(k,.55,p.x+s*d*.7,p.y+j(5));vai(k,1,p.x+s*d,p.y+j(11));return}
     const linha=k<15;const lag=e.td?7+Math.random()*8:1+Math.random()*3.2;vai(k,.45,p.x+(linha?-s*(corre?.4:2.2):(cx-p.x)*.25),p.y+(cy-p.y)*(linha?.2:.3));const pr=linha&&!sack?.45:.86;vai(k,1,p.x+(fim-s*lag-p.x)*pr,p.y+((e.int?c:cy)+j(7)-p.y)*pr)});
   if(corre){vai(car,.34,cx,cy);const my=cl(cy+j(9),2,51);vai(car,.66,cx+(fim-cx)*.55,my);vai(car,.94,fim,my+j(4));b.push([.2,F[5].x,c,0]);for(const q of tr[car].slice(2))b.push([q[0],q[1],q[2],0])}
   else if(sack){vai(5,.4,F[5].x-s*2,c);vai(5,.85,fim,cy);b.push([.22,F[5].x,c,0],[.4,F[5].x-s*2,c,0],[.85,fim,cy,0])}
   else{const q=F[5].x-s*2.8;b.push([.2,F[5].x,c,0],[.4,q,c,0]);const alt=cl((e.ar||4)*.42,2,11);b.push([.5,q+(cx-q)*.5,(c+cy)/2,alt],[.62,cx,cy,0]);
    if(e.int){vai(alvo,.62,cx-s*1,cy);vai(alvo,1,cx-s*2,cy+3);const k=18+(alvo%4);tr[k]=tr[k].slice(0,2);vai(k,.62,cx,cy);vai(k,1,fim,cy+j(10));b.push([1,fim,tr[k][3][2],0])}
    else if(e.comp){vai(alvo,.62,cx,cy);const yy=cl(cy+j(9),2,51);vai(alvo,.94,fim,yy);b.push([.94,fim,yy,0])}
    else{vai(alvo,.62,cx-s*1.2,cy+1);vai(alvo,1,cx,cy+2);b.push([.8,cx+s*3,cy+2,0])}}
   if(e.tov==='fum'){const u=b[b.length-1];b.push([1,fim+j(3),cl(u[2]+j(8),2,51),0])}}
  const lerp=(q,t)=>{let i=0;while(i<q.length-1&&q[i+1][0]<t)i++;const a=q[i],z=q[Math.min(i+1,q.length-1)];if(a===z||t<=a[0])return a;const u=cl((t-a[0])/((z[0]-a[0])||1),0,1);return a.map((v,k)=>v+(z[k]-v)*u)};
  const big=e.td?'TOUCHDOWN':e.saf?'SAFETY':e.tov==='int'?'INTERCEPTAÇÃO':e.tov==='fum'?'FUMBLE':e.tipo==='fg'&&!e.pat?(e.ok?'FIELD GOAL':'ERROU'):e.sack?'SACK':e.downs?'PAROU!':'';const qt=e.td?(m.pts.length?m.pts[m.pts.length-1].i:o):(e.tov||e.saf||e.sack||e.downs||(e.tipo==='fg'&&!e.ok))?1-o:o;
  return new Promise(ok=>{const t0=performance.now(),ex=big?ms*(e.td?.8:.4):0;let fim_=false;const q=n=>{if(fim_)return;const u=Math.min(1,(n-t0)/ms);const bb=lerp(b,u);this.mira(bb[1]);this.est={los:e.pat||t==='kick'?null:los,fd,pl:tr.map((z,k)=>{const v=lerp(z,u);return{i:F[k].i,n:F[k].n,x:v[1],y:v[2]}}),b:{x:bb[1],y:bb[2],z:bb[3]}};this.faixa=u>=1&&big?{t:big,c:this.t[qt].c1,d:this.t[qt].c2}:null;this.pinta();if(n-t0<ms+ex+ms*.12)this.raf=requestAnimationFrame(q);else{fim_=true;this.faixa=null;ok()}};this.raf=requestAnimationFrame(q);
   setTimeout(()=>{if(!fim_){fim_=true;cancelAnimationFrame(this.raf);this.faixa=null;ok()}},ms*2.1+400)})}
 fim(){cancelAnimationFrame(this.raf);this.ro.disconnect()}
}
