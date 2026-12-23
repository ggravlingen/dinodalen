/* ---------- Bippos röst: förinspelade filer (Piper, rösten Alma) genom robotfilter ---------- */
let gen=0,cur=null,again=null,busy=false,sayId=0,curSrc=null,vin=null,MAN=null;
const manP=fetch('voice/manifest.json').then(r=>r.ok?r.json():{}).catch(()=>({})).then(m=>MAN=m);
const bufs=new Map();
function load(text){
  if(bufs.has(text))return bufs.get(text);
  const p=manP.then(()=>{const f=MAN[text];if(!f||!ac)return null;
    return fetch('voice/'+f).then(r=>r.arrayBuffer()).then(a=>new Promise((ok,no)=>ac.decodeAudioData(a,ok,no)))})
   .catch(()=>null).then(b=>{if(!b)bufs.delete(text);return b});
  bufs.set(text,p);return p;
}
function preload(list){list.forEach(t=>load(t))}
function robotIn(){
  if(vin)return vin;
  const out=ac.createGain();out.gain.value=1.1;out.connect(ac.destination);vin=ac.createGain();
  const dry=ac.createGain();dry.gain.value=.33;vin.connect(dry);dry.connect(out);
  const rm=ac.createGain();rm.gain.value=0;const o=ac.createOscillator();o.frequency.value=68;o.connect(rm.gain);o.start();vin.connect(rm);
  const wet=ac.createGain();wet.gain.value=.9;rm.connect(wet);wet.connect(out);
  const dl=ac.createDelay(.05);dl.delayTime.value=.011;const fb=ac.createGain();fb.gain.value=.5;wet.connect(dl);dl.connect(fb);fb.connect(dl);
  const dg=ac.createGain();dg.gain.value=.6;dl.connect(dg);dg.connect(out);
  return vin;
}
function talk(on,id){if(on||id===sayId){robo.classList.toggle('talk',on);svg.classList.toggle('talk',on);musicDuck()}}
function hush(){sayId++;robo.classList.remove('talk');svg.classList.remove('talk');if(curSrc){curSrc.onended=null;try{curSrc.stop()}catch(e){}curSrc=null}musicDuck()}
window.__missing=[];
function say(text,then,retry){
  hush();
  const g=gen,id=sayId;
  const fin=once(()=>{if(id!==sayId)return;talk(false,id);curSrc=null;if(then&&g===gen)then()});
  if(/\s/.test(text))sfx.beep();
  talk(true,id);
  load(text).then(b=>{
    if(id!==sayId)return;
    if(!b){if(MAN&&!MAN[text])window.__missing.push(text);setTimeout(fin,500);return}
    if(ac.state!=='running')audio();
    const src=ac.createBufferSource();src.buffer=b;src.connect(robotIn());src.onended=fin;curSrc=src;src.start();
    // Står ljudklockan still trots att ljudet ska spelas har ljudet fastnat: bygg om och försök en gång till.
    const t0=ac.currentTime,ctx=ac;
    setTimeout(()=>{if(id===sayId&&ctx===ac&&ac.currentTime-t0<.05&&!retry){acBad=true;audio();say(text,then,true)}},600);
    setTimeout(fin,(b.duration+1.5)*1000);
  });
}
function later(ms,f){const g=gen;setTimeout(()=>{if(g===gen)f()},ms)}
