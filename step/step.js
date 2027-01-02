const $=s=>document.querySelector(s);
const art=$('#art'),ctx=art.getContext('2d');
art.width=960;art.height=460;
function draw(t){
 ctx.clearRect(0,0,960,460);
 for(let i=0;i<56;i++){
  ctx.beginPath();ctx.strokeStyle=i%4?'#ffc98165':'#ffefd9b0';ctx.lineWidth=1.4;
  for(let j=0;j<=260;j++){
   const a=j*Math.PI/130,b=i*Math.PI/28+t*.00028;
   const r=162+64*Math.cos(3*a+b),x=r*Math.cos(2*a),z=r*Math.sin(2*a);
   ctx.lineTo(496+1.62*x,230+.55*z+76*Math.sin(3*a+b)+x*.21)
  }ctx.stroke()
 }
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)requestAnimationFrame(draw)
}
draw(0);
const state={};let saved=true;
for(let i=0;i<problems.length;i++){
 state[i]={};
 try{Object.assign(state[i],JSON.parse(localStorage.getItem('fresh.step.v1.'+i)))}catch{saved=false}
}
function persist(i){
 try{localStorage.setItem('fresh.step.v1.'+i,JSON.stringify(state[i]));saved=true}catch{saved=false}
 $('#save').textContent=saved?'Saved in this browser':'Storage unavailable. Copy your work before leaving.'
}
function chart(i){
 const el=$('#plot'),c=el.getContext('2d'),val=Number($('#param').value);
 $('#value').textContent=(i?'k':'a')+' = '+val.toFixed(2);
 c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,900,490);
 c.translate(450,245);c.scale(1,-1);
 function line(pts,col,width=1){c.strokeStyle=col;c.lineWidth=width;c.beginPath();for(const [x,y] of pts)c.lineTo(x,y);c.stroke()}
 let X=i?133:158,Y=i?133:52;
 for(let n=-5;n<=5;n++){
  line([[n*X,-245],[n*X,245]],n?'#233146':'#9cacc1');
  line([[-450,n*Y],[450,n*Y]],n?'#233146':'#9cacc1')
 }
 function circle(x,y,r,color,fill=false){c.beginPath();c.arc(x*X,y*Y,r*X,0,2*Math.PI);c.lineWidth=4;c.strokeStyle=c.fillStyle=color;if(fill)c.fill();else c.stroke()}
 if(!i){
  line(Array.from({length:601},(_,n)=>{const x=n/100-3;return [x*X,(x*x*x-3*x+val)*Y]}),'#ffce80',4);
  for(let x of [-1,1])circle(x,val-2*x,.043,'#91ffda',true)
 }else{
  circle(0,0,1,'#91ffda');
  if(val===1)line([[0,-245],[0,245]],'#ffce80',4);
  else circle((1+val*val)/(1-val*val),0,2*val/Math.abs(1-val*val),'#ffce80');
  for(const sign of [-1,1])circle((1-val*val)/(1+val*val),sign*2*val/(1+val*val),.048,'white',true)
 }
 c.scale(1,-1);c.fillStyle='#d6e4ee';c.font='22px system-ui';
 c.fillText('1',X-6,26);c.fillText('1',-23,-Y+7);c.fillText(i?'Re':'x',406,-12);c.fillText(i?'Im':'y',12,-210)
}
function pick(i){location.hash='p'+(i+1)}
function show(){
 let i=problems.findIndex((_,k)=>location.hash==='#p'+(k+1));if(i<0)i=0;
 const [paper,topic,title,q,hints,steps]=problems[i];
 const ids=problems.map((p,k)=>p[0]===paper?k:-1).filter(k=>k>=0),s=state[i];
 $('#two').onclick=()=>pick(0);$('#three').onclick=()=>pick(4);
 $('#two').setAttribute('aria-pressed',paper===2);$('#three').setAttribute('aria-pressed',paper===3);
 function list(){
  $('#count').textContent=ids.filter(k=>state[k].done).length+' of '+ids.length+' marked solved';
  $('aside').replaceChildren();
  for(let k of ids){
   const b=document.createElement('button');b.className=k===i?'active':'';
   if(k===i)b.setAttribute('aria-current','true');
   b.innerHTML='<small>'+problems[k][1]+(state[k].done?' · ✓ Solved':state[k].retry?' · Revisit':'')+'</small>'+problems[k][2];
   b.onclick=()=>pick(k);$('aside').append(b);
   if(k===i)$('aside').scrollLeft=b.offsetLeft-$('aside').offsetLeft
  }
 }
 list();
 const visual=i===0||i===4;
 $('article').innerHTML='<div class="tag">STEP '+paper+' · '+topic+'</div><h2>'+title+'</h2><p id="question" style="white-space:pre-line"></p>'+
 (visual?'<details><summary>Explore the graph</summary><canvas id="plot" width="900" height="490" role="img" aria-label="'+(i?'Complex locus and unit circle':'Cubic and turning points')+'"></canvas><label class="row"><input id="param" type="range" min="'+(i ? .2 : -3)+'" max="3" step=".05" value="'+(i ? .55 : .5)+'"><output id="value"></output></label><small>'+(i?'The unit circle is mint. Watch the gold locus as k passes through 1.':'Watch the two mint turning points as you move a.')+'</small></details>':'')+
 '<label>Your working<textarea placeholder="Write your argument here or record the key steps from your paper…"></textarea></label><small id="save"></small>'+
 hints.map((_,j)=>'<details><summary>Hint '+(j+1)+'</summary><p class="hint"></p></details>').join('')+
 '<a href="videos.html?exercise=original-'+(i+1)+'">Watch Professor Pip →</a><details><summary>Worked solution</summary><ol></ol></details><div class="row"><button id="done"></button><button id="retry"></button><button id="status" class="primary">Next problem →</button></div>';
 $('#question').textContent=q;
 const lessons=['c1-4-6','c2-5-4','cm-1-1','pr-2-1','cx-1-1','c2-1-2','cm-1-2','pr-3-3','c2-5-2','c2-1-2','cm-1-2','pr-2-1','la-2-1','cx-1-1','de-1-1','pr-3-3'];
 const beyond=document.createElement('a');beyond.href='https://gisfresh.me/beyond/#'+lessons[i];beyond.target='_blank';beyond.rel='noopener';beyond.textContent='Explore the underlying technique in Fresh Beyond ↗';const topics=['calculus','sequences','motion','probability','complex','integrals','energy','statistics','sequences','integrals','energy','probability','matrices','complex','de','statistics'];const practice=document.createElement('a');practice.href='topics.html#'+topics[i];practice.textContent='More practice on this STEP topic →';practice.style.display='block';practice.style.margin='14px 0';$('article').append(practice,beyond);
 document.querySelectorAll('.hint').forEach((p,j)=>p.textContent=hints[j]);
 for(const step of steps){const li=document.createElement('li');li.textContent=step;$('ol').append(li)}
 if(visual){$('#param').oninput=()=>chart(i);chart(i)}
 $('textarea').value=s.draft||'';$('textarea').oninput=e=>{s.draft=e.target.value;persist(i)};
 $('#save').textContent=saved?'Drafts save automatically in this browser.':'Storage unavailable. Copy your work before leaving.';
 function flags(){
  $('#done').textContent=s.done?'✓ Solved':'Mark solved';$('#retry').textContent=s.retry?'✓ Revisit':'Revisit later';
  $('#done').setAttribute('aria-pressed',!!s.done);$('#retry').setAttribute('aria-pressed',!!s.retry)
 }
 flags();
 for(const key of ['done','retry'])$('#'+key).onclick=()=>{s[key]=!s[key];s[key==='done'?'retry':'done']=false;persist(i);list();flags()};
 $('#status').onclick=()=>pick(ids[(ids.indexOf(i)+1)%ids.length])
}
window.addEventListener('hashchange',()=>{show();$('nav').scrollIntoView()});show();if(/^#p\d+$/.test(location.hash))requestAnimationFrame(()=>$('nav').scrollIntoView());
