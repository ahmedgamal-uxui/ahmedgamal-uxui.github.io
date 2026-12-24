// Pen: draws finished screens over the wireframes they grew from
window.Pen=(()=>{
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const NIB='<svg viewBox="0 0 76 76" aria-hidden="true"><circle cx="38" cy="38" r="31" fill="#F0420E"/><path d="M38 17 29 38l3 14h12l3-14Z" fill="#FFF8F4" stroke="#1F1612" stroke-width="2.6" stroke-linejoin="round"/><path d="M38 19v17" stroke="#1F1612" stroke-width="2.4"/><circle cx="38" cy="38" r="3" fill="#1F1612"/><path d="M13 32l-6 6 6 6M63 32l6 6-6 6" fill="none" stroke="#1F1612" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const two=(wire,fin,alt)=>`<span class="tel"><span><span class="two">${pic(wire,'','tel')}${pic(fin,alt,'tel')}</span></span></span>`;
function at(box,f){const b=box.getBoundingClientRect(),x=b.left+b.width*f;box.style.setProperty('--x',b.width*f+'px');
 box.querySelectorAll('.two').forEach(t=>{const r=t.getBoundingClientRect();if(r.width)t.style.setProperty('--c',Math.max(0,Math.min(100,100-(x-r.left)/r.width*100))+'%')})}
// the line follows the page as you scroll
function scroll(box){const l=document.createElement('span');l.className='penline';box.classList.add('pen');box.append(l);let q=0;
 const go=()=>{q=0;const r=box.getBoundingClientRect();if(r.top>innerHeight*1.4||r.bottom<-400)return;const f=still?1:Math.max(0,Math.min(1,(innerHeight*.8-r.top)/(innerHeight*.62)));at(box,f*1.04-.02);l.style.opacity=f>0&&f<1?1:0};
 const ask=()=>{if(!q)q=requestAnimationFrame(go)};addEventListener('scroll',ask,{passive:true});addEventListener('resize',ask);go()}
// the line is in your hand
function drag(box){box.classList.add('pen');const inp=box.querySelector('input');inp.insertAdjacentHTML('afterend',`<span class="penline">${NIB}</span>`);let f=.5,touched=false,on=false;
 const tel=box.querySelector('.tel'),size=()=>{if(tel)box.style.setProperty('--h',tel.offsetHeight+42+'px')};
 const set=v=>{f=Math.max(0,Math.min(1,v));inp.value=Math.round(f*100);inp.setAttribute('aria-valuetext',`${Math.round(f*100)}% ${box.dataset.say||'finished screens, the rest wireframes'}`);at(box,f)};
 const from=e=>{const b=box.getBoundingClientRect();set((e.clientX-b.left)/b.width)};
 box.addEventListener('pointerdown',e=>{if(e.button)return;touched=on=true;try{box.setPointerCapture(e.pointerId)}catch{}from(e)});
 box.addEventListener('dragstart',e=>e.preventDefault());
 box.addEventListener('pointermove',e=>{if(on)from(e)});for(const n of['pointerup','pointercancel'])box.addEventListener(n,()=>on=false);
 inp.addEventListener('input',()=>{touched=true;set(inp.value/100)});
 addEventListener('resize',()=>{size();set(f)});new ResizeObserver(()=>{size();set(f)}).observe(box);
 size();set(still?.5:.02);
 // it draws the first half by itself, once, to show what it does
 if(!still)new IntersectionObserver((es,o)=>{if(!es.some(e=>e.isIntersecting))return;o.disconnect();const t0=performance.now(),D=1500;(function run(t){if(touched)return;const k=Math.max(0,Math.min(1,(t-t0)/D));set(.02+.5*(k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2));if(k<1)requestAnimationFrame(run)})(t0)},{threshold:.55}).observe(box)}
document.querySelectorAll('.strip,.wipe').forEach(drag);
return{two,scroll}})();
