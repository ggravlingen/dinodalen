scenes.map={start(){
  // ledtråden pekar på platsen efter den senast klarade
  const li=PLACES.findIndex(p=>p.id===S.last),next=PLACES[(li+1)%PLACES.length];
  const path=PLACES.map(p=>`${p.x},${p.y}`).join(' ');
  // kartan är högre än skärmen och går att scrolla (viewBox börjar ovanför 0)
  svg.setAttribute('viewBox','0 -113 400 621');$('#stage').classList.add('scroll');
  svg.innerHTML=bg('#bfe7f2','#8fd17a',-59)+sun(345,-75)+cloud(80,-87,.7)+cloud(220,-77,.55)
   +`<path d="M-400 -51 Q-100 -101 120 -55 Q260 -91 800 -51 L800 -31 L-400 -31Z" fill="#74bd63"/>`
   +fern(-10,500,.8,'#5aa64a')+fern(220,95,.4,'#6cb35a')+fern(410,250,.7,'#5aa64a')+fern(200,490,.5,'#6cb35a')+fern(200,200,.45,'#6cb35a')
   +`<polyline points="${path}" fill="none" stroke="#f1dca7" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/><polyline points="${path}" fill="none" stroke="#e2c27d" stroke-width="4" stroke-dasharray="2 14" stroke-linecap="round"/>`
   +PLACES.map((p,i)=>`<g data-t="place" data-i="${i}" transform="translate(${p.x} ${p.y})"><g class="in${p===next?' hint':''}"><circle r="50" fill="#fff" stroke="#2d6a4f" stroke-width="5"/>${ICON[p.id]}</g></g>`).join('')
   +dino({x:next.x+(next.x<200?78:-78),y:next.y+8,s:.55,flip:next.x>200});
  panel.innerHTML=`<div class="ptitle">Dinodalen</div><div class="psub">Tryck på en plats</div>`;
  again=()=>say(T.mapAgain);
  // scrolla så att ledtråden (nästa plats) syns mitt på skärmen
  const st=$('#stage'),h=svg.querySelector('.hint');
  if(h){const a=h.getBoundingClientRect(),b=st.getBoundingClientRect();st.scrollTop=Math.max(0,st.scrollTop+a.top-b.top-(st.clientHeight-a.height)/2)}
},tap(t,i){
  if(t!=='place')return;const p=PLACES[i];busy=true;sfx.pop();pop(svg.querySelectorAll('[data-t=place]')[i]);say(p.name+'!',()=>go(p.id));
}};
/* pilar för den som inte kan (eller vet att man kan) dra i kartan: syns bara när det finns mer åt det hållet */
function mapArrows(){
  const st=$('#stage'),on=cur==='map',max=st.scrollHeight-st.clientHeight;
  $('#mapup').hidden=!on||st.scrollTop<8;$('#mapdn').hidden=!on||st.scrollTop>max-8;
}
const mapScroll=d=>{audio();sfx.pop();const st=$('#stage');st.scrollBy({top:d*st.clientHeight*.6,behavior:'smooth'})};
$('#mapup').onclick=()=>mapScroll(-1);
$('#mapdn').onclick=()=>mapScroll(1);
$('#stage').addEventListener('scroll',mapArrows,{passive:true});
addEventListener('resize',mapArrows);
