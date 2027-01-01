'use strict';
const $=s=>document.querySelector(s);
const el=(t,txt,cls)=>{const n=document.createElement(t);if(txt!==undefined)n.textContent=txt;if(cls)n.className=cls;return n};
const btn=(label,fn,cls)=>{const b=el('button',label,cls);b.type='button';b.addEventListener('click',fn);return b};
const link=(label,href)=>{const a=el('a',label+' ↗');a.href=href;a.target='_blank';a.rel='noopener';return a};
const key='fresh.step.archive.v020';
let data={practice:{},mocks:{},past:[]},storageOK=true;
try{const raw=JSON.parse(localStorage.getItem(key)||'null');if(raw&&typeof raw==='object')data={practice:raw.practice||{},mocks:raw.mocks||{},past:Array.isArray(raw.past)?raw.past:[]}}catch{storageOK=false}
function save(){try{localStorage.setItem(key,JSON.stringify(data));storageOK=true}catch{storageOK=false}$('#storage-warning').hidden=storageOK;$('#saved-status').textContent=storageOK?'Work saves on this device.':'Storage unavailable. Copy your working.'}
$('#storage-warning').hidden=storageOK;
let current=null,q=1,session=null,mode='practice';
const qs=s=>s.questions||={};
const item=(s,n)=>qs(s)[n]||={};
const touched=x=>!!(x.attempted||FreshWork.has(x)||x.flag||Number.isInteger(x.mark)||x.reflection?.trim());
const marked=x=>Number.isInteger(x.mark)&&x.mark>=0&&x.mark<=20;
const entries=s=>Object.values(s?.questions||{});
const best=s=>entries(s).filter(marked).map(x=>x.mark).sort((a,b)=>b-a).slice(0,6).reduce((a,b)=>a+b,0);
const count=s=>entries(s).filter(touched).length;
const markedCount=s=>entries(s).filter(marked).length;
const running=s=>!!(s?.deadline&&!s.finished);
function expire(s){if(running(s)&&Date.now()>=s.deadline){s.finished=s.deadline;save();return true}return false}
function progressFor(p){let all=new Map();for(const s of [data.practice[p.id],data.mocks[p.id]])for(const [n,x] of Object.entries(s?.questions||{})){if(touched(x)){const a=all.get(n)||{flag:false,marked:false};all.set(n,{flag:a.flag||!!x.flag,marked:a.marked||marked(x)})}}return {attempted:all.size,flagged:[...all.values()].filter(x=>x.flag).length,marked:[...all.values()].filter(x=>x.marked).length}}
function showView(view){if(view!=='studio')$('#marking-nav').href='marking.html?v=039';for(const id of ['library','studio','progress'])$('#'+id).hidden=id!==view;$('#library-tab').setAttribute('aria-pressed',view!=='progress');$('#progress-tab').setAttribute('aria-pressed',view==='progress');$('#watch-nav').hidden=$('#marking-nav').hidden=$('#topics-nav').hidden=view==='studio'&&running(session)}
function topicHref(t,p,n,kind){return 'topics.html?paper='+p.id+'&mode='+kind+'&q='+n+'#'+t.id}
function topicChip(t,p,n,kind,locked=false){const c=el(locked?'span':'a',t.name,'topic-chip');c.style.setProperty('--topic',t.color);if(locked)c.setAttribute('aria-disabled','true');else c.href=topicHref(t,p,n,kind);return c}
function renderChips(box,p,n,kind,locked=false){box.replaceChildren(...questionTopics(p.id,n).map(t=>topicChip(t,p,n,kind,locked)))}
function primaryFor(p,n,x){return canonicalTopic(x?.topic)||questionTopics(p.id,n)[0]?.id||''}
function enterReview(n){q=Math.max(1,Math.min(current.count,n));$('#results-summary').hidden=true;$('#work-area').hidden=false;$('#score-sheet').hidden=false;renderQuestion()}
function showResults(){
 if(mode!=='mock'||running(session))return;resetVideo();
 $('#results-summary').hidden=false;$('#work-area').hidden=true;$('#score-sheet').hidden=true;
 $('#results-intro').textContent=current.year+' STEP '+current.paper+' · '+count(session)+' questions started. Your exam working is preserved. Use the mark scheme to self-assess.';
 const m=$('#results-metrics');m.replaceChildren();for(const [label,value] of [['Best six marks',best(session)+' / 120'],['Self-marked',markedCount(session)+' / '+current.count],['Flagged',entries(session).filter(x=>x.flag).length]]){const card=el('div',undefined,'metric');card.append(el('strong',String(value)),el('span',label,'quiet'));m.append(card)}
 const rows=$('#results-rows');rows.replaceChildren();
 for(let n=1;n<=current.count;n++){const x=item(session,n),row=el('div',undefined,'summary-row'),chips=el('div',undefined,'topic-chips');renderChips(chips,current,n,mode,false);
  row.append(el('strong','Q'+n),chips,el('span',marked(x)?x.mark+'/20':touched(x)?'Unmarked':'Not attempted','quiet'),btn('Review',()=>enterReview(n)));rows.append(row)}
}

let currentVideo=null;
function resetVideo(){currentVideo=null;$('#video-frame').src='about:blank';$('#video-frame').hidden=true;$('#video-load').textContent='Play video walkthrough';$('#question-video').hidden=true}
function renderVideo(){const v=!running(session)&&VIDEO_SOLUTIONS[current.id+'-'+q];if(!v){resetVideo();return}if(currentVideo===v[0])return;resetVideo();currentVideo=v[0];$('#question-video').hidden=false;$('#video-credit').textContent='External educational video · '+v[1];$('#video-fallback').href='https://www.youtube.com/watch?v='+currentVideo}
function resetReader(){resetVideo();$('#question-text').replaceChildren()}
function goLibrary(){current=null;session=null;resetReader();showView('library');renderLibrary()}
function goProgress(){current=null;session=null;resetReader();showView('progress');renderProgress()}
function openPaper(p,kind,n=1,forceNew=false,results=false){
 let s;
 if(kind==='mock'){
  s=data.mocks[p.id];expire(s);
  if(forceNew||!s){
   if(s?.finished){if(!confirm('Start a new mock? Your previous self-marked result will stay in your history; its per-question workspace will be replaced.'))return;data.past.push({id:p.id,finished:s.finished,score:best(s),marked:markedCount(s)})}
   if(!s||forceNew){s=data.mocks[p.id]={questions:{},deadline:Date.now()+10800000,finished:null};save()}
  }
 }else s=data.practice[p.id]||=( {questions:{}} );
 current=p;mode=kind;session=s;q=Math.min(p.count,Math.max(1,n));resetReader();showView('studio');renderStudio();if(results&&mode==='mock'&&!running(session))showResults();window.scrollTo(0,0);
}
function renderLibrary(){
 const box=$('#papers');box.replaceChildren();const year=$('#year').value,level=$('#level').value,filter=$('#filter').value,topicFilter=$('#topic-filter').value;
 const list=PAPERS.filter(p=>{const a=progressFor(p);return(topicFilter==='all'||QUESTION_TAGS[p.id]?.some(ts=>ts.includes(topicFilter)))&&(year==='all'||p.year==year)&&(level==='all'||p.paper==level)&&(filter==='all'||filter==='started'&&a.attempted>0||filter==='review'&&a.flagged>0||filter==='new'&&a.attempted===0)});
 $('#result-count').textContent=list.length+' papers · '+list.reduce((n,p)=>n+(topicFilter==='all'?p.count:QUESTION_TAGS[p.id].filter(t=>t.includes(topicFilter)).length),0)+(topicFilter==='all'?' questions':' matching questions');
 for(const p of [...list].reverse()){
  const a=progressFor(p),m=data.mocks[p.id];expire(m);
  const c=el('div',undefined,'paper');c.append(el('div',p.year+(p.paper===1?' · Historical paper':''),'eyebrow'),el('h3','STEP '+p.paper),el('div',p.count+' questions · 180 min · 120 marks','quiet'));
  c.append(el('small',FreshParts['step-'+p.id].reduce((sum,x)=>sum+x[1].split(',').length,0)+' answer spaces · Interactive working','quiet'));
  const bar=el('div',undefined,'bar'),fill=el('i');fill.style.width=100*a.attempted/p.count+'%';bar.append(fill);c.append(bar,el('div',a.attempted+' / '+p.count+' started · '+a.flagged+' flagged','quiet'));
  const first=topicFilter==='all'?1:QUESTION_TAGS[p.id].findIndex(t=>t.includes(topicFilter))+1;
  if(topicFilter!=='all'){const matched=QUESTION_TAGS[p.id].map((t,i)=>t.includes(topicFilter)?i+1:null).filter(Boolean);c.append(el('div','Matches: Q'+matched.join(', Q'),'quiet'))}
  const row=el('div',undefined,'row');row.append(btn('Practise',()=>openPaper(p,'practice',first)),btn(m?(m.finished?'Review mock':'Resume mock'):'Start mock',()=>openPaper(p,'mock',1,false,!!m?.finished)),link('Paper',p.url));
  if(m?.finished)row.append(btn('New mock',()=>openPaper(p,'mock',1,true)));c.append(row);box.append(c)
 }
 if(!list.length)box.append(el('p','No matching papers. Change a filter.','quiet'));
}
function drawQuestions(){
 const box=$('#questions');box.replaceChildren();
 for(let n=1;n<=current.count;n++){
  const a=item(session,n),b=btn(String(n),()=>enterReview(n));b.setAttribute('aria-label','Question '+n+(a.flag?', flagged':'')+(marked(a)?', '+a.mark+' marks':a.attempted?', attempted':''));b.setAttribute('aria-pressed',n===q);
  const primary=questionTopics(current.id,n)[0];if(primary)b.style.setProperty('--topic',primary.color);b.classList.add('question-number');if(a.flag)b.classList.add('flagged');if(marked(a))b.classList.add('marked');else if(a.attempted||FreshWork.has(a))b.classList.add('attempted');box.append(b)
 }
}
function scoreText(){const n=markedCount(session);$('#paper-score').textContent=running(session)?count(session)+' questions started':n?('Best six: '+best(session)+' / 120 · '+n+' self-marked'+(n<6?' (provisional)':'')):'No questions self-marked yet'}
function renderBeyond(){const id=$('#topic').value||questionTopics(current.id,q)[0]?.id,t=TOPIC_BY_ID[id],box=$('#beyond-link');box.replaceChildren();if(t){const l=el('a','Practise '+t.name+' on STEP →','action');l.href=topicHref(t,current,q,mode);box.append(l)}}
function renderQuestion(){
 const a=item(session,q),active=running(session),readOnly=mode==='mock'&&!active;
 $('#question-title').textContent='Question '+q;$('#question-section').textContent=sectionOf(current,q);renderChips($('#question-topics'),current,q,mode,active);$('#topic-lock').hidden=!active;
 const paper=current,num=q;
 FreshText.mount($('#question-text'),{id:'step-'+paper.id,n:num,total:paper.count,title:paper.year+' STEP '+paper.paper,locked:active,refresh:()=>{if(current===paper&&q===num)renderQuestion()}});
 const spec=FreshParts['step-'+paper.id][num-1];
 $('#source').href=paper.url+'#page='+spec[3];
 $('#source').textContent='Original · p. '+spec[3]+' ↗';
 FreshWork.mount($('#answers'),spec,a,readOnly,()=>{if(paper!==current||num!==q||mode==='mock'&&!running(session))return;save();drawQuestions();scoreText()});
 $('#attempt').textContent=a.attempted?'✓ Attempted':'Mark attempted';$('#attempt').setAttribute('aria-pressed',!!a.attempted);$('#attempt').disabled=readOnly;
 $('#flag').textContent=a.flag?'✓ Flagged':'Flag to revisit';$('#flag').setAttribute('aria-pressed',!!a.flag);
 $('#prev').disabled=q===1;$('#next').disabled=q===current.count;
 $('#review-controls').hidden=active;
 const base='marking.html?v=039&paper='+paper.id+'&q='+q+'&mode='+mode;
 $('#marking-nav').href=paper.year===2026?'marking.html?v=039':base;
 renderPath(paper,num,active);
 if(paper.year===2026)$('#question-text').append(el('small','Fresh adaptation · 2026 scan via Azim Tutors','quiet'));
 const tabs=[['Examiner report','report']];
 if(paper.year!==2020)tabs.push(['Mark scheme','scheme']);
 if(paper.year<2021)tabs.push(['Worked solutions','solutions']);
 $('#resources').replaceChildren(...(active||paper.year===2026?[]:tabs.map(([label,type])=>{
  const a=el('a',label+' →');a.href=base+'&type='+type;return a
 })));
 const worked=paper.resources.find(([title])=>title==='Cambridge worked paper');
 if(!active&&worked)$('#resources').append(link(...worked));
 $('#mark').value=marked(a)?a.mark:'';$('#topic').value=canonicalTopic(a.topic)||'';$('#reflection').value=a.reflection||'';
 renderBeyond();renderVideo();drawQuestions();scoreText();
}
function renderStudio(){
 expire(session);const p=current;
 $('#paper-meta').textContent=p.year+' · '+(p.year<2019?'Earlier specification':p.paper===1?'Historical STEP 1':'Current-style format');
 $('#paper-title').textContent=p.year+' STEP '+p.paper;$('#source').href=p.url;
 $('#paper-instruction').textContent=p.count+' questions. Work towards six complete answers; each is marked out of 20. The best six marks count.';
 $('#mode').textContent=mode==='practice'?'Untimed practice':running(session)?'Timed mock':'Mock review';
 $('#finish').hidden=!running(session);$('#clock').hidden=!running(session);$('#summary-button').hidden=mode!=='mock'||running(session);$('#watch-nav').hidden=$('#marking-nav').hidden=$('#topics-nav').hidden=running(session);$('#results-summary').hidden=true;$('#work-area').hidden=false;$('#score-sheet').hidden=false;

 renderQuestion();tick()
}
function tick(){
 for(const s of Object.values(data.mocks))expire(s);
 if(!current||mode!=='mock')return;
 if(!running(session)){
  if(!$('#clock').hidden){renderStudio();showResults()}
  return
 }
 const seconds=Math.max(0,Math.ceil((session.deadline-Date.now())/1000));
 $('#clock').textContent=[Math.floor(seconds/3600),Math.floor(seconds/60)%60,seconds%60].map(x=>String(x).padStart(2,'0')).join(':');
}
function mutate(fn){if(!session)return;const a=item(session,q);fn(a);save();drawQuestions();scoreText()}

$('#attempt').onclick=()=>{if(mode==='mock'&&!running(session))return;mutate(a=>{a.attempted=!a.attempted});renderQuestion()};
$('#flag').onclick=()=>{mutate(a=>{a.flag=!a.flag});$('#flag').textContent=item(session,q).flag?'✓ Flagged':'Flag to revisit';$('#flag').setAttribute('aria-pressed',!!item(session,q).flag)};
$('#mark').onchange=()=>{if(running(session))return;const v=$('#mark').value,n=Number(v);mutate(a=>{if(v===''||!Number.isInteger(n)||n<0||n>20)delete a.mark;else a.mark=n});renderQuestion()};
$('#topic').onchange=()=>{if(running(session))return;mutate(a=>{a.topic=$('#topic').value});renderBeyond()};
$('#reflection').oninput=()=>{if(running(session))return;mutate(a=>{a.reflection=$('#reflection').value})};
$('#prev').onclick=()=>{if(q>1){q--;renderQuestion()}};
$('#next').onclick=()=>{if(q<current.count){q++;renderQuestion()}};
$('#finish').onclick=()=>{if(running(session)&&confirm('Finish this timed mock? Your working will become read-only and marking resources will be unlocked.')){session.finished=Date.now();save();renderStudio();showResults()}};
$('#video-load').onclick=()=>{if(!currentVideo||running(session))return;const f=$('#video-frame');if(f.hidden){f.src='https://www.youtube-nocookie.com/embed/'+currentVideo;f.hidden=false;$('#video-load').textContent='Close video'}else{f.hidden=true;f.src='about:blank';$('#video-load').textContent='Play video walkthrough'}};
$('#summary-button').onclick=showResults;$('#review-paper').onclick=()=>enterReview(Array.from({length:current.count},(_,i)=>i+1).find(n=>touched(item(session,n)))||1);
function renderProgress(){
 let total=0,markedTotal=0,review=[],performance=new Map();
 const summary=[];
 for(const p of PAPERS){
  const a=progressFor(p);total+=a.attempted;markedTotal+=a.marked;
  for(const [kind,s] of [['practice',data.practice[p.id]],['mock',data.mocks[p.id]]]){
   if(!s)continue;expire(s);
   if(kind==='mock'&&s.finished)summary.push({id:p.id,finished:s.finished,score:best(s),marked:markedCount(s)});
   if(kind==='mock'&&running(s))continue;
   for(const [n,x] of Object.entries(s.questions||{})){if(x.flag||(marked(x)&&x.mark<12))review.push({p,kind,n:Number(n),x});
    if(marked(x)){const id=questionTopics(p.id,Number(n))[0]?.id;if(id){const agg=performance.get(id)||{sum:0,n:0};agg.sum+=x.mark;agg.n++;performance.set(id,agg)}}}
  }
 }
 const m=$('#metrics');m.replaceChildren();
 for(const [label,value] of [['Questions started',total+' / 359'],['Questions self-marked',markedTotal],['To revisit',review.length]]){const c=el('div',undefined,'metric');c.append(el('strong',String(value)),el('span',label,'quiet'));m.append(c)}
 const tr=$('#trend');tr.replaceChildren();const results=[...data.past,...summary].filter(x=>x.marked>0).sort((a,b)=>a.finished-b.finished);
 if(!results.length)tr.append(el('p','Finish a mock and enter marks to build your results history.','quiet'));
 else for(const x of results){const row=el('div',undefined,'trend-row'),bar=el('div',undefined,'bar'),fill=el('i');fill.style.width=x.score/120*100+'%';bar.append(fill);row.append(el('span',x.id.replace('-',' STEP ')+' · '+new Date(x.finished).toLocaleDateString()),bar,el('span',x.score+'/120'+(x.marked<6?'*':'')));tr.append(row)}
 if(results.some(x=>x.marked<6))tr.append(el('small','* Provisional: fewer than six questions self-marked.','quiet'));
 const queue=$('#queue');queue.replaceChildren();
 if(!review.length)queue.append(el('p','Flag a question or self-mark below 12/20 to add it here.','quiet'));
 for(const {p,kind,n,x} of review){const row=el('div',undefined,'queue-row');const chips=el('div',undefined,'topic-chips');renderChips(chips,p,n,kind,false);row.append(el('span',p.year+' STEP '+p.paper+' · Q'+n+' · '+kind+(marked(x)?' · '+x.mark+'/20':'')+(x.flag?' · flagged':'')),chips,btn('Revisit',()=>openPaper(p,kind,n)));queue.append(row)}
 const rec=$('#recommend');rec.replaceChildren();const tally=new Map();
 for(const {p,n,x} of review){const id=primaryFor(p,n,x);if(id)tally.set(id,(tally.get(id)||0)+1)}
 if(!tally.size)rec.append(el('p','Flag questions or record marks below 12/20 to get topic recommendations automatically.','quiet'));
 for(const [id,n] of [...tally].sort((a,b)=>b[1]-a[1])){const t=TOPIC_BY_ID[id];if(!t)continue;const row=el('div',undefined,'rec-row'),a=el('a','Practise topic →','action');a.href='topics.html#'+id;row.append(el('span',t.name+' · '+n+' review item'+(n===1?'':'s')),a);rec.append(row)}
 const bars=$('#topic-performance');bars.replaceChildren();
 if(!performance.size)bars.append(el('p','Self-mark your questions to see topic averages here.','quiet'));
 for(const [id,agg] of [...performance].sort((a,b)=>a[1].sum/a[1].n-b[1].sum/b[1].n)){const t=TOPIC_BY_ID[id],row=el('div',undefined,'topic-bar'),name=el('a',t.name+' ('+agg.n+')','topic-chip'),bar=el('div',undefined,'bar'),fill=el('i');name.href='topics.html#'+id;row.style.setProperty('--topic',t.color);fill.style.width=(agg.sum/agg.n/20*100)+'%';bar.append(fill);row.append(name,bar,el('span',(agg.sum/agg.n).toFixed(1)+'/20'));bars.append(row)}

}
for(let y=2015;y<=2026;y++){const o=el('option',String(y));o.value=String(y);$('#year').append(o)}
const auto=el('option','Use question’s primary topic');auto.value='';$('#topic').append(auto);for(const t of TOPICS){const o=el('option',t.name);o.value=t.id;$('#topic').append(o);const f=el('option',t.name);f.value=t.id;$('#topic-filter').append(f)}
for(const id of ['year','level','filter','topic-filter'])$('#'+id).onchange=renderLibrary;
$('#library-tab').onclick=goLibrary;$('#back').onclick=goLibrary;$('#progress-tab').onclick=goProgress;
setInterval(tick,500);
const initial=new URLSearchParams(location.search),initialPaper=PAPERS.find(p=>p.id===initial.get('paper')),initialQ=Number(initial.get('q')),initialMode=initial.get('mode');
if(initial.get('view')==='progress')goProgress();
else if(initialPaper&&Number.isInteger(initialQ)&&initialQ>=1&&initialQ<=initialPaper.count&&['mock','practice'].includes(initialMode)){openPaper(initialPaper,initialMode,initialQ)}
else goLibrary();
