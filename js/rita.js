/* ---------- ritfunktioner ---------- */
const bg=(sky,ground,h)=>`<rect x="-2000" y="-2000" width="4400" height="${2000+h}" fill="${sky}"/><rect x="-2000" y="${h}" width="4400" height="3000" fill="${ground}"/>`;
const cloud=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})" fill="#fff" opacity=".9"><ellipse cx="0" cy="0" rx="34" ry="16"/><ellipse cx="-22" cy="4" rx="20" ry="12"/><ellipse cx="22" cy="4" rx="22" ry="12"/><ellipse cx="4" cy="-10" rx="18" ry="14"/></g>`;
const sun=(x,y)=>`<circle cx="${x}" cy="${y}" r="34" fill="#ffd166"/><circle cx="${x}" cy="${y}" r="46" fill="#ffd166" opacity=".3"/>`;
const fern=(x,y,s=1,c='#3f8f46')=>`<g transform="translate(${x} ${y}) scale(${s})" fill="${c}"><path d="M0 0 Q-10 -60 -50 -90 Q-14 -70 4 0Z"/><path d="M0 0 Q10 -70 46 -100 Q16 -72 6 0Z"/><path d="M0 0 Q-2 -80 6 -120 Q8 -80 6 0Z"/><path d="M0 0 Q-30 -30 -70 -36 Q-30 -22 2 2Z"/><path d="M2 0 Q34 -28 70 -30 Q34 -16 4 4Z"/></g>`;
function dino({x=0,y=0,s=1,c='#5cb85c',a='#f4a261',flip=false,sleep=false}={}){
  const k=flip?-s:s;
  return `<g class="dino" transform="translate(${x} ${y}) scale(${k} ${s})">
<path d="M-28 4 Q-70 -4 -88 -28 Q-66 18 -22 26Z" fill="${c}"/>
<path d="M-24 -14 l6 -12 l6 11 l6 -13 l6 13 l6 -12 l6 11" fill="${a}"/>
<rect x="-20" y="24" width="14" height="22" rx="7" fill="${c}"/><rect x="6" y="24" width="14" height="22" rx="7" fill="${c}"/>
<ellipse cx="0" cy="8" rx="34" ry="27" fill="${c}"/>
<ellipse cx="8" cy="15" rx="20" ry="15" fill="#fff" opacity=".35"/>
<path d="M20 6 q10 6 15 -1" stroke="${c}" stroke-width="7" stroke-linecap="round" fill="none"/>
<ellipse cx="30" cy="-22" rx="27" ry="21" fill="${c}"/>
${sleep?'<path d="M32 -27 q6 5 12 0" stroke="#222" stroke-width="2.8" fill="none" stroke-linecap="round"/>':'<circle cx="38" cy="-28" r="6.5" fill="#fff"/><circle cx="40" cy="-28" r="3.3" fill="#222"/>'}
<path d="M42 -12 Q49 -7 55 -14" stroke="#222" stroke-width="2.6" fill="none" stroke-linecap="round"/>
<circle cx="24" cy="-13" r="4.5" fill="#ff8fa3" opacity=".6"/>
</g>`}
const robot=()=>`<line x1="0" y1="-52" x2="0" y2="-66" stroke="#5c6f7b" stroke-width="4"/><circle class="ant" cx="0" cy="-66" r="7" fill="#e63946"/>
<rect class="arm l" x="-46" y="8" width="12" height="38" rx="6" fill="#8fa3ad"/><rect class="arm r" x="34" y="8" width="12" height="38" rx="6" fill="#8fa3ad"/>
<rect x="-24" y="56" width="16" height="14" rx="4" fill="#5c6f7b"/><rect x="8" y="56" width="16" height="14" rx="4" fill="#5c6f7b"/>
<rect x="-34" y="0" width="68" height="60" rx="14" fill="#b9cbd3"/>
<rect class="scr" x="-24" y="10" width="48" height="36" rx="8" fill="#1f3b4d"/>
<path class="robostar" d="M0 15l3.5 7.2 7.9.9-5.8 5.4 1.5 7.8L0 32.4l-7.1 3.9 1.5-7.8-5.8-5.4 7.9-.9z" fill="#ffd166"/>
<rect x="-40" y="-52" width="80" height="54" rx="18" fill="#d5e3ea"/>
<rect x="-46" y="-36" width="8" height="20" rx="4" fill="#8fa3ad"/><rect x="38" y="-36" width="8" height="20" rx="4" fill="#8fa3ad"/>
<circle cx="-16" cy="-28" r="11" fill="#fff"/><circle cx="16" cy="-28" r="11" fill="#fff"/><circle cx="-14" cy="-27" r="6" fill="#1f3b4d"/><circle cx="18" cy="-27" r="6" fill="#1f3b4d"/><circle cx="-12" cy="-29" r="2" fill="#fff"/><circle cx="20" cy="-29" r="2" fill="#fff"/>
<rect class="mouth" x="-14" y="-12" width="28" height="7" rx="3.5" fill="#1f3b4d"/>
<circle cx="-30" cy="-12" r="5" fill="#ff8fa3" opacity=".6"/><circle cx="30" cy="-12" r="5" fill="#ff8fa3" opacity=".6"/>`;
const COLS=['#7bc96f','#f28482','#6fb7c9','#f6bd60','#b79ced','#ff9f68'];
const baby=c=>`<circle r="17" fill="${c}"/><path d="M-12 -12 l4 -9 l5 7 l4 -9 l4 9" fill="#f4a261"/><circle cx="6" cy="-4" r="4.5" fill="#fff"/><circle cx="7" cy="-4" r="2.3" fill="#222"/><path d="M2 7 q6 4 11 -2" stroke="#222" stroke-width="2.2" fill="none" stroke-linecap="round"/>`;
const egg=i=>`<ellipse rx="26" ry="33" fill="#fff4dc" stroke="#d8c49b" stroke-width="2"/><circle cx="-9" cy="-10" r="5" fill="${COLS[i%6]}" opacity=".7"/><circle cx="8" cy="4" r="6" fill="${COLS[(i+2)%6]}" opacity=".7"/><circle cx="-4" cy="16" r="4" fill="${COLS[(i+4)%6]}" opacity=".7"/>`;
const shell='<path d="M-26 0 l8 -8 l8 8 l9 -9 l9 9 l8 -8 l10 8 A26 33 0 0 1 -26 0Z" fill="#fff4dc" stroke="#d8c49b" stroke-width="2"/>';
const leafP='<path d="M0 -17 Q16 0 0 17 Q-16 0 0 -17Z" fill="#2e8b3e"/><path d="M0 -13 V13" stroke="#a7e08a" stroke-width="2.2"/>';
const rock='<circle r="19" fill="#6d6875"/><circle cx="-6" cy="-6" r="6" fill="#9a94a3"/><circle cx="7" cy="6" r="3" fill="#4f4a57"/>';
const bone='<g fill="#fffaf0" stroke="#c9b79c" stroke-width="1.2"><rect x="-13" y="-3.5" width="26" height="7" rx="3.5"/><circle cx="-14" cy="-4" r="4.5"/><circle cx="-14" cy="4" r="4.5"/><circle cx="14" cy="-4" r="4.5"/><circle cx="14" cy="4" r="4.5"/></g>';
function bundle(){let h='';for(let k=0;k<10;k++){const x=2+k*3.8;h+=`<rect x="${x}" y="4" width="3" height="110" rx="1.5" fill="#fffaf0" stroke="#c9b79c" stroke-width=".6"/><circle cx="${x+1.5}" cy="4" r="2.6" fill="#fffaf0"/><circle cx="${x+1.5}" cy="114" r="2.6" fill="#fffaf0"/>`}return h+'<rect x="-1" y="52" width="43" height="9" rx="3" fill="#e63946"/>'}
/* Patriks lilla snälla monster: tittar fram bakom en sten i grottan */
/* superhjältevalpen som flyger förbi vid Melvins vulkan (blå mantel och blå keps), tittar åt höger */
const superdog=`<g class="cape"><path d="M14 -10 Q-22 -26 -72 -22 Q-60 -10 -68 0 Q-56 6 -64 16 Q-24 14 10 4Z" fill="#2f6fdb"/><path d="M14 -10 Q-22 -26 -72 -22 Q-40 -12 10 0Z" fill="#1f4fa8" opacity=".45"/><path d="M-44 -6 l2 4 4.4.5 -3.3 3 1 4.3 -4.1-2.3 -4.1 2.3 1-4.3 -3.3-3 4.4-.5z" fill="#ffd166"/></g>
<path d="M-26 -4 Q-40 -10 -46 -24 Q-36 -20 -24 -12Z" fill="#5a3a22"/>
<rect x="-50" y="6" width="26" height="11" rx="5.5" fill="#d9a25f" transform="rotate(12 -38 11)"/>
<ellipse cx="-4" cy="3" rx="32" ry="17" fill="#d9a25f"/>
<path d="M-34 -2 Q-20 -16 8 -14 Q14 -6 6 -2 Q-16 -6 -34 2Z" fill="#5a3a22"/>
<ellipse cx="2" cy="10" rx="20" ry="8" fill="#f6e2c0"/>
<rect x="24" y="5" width="32" height="11" rx="5.5" fill="#d9a25f"/><rect x="20" y="13" width="30" height="10" rx="5" fill="#d9a25f"/>
<circle cx="56" cy="10.5" r="6" fill="#f6e2c0"/><circle cx="50" cy="18" r="5.5" fill="#f6e2c0"/>
<g transform="translate(34 -14) scale(1.15)">
 <path d="M-14 -12 L-20 -40 L-2 -20Z" fill="#d9a25f"/><path d="M-13 -16 L-17 -33 L-6 -20Z" fill="#f2b8a0"/>
 <path d="M6 -18 L16 -42 L20 -14Z" fill="#d9a25f"/><path d="M9 -19 L15 -35 L17 -17Z" fill="#f2b8a0"/>
 <circle cx="0" cy="0" r="20" fill="#d9a25f"/>
 <path d="M-20 -2 Q-18 -18 -2 -20 Q-6 -8 -16 6Z" fill="#5a3a22" opacity=".85"/>
 <ellipse cx="17" cy="7" rx="13" ry="9.5" fill="#f6e2c0"/><ellipse cx="10" cy="-1" rx="9" ry="8" fill="#f6e2c0"/>
 <ellipse cx="28" cy="3" rx="5.5" ry="4.2" fill="#222"/>
 <path d="M16 13 Q22 17 28 12" stroke="#222" stroke-width="2.2" fill="none" stroke-linecap="round"/>
 <circle cx="7" cy="-6" r="6.5" fill="#fff"/><circle cx="8.5" cy="-5.5" r="4.4" fill="#5a3a22"/><circle cx="9" cy="-5.5" r="2.4" fill="#111"/><circle cx="10.5" cy="-8" r="1.5" fill="#fff"/>
 <circle cx="4" cy="6" r="3.6" fill="#ff8fa3" opacity=".6"/>
 <path d="M-15 -12 Q-10 -30 6 -28 Q20 -26 20 -14 Q2 -18 -15 -12Z" fill="#2f6fdb"/><path d="M14 -16 Q26 -18 32 -12 Q22 -10 16 -12Z" fill="#1f4fa8"/>
 <path d="M2 -26 l2 4 4.4.5 -3.3 3 1 4.3 -4.1-2.3 -4.1 2.3 1-4.3 -3.3-3 4.4-.5z" fill="#ffd166"/>
</g>`;
const monster=`<g class="mbody"><path d="M-14 -24 l-6 -14 l12 8Z M14 -24 l6 -14 l-12 8Z" fill="#f6bd60"/><ellipse cx="0" cy="0" rx="28" ry="30" fill="#7fd1b9"/><ellipse cx="0" cy="8" rx="17" ry="15" fill="#b8eadb"/>
<g class="meyes"><circle cx="-10" cy="-8" r="8" fill="#fff"/><circle cx="10" cy="-8" r="8" fill="#fff"/><circle cx="-9" cy="-7" r="4" fill="#1f3b4d"/><circle cx="11" cy="-7" r="4" fill="#1f3b4d"/><circle cx="-8" cy="-9" r="1.4" fill="#fff"/><circle cx="12" cy="-9" r="1.4" fill="#fff"/></g>
<path d="M-8 6 Q0 13 8 6" stroke="#1f3b4d" stroke-width="2.6" fill="none" stroke-linecap="round"/><circle cx="-18" cy="3" r="4" fill="#ff8fa3" opacity=".6"/><circle cx="18" cy="3" r="4" fill="#ff8fa3" opacity=".6"/>
<path class="mhand" d="M24 -2 q12 -10 10 -22" stroke="#7fd1b9" stroke-width="8" fill="none" stroke-linecap="round"/></g>`;
const ffP='<circle class="halo" r="20" fill="#fff59d"/><circle class="core" r="7"/><ellipse cx="-6" cy="-6" rx="6" ry="3.5" fill="#cfd8ff" opacity=".7"/><ellipse cx="6" cy="-6" rx="6" ry="3.5" fill="#cfd8ff" opacity=".7"/>';
const brachio=`<g class="ztail"><path d="M50 -5 Q110 -10 135 30 Q100 12 50 22Z" fill="#6fb7c9"/></g>
<rect x="-48" y="12" width="18" height="48" rx="8" fill="#5aa3b5"/><rect x="28" y="12" width="18" height="48" rx="8" fill="#5aa3b5"/>
<ellipse cx="0" cy="0" rx="66" ry="40" fill="#6fb7c9"/>
<rect x="-26" y="16" width="18" height="46" rx="8" fill="#6fb7c9"/><rect x="10" y="16" width="18" height="46" rx="8" fill="#6fb7c9"/>
<ellipse cx="0" cy="10" rx="40" ry="20" fill="#fff" opacity=".25"/>
<g class="zneck"><path d="M-42 -14 Q-74 -120 -58 -212 L-30 -212 Q-44 -120 -6 -22 Z" fill="#6fb7c9"/><ellipse cx="-34" cy="-16" rx="26" ry="18" fill="#6fb7c9"/>
<g class="head"><ellipse cx="-56" cy="-218" rx="32" ry="19" fill="#6fb7c9"/><g class="zeye"><circle cx="-54" cy="-226" r="6" fill="#fff"/><circle cx="-56" cy="-226" r="3" fill="#222"/></g><path d="M-84 -212 Q-74 -205 -64 -210" stroke="#222" stroke-width="2.6" fill="none" stroke-linecap="round"/><circle cx="-70" cy="-214" r="4" fill="#ff8fa3" opacity=".6"/></g></g>`;

/* små ikoner (för kartan och panelen) */
const ICON={
  nest:`<ellipse cx="0" cy="16" rx="36" ry="13" fill="#8a5a35"/><g transform="translate(-15 2) scale(.38)">${egg(0)}</g><g transform="translate(15 2) scale(.38)">${egg(2)}</g><g transform="translate(0 -4) scale(.42)">${egg(4)}</g><path d="M-34 14 Q0 30 34 14" stroke="#6b4226" stroke-width="5" fill="none"/>`,
  forest:`${fern(0,30,.42)}<g transform="translate(14 22) scale(.5)">${leafP}</g>`,
  volcano:`<polygon points="-36,28 -12,-16 12,-16 36,28" fill="#8d5a3b"/><ellipse cx="0" cy="-16" rx="12" ry="4" fill="#ff6b35"/><path d="M-4 -16 q-2 12 2 18 q4 -8 2 -18z" fill="#ff6b35"/><circle cx="-10" cy="-28" r="5" fill="#6d6875"/><circle cx="12" cy="-34" r="4" fill="#6d6875"/>`,
  lake:`<defs><clipPath id="dunkclip"><rect x="-40" y="-60" width="80" height="72"/></clipPath></defs><ellipse cx="0" cy="12" rx="38" ry="18" fill="#4ea8de"/><ellipse class="ripple" cx="0" cy="12" rx="14" ry="4" fill="none" stroke="#d6f0ff" stroke-width="2.5" opacity="0"/><g clip-path="url(#dunkclip)"><g class="dunk"><g transform="scale(.75)">${baby('#7bc96f')}</g></g></g>`,
  fossils:`<ellipse cx="0" cy="20" rx="36" ry="14" fill="#a0673e"/><g transform="translate(0 -4) rotate(-20) scale(1.2)">${bone}</g>`,
  apple:`<rect x="-6" y="0" width="12" height="30" rx="4" fill="#8a5a35"/><circle cx="0" cy="-10" r="30" fill="#5aa64a"/><circle cx="-12" cy="-14" r="6" fill="#e63946"/><circle cx="10" cy="-20" r="6" fill="#e63946"/><circle cx="8" cy="2" r="6" fill="#e63946"/><path d="M-34 30 h68" stroke="#a0673e" stroke-width="4"/>`,
  share:`<path d="M-38 30 L-28 -2 H28 L38 30Z" fill="#e76f51"/><path d="M-33 14 H33 M-12 -2 L-14 30 M12 -2 L14 30" stroke="#fff" stroke-width="5" opacity=".7"/><g transform="translate(-10 -10) rotate(-30) scale(.75)">${leafP}</g><g transform="translate(8 -14) rotate(25) scale(.75)">${leafP}</g><g transform="translate(0 -4) rotate(80) scale(.75)">${leafP}</g>`,
  train:`<path d="M-40 27 H40" stroke="#6b4226" stroke-width="4"/><g transform="translate(-37 24) scale(.44)"><path d="M13 -42 L10 -64 H28 L25 -42Z" fill="#3d4b5c"/><path d="M44 -12 V-86 H82 V-12Z" fill="#c1121f"/><rect x="52" y="-76" width="22" height="26" rx="3" fill="#fff4dc"/><rect x="6" y="-46" width="42" height="34" rx="10" fill="#e63946"/><g fill="#4a4e57"><circle cx="20" cy="-6" r="9"/><circle cx="39" cy="-6" r="9"/><circle cx="66" cy="-8" r="12"/></g></g>${[['A','#6fb7c9',2],['B','#7bc96f',22]].map(([c,f,x])=>`<rect x="${x}" y="-2" width="18" height="21" rx="3" fill="${f}"/><circle cx="${x+5}" cy="21" r="4" fill="#4a4e57"/><circle cx="${x+13}" cy="21" r="4" fill="#4a4e57"/><text x="${x+9}" y="15" text-anchor="middle" style="font:800 18px 'Baloo 2',sans-serif;fill:#fff">${c}</text>`).join('')}`,
  build:`<ellipse cx="0" cy="30" rx="40" ry="9" fill="#fff"/><path d="M-30 -8 L0 -34 L30 -8Z" fill="#b5543c"/><path d="M-30 -8 L0 -34 L30 -8 L24 -8 L0 -28 L-24 -8Z" fill="#fff"/><rect x="-24" y="-8" width="16" height="12" rx="2" fill="#e63946"/><rect x="-8" y="-8" width="16" height="12" rx="2" fill="#3a86ff"/><rect x="8" y="-8" width="16" height="12" rx="2" fill="#e63946"/><rect x="-24" y="4" width="16" height="12" rx="2" fill="#3a86ff"/><rect x="-8" y="4" width="16" height="12" rx="2" fill="#e63946"/><rect x="8" y="4" width="16" height="12" rx="2" fill="#3a86ff"/><rect x="-24" y="16" width="16" height="12" rx="2" fill="#e63946"/><rect x="-8" y="16" width="16" height="12" rx="2" fill="#3a86ff"/><rect x="8" y="16" width="16" height="12" rx="2" fill="#e63946"/><circle cx="0" cy="-17" r="5" fill="#ffd166"/><circle cx="-32" cy="-26" r="2.5" fill="#fff"/><circle cx="30" cy="-36" r="2" fill="#fff"/><circle cx="34" cy="0" r="2.5" fill="#fff"/>`,
  cave:`<path d="M-38 30 Q-36 -32 0 -34 Q36 -32 38 30Z" fill="#3a3357"/><path d="M-20 30 Q-18 -8 0 -10 Q18 -8 20 30Z" fill="#14122a"/><g class="mblink"><circle cx="-6" cy="12" r="4.5" fill="#fff"/><circle cx="6" cy="12" r="4.5" fill="#fff"/><circle cx="-5" cy="13" r="2.2" fill="#14122a"/><circle cx="7" cy="13" r="2.2" fill="#14122a"/></g><circle cx="-14" cy="-2" r="2.5" fill="#fff59d"/>`,
};
const leafIcon=`<svg viewBox="-20 -20 40 40" aria-hidden="true">${leafP}</svg>`;
const babyIcon=`<svg viewBox="-22 -24 44 44" aria-hidden="true">${baby('#7bc96f')}</svg>`;
const boneIcon=`<svg viewBox="-20 -20 40 40" aria-hidden="true"><g transform="rotate(-30)">${bone}</g></svg>`;
const ffIcon=`<svg viewBox="-22 -22 44 44" aria-hidden="true"><g class="ff on">${ffP}</g></svg>`;
const eggIcon=`<svg viewBox="-30 -36 60 72" aria-hidden="true">${egg(1)}</svg>`;
const rockIcon=`<svg viewBox="-22 -22 44 44" aria-hidden="true">${rock}</svg>`;
