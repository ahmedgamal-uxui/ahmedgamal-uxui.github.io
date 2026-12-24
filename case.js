{
const $=i=>document.getElementById(i),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
// the short deck first; the long version opens from one button, or from a link to one of its slides
const long=$('long'),btn=document.querySelector('.rest button'),label=btn.textContent;
let list=[];const count=()=>list=[...document.querySelectorAll('.s')].filter(s=>!long.hidden||!long.contains(s));
function open(on){long.hidden=!on;btn.setAttribute('aria-expanded',on);btn.textContent=on?'Close them again':label;count();dispatchEvent(new Event('resize'));ask()}
btn.onclick=()=>{const on=long.hidden;open(on);if(on)long.scrollIntoView({behavior:still?'auto':'smooth'})};
const goHash=()=>{const s=location.hash.length>1&&$(location.hash.slice(1));if(s&&long.contains(s)){open(true);s.scrollIntoView({behavior:'instant'})}};

// the pigeon walks the line with you, says one thing per slide, and joins your flock at the end
const walk=document.createElement('div');walk.className='walk';walk.setAttribute('aria-hidden','true');
walk.innerHTML='<i></i><svg viewBox="-60 -96 120 98"></svg><em></em><span></span>';document.body.append(walk);
const line=walk.firstChild,bsvg=walk.querySelector('svg'),talk=walk.querySelector('em'),num=walk.lastChild,bird=Crew.pigeon(bsvg);
const movers=[...document.querySelectorAll('.wall')];
let hello=0,raf=0,at=0,shown=0,phase=.2,left=false,last=0,busy=0,cur=-1,tid=0,hid=0;
const EXTRA=['Coo.','That tickles.','Read on, I am listening.','I work for bread.'];let ex=0;
const speak=(s,ms=4200)=>{if(!s)return;talk.textContent=s;talk.classList.add('on');clearTimeout(hid);hid=setTimeout(()=>talk.classList.remove('on'),ms);ask()};
// the bird never sits between a finger and a button: it only answers taps that hit nothing else
document.addEventListener('click',e=>{if(e.target.closest('a,button,input,label,[role=button]')||!walk.classList.contains('on'))return;const r=bsvg.getBoundingClientRect();if(e.clientX<r.left-6||e.clientX>r.right+6||e.clientY<r.top-6||e.clientY>r.bottom+6)return;
 bird.hop();busy=performance.now()+900;speak(talk.classList.contains('on')?EXTRA[ex++%4]:list[cur]?.dataset.b||EXTRA[ex++%4]);ask()});
const NAMES=[['atyaf','Atyaf'],['coil','COIL'],['dhai','Dhai'],['sara','Sara'],['donatella','Donatella']],me=(location.pathname.split('/').pop()||'').replace('.html','');
let mem=[];const met=()=>{try{return JSON.parse(localStorage.getItem('flock')||'[]')}catch{return[...mem]}};
const fl=document.querySelector('.flock');
function flock(){const m=met(),n=NAMES.filter(x=>m.includes(x[0])).length;
 fl.innerHTML=`<p><b>${n===5?'You have the whole flock':`Your flock: ${n} of 5`}</b><span>${n===5?'All five cases. Thank you.':'Finish a case, keep its pigeon.'}</span></p><ul>${NAMES.map(([k,v])=>`<li><a href="${k}.html"${k===me?' aria-current="page"':''} class="${m.includes(k)?'got':''}"><svg viewBox="-62 -100 132 104" aria-hidden="true"></svg>${v}<span class="vh">${m.includes(k)?', read':''}</span></a></li>`).join('')}</ul>`;
 Crew.step(1);fl.querySelectorAll('svg').forEach((s,i)=>Crew.pigeon(s).pose(.1+i*.2,false))}
function finish(){const m=met();if(NAMES.some(x=>x[0]===me)&&!m.includes(me)){m.push(me);mem=m;try{localStorage.setItem('flock',JSON.stringify(m))}catch{}flock();fl.classList.add('new');bird.hop();busy=performance.now()+900;speak('I am coming home with you.')}}
new IntersectionObserver(e=>{if(e[0].isIntersecting)finish()},{threshold:.4}).observe(fl);flock();
function ask(){if(!raf){raf=requestAnimationFrame(t=>{last=t-16;step(t)})}}
function step(t){raf=0;const dt=Math.min(50,t-last),vh=innerHeight;last=t;
 const f=list[0].getBoundingClientRect(),l=list.at(-1).getBoundingClientRect(),span=l.bottom-f.top-vh*.5;
 at=Math.max(0,Math.min(1,(vh*.5-f.top)/span));
 walk.classList.toggle('on',f.top<vh*.62&&fl.getBoundingClientRect().bottom>vh*.6);
 const d=(at-shown)*(still?1:1-Math.pow(.86,dt/16)),W=innerWidth-bsvg.clientWidth-(num.offsetWidth+22),px=d*W;shown+=d;
 if(Math.abs(px)>.05)left=px<0;phase+=Math.abs(px)/46;
 Crew.step(dt*.012);bird.pose(phase,left);
 const x=shown*W;bsvg.style.transform=`translateX(${x.toFixed(1)}px)`;const w=(x+bsvg.clientWidth*.5)/innerWidth;line.style.transform=`scaleX(${(w+(1-w)*Math.max(0,shown*10-9)).toFixed(4)})`;
 const tx=Math.min(x+bsvg.clientWidth*.72,innerWidth-talk.offsetWidth-12);talk.style.left=tx.toFixed(1)+'px';talk.style.setProperty('--tail',Math.max(12,x+bsvg.clientWidth*.86-tx).toFixed(1)+'px');
 let n=0;list.forEach((s,i)=>{if(s.getBoundingClientRect().top<vh*.5)n=i});num.textContent=`${n+1} / ${list.length}`;
 if(n!==cur&&walk.classList.contains('on')){cur=n;clearTimeout(tid);talk.classList.remove('on');if(!hello&&!n){hello=1;let was=0;try{was=sessionStorage.coo;sessionStorage.coo=1}catch{}if(!was)tid=setTimeout(()=>speak('Coo. I walk with you.',2600),700)}}
 for(const m of movers){const r=m.getBoundingClientRect();if(r.width&&r.top<vh+100&&r.bottom>-100)m.style.setProperty('--k',still?.5:Math.max(0,Math.min(1,(vh-r.top)/(vh+r.height))).toFixed(4))}
 if(Math.abs(at-shown)>.0004||t<busy)raf=requestAnimationFrame(step)}
addEventListener('scroll',ask,{passive:true});addEventListener('resize',ask);addEventListener('hashchange',goHash);
count();goHash();ask();

if($('split')){
 const M=[['Data-driven',[19.2,28.8,16],'Google did the most work here.'],['First touch',[64,0,0],'All credit to the ad that started it.'],['Last touch',[0,0,64],'All credit to the final step.'],['Linear',[21.33,21.33,21.33],'An equal share for every step.']];
 const s=$('split');s.innerHTML=`<div class="tabs" role="group" aria-label="Credit model">${M.map((m,i)=>`<button type="button" aria-pressed="${!i}">${m[0]}</button>`).join('')}</div><div class="bars">${['Meta','Google','Email'].map(n=>`<div><span>${n}</span><b></b></div>`).join('')}</div><p role="status"></p>`;
 const B=[...s.querySelectorAll('button')],D=[...s.querySelectorAll('.bars div')],set=i=>{B.forEach((b,j)=>b.setAttribute('aria-pressed',i===j));D.forEach((e,j)=>{const v=M[i][1][j];e.style.setProperty('--v',v);e.lastChild.textContent='$'+v.toFixed(2);e.toggleAttribute('aria-hidden',!v)});s.lastChild.textContent=M[i][2]};
 B.forEach((b,i)=>b.onclick=()=>set(i));set(0);
}
if($('tasks')){
 const R=[['Which channel made the most money?','aaaaa',24],['Act on the Meta alert, and say why','aaaaa',41],['Compare cost per new customer, Meta and Google','aahaa',58],['Which ads led to order #4821?','ahaga',72],['Switch the credit model and explain what changed','aahaa',46]],N={a:'Done alone',h:'Needed a hint',g:'Gave up'};
 $('tasks').innerHTML=`<thead><tr><th scope="col">Task</th>${[1,2,3,4,5].map(n=>`<th class="c" scope="col">P${n}</th>`).join('')}<th class="t" scope="col">Avg</th></tr></thead><tbody>${R.map(([t,r,s])=>`<tr><th scope="row">${t}</th>${[...r].map(c=>`<td class="c"><u class="${c}"></u><span class="vh">${N[c]}</span></td>`).join('')}<td class="t">${s} s</td></tr>`).join('')}</tbody>`;
}
if($('dots'))$('dots').innerHTML=[['Mechanical',81,'m'],['Oils',13,''],['AC and electrical',2,''],['Hybrid',2,'']].map(([n,k,c])=>`<div class="${c}"><b><span>${k}</span>${n}</b><p>${'<i></i>'.repeat(k)}</p></div>`).join('');
if($('peek')){
 const him=Crew.him($('peek')),s=$('peek'),now={x:.3,y:0,tilt:0},to={x:.3,y:0,tilt:0};let run=0;
 const draw=()=>him.pose(.3,now,false,9);
 const tick=()=>{let m=0;for(const k in now){const q=(to[k]-now[k])*.22;now[k]+=q;m+=Math.abs(q)}draw();run=m>.004?requestAnimationFrame(tick):0};
 addEventListener('pointermove',e=>{const b=s.getBoundingClientRect(),dx=e.clientX-b.left-b.width*.5,dy=e.clientY-b.top-b.height*.42,l=Math.hypot(dx,dy)||1;to.x=dx/l;to.y=dy/l;to.tilt=dx<0?(dy<0?-9:6):Math.max(-13,Math.min(11,dy/26));if(still){Object.assign(now,to);draw()}else if(!run)run=requestAnimationFrame(tick)},{passive:true});draw();
}
}
