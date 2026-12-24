// COIL, played: a car with four problems, a clock that turns the sign on, a stamp for the logbook
{
const {say,on,art,loop,tap,text,still,el,shape,stroke}=Play,{clamp,lerp,f,INK,PAPER,RED,TINT}=Crew,$=s=>document.querySelector(s);
const mac=p=>`<span class="mac"><span class="lid">${p}</span></span>`;

if($('#groups .in')){const r=$('#groups .in'),G=[['Engine',81,'Mechanical','It\'s the biggest group, so it has its own search.'],['Oil',13,'Oils','Each one shows its price and how long it takes.'],['AC',2,'AC and electrical','Only two services, so they show at once.'],['Hybrid battery',2,'Hybrid','A red tag says only the main branch does it.']];
 r.innerHTML=`<div class="plx"><div class="tx"></div><div><div class="callbox cb2"><div class="sc"></div><div class="race real">${mac(pic('coil-groups-d.webp','COIL home page in Arabic with four photo cards: oils, mechanical, AC and electrical, and hybrid','big'))}</div></div><div class="n98" aria-hidden="true">${G.map((g,i)=>`<span data-g="${i}">${'<i></i>'.repeat(g[1])}</span>`).join('')}</div></div></div>`;
 const tx=r.querySelector('.tx'),box=r.querySelector('.callbox'),dots=r.querySelector('.n98'),svg=art(r.querySelector('.sc'),900,500,'A car with its hood open. Tap the engine, the oil, the air conditioning or the battery.');
 const gy=450;stroke(svg,`M10 ${gy}Q300 ${gy-5} 520 ${gy}T890 ${gy}`,3);
 const car=el(svg,'g'),fx=el(svg,'g');
 // engine bay, hood, body
 shape(car,INK,'M140 300H330V380H140Z',2);
 const eng=el(car,'g');shape(eng,PAPER,'M178 250H284V318H178Z');shape(eng,RED,'M192 230H270V252H192Z');stroke(eng,'M196 268H266M196 284H266M196 300H266M168 270H178M284 270H298V300',3.4);
 const hood=el(car,'g');shape(hood,RED,'M322 276L196 146Q188 138 198 132L212 128L346 254Z');
 shape(car,RED,'M104 392V322Q104 302 126 300H322L402 190Q414 174 436 174H610Q634 174 650 190L738 284L792 296Q820 302 820 330V392Q820 402 808 402H116Q104 402 104 392Z',3.4);
 shape(car,PAPER,'M356 290L420 204Q426 196 438 196H516V290Z');shape(car,PAPER,'M536 290V196H602Q616 196 626 206L704 290Z');stroke(car,'M526 176V398M546 326H574M366 326H394',3);
 // the pigeon drives
 const cl=el(el(svg,'defs'),'clipPath',{id:'win'});el(cl,'path',{d:'M356 290L420 204Q426 196 438 196H516V290Z'});const seat=el(car,'g',{'clip-path':'url(#win)'}),dg=el(seat,'g',{transform:'translate(474 338) scale(1.18)'}),driver=Crew.pigeon(dg);driver.pose(.02,true);stroke(car,'M356 290L420 204Q426 196 438 196H516V290Z',3.4);stroke(car,'M392 292Q388 268 404 258',6);
 const sweat=el(car,'g');[[446,208],[424,216],[500,212]].forEach(([x,y])=>shape(sweat,RED,`M${x} ${y}q-6 9 0 13q6 -4 0 -13Z`,2));
 const bat=el(car,'g');shape(bat,INK,'M690 316H780V372H690Z',2);shape(bat,PAPER,'M702 306H720V316H702ZM750 306H768V316H750Z',2.4);const bolt=shape(bat,PAPER,'M738 322L722 348H734L728 366L750 338H737Z',2);
 [[236,398],[690,398]].forEach(([x,y])=>{el(car,'circle',{cx:x,cy:y,r:54,fill:INK});el(car,'circle',{cx:x,cy:y,r:25,fill:PAPER});el(car,'circle',{cx:x,cy:y,r:7,fill:INK})});shape(car,PAPER,'M104 324H124V350H104Z',2.6);shape(car,INK,'M806 322H820V350H806Z',2);
 const pud=shape(car,INK,'M330 451Q340 441 372 442Q412 440 428 451Q400 461 372 459Q340 460 330 451Z',2),drip=shape(car,INK,'M378 404q-9 13 0 19q9 -6 0 -19Z',2);
 const SPOT=[[231,212],[379,452],[470,178],[738,280]],done=new Set();
 const marks=SPOT.map(([x,y],i)=>{const g=el(svg,'g',{transform:`translate(${x} ${y})`}),z=el(g,'g',{class:'pin'});el(g,'circle',{r:58,fill:'transparent'});el(z,'circle',{r:25,fill:PAPER,stroke:INK,'stroke-width':3.4});text(z,0,11,'!',32,{'font-weight':900});tap(g,G[i][0],()=>pick(i));return{g,z}});
 let puffs=[],t=0,vis=false,shake=0,wind=0;
 const run=loop(dt=>{t+=dt;shake=Math.max(0,shake-dt*2);wind=Math.max(0,wind-dt);
  if(!done.has(0)&&Math.random()<dt*2.6)puffs.push({x:226+Math.random()*30,y:216,r:9,a:1,c:el(fx,'circle',{fill:PAPER,stroke:INK,'stroke-width':2.6})});
  puffs=puffs.filter(p=>{p.y-=58*dt;p.x+=Math.sin(t*2+p.y*.04)*16*dt;p.r+=13*dt;p.a-=dt*.52;p.c.setAttribute('cx',f(p.x));p.c.setAttribute('cy',f(p.y));p.c.setAttribute('r',f(p.r));p.c.setAttribute('opacity',f(clamp(p.a*1.6)));if(p.a<=0)p.c.remove();return p.a>0});
  const jig=done.has(0)?0:Math.sin(t*40)*1.4;eng.setAttribute('transform',`translate(0 ${f(jig)})`);car.setAttribute('transform',`translate(0 ${f(Math.sin(t*38)*shake*4)})`);
  if(!done.has(1)){const k=(t*.7)%1;drip.setAttribute('transform',`translate(0 ${f(k*k*30)})`);drip.setAttribute('opacity',k<.94?1:0)}
  if(!done.has(3))bolt.setAttribute('opacity',Math.sin(t*9)>.1?1:.15);
  sweat.setAttribute('opacity',done.has(2)?0:.5+.5*Math.sin(t*5));if(wind>0){Crew.step(dt*12);driver.pose(.02+Math.sin(t*20)*.02,true)}
  return vis&&!still});
 new IntersectionObserver(e=>{vis=e[0].isIntersecting;if(vis)run()}).observe(svg);
 const btns=()=>G.map((g,i)=>[g[0],'pick:'+i,done.has(i)?'did':'o']);
 function pick(i){i=+i;const first=!done.has(i);done.add(i);box.classList.remove('on');marks.forEach((m,j)=>{m.z.classList.toggle('ok',done.has(j));m.z.classList.toggle('cur',j===i);m.z.querySelector('text').textContent=done.has(j)?G[j][1]:'!';m.z.querySelector('text').setAttribute('font-size',done.has(j)?26:32);m.z.querySelector('text').setAttribute('y',done.has(j)?9:11)});
  shake=1;if(i===0)hood.setAttribute('transform','rotate(43 336 268) translate(-4 -2)');if(i===1)pud.setAttribute('opacity',.0),drip.setAttribute('opacity',0);if(i===2)wind=1.4;if(i===3)bolt.setAttribute('opacity',1);
  dots.dataset.on=i;const all=done.size===4;
  say(tx,`98 down to ${G[i][1]}`,`${G[i][2]}. ${G[i][3]}`,[...btns(),...(all?[['See the real page','real','hot']]:[])]);tx.querySelector('.go').classList.add('four');if(first&&still)run()}
 on(tx,{pick,real(){box.classList.add('on');say(tx,'Four ways into the list','Each photo on the home page opens the list on that group.',[['Back to the car','car','o']])},car(){pick(0)}});
 say(tx,'What\'s wrong?','COIL offers 98 services. Tap a problem to narrow them down.',btns());tx.querySelector('.go').classList.add('four');driver.pose(.02,true);
}

if($('#day-night .in')){const r=$('#day-night .in');
 r.innerHTML=`<div class="plx"><div class="tx"><h2>Turn on the sign</h2><p>In dark mode, the site lights up COIL\'s real storefront sign. Move the clock to see it.</p><div class="dial"><svg viewBox="-60 -60 120 120" aria-hidden="true"></svg><label><output></output><span class="vh">Time</span><input type="range" min="16" max="23" step=".05" value="16.5"></label></div><p class="sm" role="status"></p></div>${mac(`<span class="nite">${pic('coil-sign-d.webp','The COIL storefront sign behind the words Trust without limits, by day','big')}${pic('coil-signk-d.webp','The same sign lit up at night','big')}</span>`)}</div>`;
 const s=r.querySelector('.dial svg'),inp=r.querySelector('input'),out=r.querySelector('output'),st=r.querySelector('.sm'),n=r.querySelector('.nite img+img');
 el(s,'circle',{r:54,fill:PAPER,stroke:RED,'stroke-width':6});for(let i=0;i<12;i++)el(s,'path',{d:'M0 -46V-40',stroke:INK,'stroke-width':3.4,'stroke-linecap':'round',transform:`rotate(${i*30})`});const hh=el(s,'path',{d:'M0 4V-24',stroke:INK,'stroke-width':6,'stroke-linecap':'round'}),mm=el(s,'path',{d:'M0 6V-36',stroke:RED,'stroke-width':4,'stroke-linecap':'round'});el(s,'circle',{r:5,fill:INK});
 let word='';const set=()=>{const v=+inp.value,h=Math.floor(v),m=Math.floor((v-h)*60/5)*5;out.textContent=`${h-12}:${String(m).padStart(2,0)} PM`;inp.setAttribute('aria-valuetext',out.textContent);inp.style.setProperty('--p',(v-16)/7);hh.setAttribute('transform',`rotate(${f(v*30)})`);mm.setAttribute('transform',`rotate(${f(v*360)})`);const k=clamp((v-17.6)/1.5);n.style.opacity=k;const w=v>=22.9?'Eleven. The shop closes.':k>.5?'Night. The sign is on.':'Daylight. The sign is off.';if(w!==word)st.textContent=word=w};
 inp.addEventListener('input',set);set();
}

if($('#logbook .in')){const r=$('#logbook .in');
 r.innerHTML=`<div class="plx"><div class="tx"></div><div class="book">${mac(pic('coil-log-d.webp','About page in Arabic: a black maintenance logbook with a red stamp, titled Every job we do is recorded and stamped','big'))}<button type="button" aria-label="Stamp the logbook"></button></div></div>`;
 const tx=r.querySelector('.tx'),b=r.querySelector('.book button');let n=0;
 const hit=(x,y)=>{n++;const s=el(b,'svg',{class:'stamp',viewBox:'-60 -60 120 120','aria-hidden':'true'});s.style.cssText=`left:${x}%;top:${y}%;--r:${((n*47)%50)-25}deg`;el(s,'path',{d:'M-22 -54H22L54 -22V22L22 54H-22L-54 22V-22Z',fill:'none',stroke:RED,'stroke-width':6,'stroke-linejoin':'round'});el(s,'path',{d:'M-18 -44H18L44 -18V18L18 44H-18L-44 18V-18Z',fill:'none',stroke:RED,'stroke-width':2.4});text(s,0,11,'DONE',31,{fill:RED,'font-weight':900});
  if(b.children.length>9)b.firstChild.remove();
  if(n===1)say(tx,'Every job, stamped','COIL records and stamps every job, so the page does the same.');};
 b.addEventListener('click',e=>{const q=b.getBoundingClientRect(),key=!e.detail;hit(key?30+(n*17)%50:clamp((e.clientX-q.left)/q.width*100,7,93),key?35+(n*23)%40:clamp((e.clientY-q.top)/q.height*100,10,90))});
 say(tx,'Stamp the logbook','I built the about page around a workshop logbook. Tap to stamp it.');
}
}
