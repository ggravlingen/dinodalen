const $=s=>document.querySelector(s);
const svg=$('#svg'),panel=$('#pc'),fx=$('#fx'),robo=$('#robo');
const KEY='dinodalen.v1';
const S={mode:'L',sound:true,music:false,seen:false,last:null,
  // sovtimern: klockslag (ms) när spelet somnar (0 = av), valda minuter, om Bippo har förvarnat, och om alla sover (låst)
  sleepAt:0,sleepMin:0,warned:false,locked:false};
// klistermärken finns inte längre: gammal sparad data läses, men stickers tas bort
try{const d=JSON.parse(localStorage.getItem(KEY)||'{}');if(d&&typeof d==='object'){Object.assign(S,d);delete S.stickers}}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};

/* ---------- tal på svenska ---------- */
const ONES=['noll','ett','två','tre','fyra','fem','sex','sju','åtta','nio','tio','elva','tolv','tretton','fjorton','femton','sexton','sjutton','arton','nitton'];
const TENS=['','','tjugo','trettio','fyrtio','femtio','sextio','sjuttio','åttio','nittio'];
const sv=n=>n<20?ONES[n]:TENS[Math.floor(n/10)]+(n%10?ONES[n%10]:'');
window.numberToSwedish=sv;
const cnt=(n,one,many)=>n===1?one:sv(n)+' '+many;

const rand=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const once=f=>{let d=0;return()=>{if(!d){d=1;f()}}};
