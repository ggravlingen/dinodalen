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
},win(){
  // Belöning: mamma dino kommer, bebisarna hoppar ur skalen och tågar efter henne på rad.
  const n=this.els.length,gap=Math.min(36,200/Math.max(1,n-1)),y=262;
  const from=this.els.map(e=>e.getAttribute('transform').match(/translate\(([-\d.]+) ([-\d.]+)\)/).slice(1).map(Number));
  svg.insertAdjacentHTML('beforeend',`<g class="win" pointer-events="none"><g class="mum" transform="translate(-120 ${y})">${dino({s:1.15,c:'#5cb85c'})}</g>${from.map((p,i)=>`<g class="kid" opacity="0">${baby(COLS[i%6])}</g>`).join('')}</g>`);
  const w=svg.lastElementChild,mum=w.querySelector('.mum'),kids=[...w.querySelectorAll('.kid')];
  const put=(el,x,y,t,h=7)=>el.setAttribute('transform',`translate(${x.toFixed(1)} ${(y-h*Math.abs(Math.sin(t*7))).toFixed(1)}) rotate(${(5*Math.sin(t*7)).toFixed(1)})`);
  const slot=(mx,i)=>mx-78-i*gap,line=(mx,t)=>{put(mum,mx,y,t,5);kids.forEach((k,i)=>put(k,slot(mx,i),y+31,t+i*.35))};
  const walk=(a,b,t,then)=>anim(t,(p,s)=>line(a+(b-a)*p,s),then);
  const round=()=>later(2200,()=>{sfx.giggle();walk(-60,480+n*gap,6000,round)});
  later(300,()=>anim(1500,(p,s)=>put(mum,-120+(300+120)*p,y,s,5),()=>{
    const each=Math.min(220,1500/n),tot=each*(n-1)+650;let out=0;
    anim(tot,(p,s)=>{
      put(mum,300,y,0);
      kids.forEach((k,i)=>{
        const q=(s*1000-i*each)/650;if(q<=0)return;
        if(out<=i){out=i+1;k.setAttribute('opacity',1);sfx.pop();const e=this.els[i];e.querySelector('.in').innerHTML=shell;e.querySelector('.lbl').textContent=''}
        const r=Math.min(1,q),x=slot(300,i);
        k.setAttribute('transform',`translate(${(from[i][0]+(x-from[i][0])*r).toFixed(1)} ${(from[i][1]-12+(y+31-from[i][1]+12)*r-60*Math.sin(Math.PI*r)).toFixed(1)})`);
      });
    },()=>{sfx.giggle();walk(300,480+n*gap,3200,round)});
  }));
}};
