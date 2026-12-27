/* ---------- ljudeffekter ---------- */
/* Ljudet kan fastna när hörlurar kopplas in eller ur (eller efter ett samtal): då byggs
   ljudmotorn upp igen. audio() körs vid varje tryck, så nästa tryck får igång ljudet. */
let ac=null,acBad=false,retro=false;
/* iPhone i tyst läge stänger av Web Audio, som om det vore ringsignaler. Spelet ber därför om
   "uppspelning" (som musik), så att Bippo hörs ändå. iOS 17+: audioSession. Äldre iOS: ett
   osynligt <audio>-element med tystnad i loop gör samma sak; det startas vid första trycket. */
function playbackSession(){try{if(navigator.audioSession&&navigator.audioSession.type!=='playback')navigator.audioSession.type='playback'}catch(e){}}
playbackSession();
let quiet=null;
function quietLoop(){
  if(navigator.audioSession||(quiet&&!quiet.paused))return;
  if(!quiet){
    const n=800,b=new Uint8Array(44+n),v=new DataView(b.buffer),w=(o,t)=>[...t].forEach((c,i)=>b[o+i]=c.charCodeAt(0));
    w(0,'RIFF');v.setUint32(4,36+n,true);w(8,'WAVEfmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);
    v.setUint32(24,8000,true);v.setUint32(28,8000,true);v.setUint16(32,1,true);v.setUint16(34,8,true);w(36,'data');v.setUint32(40,n,true);b.fill(128,44);
    quiet=document.createElement('audio');quiet.id='quiet';quiet.loop=true;quiet.preload='auto';quiet.setAttribute('playsinline','');quiet.setAttribute('x-webkit-airplay','deny');
    quiet.src=URL.createObjectURL(new Blob([b],{type:'audio/wav'}));
  }
  const p=quiet.play();if(p&&p.catch)p.catch(()=>{});
}
function mkAudio(){
  hush();musicStop(true);playbackSession();
  try{if(ac&&ac.state!=='closed')ac.close().catch(()=>{})}catch(e){}
  ac=null;vin=null;bufs.clear();acBad=false;
  try{ac=new(window.AudioContext||window.webkitAudioContext)()}catch(e){}
  if(ac)ac.onstatechange=()=>{if(ac&&ac.state!=='running'&&ac.state!=='suspended')acBad=true};
}
function audio(){
  quietLoop();
  if(!ac||acBad||ac.state==='closed')mkAudio();
  if(ac&&ac.state!=='running'){const p=ac.resume();if(p&&p.catch)p.catch(()=>{acBad=true})}
  musicSync();
}
// Safari på iPhone räknar inte alltid pointerdown som ett tryck som får starta ljud, så även touchend och click.
['pointerdown','touchend','click'].forEach(e=>document.addEventListener(e,audio,true));
navigator.mediaDevices?.addEventListener?.('devicechange',()=>{acBad=true});
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&ac&&ac.state!=='running'){const p=ac.resume();if(p&&p.catch)p.catch(()=>{acBad=true})}});
function tone(f1,f2,d,type='sine',v=.18,delay=0){if(!ac||!S.sound)return;if(retro){type='square';v=Math.min(v,.08)}const t=ac.currentTime+delay,o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(f1,t);o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+d+.05)}
function noise(d,v=.2,f=1200,delay=0){if(!ac||!S.sound)return;const t=ac.currentTime+delay,len=Math.floor(ac.sampleRate*d),b=ac.createBuffer(1,len,ac.sampleRate),ch=b.getChannelData(0);for(let i=0;i<len;i++)ch[i]=(Math.random()*2-1)*(1-i/len);const s=ac.createBufferSource();s.buffer=b;const fl=ac.createBiquadFilter();fl.type='lowpass';fl.frequency.value=f;const g=ac.createGain();g.gain.value=v;s.connect(fl);fl.connect(g);g.connect(ac.destination);s.start(t)}

const sfx={
  pop:()=>tone(380,900,.12),
  crack:()=>{noise(.15,.35,3000);tone(900,300,.08,'square',.05)},
  roar:()=>{tone(150,55,1,'sawtooth',.12);noise(1,.25,450)},
  chime:()=>[523,659,784,1047].forEach((f,i)=>tone(f,f*1.001,.4,'triangle',.15,i*.1)),
  splash:()=>noise(.35,.3,1600),
  chomp:()=>{tone(220,120,.08,'square',.07);tone(220,110,.08,'square',.07,.14)},
  boop:()=>tone(300,180,.18,'triangle',.15),
  dig:()=>noise(.25,.4,700),
  bell:k=>{const f=440*Math.pow(2,k/12);tone(f,f*1.001,.6,'sine',.16)},
  toot:()=>[0,.32].forEach((d,i)=>[440,554,659].forEach(f=>tone(f,f*.99,i?.7:.22,'triangle',.09,d))),
  choo:()=>[0,.22,.42,.6,.77,.93].forEach(d=>noise(.09,.13,1600,d)),
  yawn:()=>tone(520,170,1.1,'triangle',.09),
  snore:()=>tone(90,60,.8,'sawtooth',.05),
  burp:()=>{tone(150,70,.38,'sawtooth',.13);tone(120,60,.3,'square',.05,.08);noise(.3,.1,320)},
  whoosh:()=>{noise(.6,.22,2400);tone(260,820,.5,'sine',.04)},
  clack:()=>{tone(1400,900,.05,'square',.06);noise(.06,.25,5000)},
  rattle:()=>[0,.11,.2,.34].forEach((d,i)=>tone(1500-i*170,1000-i*90,.05,'triangle',.09,d)),
  spray:()=>noise(1.6,.1,2600),
  tiny:()=>[0,.14,.28,.42].forEach((d,i)=>tone(i%2?760:620,i%2?800:650,.07,'triangle',.08,d)),
  groove:()=>[196,0,294,247,196,0,330,294].forEach((f,i)=>{if(f)tone(f,f*1.001,.2,'triangle',.11,i*.25);if(i%2)noise(.04,.07,5000,i*.25)}),
  giggle:()=>[0,.09,.18].forEach((d,i)=>tone(700+i*120,900+i*120,.07,'sine',.12,d)),
  beep:()=>{tone(1200,1200*1.001,.05,'square',.04);tone(1600,1600*1.001,.05,'square',.04,.07)},
};
