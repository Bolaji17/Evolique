const S={"Strategy & Advisory":["Brand Strategy","Business Strategy","Business Consulting","Business Development","Startup Advisory","Market Research","Product Strategy","Investor Pitch Development","Proposal Development"],
"Design & Creative":["Brand Identity Development","UI/UX Design","Product Design","Web Design","Graphic Design","Motion Graphics","Creative Direction","2D & 3D Design","Presentation Design","Event Branding"],
"Technology & AI":["Full-Stack Development","Frontend & Backend Development","Website & Mobile App Development","Software Development","Artificial Intelligence Solutions","Automation","Data Analytics","Data Science","Cybersecurity","Cloud Solutions","IT Support"],
"Marketing & Media":["Digital Marketing","Performance Marketing","SEO & SEM","Social Media Strategy & Management","Email Marketing","Public Relations","Corporate Communications","Content Strategy","Copywriting","Technical & Creative Writing","Photography","Videography","Video Production & Editing","Animation"],
"Operations, Finance & Legal":["Project Management","Operations Management","Business Process Improvement","Customer Experience Management","HR Consulting","Recruitment Support","Financial Consulting","Accounting Support","Tax Advisory","Legal Documentation Support","Virtual & Executive Assistance","Training & Capacity Development"]};
const $=id=>document.getElementById(id),K=Object.keys(S);
function show(k){document.querySelectorAll('.tab').forEach(t=>t.classList.toggle('on',t.dataset.k===k));
$('chips').innerHTML=S[k].map((s,i)=>`<div class="chip" style="animation-delay:${i*35}ms">${s}</div>`).join('')}
$('tabs').innerHTML=K.map(k=>`<button class="tab" role="tab" data-k="${k}">${k}</button>`).join('');
$('tabs').onclick=e=>{if(e.target.dataset.k)show(e.target.dataset.k)};show(K[0]);
const ST=[["Discover","We learn your goals, market and challenges."],["Strategize","We shape a clear plan and the right team."],["Build","Our specialists create the brand, product and systems."],["Execute","We launch and coordinate delivery end to end."],["Scale","We optimize and expand for sustained growth."]];
$('steps').innerHTML=ST.map((s,i)=>`<div class="step"><div class="num">0${i+1}</div><div class="card"><h3>${s[0]}</h3><p>${s[1]}</p></div></div>`).join('');
$('vals').innerHTML="Excellence,Innovation,Collaboration,Integrity,Professionalism,Accountability,Growth,Impact,Creativity,Customer-Centricity".split(',').map(v=>`<span class="val">${v}</span>`).join('');
const sel=new Set();
$('fc').innerHTML=K.map(k=>`<button type="button" data-k="${k}">${k}</button>`).join('');
$('fc').onclick=e=>{const k=e.target.dataset.k;if(!k)return;sel.has(k)?sel.delete(k):sel.add(k);e.target.classList.toggle('on')};
document.querySelectorAll('.cp[data-c]').forEach(b=>b.onclick=async()=>{const o=b.textContent;
try{await navigator.clipboard.writeText(b.dataset.c);b.textContent='Copied ✓'}catch(_){const t=document.createElement('textarea');t.value=b.dataset.c;document.body.appendChild(t);t.select();try{document.execCommand('copy');b.textContent='Copied ✓'}catch(_){b.textContent='Copy failed'}t.remove()}
setTimeout(()=>b.textContent=o,1800)});
$('go').onclick=()=>{const n=$('n').value.trim(),e=$('e').value.trim(),b=$('b').value.trim(),m=$('msg');
if(!n||!/^\S+@\S+\.\S+$/.test(e)||!b){m.textContent='Please add your name, a valid email and a short project brief.';return}
const body=`Name: ${n}\nOrganization: ${$('o').value}\nEmail: ${e}\nServices: ${[...sel].join(', ')||'Not specified'}\n\nBrief:\n${b}`;
m.textContent='Thanks, '+n.split(' ')[0]+'! Your inquiry is ready.';
const sub='Project Inquiry from '+n;$('wa').href='https://wa.me/2348115414204?text='+encodeURIComponent(sub+'\n\n'+body);$('em').href='mailto:Evolique@gmail.com?subject='+encodeURIComponent(sub)+'&body='+encodeURIComponent(body);$('send').dataset.t=sub+'\n\n'+body;$('send').hidden=false};
$('cpy').onclick=async()=>{const b=$('cpy');try{await navigator.clipboard.writeText($('send').dataset.t);b.textContent='Copied ✓'}catch(e){b.textContent='Copy failed'}setTimeout(()=>b.textContent='Copy message',1800)};
(()=>{const d=document,h=d.documentElement;
const ic=()=>$('tg').textContent=h.dataset.theme==='light'?'☾':'☀';ic();
$('tg').onclick=()=>{const t=h.dataset.theme==='light'?'dark':'light';h.dataset.theme=t;ic();try{localStorage.setItem('ev-theme',t)}catch(e){}};
const L=d.querySelector('.links');const mn=$('mn'),cl=()=>{L.classList.remove('open');mn.textContent='☰';mn.setAttribute('aria-expanded','false')};mn.setAttribute('aria-expanded','false');mn.onclick=e=>{e.stopPropagation();const o=L.classList.toggle('open');mn.textContent=o?'✕':'☰';mn.setAttribute('aria-expanded',o)};L.onclick=e=>{if(e.target.tagName==='A')cl()};d.addEventListener('click',e=>{if(!L.contains(e.target))cl()});addEventListener('keydown',e=>{if(e.key==='Escape')cl()});addEventListener('resize',()=>{if(innerWidth>860)cl()});
const bar=d.createElement('div');bar.className='bar';d.body.appendChild(bar);
const sc=()=>{const m=h.scrollHeight-innerHeight;bar.style.transform='scaleX('+(m>0?scrollY/m:0)+')'};addEventListener('scroll',sc,{passive:true});sc();
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const t=e.target;t.classList.add('in');io.unobserve(t);setTimeout(()=>t.classList.remove('rv','in'),1500)}}),{threshold:.12});
d.querySelectorAll('section .eyebrow,section h2,.lead,.card,.frame,.val,.future,.num').forEach(el=>{el.classList.add('rv');el.style.setProperty('--d',Math.min([...el.parentNode.children].indexOf(el),6)*.08+'s');io.observe(el)});
const st=[...d.querySelectorAll('.step')];let i=0;
new IntersectionObserver((es,o)=>{if(es[0].isIntersecting){$('steps').classList.add('draw');o.disconnect();setInterval(()=>{st.forEach((s,k)=>s.classList.toggle('on',k===i));i=(i+1)%st.length},1500)}},{threshold:.3}).observe($('steps'));
const so=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)d.querySelectorAll('.links a[href^="#"]').forEach(a=>a.classList.toggle('act',a.getAttribute('href')==='#'+e.target.id))}),{rootMargin:'-45% 0px -50% 0px'});d.querySelectorAll('section[id]').forEach(s=>so.observe(s));
if(matchMedia('(hover:hover) and (pointer:fine)').matches)d.querySelectorAll('.bento .card,.mv .card,.step .card').forEach(c=>{c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();c.style.setProperty('--ry',((e.clientX-r.left)/r.width-.5)*8+'deg');c.style.setProperty('--rx',-((e.clientY-r.top)/r.height-.5)*8+'deg')});c.addEventListener('pointerleave',()=>{c.style.setProperty('--rx','0deg');c.style.setProperty('--ry','0deg')})});
})();
