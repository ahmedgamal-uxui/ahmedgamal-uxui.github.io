{
const $=i=>document.getElementById(i),esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
// Every answer comes from my CV or a case on this site. y = I have it, near = partly, no = not there, ask = needs a conversation
const NUM={one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,ten:10,'سنتين':2,'سنتان':2};
const R=[
 ['years',/(?:at least |minimum (?:of )?)?(\d+|one|two|three|four|five|six|seven|eight|ten)\s*(?:\+|plus)?\s*(?:(?:-|–|to)\s*\d+\s*\+?)?\s*(?:years?|yrs?)(?:'|’)?(?: of)?(?: \w+){0,3} experience|(?:\d+|one|two|three|four|five|six|seven|eight|ten)\s*(?:\+|plus)?\s*(?:(?:-|–|to)\s*\d+\s*\+?)?\s*(?:years?|yrs?)(?! old| ago)|(?:خبرة\s*)?(?:لا تقل عن\s*)?(?:\d+|[٠-٩]+)\s*\+?\s*(?:سنوات|سنة|سنين|أعوام)|سنتين|سنتان/i,m=>{const t=m.replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)),d=t.match(/\d+/),w=t.toLowerCase().match(/one|two|three|four|five|six|seven|eight|ten|سنتين|سنتان/),n=d?+d[0]:w?NUM[w[0]]:9;return n<=1?['yes','A year and a half, plus three internships.','about.html#exp','See the jobs']:n<=3?['near','I have a year and a half, plus three internships.','about.html#exp','See the jobs']:['no','I have a year and a half, plus three internships.','about.html#exp','See the jobs']}],
 ['research',/user research|ux research|usability(?: test\w*)?|user test\w*|user interviews?|(?:بحث|أبحاث|ابحاث) (?:ال)?(?:مستخدم\w*|مستخدمين)|اختبار\S* (?:قابلية )?الاستخدام/i,'yes','42 surveys, 5 interviews, then a test with five people.','atyaf.html#research','Atyaf research'],
 ['ab',/a\/b test\w*|experimentation|\bkpis?\b|conversion rates?|product metrics|data.driven|اختبارات? a\/b/i,'no','I have no results from live products to show yet, so I won\'t claim any.'],
 ['system',/design systems?|component librar\w+|ui kits?|(?:أنظمة|نظام|انظمة) (?:ال)?تصميم/i,'yes','Figma variables behind 50+ screens, light and dark.','atyaf.html#system','See it switch'],
 ['proto',/(?:high.fidelity |interactive |clickable )?prototyp\w+|نماذج أولية|نموذج أولي/i,'yes','Clickable in Figma, and a working one for Masar with Lovable and Supabase.','work.html#masar','Open Masar'],
 ['wire',/wireframes?\w*|user flows?|user journeys?|information architecture|site ?maps?|رحلة المستخدم|وايرفريم/i,'yes','Drag a pen and watch my wireframes become screens.','donatella.html#checkout','Try it'],
 ['figma',/\bfigma\b|فيجما|فيغما/i,'yes','Components, auto layout, variables and prototyping. It\'s where I work.'],
 ['tools',/\bsketch\b|adobe xd|\bwebflow\b|\bjira\b|\bmiro\b|protopie|\bprinciple\b/i,'no','Not on my CV. I work in Figma and Framer.'],
 ['framer',/\bframer\b/i,'yes','A custom component for Sara\'s portfolio.','sara.html#character','See the character'],
 ['arabic',/arabic|\brtl\b|right.to.left|اللغة العربية|بالعربية|بالعربي/i,'yes','Native speaker, and I design right to left from the start.','coil.html#booking','See it in COIL'],
 ['english',/\benglish\b|ال[إا]نجليزية/i,'yes','Fluent.'],
 ['lang',/\b(?:french|german|spanish|turkish|urdu)\b/i,'no','I speak Arabic and English.'],
 ['ecom',/e-?commerce|online stores?|checkout|متاجر|متجر/i,'yes','A three-step checkout, and analytics for online stores.','donatella.html','Open Donatella'],
 ['mobile',/mobile(?: apps?| applications?)?|\bios\b|\bandroid\b|تطبيقات(?: الجوال| الهاتف| الموبايل)?|الجوال/i,'yes','Dhai for solar panels, Donatella for donuts.','dhai.html','Open Dhai'],
 ['dash',/dashboards?|data visuali[sz]ation|لوحات? (?:ال)?(?:تحكم|معلومات|بيانات)/i,'yes','Atyaf turns ad reports into one clear answer.','atyaf.html','Open Atyaf'],
 ['web',/responsive|web design|websites?|landing pages?|web app\w*|المواقع|مواقع/i,'yes','COIL and Sara Alluhaibi, both live.','coil.html','Open COIL'],
 ['lead',/mentor(?:ing)? (?:junior|other|designers)[\w ]{0,20}|lead(?:ing)? (?:a |the )?(?:design )?team|manag(?:e|ing) (?:a |the )?(?:design )?(?:team|designers)/i,'no','I haven\'t led designers. I have run client work on my own, end to end.','about.html#exp','See the jobs'],
 ['senior',/\bsenior\b|\bsr\.? (?=product|ux|ui)|سينيور/i,'near','I\'m not senior yet. My work is here so you can judge the level.','work.html','See the work'],
 ['team',/cross.?functional(?: teams?)?|stakeholders?|product managers?|أصحاب المصلحة/i,'near','I run client work end to end, and was a product designer on Dhai, in a team of five. Ask me about the rest.','dhai.html#team','The Dhai team'],
 ['dev',/hand-?offs?|developers?|engineer(?:s|ing teams?)\b|المطورين|المبرمجين/i,'yes','Specs, tokens and a walk-through for whoever builds it.','atyaf.html#system','See the variables'],
 ['a11y',/accessib\w+|\bwcag\b|سهولة الوصول/i,'yes','WCAG 2.1 is part of how I check a screen.','about.html#skill','See the skills'],
 ['motion',/motion(?: design)?|animations?|micro-?interactions?|\blottie\b|after effects|موشن/i,'yes','A character that follows your cursor.','sara.html#character','Meet it'],
 ['visual',/visual design|typography|brand(?:ing| identity)|graphic design|packaging|photoshop|illustrator|الهوية البصرية/i,'yes','A café menu in use now, and packaging in four cup sizes.','about.html#exp','See the jobs'],
 ['ai',/\bai\b|artificial intelligence|\bllms?\b|generative|الذكاء الاصطناعي/i,'yes','An AI mentor in Masar, and a RAG prototype at a hackathon.','work.html#clinova','Open Clinova'],
 ['b2b',/\bsaas\b|\bb2b\b/i,'yes','Menu X is a B2B subscription, and I\'m a partner in it.','work.html#menu-x','Open Menu X'],
 ['nocode',/\blovable\b|\bcursor\b|no.code/i,'yes','I build prototypes with Lovable, Cursor and Claude.','work.html#masar','Open Masar'],
 ['code',/\bhtml\b(?:[ ,\/&]*(?:and )?\bcss\b)?|\bcss\b|javascript|front.?end/i,'near','Basic. Enough for a prototype, not for your live front end.'],
 ['dev2',/\breact\b(?: native)?|\bvue\b|\bswift(?:ui)?\b|typescript|\bflutter\b/i,'no','Not on my CV.'],
 ['gulf',/saudi(?: arabia)?|\bksa\b|riyadh|jeddah|\bgulf\b|\bgcc\b|السعودية|الرياض|جدة|الخليج/i,'yes','COIL, School Files and Sara\'s portfolio were all made for Saudi Arabia.','work.html','See the folders'],
 ['cairo',/\bcairo\b|\begypt(?:ian)?\b|القاهرة|مصر/i,'yes','I live in Cairo.'],
 ['remote',/\bremote(?:ly)?\b|عن بعد/i,'yes','It\'s how I already work with clients in Egypt and Saudi Arabia.','about.html#exp','See the jobs'],
 ['site',/on.?site|relocat\w+|\bhybrid\b|حضوري|من المكتب/i,'ask','I\'m based in Cairo. Let\'s talk about it.'],
 ['fin',/fin.?tech|banking|payments?|بنوك|مالية/i,'no','No finance product on my CV.'],
 ['health',/health.?care|medical|clinical|صحي|طبي/i,'near','Clinova, a hackathon prototype that answers from medical documents.','work.html#clinova','Open Clinova'],
 ['edu',/ed.?tech|e-?learning|education (?:products?|platforms?)|تعليمي\S*/i,'yes','I founded Masar, and designed a platform for school files.','work.html#masar','Open Masar'],
 ['folio',/portfolio|case stud(?:y|ies)|معرض أعمال|نماذج أعمال/i,'yes','You\'re in it. Five full case studies.','work.html','See the work'],
 ['degree',/bachelor\S*|\bdegree\b|\bb\.?sc\b|بكالوريوس|شهادة جامعية/i,'near','I\'m studying Mechanical Power Engineering, and I have Google\'s UX certificate.','about.html#edu','Education'],
 ['soft',/communicat\w+(?: skills)?|team player|self.?motivated|problem.solv\w+|time management|مهارات (?:ال)?تواصل/i,'ask','Hard to prove on a page. Let\'s talk.']
];
const SAMPLE=`Product Designer
What you'll do
Run usability testing
Design mobile apps in Arabic
Build our design system
Work with developers
What we need
3+ years of experience
Basic HTML and CSS
Experience with A/B testing
Hybrid work from our office`;
const ICON={yes:'M5 17l7 8L26 5',near:'M3 17c4-9 9-7 12-2s8 7 12-2',no:'M6 6l18 18M24 6 6 24',ask:'M8 9c1-8 15-7 14 1-1 5-7 5-7 10M15 26v.2'},WORD={yes:'Yes',near:'Close',no:'No',ask:'Ask me'};
const HEAD=/^(?:what|who|why|about|requirements?|responsibilit|qualificat|skills|nice to have|must have|benefits|the role|your role|المتطلبات|المهام|المؤهلات|عن|المهارات|الشروط)/i,NEED=/require|qualif|skill|need|must|nice|have|do\b|responsib|you.ll|المتطلبات|المهام|المؤهلات|المهارات|الشروط/i,SKIP=/benefit|offer|about (?:us|the company)|perks|المزايا|عن الشركة/i;
let answers=[];
function mark(text,sample){
 const seen=new Map();answers=[];let need=false,k=0;
 const lines=text.replace(/\r/g,'').split('\n').flatMap(l=>l.length>260?l.split(/(?<=[.!؟?])\s+/):[l]).map(l=>l.replace(/^\s*(?:[-*•·▪●◦–]|\d+[.)])\s*/,'').trim()).filter(Boolean).slice(0,120);
 const html=lines.map((l,li)=>{
  const head=l.length<46&&!/[.,]$/.test(l)&&(li===0||(HEAD.test(l)&&l.split(/\s+/).length<5)||/[:：]$/.test(l));if(head)need=SKIP.test(l)?false:NEED.test(l);
  const skip=head&&li>0;let hits=[];
  if(!skip)for(const r of R)for(const m of l.matchAll(new RegExp(r[1].source,'gi'))){if(!m[0].trim())continue;if(r[0]==='years'&&/\b(?:founded|company|since)\b/i.test(l)&&!/experience/i.test(l))continue;
   if(li===0&&!/senior|lead|sr\.?\s/i.test(m[0]))continue;
   hits.push({r,a:m.index,b:m.index+m[0].length,t:m[0]})}
  hits.sort((x,y)=>x.a-y.a||y.b-x.b);hits=hits.filter((h,i)=>!hits.slice(0,i).some(g=>g.b>h.a));
  let out='',at=0;const notes=[];
  for(const h of hits){const v=typeof h.r[2]==='function'?h.r[2](h.t):h.r.slice(2),d=`${(k*.09).toFixed(2)}s`;out+=esc(l.slice(at,h.a))+`<mark class="${v[0]}" style="--d:${d}">${esc(h.t)}</mark>`;at=h.b;
   const id=h.r[0]+(h.r[0]==='years'?v[0]:'');if(!seen.has(id)){seen.set(id,1);k++;answers.push([v[0],h.t.trim(),v[1]]);notes.push([v,d])}}
  out+=esc(l.slice(at));
  if(!hits.length&&!head&&need&&l.length>8&&l.length<240){const d=`${(k++*.09).toFixed(2)}s`;out=`<mark class="ask" style="--d:${d}">${esc(l)}</mark>`;answers.push(['ask',l,'My CV doesn\'t cover this one. Ask me.']);notes.push([['ask','My CV doesn\'t cover this one. Ask me.'],d])}
  return `<div class="ln${head?' hd':''}"><p dir="auto">${out}</p>${notes.length?`<ul>${notes.map(([v,d])=>`<li class="${v[0]}" style="--d:${d}"><svg viewBox="0 0 30 30" role="img" aria-label="${WORD[v[0]]}"><path pathLength="1" d="${ICON[v[0]]}"/></svg><span>${v[1]}${v[2]?` <a href="${v[2]}">${v[3]}</a>`:''}</span></li>`).join('')}</ul>`:''}</div>`}).join('');
 $('sheet').innerHTML=html;const c=s=>answers.filter(a=>a[0]===s).length,T=answers.length,y=c('yes');
 const rest=[[c('near'),'is close','are close'],[c('no'),'is missing','are missing'],[c('ask'),'needs a talk','need a talk']].filter(x=>x[0]).map(x=>`${x[0]} ${x[0]>1?x[2]:x[1]}`);
 $('sum').textContent=T?`I have ${y} of the ${T} things ${sample?'this post asks':'you ask'} for.${rest.length?' '+(rest.length>1?rest.slice(0,-1).join(', ')+' and '+rest.at(-1):rest[0]).replace(/^./,x=>x.toUpperCase())+'.':''}`:'I couldn\'t find anything to answer in this text.';
 $('src').textContent=sample?'This is a sample post.':'Matched by keywords, so check the lines that matter to you.';
 $('mcopy').hidden=!T||sample;$('again').textContent=sample?'Paste your job post':'Paste another one'}
const edit=()=>{$('read').hidden=true;$('paste').hidden=false;$('perr').textContent='';$('post').focus({preventScroll:true});$('desk').scrollIntoView({block:'start'})};
const show=(t,s)=>{$('paste').hidden=true;$('read').hidden=false;$('ctext').hidden=true;mark(t,s);if(!s)$('desk').scrollIntoView({block:'start'})};
$('mine').onclick=$('again').onclick=edit;$('sample').onclick=()=>show(SAMPLE,true);
$('paste').onsubmit=e=>{e.preventDefault();const t=$('post').value.trim();if(t.length<30){$('perr').textContent='Paste a bit more of the post, so there\'s something to mark.';$('post').focus();return}show(t,false)};
$('mcopy').onclick=async()=>{const g=s=>answers.filter(a=>a[0]===s).map(a=>`- ${a[1]}: ${a[2]}`).join('\n'),t=`Ahmed Gamal, product designer, against your job post\n`+['yes','near','no','ask'].map(s=>g(s)&&`\n${WORD[s]}\n${g(s)}\n`).join('')+`\nahmedgamal2883@gmail.com`;let ok=true;try{await navigator.clipboard.writeText(t)}catch{ok=false}
 if(!ok){$('ctext').value=t;$('ctext').hidden=false;$('ctext').focus();$('ctext').select()}$('mcopy').textContent=ok?'Copied':'Select it below';$('csay').textContent=ok?'Answers copied':'Copying is blocked here. The text is in the box below, already selected.';setTimeout(()=>$('mcopy').textContent='Copy the answers for your team',2200)};
show(SAMPLE,true);
}
