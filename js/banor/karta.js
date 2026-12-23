scenes.map={start(){
  // ledtråden pekar på platsen efter den senast klarade
  const li=PLACES.findIndex(p=>p.id===S.last),next=PLACES[(li+1)%PLACES.length];
  const path=PLACES.map(p=>`${p.x},${p.y}`).join(' ');
  // kartan är högre än skärmen och går att scrolla (viewBox börjar ovanför 0)
  svg.setAttribute('viewBox','0 -60 400 560');$('#stage').classList.add('scroll');
  svg.innerHTML=bg('#bfe7f2','#8fd17a',-6)+sun(345,-22)+cloud(80,-34,.7)+cloud(220,-24,.55)
   +`<path d="M-400 2 Q-100 -48 120 -2 Q260 -38 800 2 L800 22 L-400 22Z" fill="#74bd63"/>`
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
