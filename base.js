{
// sign rises when the contact band shows
const sign=document.getElementById('sign');
new IntersectionObserver(es=>es.forEach(e=>{sign.classList.toggle('up',e.isIntersecting);if(e.isIntersecting)document.getElementById('mark').classList.add('up')}),{threshold:.35}).observe(document.getElementById('contact'));

// the menu returns as soon as you scroll back up
const nav=document.querySelector('nav');let ly=scrollY;
function navScroll(){const y=scrollY,far=y>innerHeight*.8;if(y<8||(!far&&!nav.classList.contains('show')))nav.classList.remove('back-nav','show','slide');else if(far&&!nav.classList.contains('back-nav')){nav.classList.add('back-nav');requestAnimationFrame(()=>nav.classList.add('slide'))}
 if(Math.abs(y-ly)>6){nav.classList.toggle('show',y<ly&&nav.classList.contains('back-nav'));ly=y}}
addEventListener('scroll',navScroll,{passive:true});nav.addEventListener('focusin',()=>nav.classList.contains('back-nav')&&nav.classList.add('show'));

// copy email
const copy=document.getElementById('copy');
copy.addEventListener('click',async()=>{let ok=true;try{await navigator.clipboard.writeText('ahmedgamal2883@gmail.com')}catch{ok=false}
 copy.textContent=ok?'Copied':'Select it';document.getElementById('copied').textContent=ok?'Email address copied':'Copying is blocked here. Select the address instead.';setTimeout(()=>copy.textContent='Copy',1800)});


// pictures: once the page is ready, fetch the rest of them in order, then the first screens of the cases it links to
const COVER={"atyaf.html":["atyaf-dash"],"coil.html":["coil-home-d","coil-signk-m"],"dhai.html":["dhai-panels","dhai-home","dhai-wallet"],"donatella.html":["dona-splash","dona-home","dona-dark2"],"sara.html":["sara-home-d","sara-home-m"]};
addEventListener('load',()=>{const c=navigator.connection;if(c&&(c.saveData||/2g/.test(c.effectiveType)))return;
 const rest=[...document.querySelectorAll('img[loading=lazy]')];
 const next=()=>{const i=rest.shift();if(!i)return;if(i.complete&&i.naturalWidth)return next();let d=0;const go=()=>{if(!d++)next()};i.addEventListener('load',go,{once:true});i.addEventListener('error',go,{once:true});setTimeout(go,4000);i.loading='eager'};
 for(let n=0;n<5;n++)next();
 const done=new Set(),cover=a=>{const h=(a.getAttribute('href')||'').split('#')[0];if(!COVER[h]||done.has(h))return;done.add(h);
  const l=document.createElement('link');l.rel='prefetch';l.href=h;document.head.append(l);
  COVER[h].forEach(n=>{new Image().src=`img/${innerWidth>760||devicePixelRatio>1.5?'':'s/'}${n}.webp`})};
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){io.unobserve(e.target);setTimeout(()=>cover(e.target),600)}}),{rootMargin:'400px'});
 document.querySelectorAll('a[href]').forEach(a=>{io.observe(a);a.addEventListener('pointerenter',()=>cover(a),{once:true})})});
}
