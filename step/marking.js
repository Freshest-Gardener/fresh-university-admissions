const $=id=>document.getElementById(id);
function add(parent,tag,text,cls){
 const e=document.createElement(tag);e.textContent=text;if(cls)e.className=cls;parent.append(e);return e
}
const params=new URLSearchParams(location.search);
const initial=PAPERS.find(p=>p.year<2026&&p.id===params.get('paper'))||PAPERS.find(p=>p.id==='2025-2');
const names={report:'Examiner report',scheme:'Mark scheme',solutions:'Worked solutions'};
const starts={
 2015:{report:[3,8,11,14],scheme:[4,18,45,71],solutions:[4,10,15,21]},
 2016:{report:[5,10,13,17],scheme:[5,18,45,71],solutions:[5,19,24,27]},
 2017:{report:[5,10,16,20],scheme:[6,32,54,79],solutions:[4,11,24,31]}
};
// First source page discussing each question, including grouped commentary.
const locations={
 '2025-2':[3,5,6,7,9,10,11,12,14,16,17,19],'2025-3':[3,5,7,9,11,12,13,15,16,17,19,21],
 '2015-1':[4,4,5,5,5,5,6,6,6,6,6,7,7],'2015-2':[8,8,8,8,9,9,9,9,10,10,10,10,10],'2015-3':[11,11,11,11,11,11,12,12,12,12,12,13,13],
 '2016-1':[6,6,7,7,7,7,8,8,8,9,9,9,9],'2016-2':[10,10,10,10,11,11,11,11,11,11,12,12,12],'2016-3':[13,13,13,14,14,14,14,15,15,15,15,15,16],
 '2017-1':[5,5,6,6,6,7,7,7,8,8,8,8,9],'2017-2':[11,11,11,12,12,13,13,14,14,14,14,15,15],'2017-3':[16,16,16,17,17,17,18,18,18,19,19,19,19]
};
const schemeStarts={
 '2023-2':[17,19,20,21,23,24,25,26,27,28,29,31],
 '2023-3':[17,20,22,24,27,29,32,34,36,38,40,42],
 '2024-2':[17,19,20,21,22,23,25,27,29,30,31,32],
 '2024-3':[17,20,24,27,29,31,34,36,38,42,44,46],
 '2025-2':[2,9,16,23,31,37,45,51,55,63,68,74],
 '2025-3':[2,10,16,23,34,47,51,60,66,72,80,88]
};
function questionPages(p){if(type==='scheme'&&schemeStarts[p.id])return schemeStarts[p.id];return locations[p.id]||Array.from({length:p.count},(_,i)=>i+(p.year>=2022||p.paper===1?4:3))}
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
for(let y=2025;y>=2015;y--)add($('year'),'option',y).value=y;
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
function paragraphs(text,height,num){
 const rows=[];let prev;
 for(const item of text.items){
  const s=item.str?.replace(/[\x00-\x1f\u00a0]/g,' ').trim();if(!s)continue;
  const [a,b,,,x,y]=item.transform,size=Math.hypot(a,b);
  if(y<47&&/^\d+$/.test(s))continue;
  const bad=/[\u0500-\u1fff\ue000-\uf8ff\ufffd\u{1d400}-\u{1d7ff}]/u.test(s)||size<8&&/\d/.test(s)||/^[=+÷×∫√]$/.test(s);
  const top=height-y-size*.85,bottom=height-y+size*.22;
  if(!prev||Math.abs(prev.y-y)>Math.max(3,size*.45)||x<prev.x-20){
   prev={s,x,y,size,end:x+item.width,top,bottom,bad};rows.push(prev)
  }else{
   prev.s+=(x-prev.end>1.3?' ':'')+s;prev.end=x+item.width;prev.bad||=bad;
   prev.top=Math.min(prev.top,top);prev.bottom=Math.max(prev.bottom,bottom)
  }
 }
 // Keep stacked fractions, powers and the inline illustration together.
 rows.sort((a,b)=>a.top-b.top);
 const bands=[];
 for(const row of rows){
  const prior=bands.at(-1);
  if(prior&&row.top<prior.bottom-2.5){
   prior.s+=' '+row.s;prior.bad=true;prior.bottom=Math.max(prior.bottom,row.bottom)
  }else bands.push(row)
 }
 const out=[];let last;
 for(let i=0;i<bands.length;i++){
  const row=bands[i],s=row.s.replace(/\s+/g,' ');
  const illustration=paper.id==='2021-3'&&type==='report'&&num===9&&row.top<278&&row.bottom>254;
  if(row.bad||illustration){
   const top=Math.max(0,Math.floor(illustration?253:Math.max(row.top-4,((bands[i-1]?.bottom||0)+row.top)/2)));
   const bottom=Math.min(height,Math.ceil(illustration?279:Math.min(row.bottom+4,((bands[i+1]?.top||height)+row.bottom)/2)));
   if(out.at(-1)?.bottom&&top-out.at(-1).bottom<6){
    out.at(-1).bottom=bottom;out.at(-1).s+=' '+s
   }else out.push({s,top,bottom});
   last=null;continue
  }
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
 const blocks=paragraphs(text,page.getViewport({scale:1}).height,num),plain=blocks.map(b=>b.s).join(' ');
 const node=add($('reading'),'section','','entry'),head=add(node,'div','','heading-row');
 const title=questions.length?'Q'+questions[0]+(questions.length>1?'–'+questions.at(-1):'')+' · ':''; 
 add(head,'span',title+'Page '+num,'eyebrow');
 const body=add(node,'div','',formatted?'facsimile':'prose'),pieces=[];
 let busy=false;
 const entry={num,text:plain,node,show:async()=>{
  if(busy||gen!==version)return;
  busy=true;
  try{
   for(const piece of pieces){
    if(gen!==version||piece.ready)continue;
    const {target,block}=piece;
    try{
     if(block)await FreshReader.renderPage(page,target,'Mathematical notation',block.top,block.bottom,32,32);
     else await FreshReader.renderPage(page,target,'Page '+num);
     piece.ready=true
    }catch{
     target.textContent='Unable to load notation. ';
     add(target,'button','Retry').onclick=()=>entry.show()
    }
   }
  }finally{busy=false}
 }};
  const v=page.getViewport({scale:1});
  if(formatted){
   body.style.aspectRatio=v.width+'/'+v.height;
   pieces.push({target:add(body,'div','Loading notation…')})
  }else{
   for(const block of blocks){
    if(block.bottom){
     const target=add(body,'div','','math-line');
     target.style.aspectRatio=(v.width-64)+'/'+(block.bottom-block.top);
     pieces.push({target,block})
    }else{
     const label=block.s.match(/^(Q(?:uestion|s\.?)?\s*\d+(?:\s*[-&–]\s*\d+)?[.:]?|\d+\.)\s+(.+)$/i);
     if(label){add(body,'h3',label[1]);add(body,'p',label[2])}
     else add(body,block.heading?'h3':'p',block.s)
    }
   }
  }
 entries.push(entry);
 if(pieces.length)observer.observe(node)
}
async function open(full=false){
 const gen=++version,p=paper,kind=type,urls=sources(p),url=urls[kind];
 observer?.disconnect();entries=[];updateLinks();
 for(const key of ['tabs','jump','reading','matches'])$(key).replaceChildren();
 $('find').value='';$('edition').textContent=p.year+' · STEP '+p.paper;
 $('title').textContent=names[kind];$('status').textContent='Loading marking guidance…';
 $('credit').textContent=p.year+' STEP '+p.paper+(p.year>=2023?' · Cambridge · via Azim Tutors':' · © UCLES · via Physics & Maths Tutor');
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
  if(p.year>=2022&&p.year<=2024){if(kind==='report')last=15;else first=16}
  if(range){
   $('credit').append(' · ');add($('credit'),'button',full?'Only STEP '+p.paper:'Read full year').onclick=()=>open(!full)
  }
  const indexed=kind==='report'||kind==='scheme'&&schemeStarts[p.id],qp=questionPages(p),target=indexed&&q&&!full?qp[q-1]:0;
  add($('jump'),'option','Beginning').value=first;
  if(indexed)qp.forEach((n,i)=>add($('jump'),'option','Question '+(i+1)).value='q'+(i+1));
  for(let i=first;i<=last;i++)add($('jump'),'option','Page '+i).value=i;
  if(target)$('jump').value='q'+q;
  for(let i=first;i<=last;i++){
   if(gen!==version)return;
   const questions=indexed?qp.flatMap((n,j)=>n===i?[j+1]:[]):[];
   await section(doc,i,gen,questions,kind!=='report'||full&&(i<range[0]||i>=range[3]));
   if(gen!==version)return;
   if(i===target)go(target,q);
   $('status').textContent='Reading '+(i-first+1)+' of '+(last-first+1)+' pages…'
  }
  $('status').textContent='';search();
 }catch{
  if(gen!==version)return;
  task?.destroy().catch(()=>{});task=null;
  $('status').textContent='Could not load the full document. Check your connection.';
  add($('status'),'button','Retry').onclick=()=>open(full)
 }
}
setPaper()
