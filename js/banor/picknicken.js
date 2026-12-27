/* Picknicken: dela bladen lika mellan 2–3 dinosaurier */
scenes.share={start(){
  const k=this.per=pick('share'),d=this.d=S.mode==='L'?2:rand(2,3),n=this.n=d*k;
  this.has=Array(d).fill(0);this.left=n;
  const xs=d===2?[110,290]:[70,200,330],cols=['#7bc96f','#f28482','#b79ced'],acc=['#f4a261','#6fb7c9','#f6bd60'];this.xs=xs;
  const pile=i=>[200+((i%6)-2.5)*26,i<6?432:458];this.pile=pile;
  svg.innerHTML=bg('#cdeefc','#8fd17a',250)+sun(340,56)+cloud(90,60,.7)+cloud(240,100,.5)
   +fern(-6,256,.8,'#5aa64a')+fern(406,256,.8,'#5aa64a')
   +`<path d="M24 270 H376 L398 488 H2Z" fill="#e76f51"/><path d="M14 342 H386 M8 414 H392 M112 270 L104 488 M200 270 V488 M288 270 L296 488" stroke="#fff" stroke-width="16" opacity=".35" pointer-events="none"/>`
   +xs.map((x,j)=>`<g data-t="pal" data-i="${j}" transform="translate(${x} 232)"><g class="in hint"><rect x="-62" y="-50" width="112" height="100" fill="#fff" opacity=".001"/>${dino({s:.8,c:cols[j],a:acc[j],flip:x>200})}</g><text class="lbl" y="-48"></text></g>`
     +`<ellipse cx="${x}" cy="338" rx="52" ry="20" fill="#fffaf0" stroke="#d8c49b" stroke-width="3"/>`).join('')
   +`<ellipse cx="200" cy="448" rx="96" ry="34" fill="#a0673e"/><ellipse cx="200" cy="438" rx="84" ry="22" fill="#c08552"/><g id="sl"></g>`;
  $('#sl').innerHTML=Array.from({length:n},(_,i)=>{const p=pile(i);return `<g class="sleaf" transform="translate(${p[0]} ${p[1]})"><g class="in"><circle r="13" fill="#fff" opacity=".001"/><g transform="rotate(${rand(-60,60)}) scale(.8)">${leafP}</g></g></g>`}).join('');
  this.panel();
  again=()=>say(T.shareIntro(d,n));again();
},panel(){showTarget(leafIcon,this.n,this.n-this.left)},
spot(j,m){const c=m%4,r=Math.floor(m/4);return [this.xs[j]+(c-1.5)*22,330+r*20]},
lbl(j){const t=svg.querySelectorAll('[data-t=pal] .lbl')[j];t.textContent=this.has[j]||''},
tap(t,i,el){
  if(t==='pal'){
    if(!this.left){pop(el);return}
    const pl=[...svg.querySelectorAll('#sl .sleaf:not([data-fly])')];const lf=pl[pl.length-1];if(!lf)return;this.left--;
    const m=this.has[i]++,to=this.spot(i,m),fm=lf.getAttribute('transform').match(/translate\(([-\d.]+) ([-\d.]+)\)/);
    lf.setAttribute('class','given');lf.dataset.i=i;lf.dataset.m=m;lf.dataset.fly=1;
    $('#sl').after(lf);tween(lf,[+fm[1],+fm[2],1],[to[0],to[1],.8],500,60,()=>{delete lf.dataset.fly;if(lf.classList.contains('given'))lf.dataset.t='back';sfx.boop()});
    sfx.pop();pop(el);this.lbl(i);this.panel();
    if(this.left){say(sv(this.has[i]));return}
    busy=true;svg.querySelectorAll('[data-t=pal] .in').forEach(g=>g.classList.remove('hint'));
    say(sv(this.has[i]),()=>later(300,()=>this.check()));return;
  }
  if(t==='back'){
    const j=+el.dataset.i;
    // ta det senast givna bladet hos den dinon, så att högen hos dinon packas rätt
    const mine=[...svg.querySelectorAll(`[data-t=back][data-i="${j}"]`)].sort((a,b)=>b.dataset.m-a.dataset.m)[0];
    const fm=mine.getAttribute('transform').match(/translate\(([-\d.]+) ([-\d.]+)\)/),to=this.pile(this.left);
    this.has[j]--;this.left++;mine.removeAttribute('data-t');mine.setAttribute('class','sleaf');mine.dataset.fly=1;$('#sl').appendChild(mine);
    tween(mine,[+fm[1],+fm[2],.8],[to[0],to[1],1],450,40,()=>delete mine.dataset.fly);
    sfx.boop();this.lbl(j);this.panel();
    svg.querySelectorAll('[data-t=pal] .in').forEach(g=>g.classList.add('hint'));
    again=()=>say(T.shareIntro(this.d,this.n));
    if(this.has[j])say(sv(this.has[j]));else hush();
  }
},check(){
  if(this.has.some(h=>h!==this.per)){busy=false;again=()=>say(T.shareUneven);say(T.shareUneven);return}
  svg.querySelectorAll('[data-t=back]').forEach(e=>e.removeAttribute('data-t'));
  const els=[...svg.querySelectorAll('.given')].filter(e=>e.dataset.i==='0').sort((a,b)=>a.dataset.m-b.dataset.m);
  const show=()=>choices(this.per,1,()=>celebrate(T.shareRight(this.per),'share'),()=>countTogether(els,()=>{busy=false;show()}));
  again=()=>say(T.shareAsk);busy=false;say(T.shareAsk);show();
},win(){
  // Belöning: myror marscherar förbi och bär en jättestor jordgubbe. Sist kommer en liten som skyndar sig.
  svg.insertAdjacentHTML('beforeend',`<g class="win" pointer-events="none"><g class="berry">${berry}</g>${[[150,1],[104,1.15],[44,1.15],[14,1.15],[-16,1.15],[-46,1.15],[-150,.75]].map(([x,s])=>`<g class="ant" data-x="${x}" data-s="${s}">${ant}</g>`).join('')}</g>`);
  const w=svg.lastElementChild,ants=[...w.querySelectorAll('.ant')],b=w.querySelector('.berry');w.setAttribute('transform','translate(-900 0)');
  const show=()=>{
    const r=Math.random()<.5?1:-1,y=482;let beat=-1;
    anim(7000,(p,s)=>{
      w.setAttribute('transform',`translate(${(200+r*(-400+800*p)).toFixed(1)} ${y}) scale(${r} 1)`);
      ants.forEach((a,i)=>{
        const late=i===ants.length-1?-26*Math.sin(p*Math.PI*3):0,t=s*(late?17:11)+i;
        a.setAttribute('transform',`translate(${(+a.dataset.x+late).toFixed(1)} ${(-2.5*Math.abs(Math.sin(t))).toFixed(1)}) scale(${a.dataset.s})`);
        a.querySelectorAll('.al').forEach((l,j)=>l.setAttribute('transform',`rotate(${(16*Math.sin(t+j*2.1)).toFixed(0)} ${j*6-6} -9)`));
      });
      b.setAttribute('transform',`translate(0 ${(-66-2.5*Math.abs(Math.sin(s*11))).toFixed(1)}) rotate(${(5*Math.sin(s*5)).toFixed(1)})`);
      const k=Math.floor(s/1.1);if(k!==beat){beat=k;if(k>0&&k<6)sfx.tiny()}
    },()=>later(rand(1500,2500),show));
  };
  later(400,show);
}};
