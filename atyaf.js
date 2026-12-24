// Atyaf, played: split a real order, read the overview, make the call, watch the test
{
const {say,on,art,loop,text,still,el,shape,stroke}=Play,{clamp,smooth,lerp,f,INK,PAPER,RED,TINT}=Crew,$=s=>document.querySelector(s);
const mac=(p,cls='')=>`<span class="mac ${cls}"><span class="lid">${p}</span></span>`;

// one $64 order: eight coins to hand out
if($('#order .in')){const r=$('#order .in');
 r.innerHTML=`<div class="plx"><div class="tx"></div><div class="till"><div class="purse" role="status"></div><div class="cols">${[['Video ad','Seen first, on Instagram.'],['Search ad','Found next, on Google.'],['Email','Clicked last, then bought.']].map(([n,d],i)=>`<div class="col"><div class="stack" aria-hidden="true"></div><h3>${n}</h3><p>${d}</p><div class="pm"><button type="button" data-i="${i}" data-d="-1" aria-label="Take $8 from ${n}">&minus;</button><b>$0</b><button type="button" data-i="${i}" data-d="1" aria-label="Give $8 to ${n}">+</button></div></div>`).join('')}</div></div></div>`;
 const tx=r.querySelector('.tx'),purse=r.querySelector('.purse'),cols=[...r.querySelectorAll('.col')],n=[0,0,0],FAIR=[19.2,28.8,16];let open=false;
 const draw=(hit)=>{const left=8-n[0]-n[1]-n[2];purse.innerHTML=`<span class="vh">$${left*8} left to share</span>${'<i></i>'.repeat(left)}<b aria-hidden="true">${left?`$${left*8} left to share`:'All shared'}</b>`;
  cols.forEach((c,i)=>{const s=c.querySelector('.stack'),h=s.querySelectorAll('i').length;for(let k=h;k<n[i];k++)s.append(Object.assign(document.createElement('i'),{className:'in'}));for(let k=h;k>n[i];k--)s.querySelector('i:last-of-type').remove();
   c.querySelector('.pm b').textContent='$'+n[i]*8;const [m,p]=c.querySelectorAll('button');m.disabled=!n[i]||open;p.disabled=!left||open});
  if(!open){const b=tx.querySelector('[data-a=check]');if(b)b.disabled=!!left}};
 const go={check(){open=true;cols.forEach((c,i)=>{const l=document.createElement('span');l.className='fair';l.style.setProperty('--h',FAIR[i]/8);l.innerHTML=`<b>$${FAIR[i].toFixed(2)}</b>`;c.querySelector('.stack').append(l)});draw();
   const off=n.reduce((a,v,i)=>a+Math.abs(v*8-FAIR[i]),0)/2,g=n[1]*8;
   say(tx,off<9?'Very close':n.some(v=>v===8)?'That is how ad apps count':'Here is the fair split',`${n.some(v=>v===8)?'All to one. Each app\'s own report does the same, so three apps together claimed $192 for this $64 order. ':off<9?'You think like the numbers do. ':g<28?`You gave the search ad $${g}. `:''}The red lines are Atyaf's split. Search gets the most because it shows up before a sale more often than the others.`,[['Try another split','again','o'],['Next: what the shop sees','next','hot']])},
  again(){open=false;n.fill(0);r.querySelectorAll('.stack').forEach(s=>s.innerHTML='');intro();draw()},
  next(){$('#overview').scrollIntoView({behavior:still?'auto':'smooth'})}};
 const intro=()=>say(tx,'One order, $64. You split it','Order #4821 in the sample shop met three ads on its way. Give each ad the share it earned.',[['Compare with Atyaf','check','hot']]);
 intro();on(tx,go);draw();
 r.querySelector('.cols').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;n[b.dataset.i]+=+b.dataset.d;draw()});
}

// the overview, explained twice: for everyone, and for people who buy ads for a living
if($('#overview .in')){const r=$('#overview .in');
 const N=[[47.5,20.5,'The headline is the finding','One sentence says what changed: customers from Meta now cost 41% more.','Meta\'s cost per new customer is up 41% on the previous 28 days.'],
  [30.6,45,'Real revenue','Customers paid $155,700. The ad apps claim $206,500.','Store orders, not platform conversions. That removes $50,800 of double counting.'],
  [16.5,50.5,'Is the ad money worth it?','Each $1 spent on ads brought in $3.86.','Blended ROAS is 3.86x, down 0.16 on the previous period.'],
  [16.5,71,'The cost of a new customer','One new customer costs $33.25 in ads. Last month it was $29.80.','Blended cost per new customer, up 11.6%.'],
  [83.5,87,'What it doesn\'t know','It can trace 96.1% of the money, and it labels the rest instead of guessing.','96.1% of revenue is matched to a channel. The rest is marked &ldquo;no source&rdquo;.']];
 r.innerHTML=`<div class="ov"><div class="tx2"><h2>The overview page</h2><p>Tap a number to see what it tells the owner.</p><div class="who" role="group" aria-label="Explain it in"><button type="button" aria-pressed="true">Simple</button><button type="button" aria-pressed="false">For marketers</button></div><div class="ntc" role="status"></div></div><div class="shot">${mac(pic('atyaf-dash.webp','Atyaf overview page for a sample shop, with revenue, ad spend and the next change to make','big'))}${N.map((d,i)=>`<button type="button" class="pdot" style="left:${d[0]}%;top:${d[1]}%" aria-label="${i+1}: ${d[2]}">${i+1}</button>`).join('')}</div></div>`;
 const note=r.querySelector('.ntc'),dots=[...r.querySelectorAll('.pdot')],who=[...r.querySelectorAll('.who button')];let i=0,w=0;
 r.querySelector('.lid').append(...dots);
 const set=()=>{dots.forEach((d,j)=>d.setAttribute('aria-pressed',i===j));who.forEach((d,j)=>d.setAttribute('aria-pressed',w===j));note.innerHTML=`<b>${i+1}</b><div><h3>${N[i][2]}</h3><p>${N[i][3+w]}</p></div>`;note.classList.remove('fresh');void note.offsetWidth;note.classList.add('fresh')};
 dots.forEach((d,j)=>d.onclick=()=>{i=j;set()});who.forEach((d,j)=>d.onclick=()=>{w=j;set()});set();
}

// one alert, three choices
if($('#decisions .in')){const r=$('#decisions .in');
 r.innerHTML=`<div class="plx"><div class="tx"></div><div><div class="callbox">${mac(pic('atyaf-alerts.webp','Alerts page. New customers from Meta cost 41% more. Suggested next step: move $2,000 of next month\'s Meta budget to Google Ads.','big'),'alert')}<div class="race" aria-hidden="true"><div><b>37</b><span>new customers from Meta</span><p>${'<i></i>'.repeat(37)}</p></div><div class="g"><b>81</b><span>new customers from Google</span><p>${'<i></i>'.repeat(81)}</p></div></div></div></div></div>`;
 const tx=r.querySelector('.tx'),box=r.querySelector('.callbox');
 const go={leave(){say(tx,'You lose $5,350','That\'s the extra cost of waiting, for about the same number of customers.',[['Stop Meta','stop','o'],['Move $2,000','move','hot']])},
  stop(){say(tx,'Fewer people come','Some shoppers first hear about the shop from a Meta ad.',[['Leave it','leave','o'],['Move $2,000','move','hot']])},
  move(){box.classList.add('on');say(tx,'81 customers, not 37','The same $2,000 goes further on Google. Atyaf suggests it, and the owner decides.',[['See the screen','back','o']])},
  back(){box.classList.remove('on');say(tx,'The alert suggests a move','Four of the five people I interviewed asked for a next step, so every alert ends with one.',[['Choose again','again','o']])},
  again(){intro()}};
 const intro=()=>{box.classList.remove('on');say(tx,'What would you do?','A new customer from Meta cost you $38. Now it\'s $54.',[['Leave it','leave','o'],['Stop Meta','stop','o'],['Move $2,000 to Google','move','o']])};intro();on(tx,go);
}

// 25 tries in the usability test, one pigeon each
if($('#test .in')){const r=$('#test .in');r.innerHTML='<div class="plx"><div class="tx"></div><div class="sc"></div></div>';
 const tx=r.querySelector('.tx'),small=innerWidth<=760,W=small?640:1100,H=small?600:600,K=small?.5:.62,svg=art(r.querySelector('.sc'),W,H,'25 pigeons walk to a finish line. 21 make it alone, 3 stop for a hint, 1 flies away.');
 const line=small?300:560,gap=small?52:78,dy=small?100:104,y0=small?145:150;
 for(let i=0;i<(H-60)/30;i++){for(let j=0;j<2;j++)el(svg,'rect',{x:line-15+j*15,y:40+i*30+(j?15:0),width:15,height:15,fill:INK})}
 stroke(svg,`M${line-15} 40V${H-20}M${line+15} 40V${H-20}`,2.4);
 // who ends up where: P1..P5 by task, in the order they were tested
 const rows=5,birds=[];const KIND='aaaaa'+'aaaaa'+'aahaa'+'ahaga'+'aahaa';
 [...KIND].forEach((k,n)=>{const row=n/5|0,col=n%5,g=el(svg,'g'),b=Crew.pigeon(g),y=y0+row*dy,end=k==='a'?line+92*K+col*gap+20:line-90-(row%2)*18;
  const m=el(g,'g',{style:'opacity:0'});if(k==='h'){shape(m,PAPER,'M-20 -142H20V-108H6L0 -98L-6 -108H-20Z',3);text(m,0,-117,'?',30)}
  birds.push({g,b,k,y,x0:-70-(4-col)*gap*.9-row*30,x:0,end,v:(small?150:235)*(1+((n*7)%5)*.05),ph:(n*.37)%1,m,st:0})});
 let run=false,t=0;const place=b=>b.g.setAttribute('transform',`translate(${f(b.x)} ${f(b.y+(b.lift||0))}) scale(${K})`);
 const home=()=>{t=0;birds.forEach(b=>{b.x=small?20+((b.end*7)%180):40+((b.ph*1000)%360);b.lift=0;b.st=0;b.g.style.opacity=1;b.m.style.opacity=0;b.left=false})};
 const start0=()=>{birds.forEach((b,n)=>{b.x=(small?28:46)+(4-n%5)*(small?0:0)+(n%5)*(small?50:86)});birds.forEach(b=>{Crew.step(1);b.b.pose(b.ph,false);b.lift=0;b.st=0;b.m.style.opacity=0;b.g.style.opacity=1;place(b)})};
 const finish=()=>{run=false;say(tx,'21 of 25 made it','Three attempts needed a hint and one ended early, so I changed those screens.',[['What I changed','fix','hot'],['Run it again','go','o']])};
 const go2=loop(dt=>{t+=dt;let busy=false;Crew.step(dt*12);for(const b of birds){
   if(b.st===0){busy=true;const s=Math.min(b.v*dt,b.end-b.x);b.x+=s;b.ph+=s/(89.6*K);b.b.pose(b.ph,false);if(b.x>=b.end-.5){b.st=1;b.w=t;if(b.k!=='a')b.m.style.opacity=1}}
   else if(b.k==='g'&&b.st<3){busy=true;if(t-b.w>1){if(b.st===1){b.st=2;b.b.hop()}b.x-=260*dt;b.lift=(b.lift||0)-330*dt;b.b.pose(b.ph,true);if(b.y+b.lift<-60){b.st=3;b.g.style.opacity=0}}}
   place(b)}
  if(!busy){finish();return false}});
 const go={go(){if(run)return;run=true;tx.querySelectorAll('.pb').forEach(b=>b.disabled=true);
   if(still){birds.forEach(b=>{b.x=b.end;if(b.k==='g')b.g.style.opacity=0;if(b.k==='h')b.m.style.opacity=1;place(b)});finish();return}start0();go2()},
  fix(){location.hash='';location.hash='failed'}};
 say(tx,'Tested with five people','Each person did five tasks on the prototype. One pigeon is one attempt.',[['Run the test','go','hot']]);on(tx,go);start0();
}
}
