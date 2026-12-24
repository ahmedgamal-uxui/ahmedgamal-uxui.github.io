{
const esc=s=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches,mobile=()=>innerWidth<=760,crt=document.getElementById('crt');
// ---- the computer: click it and go inside ----
const DOC={
 cv:['CV',`<h3>Ahmed Gamal</h3><p>Product designer in Cairo, Egypt. 1.5 years designing Arabic (RTL) and English apps and websites for startups and clients in Egypt and the GCC.</p><h4>Now</h4><ul><li>Freelance product designer, Egypt and Saudi Arabia, since 2025</li><li>Product designer and partner, Menu X</li><li>Founder and product designer, Masar, since April 2026</li></ul><h4>Skills</h4><p>Research, usability testing, information architecture, design systems, accessibility (WCAG 2.1), Arabic RTL, developer handoff.</p><h4>Tools</h4><p>Figma, Framer, Photoshop, Illustrator, After Effects, Lovable, Cursor, Claude. Basic HTML, CSS, JavaScript and Supabase.</p><h4>Languages</h4><p>Arabic (native), English (fluent)</p>`],
 free:['Freelance',`<h3>Freelance</h3><p>Product designer, Egypt and Saudi Arabia, 2025 to now.</p><h4>Product</h4><p>Remote client work end to end: discovery, design reviews, UI, prototypes and developer specs.</p><h4>Brand and print</h4><ul><li>MOJ café menu, in use now</li><li>Nine September packaging: four cup sizes and a Ramadan edition</li><li>E8T menu visuals</li></ul>`],
 menux:['Menu X',`<h3>Menu X</h3><p>Product designer and partner.</p><ul><li>I design responsive menu websites for restaurants and cafés, sold as a B2B subscription.</li><li>As a partner I shape pricing, sales and cost planning.</li></ul>`],
 masar:['Masar',`<h3>Masar</h3><p>Founder and product designer, April 2026 to now.</p><ul><li>Links Arabic learners with mentors, real projects and employers.</li><li>I designed the brand, the bilingual UI and an AI mentor.</li><li>Working prototype built with Lovable and Supabase.</li></ul>`],
 bad:['Badihy',`<h3>Badihy</h3><p>UX/UI design intern, July to August 2025.</p><p><b>Won Best Designer in the Team.</b></p>`],
 nti:['NTI',`<h3>NTI</h3><p>UX/UI design intern, January to February 2026.</p>`],
 fly:['FlyRank AI',`<h3>FlyRank AI</h3><p>UX/UI design intern.</p>`],
 edu:['Education',`<h3>Education</h3><p>B.Sc. Mechanical Power Engineering, Menoufia University, since September 2023.</p><h4>Certificates</h4><ul><li>Google UX Design Professional Certificate</li><li>Introduction to Design Systems, Uxcel</li></ul><h4>Enactus Menoufia</h4><p>Board member, October 2024 to September 2025. GIZ award, and first place in the Juhayna league.</p>`]
};
const DIR=[['About me',['cv','edu']],['Experience',['free','menux','masar']],['Internships',['bad','nti','fly']]];
const fico='<span class="fico"><i class="fb"></i><i class="fp"></i><i class="fp"></i><i class="ff"></i></span>';
document.getElementById('ics0').innerHTML=DIR.map(d=>`<span>${fico}${d[0]}</span>`).join('');
const os=document.getElementById('os'),desk=document.getElementById('desk'),dock=document.getElementById('dock'),icons=document.getElementById('icons'),low=document.querySelector('.low');
icons.innerHTML=DIR.map((d,i)=>`<button type="button" class="ico" data-i="${i}">${fico}${d[0]}</button>`).join('');
icons.addEventListener('click',e=>{const b=e.target.closest('.ico');if(b)openDir(+b.dataset.i)});
let zi=10,wn=0;const wins=new Map();
const X='<svg viewBox="0 0 8 8" aria-hidden="true"><path d="';
function win(key,title,html){
 const old=wins.get(key);if(old){restore(old);return old}
 const el=document.createElement('section'),m=mobile(),n=wn++;
 el.className='win new';el.setAttribute('aria-label',title);
 const W=desk.clientWidth;el.style.left=(m?12:Math.min(170+n%5*46,Math.max(12,W-590)))+'px';el.style.top=(m?128+n%4*30:20+n%5*38)+'px';el.style.zIndex=++zi;
 if(m)el.style.maxHeight=`calc(100% - ${140+n%4*30}px)`;
 el.innerHTML=`<div class="wt"><div><button type="button" aria-label="Close ${esc(title)}" style="--c:#FF5F57"><i>${X}M1 1l6 6M7 1 1 7"/></svg></i></button><button type="button" aria-label="Minimise ${esc(title)}" style="--c:#FEBC2E"><i>${X}M1 4h6"/></svg></i></button><button type="button" aria-label="Zoom ${esc(title)}" style="--c:#28C840"><i>${X}M4 1v6M1 4h6"/></svg></i></button></div><h2><span>${esc(title)}</span></h2></div><div class="wb" tabindex="0">${html}</div>`;
 const [c,mi,z]=el.querySelectorAll('.wt button');
 c.onclick=()=>{wins.delete(key);el.classList.add('new');setTimeout(()=>el.remove(),200);focusTop()};
 mi.onclick=()=>{el.classList.add('min');const b=document.createElement('button');b.type='button';b.textContent=title;b.onclick=()=>{restore(el);el.querySelector('.wb').focus({preventScroll:true})};el.tab=b;dock.append(b);b.focus()};
 z.onclick=()=>el.classList.toggle('max');
 el.addEventListener('pointerdown',()=>el.style.zIndex=++zi);
 const t=el.querySelector('.wt');
 t.addEventListener('pointerdown',e=>{if(e.target.closest('button')||el.classList.contains('max'))return;const sx=e.clientX-el.offsetLeft,sy=e.clientY-el.offsetTop;t.setPointerCapture(e.pointerId);
  const mv=v=>{el.style.left=Math.max(60-el.offsetWidth,Math.min(desk.clientWidth-60,v.clientX-sx))+'px';el.style.top=Math.max(0,Math.min(desk.clientHeight-44,v.clientY-sy))+'px'};
  const up=()=>{t.removeEventListener('pointermove',mv);t.removeEventListener('pointerup',up);t.removeEventListener('pointercancel',up)};
  t.addEventListener('pointermove',mv);t.addEventListener('pointerup',up);t.addEventListener('pointercancel',up)});
 desk.append(el);wins.set(key,el);el.offsetWidth;el.classList.remove('new');el.querySelector('.wb').focus({preventScroll:true});return el;
}
function restore(el){el.classList.remove('min');el.style.zIndex=++zi;if(el.tab){el.tab.remove();el.tab=null}el.querySelector('.wb').focus({preventScroll:true})}
function focusTop(){const v=[...wins.values()].filter(w=>!w.classList.contains('min')).sort((a,b)=>b.style.zIndex-a.style.zIndex)[0];(v?v.querySelector('.wb'):icons.querySelector('button')).focus({preventScroll:true})}
const openDoc=k=>win(k,DOC[k][0],DOC[k][1]);
function openDir(i){const w=win('dir'+i,DIR[i][0],`<div class="files">${DIR[i][1].map(k=>`<button type="button" class="file" data-k="${k}"><i aria-hidden="true">${k==='cv'?'CV':'TXT'}</i>${DOC[k][0]}</button>`).join('')}</div>`);
 w.querySelector('.files').onclick=e=>{const b=e.target.closest('.file');if(b)openDoc(b.dataset.k)}}
const clock=()=>{const t=new Date().toLocaleTimeString([],{hour:'numeric',minute:'2-digit'});document.getElementById('clk').textContent=t;document.getElementById('clk0').textContent=t};clock();setInterval(clock,20000);
const rest=[document.querySelector('nav'),document.querySelector('main'),document.getElementById('contact')];
let osT=0;
function boot(){
 clearTimeout(osT);document.documentElement.classList.add('lock');
 const g=crt.querySelector('.glass').getBoundingClientRect(),r=crt.getBoundingClientRect(),k=Math.max(innerWidth/g.width,innerHeight/g.height)*1.12;
 if(!reduce){low.classList.add('zoom');crt.style.transformOrigin=`${g.left-r.left+g.width/2}px ${g.top-r.top+g.height/2}px`;crt.style.transform=`translate(${innerWidth/2-(g.left+g.width/2)}px,${innerHeight/2-(g.top+g.height/2)}px) scale(${k})`}
 osT=setTimeout(()=>{os.classList.add('booted');rest.forEach(e=>e.inert=true);if(!wins.size)openDoc('cv');else focusTop()},reduce?0:560);
}
function shut(){
 clearTimeout(osT);os.classList.remove('booted');rest.forEach(e=>e.inert=false);document.documentElement.classList.remove('lock');crt.style.transform='';
 setTimeout(()=>{low.classList.remove('zoom');crt.style.transformOrigin=''},reduce?0:760);crt.focus({preventScroll:true});
}
crt.addEventListener('click',boot);document.getElementById('off').onclick=shut;
addEventListener('keydown',e=>{if(e.key==='Escape'&&os.classList.contains('booted'))shut()});

}
