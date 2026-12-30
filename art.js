// Frames, trees, thorns and roses. All drawn by code, so nothing here needs a picture.
(()=>{
const G="#d9a94f",{H}=window.KIT;
function rng(s){return()=>(s=(s*16807)%2147483647)/2147483647}
// a bare, twisted tree
function tree(seed,x,y,len,wid,ang,depth){const R=rng(seed);let o="",tips=[];
 const go=(x,y,l,w,a,d)=>{const b=a+(R()-.5)*.5,x2=x+Math.cos(b)*l,y2=y+Math.sin(b)*l,k=(R()-.5)*l*.55,cx=(x+x2)/2-Math.sin(b)*k,cy=(y+y2)/2+Math.cos(b)*k;
  o+=`<path d="M${x.toFixed()} ${y.toFixed()}Q${cx.toFixed()} ${cy.toFixed()} ${x2.toFixed()} ${y2.toFixed()}" stroke-width="${w.toFixed(1)}"/>`;
  if(!d){tips.push([x2,y2]);return}const n=d>2?2:2+(R()>.6);for(let i=0;i<n;i++)go(x2,y2,l*(.62+R()*.24),w*.62,b+(i-(n-1)/2)*(.62+R()*.6)+(R()-.5)*.3,d-1)};
 go(x,y,len,wid,ang,depth);return{o:`<g fill="none" stroke-linecap="round">${o}</g>`,tips}}
const rose=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-13 6c-10 2-13 9-14 14 9 1 15-3 17-11zM13 6c10 2 13 9 14 14-9 1-15-3-17-11z" fill="#1f4527" stroke="${G}" stroke-width=".8"/><circle r="15" fill="#4a081b"/><path d="M-14-3c-2-12 14-18 20-9 11-1 13 13 5 18-2 11-17 12-21 3-8 0-10-8-4-12z" fill="#8d1433"/><path d="M-9 3C-13-8 6-13 9-2S-3 10-5 2 4-4 4 1" fill="none" stroke="#e0607a" stroke-width="1.900" stroke-linecap="round"/></g>`;
// a thorn stem from bottom to top along x
const thorns=(x,y1,y2,dir)=>{let d=`M${x} ${y1}`,t="",up=y1,i=0;while(up>y2){const n=up-46,s=i%2?1:-1;d+=`C${x+s*13} ${up-15} ${x+s*13} ${up-31} ${x} ${n}`;t+=`<path d="M${x+s*8} ${up-17}l${s*9} -9l${-s*5} 14z"/>`;if(i%3===1)t+=`<path d="M${x+s*8} ${up-28}c${s*16} -12 ${s*22} 2 ${s*16} 12c${-s*10} 0 ${-s*16} -4 ${-s*16} -12z" fill="#1f4527" stroke="${G}" stroke-width=".8"/>`;up=n;i++}
 return`<path d="${d}" fill="none" stroke="#050308" stroke-width="7"/><path d="${d}" fill="none" stroke="#3c5a33" stroke-width="3.600"/><g fill="#8a9b5a">${t}</g>`};
const curl=(x,y,r,s=1,rot=0)=>`<path transform="translate(${x} ${y}) rotate(${rot}) scale(${s*r/20} ${r/20})" d="M-34 22C-30-6-14-20 2-20c14 0 20 12 16 22S0 12-3 4 4-8 9-3"/>`;
const span=`<g fill="none" stroke="${G}" stroke-width="1.800" stroke-linecap="round">${curl(62,-52,28)}${curl(138,-82,15,1,20)}${curl(32,14,13,-1,70)}<path d="M92-62c20-18 44-26 108-26M22 60C16 30 24 0 38-20M100-40c14-10 34-14 48-18M52-14c-6 10-10 22-14 36"/></g><g fill="${G}"><circle cx="205" cy="-88" r="3"/><circle cx="152" cy="-60" r="2.500"/><circle cx="180" cy="-76" r="2"/><circle cx="22" cy="66" r="2.500"/><path d="M96-94c10-6 18-2 22 4-8 4-16 4-22-4zM14-20c-6-10-4-18 2-24 5 8 6 16-2 24z"/></g>${rose(62,-52,.95)}`;
const WIN="M24 356V72C24-8 150-36 230-52C270-60 292-76 300-94C308-76 330-60 370-52C450-36 576-8 576 72V356z";
const L=tree(77,-6,392,120,30,-1.35,5),R=tree(911,606,392,104,26,-1.78,5);
const stars=(()=>{const r=rng(42);let o="";for(let i=0;i<34;i++)o+=`<circle cx="${(30+r()*540).toFixed()}" cy="${(-70+r()*190).toFixed()}" r="${(.7+r()*1.5).toFixed(1)}"/>`;return`<g fill="#fff3d6" opacity=".75">${o}</g>`})();
const bat=(x,y,s)=>`<path transform="translate(${x} ${y}) scale(${s})" d="M0 0c-5-9-14-13-24-10 5 3 6 7 5 12 6-4 11-3 14 2l5 4 5-4c3-5 8-6 14-2-1-5 0-9 5-12C14-13 5-9 0 0z" fill="#07040b"/>`;
document.body.insertAdjacentHTML("afterbegin",`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<clipPath id="arch"><path d="${WIN}"/></clipPath>
<radialGradient id="gl"><stop offset="0" stop-color="#ffc861" stop-opacity=".5"/><stop offset="1" stop-color="#ffc861" stop-opacity="0"/></radialGradient>
<radialGradient id="mg"><stop offset="0" stop-color="#ffe9cf" stop-opacity=".75"/><stop offset=".3" stop-color="#f0c6d4" stop-opacity=".3"/><stop offset="1" stop-color="#f0c6d4" stop-opacity="0"/></radialGradient>
<linearGradient id="wall" x1="0" x2="1" y1="0" y2=".35"><stop offset="0" stop-color="#dfe4ff" stop-opacity=".2"/><stop offset=".45" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".5"/></linearGradient>
<linearGradient id="dusk" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#05030a" stop-opacity=".85"/><stop offset=".6" stop-color="#05030a" stop-opacity=".12"/><stop offset="1" stop-color="#05030a" stop-opacity=".3"/></linearGradient>
<linearGradient id="mist" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#d9c8e6" stop-opacity="0"/><stop offset="1" stop-color="#d9c8e6" stop-opacity=".34"/></linearGradient>
<g id="span">${span}</g><g id="tl" stroke="#07040b">${L.o}</g><g id="tr" stroke="#07040b">${R.o}</g>
<g id="frame"><path fill-rule="evenodd" d="M0-110H600V380H0z${WIN}" fill="#0e0815"/><path d="${WIN}" fill="none" stroke="#050308" stroke-width="12"/><path d="${WIN}" fill="none" stroke="${G}" stroke-width="4"/><path d="M4-106H596V376H4z" fill="none" stroke="${G}" stroke-width="2.500"/><path d="M10-100H590V370H10z" fill="none" stroke="${G}" stroke-width=".9"/>
<use href="#span"/><use href="#span" transform="matrix(-1 0 0 1 600 0)"/>${thorns(22,362,86)}<g transform="matrix(-1 0 0 1 600 0)">${thorns(22,362,132)}</g>${rose(30,350,1.25)}${rose(62,362,.8)}${rose(16,310,.7)}${rose(570,350,1.25)}${rose(536,362,.8)}<path d="M300-108l9 12-9 14-9-14z" fill="#a3183a" stroke="${G}" stroke-width="1.500"/></g>
</defs></svg>`);
const rule=`<svg class="rule" viewBox="0 0 330 44" aria-hidden="true"><g fill="none" stroke="${G}" stroke-width="1.700" stroke-linecap="round"><g id="ru"><path d="M142 22C120 6 104 8 98 18s8 18 14 10-6-10-7-5M100 26C80 40 66 34 64 25s10-12 13-5M66 22H12"/></g><path transform="matrix(-1 0 0 1 330 0)" d="M142 22C120 6 104 8 98 18s8 18 14 10-6-10-7-5M100 26C80 40 66 34 64 25s10-12 13-5M66 22H12"/></g><path d="M12 18l5 4-5 4-5-4zM318 18l5 4-5 4-5-4z" fill="${G}"/>${rose(165,20,.95)}</svg>`.replace(' id="ru"','');
const ART={rule,plate(id,sky,src){const mx=id.length%2?452:148;
 return`<svg class="draw" viewBox="0 -110 600 490" aria-hidden="true"><g clip-path="url(#arch)">`+(src?`<image href="${src}" x="0" y="-110" width="600" height="490" preserveAspectRatio="xMidYMid slice"/>`:
 `<rect y="-110" width="600" height="490" fill="${sky}"/><rect y="-110" width="600" height="490" fill="url(#dusk)"/>${stars}<circle cx="${mx}" cy="42" r="170" fill="url(#mg)"/><circle cx="${mx}" cy="42" r="40" fill="#fbe9d2"/><path d="M${mx-14} 30a9 7 0 1 0 .1 0M${mx+12} 50a11 9 0 1 0 .1 0M${mx+10} 18a5 4 0 1 0 .1 0" fill="#dcbdb6"/>${bat(mx<300?250:330,8,.8)}${bat(mx<300?300:290,-22,.5)}<path d="M0 330C90 250 170 300 260 268S460 250 600 300V380H0z" fill="#07040b" opacity=".4"/>${window.SCENES[id]}<rect y="250" width="600" height="130" fill="url(#mist)"/>${id==="roland"||id==="cormoran"?"":(id==="hallvard"?"":`<use href="#tl" transform="translate(-6 392) scale(.86) translate(6 -392)"/>`)+`<use href="#tr" transform="translate(612 392) scale(.62 .8) translate(-606 -392)"/>`}`)+`</g><use href="#frame"/></svg>`}};
window.ART=ART;
document.querySelector(".orn").outerHTML=rule;
// the town at the bottom of the cover
(()=>{const r=rng(1234);const row=(y,n,c,sz,lit)=>{let o="",x=-20;while(x<1620){const w=(46+r()*44)*sz,h=(60+r()*95)*sz,rf=(38+r()*46)*sz,wins=[];if(lit)for(let a=0;a<2;a++)for(let b=0;b<2;b++)if(r()>.42)wins.push([w*(.2+a*.4),h*(.16+b*.4),w*.17,h*.13]);const hill=Math.sin(x/1600*Math.PI*2.6)*26;o+=H(Math.round(x),Math.round(y+hill),Math.round(w),Math.round(h),Math.min(98,Math.round(rf)),c,Math.round((r()-.5)*16),wins);x+=w+r()*26}return o};
document.querySelector(".skyline").innerHTML=`<svg viewBox="0 0 1600 420" preserveAspectRatio="xMidYMax slice">${row(300,0,"#3a2350",.85,0)}<path d="M0 290q400-60 800 0t800-10V420H0z" fill="#2a183d"/><rect y="180" width="1600" height="170" fill="url(#mist)"/>${row(378,0,"#1a0f28",1.05,1)}<path d="M740 420V170l-9 0Q762 90 768 8Q776 90 805 170h-9V420z" fill="#120a1c"/><circle cx="768" cy="196" r="20" fill="#ffe2a3"/><path d="M768 196v-15M768 196l-2-11" stroke="#120a1c" stroke-width="3"/><path d="M0 372q400-46 800 4t800-8V420H0z" fill="#08050d"/></svg>`;
const t=tree(5151,-10,1010,250,60,-1.42,6),t2=tree(808,40,-30,190,20,.95,4);
const apple=`<svg class="apple" viewBox="-54 -190 108 260" aria-hidden="true"><path d="M0-190V-26" stroke="${G}" stroke-width="2"/><path d="M0-22C22-36 50-24 46 8 42 38 20 52 2 44-18 52-42 36-46 8-48-24-22-36 0-22z" fill="#a3183a"/><path d="M0-22C22-36 50-24 46 8 42 38 20 52 2 44 26 30 32 0 14-24z" fill="#5d0d24"/><path d="M-46 4C-46-24-22-36 0-22 18-34 44-28 46 2 44 12 36 10 33 2S24-2 23 8s1 28-5 28-6-16-8-28-9-10-10 0-1 16-6 16-5-8-7-16-9-8-10 4-2 34-8 34-5-22-6-32S-45 16-46 4z" fill="#8fd143"/><path d="M-32-12c3-8 10-11 16-10" stroke="#f3ffd8" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M18 46c-5 9-5 14 0 14s5-5 0-14z" fill="#8fd143"/><path d="M0-26c4-16 20-20 32-16-4 12-18 20-32 16z" fill="#1f4527" stroke="${G}"/></svg>`;
document.querySelector(".hero h1").insertAdjacentHTML("beforebegin",apple);
const mk=a=>`<svg viewBox="0 0 420 1000" preserveAspectRatio="xMinYMax meet"><g stroke="#07040b">${t.o}</g><g stroke="#07040b">${t2.o}</g>${a}</svg>`;
document.querySelector(".wood").innerHTML=mk("")+mk("")})();
})();
