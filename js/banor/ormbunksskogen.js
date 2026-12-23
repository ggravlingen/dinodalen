scenes.forest={start(){
  const n=this.n=pick('forest');this.k=0;this.air=0;const m=Math.min(20,n+3);
  const cells=grid(4,5,34,44,262,48).slice(0,m);
  svg.innerHTML=bg('#cfeedd','#6cb35a',250)+cloud(80,60,.8)+cloud(250,90,.6)
   +fern(40,262,1.1,'#4f9a4a')+fern(150,256,.9,'#58a552')+fern(380,262,1.2,'#4f9a4a')
   +`<g data-t="zache" transform="translate(268 408)"><g class="zfx"><g class="zbody body">${brachio}</g></g></g>`
   +`<ellipse cx="110" cy="480" rx="140" ry="30" fill="#5aa64a"/>`+sign(268,505,'Zachesaurus rex')
   +cells.map((p,i)=>`<g data-t="leaf" data-i="${i}" transform="translate(${p[0]} ${p[1]})"><g class="in hint"><circle r="23" fill="#fff" opacity=".001"/><g transform="rotate(${rand(-50,50)}) scale(1.2)">${leafP}</g></g></g>`).join('');
  showTarget(leafIcon,n,0);
  again=()=>say(T.forestIntro(n));again();
},zfx(c,ms){const z=svg.querySelector('.zfx');if(!z)return;z.classList.remove(c);z.getBoundingClientRect();z.classList.add(c);if(ms)later(ms,()=>z.classList.remove(c))},
glad(ms){const z=svg.querySelector('[data-t=zache]');z.classList.add('zglad');later(ms,()=>z.classList.remove('zglad'))},
tap(t,i,el){
  if(t==='zache'){sfx.giggle();this.zfx('zhop',500);this.glad(1200);return}
  if(t!=='leaf'||el.dataset.done||this.k>=this.n)return;el.dataset.done=1;const k=++this.k;
  el.querySelector('.in').classList.remove('hint');el.removeAttribute('data-t');
  const m=el.getAttribute('transform').match(/translate\(([-\d.]+) ([-\d.]+)\)/);
  // han sträcker halsen mot bladet medan det flyger, tuggar och rätar på sig igen
  const nk=svg.querySelector('.zneck');nk.classList.add('reach');this.air=(this.air||0)+1;
  tween(el,[+m[1],+m[2],1],[155,208,.5],600,40,()=>{el.remove();sfx.chomp();const h=svg.querySelector('.head');h.classList.remove('chew');h.getBoundingClientRect();h.classList.add('chew');
    later(450,()=>{if(--this.air<=0)nk.classList.remove('reach')})});
  sfx.pop();showTarget(leafIcon,this.n,k);
  if(k<this.n){say(sv(k));return}
  busy=true;svg.querySelectorAll('[data-t=leaf] .in').forEach(g=>g.classList.remove('hint'));
  // mätt: en rap, en bubbla från munnen och en glad dans innan firandet
  say(sv(k),()=>later(500,()=>{sfx.burp();this.zfx('zdance');this.glad(6000);
    svg.insertAdjacentHTML('beforeend',`<g transform="translate(188 190)" pointer-events="none"><g class="burp"><circle r="12" fill="#fff" opacity=".85"/><circle cx="14" cy="-14" r="7" fill="#fff" opacity=".8"/><circle cx="-10" cy="-22" r="5" fill="#fff" opacity=".75"/></g></g>`);
    later(1000,()=>celebrate(T.forestDone(this.n),'forest'))}));
}};
