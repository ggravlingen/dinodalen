scenes.nest={start(){
  const n=this.n=pick('nest');this.k=0;this.els=[];
  const rows=n>5?2:1,per=Math.ceil(n/rows);const pos=[];
  for(let i=0;i<n;i++){const r=Math.floor(i/per),j=i%per,c=r<rows-1?per:n-per*(rows-1);pos.push([200+(j-(c-1)/2)*66,rows===2?(r?392:312):360])}
  svg.innerHTML=bg('#bfe7f2','#e9c46a',230)+sun(60,70)+cloud(300,60,.9)+cloud(180,120,.5)
   +`<path d="M-400 230 Q0 190 200 225 Q330 200 800 232Z" fill="#d4ad54"/>`+fern(30,250,.7)+fern(370,245,.8)
   +`<ellipse cx="200" cy="420" rx="188" ry="68" fill="#8a5a35"/><ellipse cx="200" cy="405" rx="160" ry="42" fill="#5e3a20"/>`
   +pos.map((p,i)=>`<g data-t="egg" data-i="${i}" transform="translate(${p[0]} ${p[1]})"><g class="in hint">${egg(i)}</g><text class="lbl" y="-44"></text></g>`).join('')
   +`<path d="M14 440 Q200 520 386 440 Q380 492 200 492 Q20 492 14 440Z" fill="#8a5a35" pointer-events="none"/><path d="M40 455 l40 18 M120 478 l40 -10 M220 480 l50 6 M300 470 l40 -16" stroke="#6b4226" stroke-width="5" stroke-linecap="round" pointer-events="none"/>`;
  this.els=[...svg.querySelectorAll('[data-t=egg]')];
  showCount(eggIcon,0);
  again=()=>say(T.nestIntro);again();
},tap(t,i,el){
  if(t!=='egg'||el.dataset.done)return;el.dataset.done=1;const k=++this.k;
  const g=el.querySelector('.in');g.innerHTML=`<g transform="translate(0 -12)">${baby(COLS[i%6])}</g>${shell}`;pop(el);
  el.querySelector('.lbl').textContent=k;sfx.crack();showCount(babyIcon,k);
  if(k<this.n){say(sv(k));return}
  busy=true;
  const ask=()=>{busy=false;choices(this.n,1,()=>celebrate(T.nestRight(this.n),'nest'),()=>countTogether(this.els,ask))};
  say(sv(k),()=>say(T.nestAsk,ask));
}};
