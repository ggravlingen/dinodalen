/* ---------- navigering ---------- */
function go(id){
  // låset sitter här: när tiden är slut leder alla vägar till natten
  if(!S.locked&&sleepDue()){fallAsleep();return}
  if(S.locked)id='sleep';
  if(id==='map'&&newVer){location.reload();return}
  if(id==='map')checkVer();
  gen++;busy=false;hush();robo.classList.remove('party');fx.innerHTML='';fx.hidden=true;cur=id;again=null;
  svg.setAttribute('viewBox','0 0 400 500');$('#stage').classList.remove('scroll','drag');$('#stage').scrollTop=0;
  svg.innerHTML='';panel.innerHTML='';$('#home').hidden=id==='map'||id==='sleep';$('#adultbtn').hidden=id!=='map'&&id!=='sleep';$('#app').classList.toggle('night',id==='sleep');
  scenes[id].start();fitPix();mapArrows();
  preload(scenePhrases(id));
}
svg.addEventListener('pointerdown',e=>{if(cur==='map')return;const t=e.target.closest('[data-t]');if(!t||busy)return;e.preventDefault();audio();scenes[cur].tap&&scenes[cur].tap(t.dataset.t,+t.dataset.i,t,e)});
// på kartan väljs en plats med click, så att man kan dra för att scrolla utan att öppna en plats
svg.addEventListener('click',e=>{if(cur!=='map')return;const t=e.target.closest('[data-t]');if(!t||busy)return;audio();scenes.map.tap(t.dataset.t,+t.dataset.i,t)});
$('#home').onclick=()=>{audio();sfx.pop();go('map')};
robo.innerHTML=`<svg viewBox="-50 -72 100 144" aria-hidden="true">${robot()}</svg>`;
robo.onclick=()=>{audio();robo.classList.remove('wave');robo.getBoundingClientRect();robo.classList.add('wave');if(busy)return;if(again)again();else say(T.hi)};
