{
// the old computer switches on once it is on screen
const crt=document.getElementById('crt');new IntersectionObserver((es,o)=>es.forEach(e=>{if(e.isIntersecting){crt.classList.add('lit');o.disconnect()}}),{threshold:.4}).observe(crt);
const CV=`Ahmed Gamal
Product Designer
Cairo, Egypt | ahmedgamal2883@gmail.com
Behance: behance.net/ahmed2883 | LinkedIn: linkedin.com/in/ahmed-gamal-63b163388

SUMMARY
Product Designer with 1.5 years of experience designing Arabic (RTL) and English mobile apps and websites for startups and clients in Egypt and the GCC. I take products from research to prototypes, design systems and developer handoff in Figma, and use AI coding tools to build working prototypes.

EXPERIENCE
Freelance Product Designer, Egypt and Saudi Arabia | 2025 - Present
- Remote client work end to end: discovery, design reviews, UI, prototypes and developer specs.
- Brand and print: MOJ cafe menu (live), Nine September packaging (4 cup sizes, Ramadan edition), E8T menu visuals.
Product Designer & Partner, Menu X | Present
- Design responsive menu websites for restaurants and cafes, sold as a B2B subscription.
- As a partner, shape pricing, sales and cost planning.
Founder & Product Designer, Masar (EdTech) | Apr 2026 - Present
- Platform linking Arabic learners with mentors, real projects and employers.
- Designed the brand, bilingual UI and an AI mentor feature; built a working prototype with Lovable and Supabase.
UX/UI Design Intern, FlyRank AI
UX/UI Design Intern, NTI | Jan 2026 - Feb 2026
UX/UI Design Intern, Badihy (Best Designer in the Team award) | Jul 2025 - Aug 2025

SELECTED PROJECTS
School Files and Evidence Platform, Saudi Arabia | Web + mobile, Arabic RTL
- Turned a school's paper guide into a platform for files and evidence, per Ministry of Education rules.
- Designed role-based flows (dashboard, mobile upload, PDF export) and scoped a 28-screen MVP.
Developer Portfolio, Sara Alluhaibi, Saudi Arabia | saraeng.site
- Design system, responsive layouts, case-study pages and a no-code content dashboard.
- Custom Framer component: a hero character that follows the cursor, made with AI video (Veo, Gemini).
COIL Car Maintenance Centers, Makkah | coil.sa
- 3-step booking flow and about 98 services filterable by category and branch.
Atyaf: Analytics Dashboard | Web app case study
Clinova: AI Clinical Decision Support | AI hackathon, Orange Digital Center
- RAG prototype (Python, FAISS) that answers clinical questions from medical documents.

SKILLS
UX: User research, usability testing, competitive analysis, information architecture, user flows, wireframes, prototyping, design systems, accessibility (WCAG 2.1), responsive web and mobile, dashboards, Arabic RTL, micro-interactions, design reviews, developer handoff
Visual: Typography, color, layout and grids, visual hierarchy, brand guidelines, packaging, motion
Tools: Figma (Components, Auto Layout, Variables, Prototyping), Framer, Photoshop, Illustrator, After Effects, Lottie
AI: Lovable, Cursor, Claude, Gemini, Veo, RAG prototyping
Front-end: HTML, CSS, JavaScript, Supabase (basic)
Languages: Arabic (native), English (fluent)

EDUCATION AND ACTIVITIES
B.Sc. Mechanical Power Engineering, Menoufia University | Sep 2023 - Present
Board Member, Enactus Menoufia (GIZ award; 1st place, Juhayna league) | Oct 2024 - Sep 2025

CERTIFICATIONS
Google UX Design Professional Certificate (Google, Coursera)
Introduction to Design Systems (Uxcel)`;
const b=document.getElementById('cvcopy'),say=document.getElementById('cvsay'),box=document.getElementById('cvtext');
b.onclick=async()=>{let ok=true;try{await navigator.clipboard.writeText(CV)}catch{ok=false}
 if(!ok){box.value=CV;box.hidden=false;box.focus();box.select()}
 say.textContent=ok?'CV copied as text':'Copying is blocked here. The CV is in the box below, already selected.';b.textContent=ok?'Copied':'Select it below';setTimeout(()=>b.textContent='Copy my CV as text',2200)};
}
