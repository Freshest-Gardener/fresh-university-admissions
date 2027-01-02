'use strict';
const $=s=>document.querySelector(s),el=(tag,text)=>{let node=document.createElement(tag);if(text!==undefined)node.textContent=text;return node};
const v=$('video'),canvas=$('canvas'),group=$('#group'),lesson=$('#lesson'),seek=$('#seek'),params=new URLSearchParams(location.search);
const stamp=sec=>(sec>=3600?Math.floor(sec/3600)+':'+String(Math.floor(sec/60)%60).padStart(2,'0'):Math.floor(sec/60))+':'+String(Math.floor(sec)%60).padStart(2,'0');
const sayEngine=window.speechSynthesis;
let practice=false,frames=[],chapters=[],serial=0,current=-1,url='',ready=false,voice=true,playing=false,clock=0,rate=1,virtual=false,baseTime=0,activeSpeech,held=false;
function plain(s){
 const alias={sim:'∼',mid:' | ',pmod:' mod ',equiv:'≡',perp:'⊥',cap:'∩',cup:'∪',nabla:'∇',subset:'⊂',parallel:'∥',angle:'∠',forall:'∀',exists:'∃',displaystyle:'',vert:'|',prod:'∏',setminus:' except ',mapsto:'↦',limits:'',cdot:'·',dots:'…',ldots:'…',dotsb:'…',langle:'⟨',rangle:'⟩',iff:'⇔',omega:'ω',Omega:'Ω',phi:'φ',gamma:'γ',Delta:'Δ',epsilon:'ε',cdots:'…',lvert:'|',rvert:'|',le:'≤',ge:'≥',ne:'≠',implies:'⇒',Rightarrow:'⇒',approx:'≈',lfloor:'⌊',rfloor:'⌋',pi:'π',theta:'θ',alpha:'α',beta:'β',infty:'∞',int:'∫',sum:'Σ',to:'→',leq:'≤',geq:'≥',neq:'≠',cdot:'·',times:'×',pm:'±',lambda:'λ',mu:'μ',sigma:'σ',delta:'δ',partial:'∂',in:'∈',left:'',right:'',big:'',bigg:'',quad:' ',qquad:' ',ldots:'…',dots:'…',circ:'°',sqrt:'√',ln:'ln ',sin:'sin ',cos:'cos ',tan:'tan ',arctan:'arctan '};
 return s.split('$').map((z,i)=>{
 if(!(i%2))return z;
 z=z.replace(/\\begin\{[^}]+\}(.+?)\\end\{[^}]+\}/g,(_,a)=>'['+a.replace(/\\\\/g,'] [').replaceAll('&',', ')+']');
 let pos=0;
 function atom(){
  const ch=z[pos++];
  if(ch==='{'){let t='';while(pos<z.length&&z[pos]!=='}')t+=atom();pos++;return '('+t+')'}
  if(ch!=='\\')return ch||'';
  const name=z.slice(pos).match(/^[A-Za-z]+/)?.[0];
  if(!name){pos++;return ' '}
  pos+=name.length;
  const arg=()=>{while(z[pos]===' ')pos++;return atom()};
  if(/^[dt]?frac$/.test(name))return arg()+'/'+arg();
  if(name==='binom')return 'choose('+arg()+', '+arg()+')';
  if(name==='sqrt')return '√'+arg();
  if(/^(mathcal|text|mathrm|mathbb|mathbf|operatorname)$/.test(name))return arg().replace(/^\((.*)\)$/,'$1');
  if(/^([bB]ig[g]?[lr]?|left|right)$/.test(name))return '';
  return alias[name]??name+' '
 }
 let out='';while(pos<z.length)out+=atom();
 return out.replace(/\^2\b/g,'²').replace(/\^3\b/g,'³')
 }).join('').replace(/\\/g,'').replace(/\s+/g,' ').trim()
}
// Keep the technique tied to the solution. More specific clues take priority.
function coaching(p){
 const result=p.solution.join(' ');
 const clues=[
 [/u=y²|v=y²/i,'The product yy′ hides a square. Replacing y² by u turns 2yy′ into u′. After solving for u, check the signs and where u is nonnegative.'],
 [/integrating factor/i,'For y′+P(x)y=Q(x), choose a multiplier M with M′=PM. Then the left side is exactly (My)′, so one integration recovers My.'],
 [/characteristic (root|equation)|repeated root/i,'Test an exponential trial solution. Differentiating it multiplies it by a constant, turning the differential equation into an algebraic one. A repeated root needs an extra factor of x.'],
 [/telescop/i,'Write out the first three terms and the final two. Cross out a term only when its opposite occurs. Track the boundary terms before taking any limit.'],
 [/squeeze|sandwich/i,'Look for simpler lower and upper bounds that have the same limit. A bound on the absolute error can give both at once.'],
 [/ratio test/i,'Divide the absolute value of the next term by the current one. A limit below one gives convergence by comparison with a geometric series. A limit of one needs another test.'],
 [/root of unity|roots of unity/i,'Think of equally spaced points on the unit circle. Multiplying by one step rotates the entire set. A geometric sum reveals which powers survive.'],
 [/de moivre|polar form|taking moduli/i,'Write a nonzero complex number as a radius and an angle. Products multiply radii and add angles. Include full turns before dividing an angle, and check zero separately.'],
 [/heron/i,'Three side lengths determine area without a height. With semiperimeter s, square the area to get s(s−a)(s−b)(s−c). Take the positive square root.'],
 [/triple product|determinant of the three/i,'Choose three edge vectors from one vertex. The magnitude of their scalar triple product gives the parallelepiped volume. A tetrahedron takes one sixth of it.'],
 [/cross product/i,'The cross product gives a vector perpendicular to both inputs. Its length is the parallelogram area. Check which of direction and length the question needs.'],
 [/parallel.axis/i,'Locate the axis through the centre of mass first. Moving it a perpendicular distance d to a parallel axis adds md² to the moment of inertia.'],
 [/restitution/i,'Take one positive direction for both bodies. Along the line of impact, relative speed of separation is e times relative speed of approach. Keep this separate from momentum conservation.'],
 [/momentum/i,'Identify the system and the direction in which external impulse vanishes. Sum signed mass times velocity before and after the event in that direction.'],
 [/centripetal|radial equation/i,'Point one axis towards the centre. The inward components of the real forces must add to mv²/r. Adding a separate centripetal force would count the same effect twice.'],
 [/bayes/i,'Draw a branch for each possible cause, followed by the observation. Multiply down each branch, then divide the relevant branch by the total probability of observing that evidence.'],
 [/inclusion.exclusion/i,'Adding individual counts counts overlaps twice. Subtract the pairwise overlaps. With three sets, add back the triple intersection once.'],
 [/indicator/i,'Use a variable equal to one when an event occurs and zero otherwise. Its expectation is the event probability. Expectations add even when the events depend on each other.'],
 [/eigenvalue|eigenvector/i,'On an eigenvector the matrix acts like multiplication by a number. Find candidates from det(A−λI)=0 and check the dimensions of the eigenspaces before using a diagonal form.'],
 [/cayley.hamilton/i,'A square matrix satisfies its characteristic polynomial. Replace higher powers using that identity, keeping the identity matrix with every constant term.'],
 [/pigeonhole/i,'Name the objects and the boxes. Work out the largest total possible if every box stayed below the target. Exceeding that total forces a crowded box.'],
 [/induction/i,'Check the first allowed value. Write the next statement beside the induction hypothesis and isolate exactly what changes when the index increases by one.'],
 [/Cauchy.Schwarz|C–S/,'Look for matching sums of squares. Pair terms so their products recreate the expression being bounded. Equality needs proportional lists.'],
 [/AM.GM/i,'Check that every term is nonnegative. Choose terms whose product simplifies. Equality requires all the chosen terms to agree, so test whether that is possible.']
 ];
 const match=clues.find(([r])=>r.test(result));if(match)return match[1];
 const notes={
 de:'Mark the derivative and its coefficient. Try to collect x and y separately or recognise a product derivative. Check the final relation by differentiating it, including any excluded values.',
 sequences:'Write the first few terms and mark which quantities depend on the index. For a limit, separate finding a possible value from proving the sequence reaches it.',
 mechanics:'Sketch each body separately. Mark where each force acts and choose axes before resolving. A moment about a point removes forces acting through that point.',
 motion:'Choose a positive direction and an origin for time. Write the condition defining the event in symbols before solving for time. Discard roots outside the motion described.',
 trig:'Identify the angle relation first. Rewrite the expression in a common angle or in sines and cosines. Before cancelling a factor, check whether it could vanish.',
 complex:'Choose coordinates that match the operation. Real and imaginary parts simplify sums, while modulus and argument simplify products. Check candidates in the original equation.',
 geometry:'Mark known lengths and equal angles on a sketch. Look for a triangle linking the target to two known quantities. State the theorem that justifies each new relation.',
 vectors:'Choose an origin and turn each displacement into endpoint minus starting point. Compare lengths through squared magnitudes and perpendicular directions through zero dot products.',
 energy:'Draw the initial and final positions. Mark the centre of mass and choose a zero for height. Account for work by external forces before deciding which energy terms balance.',
 probability:'Describe one complete outcome and the event you need. Check whether the outcomes you count have equal probability. Conditioning changes the set of possible outcomes.',
 statistics:'Identify the random variable and list its possible values first. Decide whether to sum masses or integrate a density. Check that the total probability is one.',
 matrices:'Check the dimensions of every product. Matrix order matters. For an identity, compare entries or test the action on each basis vector, keeping any restrictions on invertibility.',
 proof:'List the assumptions and the conclusion separately. Try a small example to spot the key constraint, then explain why it applies to every allowed case.'
 };
 return notes[p.topic]
}

function script(p){
 const g=STEP_GUIDES[p.id],d=STEP_DERIVATIONS[p.id],a=[];
 const add=(label,body)=>{if(body&&body.trim()&&!a.some(row=>row[1]===body))a.push([label,body])};
 add('The question',p.question);
 if(g){add('First move',g[0]);add('Think it through',g[1]);add('Why this works',g[2]+'. '+g[4]);add('Working',g[5])}
 else{if(!d&&!p.hints.length)add('Choose a method',coaching(p));p.hints.forEach((h,i)=>add(i?'Next move':'First move',h));if(d)add('Working',d)}
 p.solution.forEach((b,i)=>add(i===p.solution.length-1?'Solution':'Working',b));
 if(g)add('Check',g[6]);
 const conversational={
 'fresh-d7':{
 'The question':'Here’s a curve where x and y are mixed together. At the point two, one, how quickly is the gradient changing? That’s our second derivative.',
 'Working':'Take the derivative of x times y carefully. Both factors change. That gives y plus x times y prime. And differentiating y squared gives two y times y prime. Now set the whole sum equal to zero.',
 'Solution':'At two, one, the first derivative is negative five quarters. Square it to get twenty five sixteenths. Inside the brackets we get sixteen minus twenty plus twenty five, all over sixteen. Multiply by negative two and divide by four. Our answer is negative twenty one over thirty two.'
 },
 'fresh-i5':{'The question':'How would you integrate this fraction? The numerator is x squared plus one. The denominator is x to the fourth plus one. Watch what happens when we divide both by x squared.',
 'Think it through':'What could we differentiate to get one plus the reciprocal of x squared? Think about what happens to the minus sign.'}
 };
 for(const row of a)if(conversational[p.id]?.[row[0]])row[4]=conversational[p.id][row[0]];
 return a
}
function speakable(s){return s.replace(/(\d)\/(\d)/g,'$1 over $2').replace(/\^/g,' to the power of ').replace(/\b(e|x)ˣ/g,'$1 to the x').replace(/[=<>≥≤≠²³√π∫Σ×÷→θ−+½¼αβλ∞′]/g,ch=>' '+({'=':'equals','<':'less than','>':'greater than','≥':'at least','≤':'at most','≠':'is not equal to','²':'squared','³':'cubed','√':'square root of','π':'pi','∫':'integral of','Σ':'sum of','×':'times','÷':'over','→':'goes to','θ':'theta','−':'minus','+':'plus','½':'one half','¼':'one quarter','α':'alpha','β':'beta','λ':'lambda','∞':'infinity','′':'prime'})[ch]+' ').replace(/\s+/g,' ')}
function diagrams(id,n){
 if(id==='2015-2'||id==='2015-3')return plotList('old'+id.slice(3).replace('-','')+'-'+n);
 if(id==='2015-1'&&n===1){
 const f=x=>Math.exp(x)*(2*x*x-5*x+2);
 return [['The peak and trough set the thresholds for k.',[-6,2.25,-5.6,4.8],[f],[[-1,9/Math.E,'H'],[1.5,-Math.exp(1.5),'L']]],['Replace x by x². Reflect the right branch in the vertical axis.',[-1.5,1.5,-5.6,4.8],[x=>f(x*x)],[[0,2,'2']]]]
 }
 return (+id.slice(0,4)>=2023||id==='2015-1')?plotList(id.slice(3).replace('-','')+'-'+n):[]
}
const spokenLessons={
 '2015-1-1':[
 'Imagine you’ve just drawn the axes. What could you put on them straight away? Well, e to the x is always positive. So only the quadratic can make the curve cross the axis.',
 'Factor the quadratic. That gives two x minus one, times x minus two. So mark a half and two on the horizontal axis, and two on the vertical. The right end shoots up. On the left, the exponential wins, so the curve hugs the axis from above.',
 'Now, where does the curve turn? The product rule gives us a neat shortcut. The exponential is its own derivative, so keep that out front. Inside the brackets, just add the quadratic and its derivative, four x minus five.',
 'Factor again. The slope goes from positive to negative at minus one, then back to positive at one and a half. Put those back into the original function. The peak is nine over e. The bottom is negative e to the power of one and a half.',
 'Here’s how I like to count the roots. Take a ruler, hold it horizontally, and slide it up the page. Below the lowest point you miss the curve completely. When you just touch the bottom, that counts as one root.',
 'Keep sliding up. You cut the curve twice. And when you reach zero, it’s still twice. That left tail is a little deceptive. However close it gets to the axis, it never quite touches it.',
 'Just above zero, look over to the left. There’s our third crossing. At the peak, two crossings merge, so we’re back to two roots. Any higher, and only the rising branch on the right is left.',
 'For part two, can we reuse the sketch? Absolutely. We’re feeding x squared into the old function. A square can’t be negative, so cover up the left half of your first graph. That takes away the old peak.',
 'Each positive input has two square roots of opposite sign. So the new graph is symmetric. The zeros are at plus and minus one over root two, and plus and minus root two. The two low points are at plus and minus the square root of three halves.',
 'One last detail. Start at the origin’s horizontal position, where the height is two. Move either way, even a tiny bit, and the height falls. That makes this a local peak. And the chain rule gives us a factor of two x, so the tangent there is flat.'
 ]};
function build(id){
 let rows=[],list=[],ms=0;
 function chapter(title,num,steps,kicker){
 const start=rows.length;list.push({title,num,at:ms,start,steps});
 for(const [sourceIndex,[label,body]] of steps.entries()){
 let text=plain(body);
 const spoken=steps[sourceIndex][4];
 while(text){
 let at=text.length;
 if(spoken)at=text.length;else if(!rows.length&&kicker.includes('Paper')&&text.length>95&&text.search(/[.?!] /)>27&&text.search(/[.?!] /)<95)at=text.search(/[.?!] /)+1;
 else if(at>192&&id==='2015-1'&&/[.!?] /.test(text.slice(0,192))){
 const end=[...text.slice(0,192).matchAll(/[.!?] /g)].map(m=>m.index+1);
 at=end.filter(i=>text.length-i>36).pop()||end.at(-1)
 }
 else if(at>192){at=text.lastIndexOf('. ',Math.min(189,text.length-50))+1;if(at<65)at=text.lastIndexOf(' ',Math.min(188,text.length-45));if(at<65)at=188}
 let part=text.slice(0,at).trim();text=text.slice(at).trim();
 const panels=rows.length>start&&rows.at(-1).sourceIndex===sourceIndex?[]:steps[sourceIndex][3]||[];
 const intro=['Let’s look at question ','Let’s start with question ','Now, question ','Here’s question '][num===1?1:num%3===1?0:num%4];
 const words=(rows.length===start&&kicker.includes('Paper')?intro+num+'. ':'')+(spoken||readMath(part));
 const seconds=Math.max(6,Math.ceil(2.6+Math.max(words.length/11,words.split(' ').length*.51)));
 const delay=panels.length?Math.min(4500,seconds*300):0;
 let reading=0;
 for(const tile of panels){tile.offset=reading;reading+=tile.panel[5]*1000}
 const duration=Math.max(seconds*1000,delay+reading);
 if(reading)for(const tile of panels)tile.offset*=((duration-delay)/reading);
 rows.push({at:ms,panels,delay,duration,plot:steps[sourceIndex][2],sourceIndex,kicker,title,plain:part,words,label,num,index:rows.length-start+1,chapter:list.length-1});ms+=duration
 }
 }
 for(let i=start;i<rows.length;i++){
  const f=rows[i];f.total=rows.length-start;
 }
 }
 let p=TOPIC_PROBLEMS.find(x=>x.id===id);
 if(p)chapter(p.title,1,script(p),TOPIC_BY_ID[p.topic].name+'   /   '+(p.num?'Q'+p.num:'Practice'));
 else{
 const paper=PAPERS.find(p=>p.id===id);
 FreshParts['step-'+id].forEach(([title],i)=>{
 const k=id+'-'+(i+1),recent=PATHS[k],lines=recent?recent.slice(1):PIP[k];
 const steps=[];
 const more=EXPLAIN[k],talk=spokenLessons[k];
 function explain(after){
  for(const sentence of more?.[after]||[])steps.push([after===0?'Understanding the problem':after===lines.length?'Check the answer':'Reasoning · '+after,sentence])
 }
 explain(0);
 lines.forEach((body,j)=>{
  steps.push([j===0?'First move':j===lines.length-1?'Conclusion & checks':'Working · '+(j+1),body,null,null,talk?.[j]]);
  explain(j+1)
 });
 const panels=BOARDS[id]?.[i];
 if(panels){
  const cuts=steps.map(x=>Math.max(1,x[1].length));
  const weight=cuts.reduce((a,b)=>a+b,0);let cumulative=0,last=0;
  for(const [j,step] of steps.entries()){
   cumulative+=cuts[j];
   const stop=Math.round(panels.length*cumulative/weight);
   step[3]=panels.slice(last,stop).map((panel,index)=>({panel,name:'Working '+(last+index+1)+' / '+panels.length}));
   last=stop
  }
 }
 const positions={'2015-1-1':[4,9],'2015-1-3':[3,5,6,7],'2015-1-2':[4],'2015-1-4':[2,3],'2015-1-10':[2],'2015-1-5':[3,7],'2015-1-6':[3,6],'2015-1-7':[6],'2015-1-11':[1]};
 const plots=diagrams(id,i+1);
 for(let j=plots.length-1;j>=0;j--){
  const fig=plots[j],target=positions[k]?.[j],index=target?steps.findIndex(step=>step[1]===lines[target-1])+1:steps.length;
  if(target)steps.splice(index,0,['Diagram '+(j+1),fig[0],fig])
 }
 if(!positions[k])plots.forEach((fig,j)=>steps.push(['Diagram '+(j+1),fig[0],fig]));
 chapter(title,i+1,steps,paper.year+'   /   Paper '+paper.paper+'   /   Q'+(i+1))
 })
 }
 return {rows,list,ms}
}
function silence(){Talk.reset()}
function narrate(){Talk.start()}
function voiceLabel(){$('#voice').textContent=voice?'Voice on':'Captions only';$('#voice').setAttribute('aria-pressed',voice)}
function showChapter(c){
 $('#part').textContent=practice?'Practice walkthrough':'Question '+c.num;
 $('#heading').textContent=c.title;
 const tiles=$('#tiles');tiles.replaceChildren();
 for(const f of frames.filter(x=>x.chapter===frames[c.start].chapter)){
  f.panels.forEach(({panel,name},j)=>{
   const b=el('button',name.split(' /')[0].replace('Working ','')+' · p. '+panel[0]);
   const at=f.at+f.delay+f.panels[j].offset+5;
   b.title=stamp(at/1000)+' · '+name;b.onclick=()=>{play(false);setTime(at)};
   tiles.append(b)
  })
 }
 $('#notes').replaceChildren();$('#figs').replaceChildren();
 const p=PAPERS.find(x=>x.id===lesson.value);
 $('#mark').hidden=!p||p.year===2026;
 if(p){$('#try').href='archive.html?paper='+p.id+'&mode=practice&q='+c.num;$('#mark').href='marking.html?paper='+p.id+'&q='+c.num+'&type='+(p.year===2020?'report':'scheme');
 for(const fig of diagrams(p.id,c.num))drawModel($('#figs'),...fig)}
 else $('#try').href='topics.html#'+group.value+'/'+lesson.value;
 for(const [i,[label,body]] of c.steps.entries()){
 const b=el('button');b.append(el('time',label));body.split('$').forEach((s,j)=>{if(j%2&&Object.hasOwn(PRACTICE_MATH,s)){let a=el('span');a.innerHTML=PRACTICE_MATH[s];b.append(a)}else b.append(s)});
 const idx=frames.findIndex(f=>f.chapter===frames[c.start].chapter&&f.label===label&&f.sourceIndex===i);
 b.onclick=()=>jump(idx<0?c.start:idx);$('#notes').append(b)
 }
}
let lastPainted;
function update(force=false){
 let i=frames.findLastIndex(f=>f.at<=clock);if(i<0)i=0;
 if(force||i!==current){
 const f=frames[i],ch=chapters[f.chapter];if(!frames[current]||frames[current].chapter!==f.chapter||force)showChapter(ch);
 current=i;
 [...$('#notes').children].forEach((b,n)=>b.toggleAttribute('aria-current',n===f.sourceIndex));
 const buttons=[...$('#chapters').children],active=practice?i:f.chapter;
 buttons.forEach((b,j)=>b.toggleAttribute('aria-current',j===active));
 const bar=$('#chapters'),a=buttons[active];if(a&&innerWidth<=840)bar.scrollLeft=a.offsetLeft-buttons[0].offsetLeft;else if(a&&innerWidth>840)bar.parentNode.scrollTop=a.offsetTop-buttons[0].offsetTop;
 narrate()
 }
 if(virtual){
 const f=frames[i],age=clock-f.at,pan=f.panels;
 const index=age<f.delay?-1:pan.findLastIndex(t=>t.offset<=age-f.delay);
 const item=pan[index];
 if(force||f.panel!==item?.panel||f!==lastPainted){
  [...$('#tiles').children].forEach((b,j)=>b.toggleAttribute('aria-current',item?.name==='Working '+(j+1)+' / '+$('#tiles').childElementCount));
  if(f.panel!==item?.panel)delete f.image;
  f.panel=item?.panel;f.panelName=item?.name;lastPainted=f;
  Desk.show(f);$('#captions').hidden=!item;$('#captions').textContent=item?f.plain:''
 }
 if(f.plot)f.animation=matchMedia('(prefers-reduced-motion: reduce)').matches?1:Math.min(1,age/(f.duration*.75));
 Studio.paint(canvas,f,clock/800,age<400?0:age<850?1:2)
}
 seek.value=clock/1000;$('#time').textContent=stamp(clock/1000)+' / '+stamp(+seek.max);
 $('#prev').disabled=i===0;$('#next').disabled=i===frames.length-1
}
function jump(i){if(i>=0&&i<frames.length)setTime(frames[i].at)}
function setTime(ms){
 const waiting=held;silence();clock=ms;baseTime=performance.now();if(!virtual&&ready)v.currentTime=ms/1000;update(true);if(waiting&&playing&&!held)resume()
}
function resume(){baseTime=performance.now();if(!virtual)v.play().catch(e=>{if(e.name!=='AbortError')fallback()})}
function play(on){
 if(!ready)return;
 if(on&&clock>=seek.max*1000-100)setTime(0);
 playing=on;$('#cover').hidden=on;$('#play').textContent=on?'Pause':'Play';
 if(on){Talk.warm();resume();narrate()}else{v.pause();silence();$('#voice-status').textContent='Paused'}
}
function tick(){
 const now=performance.now();
 if(playing&&!held){
 const target=virtual?clock+(now-baseTime)*rate:v.currentTime*1000;
 baseTime=now;
 const end=frames[current+1]?.at??seek.max*1000;
 if(activeSpeech&&target>=end-130){held=true;v.pause();return}
 clock=Math.min(target,seek.max*1000);update();if(clock>=seek.max*1000-40||(!virtual&&v.ended))play(false)
 }
}
setInterval(tick,65);
function fallback(){
 virtual=true;canvas.hidden=false;v.hidden=true;$('#download').hidden=true;$('#status').textContent='Animated playback · WebM encoding is unavailable in this browser.';finish()
}
function finish(){
 ready=true;$('#cover').textContent='▶ Play';$('#cover').disabled=$('#play').disabled=seek.disabled=false;
 if(!virtual)v.currentTime=clock/1000;update(true)
}
async function load(num=1){
 const token=++serial;play(false);silence();ready=false;current=-1;virtual=false;v.onloadedmetadata=v.onerror=null;v.removeAttribute('src');v.load();if(url)URL.revokeObjectURL(url);
 $('#download').hidden=true;$('#cover').hidden=false;$('#cover').textContent='Preparing…';$('#cover').disabled=$('#play').disabled=seek.disabled=true;
 $('#captions').hidden=true;$('#export').hidden=true;$('#export').disabled=false;$('#export').textContent='Prepare silent recap';Desk.open(PAPERS.find(p=>p.id===lesson.value));const id=lesson.value,pack=build(id);frames=pack.rows;chapters=pack.list;
 history.replaceState(null,'',practice?'?exercise='+id:'?paper='+id+'&q='+num);
 const start=chapters[num-1]||chapters[0];clock=start.at;seek.max=pack.ms/1000;
 canvas.hidden=false;v.hidden=true;Studio.paint(canvas,frames[start.start]);
 $('#contents').textContent=practice?'Jump to a step':'Jump to a question';
 $('#chapters').replaceChildren();
 (practice?frames:chapters).forEach((x,i)=>{
 const b=el('button'),label=practice?x.label:'Q'+x.num+' · '+x.title;
 b.append(el('time',stamp(x.at/1000)),el('span',label));b.onclick=()=>{jump(practice?i:x.start);if(!practice)history.replaceState(null,'','?paper='+id+'&q='+x.num);if(!ready)Studio.paint(canvas,frames[practice?i:x.start])};$('#chapters').append(b)
 });
 const status=$('#status'),chunks=[],off=el('canvas');off.width=960;off.height=540;
 const desc=practice?'One question · '+frames.length+' scenes':chapters.length+' chapters · '+(id==='2015-1'?'In-depth walkthrough':BOARDS[id]?'Guided commentary with published working':'Worked solutions · Unofficial');
 {
  virtual=true;finish();status.textContent=desc+' · '+stamp(pack.ms/1000)+' · Narration can extend playback';
  const save=$('#export');save.hidden=!v.canPlayType('video/webm; codecs="vp8"');
  save.onclick=async()=>{
   save.disabled=true;const pieces=[];
   try{
    for(let i=0;i<pack.rows.length;i++){
     if(serial!==token)return;
     const f=pack.rows[i];save.textContent='Preparing '+Math.round(100*i/pack.rows.length)+'%';
     for(let j=0;j<3;j++){Studio.paint(off,{...f,image:null,animation:1},i+j,j);pieces.push([f.at+j*480,Studio.picture(off)])}
     await new Promise(r=>setTimeout(r,0))
    }
    if(serial!==token)return;
    pieces.push([pack.ms-1,pieces.at(-1)[1]]);url=URL.createObjectURL(Studio.webm(pieces,pack.ms,practice?frames.map(x=>({at:x.at,name:x.label})):chapters.map(x=>({at:x.at,name:'Q'+x.num+' · '+x.title}))));
    const a=$('#download');a.download='Fresh-STEP-'+id+'-recap.webm';a.href=url;a.hidden=false;save.hidden=true
   }catch{save.textContent='Export unavailable'}
  };return
 }

}
function populate(preferred){
 lesson.replaceChildren();
 if(practice){for(const p of TOPIC_PROBLEMS.filter(p=>p.topic===group.value))lesson.add(new Option((p.num?'Q'+p.num+' · ':'')+p.title,p.id))}
 else for(const p of PAPERS.filter(p=>p.year==group.value))lesson.add(new Option('STEP '+p.paper+' · '+p.count+' questions',p.id));
 if(preferred)lesson.value=preferred;if(!lesson.value)lesson.selectedIndex=0
}
function choose(single,initial=false){
 practice=single;group.replaceChildren();$('#papers').setAttribute('aria-pressed',!single);$('#exercises').setAttribute('aria-pressed',single);
 $('#category').firstChild.nodeValue=single?'Topic ':'Year ';$('#choose-label').textContent=single?'Question':'Paper';
 if(single)for(const t of TOPICS)group.add(new Option(t.name,t.id));else for(const y of new Set(PAPERS.map(p=>p.year)))group.add(new Option(y,y));
 const p=initial&&(single?TOPIC_PROBLEMS.find(p=>p.id===params.get('exercise')):PAPERS.find(p=>p.id===params.get('paper')));
 if(p)group.value=single?p.topic:p.year;populate(p?.id);load(p&&!single?+params.get('q')||1:1)
}
(async()=>{
 try{await bankReady}catch{$('#status').textContent='Could not load practice. Please refresh.';return}
 $('#papers').onclick=()=>choose(false);$('#exercises').onclick=()=>choose(true);group.onchange=()=>{populate();load()};lesson.onchange=()=>load();
 $('#prev').onclick=()=>jump(current-1);$('#next').onclick=()=>jump(current+1);
 seek.oninput=()=>setTime(+seek.value*1000);
 $('#cover').onclick=$('#play').onclick=v.onclick=canvas.onclick=()=>play(!playing);
 $('#rate').onchange=e=>{rate=+e.target.value;v.playbackRate=rate;Talk.speed()};
 Talk.init();voiceLabel();$('#voice').onclick=()=>{voice=!voice;voiceLabel();if(held)resume();$('#voice-status').textContent=voice?'Narration on':'Narration off';narrate()};
 $('#full').onclick=()=>{const st=$('#stage');if(document.fullscreenElement)document.exitFullscreen();else if(st.requestFullscreen)st.requestFullscreen().catch(()=>st.classList.toggle('wide'));else st.classList.toggle('wide')};
 window.addEventListener('pagehide',()=>play(false));choose(params.has('exercise'),true)
})();
