scenes.lake={start(){
  const n=this.n=pick('lake');this.k=0;const W=this.W=Math.max(480,Math.ceil(n/2)*90+60);
  this.b=Array.from({length:n},(_,i)=>({x:60+Math.floor(i/2)*90+(i%2)*45,y:i%2?298:218,done:false}));
  const raft=(x,show)=>`<g transform="translate(${x} 382)" ${show?'':'opacity=".0"'}><rect x="0" y="0" width="176" height="104" rx="12" fill="#a06a3c"/>${[0,1,2,3,4].map(k=>`<rect x="${4+k*34.4}" y="4" width="30" height="96" rx="6" fill="#c08552"/>`).join('')}<rect x="0" y="44" width="176" height="8" fill="#7a4e2a"/></g>`;
  svg.innerHTML=bg('#bde0fe','#4ea8de',150)+cloud(80,50,.8)+cloud(300,80,.6)
   +`<path d="M-400 150 Q100 120 200 150 Q300 125 800 150 L800 178 Q200 192 -400 178Z" fill="#74bd63"/>`+fern(30,170,.6)+fern(360,166,.7)
   +`<g stroke="#bde7ff" stroke-width="3" stroke-linecap="round" opacity=".6"><path d="M30 250 h40 M250 240 h50 M120 330 h40 M300 340 h40 M60 370 h30"/></g>`
   +raft(14,true)+raft(210,n>10)+`<g id="babies"></g>`;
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
}};
