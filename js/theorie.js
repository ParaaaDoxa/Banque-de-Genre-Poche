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
window.Theorie={R,COUL,MN,ST,grid,fuse,boucle,styleNext,walk,mod};
})();
