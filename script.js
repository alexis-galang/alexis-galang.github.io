document.addEventListener('DOMContentLoaded',()=>{
 const menu=document.getElementById('menuToggle'),links=document.getElementById('siteLinks'),theme=document.getElementById('themeToggle'),top=document.getElementById('backToTop');
 const closeMenu=()=>{links.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open menu')};
 menu.addEventListener('click',()=>{const open=links.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close menu':'Open menu')});
 links.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});window.addEventListener('resize',()=>{if(innerWidth>820)closeMenu()});
 let saved='';try{saved=localStorage.getItem('alexis-theme')||''}catch(e){};
 function setTheme(dark){document.body.classList.toggle('dark-mode',dark);theme.textContent=dark?'☀️':'🌙';theme.setAttribute('aria-label',dark?'Switch to light mode':'Switch to dark mode')};setTheme(saved==='dark');theme.addEventListener('click',()=>{const dark=!document.body.classList.contains('dark-mode');setTheme(dark);try{localStorage.setItem('alexis-theme',dark?'dark':'light')}catch(e){}});
 const reveal=document.querySelectorAll('.reveal'),bars=document.querySelectorAll('.fill');const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 if('IntersectionObserver' in window&&!reduced){const io=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');io.unobserve(entry.target)}}),{threshold:.07});reveal.forEach(el=>io.observe(el));const bo=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.style.width=entry.target.dataset.width+'%';bo.unobserve(entry.target)}}),{threshold:.2});bars.forEach(el=>bo.observe(el))}else{reveal.forEach(el=>el.classList.add('visible'));bars.forEach(el=>el.style.width=el.dataset.width+'%')}
 const input=document.getElementById('toolSearch'),filters=[...document.querySelectorAll('.filter')],cats=[...document.querySelectorAll('.stack-cat')],empty=document.getElementById('noTools');let active='all';
 function applyFilter(){const term=input.value.trim().toLowerCase();let count=0;cats.forEach(cat=>{const categoryOk=active==='all'||cat.dataset.category===active;let matches=0;cat.querySelectorAll('.tool-tags span').forEach(tag=>{const ok=!term||tag.textContent.toLowerCase().includes(term);tag.hidden=!ok;if(ok)matches++});const show=categoryOk&&(!term||matches>0);cat.hidden=!show;if(show)count++});empty.hidden=count!==0};
 filters.forEach(btn=>btn.addEventListener('click',()=>{active=btn.dataset.filter;filters.forEach(b=>{const selected=b===btn;b.classList.toggle('active',selected);b.setAttribute('aria-pressed',String(selected))});applyFilter()}));input.addEventListener('input',applyFilter);
 const nav=[...links.querySelectorAll('a')];if('IntersectionObserver' in window){const so=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)nav.forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+e.target.id))}),{rootMargin:'-20% 0px -65% 0px'});document.querySelectorAll('section[id]').forEach(el=>so.observe(el))}
 function updateTop(){top.classList.toggle('show',scrollY>350)}window.addEventListener('scroll',updateTop,{passive:true});updateTop();top.addEventListener('click',()=>scrollTo({top:0,behavior:reduced?'auto':'smooth'}));document.getElementById('year').textContent=new Date().getFullYear();
});


// Training search, filters, and featured/all toggle (independent of Tech Stack filters).
document.addEventListener('DOMContentLoaded',()=>{
 const search=document.getElementById('trainingSearch');
 const cards=[...document.querySelectorAll('.training-card')];
 const buttons=[...document.querySelectorAll('.training-filter')];
 const more=document.getElementById('trainingMore');
 const count=document.getElementById('trainingCount');
 const empty=document.getElementById('noTraining');
 if(!search||!more||!count||!empty)return;
 let category='all',expanded=false;
 function update(){
  const term=search.value.trim().toLocaleLowerCase();
  const matching=cards.filter(c=>(category==='all'||c.dataset.category===category)&&c.textContent.toLocaleLowerCase().includes(term));
  const showAll=expanded||term!==''||category!=='all';
  cards.forEach(c=>{c.hidden=!matching.includes(c)||(!showAll&&c.dataset.featured!=='true')});
  const visible=cards.filter(c=>!c.hidden).length;
  count.textContent=`Showing ${visible} of ${matching.length} matching courses`;
  empty.hidden=matching.length!==0;
  more.hidden=category!=='all'||term!==''||matching.length<=12;
  more.textContent=expanded?'Show featured training':'Show all training';
  more.setAttribute('aria-expanded',String(expanded));
 }
 buttons.forEach(b=>b.addEventListener('click',()=>{category=b.dataset.trainingFilter;buttons.forEach(x=>{const on=x===b;x.classList.toggle('active',on);x.setAttribute('aria-pressed',String(on))});update()}));
 search.addEventListener('input',update);
 more.addEventListener('click',()=>{expanded=!expanded;update()});
 update();
});

document.addEventListener('DOMContentLoaded',()=>{const dialog=document.getElementById('galleryDialog'),img=document.getElementById('galleryImage'),caption=document.getElementById('galleryCaption');if(!dialog||!dialog.showModal)return;document.querySelectorAll('.gallery-thumb').forEach(b=>b.addEventListener('click',()=>{img.src=b.dataset.full;img.alt=b.dataset.caption;caption.textContent=b.dataset.caption;dialog.showModal()}));document.getElementById('galleryClose').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});dialog.addEventListener('close',()=>img.removeAttribute('src'))});

// Educational ITSM workflow, separate from existing site features.
document.addEventListener('DOMContentLoaded',()=>{const root=document.querySelector('.project-sim');if(!root)return;const steps=[['Ticket intake','Review the reported issue, confirm the affected service, and capture the necessary details.','Key check: Is this an incident or a service request?'],['Triage and prioritization','Assess impact, urgency, assignment, and applicable SLA targets. Investigate with approved diagnostic resources.','Key check: Does this need another resolver group?'],['Resolution or escalation','Perform authorized troubleshooting or request fulfillment. Escalate when specialist access or expertise is required.','Key check: Was the service restored or request fulfilled?'],['Documentation and closure','Record the outcome, confirm completion under the applicable process, and close with clear resolution notes.','Key check: Are the resolution notes accurate and reusable?']];let current=0;const buttons=[...root.querySelectorAll('[data-sim-step]')],prev=root.querySelector('#simPrevious'),next=root.querySelector('#simNext'),reset=root.querySelector('#simReset');function show(n){current=Math.max(0,Math.min(steps.length-1,n));root.querySelector('#simStage').textContent=`STAGE ${String(current+1).padStart(2,'0')} / 04`;root.querySelector('#simTitle').textContent=steps[current][0];root.querySelector('#simDescription').textContent=steps[current][1];root.querySelector('#simCheck').textContent=steps[current][2];buttons.forEach((b,i)=>{b.classList.toggle('active',i===current);b.setAttribute('aria-pressed',String(i===current))});prev.disabled=current===0;next.disabled=current===steps.length-1;}buttons.forEach((b,i)=>b.addEventListener('click',()=>show(i)));prev.addEventListener('click',()=>show(current-1));next.addEventListener('click',()=>show(current+1));reset.addEventListener('click',()=>show(0));show(0)});

// Fictional IAM troubleshooting decision lab.
document.addEventListener('DOMContentLoaded',()=>{const lab=document.querySelector('.iam-lab');if(!lab)return;const feedback=lab.querySelector('#iamFeedback'),options=lab.querySelectorAll('input[name="iamDecision"]');const responses={logs:['good','Good first step. Error 53003 indicates a Conditional Access block. Examine the sign-in event and applied policy details, then follow the authorized remediation or escalation path.'],disable:['warn','Not appropriate. Disabling Conditional Access broadly can weaken organizational security. Investigate the policy evaluation and seek approval for any policy change.'],reset:['warn','A password reset alone does not explain a Conditional Access block. Review the sign-in logs and policy evaluation first.'],ignore:['warn','Closing without investigation leaves the access problem unresolved. Confirm the issue and document a supported resolution or escalation.']};lab.querySelector('#iamEvaluate').addEventListener('click',()=>{const chosen=lab.querySelector('input[name="iamDecision"]:checked');feedback.className='iam-feedback';if(!chosen){feedback.textContent='Choose one diagnostic action first.';return}const [kind,text]=responses[chosen.value];feedback.classList.add(kind);feedback.textContent=text});lab.querySelector('#iamRestart').addEventListener('click',()=>{options.forEach(o=>o.checked=false);feedback.className='iam-feedback';feedback.textContent='Select an action to see its technical implications.'})});
