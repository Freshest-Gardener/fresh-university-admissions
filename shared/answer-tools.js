window.FreshWork=(()=>{
 const modes={g:'Cartesian',a:'Argand',p:'Polar',d:'Diagram',t:'Table'};
 function add(p,tag,s='',cls=''){const x=document.createElement(tag);x.textContent=s;x.className=cls;p.append(x);return x}
 function btn(p,s,fn){const b=add(p,'button',s);b.type='button';b.onclick=fn;return b}
 function has(a){return !!(a.working?.trim()||a.responses?.some(v=>v?.trim())||Object.values(a.sheets||{}).flat().some(b=>b.strokes.length||Object.values(b.cells||{}).some(v=>v.trim())))}
 function board(parent,b,locked,save){
  const wrap=add(parent,'div','','fw-board'),bar=add(wrap,'div','','fw-bar');
  const select=add(bar,'select');select.setAttribute('aria-label','Grid type');
  for(const [k,v] of Object.entries(modes))add(select,'option',v).value=k;
  select.value=b.mode;select.disabled=locked;
  select.onchange=()=>{b.mode=select.value;save();wrap.replaceChildren();board(wrap,b,locked,save)};
  if(b.mode==='t'){
   b.cells??={};b.rows??=4;b.cols??=3;
   const table=add(wrap,'div','','fw-table');
   function build(){
    table.replaceChildren();table.style.gridTemplateColumns='repeat('+b.cols+', minmax(70px,1fr))';
    for(let i=0;i<b.rows;i++)for(let j=0;j<b.cols;j++){
     const key=i+','+j,f=add(table,'input');f.value=b.cells[key]||'';f.readOnly=locked;
     f.setAttribute('aria-label','Row '+(i+1)+' column '+(j+1));f.oninput=()=>{b.cells[key]=f.value;save()}
    }
   }
   if(!locked)for(const [s,k] of [['Row','rows'],['Column','cols']])btn(bar,'+ '+s,()=>{b[k]++;build();save()});
   build();return
  }
  const canvas=add(wrap,'canvas'),g=canvas.getContext('2d'),controls=add(wrap,'div','','fw-bar');
  canvas.width=800;canvas.height=520;canvas.setAttribute('aria-label',modes[b.mode]+' sketch area');
  let tool='Pen',active=null,pointer,redo=[],ink='#1164c3';
  const X=()=>400/b.x,Y=()=>b.mode==='g'?260/b.y:X();
  const xy=([x,y])=>[400+x*X(),260-y*Y()];
  function line(x,y,u,v){g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.stroke()}
  function draw(){
   g.fillStyle='#fbfcff';g.fillRect(0,0,800,520);g.lineWidth=1.3;g.strokeStyle='#dbe4ed';
   if(b.mode!=='d'){
    if(b.mode==='p'){
     for(let i=1;i<11;i++){g.beginPath();g.arc(400,260,i*50,0,2*Math.PI);g.stroke()}
     for(let i=0;i<24;i++)line(400,260,400+500*Math.cos(i*Math.PI/12),260+500*Math.sin(i*Math.PI/12))
    }else{
     for(let i=0;i<800;i+=50)line(i,0,i,520);
     for(let i=-6;i<=6;i++)line(0,260+i*(b.mode==='g'?52:50),800,260+i*(b.mode==='g'?52:50));
    }
    g.strokeStyle='#52657c';g.fillStyle='#314459';g.lineWidth=2;line(0,260,800,260);line(400,0,400,520);g.font='19px sans-serif';
    g.fillText(b.mode==='a'?'Re':'x',765,249);g.fillText(b.mode==='a'?'Im':'y',410,23);
    for(let i=-3;i<=3;i++)if(i){
     g.fillText(String(+(i*b.x/4).toPrecision(4)),391+100*i,283);
     if(Math.abs(i)<3)g.fillText(String(+(i*(b.mode==='g'?b.y/5:b.x/8)).toPrecision(4)),410,266-i*(b.mode==='g'?52:50));
    }
   }
   g.lineCap='round';g.lineJoin='round';g.lineWidth=4;g.font='24px sans-serif';
   for(const [kind,color,pts,label] of active?[...b.strokes,active]:b.strokes){
    const [x,y]=xy(pts[0]),[u,v]=xy(pts[pts.length-1]);g.fillStyle=g.strokeStyle=color;g.beginPath();
    if(kind==='Label'){g.fillText(label,x,y);continue}
    if(kind==='Point'||kind==='Open'){g.arc(x,y,6,0,7);if(kind==='Open')g.fillStyle='white';g.fill()}
    else if(kind==='Circle'){const r=Math.hypot((x-u)/X(),(y-v)/Y());g.ellipse(x,y,r*X(),r*Y(),0,0,7)}
    else{g.moveTo(x,y);if(kind==='Pen'){for(const p of pts)g.lineTo(...xy(p))}else g.lineTo(u,v)}
    if(kind==='Dashed')g.setLineDash([12,9]);g.stroke();g.setLineDash([])
   }
  }
  draw();if(locked)return;
  const buttons=[];
  for(const t of ['Pen','Line','Dashed','Point','Open','Circle','Label']){
   const b1=btn(bar,t,()=>{tool=t;buttons.forEach(x=>x.setAttribute('aria-pressed',x===b1))});
   buttons.push(b1);b1.setAttribute('aria-pressed',tool===t)
  }
  const color=add(bar,'input');color.type='color';color.value=ink;color.setAttribute('aria-label','Ink colour');color.oninput=()=>ink=color.value;
  function at(e){
   const r=canvas.getBoundingClientRect();
   return [+(((e.clientX-r.left)*800/r.width-400)/X()).toPrecision(5),+((260-(e.clientY-r.top)*520/r.height)/Y()).toPrecision(5)]
  }
  canvas.style.touchAction='none';
  canvas.onpointerdown=e=>{
   if(e.button!==0||active)return;
   const label=tool==='Label'?prompt('Enter a label'):'';
   if(tool==='Label'&&!label)return;
   pointer=e.pointerId;canvas.setPointerCapture(pointer);active=[tool,ink,[at(e)],label];draw()
  };
  canvas.onpointermove=e=>{
   if(!active||pointer!==e.pointerId)return;
   if(tool==='Pen')active[2].push(at(e));else active[2][1]=at(e);draw()
  };
  canvas.onpointerup=e=>{
   if(!active||pointer!==e.pointerId)return;
   canvas.onpointermove(e);b.strokes.push(active);active=null;redo=[];draw();save()
  };
  canvas.onlostpointercapture=canvas.onpointercancel=()=>{active=null;draw()};
  btn(controls,'Undo',()=>{if(b.strokes.length)redo.push(b.strokes.pop());draw();save()});
  btn(controls,'Redo',()=>{if(redo.length)b.strokes.push(redo.pop());draw();save()});
  btn(controls,'Clear sketch',()=>{if(b.strokes.length&&confirm('Clear this sketch?')){redo=b.strokes.reverse();b.strokes=[];draw();save()}});
  if(b.mode!=='d')for(const k of b.mode==='g'?['x','y']:['x']){
   const label=add(controls,'label',k+' ± '),input=add(label,'input');input.type='number';input.min='0.001';input.step='any';input.value=b[k];
   input.onchange=()=>{if(+input.value>=.001&&+input.value<=1e6){b[k]=+input.value;draw();save()}input.value=b[k]}
  }
 }
 function mount(root,spec,a,locked,save,tmua=false){
  root.replaceChildren();const [,labels,codes]=spec;
  a.responses??=[];a.sheets??={};
  labels.split(',').forEach((label,i)=>{
   const part=add(root,'section','','fw-part'),name=tmua?'Working · optional':label==='Start'?'Opening task':label==='Working'?'Written answer':'Part ('+label.replace(' ',') (')+')';
   const head=add(part,'div','','fw-bar');add(head,'strong',name);
   const boards=add(part,'div'),code=codes[i]||'-',list=a.sheets[i]??=[];
   const init=mode=>({mode,x:4,y:10,strokes:[]});
   if(!list.length&&code!=='-')for(let j=0;j<(code===code.toUpperCase()?2:1);j++)list.push(init(code.toLowerCase()));
   if(!locked)btn(head,'+ Sketch or table',()=>{const b=init('g');list.push(b);board(boards,b,false,save);save()});
   list.forEach(b=>board(boards,b,locked,save));
   const ta=add(part,'textarea');ta.value=(i?a.responses[i]:a.working)||'';ta.readOnly=locked;
   ta.setAttribute('aria-label',name);ta.placeholder=tmua?'Notes for this question…':'Show your reasoning and final answer…';
   ta.rows=tmua?2:5;ta.oninput=()=>{if(i)a.responses[i]=ta.value;else a.working=ta.value;save()}
  })
 }
 return {mount,has}
})();
