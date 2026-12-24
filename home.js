{
const P=[
 {id:'atyaf',t:'Atyaf',s:'Web app case study, 2026',d:'Checks what ad platforms claim against a store\'s real orders.',pic:'atyaf-dash.webp',alt:'Atyaf overview: revenue, biggest movers and a headline that says what changed'},
 {id:'coil',t:'COIL',s:'Arabic website for car maintenance',d:'I organised 98 services into a booking with three steps.',pic:'coil-home-d.webp',phone:'coil-signk-m.webp',alt:'COIL in Arabic, in dark mode: the red octagon on a laptop, and the lit storefront sign on a phone',live:['coil.sa','https://coil.sa']},
 {id:'dhai',t:'Dhai',s:'Arabic app for solar homes, 2025',d:'From a stopped panel to a booked repair. I was a product designer in a team of five.',tels:['dhai-panel.webp','dhai-home.webp','dhai-wallet.webp'],alt:'Three Dhai screens in Arabic: a panel that stopped, the energy used today, and the wallet'},
 {id:'sara',t:'Sara Alluhaibi',s:'Arabic portfolio for a developer',d:'She adds and edits her projects herself, without code.',pic:'sara-home-d.webp',phone:'sara-work-m.webp',alt:'Sara Alluhaibi portfolio in Arabic: a waving 3D character on a laptop, and the project folders on a phone',live:['saraeng.site','https://saraeng.site']},
 {id:'donatella',t:'Donatella',s:'Donut ordering app, 2026',d:'Six of seven people wanted to know what\'s available, so the app tells them.',tels:['dona-donut.webp','dona-home.webp','dona-cart.webp'],wire:1,alt:'Three Donatella screens, drawn over the wireframes they came from: one donut, the home screen and the cart'}
];
const esc=s=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const list=document.getElementById('list');
list.innerHTML=P.map((p,i)=>{const u=p.id+'.html',l=i%2?' l':'';
 return `<li${p.demo?' class="has"':''}><span class="dot" aria-hidden="true"></span><div class="w"><h3><a href="${u}">${esc(p.t)}</a></h3><p class="k">${esc(p.s)}</p><p class="d">${esc(p.d)}</p><p class="gos"><a class="more" href="${u}">Case study<span class="vh">: ${esc(p.t)}</span></a>${p.live?`<a class="live" href="${p.live[1]}" target="_blank" rel="noopener">Visit site <svg viewBox="0 0 18 18" aria-hidden="true"><path d="M4 14 14 4M7 4h7v7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg><span class="vh">: ${esc(p.t)} (new tab)</span></a>`:''}</p></div><a class="pic dev" href="${u}" tabindex="-1">${p.tels?`<span class="trio" role="img" aria-label="${esc(p.alt)}">${p.tels.map(f=>p.wire?Pen.two(f.replace('dona','wire'),f,''):Parts.tel(f,'')).join('').replace(/sizes="[^"]*"/g,`sizes="${PICSZ.trio}"`)}</span>`:p.phone?`<span class="duo${l}">${Parts.mac(p.pic,esc(p.alt))}${Parts.tel(p.phone,'')}</span>`:Parts.mac(p.pic,esc(p.alt))}</a>${p.demo?Parts.atyaf():''}</li>`}).join('');
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
Parts.wire(list,reduce);
list.querySelectorAll('.trio:has(.two)').forEach(t=>Pen.scroll(t));
// the screen you open travels to the top of its case
list.addEventListener('click',e=>{const a=e.target.closest('a[href$=".html"]');if(a&&!a.target){const d=a.closest('li').querySelector('.dev>*');if(d)d.style.viewTransitionName='shot'}});
addEventListener('pageshow',()=>list.querySelectorAll('.dev>*').forEach(d=>d.style.viewTransitionName=''));
const NS='http://www.w3.org/2000/svg';
const work=document.getElementById('work'),wsvg=document.getElementById('wline'),wpath=document.getElementById('wpath');
const mobile=()=>innerWidth<=760;const start0=()=>mobile()?36:work.clientWidth/2;
let wlen=0,rows=[],endX=0;
function workPath(){
 const W=work.clientWidth,H=work.clientHeight,wr=work.getBoundingClientRect();
 wsvg.setAttribute('viewBox',`0 0 ${W} ${H}`);
 const pts=[[start0(),0]];
 const h2=document.getElementById('wh').getBoundingClientRect();
 if(!mobile())pts.push([start0(),h2.bottom-wr.top+30]);
 rows=[...list.children].map((li,i)=>{const r=li.querySelector('.dot').getBoundingClientRect();const p=[r.left-wr.left+r.width/2,r.top-wr.top+r.height/2];pts.push(p);return {li,y:p[1]}});
 const last=pts[pts.length-1];endX=last[0];pts.push([last[0],H]);
 // catmull-rom to bezier
 let d=`M${pts[0][0]} ${pts[0][1]}`;
 for(let i=0;i<pts.length-1;i++){const p0=pts[i-1]||pts[i],p1=pts[i],p2=pts[i+1],p3=pts[i+2]||p2,k=6;
  d+=` C${p1[0]+(p2[0]-p0[0])/k} ${p1[1]+(p2[1]-p0[1])/k} ${p2[0]-(p3[0]-p1[0])/k} ${p2[1]-(p3[1]-p1[1])/k} ${p2[0]} ${p2[1]}`}
 wpath.setAttribute('d',d);wlen=wpath.getTotalLength();wpath.style.strokeDasharray=wlen;scrollDraw();
}
function scrollDraw(){
 const r=work.getBoundingClientRect();
 const p=reduce?1:Math.max(0,Math.min(1,(innerHeight*.7-r.top)/r.height));
 wpath.style.strokeDashoffset=wlen*(1-p);
 const wn=document.getElementById('wnib');if(!reduce&&p>0&&p<1){const q=wpath.getPointAtLength(wlen*p);wn.setAttribute('transform',`translate(${q.x} ${q.y})`);wn.style.opacity=1}else wn.style.opacity=0;
 const yNow=p*r.height;rows.forEach(o=>{const on=o.y<=yNow+2;o.li.classList.toggle('on',on);if(on&&!reduce){const m=o.li.querySelector('.menu');if(m)Parts.sweep(m)}});
}


// skills stack
const SK=[
 ['Product design','Atyaf, from the first survey to a tested prototype.','atyaf-dash.webp','atyaf.html'],
 ['UX research','42 surveys, 5 interviews, 86 notes.','','atyaf.html#research'],
 ['UI design','Alerts that say what changed, what it costs and what to do.','atyaf-alerts.webp','atyaf.html#decisions'],
 ['Design systems','46 semantic variables behind light and dark.','atyaf-themes.webp','atyaf.html#system'],
 ['Prototyping','843 links in Figma, tested with five people.','atyaf-test.webp','atyaf.html#test'],
 ['Web design','COIL and Sara Alluhaibi, both live.','coil-services-d.webp','coil.html']];
const skl=document.getElementById('skl'),say=document.getElementById('say'),skills=document.getElementById('skills');
skl.innerHTML=SK.map(([t,d,,u],i)=>`<li style="--i:${i}"><a href="${u}">${esc(t)}<span class="vh">: ${esc(d)}</span></a></li>`).join('');
const pics=document.getElementById('pics'),flood=document.getElementById('flood');
pics.innerHTML=SK.map(k=>!k[2]?'<div class="nt" id="nt"></div>':Parts.mac(k[2],'')).join('');
let ski=-1,held=false;
const pick=i=>{if(i===ski)return;ski=i;
 [...skl.children].forEach((li,j)=>li.classList.toggle('on',j===i));
 [...pics.children].forEach((m,j)=>m.classList.toggle('on',j===i));
 say.textContent=SK[i][1]};
[...skl.children].forEach((li,i)=>{const a=li.firstChild;a.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){held=true;pick(i)}});a.addEventListener('focus',()=>{held=true;pick(i)})});
skl.addEventListener('pointerleave',()=>held=false);skl.addEventListener('focusout',()=>held=false);
function skillsScroll(){
 const r=skills.getBoundingClientRect(),span=r.height-innerHeight;
 // the drop starts where the pen line ends and covers the screen just as the section pins
 const q=reduce?(r.top<=innerHeight*.5?1:0):Math.max(0,Math.min(1,1-r.top/(innerHeight*.7))),full=q>=1;
 skills.classList.toggle('full',full||reduce);skills.classList.toggle('in',q>.45||reduce);
 flood.style.clipPath=!full&&q>0?`circle(${Math.pow(q,1.7)*Math.hypot(innerWidth,innerHeight)}px at ${endX}px ${r.top}px)`:'circle(0 at 0 0)';
 const p=Math.max(0,Math.min(.999,-r.top/(span||1)));
 if(!held)pick(Math.floor(p*SK.length));
}

// process cards, pinned sideways
const ST=[
 ['Listen','I talk to the people who\'ll use it and find where they get stuck.','42 surveys and 5 interviews.','86 notes, four themes'],
 ['Map','I settle flows and structure in wireframes before any colour.','I cut seven attribution models to four.','Seven models, four kept'],
 ['Design','I design every state too: empty, loading, offline and errors.','50+ screens, light and dark.','50+ screens, light and dark'],
 ['Test','I watch people use it, then change what stopped them.','21 of 25 tasks finished without help.','21 of 25 tasks without help'],
 ['Hand off','Developers get specs, variables and a walk-through.','one variable change updates every screen.','One variable, every screen']];
// each picture is the Atyaf number itself: 86 marks, 7 lines, 52 frames, 25 dots
const C='currentColor',DR=[
 ()=>{const g=[24,22,20,20];let n=0,o='';g.forEach((k,q)=>{for(let i=0;i<k;i++,n++){const a=n*2.4,x=8+q*61+(i%5)*10,y=18+Math.floor(i/5)*13;o+=`<rect class="note" x="${x}" y="${y}" width="8" height="10" rx="1.5" fill="${C}" style="--n:${n};--dx:${(Math.sin(a*5.1)*70).toFixed(0)}px;--dy:${(Math.cos(a*3.3)*46).toFixed(0)}px;--a:${(Math.sin(a)*70).toFixed(0)}deg"/>`}});return o},
 ()=>[0,1,2,3,4,5,6].map(i=>{const y=8+i*14,k=[1,1,0,1,0,1,0][i];return `<path class="ln" pathLength="1" d="M14 50 C70 50 70 ${y} 126 ${y} H222" fill="none" stroke="${C}" stroke-width="${k?4.5:1.5}" stroke-linecap="round" style="--n:${i*8}"/>`+(k?`<circle class="pop" cx="224" cy="${y}" r="6" fill="${C}" style="--n:${40+i*8}"/>`:`<path class="pop" d="M170 ${y-6}l12 12M182 ${y-6}l-12 12" stroke="${C}" stroke-width="2.5" stroke-linecap="round" style="--n:${40+i*8}"/>`)}).join('')+`<circle cx="14" cy="50" r="9" fill="${C}"/>`,
 ()=>Array.from({length:52},(_,i)=>{const x=4+i%13*18,y=6+Math.floor(i/13)*24,d=i%13>6||(i%13===6&&i%2);return `<rect class="pop" x="${x}" y="${y}" width="14" height="19" rx="2.5" fill="${d?C:'none'}" stroke="${C}" stroke-width="1.8" style="--n:${i}"/>`}).join(''),
 ()=>Array.from({length:25},(_,i)=>`<circle class="pop" cx="${76+i%5*22}" cy="${10+Math.floor(i/5)*20}" r="7.5" fill="${[12,16,18,22].includes(i)?'none':C}" stroke="${C}" stroke-width="2" style="--n:${i*2}"/>`).join(''),
 ()=>`<rect x="6" y="32" width="38" height="38" rx="8" fill="${C}"/>`+[['M44 51C90 51 90 14 136 14',0],['M44 51C90 51 90 51 136 51',8],['M44 51C90 51 90 88 136 88',16]].map(([d,n])=>`<path class="ln" pathLength="1" d="${d}" fill="none" stroke="${C}" stroke-width="2.5" style="--n:${n}"/>`).join('')+`<rect class="pop" x="138" y="2" width="76" height="24" rx="12" fill="${C}" style="--n:50"/><g class="pop" style="--n:58"><rect x="138" y="39" width="46" height="24" rx="12" fill="none" stroke="${C}" stroke-width="2.5"/><circle cx="172" cy="51" r="8" fill="${C}"/></g><g class="pop" style="--n:66"><rect x="139" y="76" width="76" height="24" rx="5" fill="none" stroke="${C}" stroke-width="2.5"/><path d="M148 82v12" stroke="${C}" stroke-width="2.5"/></g>`];
const how=document.getElementById('how'),track=document.getElementById('track'),hsvg=document.getElementById('hline'),hpath=document.getElementById('hpath');
track.insertAdjacentHTML('beforeend',ST.map(([t,d,k,cap],i)=>`<button type="button" class="card" aria-pressed="false" aria-label="Step ${i+1}, ${esc(t)}. Show details"><span class="in"><span class="face front" aria-hidden="true"><span class="n">${i+1}</span><span class="dr"><svg viewBox="0 0 240 102" aria-hidden="true">${DR[i]()}</svg><span class="cap">${esc(cap)}</span></span><span><span class="t">${esc(t)}</span><span class="hint">${'<svg viewBox="0 0 22 22" aria-hidden="true"><path d="M4 11a7 7 0 0 1 12-5l2 2M18 4v4h-4M18 11a7 7 0 0 1-12 5l-2-2M4 18v-4h4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>'}Flip card</span></span></span><span class="face back"><span class="bt">${esc(t)}</span><span class="bp">${esc(d)}</span><span class="ev"><b>On Atyaf:</b> ${esc(k)}</span></span></span></button>`).join(''));
document.getElementById('nt').innerHTML=`<svg viewBox="0 0 240 80" aria-hidden="true">${DR[0]()}</svg>`;
const cards=[...track.querySelectorAll('.card')];
cards.forEach(c=>c.addEventListener('click',()=>{const on=c.getAttribute('aria-pressed')!=='true';c.setAttribute('aria-pressed',on);c.setAttribute('aria-label',c.getAttribute('aria-label').replace(on?'Show':'Hide',on?'Hide':'Show'))}));
if(reduce)cards.forEach(c=>c.classList.add('seen'));else{const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('seen');io.unobserve(e.target)}}),{threshold:.55});cards.forEach(c=>io.observe(c))}
let hlen=0;
function howLayout(){
 const W=track.scrollWidth,H=track.clientHeight;
 hsvg.setAttribute('width',W);hsvg.setAttribute('viewBox',`0 0 ${W} ${H}`);
 const tr=track.getBoundingClientRect();
 const pts=cards.map((c,i)=>{const r=c.getBoundingClientRect();return [r.left-tr.left+r.width/2,i%2?H-14:22]});
 pts.unshift([0,40]);pts.push([W,H*.5]);
 let d=`M${pts[0][0]} ${pts[0][1]}`;
 for(let i=0;i<pts.length-1;i++){const a=pts[i],b=pts[i+1],m=(a[0]+b[0])/2;d+=` C${m} ${a[1]} ${m} ${b[1]} ${b[0]} ${b[1]}`}
 hpath.setAttribute('d',d);hlen=hpath.getTotalLength();hpath.style.strokeDasharray=hlen;
 howScroll();
}
function howScroll(){
 const r=how.getBoundingClientRect(),p=Math.max(0,Math.min(1,(innerHeight*.85-r.top)/(r.height*.9)));
 hpath.style.strokeDashoffset=reduce||innerWidth<=1180?0:hlen*(1-p);
}
const step=dir=>{const w=cards[0].getBoundingClientRect().width+28;track.scrollBy({left:dir*w,behavior:reduce?'auto':'smooth'})};
document.getElementById('prev').onclick=()=>step(-1);document.getElementById('next').onclick=()=>step(1);
track.addEventListener('keydown',e=>{if(innerWidth>1180)return;if(e.key==='ArrowRight'){e.preventDefault();step(1)}if(e.key==='ArrowLeft'){e.preventDefault();step(-1)}});

// what the page does as it scrolls
function layout(){workPath();howLayout();skillsScroll()}
let raf=0;
addEventListener('scroll',()=>{if(!raf)raf=requestAnimationFrame(()=>{raf=0;scrollDraw();skillsScroll();howScroll()})},{passive:true});
const go=()=>{layout();const ro=new ResizeObserver(layout);ro.observe(work);ro.observe(track);
 if(location.hash.length>1){const t=document.getElementById(location.hash.slice(1));if(t)setTimeout(()=>t.scrollIntoView({behavior:'instant'}),300)}};
(document.fonts?document.fonts.ready:Promise.resolve()).then(go,go);
}
