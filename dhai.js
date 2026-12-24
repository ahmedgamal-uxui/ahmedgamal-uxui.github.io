// Dhai, played: you move the sun, and the house and the app follow
{
const {say,on,art,loop,tap,still,el,shape,stroke}=Play,{clamp,lerp,f,INK,PAPER,RED,TINT}=Crew,r=document.querySelector('#stopped .in');
const PH=['dhai-home.webp','dhai-panels.webp','dhai-warn.webp'],ALT=['Home screen in Arabic with the energy used through the day','Panels screen in Arabic: panel 1 needs maintenance and has stopped','A message in Arabic that suggests cleaning the panel and checking for shade first'];
r.innerHTML=`<div class="plx sun"><div class="tx"></div><div class="dw"><div class="sc"><label class="clock"><span class="vh">Time of day</span><input type="range" min="5" max="21" step=".05" value="7.5"><output></output></label><div class="bars2" aria-hidden="true"><div><span>Panels make</span><i></i></div><div class="u"><span>Home uses</span><i></i></div></div></div><span class="tel"><span class="swap">${PH.map((p,i)=>pic(p,ALT[i],'tel')).join('')}</span></span></div></div>`;
const tx=r.querySelector('.tx'),sc=r.querySelector('.sc'),inp=r.querySelector('input'),out=r.querySelector('output'),[bm,bu]=r.querySelectorAll('.bars2 i'),ims=[...r.querySelectorAll('.swap img')];
const svg=art(sc,760,520,'A house with four solar panels on its roof. Drag the sun across the sky.');sc.prepend(svg);
const cid=el(el(svg,'defs'),'clipPath',{id:'sky'});el(cid,'rect',{width:760,height:520,rx:22});const S=el(svg,'g',{'clip-path':'url(#sky)'});
const sky=el(S,'rect',{width:760,height:520,fill:PAPER}),stars=el(S,'g',{fill:PAPER});[[60,70],[150,150],[230,50],[340,96],[430,40],[560,82],[640,40],[700,140],[90,230],[660,210]].forEach(([x,y],i)=>el(stars,'circle',{cx:x,cy:y,r:i%3?2.4:3.6}));
const rays=el(S,'g'),sun=el(S,'g',{class:'grab'}),spin=el(sun,'g');for(let i=0;i<12;i++)el(spin,'path',{d:'M0 -54V-70',stroke:RED,'stroke-width':6,'stroke-linecap':'round',transform:`rotate(${i*30})`});el(sun,'circle',{r:86,fill:'transparent'});el(sun,'circle',{r:42,fill:RED,stroke:INK,'stroke-width':3});
stroke(sun,'M-15 -6v3M15 -6v3M-12 10Q0 20 12 10',3.4);
shape(S,TINT,'M-10 462Q180 444 380 458T770 452V530H-10Z',3);
// a palm, because this is Saudi Arabia
stroke(S,'M112 458Q124 400 108 330',9);[[-64,12],[-50,-26],[-14,-48],[28,-46],[58,-20],[62,18]].forEach(([x,y])=>shape(S,RED,`M108 330Q${108+x*.5} ${330+y-26} ${108+x} ${330+y}Q${108+x*.5} ${330+y-4} 108 330Z`,2.4));
shape(S,PAPER,'M296 330V458H652V206Z');const win=shape(S,TINT,'M330 366H404V420H330Z'),win2=shape(S,TINT,'M560 300H624V360H560Z');stroke(S,'M367 366V420M592 300V360M560 330H624',2.4);shape(S,INK,'M460 458V366H520V458Z');el(S,'circle',{cx:510,cy:414,r:3.4,fill:PAPER});
const roof=el(S,'g',{transform:'translate(250 352) rotate(-20.4)'});shape(roof,INK,'M-8 -4H446V12H-8Z',2);
const P=[0,1,2,3].map(i=>{const g=el(roof,'g',{transform:`translate(${14+i*106} -26)`}),b=shape(g,INK,'M0 0H98V20H0Z',2.6);stroke(g,'M0 10H98M25 0V20M49 0V20M74 0V20',1.6).setAttribute('stroke',PAPER);return b});
const birdG=el(S,'g',{style:'display:none'}),bird=Crew.pigeon(birdG);
let h=7.5,step=0,bx=-90,by=60,bph=.3,fly=0,mk=0,us=0,shade=0,t=0,ph=0;
const phone=i=>{ph=i;ims.forEach((m,j)=>{m.classList.toggle('on',i===j);m.setAttribute('aria-hidden',i!==j)})};
const mix=(a,b,k)=>'#'+[1,3,5].map(i=>Math.round(lerp(parseInt(a.slice(i,i+2),16),parseInt(b.slice(i,i+2),16),k)).toString(16).padStart(2,0)).join('');
const day=()=>clamp(Math.sin((h-5.6)/12.8*Math.PI)),pos=()=>{const k=(h-5)/14.6;return[50+k*650,452-Math.sin(clamp(k,0,1.1)*Math.PI)*352]};
const X=52+14+0,sit=()=>[318,318];
function paint(){const d=day(),[sx,sy]=pos();sky.setAttribute('fill',mix('#7E2408','#FFF8F4',clamp(d*2.6)));stars.style.opacity=clamp(1-d*4);sun.setAttribute('transform',`translate(${f(sx)} ${f(sy)})`);
 const lit=d<.12;win.setAttribute('fill',lit?RED:TINT);win2.setAttribute('fill',lit?RED:TINT);
 P.forEach((b,i)=>b.setAttribute('fill',i===0&&shade>.5?'#8b776c':d>.1?'#3b2a22':INK));
 const hh=Math.floor(h),mm=Math.floor((h-hh)*60/5)*5;out.textContent=`${(hh+11)%12+1}:${String(mm).padStart(2,0)} ${hh<12?'AM':'PM'}`;inp.setAttribute('aria-valuetext',out.textContent);inp.style.setProperty('--p',(h-5)/16)}
function beams(){const d=day(),[sx,sy]=pos();rays.innerHTML='';if(d<.08)return;for(let i=0;i<4;i++){if(i===0&&shade>.5)continue;const x=250+(63+i*106)*.937,y=352-26-(63+i*106)*.349;el(rays,'path',{d:`M${f(lerp(sx,x,.2))} ${f(lerp(sy,y,.2))}L${f(x)} ${f(y)}`,stroke:RED,'stroke-width':4,'stroke-linecap':'round','stroke-dasharray':'2 16','stroke-dashoffset':f(-t*70),opacity:f(clamp(d*1.4))})}}
let vis=false;const run=loop(dt=>{t+=dt;const d=day();spin.setAttribute('transform',`rotate(${f(t*14)})`);
 const make=d*(4-shade)/4,use=.32+(h>17?clamp((h-17)/2)*.42:0)+(h>11&&h<16?.16:0);mk+=(make-mk)*Math.min(1,dt*7);us+=(use-us)*Math.min(1,dt*7);bm.style.transform=`scaleX(${f(mk)})`;bu.style.transform=`scaleX(${f(us)})`;
 beams();if(fly===1){const [a,b]=sit(),k=Math.min(1,dt*3.2);bx+=(a-bx)*k;by+=(b-by)*k;bph+=dt*1.6;const near=Math.hypot(a-bx,b-by)<3;if(near){bx=a;by=b;if(!shade){shade=1;paint()}bph=.02;fly=0}}
 else if(fly===2){bx+=430*dt;by-=300*dt;bph+=dt*2;if(by<-80){fly=0;birdG.style.display='none'}}
 if(birdG.style.display!=='none'){Crew.step(dt*12);bird.pose(bph,false);birdG.setAttribute('transform',`translate(${f(bx)} ${f(by)}) scale(1.02)`)}
 return vis&&!still||fly>0});
new IntersectionObserver(e=>{vis=e[0].isIntersecting;if(vis)run()}).observe(svg);
const move=v=>{h=clamp(v,5,21);inp.value=h;paint();if(still){mk=day()*(4-shade)/4;run()}if(step===0&&h>=12&&h<15){land()}};
inp.addEventListener('input',()=>move(+inp.value));
sun.addEventListener('touchstart',e=>e.preventDefault(),{passive:false});let drag=false;const at=e=>{const m=svg.getScreenCTM().inverse(),p=new DOMPoint(e.clientX,e.clientY).matrixTransform(m);move(5+(p.x-50)/650*14.6)};
sun.addEventListener('pointerdown',e=>{drag=true;sun.setPointerCapture(e.pointerId);e.preventDefault()});sun.addEventListener('pointermove',e=>drag&&at(e));['pointerup','pointercancel'].forEach(k=>sun.addEventListener(k,()=>drag=false));
function land(){step=1;birdG.style.display='';bx=-60;by=110;fly=1;if(still){[bx,by]=sit();shade=1;fly=0;bird.pose(.02,false);birdG.setAttribute('transform',`translate(${bx} ${by}) scale(1.02)`);paint();run()}
 phone(1);say(tx,'Panel 1 has stopped','The alert sits at the top of the screen and names the panel.',[['What now?','help','hot']])}
const shoo=()=>{if(step!==1&&step!==2)return;step=3;shade=0;bird.hop();fly=2;paint();if(still){fly=0;birdG.style.display='none'}run();phone(0);say(tx,'Back to work','Fixed without an engineer. If it wasn\'t, the same screen leads to a repair.',[['See a real repair','path','hot'],['Play again','again','o']])};
tap(birdG,'Shoo the pigeon off panel 1',shoo);
const go={noon(){let a=h;if(still){move(12.05);return}const q=loop(dt=>{a+=dt*4;move(Math.min(a,12.05));return a<12.05&&step===0});q()},
 help(){step=2;phone(2);say(tx,'Try the easy fix','Before you book an engineer, the app suggests checking for shade or dirt.',[['Shoo the pigeon','shoo','hot']])},shoo,
 path(){document.querySelector('#repair').scrollIntoView({behavior:still?'auto':'smooth'})},again(){step=0;shade=0;birdG.style.display='none';fly=0;intro();move(7.5);run()}};
const intro=()=>{phone(0);say(tx,'You move the sun','Drag the sun to compare what the panels make with what the home uses.',[['Take it to noon','noon','hot']])};
intro();on(tx,go);paint();run();
}
