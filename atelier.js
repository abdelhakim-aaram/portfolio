(()=>{
'use strict';
const D=window.STUDIO_DATA, $=(s,p=document)=>p.querySelector(s), $$=(s,p=document)=>[...p.querySelectorAll(s)], id=s=>document.getElementById(s);
const read=(k)=>{try{return localStorage.getItem(k)}catch{return null}}, save=(k,v)=>{try{localStorage.setItem(k,v)}catch{}};
let lang=['fr','en','ar'].includes(read('studio-lang'))?read('studio-lang'):'fr', theme=read('atelier-theme')==='light'?'light':'dark', filter='all', dialogOpen=false, galleryItem=null, galleryIndex=0, opener=null, deferredInstall=null;
const ix=()=>({fr:0,en:1,ar:2})[lang], txt=a=>Array.isArray(a)?a[ix()]:a, tr=(...a)=>a[ix()], t=()=>D.copy[lang], root=document.documentElement;
const el=(tag,cls,text)=>{let e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e};
const btn=(label,fn,cls='button secondary')=>{let b=el('button',cls,label);b.type='button';b.addEventListener('click',fn);return b};
const a=(label,url,cls='')=>{let x=el('a',cls,label);x.href=url;if(/^https:/.test(url)){x.target='_blank';x.rel='noopener noreferrer'}return x};
const set=(name,val)=>{const e=id(name);if(e)e.textContent=val};
const image=(file,alt,cls='')=>{let i=el('img',cls);i.alt=alt;i.src='./media/events/'+file+'.webp';i.loading='lazy';i.decoding='async';return i};
const tags=items=>{let x=el('div','tag-row');items.forEach(v=>x.append(el('span','tag',v)));return x};
const publicPortfolio='https://abdelhakim-aaram.github.io/portfolio/',github='https://github.com/abdelhakim-aaram/', email='abdelhakimaaram@gmail.com';
function toast(message){let n=id('toast');n.textContent=message;n.classList.add('show');clearTimeout(toast.timer);toast.timer=setTimeout(()=>n.classList.remove('show'),2400)}
async function copy(value){try{await navigator.clipboard.writeText(value);toast(t().copied)}catch{prompt(t().copyEmail,value)}}
function setTheme(v){theme=v;root.dataset.theme=theme;save('atelier-theme',theme);id('theme').textContent=theme==='dark'?'☀':'◐';document.querySelector('meta[name="theme-color"]').content=theme==='dark'?'#090f0c':'#faf6ee'}
function setLang(v){lang=v;save('studio-lang',v);render();renderPhone()}
const sections=['home','projects','events','certifications','experience','skills'];
function render(){
 root.lang=lang;root.dir=lang==='ar'?'rtl':'ltr';id('language').value=lang;setTheme(theme);
 id('nav').replaceChildren(...sections.map((v,i)=>a(t().nav[i],'#'+v)),a(t().contact,'#contact'));
 set('hero-claim',tr('Des idées au prototype. Du prototype au réel.','From ideas to prototypes. From prototypes to reality.','من الفكرة إلى النموذج. ومن النموذج إلى الواقع.'));
 set('hero-kicker',tr('Étudiant en développement digital · Applications mobiles','Digital development student · Mobile apps','طالب تطوير رقمي · تطبيقات الهاتف'));
 set('hello-tip',tr('Un petit mot de bienvenue.','A little welcome.','كلمة ترحيبية صغيرة.'));
 set('phone-caption',tr('Survole le téléphone pour l’explorer.','Hover over the phone to explore it.','مرّر المؤشر فوق الهاتف لاستكشافه.'));
 set('archive-title',tr('Catalogue des projets · Études de cas','Project catalogue · Case studies','دليل المشاريع · دراسات الحالة'));
 t().detail=tr('Étude de cas','Case study','دراسة الحالة');
 set('recruiter',tr('Fiche recruteur · 30 secondes','Recruiter view · 30 seconds','ملخص للتوظيف · 30 ثانية'));
 set('search-title',tr('Explorer le portfolio','Explore the portfolio','استكشف الملف'));
 id('search-trigger').setAttribute('aria-label',tr('Rechercher dans le portfolio','Search the portfolio','ابحث في الملف'));
 id('site-search').placeholder=tr('Un projet, une compétence, un certificat…','Project, skill, certificate…','مشروع، مهارة، شهادة…');
 id('project-search').placeholder=tr('Rechercher un projet…','Find a project…','ابحث عن مشروع…');
 id('project-search').setAttribute('aria-label',id('project-search').placeholder);
 const staticIds={'top-contact':'contact','availability':'availability','hero-role':'role','hero-description':'intro','hero-projects':'projects','hero-cv':'cv','hero-focus':'focus','discover':'discover','proof-prize':'prize','proof-stack':'stack','proof-stage':'stage','proof-duration':'duration','repo-title':'repoTitle','repo-refresh':'refresh','jobs-title':'jobs','education-title':'education','cv-title':'cvTitle','cv-desc':'cvDesc','cv-view':'cv','cv-download':'cvDownload','copy-email':'copyEmail','name-label':'name','email-label':'email','message-label':'message','send':'send','form-note':'note','share':'share','back-top':'top','phone-launch-label':'phone','hello-text':'hello','install':'install'};
 Object.entries(staticIds).forEach(([k,v])=>set(k,t()[v]));
 for(const [i,key] of ['projects','events','certs','experience','skills','contact'].entries()){set(key+'-label',t().labels[i]);set(key+'-title',t().titles[i]);set(key+'-desc',t().desc[i]);}
 id('greeting-close').setAttribute('aria-label',t().close);id('dialog-close').setAttribute('aria-label',t().close);id('phone-close').setAttribute('aria-label',t().close);
 set('story-title',tr('De Tazart à Agadir','From Tazart to Agadir','من تازارت إلى أكادير'));set('story-text',txt(D.story));renderFeatures();renderProjects();renderEvents();renderCerts();renderResume();renderSkills();renderRepos();highlight();
}
const filterKeys=['all','mobile','web','desktop','iot','design'];
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const catNames=p=>p.cat.map(v=>t().filter[filterKeys.indexOf(v)]).join(' · ');
let projectQuery='';
function renderFeatures(){
 const root=id('project-features');
 root.replaceChildren(...D.projects.slice(0,2).map(p=>{
   const card=el('article','featured-project'), visual=btn('',()=>projectDetail(p),'featured-image');
   visual.setAttribute('aria-label',t().detail+' — '+p.title);visual.append(image(p.art,p.title));
   visual.append(el('span','image-badge',p.award?tr('🥈 2ᵉ prix · TechNovate','🥈 2nd prize · TechNovate','🥈 المركز الثاني · TechNovate'):tr('Projet présenté à la CMC','Project presented at CMC','مشروع عُرض في CMC')));
   const b=el('div','featured-body');b.append(el('h3','',p.title),el('p','',txt(p.desc)),tags(p.tech));
   const buttons=el('div','feature-actions');buttons.append(btn(t().detail,()=>projectDetail(p),'button primary'),btn(p.id==='samak'?tr('Essayer la simulation','Try the simulation','جرّب المحاكاة'):t().photos,()=>p.id==='samak'?openLab():eventGallery(D.events[p.event]),'button secondary'));
   b.append(buttons);card.append(visual,b);return card
 }));
}
function renderProjects(){
 const f=id('filters');f.replaceChildren(...filterKeys.map((x,i)=>{let b=btn(t().filter[i],()=>{filter=x;renderProjects();id('filters').querySelector('[data-filter="'+x+'"]')?.focus()},'filter');b.dataset.filter=x;b.setAttribute('aria-pressed',String(filter===x));return b}));
 const source=filter==='all'&&!projectQuery?D.projects.slice(2):D.projects;
 const items=source.filter(p=>(filter==='all'||p.cat.includes(filter))&&norm(p.title+' '+txt(p.desc)+' '+p.tech.join(' ')+' '+catNames(p)).includes(norm(projectQuery)));
 set('project-count',items.length+' / '+source.length+' '+tr('projets','projects','مشاريع'));
 const glyphs={bingo:'B!',inclusif:'Aa',stock:'▦',aqua:'≈',meca:'◇',tennis:'◉',nba:'◎',calc:'±',carnet:'@'};
 const rows=items.map(p=>{
   const row=el('article','project-row');const glyph=el('div','project-glyph '+(p.tone||''));
   if(p.art)glyph.append(image(p.art,p.title));else glyph.textContent=glyphs[p.id]||'⌘';
   const body=el('div','project-info');body.append(el('p','row-cats',catNames(p)),el('h3','',p.title),el('p','',txt(p.desc)));
   const tech=el('div','project-tech');tech.append(tags(p.tech));const actions=el('div','row-actions');actions.append(btn(t().detail,()=>projectDetail(p),'button secondary compact'));row.append(glyph,body,tech,actions);return row;
 });id('projects-grid').replaceChildren(...(rows.length?rows:[el('p','empty-state',tr('Aucun projet trouvé. Essaie un autre mot.','No projects found. Try another term.','لم يتم العثور على مشاريع. جرّب كلمة أخرى.'))]));
}
id('project-search').oninput=e=>{projectQuery=e.target.value.trim();renderProjects()};
function titleOf(item){return txt(item.title)}
function eventGallery(item,index=0){galleryItem=item;galleryIndex=index;openDialog(titleOf(item),renderPhoto())}
function renderPhoto(){
 let box=el('div','gallery-view');let f=galleryItem.photos[galleryIndex];let picture=image(f[0],f[ix()+1],'full-photo');picture.loading='eager';
 const row=el('div','photo-nav');const prev=btn('‹ '+t().prev,()=>movePhoto(-1),'button secondary compact'),next=btn(t().next+' ›',()=>movePhoto(1),'button secondary compact');prev.hidden=next.hidden=galleryItem.photos.length===1;
 row.append(prev,el('p','',f[ix()+1]+' · '+(galleryIndex+1)+' / '+galleryItem.photos.length),next);box.append(picture,row);return box
}
function movePhoto(step){galleryIndex=(galleryIndex+step+galleryItem.photos.length)%galleryItem.photos.length;id('dialog-content').replaceChildren(renderPhoto());let b=$$('button',id('dialog-content'));b[step>0?b.length-1:0]?.focus()}
function openDialog(title,content){const d=id('detail-dialog');if(!d.open)opener=document.activeElement;set('dialog-title',title);id('dialog-content').replaceChildren(content);if(!d.open)d.showModal();dialogOpen=true;id('dialog-close').focus()}
function projectDetail(p){galleryItem=null;const x=el('div','dialog-project');if(p.art){const cover=image(p.art,p.title);cover.loading='eager';x.append(cover)}x.append(el('p','',txt(p.detail||p.desc)),tags(p.tech));if(p.event!==undefined)x.append(teamBlock(D.events[p.event]));const study=window.KOMODO_CASES?.[p.id];if(study){const grid=el('section','case-study');grid.append(el('h3','case-title',tr('Étude de cas','Case study','دراسة الحالة')));const labels=[tr('Le défi','The challenge','التحدي'),tr('La solution','The solution','الحل'),tr('Ma contribution','My contribution','مساهمتي'),tr('Résultat & état du projet','Outcome & project status','النتيجة وحالة المشروع'),tr('Pistes d’amélioration','Next steps','آفاق التطوير')];study.forEach((part,i)=>{const item=el('article','case-step'+(i===4?' case-future':''));item.append(el('h4','',labels[i]),el('p','',txt(part)));grid.append(item)});x.append(grid)}const buttons=el('div','feature-actions');if(p.event!==undefined)buttons.append(btn(t().photos,()=>eventGallery(D.events[p.event]),'button secondary'));if(p.id==='samak')buttons.append(btn(tr('Essayer la simulation','Try the simulation','جرّب المحاكاة'),openLab,'button primary'));if(p.repo){const found=repos.find(r=>r.name.toLowerCase()===p.repo.toLowerCase());if(found)buttons.append(a('GitHub',found.html_url,'button secondary'));else buttons.append(a('GitHub',github.slice(0,-1),'button secondary'))}x.append(buttons);openDialog(p.title,x)}
function openLab(){
 galleryItem=null;const box=el('div','dialog-project');box.append(el('p','',tr('Explore le comportement du prototype. Déplace le curseur pour simuler une lecture du capteur DS18B20. Aucun capteur réel n’est connecté.','Explore the prototype behavior. Move the slider to simulate a DS18B20 sensor reading. No real sensor is connected.','استكشف سلوك النموذج الأولي. حرّك المؤشر لمحاكاة قراءة مستشعر DS18B20. لا يوجد مستشعر فعلي متصل.')));
 const lab=el('div','lab-demo'),top=el('div','lab-top'),v=el('strong','','22 °C');top.append(el('span','',tr('Température simulée','Simulated temperature','درجة الحرارة المحاكاة')),v);
 const label=el('label','',tr('Valeur du capteur (°C)','Sensor value (°C)','قيمة المستشعر (°C)'));label.htmlFor='temp-range';const range=el('input');range.type='range';range.min=-20;range.max=40;range.value=22;range.id='temp-range';const status=el('div','lab-status');status.setAttribute('aria-live','polite');
 const note=el('p','',tr('Seuil de test historique : 26 °C. Cette démonstration n’est pas une recommandation sanitaire ni un outil de surveillance réelle.','Historical test threshold: 26 °C. This demonstration is not food safety guidance or a real monitoring tool.','عتبة الاختبار القديمة: 26 °C. هذه المحاكاة ليست توصية صحية أو أداة مراقبة فعلية.'));
 function update(){let n=Number(range.value),alert=n>=26;v.textContent=n+' °C';status.classList.toggle('alert',alert);status.textContent=alert?tr('● Alerte de test — LED rouge','● Test alert — red LED','● إنذار اختبار — ضوء أحمر'):tr('● Test normal — LED verte','● Normal test — green LED','● اختبار عادي — ضوء أخضر')}
 range.oninput=update;update();lab.append(top,label,range,status,note);box.append(lab,btn(t().detail,()=>projectDetail(D.projects[0]),'button secondary'));openDialog(tr('SamakTrack · Simulation','SamakTrack · Simulation','SamakTrack · محاكاة'),box);
}
/* Compact, circular carousels. All items remain available with keyboard, touch or buttons. */
const carouselIndex={events:0,certs:0};
function teamBlock(item){
 const box=el('div','team-block');
 if(!item.team)return box;
 box.append(el('h4','',tr('Équipe','Team','الفريق')+' · '+item.team));
 const names=el('div','team-names');item.members.forEach(n=>names.append(el('span',n==='Abdelhakim AARAM'?'my-name':'',n)));box.append(names);return box;
}
function carousel(key,host,items,renderCard){
 const node=id(host), label=key==='events'?t().titles[1]:t().titles[2];
 node.replaceChildren();node.setAttribute('role','region');node.setAttribute('aria-label',label);
 const view=el('div','carousel-view deck-layout'),pager=el('div','carousel-controls'),quick=el('div','carousel-choices'),counter=el('span','carousel-counter');counter.setAttribute('aria-live','polite');
 const media=el('div','deck-media'),deck=el('div','card-deck'),details=el('div','deck-details'),thumbHost=el('div','deck-thumbnails');
 deck.classList.toggle('certificate-deck',key==='certs');media.append(deck,thumbHost);view.append(media,details);
 let startX=0,startY=0,swiped=false;
 const cards=items.map((item,i)=>{
   const card=btn('',()=>{if(carouselIndex[key]===i)eventGallery(item);else go(i)},'deck-card');
   const img=image(item.photos[0][0],item.photos[0][ix()+1]);img.loading='eager';
   card.append(img,el('span','deck-card-caption',titleOf(item)));deck.append(card);return card;
 });
 const update=()=>{
  const i=carouselIndex[key],item=items[i],rendered=renderCard(item);details.replaceChildren(rendered.querySelector('.slide-body'));
  const thumbs=rendered.querySelector('.thumbs');thumbHost.replaceChildren();if(thumbs)thumbHost.append(thumbs);
  counter.textContent=(i+1)+' / '+items.length;
  cards.forEach((b,j)=>{
    let offset=(j-i+items.length)%items.length;if(offset>Math.floor(items.length/2))offset-=items.length;
    const active=offset===0;b.dataset.offset=String(offset);b.classList.toggle('active',active);
    b.setAttribute('aria-label',(active?(key==='events'?t().photos:t().cert):tr('Afficher','Show','عرض'))+' — '+titleOf(items[j]));
    b.setAttribute('aria-pressed',String(active));
  });
  Array.from(quick.children).forEach((b,j)=>{b.classList.toggle('selected',i===j);b.setAttribute('aria-pressed',String(i===j))});
 };
 const go=i=>{carouselIndex[key]=(i+items.length)%items.length;update()};
 const arrow=(delta)=>{let b=btn(delta<0?'‹':'›',()=>go(carouselIndex[key]+delta),'carousel-arrow');b.setAttribute('aria-label',delta<0?t().prev:t().next);return b};
 let prev=arrow(-1),next=arrow(1);pager.append(prev,counter,next);
 items.forEach((item,i)=>{
  let b=btn('',()=>go(i),'carousel-choice');b.append(image(item.photos[0][0],'','choice-image'),el('span','',titleOf(item)));quick.append(b);
 });
 node.onkeydown=e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();go(carouselIndex[key]+((e.key==='ArrowRight')!==(root.dir==='rtl')?1:-1))}};
 view.addEventListener('touchstart',e=>{startX=e.changedTouches[0].clientX;startY=e.changedTouches[0].clientY;swiped=false},{passive:true});
 view.addEventListener('touchend',e=>{let dx=e.changedTouches[0].clientX-startX,dy=e.changedTouches[0].clientY-startY;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.35){swiped=true;go(carouselIndex[key]+((dx<0)!==(root.dir==='rtl')?1:-1));setTimeout(()=>swiped=false,350)}},{passive:true});
 view.addEventListener('click',e=>{if(swiped){e.preventDefault();e.stopImmediatePropagation()}},true);
 node.append(pager,view,quick);update();
}
function renderEvents(){carousel('events','event-grid',[D.events[0],D.events[2],D.events[1]],item=>{
 const card=el('article','event-slide'),col=el('div','slide-media'),cover=btn('',()=>eventGallery(item),'slide-image');cover.setAttribute('aria-label',t().photos+' — '+item.title);cover.append(image(item.photos[0][0],item.photos[0][ix()+1]),el('span','photo-count',item.photos.length+' '+tr('photo(s)','photo(s)','صور')));col.append(cover);
 if(item.photos.length>1){const thumbs=el('div','thumbs');item.photos.slice(1).forEach((p,i)=>{const b=btn('',()=>eventGallery(item,i+1),'');b.setAttribute('aria-label',p[ix()+1]);b.append(image(p[0],p[ix()+1]));thumbs.append(b)});col.append(thumbs)}
 const body=el('div','slide-body');body.append(el('span','slide-badge',txt(item.badge)),el('h3','',titleOf(item)),el('p','slide-meta',txt(item.date)+' · '+item.place),el('p','slide-description',txt(item.body)),teamBlock(item));
 const actions=el('div','feature-actions');actions.append(btn(t().photos,()=>eventGallery(item),'button primary'));
 const project=D.projects.find(p=>p.event===D.events.indexOf(item));if(project)actions.append(btn(t().detail,()=>projectDetail(project),'button secondary'));body.append(actions);card.append(col,body);return card;
})}
function renderCerts(){carousel('certs','cert-grid',D.certs,item=>{
 let card=el('article','cert-slide'),cover=btn('',()=>eventGallery(item),'slide-certificate');cover.setAttribute('aria-label',t().cert+' — '+titleOf(item));cover.append(image(item.photos[0][0],item.photos[0][ix()+1]));
 let body=el('div','slide-body');body.append(el('h3','',titleOf(item)),el('p','slide-meta',item.issuer),el('p','slide-description',txt(item.date)),btn(t().cert,()=>eventGallery(item),'button primary'));card.append(cover,body);return card;
})}
let resumeTab='jobs';
function renderResume(){
 const tabRoot=id('resume-tabs');tabRoot.replaceChildren();
 const select=k=>{resumeTab=k;for(const key of ['jobs','education']){id(key).hidden=key!==k;const b=tabRoot.querySelector('[data-tab="'+key+'"]');b.setAttribute('aria-pressed',String(key===k))}};
 for(const k of ['jobs','education']){let b=btn(t()[k]+' · '+D[k].length,()=>select(k),'resume-tab');b.dataset.tab=k;tabRoot.append(b);
 id(k).replaceChildren(...D[k].map(item=>{let x=el('article');x.append(el('span','time',txt(item.date)),el('h4','',txt(item.title)),el('p','',item.org));if(item.desc)x.append(el('p','',txt(item.desc)));if(item.cert!==undefined)x.append(btn(t().cert,()=>eventGallery(D.certs[item.cert]),'link-button'));return x}))}
 select(resumeTab);
}
function renderSkills(){id('skills-grid').replaceChildren(...D.skills.map(s=>{let x=el('article','skill-card');x.append(el('h3','',txt(s.title)),tags(s.tags));return x}));id('languages').replaceChildren(...D.languageLevels.map((v,i)=>{let x=el('span');x.append(el('b','',txt(v)+': '),document.createTextNode(i<2?tr('Langue maternelle','Native','لغة أم'):tr('Intermédiaire','Intermediate','متوسط')));return x}))}
let repoState='fallback',repos=['BiiiNGooo','Tennis-Game','NBA-GAME','Calculatrice','mon-magazin','portfolio'].map(name=>({name,html_url:github+name}));
function renderRepos(){set('repo-status',repoState==='live'?t().repoLive:repoState==='loading'?t().repoLoading:t().repoFallback);id('repo-list').replaceChildren(...repos.map(r=>a(r.name,r.html_url)))}
async function fetchRepos(){repoState='loading';renderRepos();try{let r=await fetch('https://api.github.com/users/abdelhakim-aaram/repos?type=public&sort=updated&per_page=100');if(!r.ok)throw Error('GitHub '+r.status);let data=await r.json();if(!Array.isArray(data))throw Error('invalid response');repos=data.filter(x=>!x.private&&x.html_url.startsWith(github)).map(({name,html_url})=>({name,html_url}));repoState='live'}catch{repoState='fallback'}renderRepos()}
id('repo-refresh').onclick=fetchRepos;
const dialog=id('detail-dialog');id('dialog-close').onclick=()=>dialog.close();dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});dialog.addEventListener('close',()=>{dialogOpen=false;galleryItem=null;opener?.focus()});dialog.addEventListener('keydown',e=>{if(galleryItem&&(e.key==='ArrowLeft'||e.key==='ArrowRight')){e.preventDefault();movePhoto(e.key==='ArrowRight'?1:-1)}});
id('theme').onclick=()=>setTheme(theme==='light'?'dark':'light');id('language').onchange=e=>setLang(e.target.value);
id('menu-toggle').onclick=()=>{let nav=id('nav');let v=nav.classList.toggle('open');id('menu-toggle').setAttribute('aria-expanded',String(v))};
id('nav').addEventListener('click',e=>{if(e.target.closest('a')){id('nav').classList.remove('open');id('menu-toggle').setAttribute('aria-expanded','false')}});
function highlight(){let s='home';for(const n of [...sections,'contact']){if(id(n).getBoundingClientRect().top<=130)s=n}$$('#nav a').forEach(x=>x.classList.toggle('active',x.hash==='#'+s))}
let scrollQueued=false;window.addEventListener('scroll',()=>{if(!scrollQueued){scrollQueued=true;requestAnimationFrame(()=>{highlight();scrollQueued=false})}},{passive:true});
const greetingWrap=id('greeting-wrap'),greetingTrigger=id('hello'),greetingPreview=id('greeting-preview');
const canHover=matchMedia('(hover:hover) and (pointer:fine)');
let greetingOpen=false,greetingTimer;
function setGreeting(open){
  clearTimeout(greetingTimer);
  greetingOpen=open;
  if(open){
    const r=greetingTrigger.getBoundingClientRect();
    greetingWrap.classList.toggle('greeting-below',r.top<385 && innerHeight-r.bottom>r.top);
  }
  greetingWrap.classList.toggle('greeting-open',open);
  greetingTrigger.setAttribute('aria-expanded',String(open));
  greetingPreview.setAttribute('aria-hidden',String(!open));
  greetingPreview.inert=!open;
}
greetingTrigger.addEventListener('pointerenter',e=>{if(canHover.matches&&e.pointerType==='mouse')setGreeting(true)});
greetingWrap.addEventListener('pointerenter',()=>clearTimeout(greetingTimer));
greetingWrap.addEventListener('pointerleave',e=>{if(canHover.matches&&e.pointerType==='mouse')greetingTimer=setTimeout(()=>setGreeting(false),100)});
greetingTrigger.addEventListener('focus',()=>{if(greetingTrigger.matches(':focus-visible'))setGreeting(true)});
greetingTrigger.addEventListener('click',e=>{if(canHover.matches&&e.detail>0){setGreeting(true)}else{setGreeting(!greetingOpen)}});
id('greeting-close').onclick=()=>{setGreeting(false)};
document.addEventListener('pointerdown',e=>{if(greetingOpen&&!greetingWrap.contains(e.target))setGreeting(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&greetingOpen)setGreeting(false)});
greetingWrap.addEventListener('focusout',e=>{if(!greetingWrap.contains(e.relatedTarget)&&!greetingWrap.matches(':hover'))setGreeting(false)});

id('copy-email').onclick=()=>copy(email);
id('contact-form').onsubmit=e=>{e.preventDefault();const d=new FormData(e.target);location.href='mailto:'+email+'?subject='+encodeURIComponent('Portfolio — '+d.get('name'))+'&body='+encodeURIComponent(d.get('message')+'\n\n'+d.get('name')+'\n'+d.get('email'));};
id('share').onclick=()=>{galleryItem=null;const x=el('div','dialog-share');const qr=el('img','share-qr');qr.src='./portfolio-qr.svg';qr.alt='QR code';x.append(el('p','',t().shareNote),qr,a(t().publicLink,publicPortfolio,'button primary'),btn(t().sharePrivate,()=>copy(publicPortfolio),'button secondary'));openDialog(t().share,x)};
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferredInstall=e;id('install').hidden=false});id('install').onclick=async()=>{if(deferredInstall){await deferredInstall.prompt();deferredInstall=null;id('install').hidden=true}};
/* Global search and recruiter-ready summary. */
const searchDialog=id('search-dialog'),siteSearch=id('site-search');
function recruiterView(){
 galleryItem=null;const box=el('div','dialog-project'),grid=el('div','recruiter-summary');
 const rows=[
 [tr('Disponibilité','Availability','التوفر'),tr('Avril 2027 · 4 à 5 semaines','April 2027 · 4–5 weeks','أبريل 2027 · 4–5 أسابيع')],
 [tr('Profil','Profile','الملف الشخصي'),tr('2e année · Développement digital, applications mobiles · CMC','2nd year · Digital development, mobile apps · CMC','السنة الثانية · التطوير الرقمي، تطبيقات الهاتف · CMC')],
 [tr('Technologies','Technologies','التقنيات'),'Kotlin, Android, Flutter, Dart, Web, SQL, Python'],
 [tr('Distinction','Award','التميز'),tr('2e prix · TechNovate Hackathon 2026 · SamakTrack','2nd prize · TechNovate Hackathon 2026 · SamakTrack','المركز الثاني · TechNovate 2026 · SamakTrack')]];
 rows.forEach(([k,v])=>{let c=el('div');c.append(el('strong','',k),el('p','',v));grid.append(c)});
 const actions=el('div','recruiter-actions');actions.append(a(t().cv,'./media/CV-Abdelhakim.pdf','button primary'),a(t().cvDownload,'./media/CV-Abdelhakim.pdf','button secondary'),a('LinkedIn','https://www.linkedin.com/in/abdelhakim-aaram-880a99214','button secondary'));
 actions.children[0].target='_blank';actions.children[0].rel='noopener';actions.children[1].download='CV-Abdelhakim-AARAM.pdf';
 box.append(el('p','',tr('Les informations essentielles pour découvrir mon profil en un coup d’œil.','The essential facts at a glance.','المعلومات الأساسية في لمحة.')),grid,actions);openDialog(tr('Fiche recruteur','Recruiter view','ملخص للتوظيف'),box);
}
id('recruiter').onclick=recruiterView;
function jumpTo(section){location.hash=section;id(section)?.scrollIntoView({behavior:'smooth',block:'start'})}
function searchItems(){
 const base=[{title:tr('Fiche recruteur','Recruiter view','ملخص للتوظيف'),type:'CV',keys:'stage internship cv',action:recruiterView},
 {title:t().cv,type:'PDF',keys:'resume cv',action:()=>window.open('./media/CV-Abdelhakim.pdf','_blank','noopener')},
 {title:tr('Téléphone KOMODO','KOMODO phone','هاتف KOMODO'),type:'KOMODO OS',keys:'phone téléphone os',action:()=>{if(responsive.matches)openPhone();else{jumpTo('home');stage.focus();stage.classList.add('engaged')}}}];
 const studies=D.projects.map(p=>({title:p.title,type:tr('Projet','Project','مشروع'),keys:p.tech.join(' ')+' '+txt(p.desc),action:()=>projectDetail(p)}));
 const events=D.events.map(p=>({title:p.title,type:tr('Événement','Event','فعالية'),keys:p.place+' '+txt(p.date)+' '+txt(p.body),action:()=>eventGallery(p)}));
 const certs=D.certs.map(p=>({title:titleOf(p),type:tr('Certificat','Certificate','شهادة'),keys:p.issuer+' '+txt(p.date),action:()=>eventGallery(p)}));
 const pages=sections.concat('contact').map((p,i)=>({title:i===sections.length?t().contact:t().nav[i],type:tr('Section','Section','قسم'),keys:p+(p==='skills'?D.skills.map(s=>s.tags.join(' ')).join(' '):''),action:()=>jumpTo(p)}));
 return [...base,...studies,...events,...certs,...pages];
}
function renderSearch(){const q=norm(siteSearch.value.trim()),items=searchItems().filter(p=>norm(p.title+' '+p.type+' '+p.keys).includes(q)).slice(0,q?18:9);
 id('search-results').replaceChildren(...items.map(item=>{let b=btn('',()=>{searchDialog.close();item.action()},'search-result');b.append(el('span','',item.title),el('small','',item.type));return b}));
 if(!items.length)id('search-results').append(el('p','empty-state',tr('Aucun résultat.','No results.','لا توجد نتائج.')))
}
function openSearch(){if(dialog.open||phoneIsModal)return;siteSearch.value='';renderSearch();if(!searchDialog.open)searchDialog.showModal();siteSearch.focus()}
id('search-trigger').onclick=openSearch;id('search-close').onclick=()=>searchDialog.close();siteSearch.oninput=renderSearch;
searchDialog.addEventListener('click',e=>{if(e.target===searchDialog)searchDialog.close()});
searchDialog.addEventListener('keydown',e=>{if(e.key==='ArrowDown'&&document.activeElement===siteSearch){e.preventDefault();$('#search-results button')?.focus()}else if(e.key==='Enter'&&document.activeElement===siteSearch){e.preventDefault();$('#search-results button')?.click()}});
document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();if(searchDialog.open)searchDialog.close();else openSearch()}});
function localClock(){set('local-clock',new Intl.DateTimeFormat(lang,{timeZone:'Africa/Casablanca',hour:'2-digit',minute:'2-digit',timeZoneName:'short',hour12:false}).format(new Date()))}
/* Phone, lock screen plus a custom OS. */
const stage=el('div','device-stage'),device=el('div','device');device.innerHTML='<div class="device-shell"></div><div class="device-side"></div><div class="device-side"></div><div class="device-side"></div><div class="device-back"><div class="camera-block"><i class="lens"></i><i class="lens"></i><i class="lens"></i><i class="flash"></i></div><div class="device-logo">KOMODO</div></div><div class="device-front"><div class="device-screen"><div class="device-status"><span class="device-clock"></span><span>••• ▰</span></div><div class="phone-camera" aria-hidden="true"></div><div class="device-area"></div><nav class="phone-nav"></nav><div class="home-indicator"></div></div></div>';
stage.append(device);stage.tabIndex=-1;let area=$('.device-area',device),phoneNav=$('.phone-nav',device),phoneState='lock',phoneStack=[],phoneFocus=null,phoneIsModal=false,gameTarget=1,gameAttempts=0,gameStatus='',gameOver=false,aiResult='';
const phoneIcons=['◉','⌘','▧','▤','✉','✦','⚙','♧','♟'];
const responsive=matchMedia('(max-width:1050px)');
function placePhone(){if(responsive.matches){id('mobile-phone-slot').append(stage)}else{closePhone();id('phone-slot').append(stage)}}
function openPhone(){phoneFocus=document.activeElement;phoneIsModal=true;id('phone-launch').setAttribute('aria-expanded','true');id('phone-modal').hidden=false;document.body.classList.add('modal-open');id('phone-close').focus();stage.classList.add('engaged')}
function closePhone(){if(!phoneIsModal)return;phoneIsModal=false;id('phone-launch').setAttribute('aria-expanded','false');id('phone-modal').hidden=true;document.body.classList.remove('modal-open');stage.classList.remove('engaged');phoneFocus?.focus()}
id('phone-launch').onclick=openPhone;id('phone-close').onclick=closePhone;$('.phone-overlay').onclick=closePhone;responsive.addEventListener('change',placePhone);
id('phone-modal').addEventListener('keydown',e=>{if(dialogOpen)return;if(e.key==='Escape'){closePhone();return}if(e.key==='Tab'){const all=$$('button,a[href],input,select',id('phone-modal')).filter(x=>!x.hidden&&x.getClientRects().length);if(!all.length)return;let first=all[0],last=all.at(-1);if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}}});
stage.addEventListener('pointerdown',()=>stage.classList.add('engaged'));stage.addEventListener('pointerleave',()=>{if(!phoneIsModal&&!stage.contains(document.activeElement))stage.classList.remove('engaged')});stage.addEventListener('focusout',()=>{setTimeout(()=>{if(!phoneIsModal&&!stage.contains(document.activeElement))stage.classList.remove('engaged')},0)});
function clock(){localClock();let now=new Date();let v=now.toLocaleTimeString(lang,{hour:'2-digit',minute:'2-digit',hour12:false});$('.device-clock',device).textContent=v;let c=$('.lock-time',device);if(c)c.textContent=v;let d=$('.lock-date',device);if(d)d.textContent=now.toLocaleDateString(lang,{weekday:'long',day:'numeric',month:'long'})}
function navigatePhone(p){if(phoneState!==p)phoneStack.push(phoneState);phoneState=p;renderPhone()}
function backPhone(){phoneState=phoneStack.pop()||'home';if(phoneState==='lock')phoneState='home';renderPhone()}
function homePhone(){phoneState='home';phoneStack=[];renderPhone()}
function lockPhone(){phoneState='lock';phoneStack=[];renderPhone()}
function pButton(label,fn){return btn(label,fn,'')}
function pGo(href){closePhone();location.hash=href}
function pText(text){return el('p','',text)}
function pPage(title){let page=el('div','phone-page');page.append(el('h3','',title));return page}
function renderPhone(){
 area.replaceChildren();phoneNav.replaceChildren();area.dir=lang==='ar'?'rtl':'ltr';
 if(phoneState==='lock'){
  let lock=el('div','device-lock');lock.append(el('div','lock-time'),el('div','lock-date'),el('div','lock-emblem','K'),el('div','lock-brand','KOMODO OS'),btn(t().unlock,homePhone,'phone-unlock'));area.append(lock);phoneNav.hidden=true;clock();return
 }phoneNav.hidden=false;phoneNav.append(btn('‹',backPhone,''),btn('⌂',homePhone,''),btn('◉',lockPhone,''));phoneNav.children[0].setAttribute('aria-label',t().back);phoneNav.children[1].setAttribute('aria-label',t().home);phoneNav.children[2].setAttribute('aria-label',t().lock);
 if(phoneState==='home'){let h=el('div','device-home');['profile','projects','gallery','cv','contact','ai','settings','notifications','game'].forEach((p,i)=>{let b=btn('',()=>navigatePhone(p),'app-button');b.append(el('span','app-icon',phoneIcons[i]),el('span','',t().apps[i]));h.append(b)});const widget=btn('',()=>navigatePhone('notifications'),'phone-widget');widget.append(el('strong','',tr('🥈 SamakTrack','🥈 SamakTrack','🥈 SamakTrack')),el('small','',tr('2ᵉ prix · TechNovate 2026','2nd prize · TechNovate 2026','المركز الثاني · TechNovate 2026')));h.append(widget);area.append(h);return}
 let page;
 if(phoneState.startsWith('project:')){
   const p=D.projects.find(x=>x.id===phoneState.split(':')[1]);page=pPage(p.title);if(p.art)page.append(image(p.art,p.title,'phone-preview'));page.append(pText(txt(p.detail||p.desc)),pText(p.tech.join(' · ')),pButton(t().detail,()=>{closePhone();projectDetail(p)}));area.append(page);area.scrollTop=0;clock();return
 }
 if(phoneState.startsWith('gallery:')){
   const [,n,i]=phoneState.split(':'),item=[...D.events,...D.certs][Number(n)],idx=Number(i),pic=item.photos[idx];page=pPage(titleOf(item));page.append(image(pic[0],pic[ix()+1],'phone-gallery-preview'),pText(pic[ix()+1]+' · '+(idx+1)+' / '+item.photos.length));
   if(item.photos.length>1){const row=el('div','phone-btn-row');const move=delta=>{phoneState='gallery:'+n+':'+((idx+delta+item.photos.length)%item.photos.length);renderPhone()};row.append(pButton('‹ '+t().prev,()=>move(-1)),pButton(t().next+' ›',()=>move(1)));page.append(row)}
   area.append(page);area.scrollTop=0;clock();return
 }
 switch(phoneState){
 case 'profile':page=pPage(t().apps[0]);let portrait=el('img','phone-preview');portrait.src='./media/photo-pro.webp';portrait.alt='Abdelhakim AARAM';page.append(portrait,pText(t().intro),pButton(t().titles[3],()=>pGo('experience')),pButton(t().titles[4],()=>pGo('skills')));break;
 case 'projects':page=pPage(t().apps[1]);for(let p of D.projects)page.append(pButton(p.title,()=>navigatePhone('project:'+p.id)));break;
 case 'gallery':page=pPage(t().apps[2]);[...D.events,...D.certs].forEach((item,i)=>page.append(pButton(titleOf(item),()=>navigatePhone('gallery:'+i+':0'))));break;
 case 'cv':page=pPage(t().apps[3]);let cv=el('img','phone-preview');cv.src='./media/cv-preview.webp';cv.alt='CV';page.append(cv,a(t().cv,'./media/CV-Abdelhakim.pdf'),a(t().cvDownload,'./media/CV-Abdelhakim.pdf'));page.children[2].target='_blank';page.children[2].rel='noopener';page.children[3].download='CV-Abdelhakim-AARAM.pdf';break;
 case 'contact':page=pPage(t().apps[4]);page.append(a('Email','mailto:'+email),a('WhatsApp','https://wa.me/212641189184'),a('GitHub',github.slice(0,-1)),a('LinkedIn','https://www.linkedin.com/in/abdelhakim-aaram-880a99214'),pButton(t().contact,()=>pGo('contact')),pButton(t().copyEmail,()=>copy(email)));break;
 case 'ai':page=pPage('Hakim AI');page.append(pText(t().assistantHint));{const out=el('div','phone-textbox',aiResult||t().aiQuestions[0]);page.append(out);for(const q of t().aiQuestions)page.append(pButton(q,()=>{aiResult=answer(q);out.textContent=aiResult;out.scrollIntoView({block:'nearest'})}));const f=el('form','phone-page');const input=el('input');input.required=true;input.placeholder=t().question;input.setAttribute('aria-label',t().question);const submit=el('button','',t().ask);submit.type='submit';f.append(input,submit);f.onsubmit=e=>{e.preventDefault();aiResult=answer(input.value);out.textContent=aiResult;input.value='';out.scrollIntoView({block:'nearest'})};page.append(f)}break;
 case 'settings':page=pPage(t().apps[6]);page.append(pButton(t().theme,()=>{setTheme(theme==='light'?'dark':'light');toast(theme==='dark'?tr('Mode sombre','Dark mode','الوضع الداكن'):tr('Mode clair','Light mode','الوضع الفاتح'))}),pText(t().language));for(const [l,n] of [['fr','Français'],['en','English'],['ar','العربية']])page.append(pButton(n,()=>setLang(l)));break;
 case 'notifications':page=pPage(t().apps[7]);t().notifications.split(' / ').forEach(x=>page.append(el('div','phone-textbox',x)));break;
 case 'game':page=pPage(t().apps[8]);page.append(pText(t().game));{const lab=el('div','phone-lab');lab.append(el('strong','',gameOver?'★':String(3-gameAttempts)),pText(gameStatus||tr('Essais restants','Attempts left','محاولات متبقية')));page.append(lab);let f=el('form','phone-page'),input=el('input');input.type='number';input.min='1';input.max='10';input.required=true;input.placeholder='1–10';input.setAttribute('aria-label','1–10');let b=el('button','',t().try);b.type='submit';f.append(input,b);f.onsubmit=e=>{e.preventDefault();if(gameOver)return;let n=Number(input.value);gameAttempts++;if(n===gameTarget){gameOver=true;gameStatus=t().win}else if(gameAttempts===3){gameOver=true;gameStatus=t().lose+' '+gameTarget}else gameStatus=n<gameTarget?t().higher:t().lower;renderPhone()};if(!gameOver)page.append(f);page.append(pButton(t().gameReset,()=>{resetGame();renderPhone()}))}break;
 }
 if(page)area.append(page);area.scrollTop=0;clock();
}
function resetGame(){gameTarget=1+Math.floor(Math.random()*10);gameAttempts=0;gameStatus='';gameOver=false}
function answer(q){return window.HAKIM_AI.respond(q,lang).text}
window.KOMODO_OPEN_CASE=id=>{const p=D.projects.find(x=>x.id===id);if(p)projectDetail(p)};
resetGame();placePhone();render();renderPhone();clock();setInterval(clock,30000);fetchRepos();
if('serviceWorker' in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
})();
