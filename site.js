(()=>{
const $=(q,r=document)=>r.querySelector(q),M=window.MEN,S=window.SCENES,town=$("#town"),dlg=$("#book"),count=$(".count"),find=$(".find");
const GLOVE='<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M13 37V23L6 16c-2-3 2-6 5-3l3 3V6c0-4 5-4 5 0v8V4c0-4 5-4 5 0v10V6c0-4 5-4 5 0v11l1-6c1-4 5-3 5 1l-3 17-3 8z" fill="#fff" stroke="#6d5a80" stroke-width="1.4"/><path d="M13 32h17" stroke="#6d5a80" stroke-width="1.6"/></svg>';
// where each glove is hiding on his painting, in % from the left and top
const SPOT={"ansgar": [38, 68], "barnaby": [71, 80], "hallvard": [63, 61], "cormoran": [63, 54], "lucan": [72, 73], "gaspard": [33, 74], "tobias": [61, 67], "vasily": [44, 77], "jafar": [36, 80], "auric": [35, 83], "roland": [34, 82]};
// a man's painting loads when his place is about to scroll into view
const hang=s=>{const m=M.find(x=>"at-"+x.id===s.id),id="places/"+(m.secret&&!open?"gap":m.id);if(have(id))pic(id,src=>{$(".draw",s).outerHTML=draw(m.id,src)})};
const near=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){near.unobserve(e.target);hang(e.target)}}),{rootMargin:"1400px"});
let got=new Set,open=false;
try{const s=JSON.parse(localStorage.getItem("ua-gloves")||"{}");got=new Set((s.got||[]).filter(i=>SPOT[i]));open=!!s.open}catch(e){}
const save=()=>{try{localStorage.setItem("ua-gloves",JSON.stringify({got:[...got],open}))}catch(e){}};
const N=Object.keys(SPOT).length;
const cache={};
function pic(path,cb){if(path in cache){if(cache[path])cb(cache[path]);return}const ext=["webp","jpg","png"];let i=0;const t=new Image;t.onload=()=>{cache[path]=t.src;cb(t.src)};t.onerror=()=>{if(++i<ext.length)t.src=`img/${path}.${ext[i]}`;else cache[path]=""};t.src=`img/${path}.${ext[0]}`}
const have=(path)=>(window.PICS||[]).includes(path);
const draw=(id,src)=>ART.plate(id,M.find(m=>m.id===id).sky,src);
M.forEach((m,i)=>{
 const s=document.createElement("section"),next=(M[i+1]||{sky:"#33142a"}).sky,dk=c=>`color-mix(in srgb,${c} 46%,#08050d)`;s.className="stop";s.id="at-"+m.id;s.style.setProperty("--a",dk(m.sky));s.style.setProperty("--b",dk(next));
 if(m.secret)s.classList.add(open?"open":"shut");
 s.innerHTML=`<div class="wrap"><div class="scene">${draw(m.id)}</div><div class="txt"></div></div>${i<M.length-1?ART.rule:""}`;
 town.append(s);fill(m,s);
 near.observe(s);
 if(SPOT[m.id]&&!got.has(m.id)){const b=document.createElement("button");b.className="glove";b.setAttribute("aria-label","A white glove");b.innerHTML=GLOVE;b.style.left=SPOT[m.id][0]+"%";b.style.top=SPOT[m.id][1]+"%";b.onclick=()=>{b.classList.add("got");got.add(m.id);save();tally(true)};$(".scene",s).append(b)}
});
function fill(m,s){const t=$(".txt",s);
 if(m.secret&&!open){t.innerHTML=`<h2>Nothing</h2><p class="as">Between two houses</p><p class="hook">There's a gap here. It's about three feet wide. You could've sworn that there was a door in it a minute ago.</p>`;return}
 t.innerHTML=`<h2>${m.name}</h2><p class="as">${m.as}</p><p class="hook">${m.hook}</p><button class="read">Read his story</button>`;$(".read",t).onclick=()=>show(m);
 if(have("men/"+m.id+"-face")){t.classList.add("has");const b=document.createElement("button");b.className="cameo";b.setAttribute("aria-label","Read "+m.name+"'s story");b.innerHTML=`<img src="img/men/${m.id}-face.webp" alt="" width="240" height="300" loading="lazy">`;b.onclick=()=>show(m);t.prepend(b)}}
const st=document.createElement("div");st.className="stalk";st.setAttribute("aria-hidden","true");town.append(st);
const grow=()=>{const c=$("#at-barnaby");st.style.height=c.offsetTop+c.offsetHeight*.8+"px"};grow();addEventListener("resize",grow);document.fonts&&document.fonts.ready.then(grow);new ResizeObserver(grow).observe(town);
function unlock(go){open=true;save();const m=M.find(x=>x.secret),s=$("#at-"+m.id);s.classList.remove("shut");s.classList.add("open");fill(m,s);hang(s);tally();if(go)s.scrollIntoView({block:"center"})}
function tally(now){
 count.hidden=!got.size||open;count.innerHTML=GLOVE+`${got.size} of ${N} gloves`;
 if(open){find.innerHTML=`<h3>You found the house that nobody sees</h3><p>It's the thin white house between Ja'far's and Auric's. He's delighted. He's never had a visitor before.</p><button class="plain">Go and see him</button>`;$("button",find).onclick=()=>$("#at-percival").scrollIntoView({block:"center"});return}
 find.innerHTML=`<h3>Somebody keeps dropping his gloves</h3><p>They're white, and there's one at every man's place, ${N} in all. You've found ${got.size}. If you find the lot, you'll see who lives in the gap between two houses on Lantern Street.</p><button class="plain">I give up, just show me</button>`;$("button",find).onclick=()=>unlock(true);
 if(now&&got.size===N)setTimeout(()=>unlock(true),700)}
tally();
const calm=matchMedia("(prefers-reduced-motion:reduce)").matches;
function show(m){
 const link=(window.BOT_LINKS||{})[m.id];
 dlg.innerHTML=`<div class="cover"><div class="shutit"><button>Shut the book</button></div><img class="ban" src="img/banners/${m.id}.${calm?"jpg":"webp"}?v=2" alt="" width="900" height="300"><div class="spread"><div class="leaf"><h2 id="bname">${m.name}</h2><p class="as">${m.as}</p><div class="face"></div><h3>The way they tell it</h3><p class="told">${m.told}</p><h3>The way it was</h3><p>${m.was}</p>${link?`<a class="play" href="${link}">Play ${m.name.split(" ")[0]}</a>`:""}</div><div class="leaf">${ART.rule}<p class="say">\u201c${m.say}\u201d</p><h3>Ten ways to meet him</h3><ol class="ways">${m.ch.map(c=>`<li>${c}</li>`).join("")}</ol></div></div><div class="torn"><h3>${m.secret?"The page he's never dared to read":"The page that somebody tore out"}</h3><p>${m.end}</p></div></div>`;
 const f=$(".face",dlg);f.innerHTML=draw(m.id);
 if(have("men/"+m.id))pic("men/"+m.id,src=>{f.innerHTML="";f.classList.add("photo");const im=new Image;im.src=src;im.alt=m.name;f.append(im)});
 $(".shutit button",dlg).onclick=()=>dlg.close();
 if(!dlg.open)dlg.showModal();dlg.scrollTop=0;history.replaceState(null,"","#"+m.id)}
dlg.addEventListener("close",()=>history.replaceState(null,"",location.pathname));
dlg.addEventListener("click",e=>{if(e.target===dlg)dlg.close()});
const mo=$(".moods"),pk=$(".picks");
window.MOODS.forEach(([t,ids],i)=>{const b=document.createElement("button");b.textContent=t;b.setAttribute("aria-pressed","false");b.onclick=()=>{mo.querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",x===b));pk.innerHTML="";ids.forEach(id=>{const m=M.find(x=>x.id===id),c=document.createElement("button");c.innerHTML=`<b>${m.name}</b>${m.hook}`;c.onclick=()=>show(m);pk.append(c)})};mo.append(b);if(!i)b.click()});
function hash(){const m=M.find(x=>x.id===location.hash.slice(1));if(m){if(m.secret&&!open)unlock();show(m)}}
addEventListener("hashchange",hash);hash();
})();
