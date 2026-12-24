{
const P=[
 {id:'atyaf',t:'Atyaf',s:'Ad reports a shop owner can act on',g:['2026','Web app'],
  go:[['Read the case study','atyaf.html'],['See it on Behance','https://www.behance.net/gallery/258108571/Atyaf-(-UXUI-case-study-)']],
  k:[['atyaf-dash.webp','Titles say the finding, not the page.','mac'],['atyaf-compare.webp','Compare is a button, not a setting.','mac'],['atyaf-alerts.webp','Every alert ends in an action with a number.','mac'],['atyaf-setup.webp','Setup asks how credit should be split, on a real order.','mac'],['atyaf-themes.webp','One set of Figma variables, light and dark.','mac']]},
 {id:'coil',t:'COIL',s:'Car maintenance centers, Makkah',g:['Live','Arabic website'],rtl:1,
  go:[['Read the case study','coil.html'],['Visit the live site','https://coil.sa']],
  k:[['coil-home-d.webp','The home page in dark mode, on a laptop and a phone.','duo','coil-signk-m.webp'],['coil-log-d.webp','The story page opens with a maintenance logbook.','mac'],['coil-groups-d.webp','Four doors into 98 services.','mac'],['coil-near-d.webp','The main branch, with its hours and what it offers.','mac'],['coil-services-d.webp','About 98 services, by group and by branch.','mac'],['coil-book-d.webp','Step one of three: pick a branch and a service.','mac'],['coil-services-m.webp','Picking services on a phone.','tel'],['coil-book-m.webp','Step one: branch and service.','tel'],['coil-day-m.webp','Step two: pick a day.','tel']]},
 {id:'sara',t:'Sara Alluhaibi',s:'Developer portfolio',g:['Live','Framer'],rtl:1,
  go:[['Read the case study','sara.html'],['Visit the live site','https://saraeng.site']],
  k:[['sara-home-d.webp','The character turns to follow the cursor.','duo','sara-home-m.webp'],['sara-work-d.webp','Projects, kept in folders.','mac'],['sara-editor-d.webp','She introduces herself in a code editor.','mac'],['sara-pkaust-d.webp','A project page, opened from its folder.','mac'],['sara-idea-d.webp','Four steps, from the idea to the first user.','mac'],['sara-work-m.webp','The folders on a phone.','tel'],['sara-case-m.webp','A case page on a phone.','tel'],['sara-editor-m.webp','The editor on a phone.','tel']]},
 {id:'dhai',t:'Dhai',s:'Solar energy app',g:['2025','Mobile app'],rtl:1,
  go:[['Read the case study','dhai.html'],['See it on Behance','https://www.behance.net/gallery/240665283/Dhai-']],
  k:[['dhai-home.webp','Home: how much power the house used today.','tel'],['dhai-panels.webp','Every panel, and the one that needs repair.','tel'],['dhai-panel.webp','One panel: what stopped it, and what it made.','tel'],['dhai-services.webp','Every service, one tap away.','tel'],['dhai-perf.webp','Consumption above, production below.','tel'],['dhai-wallet.webp','The wallet: what the panels saved, month by month.','tel'],['dhai-service.webp','Asking for maintenance.','tel']]},
 {id:'donatella',t:'Donatella',s:'Donut ordering app',g:['2026','Mobile app'],
  go:[['Read the case study','donatella.html'],['See it on Behance','https://www.behance.net/gallery/248238827/Donatella-UXUI-case-study']],
  k:[['dona-home.webp','Home: build a box, or pick from the popular ones.','tel'],['dona-donut.webp','One donut, with its price and rating.','tel'],['dona-dark3.webp','The cart, step one of three, in dark mode.','tel'],['dona-splash.webp','The first screen, with the mascot.','tel'],['dona-delivery.webp','Step two: collect it, or have it delivered.','tel'],['dona-done.webp','Order confirmed, and ready to track.','tel']]}
];
// one screen in its machine; phones share a row of their own
const shot=(p,[f,c,kind,x,h],j)=>{const alt=`${p.t} screen${p.rtl?', in Arabic':''}: ${c}`;return `<figure class="f-${kind}" data-f="${f}">${kind==='duo'?`<span class="duo">${Parts.mac(f,alt)}${Parts.tel(x,'')}</span>`:kind==='mac'?Parts.mac(f,alt):kind==='tel'?Parts.tel(f,alt):''}<figcaption>${c}</figcaption></figure>`};
const screens=p=>{const w=p.k.filter(s=>s[2]!=='tel'),t=p.k.filter(s=>s[2]==='tel');return (w.length?`<div class="shots">${w.map((s,j)=>shot(p,s,j)).join('')}</div>`:'')+(t.length?`<div class="shots tall">${t.map((s,j)=>shot(p,s,j)).join('')}</div>`:'')};
const cardsOf=p=>p.k.slice(0,4).reverse().map(([f,,kind])=>`<div class="card${kind==='tel'?' t':''}" data-f="${f}">${pic(f,'','card').replace('style="',`style="--p:${p.rtl?'100%':'0'};`)}</div>`).join('');
const grid=document.getElementById('grid');
grid.innerHTML=P.map((p,i)=>`<div class="fw"><div class="folder" tabindex="0" role="button" aria-label="Open ${p.t}: ${p.s}" id="${p.id}" data-i="${i}" ><div class="halo"></div><div class="back"></div><div class="cards">${cardsOf(p)}</div><div class="front"><div class="tags">${p.g.map(x=>`<span class="tag">${x}</span>`).join('')}</div><div class="meta"><div><h3>${p.t}</h3><small>${p.s}</small></div><span class="count">${p.k.length} screens</span></div></div></div><p class="gos">${p.go.filter((g,j)=>!j||p.g[0]==='Live').map(([l,u],j)=>j?`<a class="live" href="${u}" target="_blank" rel="noopener">Visit site <svg viewBox="0 0 18 18" aria-hidden="true"><path d="M4 14 14 4M7 4h7v7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg><span class="vh">: ${p.t} (new tab)</span></a>`:`<a class="more" href="${u}">Case study<span class="vh">: ${p.t}</span></a>`).join('')}</p></div>`).join('');

/* spring physics per element */
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
class S{constructor(v){this.v2=0;this.x=v;this.t=v}step(k=170,d=16){const a=-k*(this.x-this.t)-d*this.v2;this.v2+=a/60;this.x+=this.v2/60}}
const folders=[...grid.querySelectorAll('.folder')].map(el=>{
 const cards=[...el.querySelectorAll('.card')],front=el.querySelector('.front');
 const mk=()=>({x:new S(0),y:new S(0),r:new S(0),s:new S(.92)});
 return {el,front,cards,cs:cards.map(mk),f:{rx:new S(0),ty:new S(0)},on:false,mx:.5};
});
function targets(F){
 const n=F.cards.length;
 F.cs.forEach((c,i)=>{
  const mid=(n-1)/2,o=i-mid;
  if(F.on){c.x.t=o*58+(F.mx-.5)*24;c.y.t=-92-Math.abs(o)*-10-(o===0?14:0);c.r.t=o*9+(F.mx-.5)*4;c.s.t=1}
  else{c.x.t=o*6;c.y.t=-i*6;c.r.t=o*2;c.s.t=.92}
 });
 F.f.rx.t=F.on?-14:0;F.f.ty.t=F.on?6:0;
}
folders.forEach(F=>{
 targets(F);
 const set=v=>{F.on=v;F.el.classList.toggle('on',v);targets(F)};
 F.el.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')set(true)});
 F.el.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')set(false)});
 F.el.addEventListener('pointermove',e=>{const r=F.el.getBoundingClientRect();F.mx=(e.clientX-r.left)/r.width;F.front.style.setProperty('--mx',F.mx*100+'%');F.front.style.setProperty('--my',((e.clientY-r.top)/r.height*100-30)+'%');if(F.on)targets(F)});
 F.el.addEventListener('focus',()=>set(true));F.el.addEventListener('blur',()=>set(false));
 F.el.addEventListener('click',e=>{if(e.pointerType&&e.pointerType!=='mouse'&&!F.on){set(true);return}open(+F.el.dataset.i)});
 F.el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open(+F.el.dataset.i)}});
});
function tick(){
 for(const F of folders){
  F.cs.forEach((c,i)=>{for(const k of['x','y','r','s'])reduce?(c[k].x=c[k].t):c[k].step(k==='s'?260:150,k==='s'?20:14-i);F.cards[i].style.transform=`translate(${c.x.x}px,${c.y.x}px) rotate(${c.r.x}deg) scale(${c.s.x})`});
  for(const k of['rx','ty'])reduce?(F.f[k].x=F.f[k].t):F.f[k].step(200,18);
  F.front.style.transform=`translateY(${F.f.ty.x}px) rotateX(${F.f.rx.x}deg)`;
 }
 requestAnimationFrame(tick);
}
tick();


/* open a folder: its screens fly out into the case story */
const sheet=document.getElementById('sheet'),wrap=document.getElementById('wrap'),closeB=document.getElementById('close');
const rest=[document.querySelector('nav'),document.querySelector('main'),document.getElementById('contact')];
let opener=null,cur=-1;
const setHash=h=>{try{history.replaceState(null,'',h||location.pathname+location.search)}catch{}};
function fill(i){
 const p=P[i],n=(i+1)%P.length;cur=i;
 wrap.innerHTML=`<h2 id="sh">${p.t}</h2><p class="sub">${p.s}</p>
 <div class="go">${(p.go||[]).map(([l,u])=>`<a href="${u}"${u.startsWith('http')?` target="_blank" rel="noopener">${l}<span class="vh"> (new tab)</span>`:`>${l}`}</a>`).join('')}</div>
 ${screens(p)}
 <button type="button" class="next">Next: ${P[n].t}</button>`;
 wrap.scrollTop=0;
 wrap.querySelector('.next').onclick=()=>{fill(n);wrap.focus({preventScroll:true})};
 setHash('#'+p.id);
}
function open(i,fly=true){
 const F=folders[i];if(cur<0)opener=F.el;
 const from=F.cards.map(c=>c.getBoundingClientRect());
 fill(i);document.documentElement.classList.add('lock');sheet.classList.add('show');rest.forEach(e=>e.inert=true);wrap.focus({preventScroll:true});
 if(reduce||!fly)return;
 const to=[...wrap.querySelectorAll('.shots img')];
 F.cards.forEach((c,j)=>{
  const el=wrap.querySelector(`[data-f="${c.dataset.f}"]`)?.firstElementChild;if(!el)return;
  const b=el.getBoundingClientRect(),a=from[j];if(!b.width)return;
  el.animate([{transformOrigin:'0 0',transform:`translate(${a.left-b.left}px,${a.top-b.top}px) scale(${a.width/b.width})`},{transformOrigin:'0 0',transform:'none'}],{duration:620,delay:(F.cards.length-1-j)*45,easing:'cubic-bezier(.16,1,.3,1)',fill:'backwards'});
 });
}
function close(){
 if(cur<0)return;const back=folders[cur].el;cur=-1;
 sheet.classList.remove('show');document.documentElement.classList.remove('lock');rest.forEach(e=>e.inert=false);setHash('');
 (back||opener).focus();
}
closeB.onclick=close;addEventListener('keydown',e=>{if(e.key==='Escape')close()});
const fromHash=()=>{const i=P.findIndex(p=>'#'+p.id===location.hash);if(i>=0&&i!==cur)open(i,false)};
addEventListener('hashchange',fromHash);fromHash();
}
