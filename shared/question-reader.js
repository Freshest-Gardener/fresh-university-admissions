// Fetch one public source at a time. Only coordinates and tool metadata live on Fresh.
window.FreshReader=(()=>{
 const cdn='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/4.10.38/';
 let library,current,documentTask;
 const local=new Map();
 function source(id){
  if(id.startsWith('step-'))return 'https://pmt.physicsandmathstutor.com/download/Admissions/STEP/Papers/'+id.slice(5).replace('-','%20STEP%20')+'.pdf';
  if(!/^tmua-(2016|2023)/.test(id))return 'https://pmt.physicsandmathstutor.com/download/Admissions/TMUA/Papers/TMUA%20'+encodeURIComponent(id.slice(5))+'.pdf';
 }
 function available(id){return !!source(id)||local.has(id)}
 async function book(id){
  if(current!==id||!documentTask){
   if(documentTask)documentTask.then(old=>old.destroy()).catch(()=>{});
   current=id;
   documentTask=(async()=>{
    const pdf=await (library??=import(cdn+'pdf.min.mjs').catch(e=>{library=null;throw e}));
    pdf.GlobalWorkerOptions.workerSrc=cdn+'pdf.worker.min.mjs';
    const bytes=local.has(id)?await local.get(id).arrayBuffer():await fetch(source(id),{credentials:'omit',signal:AbortSignal.timeout(25000)}).then(r=>{if(!r.ok)throw Error();return r.arrayBuffer()});
    const doc=await pdf.getDocument({data:bytes,isEvalSupported:false,standardFontDataUrl:cdn+'standard_fonts/'}).promise;
    if((local.has(id)&&/^tmua-(2016|2023)/.test(id)&&doc.numPages!==(id.includes('2023')?24:id.endsWith('1')?16:20))||doc.numPages<Math.max(...FreshParts[id].map(a=>a[3])))throw Error('Check the paper and edition.');
    return doc
   })();
   documentTask.catch(()=>{if(current===id)documentTask=null});
  }
  return documentTask
 }
 // Preserve mathematical baselines and embedded fonts. Browser text nodes carry
 // the glyphs, while rules, figures and other non-text paths use a separate layer.
 async function question(id,n,box){
  const [,,,number,top,end]=FreshParts[id][n-1],page=await (await book(id)).getPage(number);
  return renderPage(page,box,'Question '+n,top,end,40,35)
 }
 async function renderPage(page,box,label,top=0,end=page.getViewport({scale:1}).height,left=0,right=0){
  const scale=2, viewport=page.getViewport({scale}),width=viewport.width/scale-left-right;
  const c=document.createElement('canvas'),ctx=c.getContext('2d',{willReadFrequently:true});
  c.width=Math.ceil(width*scale);c.height=(end-top)*scale;
  const ns='http://www.w3.org/2000/svg',make=t=>document.createElementNS(ns,t),svg=make('svg');
  const text=await page.getTextContent();
  const layer=document.createElement('div');layer.className='fresh-words';
  svg.setAttribute('aria-hidden','true');
  let count=0,last;
  const fallback=ctx.fillText.bind(ctx);
  ctx.fillText=(s,x,y)=>{
   const m=ctx.getTransform().translate(x,y);
   if(m.f<0||m.f>c.height||m.e<0||m.e>c.width)return;
   if(m.b||m.c||m.d<=0||!s.trim())return fallback(s,x,y);
   const size=parseFloat(ctx.font.match(/[\d.]+(?=px)/)?.[0])||12;
   const w=ctx.measureText(s).width*m.a,family=ctx.font;
   if(!last||Math.abs(m.f-last.y)>.4||Math.abs(m.e-last.end)>size*m.a*.45||last.font!==family||last.size!==size*m.d){
    const t=make('text');t.setAttribute('x',m.e);t.setAttribute('y',m.f);
    t.style.font=family;
    t.style.fontSize=size*m.d+'px';t.style.whiteSpace='pre';t.setAttribute('lengthAdjust','spacingAndGlyphs');
    svg.append(t);last={t,x:m.e,y:m.f,end:m.e,font:family,size:size*m.d};
   }
   last.t.textContent+=(m.e-last.end>size*m.a*.18?' ':'')+s;
   last.end=m.e+w;last.t.setAttribute('textLength',Math.max(.1,last.end-last.x));count++
  };
  await page.render({canvasContext:ctx,viewport,transform:[1,0,0,1,-left*scale,-top*scale]}).promise;
  if(!count&&left)throw Error('Text unavailable');
  const pixels=ctx.getImageData(0,0,c.width,c.height).data;
  let bottom=0;
  for(let i=pixels.length-4;i>=0;i-=4)if(pixels[i]<190){bottom=Math.floor(i/4/c.width)+1;break}
  for(const t of svg.children)bottom=Math.max(bottom,+t.getAttribute('y')+parseFloat(t.style.fontSize)*.35);
  const h=Math.min(c.height,Math.ceil(bottom+12));
  svg.setAttribute('viewBox','0 0 '+c.width+' '+h);
  svg.setAttribute('aria-label',label);
  const paper=document.createElement('div');paper.className='fresh-extract';
  paper.style.aspectRatio=c.width+'/'+h;c.style.height=(100*c.height/h)+'%';
  c.setAttribute('aria-hidden','true');for(const item of text.items){
   if(!item.str?.trim())continue;
   const [a,b,,,x,y]=item.transform,baseline=viewport.height/scale-y-top;
   if(baseline<0||baseline>h/scale||x<left)continue;
   const size=Math.hypot(a,b),span=document.createElement('span');
   span.textContent=item.str+' ';
   span.style.left=(x-left)/width*100+'%';
   span.style.top=(baseline-size*.85)*scale/h*100+'%';
   span.style.fontSize=size/width*100+'cqw';
   span.style.width=item.width/width*100+'%';
   layer.append(span)
  }
  paper.append(c,svg,layer);box.replaceChildren(paper)
 }
 function mount(host,id,n,top){
  const box=document.createElement('div');box.className='fresh-prompt';host.append(box);
  const controls=document.createElement('div');controls.className='pt-actions';host.append(controls);
  function button(parent,s,fn){const b=document.createElement('button');b.type='button';b.textContent=s;b.onclick=fn;parent.append(b)}
  async function draw(){
   controls.replaceChildren();box.textContent='Loading question '+n+'…';
   try{
    if(!available(id))throw Error();
    await question(id,n,box);
    let z=100;
    for(const [label,d] of [['A−',-20],['A+',20]])button(top,label,()=>{z=Math.max(100,Math.min(240,z+d));box.firstChild.style.width=z+'%'});
    controls.textContent='© UCLES · '+(local.has(id)?'Your copy':'Source via PMT');
   }catch(e){
    if(local.has(id)){local.delete(id);current=null;box.textContent='Could not read this edition. Check the year, paper number and page count.'}
    else box.textContent=source(id)?'Question text could not load. Check your connection or use your own copy.':'This publisher blocks direct reading. Choose your copy once for this session to display each question here.';
    if(source(id))button(controls,'Retry',draw);
    const input=document.createElement('input');input.type='file';input.accept='application/pdf';input.hidden=true;
    controls.append(input);button(controls,'Read my copy',()=>input.click());
    input.onchange=()=>{const f=input.files[0];if(!f)return;local.set(id,f);current=null;draw()};
   }
  }
  draw()
 }
 return {mount,available,question,renderPage}
})();
