scenes.volcano={start(){
  const n=this.n=pick('volcano');this.c=0;this.erupted=false;
  this.cells=grid(6,2,45,62,362,74).slice(0,n);
  svg.innerHTML=bg('#ffcf9e','#7a5c45',300)+cloud(320,50,.7)
   +`<path d="M-400 300 L-100 170 L60 300Z M300 300 L420 190 L800 300Z" fill="#c98e6b"/>`
   +`<g data-t="volcano" transform="translate(200 220)"><g class="in hint"><polygon points="-95,82 -35,-78 35,-78 95,82" fill="#8d5a3b"/><polygon points="-35,-78 35,-78 20,-50 -20,-50" fill="#6e4329"/><g id="lava" pointer-events="none"></g><ellipse class="lavaglow" cx="0" cy="-78" rx="35" ry="9" fill="#ff6b35"/><path d="M-12 -78 q-6 40 4 64 q10 -30 6 -64z M14 -78 q4 24 -2 40 q-6 -20 -4 -40z" fill="#ff8c42"/></g></g>`
   +`<ellipse cx="80" cy="470" rx="40" ry="8" fill="#5e4535"/><ellipse cx="330" cy="330" rx="30" ry="6" fill="#5e4535"/>`+sign(320,282,'Melvins vulkan')+`<g id="rocks"></g>`;
  panel.innerHTML=`<div class="tgt">${rockIcon}<b class="num">?</b></div>`;
  again=()=>this.erupted?say(T.volcanoAsk):say(T.volcanoTap);again();
  this.lava(rand(1500,3000));
},lava(ms){
  // Lava rinner ner längs vulkanens sida ibland, mörknar och bleknar bort.
  later(ms,()=>{const box=$('#lava');if(!box)return;
    const sd=Math.random()<.5?-1:1,x0=sd*rand(8,26),x1=sd*rand(48,72),y1=rand(10,55),mx=(x0+x1)/2+sd*rand(-6,6);
    box.insertAdjacentHTML('beforeend',`<path class="flow" pathLength="100" d="M${x0} -76 Q${mx} ${(y1-76)/2-10} ${x1} ${y1}" stroke="#ff7b2e" stroke-width="${rand(10,14)}" fill="none" stroke-linecap="round"/>`);
    const f=box.lastElementChild;later(4400,()=>f.remove());
    this.lava(rand(3000,6000));
  });
},win(){this.fly(300)},fly(ms){
  // Belöning: superhjältevalpen flyger förbi över firandet, från vänster eller höger, på mitten-höjd.
  later(ms,()=>{
    let layer=fx.querySelector('.fxsvg');
    if(!layer){fx.insertAdjacentHTML('beforeend','<svg class="fxsvg" viewBox="0 0 400 500" preserveAspectRatio="xMidYMid meet" aria-hidden="true"></svg>');layer=fx.querySelector('.fxsvg')}
    const g=gen,ltr=Math.random()<.5,y0=rand(120,200),x0=ltr?-160:560,x1=ltr?560:-160,dur=rand(3000,3600),t0=performance.now();
    layer.insertAdjacentHTML('beforeend',`<g class="sdog" transform="translate(${x0} ${y0})"><g transform="scale(${ltr?.95:-.95} .95)">${superdog}</g></g>`);
    const el=layer.lastElementChild;sfx.whoosh();
    const step=now=>{if(g!==gen){el.remove();return}const p=Math.min(1,(now-t0)/dur);
      el.setAttribute('transform',`translate(${(x0+(x1-x0)*p).toFixed(1)} ${(y0-24*Math.sin(Math.PI*p)+6*Math.sin(p*Math.PI*6)).toFixed(1)})`);
      if(p<1)requestAnimationFrame(step);else{el.remove();this.fly(rand(5000,7000))}};
    requestAnimationFrame(step);
  });
},tap(t,i,el){
  if(t==='volcano'){
    if(this.erupted)return;this.erupted=true;busy=true;
    const v=el.querySelector('.in');v.classList.remove('hint');v.classList.add('shake');sfx.roar();say(T.boom);
    const box=$('#rocks');
    this.cells.forEach((p,j)=>later(500+j*380,()=>{
      box.insertAdjacentHTML('beforeend',`<g data-t="rock" data-i="${j}" transform="translate(200 142) scale(.3)"><g class="in">${rock}</g><text class="lbl" y="-26"></text></g>`);
      const r=box.lastElementChild;tween(r,[200,142,.3],[p[0],p[1],1],700,170,()=>sfx.pop());
    }));
    later(500+this.n*380+900,()=>{this.ask()});
    return;
  }
  if(t==='rock'&&!el.dataset.done&&this.erupted){el.dataset.done=1;const c=++this.c;el.querySelector('.lbl').textContent=c;pop(el);sfx.pop();say(sv(c))}
},ask(){
  busy=false;const els=[...svg.querySelectorAll('[data-t=rock]')];
  const again2=()=>{this.c=0;els.forEach(e=>delete e.dataset.done);choices(this.n,1,()=>celebrate(T.volcanoRight(this.n),'volcano'),()=>countTogether(els,()=>{busy=false;again2()}))};
  say(T.volcanoAsk);again2();
}};
