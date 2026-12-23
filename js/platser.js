/* ---------- platser ---------- */
const PLACES=[
  {id:'nest',name:'Boet',x:95,y:450},
  {id:'forest',name:'Ormbunksskogen',x:300,y:397},
  {id:'volcano',name:'Melvins vulkan',x:95,y:344},
  {id:'lake',name:'Sjön',x:300,y:291},
  {id:'apple',name:'Äppelträdet',x:95,y:238},
  {id:'share',name:'Picknicken',x:300,y:185},
  {id:'fossils',name:'Fossilberget',x:95,y:132},
  {id:'cave',name:'Patriks hemliga monstergrotta',x:300,y:79},
  {id:'build',name:'Byggplatsen',x:95,y:26},
  {id:'train',name:'Bokstavståget',x:300,y:-27},
];
const R={nest:{L:[1,5],S:[3,10]},forest:{L:[1,6],S:[5,15]},volcano:{L:[1,6],S:[4,12]},lake:{L:[3,10],S:[8,20]},apple:{L:[2,5],S:[2,10]},share:{L:[1,3],S:[2,4]},fossils:{L:[10,20],S:[10,50]},cave:{L:[3,8],S:[5,12]},
  // Byggplatsen: c = klossar per rad, r = antal rader (antal = c × r)
  build:{L:{c:[3,4],r:[1,2]},S:{c:[4,5],r:[2,4]}}};
const pick=id=>rand(...R[id][S.mode]);
const range=id=>{const a=[];for(let n=Math.min(R[id].L[0],R[id].S[0]);n<=Math.max(R[id].L[1],R[id].S[1]);n++)a.push(n);return a};
const NUMS=Array.from({length:50},(_,i)=>sv(i+1));
const STAT=Object.values(T).filter(v=>typeof v==='string');
const DYN={nest:[T.nestRight],forest:[T.forestIntro,T.forestDone],volcano:[T.volcanoRight],lake:[T.lakeIntro,T.lakeDone],cave:[T.caveDone],fossils:[T.fosIntro,T.fosOnes,T.fosDone]};
const apPairs=()=>{const m=R.apple.S[1],a=[];for(let x=1;x<=m;x++)for(let y=1;x+y<=m;y++)a.push([x,y]);return a};
DYN.apple=[];DYN.share=[];DYN.build=[];DYN.train=[];
/* klossarnas färger och mönstren (index i färglistan) */
const BC=[{n:'röd',c:'#e63946'},{n:'blå',c:'#3a86ff'},{n:'gul',c:'#ffbe0b'},{n:'grön',c:'#43aa58'}];
const PATS={AB:[0,1],AAB:[0,0,1],ABB:[0,1,1],ABC:[0,1,2]};
const buildSizes=()=>{const o=new Set();for(const m of ['L','S']){const q=R.build[m];for(let c=q.c[0];c<=q.c[1];c++)for(let r=q.r[0];r<=q.r[1];r++)o.add(c*r)}return [...o]};
const buildPhrases=()=>{const o=[];buildSizes().forEach(n=>o.push(T.buildIntro(n),T.buildDone(n)));BC.forEach(b=>o.push(T.buildWrong(b.n)));
  for(const a of BC)for(const b of BC){if(a===b)continue;o.push(T.buildPattern([a.n,b.n]),T.buildPattern([a.n,a.n,b.n]),T.buildPattern([a.n,b.n,b.n]));for(const c of BC)if(c!==a&&c!==b)o.push(T.buildPattern([a.n,b.n,c.n]))}return o};
const sharePhrases=()=>{const o=[];for(let k=1;k<=4;k++){o.push(T.shareRight(k));for(const d of [2,3])o.push(T.shareIntro(d,d*k))}return o};
const applePhrases=()=>{const o=[];for(let n=1;n<=R.apple.S[1];n++)o.push(T.apStart(n),T.apPlus(n),T.apMinus(n));apPairs().forEach(([x,y])=>o.push(T.apPlusRight(x,y),T.apMinusRight(x+y,y)));return o};
const scenePhrases=id=>id==='sleep'?[T.sleepNow,T.sleepTap,T.welcomeBack]:id==='build'?buildPhrases():id==='train'?trainPhrases():id==='apple'?applePhrases():id==='share'?sharePhrases():id==='map'?[...NUMS,...STAT,...PLACES.map(p=>p.name+'!')]:(DYN[id]||[]).flatMap(f=>range(id).map(f));
window.allPhrases=()=>[...new Set([...scenePhrases('map'),...Object.keys(DYN).flatMap(scenePhrases)])];
const scenes={};
