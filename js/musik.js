/* ---------- bakgrundsmusik: en egen, långsam speldosevaggvisa (slås på i vuxenmenyn) ---------- */
/* musik-start */
// Tretakt, ett slag i sekunden. Varje fras är fyra takter: ackord per takt och melodi som [slag, ton] (MIDI-nummer).
const MCH={C:[48,55,64],Am:[45,52,60],F:[41,48,57],G:[43,50,59]};
const MPH={
  a:{ch:['C','Am','F','G'],m:[[0,76],[2,79],[3,81],[5,76],[6,72],[8,69],[9,74]]},
  b:{ch:['Am','F','C','G'],m:[[0,84],[2,81],[3,79],[4,81],[6,76],[8,72],[9,74],[11,67]]},
  c:{ch:['F','C','Am','G'],m:[[0,81],[1,79],[2,76],[3,79],[6,72],[7,74],[8,76],[9,74]]},
  d:{ch:['F','G','C','C'],m:[[0,69],[2,72],[3,74],[5,67],[6,72]]},
};
const MSEQ=['abd','acd','cbd','bad'];
const mhz=n=>440*Math.pow(2,(n-69)/12);
function musicOut(c){const out=c.createGain(),lp=c.createBiquadFilter();lp.type='lowpass';lp.frequency.value=2400;out.connect(lp);lp.connect(c.destination);return out}
// speldosetonen: sinus med två svaga övertoner som dör ut snabbt
function musicPling(c,out,n,t,v){
  [[1,1,3.6],[2,.22,1.6],[4,.07,.5]].forEach(([h,a,d])=>{const o=c.createOscillator(),g=c.createGain();o.frequency.value=mhz(n)*h;
    g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v*a,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(out);o.start(t);o.stop(t+d+.05)});
}
// den varma tonen under: ackordet tonar sakta in och ut och glider in i nästa
function musicPad(c,out,ch,t){MCH[ch].forEach((n,i)=>{const o=c.createOscillator(),g=c.createGain();o.type='triangle';o.frequency.value=mhz(n);
  g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(i===2?.02:.032,t+1.4);g.gain.setValueAtTime(i===2?.02:.032,t+2.4);g.gain.linearRampToValueAtTime(.0001,t+4.4);o.connect(g);g.connect(out);o.start(t);o.stop(t+4.5)})}
// en takt i taget; st minns var i musiken vi är
function musicBar(c,out,st,t){
  if(!st.q.length)st.q=[...MSEQ[Math.floor(Math.random()*MSEQ.length)],'-'];
  const f=st.q[0];
  if(f==='-'){musicPad(c,out,st.bar?'F':'C',t);if(++st.bar>1){st.bar=0;st.q.shift()}return}
  const p=MPH[f],b=st.bar;musicPad(c,out,p.ch[b],t);
  p.m.filter(([s])=>s>=b*3&&s<b*3+3).forEach(([s,n])=>musicPling(c,out,n,t+s-b*3+Math.random()*.02,.085+Math.random()*.02));
  musicPling(c,out,MCH[p.ch[b]][1]+12,t+1,.03);musicPling(c,out,MCH[p.ch[b]][2]+12,t+2,.025);
  if(++st.bar>3){st.bar=0;st.q.shift()}
}
/* musik-slut */
const MVOL=.8,MDUCK=.3;
let mus=null;
function musicStop(now){
  if(!mus)return;const m=mus;mus=null;clearInterval(m.timer);
  if(now){try{m.out.disconnect()}catch(e){}return}
  const t=m.c.currentTime;m.out.gain.cancelScheduledValues(t);m.out.gain.setTargetAtTime(0,t,.15);setTimeout(()=>{try{m.out.disconnect()}catch(e){}},900);
}
// startar eller stoppar musiken så att den stämmer med inställningen; går att anropa hur ofta som helst
function musicSync(){
  if(!S.music||!ac||ac.state==='closed'||document.hidden){musicStop();return}
  if(mus&&mus.c===ac)return;
  musicStop(true);
  const c=ac,out=musicOut(c),m=mus={c,out,st:{q:[],bar:0},next:c.currentTime+.3};
  out.gain.value=0;musicDuck();
  const step=()=>{if(m.next<c.currentTime)m.next=c.currentTime+.1;while(m.next<c.currentTime+1.5){musicBar(c,out,m.st,m.next);m.next+=3}};
  m.timer=setInterval(step,400);step();
}
// Bippo ska alltid höras tydligt: musiken sänks mjukt när han pratar
function musicDuck(){if(!mus)return;const g=mus.out.gain,t=mus.c.currentTime,on=robo.classList.contains('talk');g.cancelScheduledValues(t);g.setTargetAtTime(on?MDUCK:MVOL,t,on?.15:.7)}
// tyst direkt när appen göms eller skärmen låses (annars fortsätter ljudet på iPhone), och igång igen när den visas
document.addEventListener('visibilitychange',()=>{if(document.hidden)musicStop(true);else musicSync()});
