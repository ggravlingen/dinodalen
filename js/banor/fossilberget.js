scenes.fossils={start(){
  const tg=this.T=pick('fossils');this.tn=Math.floor(tg/10);this.on=tg%10;this.t=0;this.o=0;
  svg.innerHTML=bg('#f6d7a7','#c98b56',268)
   +`<path d="M-400 268 L-60 120 L80 210 L190 90 L330 220 L420 150 L800 268Z" fill="#d9a06f"/>`
   +`<rect x="12" y="40" width="376" height="214" rx="18" fill="#7a5238"/><rect x="20" y="48" width="360" height="198" rx="12" fill="#946645"/>`
   +`<g id="rack"></g>`
   +`<g data-t="m10" transform="translate(112 404)"><g class="in hint"><ellipse cx="0" cy="30" rx="92" ry="40" fill="#8a5631"/><ellipse cx="0" cy="18" rx="70" ry="26" fill="#a0673e"/><g transform="translate(-20 -62) scale(.9)">${bundle()}</g><g transform="translate(56 -30)"><circle r="24" fill="#2d6a4f" stroke="#fff" stroke-width="4"/><text class="lbl sm" y="8" style="stroke:none">10</text></g></g></g>`
   +`<g data-t="m1" transform="translate(302 418)"><g class="in"><ellipse cx="0" cy="24" rx="70" ry="30" fill="#8a5631"/><ellipse cx="0" cy="14" rx="50" ry="18" fill="#a0673e"/><g transform="translate(0 -4) scale(1.4) rotate(-15)">${bone}</g><g transform="translate(44 -26)"><circle r="22" fill="#2d6a4f" stroke="#fff" stroke-width="4"/><text class="lbl sm" y="8" style="stroke:none">1</text></g></g></g>`;
  showTarget(boneIcon,tg,0);
  again=()=>say(this.t<this.tn?T.fosIntro(this.T):T.fosOnes(this.T));again();
},tap(t,i,el){
  const rack=$('#rack');
  if(t==='m10'){
    if(this.t>=this.tn){sfx.boop();say(this.on?T.fosNoTens:T.done);return}
    const k=++this.t,x=30+(k-1)*48;sfx.dig();pop(el);
    rack.insertAdjacentHTML('beforeend',`<g transform="translate(92 340) scale(.5)">${bundle()}</g><text class="lbl sm" x="${x+20}" y="236">${k*10}</text>`);
    tween(rack.children[rack.children.length-2],[92,340,.5],[x,62,1],650,60);
    showTarget(boneIcon,this.T,k*10);
    if(k<this.tn){say(sv(k*10));return}
    el.querySelector('.in').classList.remove('hint');
    if(!this.on){busy=true;say(sv(k*10),()=>this.finish());return}
    svg.querySelector('[data-t=m1] .in').classList.add('hint');
    say(sv(k*10),()=>say(T.fosGood));
    return;
  }
  if(t==='m1'){
    if(this.t<this.tn){sfx.boop();say(T.fosFirst);return}
    if(this.o>=this.on)return;
    const o=++this.o,c=(o-1)%3,r=Math.floor((o-1)/3),x=300+c*30,y=82+r*52;sfx.dig();pop(el);
    rack.insertAdjacentHTML('beforeend',`<g transform="translate(302 400)">${bone}</g>`);
    tween(rack.lastElementChild,[302,400,1],[x,y,.95],550,50);
    const tot=this.tn*10+o;showTarget(boneIcon,this.T,tot);
    if(o<this.on){say(sv(tot));return}
    busy=true;el.querySelector('.in').classList.remove('hint');say(sv(tot),()=>this.finish());
  }
},finish(){
  celebrate(T.fosDone(this.T),'fossils');
},win(){
  // Belöning: benen på tavlan flyger ihop till ett dinoskelett som dansar så att det skramlar.
  const rack=$('#rack'),x=206,y=166;
  svg.insertAdjacentHTML('beforeend',`<g class="win" pointer-events="none" transform="translate(${x} ${y})"><g class="dans"><g class="skel">${SKEL.map(([h,c])=>`<g class="part"><g class="${c}">${h}</g></g>`).join('')}</g></g></g>`);
  const w=svg.lastElementChild,parts=[...w.querySelectorAll('.part')],from=parts.map((_,i)=>[(i-2.5)*52,rand(-60,40),rand(-200,200)]);
  parts.forEach(p=>p.setAttribute('opacity',0));
  const clatter=k=>{if(k)later(620,()=>{sfx.rattle();clatter(k-1)});else later(5000,()=>clatter(5))};
  later(600,()=>{
    let n=0;
    anim(1900,(p,s)=>{
      rack.setAttribute('opacity',Math.max(0,1-p*1.6).toFixed(2));
      parts.forEach((e,i)=>{
        const q=(s-.15-i*.2)/.6;if(q<0)return;if(n<=i){n=i+1;e.setAttribute('opacity',1);sfx.clack()}
        const r=1-ease(Math.min(1,q)),[a,b,c]=from[i];e.setAttribute('transform',`translate(${(a*r).toFixed(1)} ${(b*r).toFixed(1)}) rotate(${(c*r).toFixed(0)})`);
      });
    },()=>{w.querySelector('.dans').classList.add('happy');clatter(5)});
  });
}};
