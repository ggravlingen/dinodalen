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
/* Ny version? Spelet frågar servern (förbi alla cacher) vilken version som ligger ute: när sidan
   öppnas, när appen kommer fram igen och när man går till kartan (högst var femte minut).
   Finns en nyare laddas sidan om, direkt på startskärmen, annars nästa gång man går till kartan,
   så att ingen avbryts mitt i en uppgift. */
let swReg=null,newVer=false,lastCheck=0;
function checkVer(force){
  const mine=$('#ver').dataset.v;
  if(newVer||!/^\d/.test(mine)||!navigator.onLine||(!force&&Date.now()-lastCheck<3e5))return;
  lastCheck=Date.now();
  if(swReg)swReg.update().catch(()=>{});
  fetch('index.html?v='+Date.now(),{cache:'no-store'}).then(r=>r.ok?r.text():'').then(t=>{
    const m=t.match(/id="ver" data-v="([^"]+)"/);
    if(m&&/^\d/.test(m[1])&&m[1]!==mine){
      // bara ett omladdningsförsök per ny version, så att sidan aldrig laddar om i en loop
      try{if(sessionStorage.getItem('dinodalen.reload')===m[1])return;sessionStorage.setItem('dinodalen.reload',m[1])}catch(e){}
      newVer=true;if(!$('#start').hidden)location.reload()}
  }).catch(()=>{});
}
addEventListener('load',()=>checkVer(true));
document.addEventListener('visibilitychange',()=>{if(!document.hidden)checkVer(true)});
