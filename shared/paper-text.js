// Local text is never sent to a server. A publisher-approved bank can supply the same numbered string map.
window.FreshText=(()=>{
 const cache=new Map(),temporary=new Set(),prefix='fresh.paperText.1.';
 function read(id){
  if(!cache.has(id)){
   let local={};
   try{local=JSON.parse(localStorage.getItem(prefix+id)||'{}')||{}}catch{temporary.add(id)}
   cache.set(id,local);
  }
  return cache.get(id);
 }
 function get(id,n){const v=read(id)[n]||window.FRESH_PUBLISHED_TEXT?.[id]?.[n]||(id==='step-2015-1'&&n===1&&
  '(i) Sketch y = eˣ(2x² − 5x + 2).\n\nFor each possible value of k, how many real solutions does eˣ(2x² − 5x + 2) = k have? Use your sketch to justify each case.\n\nYou may use xⁿeˣ → 0 as x → −∞ for any integer n.\n\n(ii) Sketch y = exp(x²)(2x⁴ − 5x² + 2).');return typeof v==='string'?v:''}
 function count(id,total){return Array.from({length:total},(_,i)=>get(id,i+1)).filter(Boolean).length}
 function save(id,change){
  const data=read(id);
  for(const [n,v] of Object.entries(change)){if(v)data[n]=v;else delete data[n]}
  try{localStorage.setItem(prefix+id,JSON.stringify(data));temporary.delete(id)}catch{temporary.add(id)}
 }
 function parse(raw,total){
  const output={};
  function put(n,s){
   if(!Number.isInteger(n)||n<1||n>total||output[n])throw Error('Check the numbering at Q'+n+'. Use each number once, from 1 to '+total+'.');
   if(typeof s!=='string'||!s.trim())throw Error('Q'+n+' needs question text.');
   output[n]=s.trim();
  }
  const matches=[...raw.replace(/\r/g,'').matchAll(/^[ \t]*(?:#{1,4}\s*)?(?:(?:Question|Q)[ \t]*(\d{1,2})\b[.:)]?|([1-9]\d?)[.)](?=\s|$))[ \t]*/gim)];
  const normalized=raw.replace(/\r/g,'');
  if(!matches.length)throw Error('Start each question on a new line with Q1, Q2 and so on.');
  for(let i=0;i<matches.length;i++){const m=matches[i];put(Number(m[1]||m[2]),normalized.slice(m.index+m[0].length,matches[i+1]?.index))}
  return output;
 }
 function choices(raw){
  const matches=[...raw.matchAll(/^[ \t]*\(?([A-H])(?:[.):]|\))[ \t]*|^[ \t]*([A-H])[ \t]+/gm)];
  if(matches.length<2||matches.some((m,i)=>(m[1]||m[2])!=='ABCDEFGH'[i]))return null;
  const options=matches.map((m,i)=>raw.slice(m.index+m[0].length,matches[i+1]?.index).trim());
  const stem=raw.slice(0,matches[0].index).trim();
  return stem&&options.every(Boolean)?{stem,options}:null;
 }
 function node(p,tag,text,cls){const x=document.createElement(tag);if(cls)x.className=cls;if(text)x.textContent=text;p.append(x);return x}
 function action(p,label,fn){const x=node(p,'button',label);x.type='button';x.onclick=fn;return x}
 function mount(box,{id,n,total,title,refresh,split=false,locked=false}){
  box.replaceChildren();
  const raw=get(id,n),mc=split&&choices(raw);
  const root=node(box,'div','','paper-text');
  const top=node(root,'div','','pt-top');
  node(top,'strong',title+' · Q'+n);
  if(raw){
   const body=node(root,'div',mc?mc.stem:raw,'pt-body');
   let size=1;
   for(const [name,d] of [['A−',-1],['A+',1]]){
    const b=action(top,name,()=>{size=Math.max(.85,Math.min(1.7,size+d*.15));body.style.fontSize=(size*1.18)+'rem'});
    b.setAttribute('aria-label',d<0?'Smaller question text':'Larger question text')
   }
  }else FreshReader.mount(root,id,n,top);
  if(temporary.has(id))node(root,'small','Storage unavailable, session only');
  if(locked||id.startsWith('step-'))return mc;
  const details=node(root,'details');
  node(details,'summary','Manage question text');
  node(details,'p','Use text you have permission to use. Saved in this browser only. Check equations and diagrams against the source.','pt-note');
  const tabs=node(details,'div','','pt-actions');
  const edit=node(details,'label'),label=node(edit,'span'),input=node(edit,'textarea');input.spellcheck=false;
  const file=node(details,'input');file.type='file';file.accept='.txt,.md,text/plain';file.setAttribute('aria-label','Load numbered text file');
  const msg=node(details,'p','','pt-note');msg.setAttribute('role','status');
  const row=node(details,'div','','pt-actions');
  let batch=false;
  function reset(multi){
   batch=multi;label.textContent=batch?'Start each question with Q1, Q2, etc. on a new line.':'Text for Q'+n;
   input.value=batch?'':raw;input.placeholder=batch?'Q1 First question…\nQ2 Next question…':'Paste the question here'+(split?' with A. and B. choices on separate lines.':'.');
   file.hidden=!batch;msg.textContent='';file.value='';one.setAttribute('aria-pressed',!batch);many.setAttribute('aria-pressed',batch);
   submit.textContent=batch?'Check and add paper':'Save question';
  }
  const one=action(tabs,'This question',()=>reset(false)),many=action(tabs,'Whole paper',()=>reset(true));
  const submit=action(row,'Save question',()=>{
   try{
    const rawInput=input.value.trim();if(!rawInput)throw Error('Enter question text first.');
    const data=batch?parse(rawInput,total):{[n]:rawInput};
    if(batch){
     const ns=Object.keys(data),existing=ns.filter(i=>get(id,i)).length;
     if(!confirm(title+' — add '+ns.map(i=>'Q'+i).join(', ')+'? '+existing+' existing entries will be replaced.'))return;
    }
    save(id,data);refresh();
   }catch(e){msg.textContent=e.message}
  });
  file.onchange=async()=>{const f=file.files[0];if(!f)return;try{if(f.size>2000000)throw Error('Choose a text file under 2 MB.');const value=await f.text();if(batch&&file.files[0]===f)input.value=value}catch(e){msg.textContent=e.message}};
  if(read(id)[n])action(row,'Remove local text',()=>{if(confirm('Remove your local text for Q'+n+'? Your answers are kept.')){save(id,{[n]:''});refresh()}});
  reset(false);return mc;
 }
 return {mount,parse,count,get,choices};
})();
