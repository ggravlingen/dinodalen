/* Bokstavståget: stava ett ord med en bokstav i varje vagn, och räkna sedan bokstäverna.
   Nytt ord: w = stavning (3–4 bokstäver för Lillen, 5–8 för Stora), p = bild i rutan -40..40.
   u behövs bara om Alma uttalar ordet fel. Spela sedan in replikerna (se README). */
const WORDS={
  L:[
    {w:'SOL',p:`<g stroke="#ffb703" stroke-width="6" stroke-linecap="round">${Array.from({length:8},(_,i)=>`<path d="M0 -29 V-37" transform="rotate(${i*45})"/>`).join('')}</g><circle r="22" fill="#ffd166"/><circle cx="-7" cy="-4" r="2.6" fill="#7a4a10"/><circle cx="7" cy="-4" r="2.6" fill="#7a4a10"/><path d="M-8 5 Q0 13 8 5" stroke="#7a4a10" stroke-width="2.6" fill="none" stroke-linecap="round"/>`},
    {w:'BIL',p:`<path d="M-20 -4 L-12 -22 H12 L23 -4Z" fill="#a9d6f5" stroke="#c1121f" stroke-width="5" stroke-linejoin="round"/><path d="M0 -22 V-4" stroke="#c1121f" stroke-width="4"/><rect x="-38" y="-5" width="76" height="22" rx="9" fill="#e63946"/><circle cx="34" cy="3" r="4" fill="#fff3b0"/><g fill="#333" stroke="#ddd" stroke-width="4"><circle cx="-20" cy="18" r="9"/><circle cx="20" cy="18" r="9"/></g>`},
    {w:'BOK',p:`<path d="M-38 -22 Q-18 -30 0 -20 Q18 -30 38 -22 V24 Q18 16 0 26 Q-18 16 -38 24Z" fill="#3a86ff"/><path d="M-33 -22 Q-16 -28 0 -18 V20 Q-16 12 -33 18Z M33 -22 Q16 -28 0 -18 V20 Q16 12 33 18Z" fill="#fffdf5"/><path d="M0 -18 V20" stroke="#c9b79c" stroke-width="2"/><path d="M-27 -13 q11 -3 20 2 M-27 -4 q11 -3 20 2 M-27 5 q11 -3 20 2 M27 -13 q-11 -3 -20 2 M27 -4 q-11 -3 -20 2 M27 5 q-11 -3 -20 2" stroke="#9a94a3" stroke-width="2.4" fill="none" stroke-linecap="round"/>`},
    {w:'HUS',p:`<rect x="14" y="-34" width="9" height="20" fill="#7a5233"/><rect x="-27" y="-8" width="54" height="40" fill="#f6bd60"/><path d="M-36 -6 L0 -36 L36 -6Z" fill="#b5543c"/><rect x="-6" y="8" width="14" height="24" rx="2" fill="#7a5233"/><rect x="-22" y="4" width="12" height="12" fill="#a9d6f5" stroke="#fff" stroke-width="2"/><rect x="12" y="4" width="12" height="12" fill="#a9d6f5" stroke="#fff" stroke-width="2"/>`},
    {w:'TÅG',p:`<path d="M-39 24 H39" stroke="#6b4226" stroke-width="4"/><path d="M-36 14 V-2 Q-34 -20 -14 -20 H36 V14Z" fill="#2a9d8f"/><path d="M-36 3 H36 V9 H-36Z" fill="#ffd166"/><g fill="#d6f0ff"><path d="M-30 -4 Q-28 -14 -16 -14 V-4Z"/><rect x="-10" y="-14" width="12" height="10" rx="2"/><rect x="7" y="-14" width="12" height="10" rx="2"/><rect x="24" y="-14" width="8" height="10" rx="2"/></g><g fill="#333"><circle cx="-22" cy="16" r="6"/><circle cx="-6" cy="16" r="6"/><circle cx="12" cy="16" r="6"/><circle cx="27" cy="16" r="6"/></g>`},
    {w:'KATT',p:`<path d="M-26 -8 L-25 -34 L-8 -22Z M26 -8 L25 -34 L8 -22Z" fill="#f4a261"/><path d="M-22 -16 L-21 -27 L-13 -21Z M22 -16 L21 -27 L13 -21Z" fill="#ffc2b4"/><ellipse cy="4" rx="30" ry="27" fill="#f4a261"/><path d="M0 -23 V-13 M-9 -21 L-7 -12 M9 -21 L7 -12" stroke="#c9713a" stroke-width="4" stroke-linecap="round"/><ellipse cx="-11" cy="0" rx="5" ry="6.5" fill="#fff"/><ellipse cx="11" cy="0" rx="5" ry="6.5" fill="#fff"/><ellipse cx="-11" cy="0" rx="2.4" ry="5.5" fill="#222"/><ellipse cx="11" cy="0" rx="2.4" ry="5.5" fill="#222"/><path d="M-4 9 H4 L0 13Z" fill="#e76f51"/><path d="M0 13 Q-5 20 -9 15 M0 13 Q5 20 9 15 M-17 11 L-37 7 M-17 15 L-36 18 M17 11 L37 7 M17 15 L36 18" stroke="#5e3a20" stroke-width="2" fill="none" stroke-linecap="round"/>`},
    {w:'HUND',p:`<ellipse cy="0" rx="25" ry="28" fill="#c08552"/><path d="M-20 -22 Q-40 -20 -36 14 Q-22 14 -20 -8Z M20 -22 Q40 -20 36 14 Q22 14 20 -8Z" fill="#7a4a2c"/><ellipse cy="13" rx="16" ry="13" fill="#f3dfc1"/><circle cx="-9" cy="-7" r="4" fill="#222"/><circle cx="9" cy="-7" r="4" fill="#222"/><ellipse cy="6" rx="7" ry="5" fill="#222"/><path d="M-6 18 Q0 22 6 18 V27 Q0 35 -6 27Z" fill="#ff8fa3"/><path d="M0 11 V17 M-9 16 Q-4 21 0 17 Q4 21 9 16" stroke="#222" stroke-width="2.2" fill="none" stroke-linecap="round"/>`},
    {w:'BOLL',p:`<g transform="rotate(18)"><circle r="31" fill="#fff"/><path d="M0 -31 Q-62 0 0 31 A31 31 0 0 1 0 -31Z" fill="#e63946"/><path d="M0 -31 Q-30 0 0 31 Q-8 0 0 -31Z" fill="#ffbe0b"/><path d="M0 -31 Q36 0 0 31 Q10 0 0 -31Z" fill="#3a86ff"/><path d="M0 -31 A31 31 0 0 1 0 31 Q46 0 0 -31Z" fill="#43aa58"/><ellipse cy="-28" rx="6" ry="3.5" fill="#fff"/></g><circle r="31" fill="none" stroke="#24323a" stroke-width="2"/><ellipse cx="-13" cy="-15" rx="7" ry="4" fill="#fff" opacity=".6" transform="rotate(-40 -13 -15)"/>`},
    {w:'BUSS',p:`<rect x="-39" y="-25" width="78" height="42" rx="8" fill="#ffbe0b"/><g fill="#d6f0ff"><rect x="-34" y="-18" width="14" height="15" rx="2"/><rect x="-16" y="-18" width="14" height="15" rx="2"/><rect x="2" y="-18" width="14" height="15" rx="2"/><rect x="21" y="-18" width="13" height="30" rx="2"/></g><path d="M-39 4 H18" stroke="#e76f51" stroke-width="4"/><g fill="#333" stroke="#ddd" stroke-width="3.5"><circle cx="-21" cy="18" r="8"/><circle cx="14" cy="18" r="8"/></g>`},
    {w:'FISK',p:`<path d="M14 0 L38 -20 Q32 0 38 20Z" fill="#e76f51"/><path d="M-10 -17 Q4 -34 14 -14Z" fill="#e76f51"/><ellipse cx="-8" rx="29" ry="20" fill="#f4a261"/><path d="M-14 -17 Q-6 0 -14 17" stroke="#e76f51" stroke-width="3" fill="none"/><path d="M0 -8 q5 4 0 9 M9 -5 q5 4 0 9 M0 5 q5 4 0 9" stroke="#e76f51" stroke-width="2.4" fill="none"/><circle cx="-23" cy="-5" r="5.5" fill="#fff"/><circle cx="-24" cy="-5" r="2.8" fill="#222"/><path d="M-35 6 q5 4 9 1" stroke="#7a3a1c" stroke-width="2.4" fill="none" stroke-linecap="round"/>`},
  ],
  S:[
    {w:'GLASS',p:`<path d="M-17 2 H17 L0 38Z" fill="#d9a05b"/><path d="M-11 13 L6 2 M-6 25 L14 8 M11 13 L-6 2 M6 25 L-14 8" stroke="#a8713a" stroke-width="2"/><circle cx="-10" cy="-6" r="13" fill="#ff8fa3"/><circle cx="10" cy="-6" r="13" fill="#7a4a2c"/><circle cx="0" cy="-22" r="13" fill="#fff4dc"/><circle cx="0" cy="-36" r="4.5" fill="#e63946"/>`},
    {w:'BANAN',p:`<path d="M-30 -20 Q-22 22 28 20 L33 13 Q-4 10 -20 -26Z" fill="#ffd60a" stroke="#d9a500" stroke-width="2.5" stroke-linejoin="round"/><path d="M-26 -21 Q-14 14 29 16" stroke="#d9a500" stroke-width="2" fill="none"/><path d="M-31 -19 L-32 -31 L-24 -32 L-19 -25Z" fill="#7a5a10"/><path d="M27 21 L35 19 L34 12Z" fill="#5e4510"/>`},
    {w:'ÄPPLE',p:`<path d="M0 -13 Q-12 -22 -24 -13 Q-38 0 -25 22 Q-13 38 0 30 Q13 38 25 22 Q38 0 24 -13 Q12 -22 0 -13Z" fill="#e63946"/><ellipse cx="-15" cy="0" rx="5" ry="9" fill="#fff" opacity=".45" transform="rotate(20 -15 0)"/><path d="M0 -12 Q0 -26 7 -33" stroke="#6b4226" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M5 -22 Q18 -38 32 -27 Q21 -14 5 -22Z" fill="#5aa64a"/>`},
    {w:'RAKET',u:'rakét',p:`<path d="M-9 20 Q0 48 9 20Z" fill="#ffbe0b"/><path d="M-5 20 Q0 36 5 20Z" fill="#e63946"/><path d="M-13 2 L-27 24 L-10 20Z M13 2 L27 24 L10 20Z" fill="#3a86ff"/><path d="M0 -39 Q18 -20 12 21 H-12 Q-18 -20 0 -39Z" fill="#eef3f7" stroke="#9fb0bd" stroke-width="2"/><path d="M0 -39 Q10 -28 13 -16 H-13 Q-10 -28 0 -39Z" fill="#e63946"/><circle cy="-3" r="7" fill="#a9d6f5" stroke="#5c6f7b" stroke-width="3"/>`},
    {w:'CYKEL',p:`<g fill="none" stroke="#333" stroke-width="4"><circle cx="-23" cy="12" r="15"/><circle cx="23" cy="12" r="15"/></g><path d="M-23 12 L-9 -12 H14 L-1 12Z M-13 -20 L-1 12 M23 12 L12 -22 H22" stroke="#e63946" stroke-width="4.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-21 -21 H-6" stroke="#333" stroke-width="6" stroke-linecap="round"/><circle cx="-1" cy="12" r="4.5" fill="#333"/>`},
    {w:'BLOMMA',p:`<path d="M0 0 V38" stroke="#3f8f46" stroke-width="5"/><path d="M0 28 Q-20 26 -23 11 Q-4 11 0 28Z M0 34 Q19 32 22 18 Q4 17 0 34Z" fill="#5aa64a"/><g fill="#ff8fa3">${[0,1,2,3,4,5].map(i=>`<ellipse cx="0" cy="-26" rx="8.5" ry="12" transform="rotate(${i*60} 0 -11)"/>`).join('')}</g><circle cy="-11" r="9" fill="#ffd166"/>`},
    {w:'FJÄRIL',p:`<path d="M0 -4 Q-14 -36 -35 -24 Q-42 0 0 4Z M0 -4 Q14 -36 35 -24 Q42 0 0 4Z" fill="#b79ced"/><path d="M0 2 Q-32 4 -27 24 Q-12 34 0 8Z M0 2 Q32 4 27 24 Q12 34 0 8Z" fill="#ff9f68"/><g fill="#fff" opacity=".8"><circle cx="-24" cy="-14" r="5"/><circle cx="24" cy="-14" r="5"/><circle cx="-17" cy="17" r="4"/><circle cx="17" cy="17" r="4"/></g><path d="M-1 -14 Q-4 -30 -12 -33 M1 -14 Q4 -30 12 -33" stroke="#3a3357" stroke-width="2.5" fill="none" stroke-linecap="round"/><ellipse cy="3" rx="4" ry="19" fill="#3a3357"/>`},
    {w:'TRAKTOR',p:`<rect x="20" y="-26" width="5" height="20" fill="#555"/><path d="M-22 -4 V-30 H6 V-4" fill="#d6f0ff" stroke="#2e8b3e" stroke-width="5"/><path d="M-28 -6 H34 V14 H-28Z" fill="#43aa58"/><g fill="#333"><circle cx="-14" cy="14" r="19"/><circle cx="26" cy="21" r="12"/></g><circle cx="-14" cy="14" r="9" fill="#ffd166"/><circle cx="26" cy="21" r="5" fill="#ffd166"/>`},
    {w:'PARAPLY',p:`<path d="M0 -30 V26 Q0 36 9 35 Q15 33 14 26" stroke="#6b4226" stroke-width="4.5" fill="none" stroke-linecap="round"/><path d="M-37 4 Q-32 -31 0 -31 Q32 -31 37 4 Q25 -5 13 4 Q0 -5 -13 4 Q-25 -5 -37 4Z" fill="#3a86ff"/><path d="M-13 4 Q-12 -18 0 -31 Q12 -18 13 4 Q0 -5 -13 4Z" fill="#ffd166"/><path d="M0 -31 V-37" stroke="#6b4226" stroke-width="4" stroke-linecap="round"/>`},
    {w:'JULAFTON',p:`<rect x="-5" y="26" width="10" height="12" fill="#7a5233"/><path d="M0 -32 L16 -12 H10 L23 8 H15 L30 28 H-30 L-15 8 H-23 L-10 -12 H-16Z" fill="#2e8b3e"/><path d="M-10 -8 Q2 -2 12 -11 M-17 11 Q2 20 19 9" stroke="#ffd166" stroke-width="2.5" fill="none"/><circle cx="-5" cy="1" r="4" fill="#e63946"/><circle cx="9" cy="4" r="4" fill="#3a86ff"/><circle cx="-13" cy="22" r="4" fill="#ffbe0b"/><circle cx="3" cy="22" r="4" fill="#e63946"/><circle cx="18" cy="21" r="4" fill="#b79ced"/><path d="M0 -41 L3 -34 L10 -33 L5 -28 L6 -21 L0 -25 L-6 -21 L-5 -28 L-10 -33 L-3 -34Z" fill="#ffd166"/>`},
  ],
};
const wordSay=o=>o.u||o.w.toLowerCase();
const trainPhrases=()=>[...Object.values(LETTERS).flatMap(l=>[T.trainLetter(l),T.trainNext(l)]),...[...WORDS.L,...WORDS.S].flatMap(o=>[T.trainIntro(wordSay(o)),T.trainWord(wordSay(o)),T.trainDone(wordSay(o),o.w.length)])];
const wordIcon=o=>`<svg viewBox="-42 -42 84 84" aria-hidden="true">${o.p}</svg>`;
const wheel=(x,r)=>`<g transform="translate(${x} 0)"><g class="whl"><circle r="${r}" fill="#4a4e57"/><circle r="${r*.55}" fill="#c9cdd4"/><path d="M${-r*.55} 0 H${r*.55} M0 ${-r*.55} V${r*.55}" stroke="#4a4e57" stroke-width="2"/></g></g>`;
/* loket pekar åt vänster, så att ordets första bokstav hamnar i vagnen närmast. Golvet (rälsen) är y=0. */
const loco=`${[0,.8,1.6].map(d=>`<circle class="smoke" cx="19" cy="-70" r="8" fill="#fff" style="animation-delay:${d}s"/>`).join('')}
<path d="M13 -42 L10 -64 H28 L25 -42Z" fill="#3d4b5c"/><rect x="46" y="-84" width="34" height="50" fill="#fff4dc"/><g transform="translate(69 -50) scale(.46)">${dino({flip:true})}</g>
<path d="M44 -38 H82 V-12 H44Z" fill="#c1121f"/><path d="M46 -38 V-86 M80 -38 V-86" stroke="#c1121f" stroke-width="5"/><rect x="38" y="-94" width="48" height="9" rx="4" fill="#3d4b5c"/>
<rect x="6" y="-44" width="42" height="32" rx="10" fill="#e63946"/><path d="M34 -44 V-12" stroke="#ffd166" stroke-width="4"/><circle cx="7" cy="-30" r="5" fill="#fff3b0"/><path d="M8 -12 L-3 -2 H14Z" fill="#3d4b5c"/>
<g transform="translate(0 -8)">${wheel(20,8)}${wheel(39,8)}</g><g transform="translate(0 -11)">${wheel(65,11)}</g>`;
const trainBag={L:[],S:[]};let trainLast=null;
function nextWord(m){
  // alla ord kommer en gång innan något upprepas, och aldrig samma två gånger i rad
  if(!trainBag[m].length){trainBag[m]=shuffle([...WORDS[m]]);if(trainBag[m].at(-1)===trainLast)trainBag[m].reverse()}
  return trainLast=trainBag[m].pop();
}
scenes.train={start(){
  const o=this.o=nextWord(S.mode),w=this.w=o.w,n=w.length;this.k=0;this.see=S.mode==='L';
  const cw=this.cw=Math.min(58,306/n),x0=(400-86-n*cw)/2,by=284;
  this.pos=k=>[x0+86+(k+.5)*cw,by-30];this.fs=Math.min(40,cw*.95);
  const rows=n>4?2:1,per=Math.ceil(n/rows);
  // blanda, men aldrig så att bokstäverna redan ligger i rätt ordning
  let ord;do ord=shuffle([...w].map((_,i)=>i));while(ord.map(i=>w[i]).join('')===w);
  this.at=ord.map((_,j)=>{const r=Math.floor(j/per),c=j%per,m=r?n-per:per;return [200+(c-(m-1)/2)*84,rows===1?394:360+r*84]});
  svg.innerHTML=bg('#cdeefc','#a9d98a',250)+cloud(60,60,.7)+cloud(345,95,.6)
   +`<path d="M-400 252 Q-80 190 110 236 Q290 186 800 252Z" fill="#8fc974"/>`+fern(14,262,.4,'#5aa64a')+fern(388,260,.45,'#5aa64a')
   +`<g pointer-events="none"><rect x="-300" y="${by+4}" width="1000" height="14" fill="#c9b79c"/>${Array.from({length:40},(_,i)=>`<rect x="${-300+i*25}" y="${by+2}" width="12" height="12" rx="2" fill="#7a5233"/>`).join('')}<rect x="-300" y="${by}" width="1000" height="4" fill="#6d7480"/></g>`
   +`<g transform="translate(200 92)"><rect x="-58" y="-62" width="116" height="116" rx="22" fill="#fffdf5" stroke="#2d6a4f" stroke-width="5"/><g data-t="pic"><rect x="-55" y="-58" width="110" height="110" fill="#fff" opacity=".001"/><g class="in"><g transform="translate(0 -4) scale(1.2)">${o.p}</g></g></g></g>`
   +`<g id="train"><g transform="translate(${x0} ${by})">${loco}</g>`
   +[...w].map((c,k)=>{const [x,y]=this.pos(k),h=cw/2-1.5;return `<g class="wag" transform="translate(${x} ${y})"><path d="M${-h-4} 17 H${h}" stroke="#3d4b5c" stroke-width="4"/><g class="in"><rect x="${-h}" y="-24" width="${2*h}" height="44" rx="6" fill="${COLS[k%6]}"/><rect x="${-h+3}" y="-21" width="${2*h-6}" height="38" rx="4" fill="#fffdf5"/><text class="ltr${this.see?' dim':' no'}" y="${this.fs*.35-2}" style="font-size:${this.fs}px">${c}</text></g><g transform="translate(0 23)">${wheel(-h*.55,7)}${wheel(h*.55,7)}</g><text class="lbl" y="-32"></text></g>`}).join('')+`</g>`
   +ord.map((i,j)=>`<g data-t="ltr" data-i="${i}" data-c="${w[i]}" transform="translate(${this.at[j]})"><g class="in"><rect x="-38" y="-38" width="76" height="76" rx="18" fill="#d9a03a"/><rect x="-38" y="-38" width="76" height="70" rx="18" fill="#ffd166"/><text class="ltr" y="14" style="font-size:52px">${w[i]}</text></g></g>`).join('');
  this.els=[...svg.querySelectorAll('.wag')];this.tr=svg.querySelector('#train');this.show();
  this.tr.classList.add('go');sfx.choo();tween(this.tr,[430,0],[0,0],1100,0,()=>this.tr.classList.remove('go'));
  again=()=>say(this.k<n?T.trainIntro(wordSay(o)):T.trainAsk);again();
},show(){
  // bilden och bokstäverna som är klara
  panel.innerHTML=`<div class="tgt">${wordIcon(this.o)}<b class="wrd">${[...this.w].map((c,i)=>`<i${i<this.k?' class="on"':''}>${i<this.k?c:''}</i>`).join('')}</b></div>`;
},tap(t,i,el){
  if(t==='pic'){pop(el);sfx.pop();if(this.k<this.w.length)say(T.trainWord(wordSay(this.o)));return}
  if(t!=='ltr'||el.dataset.done||this.k>=this.w.length)return;
  const want=this.w[this.k],g=el.querySelector('.in');
  if(el.dataset.c!==want){
    sfx.boop();g.classList.add('shake');later(800,()=>g.classList.remove('shake'));
    const lt=this.els[this.k].querySelector('.ltr');lt.classList.remove('no');lt.classList.add('dim');
    [...svg.querySelectorAll('[data-t=ltr]')].find(e=>!e.dataset.done&&e.dataset.c===want).querySelector('.in').classList.add('hint');
    say(T.trainNext(LETTERS[want]));return}
  el.dataset.done=1;svg.querySelectorAll('[data-t=ltr] .in').forEach(e=>e.classList.remove('hint','shake'));
  const k=this.k++,j=[...svg.querySelectorAll('[data-t=ltr]')].indexOf(el),wag=this.els[k];
  sfx.pop();tween(el,[...this.at[j],1],[...this.pos(k),this.fs/52],380,40,()=>{
    el.style.display='none';wag.querySelector('.ltr').classList.remove('dim','no');pop(wag);sfx.clack()});
  this.show();
  if(this.k<this.w.length){say(T.trainLetter(LETTERS[want]));return}
  busy=true;
  const n=this.w.length,ask=()=>{busy=false;choices(n,2,()=>this.leave(),()=>countTogether(this.els,ask))};
  say(T.trainLetter(LETTERS[want]),()=>later(250,()=>say(T.trainWord(wordSay(this.o)),()=>say(T.trainAsk,ask))));
},leave(){
  celebrate(T.trainDone(wordSay(this.o),this.w.length),'train');
},win(){
  // tåget tutar, kör iväg med ordet och kommer tillbaka från andra hållet
  const tr=this.tr;later(500,()=>sfx.toot());
  later(2600,()=>{tr.classList.add('go');sfx.choo();tween(tr,[0,0],[-460,0],2200,0,()=>tween(tr,[460,0],[0,0],2200,0,()=>tr.classList.remove('go')))});
}};
