'use strict';
(async()=>{
try{await bankReady}catch(e){document.querySelector('#catalogue').prepend('Extension sets could not load. Refresh in a current browser.')}
function rich(el,s){
 el.replaceChildren();
 s.split('$').forEach((x,i)=>{if(i%2&&Object.hasOwn(PRACTICE_MATH,x)){const f=make('span','','formula');f.innerHTML=PRACTICE_MATH[x];el.append(f)}else el.append(x)});
 return el
}
const unit=p=>p.group||'Original challenges';
const selectProblem=p=>{setProblem(p);$('#exercise').scrollIntoView({block:'start'})};

const $=s=>document.querySelector(s);
const make=(tag,text,cls)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n};
const a=(txt,href,cls)=>{const x=make('a',txt,cls);x.href=href;return x};
const button=(txt,fn)=>{const b=make('button',txt);b.type='button';b.onclick=fn;return b};
const K='fresh.step.topics.v030';
let states={},storageOK=true;try{states=JSON.parse(localStorage.getItem(K)||'{}')||{}}catch{storageOK=false}
for(const p of TOPIC_PROBLEMS)if(Number.isInteger(p.legacy)){try{states[p.id]=Object.assign({},states[p.id],JSON.parse(localStorage.getItem('fresh.step.v1.'+p.legacy)||'{}'))}catch{storageOK=false}}
const state=p=>states[p.id]||={};
function persist(p){try{localStorage.setItem(K,JSON.stringify(states));if(Number.isInteger(p.legacy))localStorage.setItem('fresh.step.v1.'+p.legacy,JSON.stringify(state(p)));storageOK=true}catch{storageOK=false}$('#draft-status').textContent=storageOK?'Saved locally':'Unable to save; copy your work.'}
function refs(id){return PAPERS.flatMap(p=>Array.from({length:p.count},(_,i)=>i+1).filter(q=>questionTopics(p.id,q).some(t=>t.id===id)).map(q=>({p,q})))}
const params=new URLSearchParams(location.search),returnID=params.get('paper'),returnQ=Number(params.get('q')),returnMode=params.get('mode');
const returnPaper=PAPERS.find(p=>p.id===returnID);
if(returnPaper&&Number.isInteger(returnQ)&&returnQ>=1&&returnQ<=returnPaper.count&&['mock','practice'].includes(returnMode)){
 $('#return-box').hidden=false;$('#return-paper').href='archive.html?paper='+returnID+'&mode='+returnMode+'&q='+returnQ;$('#return-paper').textContent='← Return to '+returnPaper.year+' STEP '+returnPaper.paper+' · Q'+returnQ;
}
function revisionPlan(){
 const box=$('#revision');box.replaceChildren();
 const pools=new Map();
 function add(id,weight,why,terms,problem,watch){
  if(!TOPIC_BY_ID[id])return;
  if(!pools.has(id))pools.set(id,{id,priority:0,items:[]});
  const pool=pools.get(id);pool.priority+=weight;
  pool.items.push({why,terms,problem,watch,weight})
 }
 let db;
 try{db=JSON.parse(localStorage.getItem('fresh.step.archive.v020')||'{}')}catch{db={}}
 for(const group of ['practice','mocks'])for(const [paper,session] of Object.entries(db?.[group]||{})){
  if(!session||group==='mocks'&&!session.finished)continue;
  for(const [n,x] of Object.entries(session.questions||{})){
   const tags=questionTopics(paper,+n);
   if(!tags.length||!x)continue;
   const low=Number.isInteger(x.mark)&&x.mark>=0&&x.mark<12;
   if(!low&&!x.flag)continue;
   add(canonicalTopic(x.topic)||tags[0].id,(low?12-x.mark:0)+(x.flag?4:0),paper.replace('-',' STEP ')+' Q'+n+(low?' · '+x.mark+'/20':' · flagged'),x.reflection||'',null,'videos.html?paper='+paper+'&q='+n)
  }
 }
 for(const p of TOPIC_PROBLEMS){
  const s=state(p);
  if(!s.done&&(s.retry||s.missed))add(p.topic,7+Math.min(4,s.missed||0),p.title+(s.missed?' · missed checkpoint':' · saved for review'),p.title,p,'videos.html?exercise='+p.id)
 }
 box.append(make('div','Your next session','eyebrow'),make('h2','Revision picks'));
 if(!pools.size){box.append(make('p','Save an exercise for review, miss a checkpoint or flag a paper question to build your plan here.','quiet'),a('Review past papers →','archive.html?view=progress'));return}
 box.append(make('p','Based on this browser’s review items and marks below 12/20. Lower marks and repeated difficulties move a topic up.','quiet'));
 const words=s=>new Set(String(s).toLowerCase().match(/[a-z]{4,}/g)?.filter(w=>!['with','that','from','what','find','when','this','show','have','which','into','then'].includes(w))||[]);
 for(const pool of [...pools.values()].sort((a,b)=>b.priority-a.priority).slice(0,3)){
  const t=TOPIC_BY_ID[pool.id],card=make('article',undefined,'plan-item');
  card.style.borderLeftColor=t.color;
  pool.items.sort((a,b)=>b.weight-a.weight);
  const first=pool.items[0],retry=pool.items.find(x=>x.problem)?.problem;
  const focus=words(pool.items.map(x=>x.terms).join(' '));
  const score=p=>[...words(p.title+' '+unit(p))].filter(x=>focus.has(x)).length;
  const next=TOPIC_PROBLEMS.filter(p=>p.topic===t.id&&!state(p).done&&!state(p).retry&&!state(p).missed).sort((a,b)=>score(b)-score(a))[0];
  card.append(make('strong',t.name),make('p',pool.items.slice(0,2).map(x=>x.why).join(' • ')+(pool.items.length>2?' + '+(pool.items.length-2)+' more':''),'quiet'));
  const row=make('div',undefined,'row');
  if(retry)row.append(a('Retry · '+retry.title,'#'+t.id+'/'+retry.id,'action'));
  if(next)row.append(a('Practise · '+next.title,'#'+t.id+'/'+next.id,'action'));
  row.append(a('Watch · '+first.why.split(' · ')[0],first.watch));
  card.append(row);box.append(card)
 }
}

function renderCatalogue(){
 revisionPlan();
 const query=$('#search').value.toLowerCase().trim(),group=$('#group').value,box=$('#topic-grid');box.replaceChildren();
 const list=TOPICS.filter(t=>(group==='all'||t.group===group)&&(!query||(t.name+' '+t.intro+' '+t.ideas.join(' ')+' '+TOPIC_PROBLEMS.filter(p=>p.topic===t.id).map(p=>p.title+' '+unit(p)).join(' ')).toLowerCase().includes(query)));
 $('#topic-count').textContent=list.length+' topics · '+TOPIC_PROBLEMS.filter(p=>list.some(t=>t.id===p.topic)).length+' problems';
 for(const t of list){
  const bank=TOPIC_PROBLEMS.filter(p=>p.topic===t.id),card=a('', '#'+t.id,'topic-card');card.style.setProperty('--topic',t.color);card.append(make('div',t.group,'quiet'),make('h3',t.name),make('p',t.intro),make('span',bank.filter(p=>state(p).done).length+'/'+bank.length+' solved · '+refs(t.id).length+' past-paper references','quiet'));box.append(card)
 }
 if(!list.length)box.append(make('p','No topic matches your search.','quiet'));
}
let topic=null,problem=null,step=0,timer=null,frames=[];
function stopPlay(){
 clearTimeout(timer);timer=null;
 $('#walk-play').textContent='Play steps';$('#walk-pace').disabled=false;
}
function pathFor(p){
 const guide=STEP_GUIDES[p.id];
 if(guide){
  const [start,ask,right,wrong,why,derive,test]=guide;
  return [
   {label:'Set up',body:start},
   {label:'Checkpoint',body:ask,right,wrong,why},
   {label:'Work it through',body:derive},
   {label:'Result',body:STEP_GUIDES[p.id]&&p.solution.length>1?p.solution.slice(1).join(' '):p.solution.join(' ')},
   {label:'Check the result',body:test}
  ]
 }
 if(STEP_DERIVATIONS[p.id])return [
  {label:'First move',body:p.solution[0]},
  {label:'Work it through',body:STEP_DERIVATIONS[p.id]},
  {label:'Result',body:p.solution.slice(1).join(' ')}
 ];
 // Preserve formula boundaries and existing multi-step proofs.
 const stages=p.solution.length===1?p.solution[0].split(/(?<=[.!?])\s+(?=[A-Z0-9Α-Ω])/u):p.solution.slice();
 const intro=p.hints.find(h=>!stages.includes(h))||p.note||topic.method;
 const path=[{label:'First move',body:intro}];
 for(const [i,body] of stages.entries()){
  if(body===intro&&stages.length>1)continue;
  path.push({label:i===stages.length-1?'Result':'Working',body})
 }
 return path;
}
function moveStep(i){
 stopPlay();
 if(i<0||i>=frames.length)return;
 step=i;state(problem).walk=i;persist(problem);walkRender();
}
function walkRender(){
 const f=frames[step],s=state(problem),last=step===frames.length-1;
 $('#guided summary').textContent=(STEP_GUIDES[problem.id]?'Guided walkthrough · Checkpoint':'Guided walkthrough')+(step?' · Step '+(step+1):'');
 $('#step-caption').textContent=f.label;
 $('#walk-time').textContent=(step+1)+' / '+frames.length;
 $('#walk-bar').style.width=100*(step+1)/frames.length+'%';
 $('#walk-prev').disabled=step===0;
 $('#walk-next').disabled=last;
 $('#walk-next').textContent=last?'Complete':f.right&&!s.passed?'Show reasoning →':step===frames.length-2?'Reveal final step →':'Next step →';
 $('#walk-play').disabled=!!f.right&&!s.passed;
 $('#walk-pace').disabled=!!timer;
 const text=$('#step-text');rich(text,f.body);
 const rail=$('#walk-rail');rail.replaceChildren();
 frames.forEach((item,i)=>{
  const b=button(String(i+1),()=>moveStep(i));b.title=item.label;
  b.setAttribute('aria-label','Step '+(i+1)+' · '+item.label);
  if(i===step)b.setAttribute('aria-current','step');
  rail.append(b)
 });
 const prior=$('#walk-prior');prior.hidden=!step;prior.open=false;
 $('#previous-work').replaceChildren(...frames.slice(0,step).map(item=>rich(make('li'),item.why||item.body)));
 const area=$('#walk-answer');area.replaceChildren();
 if(f.right){
  const msg=make('p','','coach-feedback');msg.setAttribute('role','status');
  const choices=make('div',undefined,'coach-choices');
  const pair=problem.id.split('').reduce((a,c)=>a+c.charCodeAt(0),0)%2?[f.right,f.wrong]:[f.wrong,f.right];
  for(const choice of pair){
   const b=button(choice,()=>{
    const ok=choice===f.right;
    s.passed=ok;if(!ok){s.missed=(s.missed||0)+1;s.done=false}else s.missed=0;persist(problem);refreshStatus();
    for(const x of choices.children)x.removeAttribute('data-result');
    b.dataset.result=ok?'yes':'no';
    msg.textContent=(ok?'Correct. ':'Try again. ')+f.why;
    $('#walk-play').disabled=!ok;
    $('#walk-next').textContent=ok?'Next step →':'Show reasoning →'
   });
   if(s.passed&&choice===f.right)b.dataset.result='yes';
   choices.append(b)
  }
  if(s.passed)msg.textContent='Correct. '+f.why;
  area.append(choices,msg)
 }else if(!last){
  const lab=make('label','What would you write next?');
  const draft=make('textarea');draft.rows=2;draft.placeholder='Predict the next line, then compare it with the solution.';
  draft.value=s.predictions?.[step]||'';
  draft.oninput=()=>{(s.predictions??={})[step]=draft.value;persist(problem)};
  lab.append(draft);area.append(lab)
 }else{
  const review=button(s.retry?'✓ Saved for review':'Save for review',()=>{$('#revisit').click();walkRender()});
  area.append(review,button('Try another problem',()=>{
   const next=TOPIC_PROBLEMS.filter(p=>p.topic===topic.id&&p!==problem);
   const pick=next.find(p=>unit(p)===unit(problem)&&!state(p).done)||next.find(p=>!state(p).done)||next[0];
   if(pick)selectProblem(pick)
  }))
 }
 const compare=$('#walk-compare');compare.replaceChildren();
 const prev=f.right?-1:frames[step-1]?.right?step-2:step-1;if(prev>=0&&s.predictions?.[prev]?.trim())compare.append(make('strong','Your prediction'),make('p',s.predictions[prev]));
}
function schedule(){
 if(step===frames.length-1||frames[step].right&&!state(problem).passed){stopPlay();return}
 $('#walk-play').textContent='Pause';$('#walk-pace').disabled=true;
 const delay=Math.max(5000,frames[step].body.split(/\s+/).length*390)/Number($('#walk-pace').value);
 timer=setTimeout(()=>{step++;state(problem).walk=step;persist(problem);stopPlay();walkRender();schedule()},delay)
}
function setProblem(p){
 stopPlay();problem=p;step=0;const s=state(p);
 history.replaceState(null,'','#'+topic.id+'/'+p.id);
 $('#unit').value=unit(p);$('#checkpoint-menu').value=STEP_GUIDES[p.id]?p.id:'';
 $('#note').textContent=p.note||topic.method;
 $('#draft').parentElement.hidden=!!p.num;$('#work').replaceChildren();
 if(p.num)FreshWork.mount($('#work'),[p.title,p.labels||'Working',p.board||''],s,false,()=>persist(p));
 $('#written summary').textContent=p.check?'Analysis & assumptions':'Solution & method';
 $('#written').hidden=!p.solution.length;frames=pathFor(p);step=Math.min(s.walk||0,frames.length-1);
 $('#guided').hidden=false;
 
 $('#difficulty').textContent=p.num?(p.check?'Check the assumptions · Question ':'Question ')+p.num+' · '+p.group:'STEP '+p.level+' · Original challenge';$('#problem-title').textContent=p.title;$('#single-video').href='videos.html?exercise='+encodeURIComponent(p.id);rich($('#problem-text'),p.question);
 $('#draft').value=s.draft||'';$('#written').open=false;$('#guided').open=false;$('#hints').replaceChildren();$('#solution-steps').replaceChildren();
 p.hints.forEach((h,i)=>{const d=make('details');d.append(make('summary','Hint '+(i+1)),rich(make('p'),h));$('#hints').append(d)});
 ((STEP_GUIDES[p.id]||STEP_DERIVATIONS[p.id])?frames.map(f=>f.why?f.body+' '+f.right+'. '+f.why:f.body):p.solution).forEach(x=>$('#solution-steps').append(rich(make('li'),x)));
 $('#draft-status').textContent=storageOK?'Saved on this device':'Storage unavailable';if(p.solution.length)walkRender();refreshStatus();
}
function refreshStatus(){
 const s=state(problem),bank=TOPIC_PROBLEMS.filter(p=>p.topic===topic.id);
 $('#solved').setAttribute('aria-pressed',!!s.done);$('#revisit').setAttribute('aria-pressed',!!s.retry);$('#solved').textContent=s.done?'✓ Solved':'Mark solved';$('#revisit').textContent=s.retry?'✓ Revisit':'Revisit later';$('#problem-status').textContent=s.done?'Solved':s.retry?'Needs review':'';
 $('#topic-progress').textContent=bank.filter(p=>state(p).done).length+' of '+bank.length+' marked solved';
 const box=$('#problem-list');const subset=bank.filter(p=>unit(p)===unit(problem)),idx=subset.indexOf(problem);
 $('#jump').replaceChildren(...subset.map((p,i)=>new Option((p.num||i+1)+' · '+p.title+(STEP_GUIDES[p.id]?' · Checkpoint':''),p.id)));$('#jump').value=problem.id;
 $('#jump').onchange=e=>setProblem(subset.find(p=>p.id===e.target.value));
 $('#prev-q').disabled=idx===0;$('#next-q').disabled=idx===subset.length-1;
 $('#prev-q').onclick=()=>setProblem(subset[idx-1]);$('#next-q').onclick=()=>setProblem(subset[idx+1]);
 box.replaceChildren();for(const p of subset){const ps=state(p),b=button(p.title+(STEP_GUIDES[p.id]?' · Checkpoint':''),()=>selectProblem(p));b.setAttribute('aria-pressed',p.id===problem.id);b.prepend(make('small',(p.num?'Q'+p.num+(p.check?' · Check assumptions':''):'STEP '+p.level)+(ps.done?' · Solved':ps.retry?' · Revisit':'')));box.append(b)}
}
function renderTopic(t){
 topic=t;$('#catalogue').hidden=true;$('#topic-detail').hidden=false;
 const h=$('#topic-heading');h.style.setProperty('--topic',t.color);$('#topic-chip').className='topic-chip';$('#topic-chip').style.setProperty('--topic',t.color);$('#topic-chip').textContent=t.name;$('#topic-group').textContent=t.group;$('#topic-title').textContent=t.name;$('#topic-intro').textContent=t.intro;$('#extension').href=BX+t.lesson;
 $('#ideas').replaceChildren(...t.ideas.map(x=>rich(make('li'),x)));$('#method').textContent=t.method;
 const list=refs(t.id),grouped=new Map();for(const {p,q} of list){if(!grouped.has(p.id))grouped.set(p.id,{p,qs:[]});grouped.get(p.id).qs.push(q)}
 $('#related-count').textContent=list.length+' questions';const box=$('#related');box.replaceChildren();for(const {p,qs} of grouped.values()){const row=make('div',undefined,'related-paper'),links=make('div',undefined,'row');row.append(make('b',p.year+' · STEP '+p.paper));for(const q of qs)links.append(a('Q'+q,'archive.html?paper='+p.id+'&mode=practice&q='+q));row.append(links);box.append(row)}
 const bank=TOPIC_PROBLEMS.filter(p=>p.topic===t.id);
 const guided=bank.filter(p=>STEP_GUIDES[p.id]);
 $('#checkpoint-menu').replaceChildren(new Option('Choose a checkpoint…',''),...guided.map(p=>new Option('Q'+p.num+' · '+p.title,p.id)));
 $('#checkpoint-menu').onchange=e=>{const p=guided.find(p=>p.id===e.target.value);if(p){selectProblem(p);$('#guided').open=true}};
 const groups=[...new Set(bank.map(unit))].sort((a,b)=>Number(a==='Original challenges')-Number(b==='Original challenges'));
 $('#unit').replaceChildren(...groups.map(g=>new Option(g+' ('+bank.filter(p=>unit(p)===g).length+')',g)));
 $('#unit').onchange=e=>setProblem(bank.find(p=>unit(p)===e.target.value));
 setProblem(bank.find(p=>p.id===location.hash.split('/')[1])||bank.find(p=>p.num&&!state(p).done)||bank.find(p=>!state(p).done)||bank[0]);
}
function route(){stopPlay();const id=location.hash.slice(1).split('/')[0];if(TOPIC_BY_ID[id])renderTopic(TOPIC_BY_ID[id]);else{$('#topic-detail').hidden=true;$('#catalogue').hidden=false;topic=null;problem=null;renderCatalogue()}window.scrollTo(0,0)}
$('#search').oninput=renderCatalogue;$('#group').onchange=renderCatalogue;
$('#draft').oninput=()=>{if(!problem)return;state(problem).draft=$('#draft').value;persist(problem)};
$('#solved').onclick=()=>{if(!problem)return;const s=state(problem);s.done=!s.done;if(s.done){s.retry=false;s.missed=0};persist(problem);refreshStatus()};
$('#revisit').onclick=()=>{if(!problem)return;const s=state(problem);s.retry=!s.retry;if(s.retry)s.done=false;persist(problem);refreshStatus()};
$('#walk-prev').onclick=()=>moveStep(step-1);
$('#walk-next').onclick=()=>moveStep(step+1);
$('#walk-play').onclick=()=>{if(timer){stopPlay();$('#walk-pace').disabled=false;return}if(step===frames.length-1)moveStep(0);schedule()};
$('#walk-reset').onclick=()=>{state(problem).passed=false;moveStep(0)};
$('#guided').addEventListener('toggle',()=>{if(!$('#guided').open){stopPlay();$('#walk-pace').disabled=false}});
$('#walk-answer').addEventListener('focusin',e=>{if(e.target.tagName==='TEXTAREA'){stopPlay();$('#walk-pace').disabled=false}});
document.addEventListener('visibilitychange',()=>{if(document.hidden){stopPlay();$('#walk-pace').disabled=false}});
window.addEventListener('hashchange',route);route();})();
