{
const b=document.getElementById('bird'),P=Crew.pigeon(b.querySelector('svg')),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
let n=0,t=0,left=true;P.pose(.1,left);
// it walks on the spot while you poke it, at the same 12 drawings a second as the home page
const go=()=>{clearInterval(t);n=0;P.hop();t=setInterval(()=>{n++;P.pose(.1+n*.04,left);if(n>25)clearInterval(t)},83)};
if(!still)b.onclick=()=>{left=!left;go()};else b.onclick=()=>P.pose(.1,left=!left);
}
