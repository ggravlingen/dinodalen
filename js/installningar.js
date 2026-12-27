/* ---------- räknetal för vuxna ---------- */
let quizDone=null,quizAns=0,quizIn='',quizMiss=0;
function quizNew(msg){const a=rand(6,9),b=rand(6,9);quizAns=a*b;quizIn='';$('#quizmsg').textContent=msg;$('#quizq').dataset.q=`${a} × ${b} = `;quizShow()}
function quizShow(){const q=$('#quizq');q.textContent=q.dataset.q+(quizIn||'?')}
function askAdult(done){quizDone=done;quizMiss=0;quizNew('Svara på talet för att fortsätta.');$('#quiz').hidden=false}
document.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{
  const k=b.dataset.k;if(k==='x'){quizIn=quizIn.slice(0,-1);quizShow();return}
  quizIn+=k;quizShow();if(quizIn.length<2)return;
  if(+quizIn===quizAns){$('#quiz').hidden=true;const f=quizDone;quizDone=null;f();return}
  // efter tre fel stängs rutan, så att det inte går att gissa sig fram
  if(++quizMiss>=3){$('#quiz').hidden=true;quizDone=null;return}
  quizNew('Det var fel. Här är ett nytt tal.');
});
$('#quizclose').onclick=()=>{$('#quiz').hidden=true;quizDone=null};

/* vuxeninställningar: håll inne 3 s */
const gear=$('#adultbtn');let ht=null;
gear.addEventListener('pointerdown',e=>{e.preventDefault();gear.classList.add('hold');ht=setTimeout(()=>{gear.classList.remove('hold');openAdult()},3000)});
['pointerup','pointerleave','pointercancel'].forEach(x=>gear.addEventListener(x,()=>{clearTimeout(ht);gear.classList.remove('hold')}));
gear.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' ')openAdult()});
$('#startadult').onclick=()=>openAdult();
function syncAdult(){
  const ve=$('#ver');ve.textContent=ve.dataset.v.startsWith('__')?'Utvecklingsversion (inte publicerad)':`Version ${ve.dataset.v}, senast ändrad ${ve.dataset.d}`;
  $('#getver').hidden=!/^\d/.test(ve.dataset.v);$('#getver').disabled=false;
  document.querySelectorAll('[data-mode]').forEach(b=>b.classList.toggle('sel',b.dataset.mode===S.mode));
  document.querySelectorAll('[data-sound]').forEach(b=>b.classList.toggle('sel',(b.dataset.sound==='1')===!!S.sound));
  document.querySelectorAll('[data-music]').forEach(b=>b.classList.toggle('sel',(b.dataset.music==='1')===!!S.music));
  // fyller appen inte skärmen på hemskärmen? Visa måtten, så att en skärmbild räcker för att felsöka
  const m=$('#matt'),app=$('#app').getBoundingClientRect(),cs=getComputedStyle($('#mattprov'));
  m.hidden=!matchMedia('(display-mode:standalone),(display-mode:fullscreen)').matches||app.height>=screen.height-1;
  m.textContent=`Skärm ${screen.width}×${screen.height}, yta ${innerWidth}×${Math.round(app.height)}, kant ${parseInt(cs.paddingTop)}/${parseInt(cs.paddingBottom)}`;
  syncSleep();
}
// hämtar den senaste versionen direkt. Inställningarna och Bippos röster ligger kvar.
$('#getver').onclick=async()=>{
  const ve=$('#ver'),b=$('#getver'),mine=ve.dataset.v;b.disabled=true;ve.textContent='Letar efter en ny version …';
  try{
    const v=await latest();
    if(v===mine)ve.textContent=`Du har den senaste versionen, ${v}.`;
    else{ve.textContent=`Hämtar ${v} …`;setTimeout(()=>reloadNew(true),700);return}
  }catch(e){ve.textContent='Det gick inte att nå servern. Försök igen senare.'}
  b.disabled=false;
};
function syncSleep(){
  const left=S.sleepAt-Date.now();
  $('#sleepinfo').textContent=!S.sleepAt?'Sovtimer (minuter):':left>0?`Sovtimer: alla somnar om ${Math.ceil(left/6e4)} min`:'Sovtimer: alla somnar när du stänger';
  document.querySelectorAll('[data-sleep]').forEach(b=>b.classList.toggle('sel',+b.dataset.sleep===(S.sleepAt?S.sleepMin:0)));
}
// medan sovtimern går, och när alla sover, krävs räknetalet
function openAdult(){
  const f=()=>{syncAdult();$('#adult').hidden=false};
  if(S.locked)askAdult(wakeUp);else if(S.sleepAt)askAdult(f);else f();
}
document.querySelectorAll('[data-sleep]').forEach(b=>b.onclick=()=>{setSleep(+b.dataset.sleep);syncSleep()});
document.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>{S.mode=b.dataset.mode;save();syncAdult()});
document.querySelectorAll('[data-sound]').forEach(b=>b.onclick=()=>{S.sound=b.dataset.sound==='1';save();syncAdult()});
document.querySelectorAll('[data-music]').forEach(b=>b.onclick=()=>{S.music=b.dataset.music==='1';save();syncAdult();audio();musicSync()});
$('#adultclose').onclick=()=>{$('#adult').hidden=true;hush();if(cur&&$('#start').hidden)go(cur)};
