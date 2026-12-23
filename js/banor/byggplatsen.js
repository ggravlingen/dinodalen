/* Byggplatsen: dinon fryser i snön. Bygg ett hus av klossar i rätt antal och efter ett färgmönster. */
const brick=(w,h,c)=>`<rect x="${-w*.36}" y="${-h/2-7}" width="${w*.22}" height="9" rx="2.5" fill="${c}"/><rect x="${w*.14}" y="${-h/2-7}" width="${w*.22}" height="9" rx="2.5" fill="${c}"/><rect x="${-w*.36}" y="${-h/2-7}" width="${w*.22}" height="3" rx="1.5" fill="#fff" opacity=".35"/><rect x="${w*.14}" y="${-h/2-7}" width="${w*.22}" height="3" rx="1.5" fill="#fff" opacity=".35"/><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="4" fill="${c}"/><rect x="${-w/2}" y="${h/2-7}" width="${w}" height="7" rx="3" fill="#000" opacity=".16"/><rect x="${-w/2+4}" y="${-h/2+3}" width="${w-8}" height="4" rx="2" fill="#fff" opacity=".3"/><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="4" fill="none" stroke="#000" stroke-opacity=".22" stroke-width="1.5"/>`;
const brickIcon=c=>`<svg viewBox="-30 -26 60 44" aria-hidden="true">${brick(52,28,c)}</svg>`;
const snowflakes=n=>Array.from({length:n},()=>`<circle class="snow" cx="${rand(-20,400)}" cy="0" r="${rand(2,5)}" fill="#fff" opacity="${(.6+Math.random()*.4).toFixed(2)}" style="animation-duration:${rand(6,12)}s;animation-delay:-${(Math.random()*12).toFixed(1)}s"/>`).join('');
scenes.build={start(){
  const q=R.build[S.mode],C=this.C=rand(...q.c),Rw=rand(...q.r),n=this.n=C*Rw;this.k=0;
  const pat=S.mode==='L'?'AB':['AB','AAB','ABB','ABC'][rand(0,3)],cols=shuffle([0,1,2,3]);
  this.p=PATS[pat].map(j=>cols[j]);
  const bw=this.bw=Math.min(60,230/C),bh=this.bh=40,x0=this.x0=130-C*bw/2,base=420;
  this.slot=k=>[x0+(k%C+.5)*bw,base-bh/2-Math.floor(k/C)*bh];
  const top=this.top=base-Rw*bh,uniq=[...new Set(this.p)];this.tray=shuffle(uniq);
  const tx=this.tx=this.tray.length===2?[120,280]:[75,200,325];
  const pine=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><rect x="-5" y="-6" width="10" height="16" fill="#7a5233"/><path d="M0 -90 L26 -40 H14 L34 -6 H-34 L-14 -40 H-26Z" fill="#3f7d5a"/><path d="M0 -90 L14 -62 Q0 -56 -14 -62Z M-20 -40 Q0 -32 20 -40 L14 -48 Q0 -42 -14 -48Z" fill="#fff"/></g>`;
  svg.innerHTML=bg('#d4e7f5','#f4f8fc',250)+cloud(300,60,.7)+cloud(90,90,.5)
   +`<path d="M240 252 L300 160 L360 252Z M300 252 L350 186 L410 252Z" fill="#b8cde0"/><path d="M286 182 L300 160 L314 182 L300 176Z M340 200 L350 186 L360 200 L350 196Z" fill="#fff"/>`
   +`<path d="M-400 250 Q-60 205 160 246 Q300 214 800 250 L800 270 L-400 270Z" fill="#e6eef6"/>`
   +pine(30,262,.9)+pine(72,256,.65)+pine(388,270,.8)
   +`<ellipse cx="${x0+C*bw/2}" cy="${base+8}" rx="${C*bw/2+30}" ry="12" fill="#dfe8f1"/>`
   +`<rect x="${x0-12}" y="${base}" width="${C*bw+24}" height="10" rx="3" fill="#6abf69"/>`
   +`<g class="bdino" transform="translate(332 380)"><g class="shiver">${dino({s:.95,c:'#a9d6f5',a:'#d7ecfa',flip:true})}</g><ellipse class="breath" cx="-60" cy="-16" rx="9" ry="6" fill="#fff"/><ellipse class="breath" cx="-60" cy="-16" rx="7" ry="5" fill="#fff" style="animation-delay:1.3s"/></g>`
   +`<g id="ghosts">${Array.from({length:n},(_,k)=>{const [x,y]=this.slot(k);return `<rect class="gh${k?'':' nx'}" x="${x-bw/2+2}" y="${y-bh/2+2}" width="${bw-4}" height="${bh-4}" rx="4"/>`}).join('')}</g>`
   +`<g id="wall"></g><g id="roof"></g>`
   +this.tray.map((ci,j)=>`<g data-t="brick" data-i="${ci}" transform="translate(${tx[j]} 472)"><g class="in"><rect x="-50" y="-36" width="100" height="70" fill="#fff" opacity=".001"/><ellipse cx="0" cy="26" rx="46" ry="8" fill="#c7d6e4"/>${brick(84,42,BC[ci].c)}</g></g>`).join('')
   +`<g id="snowfx" pointer-events="none">${snowflakes(34)}</g>`;this.drag=false;$('#stage').classList.add('drag');
  this.panel();
  const names=PATS[pat].map(j=>BC[cols[j]].n);
  again=()=>say(T.buildIntro(n),()=>say(T.buildPattern(names)));again();
},panel(){
  const L=this.p.length,nx=this.k%L,sq=[0,1].map(r=>this.p.map((ci,j)=>`<i style="background:${BC[ci].c}"${!r&&j===nx?' class="nx"':''}></i>`).join('')).join('<i class="gap"></i>');
  panel.innerHTML=`<div class="tgt">${brickIcon(BC[this.p[nx]].c)}<b class="num">${this.n}</b></div><div class="pat">${sq}</div>${dots(this.n,this.k)}`;
},tap(t,i,el,e){
  // klossarna dras från snön till huset (bra träning för fingrarna). Släpps klossen nära huset läggs den på nästa plats.
  if(t!=='brick'||this.k>=this.n||this.drag||!e)return;
  const g0=gen,pt=ev=>{const m=svg.getScreenCTM().inverse(),q=new DOMPoint(ev.clientX,ev.clientY).matrixTransform(m);return [q.x,q.y]};
  const [sx,sy]=this.tpos(i),d=document.createElementNS('http://www.w3.org/2000/svg','g');
  d.setAttribute('pointer-events','none');d.innerHTML=`<g transform="scale(1.08)">${brick(this.bw-2,this.bh,BC[i].c)}</g>`;
  svg.insertBefore(d,svg.querySelector('#snowfx'));sfx.pop();pop(el);
  const [px,py]=pt(e),off=[sx-px,sy-py-10];let cx=sx,cy=sy,moved=0;
  const put=()=>d.setAttribute('transform',`translate(${cx} ${cy})`);
  const lift=()=>{cx=px+off[0];cy=py+off[1];put()};lift();
  this.drag=true;try{svg.setPointerCapture(e.pointerId)}catch(_){}
  // klossen glider upp mot fingret, så att fingret inte skymmer den
  const t0=performance.now(),follow=ev=>{const [x,y]=pt(ev);const a=Math.min(1,(performance.now()-t0)/180);cx=x+off[0]*(1-a);cy=y+off[1]*(1-a)-30*a;moved=Math.max(moved,Math.hypot(x-px,y-py));put()};
  const up=ev=>{removeEventListener('pointermove',follow);removeEventListener('pointerup',up);removeEventListener('pointercancel',up);this.drag=false;
    if(g0!==gen){d.remove();return}
    this.drop(d,i,cx,cy,sx,sy,moved,el)};
  addEventListener('pointermove',follow);addEventListener('pointerup',up);addEventListener('pointercancel',up);
},tpos(i){const j=this.tray.indexOf(i);return [this.tx[j],472]},
drop(d,i,cx,cy,sx,sy,moved,el){
  const back=()=>tween(d,[cx,cy,1],[sx,sy,1],300,0,()=>d.remove());
  const [x,y]=this.slot(this.k),W=this.C*this.bw;
  const near=Math.hypot(cx-x,cy-y)<95||(cx>this.x0-40&&cx<this.x0+W+40&&cy>this.top-60&&cy<440);
  if(!near){back();if(moved<20)say(T.buildDrag);return}
  const want=this.p[this.k%this.p.length];
  if(i!==want){sfx.boop();back();el.querySelector('.in').classList.add('shake');later(800,()=>el.querySelector('.in').classList.remove('shake'));
    svg.querySelector(`[data-t=brick][data-i="${want}"] .in`).classList.add('hint');say(T.buildWrong(BC[want].n));return}
  svg.querySelectorAll('[data-t=brick] .in').forEach(g=>g.classList.remove('hint'));
  const k=++this.k;d.remove();
  const g=document.createElementNS('http://www.w3.org/2000/svg','g');
  g.innerHTML=brick(this.bw-2,this.bh,BC[i].c);svg.querySelector('#wall').appendChild(g);
  tween(g,[cx,cy,1.08],[x,y,1],220,0,()=>sfx.clack());
  const gh=svg.querySelectorAll('#ghosts .gh');gh[k-1].classList.remove('nx');if(gh[k])gh[k].classList.add('nx');
  this.panel();
  if(k<this.n){say(sv(k));return}
  busy=true;svg.querySelectorAll('[data-t=brick] .in').forEach(e=>e.classList.add('hint'));
  say(sv(k),()=>later(300,()=>this.finish()));
},finish(){
  // taket och skorstenen faller på plats, dinon går in, fönstret lyser och det ryker ur skorstenen
  const W=this.C*this.bw,cx=this.x0+W/2,top=this.top,hw=W/2+16,rf=svg.querySelector('#roof');
  rf.innerHTML=`<g transform="translate(${cx} ${top-170})"><rect x="${W*.22}" y="-62" width="22" height="44" fill="#9c6644"/><rect x="${W*.22-3}" y="-66" width="28" height="8" rx="3" fill="#fff"/>
<path d="M${-hw} 2 L0 -84 L${hw} 2Z" fill="#b5543c"/><path d="M${-hw} 2 L0 -84 L${hw} 2 L${hw-10} 2 L0 -73 L${-hw+10} 2Z" fill="#fff"/>
<circle class="glow" cx="0" cy="-26" r="34" fill="#ffd166" opacity="0"/><circle class="win" cx="0" cy="-26" r="21" fill="#3d4b5c" stroke="#7a4a2c" stroke-width="4"/>
<g class="face" opacity="0"><clipPath id="winclip"><circle cx="0" cy="-26" r="19"/></clipPath><g clip-path="url(#winclip)"><g transform="translate(-1 -20) scale(1.05)">${baby('#7bc96f')}</g></g></g>
<g class="smk" opacity="0">${[0,.8,1.6].map(d=>`<circle class="smoke" cx="${W*.22+11}" cy="-70" r="8" fill="#aab4bf" style="animation-delay:${d}s"/>`).join('')}</g></g>`;
  const r=rf.firstElementChild;sfx.whoosh();
  tween(r,[cx,top-170,1],[cx,top,1],520,0,()=>{sfx.clack();
    const d=svg.querySelector('.bdino');d.querySelector('.shiver').classList.remove('shiver');svg.querySelectorAll('.breath').forEach(b=>b.remove());
    tween(d,[332,380,1],[cx,this.top+30,.7],1100,26,()=>{});later(500,()=>d.classList.add('gone'));
    later(1200,()=>{sfx.pop();r.querySelector('.win').setAttribute('fill','#ffd166');r.querySelector('.face').setAttribute('opacity','1');r.querySelector('.glow').setAttribute('opacity','.45');r.querySelector('.smk').setAttribute('opacity','1');
      later(700,()=>celebrate(T.buildDone(this.n),'build'))});
  });
}};
