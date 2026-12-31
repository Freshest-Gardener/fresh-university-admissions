const $=id=>document.getElementById(id);
function add(parent,tag,text,cls){
 const e=document.createElement(tag);e.textContent=text;if(cls)e.className=cls;parent.append(e);return e
}
const params=new URLSearchParams(location.search);
const initial=PAPERS.find(p=>p.id===params.get('paper'))||PAPERS.at(-2);
const names={report:'Examiner report',scheme:'Mark scheme',solutions:'Worked solutions'};
const starts={
 2015:{report:[3,8,11,14],scheme:[4,18,45,71],solutions:[4,10,15,21]},
 2016:{report:[5,10,13,17],scheme:[5,18,45,71],solutions:[5,19,24,27]},
 2017:{report:[5,10,16,20],scheme:[6,32,54,79],solutions:[4,11,24,31]}
};
// First source page discussing each question, including grouped commentary.
const locations={
 '2015-1':[4,4,5,5,5,5,6,6,6,6,6,7,7],'2015-2':[8,8,8,8,9,9,9,9,10,10,10,10,10],'2015-3':[11,11,11,11,11,11,12,12,12,12,12,13,13],
 '2016-1':[6,6,7,7,7,7,8,8,8,9,9,9,9],'2016-2':[10,10,10,10,11,11,11,11,11,11,12,12,12],'2016-3':[13,13,13,14,14,14,14,15,15,15,15,15,16],
 '2017-1':[5,5,6,6,6,7,7,7,8,8,8,8,9],'2017-2':[11,11,11,12,12,13,13,14,14,14,14,15,15],'2017-3':[16,16,16,17,17,17,18,18,18,19,19,19,19]
};
function questionPages(p){return locations[p.id]||Array.from({length:p.count},(_,i)=>i+(p.year===2022||p.paper===1?4:3))}
function sources(p){
 const lookup=label=>p.resources.find(([s])=>s===label)?.[1];
 const both=lookup('Report & mark scheme');
 return {report:both||lookup('Examiner report'),scheme:both||lookup('Official mark scheme'),solutions:lookup('Worked solutions')}
}
let paper=initial,type=params.get('type'),q=Number(params.get('q')),version=0,observer,zoom=1,entries=[],task,loadedURL;
if(!Number.isInteger(q)||q<1||q>paper.count)q=0;
function setPaper(){
 $('paper').replaceChildren();
 for(const p of PAPERS.filter(p=>p.year===paper.year))add($('paper'),'option','STEP '+p.paper).value=p.id;
 $('paper').value=paper.id;
 if(!sources(paper)[type])type='report';
 open()
}
for(let y=2022;y>=2015;y--)add($('year'),'option',y).value=y;
$('year').value=paper.year;
$('year').onchange=()=>{const list=PAPERS.filter(p=>p.year===+$('year').value);paper=list.find(p=>p.paper===paper.paper)||list[0];q=0;setPaper()};
$('paper').onchange=()=>{paper=PAPERS.find(p=>p.id===$('paper').value);q=0;setPaper()};
function updateLinks(){
 const mode=paper.id===initial.id&&params.get('mode')==='mock'?'mock':'practice';
 history.replaceState(null,'','?paper='+paper.id+'&type='+type+'&mode='+mode+(q?'&q='+q:''));
 $('back').href='archive.html?paper='+paper.id+'&mode='+mode+'&q='+(q||1);
 $('back').textContent=q?'Return to Q'+q+' →':'Open paper →'
}
for(const [id,d] of [['plus',.15],['minus',-.15]])$(id).onclick=()=>{
 zoom=Math.min(2,Math.max(.85,zoom+d));$('reading').style.setProperty('--size',zoom);$('reading').style.setProperty('--width',zoom*100+'%')
};
function go(num,question=0){
 const entry=entries.find(x=>x.num===num);if(!entry)return;
 const heading=question&&[...entry.node.querySelectorAll('h3')].find(h=>Number(h.textContent.match(/\d+/)?.[0])===question);
 (heading||entry.node).scrollIntoView({block:'start'});entry.show();
}
$('jump').onchange=()=>{
 const v=$('jump').value;
 if(v.startsWith('q')){q=+v.slice(1);updateLinks();go(questionPages(paper)[q-1],q)}
 else go(+v)
};
function search(){
 const s=$('find').value.trim().toLowerCase(),m=$('matches');m.replaceChildren();if(!s)return;
 for(const entry of entries)if(entry.text.toLowerCase().includes(s))add(m,'button','p. '+entry.num).onclick=()=>go(entry.num);
 if(!m.childElementCount)m.textContent='No matching passages'
}
$('find').oninput=search;
function paragraphs(text){
 const rows=[];let prev;
 for(const item of text.items){
  const s=item.str?.replace(/[\x00-\x1f\u00a0]/g,' ').trim();if(!s)continue;
  const [a,b,,,x,y]=item.transform,size=Math.hypot(a,b);
  if(y<47&&/^\d+$/.test(s))continue;
  if(!prev||Math.abs(prev.y-y)>Math.max(3,size*.45)||x<prev.x-20){
   prev={s,x,y,size,end:x+item.width};rows.push(prev)
  }else{prev.s+=(x-prev.end>1.3?' ':'')+s;prev.end=x+item.width}
 }
 const out=[];let last;
 for(const row of rows){
  const s=row.s.replace(/\s+/g,' ');
  const heading=/^(?:Q(?:uestion|s\.?)?\s*\d+(?:\s*[-&–]\s*\d+)?[.:]?|general comments?|\d+\.)$/i.test(s)||(/^STEP\b/i.test(s)&&s.length<75);
  if(!last||heading||last.heading||last.y-row.y>row.size*1.6||row.y>last.y+5||last.end<410||row.size>14)out.push({heading,s});
  else out.at(-1).s+=' '+s;
  last={...row,heading}
 }
 return out
}
async function section(doc,num,gen,questions,formatted){
 const page=await doc.getPage(num),text=await page.getTextContent();
 if(gen!==version)return;
 const blocks=paragraphs(text),plain=blocks.map(b=>b.s).join(' ');
 const node=add($('reading'),'section','','entry'),head=add(node,'div','','heading-row');
 const title=questions.length?'Q'+questions[0]+(questions.length>1?'–'+questions.at(-1):'')+' · ':''; 
 add(head,'span',title+'Page '+num,'eyebrow');
 const toggle=add(head,'button',''),body=add(node,'div','');
 const mathLayout=blocks.some(b=>/^[=+÷×∫√]$/.test(b.s))||text.items.some(x=>x.str?.trim()&&Math.hypot(...x.transform.slice(0,2))<8&&/[0-9]/i.test(x.str)&&x.transform[5]>55);
 let exact=formatted||mathLayout||plain.length<30||/[\u0500-\u1fff\ue000-\uf8ff\ufffd\u{1d400}-\u{1d7ff}]/u.test(plain),busy=false,ready=false;
 const entry={num,text:plain,node,show:async()=>{
  if(!exact||busy||ready||gen!==version)return;
  busy=true;const target=add(body,'div','Loading notation…');
  try{await FreshReader.renderPage(page,target,'Page '+num);ready=true}
  catch{target.textContent='Unable to format this page. ';add(target,'button','Retry').onclick=()=>{target.remove();entry.show()}}
  finally{busy=false}
 }};
 function display(){
  body.replaceChildren();ready=false;
  body.className=exact?'facsimile':'prose';toggle.textContent=exact?'Read as text':'Show typeset maths';
  toggle.hidden=!plain.trim();
  if(exact){const v=page.getViewport({scale:1});body.style.aspectRatio=v.width+'/'+v.height;observer.observe(node)}
  else{
   observer.unobserve(node);body.style.aspectRatio='';
   if(formatted||mathLayout||/[\u0500-\u1fff\ue000-\uf8ff\ufffd\u{1d400}-\u{1d7ff}]/u.test(plain))add(body,'div','Check equations and tables in the typeset view.','quiet');
   for(const b of blocks)add(body,b.heading?'h3':'p',b.s)
  }
 }
 toggle.onclick=()=>{if(busy)return;exact=!exact;display();entry.show()};
 entries.push(entry);display()
}
async function open(full=false){
 const gen=++version,p=paper,kind=type,urls=sources(p),url=urls[kind];
 observer?.disconnect();entries=[];updateLinks();
 for(const key of ['tabs','jump','reading','matches'])$(key).replaceChildren();
 $('find').value='';$('edition').textContent=p.year+' · STEP '+p.paper;
 $('title').textContent=names[kind];$('status').textContent='Loading marking guidance…';
 $('credit').textContent=p.year+' STEP '+p.paper+' · © UCLES · via Physics & Maths Tutor';
 for(const [k,u] of Object.entries(urls))if(u){
  const button=add($('tabs'),'button',names[k]);button.setAttribute('aria-pressed',k===kind);button.onclick=()=>{type=k;open()}
 }
 observer=new IntersectionObserver(items=>{for(const x of items)if(x.isIntersecting)entries.find(e=>e.node===x.target)?.show()},{rootMargin:'800px'});
 try{
  const cdn='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/4.10.38/';
  const pdf=await import(cdn+'pdf.min.mjs');pdf.GlobalWorkerOptions.workerSrc=cdn+'pdf.worker.min.mjs';
  if(gen!==version)return;
  if(!task||url!==loadedURL){
   task?.destroy().catch(()=>{});task=null;loadedURL=url;
   const r=await fetch(url,{credentials:'omit',signal:AbortSignal.timeout(30000)});
   if(!r.ok)throw Error('Source unavailable');
   const data=await r.arrayBuffer();if(gen!==version)return;
   task=pdf.getDocument({data,isEvalSupported:false,standardFontDataUrl:cdn+'standard_fonts/'})
  }
  const doc=await task.promise;if(gen!==version)return;
  const range=starts[p.year]?.[kind];let first=1,last=doc.numPages;
  if(range&&!full){first=range[p.paper-1];last=range[p.paper]-1}
  if(p.year===2022){if(kind==='report')last=15;else first=16}
  if(range){
   $('credit').append(' · ');add($('credit'),'button',full?'Only STEP '+p.paper:'Read full year').onclick=()=>open(!full)
  }
  const qp=questionPages(p),target=kind==='report'&&q&&!full?qp[q-1]:0;
  add($('jump'),'option','Beginning').value=first;
  if(kind==='report')qp.forEach((n,i)=>add($('jump'),'option','Question '+(i+1)).value='q'+(i+1));
  for(let i=first;i<=last;i++)add($('jump'),'option','Page '+i).value=i;
  if(target)$('jump').value='q'+q;
  for(let i=first;i<=last;i++){
   if(gen!==version)return;
   const questions=kind==='report'?qp.flatMap((n,j)=>n===i?[j+1]:[]):[];
   await section(doc,i,gen,questions,kind!=='report'||full&&(i<range[0]||i>=range[3]));
   if(gen!==version)return;
   $('status').textContent='Reading '+(i-first+1)+' of '+(last-first+1)+' pages…'
  }
  $('status').textContent='';search();
  if(target)go(target,q)
 }catch{
  if(gen!==version)return;
  task?.destroy().catch(()=>{});task=null;
  $('status').textContent='Could not load the full document. Check your connection.';
  add($('status'),'button','Retry').onclick=()=>open(full)
 }
}
setPaper()
