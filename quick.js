{
const SEC=6000,still=matchMedia('(prefers-reduced-motion:reduce)').matches,M=Parts.mac,T=Parts.tel,trio=a=>`<span class="trio">${a.map(f=>T(f,'')).join('')}</span>`;
// background, text, clock colour, title, line, picture
const S=[
 ['#FAEDE6','#1F1612','#F0420E','I\'m Ahmed. I design products in Arabic and English.','Product designer in Egypt, working remotely.',trio(['dhai-home.webp','dona-dark2.webp','coil-signk-m.webp'])],
 ['#1F1612','#FFF8F4','#F0420E','I start with research and test before handoff.','On Atyaf: 42 surveys, 5 interviews and a usability test with five people.',M('atyaf-dash.webp','')],
 ['#F0420E','#1F1612','#FFF8F4','98 services, booked in three steps.','COIL\'s Arabic website, live at coil.sa.',`<span class="duo">${M('coil-home-d.webp','')}${T('coil-signk-m.webp','')}</span>`],
 ['#F3D3C4','#1F1612','#C93507','When something breaks, the app says what to do.','Dhai names the solar panel that stopped, then helps book the repair.',trio(['dhai-panels.webp','dhai-panel.webp','dhai-service.webp'])]
];
const MAIL='ahmedgamal2883@gmail.com';
const ic=(d,c='')=>`<svg class="${c}" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
const q=document.createElement('dialog');q.id='quick';q.setAttribute('aria-label','Ahmed Gamal in 30 seconds');
q.innerHTML=S.map(([b,c,t,h,p,v],i)=>`<section class="qs${b==='#1F1612'?' dk':''}" style="--b:${b};--c:${c}" aria-label="${i+1} of ${S.length}"><div><h2>${h}</h2><p>${p}</p></div><div class="v" aria-hidden="true">${v}</div></section>`).join('')
+`<section class="qs dk end" style="--b:#1F1612;--c:#FFF8F4" aria-label="Contact"><div><h2>That was me. What about you?</h2><p>I'm open to product design roles and new projects.<br><span class="qmail">${MAIL}</span></p><div class="qacts"><button type="button" id="qcp">Copy my email</button><a href="about.html">Read my CV</a><a href="#work" id="qw">See the work</a></div></div><div class="v"><ol class="qroad"><li>Hello</li><li>A short call</li><li>Your product</li></ol></div></section>`
+`<div class="qtop">${S.map((_,i)=>`<button type="button" class="seg" aria-label="Part ${i+1} of ${S.length}"><i></i></button>`).join('')}<button type="button" class="qb" id="qx" aria-label="Close">${ic('M6 6l12 12M18 6 6 18')}</button></div>
<div class="qnav"><button type="button" class="qb" id="qp" aria-label="Previous">${ic('M15 5l-7 7 7 7')}</button><button type="button" class="qb pp" id="qt" aria-label="Pause">${ic('M8 5v14M16 5v14','pa2')}${ic('M8 5l11 7-11 7Z','pl2')}</button><button type="button" class="qb" id="qn" aria-label="Next">${ic('M9 5l7 7-7 7')}</button><span class="n" id="qc"></span></div><span class="vh" role="status" id="qs"></span>`;
document.body.append(q);
const $=i=>document.getElementById(i),sl=[...q.querySelectorAll('.qs')],seg=[...q.querySelectorAll('.seg')];
let at=-1,el=0,run=!still,last=0,raf=0;
const label=()=>{const on=run&&at<S.length;$('qt').classList.toggle('off',!on);$('qt').setAttribute('aria-label',at>=S.length?'Play again':on?'Pause':'Play')};
function paint(){seg.forEach((s,i)=>s.style.setProperty('--p',i<at?1:i>at?0:Math.min(1,el/SEC)));
 const left=Math.max(0,Math.ceil((S.length*SEC-Math.min(at,S.length)*SEC-(at<S.length?el:0))/1000));$('qc').textContent=at>=S.length?'':`${left} seconds left`}
function show(i){i=Math.max(0,Math.min(S.length,i));if(i===at){el=0;paint();return}
 sl.forEach((s,j)=>{s.classList.toggle('was',j===at);s.classList.toggle('on',j===i);s.inert=j!==i;s.style.zIndex=j===i?2:j===at?1:0});
 at=i;el=0;const c=S[i]||['','#FFF8F4','#F0420E'];
 for(const e of[q.querySelector('.qtop'),q.querySelector('.qnav')]){e.style.setProperty('--c',c[1]);e.style.setProperty('--t',c[2])}
 q.style.setProperty('--x',`${Math.min(94,(i+.05)/S.length*92+2)}%`);
 $('qs').textContent=S[i]?`${S[i][3]} ${S[i][4]}`:'The end. Email, CV and work links are here.';label();paint()}
function tick(t){raf=requestAnimationFrame(tick);const d=Math.min(100,t-last);last=t;if(!run||document.hidden||at>=S.length)return;el+=d;if(el>=SEC)show(at+1);else paint()}
let back=null;
function openQ(){back=document.activeElement;q.querySelectorAll('img').forEach(i=>i.loading='eager');run=!still;at=-1;q.showModal();document.documentElement.classList.add('lock');show(0);$('qt').focus({preventScroll:true});last=performance.now();cancelAnimationFrame(raf);raf=requestAnimationFrame(tick);try{history.replaceState(null,'','#30s')}catch{}}
function closed(){cancelAnimationFrame(raf);document.documentElement.classList.remove('lock');if(location.hash==='#30s')try{history.replaceState(null,'',location.pathname+location.search)}catch{}
 if(back&&back.focus)back.focus({preventScroll:true})}
q.addEventListener('close',closed);$('qx').onclick=()=>q.close();
$('qn').onclick=()=>show(at+1);$('qp').onclick=()=>show(at-1);seg.forEach((s,i)=>s.onclick=()=>show(i));
$('qt').onclick=()=>{if(at>=S.length){run=true;show(0)}else{run=!run;label()}};
q.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();show(at+1)}if(e.key==='ArrowLeft'){e.preventDefault();show(at-1)}});
// swipe on a phone
let x0=null;q.addEventListener('pointerdown',e=>{x0=e.target.closest('button,a')?null:e.clientX});q.addEventListener('pointerup',e=>{if(x0===null)return;const d=e.clientX-x0;x0=null;if(Math.abs(d)>40)show(at+(d<0?1:-1))});
$('qw').onclick=e=>{e.preventDefault();back=null;q.close();document.getElementById('work').scrollIntoView({behavior:still?'auto':'smooth'})};
$('qcp').onclick=async()=>{let ok=true;try{await navigator.clipboard.writeText(MAIL)}catch{ok=false}$('qcp').textContent=ok?'Email copied':'Select it above';$('qs').textContent=$('qcp').textContent;setTimeout(()=>$('qcp').textContent='Copy my email',1800)};
document.querySelectorAll('[data-quick]').forEach(b=>b.onclick=openQ);
const h=()=>{if(location.hash==='#30s'&&!q.open)openQ()};addEventListener('hashchange',h);h();
}
