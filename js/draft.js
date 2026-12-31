// Draft de 2026 na ordem real, por ferramentas/gera_elencos.py (dados abertos do nflverse).
// rodada;time que escolheu;nome;posição;idade;geral;número;potencial;universidade. No fim, os calouros que não foram escolhidos.
const DRAFT_ANO=2026;
const DRAFT_REAL=`1;LV;Fernando Mendoza;QB;22;70;15;82;Indiana
1;NYJ;David Bailey;EDGE;23;80;31;91;Texas Tech
1;ARI;Jeremiyah Love;RB;21;69;4;82;Notre Dame
1;TEN;Carnell Tate;WR;21;79;14;92;Ohio State
1;NYG;Arvell Reese;LB;21;92;52;98;Ohio State
1;KC;Mansoor Delane;CB;22;75;5;86;LSU
1;WAS;Sonny Styles;LB;21;80;52;92;Ohio State
1;NO;Jordyn Tyson;WR;22;72;;83;Arizona State
1;CLE;Spencer Fano;OT;21;75;55;87;Utah
1;NYG;Francis Mauigoa;OG;21;77;65;89;Miami
1;DAL;Caleb Downs;S;21;76;13;88;Ohio State
1;MIA;Kadyn Proctor;OG;21;75;74;87;Alabama
1;LAR;Ty Simpson;QB;23;68;15;77;Alabama
1;BAL;Olaivavega Ioane;OG;22;74;71;84;Penn State
1;TB;Rueben Bain Jr.;EDGE;22;66;3;76;Miami
1;NYJ;Kenyon Sadiq;TE;21;70;16;81;Oregon
1;DET;Blake Miller;OT;22;72;76;82;Clemson
1;MIN;Caleb Banks;DT;23;69;95;78;Florida
1;CAR;Monroe Freeling;OT;22;72;57;82;Georgia
1;PHI;Makai Lemon;WR;22;72;9;82;USC
1;PIT;Max Iheanachor;OT;22;70;71;80;Arizona State
1;LAC;Akheem Mesidor;EDGE;25;70;90;77;Miami
1;DAL;Malachi Lawrence;EDGE;23;67;57;76;UCF
1;CLE;KC Concepcion;WR;21;75;1;86;Texas A&M
1;CHI;Dillon Thieneman;S;22;79;31;89;Oregon
1;HOU;Keylan Rutledge;OG;23;74;66;82;Georgia Tech
1;MIA;Chris Johnson;CB;21;67;3;78;San Diego State
1;NE;Caleb Lomu;OT;21;67;74;77;Utah
1;KC;Peter Woods;DT;21;67;99;77;Clemson
1;NYJ;Omar Cooper Jr.;WR;22;72;11;81;Indiana
1;TEN;Keldric Faulk;EDGE;21;68;15;78;Auburn
1;SEA;Jadarian Price;RB;22;69;8;78;Notre Dame
2;SF;De'Zhaun Stribling;WR;23;67;7;75;Mississippi
2;ARI;Chase Bisontis;OG;22;67;57;76;Texas A&M
2;BUF;TJ Parker;EDGE;21;70;99;80;Clemson
2;HOU;Kayden McDonald;DT;21;66;93;76;Ohio State
2;NYG;Colton Hood;CB;21;68;12;78;Tennessee
2;LV;Treydan Stukes;S;24;72;31;78;Arizona
2;CLE;Denzel Boston;WR;22;73;12;82;Washington
2;KC;R Mason Thomas;EDGE;22;64;51;73;Oklahoma
2;CIN;Cashius Howell;EDGE;23;67;55;74;Texas A&M
2;NO;Christen Miller;DT;22;65;52;73;Georgia
2;MIA;Jacob Rodriguez;LB;24;78;10;84;Texas Tech
2;DET;Derrick Moore;EDGE;23;70;8;77;Michigan
2;BAL;Zion Young;EDGE;22;62;9;70;Missouri
2;TB;Josiah Trotter;LB;21;75;45;84;Missouri
2;PIT;Germie Bernard;WR;22;70;17;78;Alabama
2;ATL;Avieon Terrell;CB;21;69;12;78;Clemson
2;CAR;Lee Hunter;DT;24;68;92;74;Texas Tech
2;NYJ;D'Angelo Ponds;CB;21;69;23;78;Indiana
2;MIN;Jake Golday;LB;23;69;41;76;Cincinnati
2;GB;Brandon Cisse;CB;21;67;2;76;South Carolina
2;IND;CJ Allen;LB;21;72;53;81;Georgia
2;PHI;Eli Stowers;TE;23;69;87;76;Vanderbilt
2;NE;Gabe Jacas;EDGE;22;70;50;78;Illinois
2;JAX;Nate Boerkircher;TE;25;71;87;75;Texas A&M
2;CHI;Logan Jones;C;24;70;54;75;Iowa
2;CLE;Emmanuel McNeil-Warren;S;22;71;28;79;Toledo
2;HOU;Marlin Klein;TE;23;69;83;75;Michigan
2;TEN;Anthony Hill Jr.;LB;21;76;53;85;Texas
2;LAR;Max Klare;TE;23;67;86;73;Ohio State
2;BUF;Davison Igbinosun;CB;22;70;21;77;Ohio State
2;LAC;Jake Slaughter;C;23;73;66;79;Florida
2;SEA;Bud Clark;S;24;66;9;71;TCU
3;ARI;Carson Beck;QB;24;64;19;69;Miami
3;DEN;Tyler Onyedim;DT;23;66;98;72;Texas A&M
3;LV;Keyron Crawford;EDGE;22;63;42;70;Auburn
3;PHI;Markel Bell;OT;22;72;72;79;Miami
3;CHI;Sam Roush;TE;23;70;87;76;Stanford
3;SF;Romello Height;EDGE;25;66;94;70;Texas Tech
3;WAS;Antonio Williams;WR;22;72;14;79;Clemson
3;CIN;Tacario Davis;CB;22;66;20;73;Washington
3;NO;Oscar Delp;TE;23;66;4;72;Georgia
3;NYG;Malachi Fields;WR;23;70;88;76;Notre Dame
3;MIA;Caleb Douglas;WR;23;75;7;81;Texas Tech
3;PIT;Drew Allar;QB;22;67;16;74;Penn State
3;GB;Chris McClellan;DT;22;68;55;75;Missouri
3;IND;AJ Haulcy;S;22;69;25;76;LSU
3;ATL;Zachariah Branch;WR;22;63;17;70;Georgia
3;BAL;Ja'Kobi Lane;WR;22;68;6;75;USC
3;JAX;Albert Regis;DT;23;64;98;70;Texas A&M
3;MIN;Domonique Orange;DT;22;65;97;72;Iowa State
3;CAR;Chris Brazzell II;WR;22;65;19;72;Tennessee
3;TB;Ted Hurst III;WR;22;68;17;75;Georgia State
3;PIT;Daylen Everette;CB;22;72;23;79;Georgia
3;CLE;Austin Barber;OG;23;70;58;76;Florida
3;MIA;Will Kacmarek;TE;23;67;89;72;Ohio State
3;JAX;Emmanuel Pregnon;OG;24;72;75;76;Oregon
3;CHI;Zavion Thomas;WR;22;66;13;73;LSU
3;SF;Kaelon Black;RB;24;69;26;73;Indiana
3;LV;Trey Zuhn III;C;23;72;66;77;Texas A&M
3;DAL;Jaishawn Barham;EDGE;22;65;55;71;Michigan
3;LAR;Keagen Trost;OT;25;63;79;66;Missouri
3;MIA;Chris Bell;WR;22;66;18;72;Louisville
3;NE;Eli Raridon;TE;22;72;82;78;Notre Dame
3;PIT;Gennings Dunker;OG;23;66;73;71;Iowa
3;MIN;Caleb Tiernan;OT;23;67;78;72;Northwestern
3;MIN;Jakobe Thomas;S;23;65;6;70;Miami
3;SEA;Julian Neal;CB;23;64;1;69;Arkansas
3;JAX;Jalen Huskey;S;22;66;22;72;Maryland
4;LV;Jermod McCoy;CB;21;68;28;75;Tennessee
4;BUF;Jude Bowry;OT;23;65;74;70;Boston College
4;NYJ;Darrell Jackson Jr.;DT;23;68;95;73;Florida State
4;ARI;Kaleb Proctor;DT;22;63;94;69;Southeastern Louisiana
4;LAC;Brenen Thompson;WR;23;66;89;71;Mississippi State
4;HOU;Febechi Nwaiwu;OG;23;70;64;75;Oklahoma
4;SF;Gracen Halton;DT;22;69;93;75;Oklahoma
4;DEN;Jonah Coleman;RB;23;65;20;70;Washington
4;KC;Jadon Canady;CB;23;65;22;70;Oregon
4;NYJ;Cade Klubnik;QB;22;68;10;74;Clemson
4;DEN;Kage Casey;OG;22;65;78;71;Boise State
4;DAL;Drew Shelton;OT;22;66;67;72;Penn State
4;IND;Jalen Farmer;OG;22;66;62;72;Kentucky
4;DAL;Devin Moore;CB;22;65;29;71;Florida
4;BAL;Elijah Sarratt;WR;23;66;13;71;Indiana
4;TB;Keionte Scott;CB;25;70;22;73;Miami
4;LAC;Travis Burke;OT;23;70;77;75;Memphis
4;DET;Jimmy Rolder;LB;22;67;41;73;Michigan
4;JAX;Wesley Williams;EDGE;21;65;97;72;Duke
4;GB;Dani Dennis-Sutton;EDGE;22;66;51;72;Penn State
4;PIT;Kaden Wetjen;WR;24;64;10;68;Iowa
4;LV;Mike Washington Jr.;RB;23;68;4;73;Arkansas
4;HOU;Wade Woodaz;LB;22;70;30;76;Clemson
4;CHI;Malik Muhammad;CB;21;67;24;74;Texas
4;BUF;Skyler Bell;WR;24;66;13;70;Connecticut
4;BUF;Kaleb Elarms-Orr;LB;23;66;52;71;TCU
4;SF;Carver Willis;OG;24;65;74;69;Washington
4;CIN;Connor Lew;C;21;66;65;73;Auburn
4;CAR;Will Lee III;CB;23;73;24;78;Texas A&M
4;MIA;Trey Moore;EDGE;23;63;17;68;Texas
4;LAC;Genesis Smith;S;21;69;22;76;Arizona
4;NO;
4;BAL;Matthew Hibner;TE;24;69;88;73;SMU
4;ATL;Kendal Daniels;LB;23;73;53;78;Oklahoma
4;IND;Bryce Boettcher;LB;24;70;50;73;Oregon
4;NO;Bryce Lance;WR;24;67;18;70;North Dakota State
4;DAL;LT Overton;DT;21;64;99;71;Alabama
4;MIA;Kyle Louis;LB;22;65;19;71;Pittsburgh
4;SF;Ephesians Prysock;CB;23;65;28;70;Washington
4;CIN;Colbie Young;WR;24;66;86;69;Georgia
5;HOU;Kamari Ramsey;S;22;65;27;71;USC
5;TEN;Fernando Carmona;OG;24;69;66;72;Arkansas
5;ARI;Reggie Virgil;WR;22;68;82;74;Texas Tech
5;CAR;Sam Hecht;C;23;64;75;68;Kansas State
5;LAC;Nick Barrett;DT;23;66;91;70;South Carolina
5;CLE;Parker Brailsford;C;22;64;52;70;Alabama
5;WAS;Joshua Josephs;EDGE;22;64;48;70;Tennessee
5;SEA;Beau Stephens;OG;23;66;70;70;Iowa
5;CLE;Justin Jefferson;LB;23;63;17;67;Alabama
5;LV;Dalton Johnson;S;23;68;43;72;Arizona
5;CAR;Zakee Wheatley;S;24;67;20;70;Penn State
5;DEN;Justin Joly;TE;22;63;80;69;N.C. State
5;GB;Jager Burton;C;24;68;52;71;Kentucky
5;SF;Jaden Dugger;LB;22;69;53;74;Louisiana
5;TB;DeMonte Capehart;DT;24;63;95;66;Clemson
5;IND;George Gumbs Jr.;EDGE;23;63;52;67;Florida
5;DET;Keith Abney II;S;21;67;6;74;Arizona State
5;MIA;Michael Taaffe;S;23;68;16;72;Texas
5;MIN;Max Bredeson;RB;23;66;45;70;Michigan
5;TB;Billy Schrauth;OG;23;65;75;69;Notre Dame
5;KC;Emmett Johnson;RB;22;69;10;74;Nebraska
5;BAL;Chandler Rivers;CB;22;65;29;70;Duke
5;MIN;Charles Demmings;CB;23;67;20;71;Stephen F. Austin State
5;JAX;Tanner Koziol;TE;22;65;88;70;Houston
5;TEN;Nicholas Singleton;RB;22;63;32;68;Penn State
5;CHI;Keyshaun Elliott;LB;22;63;49;68;Arizona State
5;BUF;Jalon Kilgore;S;21;64;29;70;South Carolina
5;DET;Kendrick Law;WR;22;64;88;69;Kentucky
5;PIT;Riley Nowakowski;TE;24;65;37;68;Indiana
5;CLE;Joe Royer;TE;24;63;18;66;Cincinnati
5;NE;Karon Prunty;CB;24;65;21;68;Wake Forest
5;NO;Lorenzo Styles Jr.;S;24;64;36;67;Ohio State
5;BAL;Josh Cuevas;TE;23;67;85;71;Alabama
5;BAL;Adam Randall;RB;22;62;23;67;Clemson
5;LV;Hezekiah Masses;CB;22;68;35;73;California
5;KC;Cyrus Allen;WR;23;68;13;72;Cincinnati
5;MIA;Kevin Coleman Jr.;WR;23;65;21;69;Missouri
5;PHI;Cole Payton;QB;23;65;18;69;North Dakota State
5;SF;Enrique Cruz Jr.;OT;23;65;69;69;Kansas
5;MIA;Seydou Traore;TE;24;64;83;67;Mississippi State
5;BUF;Zane Durant;DT;22;62;92;67;Penn State
6;CLE;Taylen Green;QB;23;65;15;69;Arkansas
6;ARI;Karson Sharar;LB;23;64;43;68;Iowa
6;TEN;Jackie Marshall;DT;23;63;96;67;Baylor
6;TB;Bauer Sharp;TE;23;65;84;69;LSU
6;NYG;Bobby Jamison-Travis;DT;25;66;97;68;Auburn
6;WAS;Kaytron Allen;RB;23;65;30;69;Penn State
6;NYJ;Anez Cooper;OG;22;65;72;70;Miami
6;CIN;Brian Parker II;OG;22;64;62;69;Duke
6;NO;Barion Brown;WR;22;66;19;71;LSU
6;JAX;Josh Cameron;WR;23;69;19;73;Baylor
6;NYG;J.C. Davis;OT;22;65;74;70;Illinois
6;NYG;Jack Kelly;LB;23;64;51;68;BYU
6;TEN;Pat Coogan;C;23;65;79;69;Indiana
6;LV;Malik Benson;WR;23;65;19;69;Oregon
6;NE;Dametrious Crownover;OT;24;65;68;68;Texas A&M
6;LAR;CJ Daniels;WR;24;66;6;69;Miami
6;MIN;Demond Claiborne;RB;22;63;21;68;Wake Forest
6;SEA;Emmanuel Henderson Jr.;WR;23;62;84;66;Kansas
6;MIA;DJ Campbell;OG;22;62;63;67;Texas
6;GB;Domani Jackson;CB;23;62;20;66;Alabama
6;LAC;Logan Taylor;OG;24;67;65;70;Boston College
6;JAX;C.J. Williams;WR;23;65;18;69;Stanford
6;HOU;Lewis Bond;WR;23;62;82;66;Boston College
6;DET;Skyler Gill-Howard;DT;23;67;50;71;Texas Tech
6;LAC;Alex Harkey;OG;25;67;73;69;Oregon
6;PHI;Micah Morris;OG;23;65;76;69;Georgia
6;ATL;Anterio Thompson;DT;23;63;69;67;Washington
6;WAS;Matt Gulbin;OG;23;66;66;70;Michigan State
6;PIT;Gabe Rubio;DT;23;63;96;67;Notre Dame
6;BAL;Ryan Eckley;P;22;65;30;70;Michigan State
6;NE;Namdi Obiazor;LB;24;64;48;67;TCU
6;CHI;Jordan van den Berg;DT;24;63;96;66;Georgia Tech
6;IND;Caden Curry;EDGE;23;63;55;67;Ohio State
6;ATL;Harold Perkins Jr.;LB;21;69;56;75;LSU
6;GB;Trey Smack;K;23;61;28;65;Florida
7;ARI;Jayden Williams;OT;23;66;66;70;Mississippi
7;DAL;Anthony Smith;WR;24;62;83;65;East Carolina
7;NO;TJ Hall;CB;22;62;34;67;Iowa
7;BUF;Toriano Pride Jr.;CB;22;63;35;68;Missouri
7;CIN;Jack Endries;TE;22;66;84;71;Texas
7;DET;Tyre West;DT;24;61;52;64;
7;WAS;Athan Kaliakmanis;QB;23;65;16;69;Rutgers
7;PIT;Robert Spears-Jennings;S;22;67;28;72;Oklahoma
7;TEN;Jaren Kanak;TE;22;63;81;68;Oklahoma
7;CIN;Landon Robinson;DT;23;62;96;66;Navy
7;CAR;Jackson Kuwatch;LB;23;64;46;68;Miami (Ohio)
7;NYJ;VJ Payne;S;22;64;34;69;Kansas State
7;LV;Brandon Cleveland;DT;22;62;90;67;N.C. State
7;PIT;Eli Heidenreich;RB;23;62;29;66;Navy
7;ATL;Ethan Onianwa;OT;23;65;75;69;Ohio State
7;LAR;Tim Keenan III;DT;23;65;91;69;Alabama
7;JAX;Zach Durfee;EDGE;24;62;58;65;Washington
7;NE;Behren Morton;QB;24;63;15;66;Texas Tech
7;MIN;Gavin Gerhardt;C;24;56;58;59;Cincinnati
7;SEA;Andre Fuller;CB;24;62;35;65;Toledo
7;IND;Seth McGowan;RB;24;67;20;70;Kentucky
7;MIA;Max Llewellyn;EDGE;24;62;57;65;Iowa
7;BUF;Tommy Doman Jr.;P;24;70;39;73;Florida
7;JAX;Parker Hughes;LB;23;62;53;66;Middle Tennessee State
7;BUF;Ar'maj Reed-Adams;OG;24;64;60;67;Texas A&M
7;SEA;Deven Eastern;DT;23;62;97;66;Minnesota
7;HOU;Aiden Fisher;LB;22;61;59;66;Indiana
7;PHI;Cole Wisniewski;S;24;64;38;67;Texas Tech
7;NE;Jam Miller;RB;22;63;38;68;Alabama
7;DEN;Miles Scott;S;24;62;39;65;Illinois
7;NE;Quintayvious Hutchins;EDGE;23;62;45;66;Boston College
7;CLE;Carsen Ryan;TE;23;64;48;68;BYU
7;KC;Garrett Nussmeier;QB;24;64;19;67;LSU
7;BAL;Rayshaun Benny;DT;24;61;99;64;Michigan
7;PHI;Uar Bernard;DT;21;61;93;67;
7;PHI;Keyshawn James-Newby;EDGE;24;62;50;65;New Mexico
7;BAL;Evan Beerntsen;OG;25;61;62;63;Northwestern
7;IND;Deion Burks;WR;23;62;80;66;Oklahoma
7;SEA;Michael Dansby;CB;22;62;37;67;Arizona
7;DEN;Dallen Bentley;TE;25;63;89;65;Utah
7;DEN;Red Murdock;LB;22;61;50;66;Buffalo
;;Brett Thorson;P;26;91;19;92;Georgia
;;Harrison Wallace III;WR;23;69;83;73;Mississippi
;;Wydett Williams Jr.;S;22;68;31;73;Mississippi
;;Jacob Thomas;S;22;67;29;72;James Madison
;;DJ Herman;RB;24;67;34;70;San Diego State
;;Wesley Bailey;EDGE;25;66;47;68;Louisville
;;Kahlil Benson;OT;24;66;70;69;Indiana
;;Kenneth Harris;CB;24;66;33;69;Oklahoma State
;;Mason Murphy;OT;24;66;74;69;Auburn
;;Dohnte Meyers;WR;26;66;81;67;Delta State University
;;Xavier Nwankpa;S;22;66;29;71;Iowa
;;Drew Stevens;K;22;65;19;70;Iowa
;;West Weeks;LB;24;65;47;68;LSU
;;Jalon Daniels;QB;23;65;10;69;Kansas
;;Jacob Spomer;C;25;65;60;67;Fresno State
;;Ayden Garnes;CB;23;65;24;69;Arizona
;;Camden Brown;WR;22;65;80;70;Georgia Southern
;;CJ Donaldson;RB;22;64;43;69;Ohio State
;;Matthew Caldwell;QB;23;64;16;68;Texas
;;Erick Hunter;LB;23;64;49;68;Morgan State
;;Garrett DiGiorgio;OG;23;64;74;68;UCLA
;;Tanoa Togiai;OG;25;64;62;66;Utah
;;Justin Pickett;OG;23;64;77;68;Duke
;;Wes Pahl;P;24;64;36;67;Oklahoma State
;;Haynes King;QB;25;64;16;66;Georgia Tech
;;Joey Aguilar;QB;25;64;18;66;Tennessee
;;Darryl Peterson III;LB;22;63;59;68;Wisconsin
;;Jack Bouwmeester;P;27;63;14;63;Texas
;;Dominic Zvada;K;22;63;34;68;Michigan
;;Kansei Matsuzawa;K;27;63;38;63;Hawaii
;;Tahj Chambers;LB;26;63;44;64;Mississippi
;;Jaden Keller;LB;23;63;48;67;Virginia Tech
;;Riley Wilson III;LB;24;62;53;65;Arizona
;;Ethan Burke;EDGE;23;62;97;66;Texas
;;Jack Strand;QB;22;62;18;67;Minnesota State
;;Dean Connors;RB;23;62;33;66;Houston
;;Lander Barton;LB;22;61;57;66;Utah
;;Luke Altmyer;QB;23;61;15;65;Illinois
;;Davon Booth;RB;24;61;36;64;Mississippi State
;;Joe Fagnano;QB;25;61;12;63;Connecticut
;;Nick Dawkins;C;24;61;53;64;Penn State
;;Caden Fordham;LB;23;60;46;64;N.C. State
;;Javin Wright;LB;26;60;48;61;Nebraska`;
