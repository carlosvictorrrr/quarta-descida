// Dados fixos: times, posições, nomes e esquemas. Jogadores são gerados (fictícios).
const TIMES = [
// sigla, cidade, nome, conf, div, cor1, cor2, estádio, capacidade, coberto, frio(0-2), força inicial, mercado(1-10)
['BUF','Buffalo','Bills','AFC','Leste','#00338D','#C60C30','Highmark Stadium',62000,0,2,84,4],
['MIA','Miami','Dolphins','AFC','Leste','#008E97','#FC4C02','Hard Rock Stadium',65000,0,0,71,7],
['NE','New England','Patriots','AFC','Leste','#002244','#C60C30','Gillette Stadium',64600,0,2,82,8],
['NYJ','New York','Jets','AFC','Leste','#125740','#FFFFFF','MetLife Stadium',82500,0,1,68,9],
['BAL','Baltimore','Ravens','AFC','Norte','#241773','#9E7C0C','M&T Bank Stadium',71000,0,1,81,5],
['CIN','Cincinnati','Bengals','AFC','Norte','#FB4F14','#000000','Paycor Stadium',65500,0,1,76,3],
['CLE','Cleveland','Browns','AFC','Norte','#311D00','#FF3C00','Huntington Bank Field',67400,0,2,69,4],
['PIT','Pittsburgh','Steelers','AFC','Norte','#101820','#FFB612','Acrisure Stadium',68400,0,2,76,7],
['HOU','Houston','Texans','AFC','Sul','#03202F','#A71930','Reliant Stadium',72200,1,0,80,8],
['IND','Indianapolis','Colts','AFC','Sul','#002C5F','#A2AAAD','Lucas Oil Stadium',63000,1,1,75,4],
['JAX','Jacksonville','Jaguars','AFC','Sul','#006778','#D7A22A','EverBank Stadium',67800,0,0,78,3],
['TEN','Tennessee','Titans','AFC','Sul','#0C2340','#4B92DB','Nissan Stadium',69100,0,1,67,4],
['DEN','Denver','Broncos','AFC','Oeste','#FB4F14','#002244','Empower Field at Mile High',76100,0,2,83,6],
['KC','Kansas City','Chiefs','AFC','Oeste','#E31837','#FFB81C','GEHA Field at Arrowhead Stadium',76400,0,2,81,7],
['LV','Las Vegas','Raiders','AFC','Oeste','#000000','#A5ACAF','Allegiant Stadium',65000,1,0,68,8],
['LAC','Los Angeles','Chargers','AFC','Oeste','#0080C6','#FFC20E','SoFi Stadium',70200,1,0,79,7],
['DAL','Dallas','Cowboys','NFC','Leste','#003594','#869397','AT&T Stadium',80000,1,0,76,10],
['NYG','New York','Giants','NFC','Leste','#0B2265','#A71930','MetLife Stadium',82500,0,1,71,9],
['PHI','Philadelphia','Eagles','NFC','Leste','#004C54','#A5ACAF','Lincoln Financial Field',67500,0,1,82,8],
['WAS','Washington','Commanders','NFC','Leste','#5A1414','#FFB612','Northwest Stadium',64000,0,1,75,7],
['CHI','Chicago','Bears','NFC','Norte','#0B162A','#C83803','Soldier Field',61500,0,2,80,8],
['DET','Detroit','Lions','NFC','Norte','#0076B6','#B0B7BC','Ford Field',65000,1,2,80,5],
['GB','Green Bay','Packers','NFC','Norte','#203731','#FFB612','Lambeau Field',81400,0,2,80,6],
['MIN','Minnesota','Vikings','NFC','Norte','#4F2683','#FFC62F','U.S. Bank Stadium',66800,1,2,77,6],
['ATL','Atlanta','Falcons','NFC','Sul','#A71930','#000000','Mercedes-Benz Stadium',71000,1,0,74,6],
['CAR','Carolina','Panthers','NFC','Sul','#0085CA','#101820','Bank of America Stadium',74800,0,0,73,4],
['NO','New Orleans','Saints','NFC','Sul','#101820','#D3BC8D','Caesars Superdome',73000,1,0,71,4],
['TB','Tampa Bay','Buccaneers','NFC','Sul','#D50A0A','#34302B','Raymond James Stadium',65600,0,0,76,5],
['ARI','Arizona','Cardinals','NFC','Oeste','#97233F','#FFB612','State Farm Stadium',63400,1,0,69,4],
['LAR','Los Angeles','Rams','NFC','Oeste','#003594','#FFA300','SoFi Stadium',70200,1,0,84,8],
['SF','San Francisco','49ers','NFC','Oeste','#AA0000','#B3995D',"Levi's Stadium",68500,0,0,81,9],
['SEA','Seattle','Seahawks','NFC','Oeste','#002244','#69BE28','Lumen Field',68700,0,1,85,6],
];
const CONFS=['AFC','NFC'], DIVS=['Leste','Norte','Sul','Oeste'];

// Posições: nome, unidade, titulares, vagas no elenco, peso salarial, idade do declínio, atributos com peso
const POS = {
 QB:{n:'Quarterback',u:'A',st:1,k:3,m:2.5,d:36,at:[['Precisão',.35],['Leitura',.3],['Braço',.2],['Mobilidade',.15]]},
 RB:{n:'Running back',u:'A',st:1,k:4,m:.7,d:28,at:[['Visão',.3],['Velocidade',.3],['Força',.25],['Mãos',.15]]},
 WR:{n:'Wide receiver',u:'A',st:3,k:6,m:1.4,d:31,at:[['Rotas',.3],['Velocidade',.3],['Mãos',.3],['Força',.1]]},
 TE:{n:'Tight end',u:'A',st:1,k:3,m:.75,d:32,at:[['Mãos',.35],['Bloqueio',.3],['Rotas',.2],['Força',.15]]},
 OT:{n:'Offensive tackle',u:'A',st:2,k:4,m:1.25,d:33,at:[['Bloqueio de passe',.4],['Bloqueio de corrida',.25],['Técnica',.2],['Força',.15]]},
 OG:{n:'Offensive guard',u:'A',st:2,k:4,m:.9,d:33,at:[['Bloqueio de corrida',.35],['Bloqueio de passe',.3],['Força',.2],['Técnica',.15]]},
 C:{n:'Center',u:'A',st:1,k:2,m:.75,d:34,at:[['Bloqueio de passe',.3],['Bloqueio de corrida',.3],['Técnica',.25],['Força',.15]]},
 EDGE:{n:'Edge rusher',u:'D',st:2,k:5,m:1.5,d:31,at:[['Pressão',.4],['Velocidade',.2],['Contra a corrida',.2],['Força',.2]]},
 DT:{n:'Defensive tackle',u:'D',st:2,k:5,m:1.1,d:32,at:[['Contra a corrida',.35],['Força',.25],['Pressão',.3],['Técnica',.1]]},
 LB:{n:'Linebacker',u:'D',st:3,k:6,m:.85,d:31,at:[['Desarme',.35],['Leitura',.25],['Cobertura',.25],['Velocidade',.15]]},
 CB:{n:'Cornerback',u:'D',st:2,k:5,m:1.2,d:30,at:[['Cobertura',.4],['Velocidade',.25],['Desarme',.2],['Mãos',.15]]},
 S:{n:'Safety',u:'D',st:2,k:4,m:.85,d:32,at:[['Cobertura',.35],['Leitura',.25],['Desarme',.25],['Velocidade',.15]]},
 K:{n:'Kicker',u:'E',st:1,k:1,m:.22,d:41,at:[['Precisão',.6],['Potência',.4]]},
 P:{n:'Punter',u:'E',st:1,k:1,m:.15,d:41,at:[['Precisão',.5],['Potência',.5]]},
};
const PK=Object.keys(POS);
const UNID={A:'Ataque',D:'Defesa',E:'Especialistas'};
const NUMS={QB:[1,19],RB:[20,39],WR:[10,19,80,89],TE:[80,89,40,49],OT:[70,79],OG:[60,69],C:[50,59,60,69],EDGE:[90,99,50,59],DT:[90,99,70,79],LB:[40,59],CB:[20,39],S:[20,49],K:[2,9],P:[2,9]};

const NOMES='Aaron Adrian Alan Amari Andre Anthony Austin Bennett Blake Brandon Brett Brock Bryce Caleb Calvin Cameron Carson Cedric Chase Chris Clayton Cody Cole Colton Connor Corey Curtis Damon Dante Darius Darnell Davion DeAndre Dean Deion Demarcus Derek Desmond Devin Dominic Donovan Drew Dwayne Dylan Eli Elijah Emmanuel Eric Ethan Evan Felix Garrett Gavin Grant Greg Hassan Hunter Ian Isaiah Ivan Jabari Jace Jaden Jake Jalen Jamal Jared Jason Javon Jaylen Jeremiah Jerome Jesse Joel Jonah Jordan Josiah Julian Justin Kaden Kareem Keenan Kelvin Kendrick Kenny Khalil Kobe Kyle Lamont Landon Levi Logan Lorenzo Lucas Malachi Malik Marcus Mario Marquis Mason Maurice Micah Miles Mitchell Nate Nico Noah Nolan Omar Owen Parker Percy Peyton Preston Quentin Quincy Rashad Reggie Rodney Roman Russell Ryan Sean Seth Shane Silas Simon Spencer Terrell Terrence Theo Tobias Trent Trevor Tristan Troy Tyler Tyrell Tyson Victor Vince Wesley Will Xavier Zach Zane'.split(' ');
const SOBRE='Abbott Ackerman Alston Archer Armstead Ashford Atkins Bailey Banks Barlow Baxter Beckett Benton Blackwell Boone Bowers Bradshaw Briggs Brooks Broussard Bryant Burke Caldwell Calloway Cannon Carver Chambers Chandler Clayborne Coleman Conley Cooper Corbin Crawford Crosby Dalton Daniels Dawkins Delgado Denton Dixon Dorsey Drummond Easton Ellison Emerson Farrow Faulkner Fields Fletcher Forte Foster Franklin Frazier Gaines Garland Gibbs Glover Goodwin Granger Graves Greer Griffin Hadley Hampton Harding Hargrove Hatcher Hawkins Hayes Henley Holloway Horton Hubbard Huff Hutchins Ingram Jarrett Jennings Kearney Kendall Kincaid Kirkland Knox Lambert Langston Larkin Lawson Ledford Lockett Lomax Lowery Maddox Malone Marsh Mathis Maxwell Mayfair McBride McCoy McGraw McKnight Mercer Merritt Middleton Monroe Mosley Nash Norwood Oakley Okafor Osborne Pace Palmer Parrish Paxton Pennington Pierce Pollard Porter Powers Prescott Pruitt Quarles Ramsey Randle Redmond Reeves Rhodes Ridley Rivers Rollins Rowe Rutledge Sampson Sawyer Sellers Sharpe Shepard Slater Spears Stallworth Sterling Stokes Strickland Sutton Talbert Tate Thorpe Tillman Tolliver Townsend Tucker Underwood Vance Vaughn Wade Walton Ware Watkins Webb Weston Whitaker Whitfield Wilder Winslow Woodard Wyatt Yates York'.split(' ');
const FACUL='Alabama,Ohio State,Georgia,Michigan,Texas,LSU,Oregon,Penn State,Clemson,Notre Dame,USC,Florida,Miami,Oklahoma,Tennessee,Washington,Wisconsin,Iowa,Auburn,Florida State,Ole Miss,Texas A&M,Utah,Stanford,TCU,Baylor,Boise State,Toledo,Memphis,Houston,North Dakota State,South Dakota State'.split(',');

// Esquemas: fit = [posição, índice do atributo]
const ESQ_A={
 equil:{n:'Equilibrado',d:'Sem especialidade e sem ponto fraco. Bom quando o elenco não combina com nada em especial.',fit:[['QB',0],['RB',0],['WR',0],['OG',0]]},
 west:{n:'West Coast',d:'Passes curtos e no tempo certo. Pede QB preciso e recebedores com boas rotas.',fit:[['QB',0],['QB',1],['WR',0],['TE',0]]},
 vert:{n:'Vertical',d:'Estica o campo com bolas longas. Pede braço forte e recebedores velozes, e expõe o QB.',fit:[['QB',2],['WR',1],['OT',0]]},
 air:{n:'Air Raid',d:'Quatro recebedores e passe em quase tudo. Rende muito com bons WRs, some com a corrida.',fit:[['QB',0],['WR',0],['WR',2]]},
 power:{n:'Corrida de força',d:'Bloqueio homem a homem pelo meio. Pede linha forte e RB pesado. Controla o relógio.',fit:[['RB',2],['OG',0],['C',1],['TE',1]]},
 zone:{n:'Corrida em zona',d:'Corridas externas e play action. Pede RB com visão e linha técnica.',fit:[['RB',0],['RB',1],['OT',1],['C',2]]},
 rpo:{n:'Spread e RPO',d:'O QB lê a defesa e decide entre correr e passar. Pede QB móvel.',fit:[['QB',3],['RB',1],['WR',1]]},
};
const ESQ_D={
 d43:{n:'4-3',d:'Quatro na linha e três linebackers. Equilibrada contra corrida e passe.',fit:[['EDGE',0],['DT',0],['LB',0]],run:0,cov:0,rush:0},
 d34:{n:'3-4',d:'Linebackers disfarçam a pressão. Boa contra o passe, exige DTs fortes.',fit:[['DT',1],['EDGE',0],['LB',3]],run:-.5,cov:0,rush:2},
 d425:{n:'Nickel 4-2-5',d:'Um defensive back a mais. Cobre melhor o passe e cede na corrida.',fit:[['CB',0],['S',0],['EDGE',0]],run:-2.5,cov:2.5,rush:0},
 dime:{n:'Dime',d:'Seis defensive backs. Para segurar vantagem contra o passe; sofre muito na corrida.',fit:[['CB',0],['S',0],['CB',1]],run:-5.5,cov:4.5,rush:-.5},
 d46:{n:'46 Bear',d:'Caixa lotada. Sufoca a corrida e pressiona, mas deixa os cornerbacks sozinhos.',fit:[['DT',0],['LB',0],['S',2]],run:4,cov:-3.5,rush:1.5},
};
const JOGADAS={
 ri:{n:'Corrida interna',c:'corrida'},re:{n:'Corrida externa',c:'corrida'},
 ps:{n:'Passe curto',c:'curto'},sc:{n:'Screen',c:'curto'},
 pm:{n:'Passe médio',c:'medio'},pa:{n:'Play action',c:'medio'},
 pl:{n:'Passe longo',c:'longo'},
 fg:{n:'Field goal',c:'chute'},pu:{n:'Punt',c:'chute'},kn:{n:'Ajoelhar',c:'chute'},sp:{n:'Spike',c:'chute'},
};
const DEFESAS={base:{n:'Base',d:'Sem apostar em nada'},corrida:{n:'Fechar a corrida',d:'Forte contra corrida, fraca contra play action'},blitz:{n:'Blitz',d:'Mais sacks, mas o screen castiga'},curta:{n:'Zona curta',d:'Fecha passes curtos e screens'},funda:{n:'Zona funda',d:'Tira o passe longo e cede jardas curtas'}};
const COMISSAO={oc:['Coordenador ofensivo','Melhora o ataque em campo'],dc:['Coordenador defensivo','Melhora a defesa em campo'],st:['Times especiais','Melhora chutes e retornos'],pf:['Preparador físico','Recupera energia e reduz lesões'],ol:['Chefe dos olheiros','Avalia melhor os calouros']};
const OBRAS={est:['Estádio','Mais lugares e mais renda por jogo em casa'],ct:['Centro de treinamento','Jogadores evoluem mais na intertemporada'],med:['Departamento médico','Lesões mais curtas e energia de volta mais rápido'],olh:['Rede de olheiros','Mais pontos de observação por semana']};
