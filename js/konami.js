/* påskägg: Konamikoden. Svep upp, upp, ner, ner, vänster, höger, vänster, höger på startskärmen
   (eller använd piltangenterna) så blir spelet ett 8-bitarsspel tills sidan laddas om. */
const KONAMI='UUDDLRLR';let kq='',sw=null;
function konami(d){kq=(kq+d).slice(-8);if(kq!==KONAMI)return;kq='';audio();
  // eget litet chiptune-jingel
  [523,659,784,1047,784,1047,1319,1568].forEach((f,i)=>tone(f,f*1.001,i<7?.12:.5,'square',.07,i*.12));
  const st=$('#start').hidden?$('#app'):$('#start');st.classList.remove('crt');st.getBoundingClientRect();st.classList.add('crt');later(900,()=>st.classList.remove('crt'));
  retro=true;document.documentElement.classList.add('retro');fitPix()}
// pixelfiltrets yta = spelbildens storlek (i CSS-pixlar), så att den aldrig blir större än nödvändigt
function fitPix(){if(!retro)return;const f=$('#pix');f.setAttribute('width',Math.ceil(svg.clientWidth)+2);f.setAttribute('height',Math.ceil(svg.clientHeight)+2)}
addEventListener('resize',fitPix);
// koden fungerar på startskärmen och på kartan (inte mitt i en lek eller när vuxenmenyn är öppen)
const startEl=$('#start');
const konamiOn=()=>$('#quiz').hidden&&(!startEl.hidden||(cur==='map'&&$('#adult').hidden&&fx.hidden));
const swipeEnd=(x,y)=>{if(!sw)return;const dx=x-sw[0],dy=y-sw[1];sw=null;
  if(!konamiOn()||Math.max(Math.abs(dx),Math.abs(dy))<30)return;konami(Math.abs(dx)>Math.abs(dy)?(dx>0?'R':'L'):(dy>0?'D':'U'))};
// fingret: pekhändelser, eftersom kartan scrollar och då avbryts pointer-händelserna
document.addEventListener('touchstart',e=>{sw=e.touches.length===1&&!e.target.closest('button')?[e.touches[0].clientX,e.touches[0].clientY]:null},{passive:true});
document.addEventListener('touchend',e=>{const t=e.changedTouches[0];if(t)swipeEnd(t.clientX,t.clientY)},{passive:true});
// musen på datorn
document.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse')sw=e.target.closest('button')?null:[e.clientX,e.clientY]});
document.addEventListener('pointerup',e=>{if(e.pointerType==='mouse')swipeEnd(e.clientX,e.clientY)});
document.addEventListener('keydown',e=>{const d={ArrowUp:'U',ArrowDown:'D',ArrowLeft:'L',ArrowRight:'R'}[e.key];if(d&&konamiOn())konami(d)});
