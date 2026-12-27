const appleP='<circle r="13" fill="#e63946"/><circle cx="-4" cy="-4" r="4" fill="#fff" opacity=".45"/><path d="M0 -12 q2 -7 6 -9" stroke="#6b4226" stroke-width="2.5" fill="none" stroke-linecap="round"/><ellipse cx="7" cy="-15" rx="5" ry="2.6" fill="#5aa64a"/>';
const appleIcon=`<svg viewBox="-16 -24 32 40" aria-hidden="true">${appleP}</svg>`;
scenes.apple={start(){
  const m=R.apple[S.mode][1];
  this.plus=Math.random()<.5;
  if(this.plus){this.a=rand(1,m-1);this.b=rand(1,m-this.a)}else{this.a=rand(2,m);this.b=rand(1,this.a-1)}
  this.k=0;this.slots=[];this.cnt=this.a;
  const slot=i=>[226+(i%5)*32,i<5?392:366];
  const tree=[[62,140],[100,112],[140,128],[80,182],[122,170],[160,190],[52,214],[104,226],[146,232],[172,150]];
  this.slot=slot;this.tree=tree;
  svg.innerHTML=bg('#cdeefc','#7cc46a',300)+sun(340,60)+cloud(230,80,.6)
   +`<path d="M-400 300 Q60 268 200 296 Q320 276 800 300Z" fill="#6cb35a"/>`
   +`<g data-t="tree"><g class="in${this.plus?' hint':''}"><rect x="97" y="200" width="30" height="190" rx="10" fill="#8a5a35"/><circle cx="112" cy="175" r="88" fill="#4f9a4a"/><circle cx="64" cy="200" r="48" fill="#58a552"/><circle cx="160" cy="205" r="48" fill="#58a552"/>`
   +(this.plus?tree.slice(0,this.b+3).map(p=>`<g transform="translate(${p[0]} ${p[1]})">${appleP}</g>`).join(''):'')
   +`</g></g>`
   +`<g id="adino">${dino({x:300,y:262,s:.9,c:'#f6bd60',a:'#e76f51',flip:true})}</g>`
   +`<path d="M200 380 L380 380 L366 462 Q290 476 214 462Z" fill="#c08552"/><g id="apples"></g><path d="M196 402 H384 L372 462 Q290 478 208 462Z" fill="#a06a3c" pointer-events="none"/><path d="M212 424 H368 M216 446 H364" stroke="#8a5a35" stroke-width="4" pointer-events="none"/>`;
  const box=$('#apples');
  box.innerHTML=Array.from({length:this.a},(_,i)=>{const p=slot(i);return `<g data-t="apple" data-i="${i}" transform="translate(${p[0]} ${p[1]})"><g class="in${this.plus?'':' hint'}"><circle r="18" fill="#fff" opacity=".001"/>${appleP}</g><text class="lbl sm" y="-18"></text></g>`}).join('');
  this.eqShow();
  const op=this.plus?T.apPlus(this.b):T.apMinus(this.b);
  again=()=>say(T.apStart(this.a),()=>say(op));again();
},eq(){
  const sym=this.plus?'+':'−',c=this.plus?this.a+this.b:this.a-this.b;
  const part=(n,on)=>`<span class="eqp"><b>${n}</b>${dots(n,on)}</span>`;
  return `<div class="eq">${appleIcon}${part(this.a,this.a)}<b class="op">${sym}</b>${part(this.b,this.k)}<b class="op">=</b><span class="eqp"><b>?</b></span></div>`;
},eqShow(){panel.innerHTML=this.eq()},
tap(t,i,el){
  if(this.k>=this.b)return;
  if(this.plus&&t==='tree'){
    const k=++this.k,src=this.tree[k-1],idx=this.a+k-1,to=this.slot(idx);
    sfx.pop();const tr=el.querySelector('.in');tr.classList.remove('popi');tr.getBoundingClientRect();tr.classList.add('popi');
    const fruit=svg.querySelectorAll('[data-t=tree] .in > g')[k-1];if(fruit)fruit.remove();
    $('#apples').insertAdjacentHTML('beforeend',`<g data-t="apple" data-i="${idx}" transform="translate(${src[0]} ${src[1]})"><g class="in"><circle r="18" fill="#fff" opacity=".001"/>${appleP}</g><text class="lbl sm" y="-18"></text></g>`);
    tween($('#apples').lastElementChild,[src[0],src[1],1],[to[0],to[1],1],600,-20,()=>sfx.boop());
    this.eqShow();
    if(k<this.b){say(sv(k));return}
    busy=true;tr.classList.remove('hint');say(sv(k),()=>later(400,()=>this.ask()));return;
  }
  if(!this.plus&&t==='apple'&&!el.dataset.done){
    el.dataset.done=1;el.removeAttribute('data-t');const k=++this.k;
    const m=el.getAttribute('transform').match(/translate\(([-\d.]+) ([-\d.]+)\)/);
    tween(el,[+m[1],+m[2],1],[255,248,.4],550,50,()=>{el.remove();sfx.chomp()});
    this.eqShow();
    if(k<this.b){say(sv(k));return}
    busy=true;svg.querySelectorAll('[data-t=apple] .in').forEach(g=>g.classList.remove('hint'));
    say(sv(k),()=>later(500,()=>this.ask()));
  }
},ask(){
  busy=false;const c=this.plus?this.a+this.b:this.a-this.b;
  const els=()=>[...svg.querySelectorAll('[data-t=apple]')].sort((x,y)=>x.dataset.i-y.dataset.i);
  const show=()=>{choices(c,1,()=>celebrate(this.plus?T.apPlusRight(this.a,this.b):T.apMinusRight(this.a,this.b),'apple'),()=>countTogether(els(),()=>{busy=false;show()}));panel.insertAdjacentHTML('afterbegin',this.eq())};
  again=()=>say(this.plus?T.apAskPlus:T.apAskMinus);
  say(this.plus?T.apAskPlus:T.apAskMinus);show();
},win(){
  // Belöning: dinon jonglerar med fyra äpplen, äter ett och börjar om.
  const N=4,A=226,B=330;
  svg.insertAdjacentHTML('beforeend',`<g class="win" pointer-events="none">${`<g opacity="0"><g class="ap">${appleP}</g></g>`.repeat(N)}</g>`);
  const ap=[...svg.lastElementChild.children],d=$('#adino');
  // ett varv: hög båge från hand till hand och sedan snabbt tillbaka längs magen
  const at=u=>u<.72?[A+(B-A)*u/.72,268-560*(u/.72)*(1-u/.72)]:[B-(B-A)*(u-.72)/.28,268+14*Math.sin(Math.PI*(u-.72)/.28)];
  const show=()=>{
    let thrown=0,beat=-1;d.classList.add('happy');
    anim(5600,(p,s)=>{
      ap.forEach((e,i)=>{
        const t=s-i*.42;if(t<0)return;
        if(thrown<=i){thrown=i+1;e.setAttribute('opacity',1);sfx.pop()}
        const [x,y]=at((t/1.68)%1);
        // de första ögonblicken kommer äpplet upp ur korgen
        const k=Math.min(1,t/.3);e.setAttribute('transform',`translate(${(x+(290-x)*(1-k)).toFixed(1)} ${(y+(390-y)*(1-k)).toFixed(1)}) rotate(${(t*260).toFixed(0)})`);
      });
      const b=Math.floor(s/.42);if(b!==beat){beat=b;if(b>N&&b%2)tone(520,700,.07,'sine',.07)}
    },()=>{
      d.classList.remove('happy');
      ap.forEach((e,i)=>{const m=e.getAttribute('transform').match(/translate\(([-\d.]+) ([-\d.]+)\)/);
        tween(e,[+m[1],+m[2],1],i?[250+i*24,392,1]:[255,248,.3],420,i?20:40,()=>{e.setAttribute('opacity',0);if(!i)sfx.chomp()})});
      later(2600,show);
    });
  };
  later(400,show);
}};
