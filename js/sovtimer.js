/* ---------- sovtimern ---------- */
const WARN=120e3,GRACE=120e3; // förvarning före, och längsta tid för att göra klart en uppgift efteråt
const sleepDue=()=>S.sleepAt>0&&Date.now()>=S.sleepAt;
function setSleep(min){S.sleepMin=min;S.sleepAt=min?Date.now()+min*6e4:0;S.warned=false;save()}
function fallAsleep(){setSleep(0);S.locked=true;bedtime=true;save();$('#start').hidden=true;go('sleep')}
function wakeUp(){S.locked=false;save();go('map');say(T.welcomeBack)}
let warnTry=0;
function sleepTick(){
  if(!$('#adult').hidden){syncSleep();return}
  if(!$('#quiz').hidden||document.hidden||S.locked||!S.sleepAt)return;
  const left=S.sleepAt-Date.now(),start=!$('#start').hidden,talking=robo.classList.contains('talk'),party=!fx.hidden;
  if(left<=0){
    // direkt på startskärmen och kartan; i en uppgift först när belöningen är klar, dock senast efter GRACE
    if(start||(cur==='map'&&!busy)||(party&&partyEnd&&Date.now()-partyEnd>5000)||left<=-GRACE)fallAsleep();
    return}
  // Förvarna bara när Bippo är tyst och inget väntar på honom: say() avbryter en pågående replik och det som skulle hända efter den.
  if(left<=WARN&&!S.warned&&!start&&!talking&&(!busy||(party&&partyEnd))&&Date.now()-warnTry>12e3){
    warnTry=Date.now();sfx.yawn();say(T.sleepSoon,()=>{S.warned=true;save()})}
}
setInterval(sleepTick,1000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)sleepTick()});
