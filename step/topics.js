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
function renderCatalogue(){
 const query=$('#search').value.toLowerCase().trim(),group=$('#group').value,box=$('#topic-grid');box.replaceChildren();
 const list=TOPICS.filter(t=>(group==='all'||t.group===group)&&(!query||(t.name+' '+t.intro+' '+t.ideas.join(' ')+' '+TOPIC_PROBLEMS.filter(p=>p.topic===t.id).map(p=>p.title+' '+unit(p)).join(' ')).toLowerCase().includes(query)));
 $('#topic-count').textContent=list.length+' topics · '+TOPIC_PROBLEMS.filter(p=>list.some(t=>t.id===p.topic)).length+' problems';
 for(const t of list){
  const bank=TOPIC_PROBLEMS.filter(p=>p.topic===t.id),card=a('', '#'+t.id,'topic-card');card.style.setProperty('--topic',t.color);card.append(make('div',t.group,'quiet'),make('h3',t.name),make('p',t.intro),make('span',bank.filter(p=>state(p).done).length+'/'+bank.length+' solved · '+refs(t.id).length+' past-paper references','quiet'));box.append(card)
 }
 if(!list.length)box.append(make('p','No topic matches your search.','quiet'));
}
let topic=null,problem=null,step=0,timer=null;
function stopPlay(){if(timer){clearInterval(timer);timer=null}$('#walk-play').textContent='Play steps'}
function walkRender(){if(!problem)return;const steps=problem.solution;$('#step-caption').textContent='Step '+(step+1)+' of '+steps.length;const body=$('#step-text');rich(body,steps[step]);$('#walk-bar').style.width=100*(step+1)/steps.length+'%';$('#walk-time').textContent=(step+1)+' / '+steps.length;$('#walk-prev').disabled=step===0;$('#walk-next').disabled=step===steps.length-1}
function setProblem(p){
 stopPlay();problem=p;step=0;const s=state(p);
 history.replaceState(null,'','#'+topic.id+'/'+p.id);
 $('#unit').value=unit(p);
 $('#note').textContent=p.note||topic.method;
 $('#draft').parentElement.hidden=!!p.num;$('#work').replaceChildren();
 if(p.num)FreshWork.mount($('#work'),[p.title,p.labels||'Working',p.board||''],s,false,()=>persist(p));
 $('#written summary').textContent=p.check?'Analysis & assumptions':'Solution & method';
 $('#written').hidden=!p.solution.length;$('#guided').hidden=p.solution.length<2;
 $('#difficulty').textContent=p.num?(p.check?'Check the assumptions · Question ':'Question ')+p.num+' · '+p.group:'STEP '+p.level+' · Original challenge';$('#problem-title').textContent=p.title;rich($('#problem-text'),p.question);
 $('#draft').value=s.draft||'';$('#written').open=false;$('#guided').open=false;$('#hints').replaceChildren();$('#solution-steps').replaceChildren();
 p.hints.forEach((h,i)=>{const d=make('details');d.append(make('summary','Hint '+(i+1)),rich(make('p'),h));$('#hints').append(d)});
 p.solution.forEach(x=>$('#solution-steps').append(rich(make('li'),x)));
 $('#draft-status').textContent=storageOK?'Saved on this device':'Storage unavailable';if(p.solution.length)walkRender();refreshStatus();
}
function refreshStatus(){
 const s=state(problem),bank=TOPIC_PROBLEMS.filter(p=>p.topic===topic.id);
 $('#solved').setAttribute('aria-pressed',!!s.done);$('#revisit').setAttribute('aria-pressed',!!s.retry);$('#solved').textContent=s.done?'✓ Solved':'Mark solved';$('#revisit').textContent=s.retry?'✓ Revisit':'Revisit later';$('#problem-status').textContent=s.done?'Solved':s.retry?'Needs review':'';
 $('#topic-progress').textContent=bank.filter(p=>state(p).done).length+' of '+bank.length+' marked solved';
 const box=$('#problem-list');const subset=bank.filter(p=>unit(p)===unit(problem)),idx=subset.indexOf(problem);
 $('#jump').replaceChildren(...subset.map((p,i)=>new Option((p.num||i+1)+' · '+p.title,p.id)));$('#jump').value=problem.id;
 $('#jump').onchange=e=>setProblem(subset.find(p=>p.id===e.target.value));
 $('#prev-q').disabled=idx===0;$('#next-q').disabled=idx===subset.length-1;
 $('#prev-q').onclick=()=>setProblem(subset[idx-1]);$('#next-q').onclick=()=>setProblem(subset[idx+1]);
 box.replaceChildren();for(const p of subset){const ps=state(p),b=button(p.title,()=>selectProblem(p));b.setAttribute('aria-pressed',p.id===problem.id);b.prepend(make('small',(p.num?'Q'+p.num+(p.check?' · Check assumptions':''):'STEP '+p.level)+(ps.done?' · Solved':ps.retry?' · Revisit':'')));box.append(b)}
}
function renderTopic(t){
 topic=t;$('#catalogue').hidden=true;$('#topic-detail').hidden=false;
 const h=$('#topic-heading');h.style.setProperty('--topic',t.color);$('#topic-chip').className='topic-chip';$('#topic-chip').style.setProperty('--topic',t.color);$('#topic-chip').textContent=t.name;$('#topic-group').textContent=t.group;$('#topic-title').textContent=t.name;$('#topic-intro').textContent=t.intro;$('#extension').href=BX+t.lesson;
 $('#ideas').replaceChildren(...t.ideas.map(x=>rich(make('li'),x)));$('#method').textContent=t.method;
 const list=refs(t.id),grouped=new Map();for(const {p,q} of list){if(!grouped.has(p.id))grouped.set(p.id,{p,qs:[]});grouped.get(p.id).qs.push(q)}
 $('#related-count').textContent=list.length+' questions';const box=$('#related');box.replaceChildren();for(const {p,qs} of grouped.values()){const row=make('div',undefined,'related-paper'),links=make('div',undefined,'row');row.append(make('b',p.year+' · STEP '+p.paper));for(const q of qs)links.append(a('Q'+q+(VIDEO_SOLUTIONS[p.id+'-'+q]?' · Video':''),'archive.html?paper='+p.id+'&mode=practice&q='+q));row.append(links);box.append(row)}
 const bank=TOPIC_PROBLEMS.filter(p=>p.topic===t.id);const groups=[...new Set(bank.map(unit))].sort((a,b)=>Number(a==='Original challenges')-Number(b==='Original challenges'));
 $('#unit').replaceChildren(...groups.map(g=>new Option(g+' ('+bank.filter(p=>unit(p)===g).length+')',g)));
 $('#unit').onchange=e=>setProblem(bank.find(p=>unit(p)===e.target.value));
 setProblem(bank.find(p=>p.id===location.hash.split('/')[1])||bank.find(p=>p.num&&!state(p).done)||bank.find(p=>!state(p).done)||bank[0]);
}
function route(){stopPlay();const id=location.hash.slice(1).split('/')[0];if(TOPIC_BY_ID[id])renderTopic(TOPIC_BY_ID[id]);else{$('#topic-detail').hidden=true;$('#catalogue').hidden=false;topic=null;problem=null;renderCatalogue()}window.scrollTo(0,0)}
$('#search').oninput=renderCatalogue;$('#group').onchange=renderCatalogue;
$('#draft').oninput=()=>{if(!problem)return;state(problem).draft=$('#draft').value;persist(problem)};
$('#solved').onclick=()=>{if(!problem)return;const s=state(problem);s.done=!s.done;if(s.done)s.retry=false;persist(problem);refreshStatus()};
$('#revisit').onclick=()=>{if(!problem)return;const s=state(problem);s.retry=!s.retry;if(s.retry)s.done=false;persist(problem);refreshStatus()};
$('#walk-prev').onclick=()=>{stopPlay();if(step>0)step--;walkRender()};
$('#walk-next').onclick=()=>{stopPlay();if(step<problem.solution.length-1)step++;walkRender()};
$('#walk-play').onclick=()=>{if(timer){stopPlay();return}if(step===problem.solution.length-1){step=0;walkRender()}$('#walk-play').textContent='Pause';timer=setInterval(()=>{if(!problem||step===problem.solution.length-1){stopPlay();return}step++;walkRender()},10000)};
$('#guided').addEventListener('toggle',()=>{if(!$('#guided').open)stopPlay()});
window.addEventListener('hashchange',route);route();})();
