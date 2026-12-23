/* ---------- natten: sovtimern är slut, alla sover och spelet är låst ---------- */
const lid=(x,y,w=10)=>`<path d="M${x-w/2} ${y} q${w/2} ${w/2} ${w} 0" stroke="#222" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
const babyS=c=>baby(c).replace(/<circle cx="6" cy="-4".*?<circle cx="7" cy="-4"[^>]*>/,lid(6,-4,8));
const monsterS=monster.replace(/<g class="meyes">.*?<\/g>/,lid(-10,-7,12)+lid(10,-7,12)).replace(/<path class="mhand"[^>]*>/,'');
const superdogS=superdog.replace(/<circle cx="7" cy="-6".*?<circle cx="10\.5"[^>]*>/,lid(8,-6,12));
const robotBed=robot().replace(/<circle cx="-16" cy="-28".*?<circle cx="20" cy="-29"[^>]*>/,m=>`<g class="open">${m}</g><g class="shut">${lid(-16,-27,16)}${lid(16,-27,16)}</g>`);
// Zachesaurus rex ligger ner med halsen längs marken
const zacheS=`<path d="M50 6 Q110 0 138 34 Q100 26 46 34Z" fill="#6fb7c9"/><ellipse cx="0" cy="6" rx="66" ry="34" fill="#6fb7c9"/><ellipse cx="0" cy="14" rx="40" ry="17" fill="#fff" opacity=".25"/>
<path d="M-34 -14 Q-84 -8 -118 14 L-112 36 Q-74 30 -30 34Z" fill="#6fb7c9"/><ellipse cx="-126" cy="20" rx="30" ry="18" fill="#6fb7c9"/><rect x="-30" y="28" width="34" height="14" rx="7" fill="#5aa3b5"/><rect x="22" y="28" width="34" height="14" rx="7" fill="#5aa3b5"/>
${lid(-128,12,13)}<path d="M-152 24 Q-142 30 -133 26" stroke="#222" stroke-width="2.6" fill="none" stroke-linecap="round"/><circle cx="-134" cy="20" r="4" fill="#ff8fa3" opacity=".6"/>`;
const zzz=(x,y,d=0)=>[0,1,2].map(k=>`<text class="zz" x="${x+k*9}" y="${y-k*13}" style="animation-delay:${d+k}s">${k===1?'Z':'z'}</text>`).join('');
let bedtime=false; // sant när spelet just har somnat: då går dinosaurierna in och lägger sig
scenes.sleep={start(){
  const slow=bedtime;bedtime=false;$('#app').classList.add('night');
  // [x, y, från höger, stående figur, sovande figur, z:ans läge]
  const D=(s,c,a,flip)=>[dino({s,c,a,flip}),`<g class="lie" transform="translate(0 9)">${dino({s,c,a,flip,sleep:true})}</g>`];
  const A=[
    [272,252,1,`<g transform="translate(0 -14) scale(.62)">${brachio}</g>`,`<g transform="scale(.78)">${zacheS}</g>`,[-104,-8]],
    [82,300,0,`<g transform="scale(.72)">${superdog}</g>`,`<g transform="scale(.72)">${superdogS}</g>`,[34,-32]],
    [64,372,0,...D(.74,'#7bc96f','#f4a261'),[26,-34]],
    [338,350,1,...D(.74,'#f28482','#f6bd60',true),[-34,-34]],
    [62,452,0,...D(.68,'#f6bd60','#e76f51'),[24,-32]],
    [340,436,1,...D(.7,'#b79ced','#f6bd60',true),[-32,-32]],
    [292,476,1,baby('#6fb7c9'),babyS('#6fb7c9'),null],
    [112,482,0,baby('#ff9f68'),babyS('#ff9f68'),null],
  ];
  svg.innerHTML=bg('#1d2350','#24453c',205)
   +Array.from({length:26},(_,i)=>`<circle class="star" cx="${(i*83)%560-80}" cy="${(i*47)%190-(i%3)*70}" r="${1.4+i%3*.7}" fill="#fff6d0" style="animation-delay:${-(i%7)*.6}s"/>`).join('')
   +`<circle cx="318" cy="62" r="34" fill="#ffe9a8"/><circle cx="334" cy="52" r="30" fill="#1d2350"/>`
   +`<path d="M-400 215 Q-40 160 140 200 Q300 170 800 212 L800 230 L-400 230Z" fill="#1d3a35"/>`
   +`<g transform="translate(80 210)"><path d="M-62 26 Q-60 -66 0 -70 Q60 -66 62 26Z" fill="#3a3357"/><path d="M-40 26 Q-38 -42 0 -44 Q38 -42 40 26Z" fill="#14122a"/><g class="slp"><g transform="translate(0 2) scale(.85)">${monsterS}</g></g>${zzz(16,-30,.6)}</g>`
   +`<rect class="dusk${slow?'':' off'}" x="-2000" y="-2000" width="4400" height="6000" fill="#ffb27a" fill-opacity=".45" pointer-events="none"/>`
   +A.map(([x,y,rt],i)=>`<g class="nd" transform="translate(${slow?(rt?520:-120):x} ${y})"></g>`).join('')
   // Bippos säng
   +`<g transform="translate(200 424)"><rect x="-58" y="-72" width="116" height="80" rx="16" fill="#8a5a35"/><rect x="-46" y="-52" width="92" height="50" rx="14" fill="#fff"/><g class="bedbot${slow?'':' off'}"><g transform="translate(0 -2) scale(.86)">${robotBed}</g></g>
<path d="M-60 12 Q0 -4 60 12 V66 H-60Z" fill="#5a6fd0"/><path d="M-60 12 Q0 -4 60 12 V24 Q0 8 -60 24Z" fill="#dfe4ff"/><circle cx="-34" cy="42" r="6" fill="#ffe9a8"/><circle cx="2" cy="36" r="6" fill="#ffe9a8"/><circle cx="36" cy="46" r="6" fill="#ffe9a8"/><rect x="-66" y="58" width="132" height="16" rx="7" fill="#8a5a35"/><g class="bz"></g></g>`
   +`<rect data-t="hush" x="-2000" y="-2000" width="4400" height="6000" fill="#fff" opacity="0"/>`;
  panel.innerHTML='<div class="ptitle">God natt!</div><div class="psub">Alla sover. Spelet är slut för idag.</div>';
  const els=[...svg.querySelectorAll('.nd')];
  const lie=i=>{const [,,,,z,zp]=A[i];els[i].innerHTML=`<g class="slp" style="animation-delay:${-i*.7}s">${z}</g>${zp?zzz(zp[0],zp[1],i*.45):''}`};
  const nod=()=>{busy=false;svg.querySelector('.bedbot').classList.add('off');svg.querySelector('.bz').innerHTML=zzz(38,-66)};
  if(!slow){A.forEach((_,i)=>lie(i));nod();return}
  busy=true;sfx.yawn();later(60,()=>svg.querySelector('.dusk').classList.add('off'));
  A.forEach(([x,y,rt,up],i)=>{
    // figurerna är ritade åt olika håll: vänd dem så att de går framåt
    els[i].innerHTML=`<g class="nwalk">${rt&&i>5?`<g transform="scale(-1 1)">${up}</g>`:up}</g>`;
    later(300+i*420,()=>tween(els[i],[rt?520:-120,y],[x,y],2600,0,()=>{lie(i);if(i%3===0)sfx.snore()}));
  });
  later(6300,()=>say(T.sleepNow,()=>{sfx.snore();nod()}));
},tap(){if(robo.classList.contains('talk'))return;sfx.snore();say(T.sleepTap)}};
