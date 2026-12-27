/* start */
$('#herosvg').innerHTML=dino({x:-20,y:0,s:1,c:'#8fd17a'})+`<g transform="translate(70 22) scale(.7)">${baby('#f6bd60')}</g><g transform="translate(-80 30) scale(.5)">${egg(1)}</g>`;
function boot(d){
  if(d&&typeof d==='object'&&d.mode){Object.assign(S,d);delete S.stickers}
  $('#go').onclick=()=>{audio();preload(scenePhrases('map'));sfx.chime();$('#start').hidden=true;go('map');if(cur!=='map')return;say(S.seen?T.welcomeBack:T.welcome);S.seen=true;save()};
  // sover alla redan? Då visas natten direkt, utan startskärm
  if(S.locked){$('#start').hidden=true;go('sleep')}
}
window.claude?.hot?.snapshot?.(()=>JSON.parse(JSON.stringify(S)));
window.claude?.hot?.ready?window.claude.hot.ready(boot):boot(window.claude?.hot?.data??{});
// bara den publicerade sidan: lokalt skulle cachen visa gamla filer medan man utvecklar
if('serviceWorker' in navigator&&/^\d/.test($('#ver').dataset.v))addEventListener('load',()=>navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(r=>{swReg=r}).catch(()=>{}));
/* Ny version? Spelet frågar servern vilken version som ligger ute: när sidan öppnas, när appen
   kommer fram igen och när man går till kartan (högst var femte minut). Finns en nyare laddas sidan om
   direkt på startskärmen och när appen öppnas på kartan, annars nästa gång man går till kartan, så att
   ingen avbryts mitt i en uppgift. GitHubs servrar kan ge den gamla sidan i några minuter efter en
   publicering: då försöker spelet igen, men laddar aldrig om sig självt mer än en gång i minuten. */
let swReg=null,newVer=false,lastCheck=0,verTimer=0;
const VERWAIT=6e4,VERKEY='dinodalen.reload';
const askVer=()=>fetch('index.html?v='+Date.now(),{cache:'no-store'}).then(r=>{if(!r.ok)throw Error(r.status);return r.text()}).then(t=>{
  const m=t.match(/id="ver" data-v="(\d[^"]*)"/);if(!m)throw Error('ingen version');return m[1]});
// Safari kan tappa det första anropet när appen vaknar eller nätet just kommit tillbaka: prova en gång till
const latest=()=>askVer().catch(()=>new Promise(r=>setTimeout(r,800)).then(askVer));
function reloadNew(force){
  // utan sessionStorage går det inte att veta när sidan senast laddades om: ladda då bara om när någon ber om det
  try{if(!force&&Date.now()-(+sessionStorage.getItem(VERKEY)||0)<VERWAIT)return false;sessionStorage.setItem(VERKEY,Date.now())}catch(e){if(!force)return false}
  location.reload();return true;
}
function useNew(opened){
  const free=$('#adult').hidden&&$('#quiz').hidden,idle=!$('#start').hidden||(opened&&cur==='map');
  if(free&&idle&&reloadNew())return;
  clearTimeout(verTimer);if(!$('#start').hidden)verTimer=setTimeout(()=>useNew(),VERWAIT+1000);
}
function checkVer(force,opened){
  const mine=$('#ver').dataset.v;
  if(!/^\d/.test(mine))return;
  if(newVer){useNew(opened);return}
  if(!navigator.onLine||(!force&&Date.now()-lastCheck<3e5))return;
  lastCheck=Date.now();
  if(swReg)swReg.update().catch(()=>{});
  latest().then(v=>{if(v!==mine){newVer=true;useNew(opened)}}).catch(()=>{});
}
addEventListener('load',()=>checkVer(true));
document.addEventListener('visibilitychange',()=>{if(!document.hidden)checkVer(true,true)});
