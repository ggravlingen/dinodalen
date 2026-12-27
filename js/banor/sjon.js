scenes.lake={start(){
  const n=this.n=pick('lake');this.k=0;const W=this.W=Math.max(480,Math.ceil(n/2)*90+60);
  this.b=Array.from({length:n},(_,i)=>({x:60+Math.floor(i/2)*90+(i%2)*45,y:i%2?298:218,done:false}));
  const raft=(x,show)=>`<g transform="translate(${x} 382)" ${show?'':'opacity=".0"'}><rect x="0" y="0" width="176" height="104" rx="12" fill="#a06a3c"/>${[0,1,2,3,4].map(k=>`<rect x="${4+k*34.4}" y="4" width="30" height="96" rx="6" fill="#c08552"/>`).join('')}<rect x="0" y="44" width="176" height="8" fill="#7a4e2a"/></g>`;
  svg.innerHTML=bg('#bde0fe','#4ea8de',150)+cloud(80,50,.8)+cloud(300,80,.6)
   +`<path d="M-400 150 Q100 120 200 150 Q300 125 800 150 L800 178 Q200 192 -400 178Z" fill="#74bd63"/>`+fern(30,170,.6)+fern(360,166,.7)
   +`<g stroke="#bde7ff" stroke-width="3" stroke-linecap="round" opacity=".6"><path d="M30 250 h40 M250 240 h50 M120 330 h40 M300 340 h40 M60 370 h30"/></g>`
   +`<g id="deep" pointer-events="none"></g>`+raft(14,true)+raft(210,n>10)+`<g id="babies"></g>`;
  const box=$('#babies');
  box.innerHTML=this.b.map((b,i)=>`<g data-t="baby" data-i="${i}" transform="translate(${b.x} ${b.y})"><g class="in"><ellipse cx="0" cy="16" rx="26" ry="6" fill="#2f8bc4"/><circle r="26" fill="#fff" opacity=".001"/>${baby(COLS[i%6])}</g></g>`).join('');
  this.els=[...box.children];
  showTarget(babyIcon,n,0);
  again=()=>say(T.lakeIntro(n));again();
  const g=gen;let last=performance.now();
  const loop=now=>{if(g!==gen)return;const dt=Math.min(.05,(now-last)/1000);last=now;
    this.b.forEach((b,i)=>{if(b.done)return;b.x-=20*dt;if(b.x<-40)b.x+=W;this.els[i].setAttribute('transform',`translate(${b.x.toFixed(1)} ${(b.y+3*Math.sin(now/400+i)).toFixed(1)})`)});
    requestAnimationFrame(loop)};
  requestAnimationFrame(loop);
},tap(t,i,el){
  if(t!=='baby')return;const b=this.b[i];if(b.done)return;b.done=true;const k=++this.k;el.removeAttribute('data-t');
  const s=k-1,rx=s<10?14:210,w=s%10,to=[rx+20+(w%5)*34.4,404+Math.floor(w/5)*52,.7];
  el.querySelector('ellipse').remove();
  tween(el,[b.x,b.y,1],to,650,70);sfx.splash();showTarget(babyIcon,this.n,k);
  if(k<this.n){say(sv(k),k===10?()=>say(T.raftFull):null);return}
  busy=true;say(sv(k),()=>celebrate(T.lakeDone(this.n),'lake'));
},win(){
  // Belöning: en snäll sjödino dyker upp bakom flotten och sprutar vatten så att det blir en regnbåge.
  const N=22,W=372; // droppar, vattenytan bakom flotten
  $('#deep').innerHTML=`<defs><clipPath id="seaclip"><rect x="-2000" y="-2000" width="4400" height="${2000+W}"/></clipPath></defs><g class="win"><g class="bow" opacity="0">${rainbow}</g><g clip-path="url(#seaclip)"><g class="sea" transform="translate(0 ${W+230})">${seadino}</g></g><g class="foam" opacity="0"><ellipse cx="14" cy="${W}" rx="84" ry="10" fill="#3d97d0"/><ellipse cx="14" cy="${W}" rx="92" ry="13" fill="none" stroke="#d6f0ff" stroke-width="3" opacity=".8"/><ellipse cx="14" cy="${W}" rx="112" ry="18" fill="none" stroke="#d6f0ff" stroke-width="2" opacity=".45"/></g><g class="drops">${'<circle r="5" fill="#eaf8ff" stroke="#8fd0f5" stroke-width="1.5" opacity="0"/>'.repeat(N)}</g></g>`;
  const w=$('#deep .win'),bow=w.querySelector('.bow'),sea=w.querySelector('.sea'),foam=w.querySelector('.foam'),drops=[...w.querySelectorAll('circle[opacity="0"]')].slice(-N);
  let first=true;
  const show=()=>{
    const flip=Math.random()<.5?-1:1,x=200+flip*rand(5,40),up=s=>5*Math.sin(s*2.4);let wet=false;
    sfx.splash();
    anim(6200,(p,s)=>{
      const k=Math.min(1,s/.9)*Math.min(1,Math.max(0,(6.2-s)/.9)),y=W+230*(1-ease(k))+up(s);
      sea.setAttribute('transform',`translate(${x} ${y.toFixed(1)}) scale(${flip} 1)`);
      foam.setAttribute('transform',`translate(${x} 0) scale(${flip} 1)`);foam.setAttribute('opacity',Math.min(1,k*3).toFixed(2));
      const on=s>1.2&&s<4.8;if(on&&!wet){wet=true;sfx.spray();later(1700,()=>sfx.spray())}
      if(first)bow.setAttribute('opacity',(.75*Math.min(1,Math.max(0,(s-1.8)/1.2))).toFixed(2));
      drops.forEach((d,i)=>{
        // varje droppe flyger upp ur hjässan och faller åt sidan
        const a=(s-1.2)*.9+i/N,q=a%1,born=s-q/.9;if(born<1.2||born>4.4){d.setAttribute('opacity',0);return}
        const vx=((i*7)%N/(N-1)-.5)*190;
        d.setAttribute('opacity',(1-q*q).toFixed(2));d.setAttribute('cx',(x-flip*46+vx*q).toFixed(1));d.setAttribute('cy',(W-158-230*q+300*q*q+up(s)).toFixed(1));
      });
    },()=>{first=false;later(rand(1500,2600),show)});
  };
  later(500,show);
}};
