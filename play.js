// what every play shares: the words beside the drawing, its buttons, and drawing helpers
const Play=(()=>{
 const {el,shape,stroke}=Crew,still=matchMedia('(prefers-reduced-motion:reduce)').matches;
 // buttons: [label, action or page, look]
 const say=(tx,h,p,btns=[])=>{const had=tx.contains(document.activeElement);tx.innerHTML=`<h2 class="${h.length>26?'m':''}">${h}</h2><p role="status">${p}</p><div class="go">${btns.map(([l,a,c=''])=>/\.html/.test(a)?`<a class="pb ${c}" href="${a}">${l}</a>`:`<button type="button" class="pb ${c}" data-a="${a}">${l}</button>`).join('')}</div>`;if(had)tx.querySelector('.pb')?.focus({preventScroll:true})};
 const on=(tx,go)=>tx.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b&&!b.disabled){const [k,v]=b.dataset.a.split(':');go[k](v)}});
 const art=(box,w,h,label)=>el(box,'svg',{class:'art',viewBox:`0 0 ${w} ${h}`,role:'img','aria-label':label});
 // runs a frame function until it says it has nothing left to move
 const loop=fn=>{let id=0,last=0;const f=t=>{id=0;const dt=Math.min(.05,(t-last)/1000);last=t;if(fn(dt,t)!==false)id=requestAnimationFrame(f)};return()=>{if(!id){last=performance.now();id=requestAnimationFrame(f)}}};
 // tap with a finger, a mouse or the keyboard on part of a drawing
 const tap=(g,label,fn)=>{g.setAttribute('role','button');g.setAttribute('tabindex','0');g.setAttribute('aria-label',label);g.classList.add('tap');g.addEventListener('click',fn);g.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();fn(e)}})};
 const text=(g,x,y,s,size,o={})=>{const t=el(g,'text',{x,y,'text-anchor':'middle','font-size':size,'font-weight':800,fill:Crew.INK,...o});t.textContent=s;return t};
 return{say,on,art,loop,tap,text,still,el,shape,stroke}
})();
