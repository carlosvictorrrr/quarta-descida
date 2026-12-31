// Mede a distribuição de notas por posição que o jogo gera e grava curva.json
const fs=require('fs'),vm=require('vm'),d=__dirname+'/../js/';
vm.runInThisContext(['dados','motor','liga','patrocinio'].map(f=>fs.readFileSync(d+f+'.js','utf8')).join('\n')+`
;(()=>{const N=12,o={};for(const pos of PK)o[pos]={t:[],r:[]};
for(let k=0;k<N;k++){criaMundo({time:0,rep:60,tec:'x',op:{dif:1,dem:false,les:true}});for(const pos of PK){const t=[],r=[];for(const x of G.ts)elenco(x.i).filter(p=>p.pos===pos).sort((a,b)=>b.o-a.o).forEach((p,i)=>(i<POS[pos].st?t:r).push(p.o));for(const p of Object.values(G.ps))if(p.pos===pos&&p.t===-1)r.push(p.o);o[pos].t.push(t.sort((a,b)=>b-a));o[pos].r.push(r.sort((a,b)=>b-a))}}
const m=L=>{const n=Math.min(...L.map(l=>l.length));return Array.from({length:n},(_,i)=>Math.round(L.reduce((s,l)=>s+l[i],0)/N*10)/10)};
for(const pos of PK)o[pos]={t:m(o[pos].t),r:m(o[pos].r)};globalThis.SAIDA=o})()`);
fs.writeFileSync(__dirname+'/curva.json',JSON.stringify(SAIDA));console.log(Object.entries(SAIDA).map(([k,v])=>k+' '+v.t[0]+'-'+v.t.at(-1)+' / '+v.r[0]+'-'+v.r.at(-1)).join(' | '));
