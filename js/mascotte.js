/* Mascotte provisoire : un fennec en pixel art, en entier (grandes oreilles = il écoute).
   - Il réagit aux sons de l'appli (saut, bouche ouverte, notes qui s'envolent, il joue de son instrument).
   - Un skin par genre (casquette, bonnet, lunettes, capuche, nuage) : une forme, pas seulement une couleur.
   - Un instrument au hasard parmi ceux de Léo (violon, ukulélé, OP-1, clavier) + batterie,
     objets industriels (techno), et des décors pour l'ambiant (surf, espace). Clic sur lui = autre instrument.
   Jamais de consigne. États : repos, ecoute, content, pense. */
const Mascotte=(()=>{
  const OX=4; // la tête (16 px de large) est décalée pour laisser la place au corps, à la queue et aux instruments
  const TETE=[
    ".o............o.",
    "ofo..........ofo",
    "ofpo........opfo",
    "ofppo......oppfo",
    "ofppfoooooofppfo",
    ".offffffffffffo.",
    "offffffffffffffo",
    "offffffffffffffo",
    "offlllfffflllffo",
    ".olllllnnlllllo.",
    "..ollllllllllo..",
    "...oolllllloo..."];
  // Corps sur 24 colonnes (lignes 12 à 19) : cou, ventre clair, pattes, pieds, queue à droite
  const CORPS=[
    "........offffffo........",
    ".......offllllffo.......",
    ".......offllllffo...oo..",
    ".......offllllffo..ollo.",
    ".......offffffffo.offo..",
    "........offooffo.offo...",
    "........offooffoooo.....",
    ".......ooooooooo........"];
  const COL={o:"#2A1C14",f:"#E3A857",F:"#7A4418",l:"#F6E6C8",p:"#C9685C",n:"#2A1C14",e:"#16110D",w:"#FFFFFF",
    c:"#2D6FD1",C:"#1B3F7A",g:"#F2C230",b:"#C0504D",B:"#8A2F2C",s:"#7FA37A",S:"#5B7D57",k:"#0E0E10",h:"#4A4F5A",H:"#33363D",W:"#C9D3DD",V:"#9AA6B2",
    r:"#A0522D",R:"#5C2E14",y:"#E8DCC0",u:"#D9A14E",U:"#7A4E1E",G:"#C9CCD1",q:"#5C6066",Q:"#3A7BD5",X:"#3FAE5A",Y:"#F08A24",Z:"#F4F4F4",
    m:"#8C939B",M:"#4B5157",j:"#FFD84A",a:"#2F7FD8",A:"#1D4F8F",i:"#E85D3B",I:"#9C3A22",P:"#9B6BD6",T:"#6A43A3"};
  const rg=(y,x0,x1,c)=>{const t=[];for(let x=x0;x<=x1;x++)t.push([x,y,c]);return t};
  // Bras : trait de fourrure foncée de l'épaule à la patte (patte claire au bout), pour voir le geste du musicien
  const EPG=[8,13],EPD=[15,13];
  const bras=([x0,y0],x1,y1)=>{const t=[],n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0));
    for(let i=0;i<n;i++){t.push([Math.round(x0+(x1-x0)*i/n),Math.round(y0+(y1-y0)*i/n),"F"])}t.push([x1,y1,"l"]);return t};
  const YEUX={
    repos:[[4,6,"e"],[5,6,"e"],[4,7,"e"],[5,7,"e"],[4,6,"w"],[10,6,"e"],[11,6,"e"],[10,7,"e"],[11,7,"e"],[10,6,"w"]],
    // quand il joue : paupières à moitié baissées, il regarde son instrument (pas la bouche ouverte d'un chanteur)
    ecoute:[[4,6,"u"],[5,6,"u"],[4,7,"e"],[5,7,"e"],[10,6,"u"],[11,6,"u"],[10,7,"e"],[11,7,"e"]],
    content:[[3,7,"e"],[4,6,"e"],[5,6,"e"],[6,7,"e"],[9,7,"e"],[10,6,"e"],[11,6,"e"],[12,7,"e"]],
    pense:[[5,5,"e"],[6,5,"e"],[5,6,"w"],[6,6,"e"],[10,5,"e"],[11,5,"e"],[10,6,"e"],[11,6,"w"]],
    cligne:[[4,7,"e"],[5,7,"e"],[10,7,"e"],[11,7,"e"]]};
  const LIB={repos:"au repos",ecoute:"joue",content:"content",pense:"réfléchit"};
  // Ambiances quand la musique vient d'ailleurs (Ableton) : il ne joue pas, il bouge sur le son
  const AMB={danse:"danse",pied:"tape du pied",hoche:"hoche la tête",medite:"médite",dort:"dort"};
  // Skins par genre (coordonnées du corps entier). « dessus » = par-dessus les yeux ; « fond » = derrière lui.
  const SKIN={
    jungle:{nom:"casquette et chaîne",d:[...rg(1,11,12,"C"),...rg(2,9,14,"c"),...rg(3,8,15,"c"),...rg(4,8,15,"C"),...rg(4,16,17,"C"),[9,12,"g"],[10,13,"g"],[11,14,"g"],[12,14,"g"],[13,13,"g"],[14,12,"g"]]},
    lofi:{nom:"bonnet et écharpe",d:[...rg(0,11,12,"w"),...rg(1,10,13,"b"),...rg(2,9,14,"b"),...rg(3,8,15,"b"),...rg(4,8,15,"B"),...rg(12,8,15,"s"),[13,13,"S"],[14,13,"s"],[13,14,"S"],[14,14,"s"],[13,15,"S"]]},
    techno:{nom:"lunettes noires",dessus:true,d:[...rg(6,6,17,"k"),...rg(7,7,10,"k"),...rg(7,13,16,"k"),[8,6,"W"],[14,6,"W"]]},
    basse:{nom:"sweat à capuche",d:[...rg(4,8,15,"h"),...rg(5,5,6,"h"),...rg(5,17,18,"h"),[4,6,"h"],[5,6,"h"],[18,6,"h"],[19,6,"h"],[4,7,"h"],[19,7,"h"],[4,8,"H"],[19,8,"H"],[5,9,"H"],[18,9,"H"],[6,10,"H"],[17,10,"H"],
      ...rg(12,9,14,"h"),...rg(13,8,15,"h"),...rg(14,8,15,"h"),...rg(15,8,15,"h"),...rg(16,8,15,"h"),...rg(15,10,13,"H"),[10,13,"w"],[13,13,"w"]]},
    ambient:{nom:"petit nuage",fond:true,d:[...rg(-3,10,11,"W"),[13,-3,"W"],...rg(-2,9,14,"W"),...rg(-1,8,15,"V")]}};
  // Instruments et décors : s = fixe, a / b = deux images qui alternent quand il joue
  const INSTR={
    // Violon : main gauche sur le manche, archet qui va et vient en grand sur les cordes
    violon:{nom:"violon",s:[...rg(10,4,5,"R"),[4,11,"R"],[4,12,"R"],[4,13,"R"],...rg(14,3,5,"r"),...rg(15,2,6,"r"),[4,15,"R"],...rg(16,3,5,"r"),...rg(17,2,6,"r"),[4,17,"R"],...rg(18,3,5,"r"),...bras(EPG,5,11)],
      a:[...rg(16,-4,8,"y"),...rg(15,-4,8,"R"),...bras(EPD,9,16)],b:[...rg(16,1,14,"y"),...rg(15,1,14,"R"),...bras(EPD,15,16)]},
    // Ukulélé : main gauche sur le manche, main droite qui gratte de haut en bas sur la rosace
    ukulele:{nom:"ukulélé",s:[...rg(15,6,9,"u"),...rg(16,5,10,"u"),[7,16,"U"],[8,16,"U"],...rg(17,5,10,"u"),...rg(18,6,9,"u"),[10,15,"U"],[11,15,"U"],...rg(14,12,14,"U"),...rg(13,15,16,"U"),...rg(12,17,18,"U"),...bras(EPD,17,11)],
      a:[...bras(EPG,9,14),[10,14,"l"]],b:[...bras(EPG,9,18),[10,18,"l"],[11,17,"j"]]},
    // OP-1 et clavier : les deux pattes appuient sur des touches, la touche jouée s'allume
    op1:{nom:"OP-1",s:[...rg(17,6,17,"G"),[8,17,"Q"],[10,17,"X"],[12,17,"w"],[14,17,"Y"],...rg(18,6,17,"G"),...[6,7,8,9,10,11,12,13,14,15,16,17].map(x=>[x,19,x%2?"Z":"q"])],
      a:[...bras(EPG,8,18),...bras(EPD,15,16),[8,19,"j"]],b:[...bras(EPG,9,16),...bras(EPD,14,18),[14,19,"j"]]},
    clavier:{nom:"clavier MIDI",s:[...rg(17,2,21,"q"),...[...Array(20)].map((_,i)=>[2+i,18,[1,3,6,8,10].includes(i%7*12/7|0)?"k":"Z"]),...rg(19,2,21,"Z")],
      a:[...bras(EPG,5,17),...bras(EPD,16,16),[5,18,"j"],[5,19,"j"]],b:[...bras(EPG,7,16),...bras(EPD,18,17),[18,18,"j"],[18,19,"j"]]},
    // Batterie : baguettes levées puis qui frappent (caisse puis cymbale), éclats ✦ au coup
    batterie:{nom:"batterie",s:[...rg(17,4,11,"w"),...rg(18,4,11,"Q"),[5,18,"w"],[8,18,"w"],[10,18,"w"],...rg(19,4,11,"Q"),...rg(20,5,10,"q"),...rg(13,16,21,"g"),[18,14,"q"],[19,14,"q"],[19,15,"q"],[19,16,"q"],[19,17,"q"],[19,18,"q"],[19,19,"q"]],
      a:[...bras(EPG,6,11),[5,10,"y"],[4,9,"y"],...bras(EPD,16,10),[17,9,"y"],[18,8,"y"]],
      b:[...bras(EPG,7,15),[6,16,"y"],[5,16,"y"],[3,15,"j"],[7,14,"j"],...bras(EPD,16,13),[17,12,"y"],[18,12,"y"],[22,12,"j"],[20,11,"j"]]},
    industriel:{nom:"objets industriels",s:[...rg(15,4,11,"M"),...rg(16,4,11,"m"),...rg(17,4,11,"M"),...rg(18,4,11,"m"),...rg(19,4,11,"m"),...rg(20,4,11,"M"),[18,13,"m"],[18,14,"m"],[18,15,"m"],[18,16,"m"],[18,17,"m"],[18,18,"m"],[18,19,"M"],[17,13,"M"],[19,13,"M"]],
      a:[...bras(EPD,20,10),[20,9,"R"],[20,8,"R"],[19,6,"M"],[20,6,"M"],[21,6,"M"],[19,7,"M"],[20,7,"M"],[21,7,"M"],...bras(EPG,7,14)],
      b:[...bras(EPD,12,14),[10,13,"M"],[11,13,"M"],[10,14,"M"],[11,14,"M"],[9,12,"j"],[8,11,"j"],[12,12,"j"],[7,13,"j"],...bras(EPG,7,14)]},
    surf:{nom:"surf sur une vague",scene:true,fond:[...rg(21,-4,27,"a"),...rg(22,-4,27,"A"),...rg(23,-4,27,"A")],s:[...rg(20,3,20,"i"),[2,20,"I"],[21,20,"I"],[5,13,"f"],[4,12,"f"],[18,13,"f"],[19,12,"f"]],
      a:[...rg(20,-4,0,"w"),...rg(19,-3,-1,"a"),...rg(20,23,27,"w"),[25,19,"a"]],b:[...rg(20,-2,1,"a"),...rg(19,-1,0,"w"),...rg(20,24,27,"a"),...rg(19,23,25,"w")]},
    espace:{nom:"dans l'espace",scene:true,casque:true,fond:[...rg(15,-3,0,"P"),...rg(16,-4,1,"P"),...rg(17,-4,1,"T"),...rg(18,-3,0,"T"),...rg(16,-6,3,"y")],s:[[4,13,"f"],[19,13,"f"]],
      a:[[22,-4,"w"],[-2,2,"w"],[24,10,"w"],[1,-5,"w"],[20,18,"w"]],b:[[23,-3,"w"],[-3,4,"w"],[24,7,"w"],[3,-4,"w"],[22,20,"w"],[-2,9,"w"]]}};
  const POOL=g=>{const base=["violon","ukulele","op1","clavier","batterie"];
    if(g==="techno")return [...base,"industriel","industriel","industriel"];
    if(g==="ambient")return ["violon","ukulele","op1","clavier","surf","surf"];
    return base};
  const px=(x,y,c)=>`<rect x="${x}" y="${y}" width="1.02" height="1.02" fill="${COL[c]}"/>`;
  const pxs=a=>a.map(([x,y,c])=>px(x,y,c)).join("");
  // Genre : la Banque le lit dans cur.g ; une autre appli (Poche) peut fournir window.MASCOTTE_GENRE()
  const genre=()=>{const g=typeof window.MASCOTTE_GENRE==="function"?window.MASCOTTE_GENRE():typeof cur!=="undefined"?cur.g:null;return SKIN[g]?g:"jungle"};
  let etat="repos",cligne=false,fin=0,instr=null,dernierGenre=null,amb=null,fort=false;const hotes=new Set();
  function tirer(){const P=POOL(genre()).filter(x=>x!==instr);instr=P[Math.floor(Math.random()*P.length)]}
  function svg(){
    if(!instr||!POOL(genre()).includes(instr))tirer();
    const I=INSTR[instr],sk=SKIN[genre()]||SKIN.jungle;
    let oG="",oD="",corps="",queue="",pied="";
    TETE.forEach((r,y)=>[...r].forEach((c,x)=>{if(c===".")return;const p=px(x+OX,y,c);if(y<=4&&x<=4)oG+=p;else if(y<=4&&x>=11)oD+=p;else corps+=p}));
    // la jambe droite (colonnes 12 à 15, bas du corps) est à part pour pouvoir taper du pied
    CORPS.forEach((r,j)=>[...r].forEach((c,x)=>{if(c===".")return;const p=px(x,12+j,c);if(x>=17)queue+=p;else if(j>=5&&x>=12&&x<=15)pied+=p;else corps+=p}));
    const a=etat==="repos"?amb:null,yeuxFermes=a==="medite"||a==="dort"||a==="hoche";
    const yx=((cligne||yeuxFermes)&&etat!=="content"?YEUX.cligne:YEUX[etat]).map(([x,y,c])=>px(x+OX,y,c)).join("");
    const bouche="";
    const habit=pxs(sk.d);
    const note=etat==="pense"?`<text class="m-note" x="21" y="-1" font-size="5">?</text>`:etat==="content"?`<text class="m-note" x="21" y="-1" font-size="5">✓</text>`
      :a==="dort"?`<text class="m-note m-zz" x="20" y="0" font-size="5">z</text><text class="m-note m-zz m-zz2" x="23" y="-4" font-size="4">z</text>`:a==="medite"?`<text class="m-note m-om" x="21" y="-1" font-size="4.5">~</text>`:"";
    const casque=I.casque?`<circle cx="${8+OX}" cy="6.5" r="10.5" fill="rgba(160,210,255,.14)" stroke="#BFE3FF" stroke-width=".7"/><rect x="${3+OX}" y="1" width="2" height="1" fill="#FFFFFF" opacity=".8"/>`:"";
    return `<svg viewBox="-5 -8 34 32" class="m-${etat} m-skin-${genre()} m-i-${instr}${I.scene?" m-scene":""}${a?` m-amb m-amb-${a}${fort?" m-fort":""}`:""}" shape-rendering="crispEdges" aria-hidden="true">`
      +`<g class="m-fond">${pxs(I.fond||[])}</g>${sk.fond?`<g class="m-nuage">${habit}</g>`:""}`
      +`<g class="m-corps"><g class="m-queue">${queue}</g><g class="m-pied">${pied}</g><g class="m-oreille m-og">${oG}</g><g class="m-oreille m-od">${oD}</g>${corps}${sk.dessus||sk.fond?"":habit}${yx}${bouche}${sk.dessus?habit:""}`
      +`<g class="m-instr">${pxs(I.s)}<g class="m-fA">${pxs(I.a)}</g><g class="m-fB">${pxs(I.b)}</g></g>${casque}</g>${note}</svg>`;
  }
  function label(){return `Mascotte (${(SKIN[genre()]||SKIN.jungle).nom}, ${INSTR[instr]?INSTR[instr].nom:""}) : ${etat==="repos"&&amb?AMB[amb]+(fort?", à fond":""):LIB[etat]}. Clic : autre instrument.`}
  function peindre(){const h=svg();hotes.forEach(el=>{if(!el.isConnected){hotes.delete(el);return}el.querySelector(".m-svg").innerHTML=h;el.setAttribute("aria-label",label());el.title="Clic : autre instrument"})}
  function mettre(e,ms){etat=e;clearTimeout(fin);peindre();if(ms)fin=setTimeout(()=>{etat="repos";peindre()},ms)}
  // À chaque note ou accord : un saut, et des notes qui s'envolent
  const GL=["♪","♫","♬","♩"];
  function reagir(n){hotes.forEach(el=>{if(!el.isConnected)return;
    el.classList.remove("saute");void el.offsetWidth;el.classList.add("saute");
    const zone=el.querySelector(".m-notes"),k=n>0?Math.min(3,Math.max(1,Math.ceil(n/2))):0;
    for(let i=0;i<k;i++){const s=el.ownerDocument.createElement("span");s.className="m-vol";s.textContent=GL[Math.floor(Math.random()*GL.length)];
      s.style.setProperty("--dx",(Math.random()*50-25).toFixed(0)+"px");s.style.setProperty("--r",(Math.random()*50-25).toFixed(0)+"deg");
      s.style.left=(30+Math.random()*40).toFixed(0)+"%";s.style.animationDelay=(i*90)+"ms";zone.appendChild(s);setTimeout(()=>s.remove(),1700)}})}
  function changer(){tirer();peindre();reagir(1)}
  // Clignement de temps en temps (voulu par Léo, même si Windows réduit les animations)
  setInterval(()=>{if(etat!=="repos"||amb)return;cligne=true;peindre();setTimeout(()=>{cligne=false;peindre()},160)},4200);
  // Change d'instrument au hasard de temps en temps (jamais pendant qu'il joue ou bouge sur le son)
  setInterval(()=>{if(etat==="repos"&&!amb)changer()},38000);
  // Musique venue d'ailleurs (Ableton) : ambiance(mode, fort) où mode = danse | pied | hoche | medite | dort | null
  function ambiance(m,f){m=AMB[m]?m:null;f=!!f;if(m===amb&&f===fort)return;amb=m;fort=f;peindre()}
  // Un temps (kick) détecté dans le son : petit mouvement selon l'ambiance
  function temps(){if(!amb||etat!=="repos"||amb==="dort")return;hotes.forEach(el=>{if(!el.isConnected)return;el.classList.remove("temps");void el.offsetWidth;el.classList.add("temps")})}
  // Réagit aux sons de l'appli : une suite d'accords appelle tone() plusieurs fois d'un coup (délai « when »)
  // son(départ en ms, durée en ms, nombre de notes) : l'appli prévient la mascotte de chaque son qu'elle joue
  let finEcoute=0;
  function son(t0,dms,n){t0=Math.max(0,t0||0);const d=Math.max(700,dms||1200);finEcoute=Math.max(finEcoute,Date.now()+t0+d);
    setTimeout(()=>reagir(n||0),t0);
    if(etat!=="ecoute"){etat="ecoute";peindre()}
    clearTimeout(fin);fin=setTimeout(()=>{etat="repos";peindre()},finEcoute-Date.now())}
  // Banque : on enveloppe tone() de la V16 sans la modifier
  if(typeof tone==="function"){const tone0=tone;
    tone=function(midis,dur,when){tone0(midis,dur,when);son((when||0)*1000,(dur||1.2)*1000,(midis||[]).length)}}
  return{
    son,ambiance,temps,
    accrocher(el){el.innerHTML=`<div class="m-svg"></div><div class="m-notes" aria-hidden="true"></div>`;
      if(!el._clic){el._clic=1;el.addEventListener("click",changer)}hotes.add(el);peindre()},
    etat:(e,ms)=>mettre(e,ms),
    changer,
    instrument(n){if(INSTR[n]){instr=n;peindre()}},
    // Appelé après chaque rendu : change de skin (et d'instrument si besoin) quand le genre change
    suivreGenre(){const g=genre();if(g===dernierGenre)return;const premier=dernierGenre===null;dernierGenre=g;if(!premier&&!POOL(g).includes(instr))tirer();peindre();if(!premier)reagir(1)},
    dire(txt,ms=5000){document.querySelectorAll("#mascbulle").forEach(b=>{b.textContent=txt;clearTimeout(b._t);b._t=setTimeout(()=>{b.textContent=""},ms)});
      if(typeof SURCOUCHE!=="undefined")SURCOUCHE.dire(txt,ms)}
  };
})();
{const el=document.getElementById("masc");if(el)Mascotte.accrocher(el)}
