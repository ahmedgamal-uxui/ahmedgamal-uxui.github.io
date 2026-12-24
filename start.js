{
const $=i=>document.getElementById(i),KEY='ag-brief';
const Q1=[['site','A website','a website',['Closest to this','COIL, an Arabic booking site','coil.html','coil-home-d.webp']],['app','A web app or dashboard','a web app',['Closest to this','Atyaf, 50+ screens, tested','atyaf.html','atyaf-dash.webp']],['mobile','A mobile app','a mobile app',['Closest to this','Dhai, a solar energy app','dhai.html','dhai-home.webp']],['print','A menu or packaging','a menu or packaging designed',['Closest to this','Menu X, menus for restaurants','work.html#menu-x','']],['team','A designer for my team','a product designer on the team',['Good to read first','My CV on one page','about.html','monitor.webp']]];
const Q2={work:['Right now it is',[['idea','Just an idea','It\'s just an idea right now.'],['built','Designed or built, not launched','It\'s designed or built, but not launched yet.'],['live','Live, but people get stuck','It\'s live, but people get stuck in it.'],['fresh','Live, and needs a new look','It\'s live, and it needs a new look.']]],
 team:['The role is',[['full','Full-time','The role is full-time.'],['part','Part-time','The role is part-time.'],['proj','For one project','It\'s for one project.']]]};
const Q3=[['ar','Arabic','in Arabic'],['en','English','in English'],['both','Arabic and English','in Arabic and English']];
let s={a:'site',b:'idea',c:'both',more:'',who:''};
try{const o=JSON.parse(localStorage.getItem(KEY));if(o)for(const k in s)if(typeof o[k]==='string')s[k]=o[k]}catch{}
if(!Q1.some(q=>q[0]===s.a))s.a='site';if(!Q3.some(q=>q[0]===s.c))s.c='both';
const set=()=>Q2[s.a==='team'?'team':'work'],fix=()=>{if(!set()[1].some(q=>q[0]===s.b))s.b=set()[1][0][0]};
const chips=(id,n,arr,v)=>$(id).querySelector('.chips').innerHTML=arr.map(q=>`<label><input type="radio" name="${n}" value="${q[0]}"${q[0]===v?' checked':''}><span>${q[1]}</span></label>`).join('');
function second(){fix();$('q2').querySelector('legend').textContent=set()[0];chips('q2','b',set()[1],s.b);$('q3').querySelector('legend').textContent=s.a==='team'?'The product is in':'It should be in'}
chips('q1','a',Q1,s.a);second();chips('q3','c',Q3,s.c);$('more').value=s.more;$('who').value=s.who;
const esc=t=>t.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
let last=[];
function write(){
 const q=Q1.find(x=>x[0]===s.a),b=set()[1].find(x=>x[0]===s.b)[2],c=Q3.find(x=>x[0]===s.c)[2],m=s.more.trim(),w=s.who.trim();
 const p=[['Hi Ahmed,\n\nI need '],[q[2],1],[s.a==='team'?'. The product is ':', '],[c,1],['. '],[b,1],m?['\n\n']:[''],[m,1],['\n\nWhen can we talk?'],[w?'\n\n':''],[w,1]];
 $('msg').innerHTML=p.map(([t,k],i)=>k&&t?`<mark${last[i]!==undefined&&last[i]!==t&&i<6?' class="new"':''}>${esc(t)}</mark>`:esc(t)).join('');last=p.map(x=>x[0]);
 const txt=p.map(x=>x[0]).join('');$('msg').dataset.t=txt;
 $('send').href='mailto:ahmedgamal2883@gmail.com?subject='+encodeURIComponent(s.a==='team'?'A product design role':'A project: '+q[2])+'&body='+encodeURIComponent(txt);
 const n=$('near'),[l,t,h,g]=q[3];n.href=h;n.querySelector('small').textContent=l;n.querySelector('b').textContent=t;const im=n.querySelector('img');im.hidden=!g;n.style.gridTemplateColumns=g?'':'minmax(0,1fr)';if(g)im.src='img/'+g;
 try{localStorage.setItem(KEY,JSON.stringify(s))}catch{}
}
const f=$('f');f.addEventListener('submit',e=>e.preventDefault());
f.addEventListener('change',e=>{const n=e.target.name;if(n.length===1){s[n]=e.target.value;if(n==='a')second();$('say').textContent='';write()}});
f.addEventListener('input',e=>{if(e.target===$('more'))s.more=e.target.value;else if(e.target===$('who'))s.who=e.target.value;else return;write()});
$('cp').onclick=async()=>{let ok=true;try{await navigator.clipboard.writeText($('msg').dataset.t)}catch{ok=false;const r=document.createRange();r.selectNodeContents($('msg'));const g=getSelection();g.removeAllRanges();g.addRange(r)}
 $('say').textContent=ok?'Copied. Send it to ahmedgamal2883@gmail.com':'Copying is blocked here, so the message is selected. Send it to ahmedgamal2883@gmail.com'};
$('send').addEventListener('click',()=>{$('say').textContent='If nothing opened, copy the message and send it to ahmedgamal2883@gmail.com'});
write();
}
