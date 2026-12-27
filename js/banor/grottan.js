scenes.cave={start(){
  this.c=0;const N=this.N=pick('cave');
  this.f=grid(4,3,50,100,130,95).slice(0,N).map(([x,y])=>({x:x+rand(-10,10),y:y+rand(-8,8)}));
  svg.innerHTML=bg('#1d1b33','#2f2a4a',390)
   +`<path d="M-400 -400 H800 V600 H-400Z M20 520 Q0 120 120 40 Q200 0 280 40 Q400 120 380 520Z" fill="#3a3357" fill-rule="evenodd"/>`
   +`<path d="M100 48 l12 40 l10 -36 M170 22 l8 50 l10 -48 M240 26 l10 34 l8 -30 M300 60 l6 30 l10 -26" fill="#3a3357"/>`
   +`<g pointer-events="none"><path d="M150 18 V40 M250 18 V40" stroke="#8a6a4a" stroke-width="3"/><rect x="122" y="38" width="156" height="44" rx="8" fill="#c8935a" stroke="#6b4226" stroke-width="3"/><text x="200" y="57" text-anchor="middle" style="font:800 15px 'Baloo 2',sans-serif;fill:#4a2c17">Patriks hemliga</text><text x="200" y="75" text-anchor="middle" style="font:800 15px 'Baloo 2',sans-serif;fill:#4a2c17">monstergrotta</text></g>`
   +`<g data-t="sleepy" transform="translate(196 420)"><g class="in"><ellipse cx="0" cy="44" rx="90" ry="12" fill="#14122a"/>${dino({s:1.15,c:'#9b8fd9',a:'#f6bd60',sleep:true})}</g></g>`
   +`<text class="zz" x="240" y="360">z</text><text class="zz" x="250" y="345" style="animation-delay:1s">Z</text><text class="zz" x="262" y="330" style="animation-delay:2s">z</text>`
   +`<defs><clipPath id="monclip"><rect x="-70" y="-140" width="140" height="170"/></clipPath></defs>`
   +[[48,452],[352,452]].map(([x,y],j)=>`<g data-t="mon" data-i="${j}" transform="translate(${x} ${y})"><g clip-path="url(#monclip)"><g class="mon"><g transform="translate(0 30)${j?' scale(-1 1)':''}">${monster}</g></g></g><path d="M-52 34 Q-50 -6 -20 -12 Q4 -22 26 -8 Q52 0 54 34Z" fill="#2a2544"/><path d="M-30 -6 Q-10 -14 8 -10" stroke="#4a4370" stroke-width="5" fill="none" stroke-linecap="round"/></g>`).join('')
   +`<g id="ffs">${this.f.map((p,i)=>`<g data-t="ff" data-i="${i}" transform="translate(${p.x} ${p.y})"><g class="in ff"><circle r="28" fill="#fff" opacity=".001"/>${ffP}</g></g>`).join('')}</g>`;
  this.els=[...svg.querySelectorAll('[data-t=ff]')];
  showTarget(ffIcon,N,0);
  again=()=>say(T.caveIntro);again();
  this.peek(rand(2500,4500));
  const g=gen;const loop=now=>{if(g!==gen)return;const t=now/1000;this.f.forEach((p,i)=>this.els[i].setAttribute('transform',`translate(${(p.x+12*Math.sin(t*.7+i)).toFixed(1)} ${(p.y+10*Math.cos(t*.9+i*2)).toFixed(1)})`));requestAnimationFrame(loop)};requestAnimationFrame(loop);
},tap(t,i,el){
  if(t==='sleepy'){sfx.snore();pop(el);say(T.shh);return}
  if(t==='mon'){const m=el.querySelector('.mon');if(m.classList.contains('up')){sfx.giggle();m.classList.remove('up')}return}
  if(t!=='ff')return;const g=el.querySelector('.ff');if(g.classList.contains('on'))return;
  g.classList.add('on');pop(el);sfx.bell(this.c*2);const c=++this.c;showTarget(ffIcon,this.N,c);
  if(c<this.N){say(sv(c));return}
  busy=true;say(sv(c),()=>celebrate(T.caveDone(this.N),'cave'));
},peek(ms){
  // Monstret tittar fram bakom en av stenarna en stund, gömmer sig och kommer tillbaka senare.
  later(ms,()=>{const ms2=[...svg.querySelectorAll('.mon')];if(!ms2.length)return;
    const m=ms2[rand(0,ms2.length-1)];m.classList.add('up');
    later(2600,()=>{m.classList.remove('up');this.peek(rand(4000,8000))})});
},win(){
  // Belöning: båda monstren kommer fram och dansar disko medan dinon sover vidare.
  svg.querySelectorAll('.mon').forEach(m=>m.setAttribute('visibility','hidden'));
  $('#ffs').classList.add('disco');
  svg.querySelector('[data-t=sleepy]').insertAdjacentHTML('beforebegin',`<g pointer-events="none">${[['#ff8fab',110],['#7bdff2',200],['#ffd166',290]].map(([c,x],i)=>`<g transform="translate(${x} 70)"><path class="beam" style="animation-delay:${-i*.9}s" d="M0 0 L-62 420 H62Z" fill="${c}" opacity=".16"/></g>`).join('')}</g>`);
  const feet='<ellipse cx="-11" cy="30" rx="11" ry="6" fill="#5fb39b"/><ellipse cx="11" cy="30" rx="11" ry="6" fill="#5fb39b"/><path d="M-24 -2 q-12 -10 -10 -22" stroke="#7fd1b9" stroke-width="8" fill="none" stroke-linecap="round"/>';
  svg.insertAdjacentHTML('beforeend',`<g class="win" pointer-events="none">${['<g class="disko">'+feet+monster+'</g>'].join('').repeat(2)}</g>`);
  const m=[...svg.lastElementChild.children];
  const groove=()=>{sfx.groove();later(2000,()=>sfx.groove());later(9000,groove)};
  sfx.giggle();later(700,groove);
  anim(36e5,(p,s)=>m.forEach((e,j)=>{
    const d=j?-1:1,k=ease(Math.min(1,s/1.1)),t=s*Math.PI*2;
    // två steg åt sidan, hopp i takt och ett varv runt då och då
    const turn=s%8>6.8?Math.cos((s%8-6.8)/1.2*Math.PI*2):1;
    const x=(j?352:48)+d*(14*k+12*Math.sin(t/2)),y=450-26*k-16*Math.abs(Math.sin(t))*k;
    e.setAttribute('transform',`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(9*Math.sin(t/2)*d).toFixed(1)}) scale(${(1.2*d*(Math.abs(turn)<.08?.08:turn)).toFixed(2)} 1.2)`);
  }));
}};
