/* ---------- panel ---------- */
function dots(n,on=n){let h='',i=0;const d=()=>`<i class="d${i++<on?' on':''}"></i>`;for(let t=0;t<Math.floor(n/10);t++){h+='<span class="ten">';for(let k=0;k<10;k++)h+=d();h+='</span>'}if(n%10){h+='<span class="ones">';for(let k=0;k<n%10;k++)h+=d();h+='</span>'}return `<span class="dots">${h}</span>`}
function showTarget(icon,n,on){panel.innerHTML=`<div class="tgt">${icon}<b class="num">${n}</b></div>${dots(n,on)}`}
function showCount(icon,k){panel.innerHTML=`<div class="tgt">${icon}<b class="num">${k}</b></div>`}
function pick3(n,lo){
  const c=new Set([n]);
  for(const x of shuffle([n-1,n+1,n-2,n+2,n+3].filter(x=>x>=1&&x!==n&&x>=lo-1))){if(c.size>=3)break;c.add(x)}
  return shuffle([...c]);
}
/* samma fråga i samma omgång: siffrorna ligger kvar och de som är provade är grå, så att barnet inte gissar på samma igen */
let asked={};
function choices(n,lo,right,wrong){
  if(asked.g!==gen||asked.n!==n)asked={g:gen,n,arr:pick3(n,lo),no:new Set()};
  const {arr,no}=asked;
  panel.innerHTML=`<div class="choices">${arr.map(x=>`<button class="ch${no.has(x)?' no':''}"${no.has(x)?' disabled':''} data-n="${x}" aria-label="${x}"><b>${x}</b>${x<=10?dots(x):''}</button>`).join('')}</div>`;
  panel.querySelectorAll('.ch').forEach(b=>b.addEventListener('click',()=>{
    if(busy)return;audio();const x=+b.dataset.n;
    if(x===n){b.classList.add('ok');right()}else{no.add(x);b.classList.add('no');b.disabled=true;sfx.boop();wrong()}
  }));
}
function pop(el){const g=el.querySelector('.in')||el;g.classList.remove('popi','hint');g.getBoundingClientRect();g.classList.add('popi')}
function countTogether(els,done){
  busy=true;els.forEach(e=>{const l=e.querySelector('.lbl');if(l)l.textContent=''});
  say(T.together,()=>{
    let i=0;const nx=()=>{if(i>=els.length){busy=false;done();return}const e=els[i++];const l=e.querySelector('.lbl');if(l)l.textContent=i;pop(e);say(sv(i),nx)};nx();
  });
}
/* kör f(p, sekunder) varje bildruta i ms millisekunder, p går från 0 till 1. Stannar när man lämnar banan. */
function anim(ms,f,done){
  const g=gen,t0=performance.now();
  const step=now=>{if(g!==gen)return;const t=Math.max(0,now-t0),p=Math.min(1,t/ms);f(p,t/1000);if(p<1)requestAnimationFrame(step);else if(done)done()};
  requestAnimationFrame(step);
}
const ease=p=>p<.5?2*p*p:1-((2-2*p)**2)/2;
function tween(el,from,to,ms,arc,done){
  const g=gen,t0=performance.now(),s0=from[2]??1,s1=to[2]??1;
  const step=now=>{if(g!==gen)return;const p=Math.min(1,(now-t0)/ms);const e=p<.5?2*p*p:1-((2-2*p)**2)/2;
    const x=from[0]+(to[0]-from[0])*e,y=from[1]+(to[1]-from[1])*e-arc*Math.sin(Math.PI*p);
    el.setAttribute('transform',`translate(${x} ${y}) scale(${s0+(s1-s0)*e})`);
    if(p<1)requestAnimationFrame(step);else if(done)done()};
  requestAnimationFrame(step);
}
/* liten träskylt med namn (går inte att trycka på) */
const sign=(x,y,txt)=>{const w=txt.length*8.6+22;return `<g transform="translate(${x} ${y})" pointer-events="none"><rect x="-4" y="0" width="8" height="34" fill="#6b4226"/><rect x="${-w/2}" y="-26" width="${w}" height="30" rx="6" fill="#c8935a" stroke="#6b4226" stroke-width="3"/><text y="-5" text-anchor="middle" style="font:800 16px 'Baloo 2',sans-serif;fill:#4a2c17">${txt}</text></g>`};
function grid(cols,rows,x0,dx,y0,dy){const a=[];for(let r=0;r<rows;r++)for(let c=0;c<cols;c++)a.push([x0+c*dx+rand(-6,6),y0+r*dy+rand(-6,6)]);return shuffle(a)}

/* ---------- belöning ---------- */
const confetti=()=>Array.from({length:44},(_,i)=>`<i class="cf" style="left:${Math.random()*100}%;background:${COLS[i%6]};animation-delay:${(Math.random()*1.2).toFixed(2)}s"></i>`).join('');
let partyEnd=0; // när Bippo har pratat klart vid belöningen och bjudit in till en ny omgång (0 = inte än)
function celebrate(msg,id){
  busy=true;partyEnd=0;S.last=id;save();sfx.chime();
  fx.hidden=false;
  robo.classList.remove('flash');robo.getBoundingClientRect();robo.classList.add('flash');
  robo.classList.add('party');
  fx.innerHTML=confetti();
  if(scenes[id].win)scenes[id].win(); // banans egen belöning
  // knappen kommer först när svaret är sagt, annars kan ett snabbt extra tryck på en siffra hoppa över belöningen
  say(msg,()=>{
    panel.innerHTML=`<button class="re" id="re" aria-label="Spela igen"><svg viewBox="-55 -55 110 110" aria-hidden="true"><circle r="50" fill="#fff" stroke="#2d6a4f" stroke-width="5"/>${ICON[id]}</svg><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M26 16a10 10 0 1 1-3-7.1M26 4v6h-6" fill="none" stroke="currentColor" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"/></svg></button>`;
    $('#re').onclick=()=>{audio();sfx.pop();go(id)};
    say(T.playAgain,()=>{partyEnd=Date.now()});
  });
}
