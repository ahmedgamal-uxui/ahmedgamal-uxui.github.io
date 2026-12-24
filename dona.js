// Donatella, played: pack a box, and wait for the favourite that sold out
{
const {say,on,art,loop,tap,text,still,el,shape,stroke}=Play,{clamp,lerp,f,INK,PAPER,RED,TINT}=Crew,r=document.querySelector('#answers .in');
const T=[['Plain','#E9B48F',0],['Chocolate','#5B3021',1],['Vanilla','#FFF8F4',2],['Strawberry','#F0420E',3]];
function donut(p,i){const g=el(p,'g');el(g,'circle',{r:44,fill:'#D98F60',stroke:INK,'stroke-width':3});
 if(i)shape(g,T[i][1],'M0 -38C20 -39 38 -22 37 -2C41 8 32 14 30 24C22 30 14 28 8 37C-2 40 -8 32 -18 33C-28 30 -28 20 -36 12C-41 0 -34 -10 -30 -22C-22 -34 -10 -37 0 -38Z',2.6);
 el(g,'circle',{r:14,fill:'#F3D3C4',stroke:INK,'stroke-width':3});
 if(i>1)[[-20,-20,30],[8,-27,-20],[26,-10,70],[24,14,10],[2,27,80],[-22,16,-30],[-29,-2,60]].forEach(([x,y,a],k)=>el(g,'path',{d:'M-4 0H4',stroke:i===2?[RED,INK][k%2]:PAPER,'stroke-width':5,'stroke-linecap':'round',transform:`translate(${x} ${y}) rotate(${a})`}));
 else stroke(g,'M-26 -18Q-16 -31 -2 -32',3.4).setAttribute('stroke',i?'#FFF8F488':'#FFF8F4');return g}
r.innerHTML=`<div class="plx"><div class="tx"></div><div class="callbox dbox"><div><div class="sc"></div><div class="shelf">${T.map((t,i)=>`<button type="button" data-i="${i}"><svg viewBox="-50 -50 100 100" aria-hidden="true"></svg><b>${t[0]}</b><span>${i===3?'Sold out':'Add'}</span></button>`).join('')}</div></div><div class="race phs2">${[['dona-fav.webp','Favourites tab with saved donuts and prices'],['dona-delivery.webp','Delivery options with address, date and time']].map(([a,b])=>`<span class="tel"><span>${pic(a,b,'tel')}</span></span>`).join('')}</div></div></div>`;
r.querySelectorAll('.shelf svg').forEach((s,i)=>donut(s,i));
const tx=r.querySelector('.tx'),box=r.querySelector('.callbox'),fav=r.querySelector('[data-i="3"]'),svg=art(r.querySelector('.sc'),820,420,'An open box with room for six donuts');
const g0=el(svg,'g',{transform:'translate(150 60)'}),lid=el(g0,'g'),SL=[];shape(lid,RED,'M0 40L36 -46H484L520 40Z',3.4);text(lid,260,14,'DONATELLA',42,{'font-weight':900,style:'font-stretch:62%'});
shape(g0,PAPER,'M0 40H520V330H0Z',3.4);for(let i=0;i<6;i++){const x=90+(i%3)*170,y=114+(i/3|0)*140;el(g0,'circle',{cx:x,cy:y,r:52,fill:TINT,stroke:INK,'stroke-width':2,'stroke-dasharray':'5 8'});SL.push([x,y])}
const inside=el(g0,'g'),cover=el(g0,'g',{style:'display:none'});shape(cover,RED,'M0 40H520V330H0Z',3.4);text(cover,260,214,'DONATELLA',84,{'font-weight':900,style:'font-stretch:62%'});stroke(cover,'M0 74H520',3);
const birdG=el(svg,'g',{style:'display:none'}),bird=Crew.pigeon(birdG),note=el(birdG,'g');shape(note,PAPER,'M52 -112H150V-62H52Z',3);text(note,101,-78,"It's back",20);
let items=[],anim=[],bx=0,by=0,bph=0,mode='',state='out',seen=false,wait=0;
const run=loop(dt=>{anim=anim.filter(a=>{a.v+=2600*dt;a.y+=a.v*dt;if(a.y>=0){a.y=0;if(a.v<220){a.g.setAttribute('transform',a.at(0));return false}a.v*=-.3}a.g.setAttribute('transform',a.at(a.y));return true});
 if(mode){bph+=dt*1.5;if(mode==='in'){const k=Math.min(1,dt*2.6);bx+=(395-bx)*k;by+=(102-by)*k;if(Math.abs(395-bx)<4){mode='sit';wait=2.4;bird.hop()}}else if(mode==='sit'){wait-=dt;bph=.02;if(wait<0)mode='off'}else{bx+=420*dt;by-=280*dt;if(by<-60){mode='';birdG.style.display='none'}}
  Crew.step(dt*12);bird.pose(bph,false);birdG.setAttribute('transform',`translate(${f(bx)} ${f(by)}) scale(1.15)`)}
 return anim.length>0||!!mode});
function add(i){if(items.length>=6)return;const[x,y]=SL[items.length],g=donut(inside,i),a=(items.length*37)%60-30,at=q=>`translate(${x} ${f(y+q)}) rotate(${a}) scale(1.12)`;items.push(g);g.setAttribute('transform',at(still?0:-260));tap(g,`Take the ${T[i][0].toLowerCase()} one out`,()=>{if(items.length===6)return;g.remove();items=items.filter(q=>q!==g);items.forEach(()=>{});relay()});if(!still){anim.push({g,at,y:-260,v:0});run()}
 if(items.length===6)setTimeout(full,still?0:650);else count()}
const relay=()=>{items.forEach((g,k)=>g.setAttribute('transform',`translate(${SL[k][0]} ${SL[k][1]}) rotate(${(k*37)%60-30}) scale(1.12)`));count()};
const count=()=>{const p=tx.querySelector('[data-c]');if(p)p.textContent=`${items.length} of 6 packed`};
const full=()=>{cover.style.display='';lid.style.display='none';say(tx,'Box packed',seen?'With your favourite inside.':'But without your favourite. The app would have told you.',[['See the real screens','real','hot'],['Another box','again','o']])};
function bell(){if(state==='out'){state='wait';fav.classList.add('wait');fav.querySelector('span').textContent='Waiting';say(tx,'We will tell you','Pack the rest while you wait. <b data-c>'+items.length+' of 6 packed</b>');setTimeout(()=>{if(state!=='wait')return;state='in';fav.classList.remove('wait','sold');fav.querySelector('span').textContent='Add';seen=true;if(!still){birdG.style.display='';bx=-90;by=-20;mode='in';run()}if(items.length<6)say(tx,'It\'s back','The app told you. Now add it to the box. <b data-c>'+items.length+' of 6 packed</b>')},still?300:2600)}}
r.querySelector('.shelf').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const i=+b.dataset.i;if(i===3&&state!=='in')bell();else add(i)});
const go={bell,real(){box.classList.add('on');say(tx,'Both in the real app','Favourites have their own tab, and you pick the delivery time.',[['Another box','again','o']])},again(){box.classList.remove('on');items.forEach(g=>g.remove());items=[];anim=[];cover.style.display='none';lid.style.display='';state='out';seen=false;mode='';birdG.style.display='none';fav.classList.add('sold');fav.querySelector('span').textContent='Sold out';intro()}};
const intro=()=>say(tx,'Pack a box of six','Your favourite, strawberry, is sold out. <b data-c>0 of 6 packed</b>',[['Tell me when it\'s back','bell','hot']]);
fav.classList.add('sold');on(tx,go);intro();
}
