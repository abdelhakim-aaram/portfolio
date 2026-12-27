/* Hakim AI: local, private, multilingual portfolio knowledge assistant.
   No external API, no credentials, no transmission of visitor questions. */
(()=>{
'use strict';
const D=window.STUDIO_DATA,C=window.KOMODO_CASES;
const normalize=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[’']/g,' ').replace(/[^\p{L}\p{N}+]+/gu,' ').trim();
const languages={fr:0,en:1,ar:2};
const pick=(v,l)=>Array.isArray(v)?v[languages[l]??0]:v;
const T=(l,...v)=>pick(v,l);
const ids={
 samak:/\b(samak\w*|poisson|fish|ds18b20|blue tech|chaine du froid|cold chain|idbowaman)\b|السمك|التبريد/,
 agri:/\b(agri\w*|leakguard|drone|fuite|irrigation|hazma)\b|الري|التسرب/,
 nasa:/\b(nasa|space apps|astronomie|ait nasa)\b|ناسا|الفضاء/,
 bingo:/\b(biii?ng\w*|bingo|multijoueur|multiplayer)\b/,
 inclusif:/\b(inclusif\w*|accessibilite|talkback|accessible|accessibility)\b|إمكانية الوصول/,
 stock:/\b(magasin|stock|inventory|catalogue|mon magazin)\b/,
 aqua:/\b(aquaguard)\b/,
 meca:/\b(mecaniquino|mecanicien\w*|mechanic\w*)\b/,
 tennis:/\b(tennis)\b/,
 nba:/\b(nba|basket\w*)\b/,
 calc:/\b(calculatrice|calculator)\b|حاسبة/,
 carnet:/\b(carnet|contacts management|contact management)\b|دفتر/
};
const questions={
 fr:['Qui est Abdelhakim ?','Quel stage recherches-tu ?','Parle-moi de SamakTrack','Comment fonctionne AgriDrone ?','Quelles sont tes compétences ?','Quels sont tes certificats ?','Quel est ton parcours ?','Comment te contacter ?'],
 en:['Who is Abdelhakim?','What internship are you looking for?','Tell me about SamakTrack','How does AgriDrone work?','What are your skills?','What certificates do you have?','What is your background?','How can I contact you?'],
 ar:['من هو عبد الحكيم؟','ما التدريب الذي تبحث عنه؟','حدثني عن SamakTrack','كيف يعمل AgriDrone؟','ما مهاراتك؟','ما شهاداتك؟','ما مسارك الدراسي؟','كيف أتواصل معك؟']
};
function response(q,locale='fr',context={}) {
 const x=normalize(q);
 const darija=/\b(chnahwa|chno|chnahiya|chkon|wach|fin|kifach|3lach|3tini|bghit|dyal\w*|kayn|ch7al|smiy\w*|salam|labas|9ra\w*|khdm\w*|nta|ntaya)\b/.test(x);
 const l=/[\u0600-\u06ff]/.test(x)?'ar':darija?'fr':/\b(who|what|which|where|when|how|tell me|your|you|about|explain)\b/.test(x)?'en':/\b(quel\w*|parle|comment|pourquoi|bonjour|qui|quoi)\b/.test(x)?'fr':locale;
 const p=v=>pick(v,l), tr=(...v)=>T(l,...v), out=(text,link,project)=>({text,link,project});
 const goto=(section)=>({type:'section',section});
 const role=/\b(role|contribution|responsabilit\w*|mission\w*|responsible|contribut\w*|dawr)\b|دور|مساهم/.test(x);
 const results=/\b(result\w*|award|prix|prize|gagn\w*|win|won|recompense|distinction)\b|نتيج|فوز|جائز|المركز/.test(x);
 const next=/\b(amelior\w*|next|future|improv\w*|perspectiv\w*|suite|prochain\w*)\b|تطوير|تحسين/.test(x);
 const challenge=/\b(defi|challenge|probleme|problem|issue|pourquoi|why)\b|تحدي|مشكلة/.test(x);
 const mechanism=/\b(fonction\w*|solution|architecture|how|techniqu\w*|kifach|marche|works|technolog\w*)\b|كيف|حل|تقني/.test(x);
 let found=Object.keys(ids).find(k=>ids[k].test(x));
 if(!found&&(role||results||next||challenge||mechanism||/\b(equipe|team|members|coequipiers|technologies)\b|الفريق/.test(x)))found=context.project;
 if(found){
   const pr=D.projects.find(z=>z.id===found),data=C[found];
   if(!pr||!data)return out(tr('Je n’ai pas assez d’informations.','I don’t have enough information.','لا توجد معلومات كافية.'));
   let text;
   if(/\b(equipe|team|members|coequipiers|m3a)\b|الفريق|مع من/.test(x)&&pr.event!==undefined){const e=D.events[pr.event];text=e.team+' : '+e.members.join(' · ')}
   else if(role)text=p(data[2]);
   else if(results)text=p(data[3]);
   else if(next)text=p(data[4]);
   else if(challenge&&!mechanism&&found!=='nasa')text=p(data[0]);
   else if(mechanism)text=p(data[1])+'\n\n'+tr('Technologies : ','Technology: ','التقنيات: ')+pr.tech.join(' · ');
   else text=p(pr.desc)+'\n\n'+p(data[3])+'\n\n'+tr('Ma contribution : ','My contribution: ','مساهمتي: ')+p(data[2]);
   return out(pr.title+'\n'+text,{type:'case',id:found},found);
 }
 if(/\b(cv|resume|curriculum|telecharger|download)\b|السيرة|سيرة/.test(x))return out(tr('Le CV d’Abdelhakim est disponible au format PDF, dans sa dernière version fournie.','Abdelhakim’s latest supplied CV is available as a PDF.','أحدث نسخة متاحة من السيرة الذاتية بصيغة PDF.'),{type:'cv'});
 if(/\b(contact\w*|email|mail|whatsapp|linkedin|github|numero|telephone|phone|reach|connect|ntwassl|ntwasl)\b|تواصل|بريد|رقم/.test(x))return out(tr('Tu peux joindre Abdelhakim par email : abdelhakimaaram@gmail.com, ou par WhatsApp au +212 6 41 18 91 84. Ses liens GitHub et LinkedIn figurent aussi dans Contact.','You can reach Abdelhakim by email at abdelhakimaaram@gmail.com, or WhatsApp at +212 6 41 18 91 84. GitHub and LinkedIn links are in Contact.','يمكن التواصل عبر abdelhakimaaram@gmail.com أو واتساب +212 6 41 18 91 84. روابط GitHub وLinkedIn في قسم التواصل.'),goto('contact'));
 if(/\b(stage|internship|avril|april|disponib\w*|availability|recrut\w*|hire|recruiter|emploi)\b|تدريب|أبريل|متاح/.test(x))return out(darija?'Hakim kay9leb 3la stage de fin de formation f développement web ou mobile, mn avril 2027, durée 4–5 semaines. T9dr tchof CV dyalo ola tcontactih.':tr('Abdelhakim recherche un stage de fin de formation en développement web ou mobile à partir d’avril 2027, pour 4 à 5 semaines. Il associe développement mobile, web, IoT et expérience du travail en équipe.','Abdelhakim is looking for a 4–5 week final-training internship in web or mobile development starting April 2027. He combines mobile, web, IoT and teamwork experience.','يبحث عبد الحكيم عن تدريب نهاية التكوين في تطوير الويب أو الهاتف ابتداءً من أبريل 2027 لمدة 4 إلى 5 أسابيع.'),{type:'cv'});
 const jobTerms=[/\b(can|afcon|stadier|stade|football)\b|كأس إفريقيا/,/\b(motatawi3|volontariat|volunteer|jeunesse|motatawi|mtatawi3)\b|متطوع|الشباب/,/\b(rgph|recensement|survey|ihsa2|i7sa2)\b|إحصاء|احصاء/,/\b(internat|boarding|archive|surveillant|dakhilia)\b|الداخلية|الأرشيف/];
 const j=jobTerms.findIndex(r=>r.test(x));
 if(j>=0){const job=D.jobs[j];return out(p(job.title)+' · '+p(job.date)+'\n'+job.org+'\n'+p(job.desc),goto('experience'))}
 if(/\b(certif\w*|attest\w*|diplom\w*|credential\w*)\b|شهاد|إفاد/.test(x))return out(tr('Certifications disponibles :','Available certificates:','الشهادات المتوفرة:')+'\n'+D.certs.map(c=>'• '+p(c.title)+' — '+c.issuer).join('\n'),goto('certifications'));
 if(/\b(hackathon\w*|technovate|evenement\w*|events?|competition\w*|distinction\w*|prix|awards?|prize|gagn\w*)\b|مسابق|فعالي|جائز/.test(x))return out(D.events.map(e=>'• '+p(e.title)+' — '+p(e.date)+'\n'+p(e.badge)).join('\n'),goto('events'));
 if(/\b(competenc\w*|skills?|technolog\w*|kotlin|flutter|dart|android|python|web|sql|stack|language\w*|langage\w*)\b|مهار|تقني|برمج/.test(x))return out(D.skills.map(s=>'• '+p(s.title)+' : '+s.tags.join(', ')).join('\n'),goto('skills'));
 if(/\b(langues?|languages?|parle|francais|anglais|tamazight)\b|لغات|لغة/.test(x))return out(tr('Langues : ','Languages: ','اللغات: ')+D.languageLevels.map(p).join(' · '),goto('skills'));
 if(/\b(experience\w*|professionnel\w*|travail\w*|job\w*|work\w*|khdm\w*)\b|خبر|عمل/.test(x))return out(D.jobs.map(j=>'• '+p(j.title)+' · '+p(j.date)+'\n'+p(j.desc)).join('\n\n'),goto('experience'));
 if(/\b(formation\w*|education|etude\w*|parcours|school|study|studies|cpge|cmc|bac|ofppt|scolaire|universite|faculte|poc|9ra\w*)\b|تكوين|دراس|مسار|تعليم/.test(x))return out(D.education.map(ed=>'• '+p(ed.date)+' : '+p(ed.title)+' — '+ed.org).join('\n'),goto('experience'));
 if(/\b(projet\w*|project\w*|application\w*|portfolio|realisation\w*)\b|مشاريع|تطبيق/.test(x))return out(tr('Voici les projets à découvrir :','Projects to explore:','المشاريع التي يمكنك اكتشافها:')+'\n'+D.projects.map(pr=>'• '+pr.title).join('\n'),goto('projects'));
 if(/\b(tazart|tata|origine\w*|born|naissance|ville|ou habite|fin)\b|تازارت|طاطا|أصل|مولد/.test(x))return out(p(D.story),goto('experience'));
 if(/\b(qui|who|chkon|abdelhakim|hakim|profil|profile|presentation|present\w*|about|nta|ntaya)\b|من هو|عبد الحكيم|من أنت/.test(x))return out(darija?'Abdelhakim AARAM, mn Tazart f Tata. Daba kay9ra 2ème année Développement Digital option Applications Mobiles f CMC Souss-Massa. Kaykhdem 3la les applications Android, Flutter, Web w projets IoT.':tr('Abdelhakim AARAM est étudiant en 2ᵉ année de Développement Digital, option Applications Mobiles, à la CMC Souss-Massa. Originaire de Tazart (Tata), il a un parcours scientifique et réalise des applications et des prototypes connectés.','Abdelhakim AARAM is a second-year Digital Development student specialising in Mobile Applications at CMC Souss-Massa. Originally from Tazart (Tata), he has a scientific background and creates applications and connected prototypes.','عبد الحكيم أعرام طالب في السنة الثانية للتطوير الرقمي، تخصص تطبيقات الهاتف بمدينة المهن والكفاءات سوس ماسة. ينحدر من تازارت بإقليم طاطا وله مسار علمي ومشاريع تطبيقات ونماذج متصلة.'),goto('experience'));
 if(/\b(merci|thanks|chokran|choukran|cho?kran)\b|شكرا|شكر/.test(x))return out(tr('Avec plaisir ! 😊 Une autre question ?','My pleasure! 😊 Another question?','بكل سرور! 😊 سؤال آخر؟'));
 if(/\b(salam|bonjour|salut|hello|hi|hey|labas|slt)\b|السلام|مرحبا|سلام/.test(x))return out(tr('Wa 3alaykom salam! مرحبا بيك 🤗 Je suis Hakim AI, le guide du portfolio. Pose-moi une question !','Welcome! 🤗 I’m Hakim AI, the portfolio guide. Ask me a question!','وعليكم السلام! مرحبا بيك 🤗 أنا Hakim AI، اسألني عن الملف الشخصي.'));
 return out(darija?'Ma 3ndich had lma3loma daba. N9dr njawb 3la parcours, CV, formation, compétences, stage, projets, hackathons w contact dyal Hakim.':tr('Je n’ai pas trouvé cette information dans le portfolio. Essaie une question sur un projet précis, le parcours, le stage, les compétences, les certificats ou les contacts.','I couldn’t find that information in the portfolio. Try a question about a specific project, education, internships, skills, certificates or contact details.','لم أجد هذه المعلومة في الملف. جرّب سؤالاً عن مشروع أو المسار أو التدريب أو المهارات أو الشهادات أو التواصل.'));
}
window.HAKIM_AI={respond:response};
if(typeof document==='undefined')return;
const id=s=>document.getElementById(s),trigger=id('hakim-trigger'),panel=id('hakim-panel'),log=id('hakim-log'),input=id('hakim-input'),suggestions=id('hakim-suggestions');
const el=(tag,text,cls)=>{let e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(cls)e.className=cls;return e};
let lang=document.documentElement.lang||'fr',context={},started=false;
const copy={
fr:{subtitle:'Guide interactif · Portfolio KOMODO',greet:'آ مرحبا بيك وألف مرحبا! 🤗❤️\nJe suis Hakim AI. Demande-moi des infos sur Abdelhakim, ses projets, son parcours ou son stage.',placeholder:'Pose ta question…',note:'Assistant local du portfolio · pas de connexion à un modèle IA.',send:'Envoyer',close:'Fermer',reset:'Nouvelle conversation',open:'Ouvrir Hakim AI',case:'Lire l’étude de cas',section:'Voir la section',cv:'Ouvrir le CV PDF'},
en:{subtitle:'Interactive guide · KOMODO portfolio',greet:'Welcome! 🤗❤️ I’m Hakim AI. Ask me about Abdelhakim, his work, background or internship.',placeholder:'Ask a question…',note:'Local portfolio assistant · not connected to an AI model.',send:'Send',close:'Close',reset:'New conversation',open:'Open Hakim AI',case:'Read case study',section:'View section',cv:'Open CV PDF'},
ar:{subtitle:'دليل تفاعلي · KOMODO',greet:'آ مرحبا بيك وألف مرحبا! 🤗❤️\nأنا Hakim AI. اسألني عن عبد الحكيم أو مشاريعه أو مساره أو التدريب.',placeholder:'اكتب سؤالك…',note:'مساعد محلي للملف · غير متصل بنموذج ذكاء اصطناعي.',send:'إرسال',close:'إغلاق',reset:'محادثة جديدة',open:'افتح Hakim AI',case:'اقرأ دراسة الحالة',section:'عرض القسم',cv:'افتح السيرة PDF'}
};
const ui=()=>copy[lang]||copy.fr;
function append(text,person='assistant',link){const box=el('div',text,'hakim-msg '+person);box.dir='auto';
 if(link){let e;if(link.type==='case'){e=el('button',ui().case,'hakim-link');e.type='button';e.onclick=()=>{toggle(false);window.KOMODO_OPEN_CASE?.(link.id)}}else{e=el('a',link.type==='cv'?ui().cv:ui().section,'hakim-link');e.href=link.type==='cv'?'./media/CV-Abdelhakim.pdf':'#'+link.section;if(link.type==='cv'){e.target='_blank';e.rel='noopener'}else e.onclick=()=>toggle(false)}box.append(el('div'));box.append(e)}
 log.append(box);while(log.children.length>41)log.firstChild.remove();log.scrollTop=log.scrollHeight;
}
function refreshSuggestions(){suggestions.replaceChildren(...(context.project?[T(lang,'Quel était ton rôle ?','What was your role?','ما دورك؟'),T(lang,'Quels résultats ?','What were the results?','ما النتائج؟'),T(lang,'Quelles améliorations ?','What could be improved?','ما آفاق التطوير؟'),...questions[lang]]:questions[lang]).map(q=>{let b=el('button',q);b.type='button';b.onclick=()=>ask(q);return b}));suggestions.scrollLeft=0}
function update(){lang=languages[document.documentElement.lang]!==undefined?document.documentElement.lang:'fr';const c=ui();id('hakim-subtitle').textContent=c.subtitle;id('hakim-note').textContent=c.note;input.placeholder=c.placeholder;input.setAttribute('aria-label',c.placeholder);trigger.setAttribute('aria-label',c.open);id('hakim-send').setAttribute('aria-label',c.send);id('hakim-reset').title=c.reset;id('hakim-reset').setAttribute('aria-label',c.reset);id('hakim-close').setAttribute('aria-label',c.close);refreshSuggestions();if(started&&log.children.length===1)log.firstChild.textContent=c.greet}
function clear(){context={};log.replaceChildren();append(ui().greet);refreshSuggestions();started=true}
function ask(q){q=String(q||'').trim();if(!q)return;append(q,'user');const r=response(q,lang,context);context.project=r.project||null;append(r.text,'assistant',r.link);refreshSuggestions();input.value=''}
function toggle(open){panel.hidden=!open;trigger.setAttribute('aria-expanded',String(open));if(open){if(!started)clear();log.scrollTop=log.scrollHeight;input.focus({preventScroll:true})}else trigger.focus({preventScroll:true})}
trigger.onclick=()=>toggle(panel.hidden);id('hakim-close').onclick=()=>toggle(false);id('hakim-reset').onclick=()=>{clear();input.focus()};id('hakim-form').onsubmit=e=>{e.preventDefault();ask(input.value)};
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden&&!document.querySelector('dialog[open]')){toggle(false);e.stopPropagation()}});
new MutationObserver(update).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});update();
})();
