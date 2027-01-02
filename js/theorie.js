/* Règles d'accords de Poche : solfège (fonctions, cadences, modes) + tournures par style. Aucun affichage ici.
   Poids de 1 à 4 = réglage d'usage à l'intérieur de règles de cours ; détail et liens : analyses/2027-01-01-theorie-suites-accords.md */
(()=>{
/* degré → degrés permis ensuite. 'V' = accord de dominante majeur emprunté au mineur harmonique (note sensible) */
const R={
 maj:{0:{3:3,4:2.5,1:2.5,5:2,2:1},1:{4:4,6:.5},2:{5:4,3:1.5},3:{4:3,1:2.5,0:2},4:{0:4,5:2},5:{1:3.5,3:3,4:1.5},6:{0:4,2:1.5}},
 min:{0:{3:3,V:2.5,5:2.5,6:2.5,2:1.5,1:1.5},1:{V:4},2:{5:3.5,3:2,6:1.5},3:{V:3.5,6:2.5,0:2,1:1.5},V:{0:4,5:2},4:{0:2.5,5:2,3:1.5},5:{6:3,3:2.5,V:2,1:2,2:2},6:{2:3.5,0:3,5:2.5}},
 dor:{0:{3:4,1:3.5,6:3,2:1.5},1:{0:3,6:3,2:2},2:{3:3,1:2},3:{0:4},4:{0:2.5,3:2},5:{0:1},6:{0:4,3:2.5}},
 phr:{0:{1:4,6:3,3:2,2:1.5},1:{0:4,2:2},2:{1:4,3:1},3:{2:3,1:3,0:2},4:{0:1},5:{1:2,6:2},6:{0:3.5,1:3}},
 mix:{0:{6:4,3:3,4:2.5,1:2},1:{0:2.5,6:2.5},2:{0:1},3:{0:4,6:1.5},4:{0:3,3:2.5},5:{3:3,1:2,6:2},6:{3:4,0:3.5}}};
/* accord qui fait entendre la couleur du mode */
const COUL={dor:[1,3],phr:[1],mix:[6]},MN={dor:'dorienne',phr:'phrygienne',mix:'mixolydienne'};
const mod=x=>((x%12)+12)%12;
/* styles : n nom, t tempo, h frappes par mesure. Grilles : n, m mode, loop = tient dans une boucle, s = mesures ; une mesure = liste d'accords possibles [demi-tons, qualité, mesures] */
const a=(...x)=>x,I7=[0,'7'],IV7=[5,'7'],V7=[7,'7'],i7=[0,'m7'],iv7=[5,'m7'],i6=[0,'m6'],iv6=[5,'m6'];
const BL=()=>['Gamme blues',[0,3,5,6,7,10]],PM=()=>['Pentatonique majeure',[0,2,4,7,9]],MA=()=>['Gamme majeure',[0,2,4,5,7,9,11]],MI=()=>['Gamme mineure',[0,2,3,5,7,8,10]],DO=()=>['Gamme dorienne',[0,2,3,5,7,9,10]],MX=()=>['Gamme mixolydienne',[0,2,4,5,7,9,10]],PH=()=>['Gamme phrygienne',[0,1,3,5,7,8,10]];
const HM=()=>['Mineur harmonique',[0,2,3,5,7,8,11]],MH=c=>c[0]===7?HM():MI(),FL=c=>c[0]===0?['Gamme flamenca (phrygien, tierce majeure)',[0,1,4,5,7,8,10]]:PH();
const plus1=f=>{const [n,s]=f();return [n+', ½ ton plus haut',s.map(x=>x+1)]};
const ST=[
 {id:'blues',n:'Blues',t:70,h:4,g:[
  {n:'12 mesures',m:'mix',sc:BL,loop:1,s:[a(I7),a(I7,IV7),a(I7),a(I7),a(IV7),a(IV7),a(I7),a(I7),a(V7),a(IV7,V7),a(I7),a(I7,V7)]},
  {n:'12 mesures, mineur',m:'min',sc:BL,s:[a(i7),a(i7,iv7),a(i7),a(i7),a(iv7),a(iv7),a(i7),a(i7),a([8,'7']),a(V7),a(i7),a(i7,V7)]},
  {n:'12 mesures, jazz',m:'mix',sc:BL,s:[a(I7),a(IV7),a(I7),a(I7),a(IV7),a(IV7),a(I7),a([9,'7']),a([2,'m7']),a(V7),a(I7),a(V7)]},
  {n:'8 mesures',m:'mix',sc:BL,loop:1,s:[a(I7),a(I7),a(I7),a(I7),a(IV7),a(I7),a(V7),a(I7,V7)]}]},
 {id:'lofi',n:'Lo-fi',t:75,g:[
  {n:'Classique jazz',m:'maj',sc:PM,loop:1,s:[a([2,'m7']),a([7,'7'],[1,'7']),a([0,'maj7',2])]},
  {n:'Tourne en rond',m:'maj',sc:PM,loop:1,s:[a([0,'maj7'],[4,'m7']),a([9,'m7'],[9,'7']),a([2,'m7']),a([7,'7'],[1,'7'])]},
  {n:'Descente douce',m:'maj',sc:PM,loop:1,s:[a([5,'maj7']),a([4,'m7']),a([9,'m7']),a([7,'7'])]},
  {n:'Nostalgique',m:'maj',sc:PM,loop:1,s:[a([0,'maj7']),a([5,'maj7']),a([5,'m7']),a([10,'7'])]},
  {n:'Nuit',m:'min',sc:MH,loop:1,s:[a([2,'m7♭5']),a([7,'7']),a([0,'m7',2])]},
  {n:'Deux accords',m:'maj',sc:PM,loop:1,s:[a([0,'maj7',2]),a([5,'maj7',2])]}]},
 {id:'manouche',n:'Jazz manouche',t:110,h:4,g:[
  {n:'16 mesures',m:'min',sc:MH,s:[a(i6),a(i6),a(iv6),a(iv6),a(V7),a(V7),a(i6),a(i6),a(iv6),a(iv6),a(i6),a(i6),a([8,'7'],V7),a(V7),a(i6),a(V7)]},
  {n:'Boucle mineure',m:'min',sc:MH,loop:1,s:[a(i6),a(iv6,[2,'m7♭5']),a(V7),a(i6)]},
  {n:'Boucle majeure',m:'maj',sc:MA,loop:1,s:[a([0,'6']),a([9,'m7'],[9,'7'],[3,'dim7']),a([2,'m7']),a([7,'7'])]}]},
 {id:'modal',n:'Jazz modal',t:110,g:[
  {n:'32 mesures, 2 couleurs',m:'dor',sc:c=>c[0]===1?plus1(DO):DO(),s:[0,0,0,0,1,1,0,0].map(x=>a([x,'m7',4]))},
  {n:'Dorien',m:'dor',sc:DO,loop:1,s:[a(i7),a([5,'7'],[2,'m7']),a(i7),a([5,'7'],[10,'maj7'])]},
  {n:'Phrygien',m:'phr',sc:PH,loop:1,s:[a(i7),a([1,'maj7'],[10,'m7']),a([1,'maj7'],i7),a(i7,[1,'maj7'])]},
  {n:'Mixolydien',m:'mix',sc:MX,loop:1,s:[a([0,'']),a([10,'maj7'],[2,'m7']),a([2,'m7'],[0,'']),a([0,''],[10,'maj7'])]}]},
 {id:'bossa',n:'Bossa',t:120,g:[
  {n:'16 mesures, mineur',m:'min',sc:(c,i)=>i>7&&i<12?plus1(MA):MH(c),s:[a(i7),a(i7),a(iv7),a(iv7),a([2,'m7♭5']),a(V7),a(i7),a(i7),a([3,'m7']),a([8,'7']),a([1,'maj7']),a([1,'maj7']),a([2,'m7♭5']),a(V7),a(i7),a(V7)]},
  {n:'Boucle mineure',m:'min',sc:MH,loop:1,s:[a([2,'m7♭5']),a(V7),a([0,'m7',2])]},
  {n:'8 mesures, majeur',m:'maj',sc:MA,loop:1,s:[a([0,'maj7',2]),a([2,'7',2]),a([2,'m7']),a([7,'7'],[1,'7']),a([0,'maj7',2])]},
  {n:'Basse qui descend',m:'maj',sc:MA,loop:1,s:[a([4,'m7']),a([3,'7'],[9,'7']),a([2,'m7']),a([1,'7'],[7,'7'])]}]},
 {id:'flamenco',n:'Flamenco',t:100,g:[
  {n:'Cadence andalouse',m:'phr',sc:FL,loop:1,s:[a([5,'m']),a([3,''],[3,'7']),a([1,''],[1,'maj7']),a([0,''])]},
  {n:'Va-et-vient',m:'phr',sc:FL,loop:1,s:[a([1,''],[1,'maj7']),a([0,'']),a([1,'']),a([0,''])]},
  {n:'8 mesures',m:'phr',sc:FL,loop:1,s:[a([1,'']),a([0,'']),a([1,'']),a([0,'']),a([5,'m']),a([3,''],[3,'7']),a([1,''],[1,'maj7']),a([0,''])]}]},
 {id:'folk',n:'Folk rock',t:90,g:[
  {n:'Trois accords',m:'maj',sc:MA,loop:1,s:[a([0,'']),a([5,'']),a([7,'']),a([0,''],[5,''])]},
  {n:'Quatre accords',m:'maj',sc:MA,loop:1,s:[a([0,'']),a([7,'']),a([9,'m']),a([5,''])]},
  {n:'Mixolydien',m:'mix',sc:MX,loop:1,s:[a([0,'']),a([10,'']),a([5,'']),a([0,''])]},
  {n:'Deux accords',m:'mix',sc:MX,loop:1,s:[a([0,'',2]),a([10,'',2])]}]}];
const pick=(l,r)=>l[Math.floor(r()*l.length)];
/* une grille du style : chaque mesure prend un accord permis à cet endroit */
const grid=(g,r=Math.random)=>g.s.map(b=>pick(b,r));
/* mesures identiques qui se suivent = un seul accord tenu (4 mesures au plus) */
const fuse=q=>{const o=[];q.forEach(([s,c,l=1])=>{const p=o[o.length-1];if(p&&p[0]===s&&p[1]===c&&p[2]+l<=4)p[2]+=l;else o.push([s,c,l])});return o};
/* grille courte du style pour une boucle : 8 accords au plus ; fam = 'maj' ou 'min' pour rester dans la couleur voulue */
const fam=m=>m==='maj'||m==='mix'?'maj':'min';
function boucle(id,f,r=Math.random){const st=ST.find(x=>x.id===id);if(!st)return null;const L=st.g.filter(g=>g.loop&&(!f||fam(g.m)===f));if(!L.length)return null;
  const g=pick(L,r);let q;do q=fuse(grid(g,r));while(q.length>8);return {n:g.n,m:g.m,h:st.h||1,s:q}}
/* ce qui suit l'accord [demi-tons] dans les grilles du style */
function styleNext(id,sem,f0){const st=ST.find(x=>x.id===id),o=[];if(!st)return o;
  st.g.filter(g=>fam(g.m)===f0).forEach(g=>g.s.forEach((b,i)=>{if(!b.some(x=>x[0]===sem))return;
    g.s[(i+1)%g.s.length].forEach(x=>{if(x[0]===sem)return;const f=o.find(y=>y[0]===x[0]&&y[1]===x[1]);f?f[2]++:o.push([x[0],x[1],1])})}));
  return o.sort((x,y)=>y[2]-x[2])}
/* suite libre de n accords : part du repos, suit les règles du mode, finit sur un accord qui ramène au repos */
function walk(m,n,r=Math.random){const ok=d=>R[m][d]&&R[m][d][0];
  for(let t=0;t<200;t++){const q=[0];while(q.length<n){const e=Object.entries(R[m][q[q.length-1]]).filter(([d])=>d!=='0'||q.length<n-1);if(!e.length)break;let x=r()*e.reduce((s,y)=>s+y[1],0);const k=(e.find(y=>(x-=y[1])<=0)||e[0])[0];q.push(k==='V'?k:+k)}
    if(q.length===n&&ok(q[n-1]))return q}
  return m==='maj'?[0,3,4]:[0,m==='phr'?1:m==='mix'?6:3]}
/* V3.59.0 · rythmes et variations par sous-genre (OP-1) et par style (ukulélé, violon). Liens et fiabilité : analyses/2027-01-02-variations-patterns.md
   id : [nom, pourquoi, kick, caisse, charley, réglages]. Pas 1 à 16 (t:3 = 12 pas ternaires), 17 à 32 = 2e mesure.
   s = tous les pas, e = impairs, d = pairs, u = contretemps ; devant : g = coup léger, r = bord de caisse, o = charley ouvert, p = charley au pied, z = crash. w = swing (part de pas) */
const V={
 amen:['Amen','Le break d\'origine, sur 4 mesures','1 3 11 12 17 19 27 28 33 35 43 51 52 59','5 g8 g10 13 g16 21 g24 g26 29 g32 37 g40 g42 47 50 53 g56 g58 63','e z59',{n:64}],
 amen14:['Amen, kick tardif','Le dernier kick glisse au pas 14 : ça relance','1 3 11 14','5 g8 g10 13 g16','e'],
 brk:['Breakbeat','Kick doublé au début, caisse fixe sur 2 et 4','1 3 11','5 g8 g10 13','e'],
 two:['2-step','Le 2e kick arrive en retard : ça court','1 11','5 13','e o15'],
 twog:['2-step, coups légers','Les petits coups de caisse remplissent les trous','1 11','g3 5 g8 g10 13 g16','e'],
 roll:['Roller','Charley sur tous les pas : ça roule sans pause','1 11','5 g8 13 g16','s'],
 rolk:['Roller, kick avancé','Le 2e kick tombe avant le temps 3','1 7','5 13','s'],
 half:['Halftime','Une seule caisse, temps 3 : paraît deux fois plus lent','1 12','9 g15','e'],
 stp:['Steppers','Kick sur 1 et 3, charley à contretemps','1 9','5 13','u'],
 jump:['Jump up','2-step avec le charley à contretemps','1 11','5 13','u'],
 g2:['2-step garage','Pas de kick sur 2 et 4 : le trou fait danser','1 11','5 13','u'],
 g22:['2-step, 2 mesures','Un kick de plus dans la 2e mesure, caisse légère','1 11 17 24 27','5 g10 13 21 g26 29','u'],
 g2w:['2-step swingué','Les pas pairs traînent : swing 60 %','1 11','5 g10 13','u',{w:.2}],
 spd:['Speed garage','Kick à chaque temps, charley ouvert entre','1 5 9 13','5 13','d ou'],
 bas:['Bassline','Kick droit, caisse légère en fin de mesure','1 5 9 13','5 g12 13 g15','d'],
 mug:['Garage moderne','Kick au pas 8 : pousse vers le temps 3','1 8 11','5 g10 13 g16','u'],
 gho:['Garage house','Kick droit, petite caisse avant le 1','1 5 9 13','5 13 g16','u'],
 dub:['Half-step','Un kick, une caisse : la basse a toute la place','1','9','u'],
 dub2:['Half-step, 2 kicks','Le 2e kick répond avant la caisse','1 7','9','s'],
 wob:['Wobble','Le kick suit la caisse et relance la basse','1 12','9','e'],
 rid:['Riddim','Charley ouvert juste après la caisse','1 7','9','e o11'],
 bro:['Brostep','Kick collé à la caisse : l\'impact est double','1 8','9','s'],
 cla:['Techno classique','Kick droit, clap sur 2 et 4','1 5 9 13','5 13','d ou'],
 drv:['Techno roulante','Charley sur tous les pas : pousse sans arrêt','1 5 9 13','5 13','s ou'],
 hyp:['Hypnotique','Percussion décalée, pas de clap','1 5 9 13','r4 r11','u'],
 dte:['Dub techno','Bord de caisse discret, la place est à l\'écho','1 5 9 13','r5 r13','3 7 11 o15'],
 hrd:['Hard techno','Un kick de plus en fin de mesure','1 5 9 13 16','5 13','s'],
 hr2:['Hard techno, kick 11','Deux kicks en plus : ça cogne','1 5 9 11 13 16','5 13','s'],
 mel:['Mélodique','Batterie simple, la mélodie mène','1 5 9 13','5 13','u'],
 tek:['Kick droit','Kick à chaque temps, rien ne le coupe','1 5 9 13','','u'],
 tk2:['Kick droit, percus','Percussions sur 4, 10 et 15 : ça tourne','1 5 9 13','r4 r10 r15','u'],
 lho:['Lo-fi house','Charley ouvert seulement à la fin','1 5 9 13','5 13','3 7 11 o15'],
 chi:['Chicago house','Charley fermé et ouvert en alternance','1 5 9 13','5 13','d ou'],
 bho:['House cassée','Le kick droit est remplacé par 3 coups','1 7 11','5 13','3 7 11'],
 min:['House minimale','Clap léger en plus au pas 10','1 5 9 13','5 g10 13','u'],
 boom:['Boom bap','Kick au pas 8 : la tête hoche','1 8 11','5 13','e'],
 bo2:['Boom bap, 2 mesures','La 2e mesure ajoute 2 kicks et relance','1 8 11 17 23 24 27 31','5 13 21 29','e'],
 eas:['East Coast','Kick au pas 4, collé à la caisse','1 4 11','5 13','e'],
 wes:['West Coast','Kicks 8 et 9 collés : ça rebondit','1 8 9 11','5 13','e'],
 gfu:['G-funk, 2 mesures','Charley serré, le kick change à la 2e mesure','1 8 11 17 24 26 31','5 13 21 29','s'],
 smp:['Break samplé','Comme un vieux break, avec coups légers','1 7 11','5 g8 g10 13','s'],
 lof:['Lo-fi','Kick au pas 4, caisse légère à la fin','1 4 11','5 13 g16','e'],
 chl:['Lo-fi calme','Peu de coups : laisse respirer','1 11','5 13','e'],
 hlf:['Demi-tempo','Une seule caisse, au temps 3','1 11','9','e'],
 trip:['Trip-hop lourd','Kick au pas 7, en retard sur le temps','1 7 10','5 13','e'],
 thp:['Trip-hop, swing 65 %','Petits kicks qui mènent aux temps 2, 3 et 4','1 4 8 9 12','5 r13','u',{w:.3}],
 trp:['Trap','Une caisse au temps 3, charley serré à la fin','1 8 15','9','e 14 16'],
 tr2:['Trap, 3 kicks','Kicks avant et après le milieu','1 7 11','9','e'],
 tr3:['Trap, charley serré','Deux kicks, charley sur tous les pas','1 8','9','s'],
 drl:['Drill UK, 2 mesures','Charley en 3+3+2, caisse en plus à la 2e','1 11 17 24','9 25 28','1 4 7 9 12 15 17 20 23 25 28 31'],
 dr2:['Drill, caisse finale','Caisse au temps 3, puis au tout dernier pas','1 6 11','9 16','1 4 7 9 12 15'],
 dny:['Drill NY','Le kick suit le 3+3+2','1 4 7 11','9 r15','e'],
 dch:['Drill Chicago','Plus droit, clap au dernier pas','1 7','9 16','e'],
 dft:['Drift phonk','La cloche suit le charley, kick boom bap','1 8 11','5 13','e'],
 mem:['Memphis','Charley serré, ouvert au pas 15','1 7 11','5 13','s o15'],
 bra:['Phonk brésilien','Kick droit, caisse décalée tout le temps','1 5 9 13','4 7 12 15','e'],
 pul:['Pulsation douce','Un seul kick par mesure','1','',''],
 blu:['Shuffle','Chaque temps en 3, on joue le 1er et le 3e','1 7','4 10','1 3 4 6 7 9 10 12',{t:3}],
 blr:['Shuffle léger','Bord de caisse : laisse la place au chant','1 7','r4 r10','1 3 4 6 7 9 10 12',{t:3}],
 blx:['Blues lent','Les 3 coups de chaque temps : ça berce','1 7','4 10','s',{t:3}],
 man:['Swing, caisse sur 2 et 4','Comme la pompe : appui sur 2 et 4','1 7','r4 r10','1 4 6 7 10 12',{t:3}],
 pom:['Pompe seule','Basse sur 1 et 3, coup sec sur 2 et 4','1 7','r4 r10','',{t:3}],
 mod:['Swing à la cymbale','Cymbale qui avance, pied sur 2 et 4','','p4 p10','1 4 6 7 10 12',{t:3}],
 bos:['Bossa 3-2','Clave : 3 coups puis 2','1 7 9 15 17 23 25 31','r1 r7 r13 r21 r27','e',{n:32}],
 bo3:['Bossa 2-3','La même clave, mesures inversées','1 7 9 15 17 23 25 31','r5 r11 r17 r23 r29','e',{n:32}],
 bo1:['Clave sur 1 mesure','5 coups serrés, le dernier au pas 14','1 7 9 15','r1 r4 r7 r11 r14','e'],
 rum:['Clave de rumba','Le 3e coup arrive en retard, au pas 8','1 7 9 15','r1 r4 r8 r11 r13','e'],
 fla:['Rumba','Appuis décalés entre les temps','1 9','r4 7 r12 15','s'],
 fl3:['Rumba 3+3+2','Appuis sur 1, 4 et 7 (en croches)','1 7 13','r1 r7 r13','e'],
 tan:['Tangos','Appuis sur 2 et 4','1 9','r5 r13','e'],
 far:['Farruca','Appuis sur 1 et 3, droit et marqué','1 9','r1 r9','e'],
 fol:['Folk rock','Kick sur 1 et 3, caisse sur 2 et 4','1 9','5 13','e'],
 pus:['Kick poussé','Un kick de plus au pas 11 : ça avance','1 9 11','5 13','e'],
 trn:['Train country','Caisse légère partout, appuis sur 2 et 4','1 9','gs 5 13','' ],
 one:['Reggae one drop','Rien sur le 1, tout tombe au temps 3','9','r9','e']};
/* le premier de chaque liste est joué par défaut ; ~ = adapté au genre, sans grille trouvée */
const LRV={jungle1:'amen twog roll two',jungle2:'amen brk twog roll half',jungle3:'amen brk two half~',jungle4:'amen brk amen14',jungle5:'amen amen14 stp~ two~',
 lofi1:'chl lof hlf',lofi2:'boom lof smp chl',lofi3:'boom bo2 smp eas',lofi4:'lho chi bho min',
 techno1:'dte hyp min~',techno2:'mel cla drv hyp',techno3:'hrd hr2 drv cla',techno4:'tek tk2~ hrd~ drv~',
 basse1:'g2w~ g2~ mug~ dub~',basse2:'g2 g22 spd mug bas gho',basse3:'g2~ g22~ spd~ bas~',basse4:'dub dub2 wob g2~',basse5:'rid bro half spd~',basse6:'two twog roll rolk jump half',
 ambient:'pul',rap1:'trip thp~ hlf tr2~',rap2:'boom bo2 smp lof~',rap3:'boom bo2 eas wes gfu',rap4:'trp tr2 tr3~',rap5:'drl dr2 dny dch',rap6:'dft mem bra tr3',
 blues:'blu blr~ blx',lofi:'boom lof chl smp hlf',manouche:'man~ pom~ mod~',modal:'mod man~ blx~ bos~',bossa:'bos bo3~ bo1~ rum~',flamenco:'fla fl3~ tan~ far~',folk:'fol pus trn one',
 trip:'trip thp~ hlf',tekno:'tek cla hyp dte',dnb:'two roll twog half'};
const pas=(s,n)=>{const a=Array(n).fill('.');s.split(' ').filter(Boolean).forEach(w=>{const [,c,m]=w.match(/^([gropz]?)([esdu]|\d+)$/),f={s:()=>1,e:x=>x%2,d:x=>!(x%2),u:x=>x%4===3}[m];for(let x=1;x<=n;x++)if(f?f(x):x===+m)a[x-1]=c||'x'});return a.join('')};
const RV=Object.fromEntries(Object.entries(LRV).map(([g,l])=>[g,l.split(' ').map(w=>{const id=w.replace('~',''),[n,y,k,s,h,o={}]=V[id],N=o.n||(o.t===3?12:/\b(1[7-9]|2\d|3[0-2])\b/.test(k)?32:16);return {id,n,y,ad:w!==id,t:o.t,w:o.w,k:pas(k,N),s:pas(s,N),h:pas(h,N)}})]));
window.Theorie={RV,R,COUL,MN,ST,grid,fuse,boucle,styleNext,walk,mod};
})();
