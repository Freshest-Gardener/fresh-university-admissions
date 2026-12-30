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
let current=null,q=1,session=null,mode='practice',localURL=null;
const qs=s=>s.questions||={};
const item=(s,n)=>qs(s)[n]||={};
const touched=x=>!!(x.attempted||x.working?.trim()||x.flag||Number.isInteger(x.mark)||x.reflection?.trim());
const marked=x=>Number.isInteger(x.mark)&&x.mark>=0&&x.mark<=20;
const entries=s=>Object.values(s?.questions||{});
const best=s=>entries(s).filter(marked).map(x=>x.mark).sort((a,b)=>b-a).slice(0,6).reduce((a,b)=>a+b,0);
const count=s=>entries(s).filter(touched).length;
const markedCount=s=>entries(s).filter(marked).length;
const running=s=>!!(s?.deadline&&!s.finished);
function expire(s){if(running(s)&&Date.now()>=s.deadline){s.finished=s.deadline;save();return true}return false}
function progressFor(p){let all=new Map();for(const s of [data.practice[p.id],data.mocks[p.id]])for(const [n,x] of Object.entries(s?.questions||{})){if(touched(x)){const a=all.get(n)||{flag:false,marked:false};all.set(n,{flag:a.flag||!!x.flag,marked:a.marked||marked(x)})}}return {attempted:all.size,flagged:[...all.values()].filter(x=>x.flag).length,marked:[...all.values()].filter(x=>x.marked).length}}
function showView(view){for(const id of ['library','studio','progress'])$('#'+id).hidden=id!==view;$('#library-tab').setAttribute('aria-pressed',view!=='progress');$('#progress-tab').setAttribute('aria-pressed',view==='progress')}
function resetReader(){if(localURL){URL.revokeObjectURL(localURL);localURL=null}$('#viewer').src='about:blank';$('#viewer').hidden=true;$('#localpdf').value='';$('#viewer-note').textContent='';$('#preview').textContent='Show source PDF'}
function goLibrary(){current=null;session=null;resetReader();showView('library');renderLibrary()}
function goProgress(){current=null;session=null;resetReader();showView('progress');renderProgress()}
function openPaper(p,kind,n=1,forceNew=false){
 let s;
 if(kind==='mock'){
  s=data.mocks[p.id];expire(s);
  if(forceNew||!s){
   if(s?.finished){if(!confirm('Start a new mock? Your previous self-marked result will stay in your history; its per-question workspace will be replaced.'))return;data.past.push({id:p.id,finished:s.finished,score:best(s),marked:markedCount(s)})}
   if(!s||forceNew){s=data.mocks[p.id]={questions:{},deadline:Date.now()+10800000,finished:null};save()}
  }
 }else s=data.practice[p.id]||=( {questions:{}} );
 current=p;mode=kind;session=s;q=Math.min(p.count,Math.max(1,n));resetReader();showView('studio');renderStudio();window.scrollTo(0,0);
}
function renderLibrary(){
 const box=$('#papers');box.replaceChildren();const year=$('#year').value,level=$('#level').value,filter=$('#filter').value;
 const list=PAPERS.filter(p=>{const a=progressFor(p);return(year==='all'||p.year==year)&&(level==='all'||p.paper==level)&&(filter==='all'||filter==='started'&&a.attempted>0||filter==='review'&&a.flagged>0||filter==='new'&&a.attempted===0)});
 $('#result-count').textContent=list.length+' papers · '+list.reduce((n,p)=>n+p.count,0)+' questions';
 for(const p of list){
  const a=progressFor(p),m=data.mocks[p.id];expire(m);
  const c=el('div',undefined,'paper');c.append(el('div',p.year+(p.paper===1?' · Historical paper':''),'eyebrow'),el('h3','STEP '+p.paper),el('div',p.count+' questions · 180 min · 120 marks','quiet'));
  const bar=el('div',undefined,'bar'),fill=el('i');fill.style.width=100*a.attempted/p.count+'%';bar.append(fill);c.append(bar,el('div',a.attempted+' / '+p.count+' started · '+a.flagged+' flagged','quiet'));
  const row=el('div',undefined,'row');row.append(btn('Practise',()=>openPaper(p,'practice')),btn(m?(m.finished?'Review mock':'Resume mock'):'Start mock',()=>openPaper(p,'mock')),link('Paper',p.url));
  if(m?.finished)row.append(btn('New mock',()=>openPaper(p,'mock',1,true)));c.append(row);box.append(c)
 }
 if(!list.length)box.append(el('p','No matching papers. Change a filter.','quiet'));
}
function drawQuestions(){
 const box=$('#questions');box.replaceChildren();
 for(let n=1;n<=current.count;n++){
  const a=item(session,n),b=btn(String(n),()=>{q=n;renderQuestion()});b.setAttribute('aria-label','Question '+n+(a.flag?', flagged':'')+(marked(a)?', '+a.mark+' marks':a.attempted?', attempted':''));b.setAttribute('aria-pressed',n===q);
  if(a.flag)b.classList.add('flagged');if(marked(a))b.classList.add('marked');else if(a.attempted||a.working?.trim())b.classList.add('attempted');box.append(b)
 }
}
function scoreText(){const n=markedCount(session);$('#paper-score').textContent=running(session)?count(session)+' questions started':n?('Best six: '+best(session)+' / 120 · '+n+' self-marked'+(n<6?' (provisional)':'')):'No questions self-marked yet'}
function renderBeyond(){const t=TECHNIQUES.find(t=>t[0]===$('#topic').value),box=$('#beyond-link');box.replaceChildren();if(t?.[2])box.append(link('Study in Fresh Beyond: '+t[1],BX+t[2]));else box.append(el('small','Choose a technique to get a relevant Beyond lesson.','quiet'))}
function renderQuestion(){
 const a=item(session,q),active=running(session),readOnly=mode==='mock'&&!active;
 $('#question-title').textContent='Question '+q;$('#question-section').textContent=sectionOf(current,q);
 $('#working').value=a.working||'';$('#working').readOnly=readOnly;
 $('#attempt').textContent=a.attempted?'✓ Attempted':'Mark attempted';$('#attempt').setAttribute('aria-pressed',!!a.attempted);$('#attempt').disabled=readOnly;
 $('#flag').textContent=a.flag?'✓ Flagged':'Flag to revisit';$('#flag').setAttribute('aria-pressed',!!a.flag);
 $('#prev').disabled=q===1;$('#next').disabled=q===current.count;
 $('#review-controls').hidden=active;
 $('#mark').value=marked(a)?a.mark:'';$('#topic').value=a.topic||'';$('#reflection').value=a.reflection||'';
 renderBeyond();drawQuestions();scoreText();
}
function renderStudio(){
 expire(session);const p=current;
 $('#paper-meta').textContent=p.year+' · '+(p.year<2019?'Earlier specification':p.paper===1?'Historical STEP 1':'Current-style format');
 $('#paper-title').textContent=p.year+' STEP '+p.paper;$('#source').href=p.url;
 $('#paper-instruction').textContent=p.count+' questions. Work towards six complete answers; each is marked out of 20. The best six marks count.';
 $('#mode').textContent=mode==='practice'?'Untimed practice':running(session)?'Timed mock':'Mock review';
 $('#finish').hidden=!running(session);$('#clock').hidden=!running(session);
 $('#resources').replaceChildren(...p.resources.map(([label,url])=>link(label,url)));
 renderQuestion();tick()
}
function tick(){
 for(const s of Object.values(data.mocks))expire(s);
 if(!current||mode!=='mock')return;
 if(!running(session)){
  if(!$('#clock').hidden)renderStudio();
  return
 }
 const seconds=Math.max(0,Math.ceil((session.deadline-Date.now())/1000));
 $('#clock').textContent=[Math.floor(seconds/3600),Math.floor(seconds/60)%60,seconds%60].map(x=>String(x).padStart(2,'0')).join(':');
}
function mutate(fn){if(!session)return;const a=item(session,q);fn(a);save();drawQuestions();scoreText()}
$('#working').addEventListener('input',()=>{if(mode==='mock'&&!running(session))return;mutate(a=>{a.working=$('#working').value})});
$('#attempt').onclick=()=>{if(mode==='mock'&&!running(session))return;mutate(a=>{a.attempted=!a.attempted});renderQuestion()};
$('#flag').onclick=()=>{mutate(a=>{a.flag=!a.flag});renderQuestion()};
$('#mark').onchange=()=>{if(running(session))return;const v=$('#mark').value,n=Number(v);mutate(a=>{if(v===''||!Number.isInteger(n)||n<0||n>20)delete a.mark;else a.mark=n});renderQuestion()};
$('#topic').onchange=()=>{if(running(session))return;mutate(a=>{a.topic=$('#topic').value});renderBeyond()};
$('#reflection').oninput=()=>{if(running(session))return;mutate(a=>{a.reflection=$('#reflection').value})};
$('#prev').onclick=()=>{if(q>1){q--;renderQuestion()}};
$('#next').onclick=()=>{if(q<current.count){q++;renderQuestion()}};
$('#finish').onclick=()=>{if(running(session)&&confirm('Finish this timed mock? Your working will become read-only and marking resources will be unlocked.')){session.finished=Date.now();save();renderStudio()}};
$('#preview').onclick=()=>{if($('#viewer').hidden){$('#viewer').src=localURL||current.url+'#toolbar=1';$('#viewer').hidden=false;$('#preview').textContent='Hide source PDF';$('#viewer-note').textContent='If the browser cannot display the document, use Original paper or load a local PDF.'}else{$('#viewer').hidden=true;$('#preview').textContent='Show source PDF'}};
$('#localpdf').onchange=()=>{const f=$('#localpdf').files[0];if(!f)return;if(f.type!=='application/pdf'&&!f.name.toLowerCase().endsWith('.pdf')){$('#viewer-note').textContent='Choose a PDF file.';return}if(localURL)URL.revokeObjectURL(localURL);localURL=URL.createObjectURL(f);$('#viewer').src=localURL;$('#viewer').hidden=false;$('#preview').textContent='Hide source PDF';$('#viewer-note').textContent='Local copy shown only on this device. It is not uploaded or stored by Fresh.'};
function renderProgress(){
 let total=0,markedTotal=0,review=[];
 const summary=[];
 for(const p of PAPERS){
  const a=progressFor(p);total+=a.attempted;markedTotal+=a.marked;
  for(const [kind,s] of [['practice',data.practice[p.id]],['mock',data.mocks[p.id]]]){
   if(!s)continue;expire(s);
   if(kind==='mock'&&s.finished)summary.push({id:p.id,finished:s.finished,score:best(s),marked:markedCount(s)});
   if(kind==='mock'&&running(s))continue;
   for(const [n,x] of Object.entries(s.questions||{}))if(x.flag||(marked(x)&&x.mark<12))review.push({p,kind,n:Number(n),x})
  }
 }
 const m=$('#metrics');m.replaceChildren();
 for(const [label,value] of [['Questions started',total+' / 263'],['Questions self-marked',markedTotal],['To revisit',review.length]]){const c=el('div',undefined,'metric');c.append(el('strong',String(value)),el('span',label,'quiet'));m.append(c)}
 const tr=$('#trend');tr.replaceChildren();const results=[...data.past,...summary].filter(x=>x.marked>0).sort((a,b)=>a.finished-b.finished);
 if(!results.length)tr.append(el('p','Finish a mock and enter marks to build your results history.','quiet'));
 else for(const x of results){const row=el('div',undefined,'trend-row'),bar=el('div',undefined,'bar'),fill=el('i');fill.style.width=x.score/120*100+'%';bar.append(fill);row.append(el('span',x.id.replace('-',' STEP ')+' · '+new Date(x.finished).toLocaleDateString()),bar,el('span',x.score+'/120'+(x.marked<6?'*':'')));tr.append(row)}
 if(results.some(x=>x.marked<6))tr.append(el('small','* Provisional: fewer than six questions self-marked.','quiet'));
 const queue=$('#queue');queue.replaceChildren();
 if(!review.length)queue.append(el('p','Flag a question or self-mark below 12/20 to add it here.','quiet'));
 for(const {p,kind,n,x} of review){const row=el('div',undefined,'queue-row');row.append(el('span',p.year+' STEP '+p.paper+' · Q'+n+' · '+kind+(marked(x)?' · '+x.mark+'/20':'')+(x.flag?' · flagged':'')),btn('Revisit',()=>openPaper(p,kind,n)));queue.append(row)}
 const rec=$('#recommend');rec.replaceChildren();const tally=new Map();
 for(const {x} of review)if(x.topic)tally.set(x.topic,(tally.get(x.topic)||0)+1);
 if(!tally.size)rec.append(el('p','Tag techniques on your review questions to receive targeted links.','quiet'));
 for(const [id,n] of [...tally].sort((a,b)=>b[1]-a[1])){const t=TECHNIQUES.find(t=>t[0]===id);if(!t)continue;const row=el('div',undefined,'rec-row');row.append(el('span',t[1]+' · '+n+' review item'+(n===1?'':'s')),link('Fresh Beyond lesson',BX+t[2]));rec.append(row)}
}
for(let y=2015;y<=2022;y++){const o=el('option',String(y));o.value=String(y);$('#year').append(o)}
for(const [id,label] of TECHNIQUES){const o=el('option',label);o.value=id;$('#topic').append(o)}
for(const id of ['year','level','filter'])$('#'+id).onchange=renderLibrary;
$('#library-tab').onclick=goLibrary;$('#back').onclick=goLibrary;$('#progress-tab').onclick=goProgress;
setInterval(tick,500);goLibrary();
