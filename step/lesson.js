// The board index stores page positions only. Read each calculation directly
// from the same public source as the marking room, preserving stacked maths.
const Desk=(()=>{
 let owner,doc,task,cache=new Map(),failed=false,request=0;
 const message=()=>document.querySelector('#working-status');
 function open(p){
  if(owner===p)return;
  request++;owner=p;failed=false;cache.clear();task?.destroy().catch(()=>{});task=doc=null;
  message().textContent='';$('#zoomWork').hidden=true;
 }
 async function documentFor(p){
  const base='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/4.10.38/';
  const link=p.resources.find(([label])=>label===(p.year===2020?'Worked solutions':p.year>=2022&&p.year<=2024?'Report & mark scheme':'Official mark scheme'));
  if(!link)throw Error('Missing source');
  const [pdf,r]=await Promise.all([import(base+'pdf.min.mjs'),fetch(link[1],{credentials:'omit',signal:AbortSignal.timeout(40000)})]);
  pdf.GlobalWorkerOptions.workerSrc=base+'pdf.worker.min.mjs';
  if(!r.ok)throw Error('Source unavailable');
  const data=await r.arrayBuffer();if(owner!==p)throw Error('Changed paper');
  task=pdf.getDocument({data,isEvalSupported:false,standardFontDataUrl:base+'standard_fonts/'});
  return task.promise
 }
 function page(n){
  if(cache.has(n))return cache.get(n);
  const source=owner;
  const result=(async()=>{
   const file=await(doc??=documentFor(source));
   const pg=await file.getPage(n),viewport=pg.getViewport({scale:2}),sheet=el('canvas');
   sheet.width=Math.ceil(viewport.width);sheet.height=Math.ceil(viewport.height);
   await pg.render({canvasContext:sheet.getContext('2d'),viewport}).promise;
   return sheet
  })();
  if(cache.size>=4)cache.delete(cache.keys().next().value);
  cache.set(n,result);return result
 }
 async function show(f){
  const token=++request;$('#zoomWork').hidden=true;
  if(!f.panel){if(!failed)message().textContent='';return}
  if(f.image)return display(f);
  if(failed)return;
  message().textContent='Loading the worked calculation…';
  const [num,l,t,r,b]=f.panel;
  try{
   const sheet=await page(num);if(token!==request)return;
   const crop=el('canvas');crop.width=(r-l)*2;crop.height=(b-t)*2;
   crop.getContext('2d').drawImage(sheet,-2*l,-2*t);
   for(const old of frames)if(old.image&&Math.abs(old.at-f.at)>80000)delete old.image;
   f.image=crop;display(f);if(virtual)Studio.paint(canvas,f,clock/650);
  }catch(e){if(token===request){
   failed=true;message().textContent='Calculation unavailable. Pip’s explanation still plays. ';
   const retry=el('button','Retry working');retry.onclick=()=>{failed=false;doc=null;cache.clear();show(frames[current])};message().append(retry)
  }}
 }
 function display(f){
  message().textContent=(owner.year===2020?'Worked solutions':'Mark scheme')+' · p. '+f.panel[0]+' · '+f.panelName;
  const btn=$('#zoomWork');btn.hidden=false;
  btn.onclick=()=>{play(false);$('#detail').replaceChildren(f.image);$('#enlarge').showModal()}
 }
 return {open,show}
})();

const Talk=(()=>{
 let engine,ctx,source,job=0,timer,preload,broken=false,loading=false;
 const status=()=>$('#voice-status');
 const mode=()=>$('#reader').value;
 const busy=new Map();
 function reset(){
  job++;clearTimeout(timer);if(source){source.onended=null;source.stop();source=null}
  if(activeSpeech)sayEngine?.cancel();activeSpeech=null;held=false
 }
 function warm(){
  if(!voice||mode()!=='neural'||broken)return;
  try{ctx??=new AudioContext();ctx.resume().catch(()=>{})}catch{broken=true}
 }
 const recentAudio=new Map();
 function clip(text){
  if(recentAudio.has(text))return recentAudio.get(text);
  const pending=synthesise(text);
  recentAudio.set(text,pending);
  if(recentAudio.size>10)recentAudio.delete(recentAudio.keys().next().value);
  pending.catch(()=>{if(recentAudio.get(text)===pending)recentAudio.delete(text)});
  return pending
 }
 function synthesise(text){
  if(!engine){
   engine=new Worker('tutor-worker.js?v=044',{type:'module'});
   engine.onmessage=({data})=>{
    const slot=busy.get(data.key);if(!slot)return;busy.delete(data.key);
    if(data.error)slot.reject(Error(data.error));else slot.resolve(data)
   };
   engine.onerror=()=>{for(const s of busy.values())s.reject(Error('Speech worker unavailable'));busy.clear()}
  }
  const key=++clip.id;
  return new Promise((resolve,reject)=>{busy.set(key,{resolve,reject});engine.postMessage({key,text})})
 }
 clip.id=0;
 function finish(id){
  if(id!==job)return;
  clearTimeout(timer);source=null;activeSpeech=null;if(held&&playing){held=false;resume()}
 }
 function device(id,f){
  if(id!==job)return;
  const fail=()=>{if(job===id){status().textContent='Speech unavailable · Try another voice or follow the captions';finish(id)}};
  if(!sayEngine||!window.SpeechSynthesisUtterance||!f.words.trim())return fail();
  const voices=sayEngine.getVoices().filter(x=>/^en/i.test(x.lang));
  const score=x=>5*Number(x.localService)+4*Number(/Samantha|Serena|Sonia|Karen|Ava|Google UK English Female|Victoria|Moira|Aria|Libby|Hazel/i.test(x.name))+2*Number(/natural|premium|enhanced/i.test(x.name))+Number(x.lang==='en-GB');
  const v=voices.find(x=>x.voiceURI===mode())||voices.sort((a,b)=>score(b)-score(a))[0];
  const chunks=f.words.split(/(?<=[.!?])\s+(?=[A-Z])/).filter(Boolean)||[f.words];
  let current=0;
  function speak(){
   if(id!==job)return;
   const u=new SpeechSynthesisUtterance(chunks[current++].trim());
   if(v)u.voice=v;
   u.lang=v?.lang||'en-GB';u.rate=rate*.98;
   const prefix=mode()==='neural'?(broken?'Neural unavailable · ':'Neural warming up · '):'';
   status().textContent=prefix+(v?.name||'Device voice');
   const stop=()=>{if(id===job){u.onend=u.onerror=u.onstart=null;sayEngine.cancel();fail()}};
   clearTimeout(timer);timer=setTimeout(stop,3000);
   u.onstart=()=>{if(id===job){clearTimeout(timer);timer=setTimeout(stop,Math.max(8000,u.text.length*165/rate+3000))}};
   u.onend=()=>{if(id===job){if(current<chunks.length)speak();else finish(id)}};
   u.onerror=fail;
   try{sayEngine.resume?.();sayEngine.speak(u)}catch{fail()}
  }
  speak()
 }
 function prepare(f){
  if(!f||loading||broken||mode()!=='neural')return;
  loading=true;
  const limit=setTimeout(()=>{broken=true;engine?.terminate();engine=null;for(const s of busy.values())s.reject(Error('Slow voice'));busy.clear()},45000);
  Promise.resolve().then(()=>clip(f.words)).then(audio=>{preload={f,audio}}).catch(()=>{broken=true}).finally(()=>{clearTimeout(limit);loading=false})
 }
 function start(){
  reset();if(!voice||!playing)return;
  const f=frames[current],id=job;activeSpeech=true;
  if(mode()!=='neural'||broken)return device(id,f);
  warm();
  const data=preload?.f===f?preload.audio:null;
  if(!data||ctx?.state!=='running'){
   device(id,f);
   try{prepare(frames[current+1]||f)}catch{broken=true;loading=false}
   return
  }
  try{
   const buffer=ctx.createBuffer(1,data.samples.length,data.rate);buffer.copyToChannel(data.samples,0);
   source=ctx.createBufferSource();source.buffer=buffer;source.playbackRate.value=rate;source.connect(ctx.destination);
   source.onended=()=>finish(id);source.start();status().textContent='Pip · Neural English';
   timer=setTimeout(()=>finish(id),buffer.duration*1000/.75+2000);
  }catch{broken=true;return device(id,f)}
  prepare(frames[current+1])
 }
 function init(){
  const picker=$('#reader');
  function choices(){
   const value=picker.value;
   picker.replaceChildren(new Option('Pip · Instant','auto'),new Option('Pip · Neural (optional)','neural'));
   for(const x of sayEngine?.getVoices()||[])if(/^en/i.test(x.lang))picker.add(new Option(x.name,x.voiceURI));
   picker.value=[...picker.options].some(x=>x.value===value)?value:'auto'
  }
  choices();sayEngine?.addEventListener('voiceschanged',choices);
  picker.onchange=()=>{
   broken=false;voice=true;voiceLabel();warm();status().textContent=mode()==='neural'?'First use downloads about 115 MB.':'Device narration selected';
   if(playing){resume();start()}
  }
 }
 return {init,warm,reset,start,speed:()=>{if(source)source.playbackRate.value=rate}}
})();

function readMath(line){
 line=line.replace(/([a-zA-Z])[′']{3}/g,'$1 triple prime ').replace(/([a-zA-Z])[′']{2}/g,'$1 double prime ')
 .replace(/\b([xyzt])([xyzt])\b/g,'$1 times $2').replace(/([0-9])([xyzt])([xyzt])\b/g,'$1 $2 times $3')
 .replace(/\b(\d+)\s*([a-z])(?=\b)/g,'$1 $2')
 .replace(/(^|[ =,(])-(?=[0-9a-z(])/g,'$1 negative ')
 
 .replace(/\bchoose\(\(?(\w+)\)?,\s*\(?(\w+)\)?\)/g,'$1 choose $2')
 .replace(/\b(?:arctan|arcsin|arccos)\b/g,w=>'inverse '+({arctan:'tangent',arcsin:'sine',arccos:'cosine'})[w])
 .replace(/\bMVT\b/g,'mean value theorem').replace(/\bRHS\b/g,'right hand side').replace(/\bLHS\b/g,'left hand side')
 .replace(/\bAdd \+C/g,'. Include a constant of integration')
 .replace(/\b(\d+)\s*°/g,'$1 degrees ').replace(/√\[3\]/g,' cube root of ')
 .replace(/\b([a-zA-Z])\s*\^\s*\(([^()]+)\)/g,'$1 to the power of $2, ')
 .replace(/\b(d[²³])([a-z])\/d([a-z])[²³]/g,(_,d,y,x)=>(d==='d²'?'second':'third')+' derivative of '+y+' with respect to '+x+' ')
 .replace(/\b([fgh])([′']{0,2})\(([a-z0-9]+)\)/g,(_,f,p,x)=>f+['',' prime',' double prime'][p.length]+' of '+x+' ')
 .replace(/\b([A-Z])([A-Z])′/g,'$1 $2 prime ').replace(/\b([A-Z])′/g,'$1 prime ')
 .replace(/\b([A-Z])([A-Z])\b(?![a-z])/g,'$1 $2')
 .replace(/\b(abs|sqrt)\(/g,(_,s)=>s==='abs'?' absolute value of (':' square root of (')
 .replace(/\b([A-Za-z])([₀-₉])/g,(_,v,i)=>v+' sub '+(i.charCodeAt(0)-8320)+' ')
 .replace(/\bC\((\w+),(\w+)\)/g,'$1 choose $2').replace(/\b([0-9]+)π/g,'$1 pi ')
 .replace(/\b1\/2\b/g,'one half').replace(/\b1\/3\b/g,'one third').replace(/\b2\/3\b/g,'two thirds')
 .replace(/∴/g,' therefore ').replace(/⇒/g,' which gives ').replace(/⇔/g,' if and only if ').replace(/∝/g,' is proportional to ')
 .replace(/([0-9])(?=\()/g,'$1 times ').replace(/\)\s*\(/g,') times (')
 .replace(/\barctan\b/g,' inverse tangent ').replace(/\barcsin\b/g,' inverse sine ').replace(/\barccos\b/g,' inverse cosine ')
 .replace(/\bdy\/dx\b/g,' d y by d x ').replace(/\bdx\b/g,' d x ').replace(/\bdy\b/g,' d y ')
 .replace(/\b([A-Za-z])′′/g,'$1 double prime ').replace(/(\d|[xyz])(?=sin\b|cos\b|tan\b|ln\b)/g,'$1 times ')
 .replace(/\b(\d+)!/g,'$1 factorial ').replace(/([A-Za-z0-9²³)])-(?=[0-9(])/g,'$1 minus ')
 .replace(/ln\|([^|]+)\|/g,'natural log of the absolute value of $1, ').replace(/\|([^|]+)\|/g,' absolute value of $1, ')
 .replace(/(\d+)\/(\d+)(?!\d)/g,'$1 over $2').replace(/([a-zA-Z])\^(?!\()(\d+)/g,'$1 to the power of $2 ')
 .replace(/(\d)([a-zA-Z])\b/g,'$1 $2').replace(/(\d)([αβγθλ])/g,'$1 $2').replace(/([A-Za-z])−/g,'$1 minus ')
 .replace(/(\d)−/g,'$1 minus ').replace(/\beˣ/g,'e to the x').replace(/\b([a-zA-Z])!\s*(?=[=+\/,.)])/g,'$1 factorial ')
 .replace(/∫/g,' integral of ').replace(/√/g,' square root of ').replace(/∂/g,' partial ').replace(/∠/g,' angle ').replace(/⅔/g,' two thirds ').replace(/≡/g,' is identical to ');
 const symbols={'⁰':'0','¹':'1','²':'2','³':'3','⁴':'4','⁵':'5','⁶':'6','⁷':'7','⁸':'8','⁹':'9','⁻':' minus ','ˣ':' x ','ⁿ':' n ','ᵏ':' k ','ᵗ':' t ','ʳ':' r '};
 return speakable(line.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻ˣⁿᵏᵗʳ]+/g,m=>m==='²'||m==='³'?m:' to the power of '+[...m].map(c=>symbols[c]).join('')+' ')
 .replace(/([A-Za-z])″/g,'$1 double prime ').replace(/([A-Za-z])'(?![A-Za-z])/g,'$1 prime ')
 .replace(/\bln\b/g,' natural log ').replace(/\bcos\b/g,' cosine ').replace(/\bsin\b/g,' sine ').replace(/\btan\b/g,' tangent ')
 .replace(/([A-Za-z])\(/g,'$1 (').replace(/(\d)-(?=\d)/g,'$1 minus ').replace(/°/g,' degrees ').replaceAll('→',' tends to ')
 .replace(/[αβγδθφωμλΣ∑ℤπ±≤≥≠∞∫√₀₁₂₃₄₅₆₇₈₉ₙ∣∈∩∪·÷×≈¾⅓]/g,c=>' '+({'γ':'gamma','δ':'delta','φ':'phi','ω':'omega','μ':'mu','∑':'sum of','ℤ':'integers','±':'plus or minus','₀':'zero','₁':'one','₂':'two','₃':'three','₄':'four','₅':'five','₆':'six','₇':'seven','₈':'eight','₉':'nine','ₙ':'n','∣':'given','∈':'belongs to','∩':'intersection','∪':'union','·':'times','≈':'approximately','¾':'three quarters','⅓':'one third'}[c]||c)+' '))
 .replaceAll('/',' over ').replaceAll('_',' sub ').replaceAll('|',' ').replace(/\s+/g,' ').trim()
}
