// pieces both pages share: small things that show what a product does
const Parts={
 // a screen in the machine it was made for (drawn in dev.css)
 mac:(f,alt)=>`<span class="mac"><span class="lid">${pic(f,alt)}</span></span>`,
 tel:(f,alt)=>`<span class="tel"><span>${pic(f,alt,'tel')}</span></span>`,
 // three ad apps claim the same sales; the store knows how many there were
 atyaf:()=>`<div class="demo" role="group" aria-label="What Atyaf does, with example numbers"><div><span class="big" aria-hidden="true">140</span><p class="what" role="status">sales, if you believe all three ad apps.</p><button type="button">Check with the store</button></div><div><ul>${[['Meta',62,45],['Google',48,35],['TikTok',30,20]].map(([n,c,r])=>`<li style="--c:${c};--r:${r}" data-c="${c}" data-r="${r}"><div class="lb"><span>${n}</span><span>${c}</span></div><div class="tr"><i></i></div></li>`).join('')}</ul><p class="eg">Example numbers.</p></div></div>`,
 // a pile of paper that sorts itself into checked files
 school:()=>[[-14,-3,4],[9,6,-6],[-5,-7,3],[17,2,8],[-22,5,-4],[6,-9,7],[-11,3,-2],[13,-4,-5]].map(([a,dx,dy],i)=>`<i style="--n:${i};--x:${i%4};--y:${i>>2};--a:${a}deg;--dx:${dx};--dy:${dy}"></i>`).join(''),
 // one menu, any screen
 menu:()=>`<div class="scr"><div class="hd"><span>Menu</span><i></i></div><div class="ds">${[['Flat white','#5E3A26'],['Shakshuka','#C93507'],['Basbousa','#E0A244'],['Mint lemonade','#E8D9A2']].map(([n,k])=>`<div style="--k:${k}">${n}</div>`).join('')}</div></div><label>Screen width<input type="range" min="34" max="100" value="100"></label>`,
 wire(root,still){
  root.querySelectorAll('.demo').forEach(d=>{
   const b=d.querySelector('button'),n=d.querySelector('.big'),w=d.querySelector('.what');let raf=0;
   b.onclick=()=>{const on=d.toggleAttribute('data-on'),from=+n.textContent,to=on?100:140,t0=performance.now();
    cancelAnimationFrame(raf);const go=t=>{const p=still?1:Math.min(1,(t-t0)/700),e=1-Math.pow(1-p,3);n.textContent=Math.round(from+(to-from)*e);if(p<1)raf=requestAnimationFrame(go)};raf=requestAnimationFrame(go);
    w.textContent=on?'orders the store really had. Now you know which ad to pay for.':'sales, if you believe all three ad apps.';
    b.textContent=on?'Back to the claims':'Check with the store';
    d.querySelectorAll('li').forEach(l=>l.querySelector('.lb span:last-child').textContent=on?l.dataset.r:l.dataset.c)};
  });
  root.querySelectorAll('.menu').forEach(m=>{const r=m.querySelector('input');r.min=Math.min(80,Math.max(34,Math.ceil(19500/(m.clientWidth-40||600))));r.oninput=()=>m.style.setProperty('--mw',r.value)});
 },
 // show once that the menu reflows, then leave the handle to the visitor
 sweep(m){const r=m.querySelector('input');if(m.dataset.done)return;m.dataset.done=1;const t0=performance.now();let stop=false;r.addEventListener('pointerdown',()=>stop=true,{once:true});
  const go=t=>{if(stop)return;const p=Math.min(1,(t-t0-500)/1500);if(p>0){const e=p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2;r.value=100-(100-Math.max(42,+r.min))*e;m.style.setProperty('--mw',r.value)}if(p<1)requestAnimationFrame(go)};requestAnimationFrame(go)}
};
