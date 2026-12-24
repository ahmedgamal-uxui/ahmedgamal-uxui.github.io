// The shop: what Atyaf does, for people who have never bought an ad. Pigeons buy bread, and three ads argue about who sold it
{
const {el,shape,stroke,clamp,smooth,lerp,f,INK,PAPER,RED,TINT}=Crew,still=Play.still;
// which ads each pigeon passed on its way: video, search, email. Ten sales, twenty claims, and a fair share of 2, 5 and 3
const TRIPS=['111','010','110','011','111','001','010','110','111','011'],NAMES=['Video','Search','Email'],FAIR=[2,5,3];
const loafD='M-23 0C-26 -14 -19 -20 -11 -19C-6 -23 6 -23 11 -19C19 -20 26 -14 23 0Z';
const loaf=(p,fill=TINT)=>{const g=el(p,'g');shape(g,fill,loafD,2.4);stroke(g,'M-10 -15L-6 -8M-1 -17L3 -9M8 -15L12 -8',2);return g};
function shop(root){
 root.innerHTML=`<div class="game"><div class="hd2"><h2></h2><p role="status"></p></div><div class="st"><div class="sc"></div><div class="tally" aria-hidden="true"><div class="cl"><span>Ads say</span><b>0</b></div><div class="till"><span>Shop sold</span><b>0</b></div></div></div><div class="go"></div></div>`;
 const h2=root.querySelector('h2'),p=root.querySelector('p'),bar=root.querySelector('.go'),sc=root.querySelector('.sc'),[cl,tl]=root.querySelectorAll('.tally b');
 const small=innerWidth<=760,L=small?{w:600,h:404,at:[76,206,336],shop:508,k:.92,b:.92}:{w:960,h:500,at:[160,366,572],shop:830,k:1.12,b:1.12},gy=L.h-24,ST=17;
 const svg=el(sc,'svg',{class:'art',viewBox:`0 0 ${L.w} ${L.h}`,role:'img','aria-label':'A street with three ads and a bread shop. Pigeons pass the ads, then buy a loaf.'});
 stroke(svg,`M0 ${gy}Q${L.w*.25} ${gy-4} ${L.w*.5} ${gy+1}T${L.w} ${gy}`,3);
 // the shop
 const sh=el(svg,'g',{transform:`translate(${L.shop} ${gy}) scale(${L.k})`});
 shape(sh,PAPER,'M-74 0V-168H74V0Z');shape(sh,INK,'M-60 -14V-92H8V-14Z',2);
 const shelf=el(sh,'g');shape(sh,PAPER,'M-84 0V-62H20V0Z');stroke(sh,'M-84 -48H20',2.2);shape(sh,TINT,'M32 0V-106H64V0Z');el(sh,'circle',{cx:39,cy:-52,r:3,fill:INK});
 for(let i=0;i<6;i++)shape(sh,i%2?PAPER:RED,`M${-90+i*30} -176H${-60+i*30}L${-58+i*30} -132Q${-73+i*30} -112 ${-88+i*30} -132Z`,2.4);
 shape(sh,INK,'M-58 -226H58V-184H-58Z',2);const st=el(sh,'text',{x:0,y:-194,'text-anchor':'middle',fill:PAPER,'font-size':30,'font-weight':900,style:'font-stretch:70%'});st.textContent='BREAD';
 for(let i=0;i<2;i++){const g=loaf(shelf);g.setAttribute('transform',`translate(${-40+i*42} -62) scale(.8)`)}
 // the ads: signs with a face, and an opinion
 const ads=L.at.map((x,i)=>{const g=el(svg,'g',{transform:`translate(${x} ${gy}) scale(${L.k})`});
  stroke(g,'M-26 0L-18 -96M26 0L18 -96',5);const body=el(el(g,'g',{transform:'translate(0 -56)'}),'g');shape(body,[PAPER,RED,PAPER][i],'M-58 -132H58V-34H-58Z');
  const e=[-20,20].map(dx=>{const w=el(body,'circle',{cx:dx,cy:-106,r:12.5,fill:PAPER,stroke:INK,'stroke-width':2.6}),p=el(body,'circle',{cx:dx,cy:-106,r:5.4,fill:INK});return p});
  const m=shape(body,INK,'M-12 -80Q0 -76 12 -80Q0 -76 -12 -80Z',3);
  const nm=el(body,'text',{x:0,y:-42,'text-anchor':'middle',fill:INK,'font-size':29,'font-weight':800});nm.textContent=NAMES[i];
  const pile=el(svg,'g'),num=el(svg,'text',{'text-anchor':'middle','font-size':small?54:62,'font-weight':900,fill:INK,style:'font-stretch:62%'}),bub=el(svg,'g',{style:'opacity:0'});shape(bub,INK,'M-66 -52H66V-6H12L0 12L-8 -6H-66Z',2);const bt=el(bub,'text',{x:0,y:-16,'text-anchor':'middle',fill:PAPER,'font-size':37,'font-weight':800});bt.textContent='Mine!';num.textContent='0';
  return{g,x,e,m,body,pile,num,bub,items:[],open:0,say:0,mad:0}});
 const flock=el(svg,'g');let birds=[],coins=[],run=0,last=0,t=0,sold=0,claims=0,phase='idle';
 const top=(i,n)=>gy-188*L.k-6-n*ST*L.k;
 function drop(i,part=1){const a=ads[i],g=loaf(a.pile,i===1?PAPER:TINT);const o={g,x:a.x,y:top(i,a.items.length)-150,vy:0,to:top(i,a.items.length),out:0,part};a.items.push(o);put(o);return o}
 const put=o=>o.g.setAttribute('transform',`translate(${f(o.x)} ${f(o.y)}) rotate(${f(o.r||0)}) scale(${L.k})`);
 const nums=()=>{cl.textContent=claims;tl.textContent=sold;ads.forEach(a=>{const n=a.items.filter(o=>!o.out).length;a.num.textContent=n;a.num.setAttribute('x',a.x);a.num.setAttribute('y',f(top(0,n)-10))})};
 function buy(b){sold++;b.trip.forEach((v,i)=>{if(v){claims++;drop(i);ads[i].say=1.05;ads[i].mad=1}});nums()}
 function send(list,speed){wait?.remove();wait=null;birds=list.map((trip,n)=>{const g=el(flock,'g'),b=Crew.pigeon(g);return{g,b,trip:[...trip].map(Number),x:(sold?-60:WX)-n*(small?142:172),p:n*.31,v:speed,got:0,seen:[0,0,0]}});start()}
 function start(){if(!run){last=performance.now();run=requestAnimationFrame(tick)}}
 function tick(now){const dt=Math.min(.05,(now-last)/1000);last=now;t+=dt;run=0;let busy=false;
  const lead=birds.find(b=>!b.got)||birds[0];
  for(const b of birds){busy=true;b.x+=b.v*dt;b.p+=b.v*dt/(89.6*L.b);
   b.trip.forEach((v,i)=>{if(v&&!b.seen[i]&&b.x>L.at[i]-14){b.seen[i]=1;b.b.hop();ads[i].mad=.5}});
   if(!b.got&&b.x>L.shop-96*L.k){b.got=1;const l=loaf(b.b.g);l.setAttribute('transform','translate(62 -70) scale(.62) rotate(8)');b.g.classList.add('got');buy(b)}
   Crew.step(dt*12);b.b.pose(b.p,false);if(!small)b.g.style.opacity=clamp((b.x+90)/80);b.g.setAttribute('transform',`translate(${f(b.x)} ${gy}) scale(${L.b})`);if(b.x>L.w+90){b.g.remove();b.gone=1}}
  birds=birds.filter(b=>!b.gone);
  for(const a of ads){const dx=lead?clamp((lead.x-a.x)/140,-1,1):0,dy=lead?.7:0;a.ex=lerp(a.ex||0,dx,.18);a.ey=lerp(a.ey||0,dy,.18);a.e.forEach((p,i)=>p.setAttribute('transform',`translate(${f(a.ex*5.5)} ${f(a.ey*5)})`));
   a.say=Math.max(0,a.say-dt);a.mad=Math.max(0,a.mad-dt*1.6);const o=a.say>0?1:0;a.open=lerp(a.open,o,.3);const h=a.open*16;a.m.setAttribute('d',`M-13 -80Q0 ${f(-78-h*.2)} 13 -80Q0 ${f(-76+h)} -13 -80Z`);
   a.body.setAttribute('transform',`rotate(${f(Math.sin(t*34)*a.mad*2.4)})`);const s=smooth(clamp(a.open*1.2));a.bub.style.opacity=a.open>.06?1:0;a.num.style.opacity=a.open>.06?0:1;a.bub.setAttribute('transform',`translate(${a.x} ${f(top(0,a.items.length)-14)}) scale(${f(s*L.k*.9)})`);
   if(a.say>0||a.mad>0||a.open>.02)busy=true;
   for(const o2 of a.items){if(o2.out){o2.vy+=1500*dt;o2.y+=o2.vy*dt;o2.x+=o2.vx*dt;o2.r=(o2.r||0)+o2.vr*dt;put(o2);if(o2.y>L.h+80)o2.g.remove(),o2.dead=1;busy=true}
    else if(o2.y!==o2.to){o2.vy+=1900*dt;o2.y+=o2.vy*dt;if(o2.y>o2.to){o2.y=o2.to;o2.vy*=-.28;if(Math.abs(o2.vy)<60){o2.vy=0;o2.y=o2.to}}put(o2);busy=true}}
   a.items=a.items.filter(o=>!o.dead)}
  if(busy)run=requestAnimationFrame(tick);else if(phase==='walk'){phase='idle';after()}}
 // text and buttons: a short line, then one thing to press
 const say=(h,t,b,anim=1)=>{const had=bar.contains(document.activeElement);h2.textContent=h;p.textContent=t;bar.innerHTML=b.map(([l,a,c])=>/\.html/.test(a)?`<a class="pb ${c}" href="${a}">${l}</a>`:`<button type="button" class="pb ${c}" data-a="${a}">${l}</button>`).join('');if(had)bar.querySelector('.pb').focus({preventScroll:true});if(anim&&!still)[h2,p].forEach((e,i)=>e.animate([{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{duration:260,delay:i*50,easing:'cubic-bezier(.16,1,.3,1)',fill:'backwards'}))};
 let next=()=>{};const after=()=>next(),walk=(n,fn)=>{if(phase==='walk')return;const list=TRIPS.slice(sold,sold+n);next=fn;bar.querySelectorAll('.pb').forEach(b=>b.disabled=true);if(still){wait?.remove();wait=null;instant(n);fn();return}phase='walk';send(list,n>1?(small?400:470):(small?300:430))};
 const home=root.dataset.shop==='home';
 const go={
  one(){walk(1,()=>say('All three say “Mine!”','The shop sold one loaf, but each ad reports a sale.',[['Send nine more','nine','hot']]))},
  nine(){walk(9,()=>say('20 claimed. 10 sold.','Ad platforms double count like this, so a shop can\'t tell which ad to keep.',[['Count again with Atyaf','fair','hot']]))},
  fair(){if(phase!=='idle')return;claims=0;ads.forEach((a,i)=>{claims+=FAIR[i];a.items.forEach((o,n)=>{if(n<FAIR[i])return;if(still){o.g.remove();o.dead=1}else{o.out=1;o.vy=-240-n*20;o.vx=(n%2?1:-1)*(50+n*8);o.vr=(n%2?1:-1)*160}});a.items=a.items.filter(o=>!o.dead)});
   nums();cl.previousSibling.textContent='Atyaf says';cl.parentNode.classList.add('ok');ads[1].mad=1;start();
   say('Now it adds up',home?'Each sale is counted once, and Search did the most work. That\'s the idea behind Atyaf.':'Each sale is counted once, and Search did the most work.',home?[['See Atyaf','atyaf.html','hot'],['Play again','reset','o']]:[['See the real page','down','hot'],['Play again','reset','o']])},
  down(){root.closest('.s').nextElementSibling.scrollIntoView({behavior:still?'auto':'smooth'})},
  reset(){ads.forEach(a=>{a.items.forEach(o=>o.g.remove());a.items=[];a.say=0});birds.forEach(b=>b.g.remove());birds=[];sold=claims=0;phase='idle';cl.previousSibling.textContent='Ads say';cl.parentNode.classList.remove('ok');nums();intro(1)}
 };
 function instant(n){for(let k=0;k<n;k++){const trip=[...TRIPS[sold]].map(Number);sold++;trip.forEach((v,i)=>{if(v){claims++;const o=drop(i);o.y=o.to;put(o)}})}nums()}
 const WX=small?6:24;let wait;const intro=anim=>{wait?.remove();wait=el(flock,'g',{transform:`translate(${WX} ${gy}) scale(${L.b})`});Crew.pigeon(wait).pose(.12,false);say('Who sold the bread?','A pigeon sees a few ads, then buys one loaf.',[['Send a pigeon','one','hot']],anim)};
 Play.on(bar,go);
 // the street works as a button too: pressing it does the next step
 sc.addEventListener('click',()=>bar.querySelector('button.hot:not([disabled])')?.click());
 nums();intro(0);
}
document.querySelectorAll('[data-shop]').forEach(shop);
}
