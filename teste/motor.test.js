// node teste/motor.test.js [temporadas] [inv]  confere calendário, médias do motor e a virada de ano
const fs=require('fs'),vm=require('vm'),path=require('path');
const src=['dados','elencos','draft','motor','liga','nuvem','carreiras','historia','patrocinio','personalidade','eventos','calendario','treino'].map(f=>fs.readFileSync(path.join(__dirname,'../js',f+'.js'),'utf8')).join('\n');
vm.runInThisContext(src+`
;(function(){const N=+(process.argv[2]||2);const A=(c,m)=>{if(!c){console.log('FALHOU:',m);process.exitCode=1}};
const real=process.argv[3]!=='inv';if(real){const r=lerBase(ELENCOS);A(!r.err.length,'linhas ruins '+r.err);criaMundo({time:8,rep:55,op:{dif:1,dem:0,les:1},base:r.out});A(G.ts.every(t=>elenco(t.i).length===53),'53 reais');const nm=new Set(r.out.map(x=>x.n));A(Object.values(G.ps).filter(p=>p.t>=0&&!nm.has(p.n)).length===0,'só nomes reais nos times')}else criaMundo({time:8,rep:55,op:{dif:1,dem:0,les:1}});
for(let y=0;y<N;y++){const t0=Date.now();
 const c=Array(32).fill(0),h=Array(32).fill(0),bye=Array(32).fill(0);A(G.jogos.length===272,'272 jogos, tem '+G.jogos.length);
 for(let s=1;s<=18;s++){const set=new Set();G.jogos.filter(j=>j.s===s).forEach(j=>{A(!set.has(j.h)&&!set.has(j.a),'time duas vezes na semana');set.add(j.h);set.add(j.a);c[j.h]++;c[j.a]++;h[j.h]++});for(let i=0;i<32;i++)if(!set.has(i))bye[i]=s}
 A(c.every(x=>x===17),'17 jogos');A(h.every(x=>x===8||x===9),'8 ou 9 em casa: '+h);A(bye.every(x=>x>=5&&x<=14),'folgas 5-14: '+bye);
 G.patr=G.ofPat[0];
 for(let s=1;s<=22;s++){fechaSemana();for(const t of G.ts)A(t.i===G.eu||elenco(t.i).length===53,'53 no '+t.ab+' '+elenco(t.i).length)}
 const J=G.jogos.filter(j=>j.s<=18),S=J.flatMap(j=>j.st),m=f=>(S.reduce((a,x)=>a+f(x),0)/S.length).toFixed(2);const P=Object.values(G.ps),su=k=>P.reduce((a,p)=>a+(p.s[k]||0),0);
 console.log(G.ano,'pts',(J.reduce((a,j)=>a+j.hs+j.as,0)/544).toFixed(1),'jogadas',m(x=>x.pl),'passe',m(x=>x.py),'corrida',m(x=>x.ry),'1D',m(x=>x.fd),'3a',(su?S.reduce((a,x)=>a+x.c3,0)/S.reduce((a,x)=>a+x.t3,0):0).toFixed(3),'TO',m(x=>x.to),'sacks',m(x=>x.sk),'faltas',m(x=>x.pen),'posse',(m(x=>x.pos)/60).toFixed(1));
 console.log('  comp',(su('pc')/su('pa')).toFixed(3),'j/pa',(su('py')/su('pa')).toFixed(2),'td/pa',(su('pt')/su('pa')).toFixed(3),'int',(su('pi')/su('pa')).toFixed(3),'j/corr',(su('ry')/su('ra')).toFixed(2),'fg',(su('fm')/su('fa')).toFixed(3),'fga/jogo',(su('fa')/544).toFixed(2),'punts',(su('pn')/544).toFixed(2),'casa',(J.filter(j=>j.hs>j.as).length/272).toFixed(3),'ot',J.filter(j=>j.ot).length,'emp',J.filter(j=>j.hs===j.as).length);
 const v=G.ts.map(t=>t.v).sort((a,b)=>b-a);console.log('  vitórias',v.join(' '),'| favorito vence',(J.filter(j=>(forcaT(j.h).tot+1>forcaT(j.a).tot)===(j.hs>j.as)).length/272).toFixed(2));
 const L=(k)=>P.filter(p=>p.s[k]).sort((a,b)=>b.s[k]-a.s[k]).slice(0,3).map(p=>p.s[k]).join('/');console.log('  líderes py',L('py'),'ry',L('ry'),'cy',L('cy'),'sk',L('sk'),'in',L('in'),'tk',L('tk'),'pt',L('pt'));
 console.log('  caixa',G.ts.map(t=>Math.round(t.caixa)).join(' '));console.log('  folha',G.ts.map(t=>Math.round(folha(t.i))).join(' '),'teto',G.teto);
 const at=P.filter(p=>p.t>=0);console.log('  média o',(at.reduce((a,p)=>a+p.o,0)/at.length).toFixed(1),'90+',at.filter(p=>p.o>=90).length,'80+',at.filter(p=>p.o>=80).length,'idade',(at.reduce((a,p)=>a+p.idade,0)/at.length).toFixed(1),'json MB',(JSON.stringify(G).length/1e6).toFixed(2),'ms',Date.now()-t0);
 A(G.hist[0]&&G.hist[0].pr.mvp,'MVP');
 let g=0;const a0=G.ano;while(G.ano===a0&&g++<20){if(G.et==='camp')completa(G.eu);const e=avancaEtapa();if(e){console.log('  aviso',e);while(espaco(G.eu)<0){const p=elenco(G.eu).sort((a,b)=>b.sal-a.sal)[3];p.t=-1;completa(G.eu)}}}
 A(G.ano===a0+1,'virou o ano')}
 console.log(process.exitCode?'COM FALHAS':'TUDO CERTO')})()`,{filename:'jogo'});
