// All plots below are original teaching diagrams. No source-page images.
function renderPath(p,n,locked){
 const host=$('#guided-paper');host.replaceChildren();host.hidden=true;
 const key=p.id+'-'+n, entry=PATHS[key];if(locked||!entry)return;
 host.hidden=false;
 const panel=el('details'),title=el('summary','Guided solution · '+entry[0]);
 panel.append(title,el('p','Fresh method guide · '+(p.year===2026?'Unofficial, adapted from the scan':'Compare with the mark scheme below'),'quiet'));
 const stages=el('div'),next=btn('Show the next step',advance);let i=0;
 function advance(){
  if(i===entry.length-1){i=0;stages.replaceChildren()}
  stages.append(el('strong',!i?'Where to start':i===entry.length-2?'Conclusion':'Step '+(i+1)),el('p',entry[++i]));
  next.textContent=i===entry.length-1?'Start again':'Show the next step'
 }
 advance();panel.append(stages,next);host.append(panel);
 const plots=plotList(key.slice(3).replace('-',''));
 if(plots.length){
  const gallery=el('details');gallery.append(el('summary','Compare sketches · '+plots.length));
  gallery.ontoggle=()=>{if(gallery.open&&gallery.childElementCount===1)for(const item of plots)drawModel(gallery,...item)};
  host.append(gallery)
 }
}
function drawModel(root,title,bounds,paths,labels=[],motion=null,progress=1,controls=true){
 let fraction=progress;
 const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const fig=el('figure'),canvas=el('canvas');canvas.width=960;canvas.height=600;
 canvas.setAttribute('role','img');canvas.setAttribute('aria-label',title);fig.append(el('figcaption',title),canvas);root.append(fig);
 const c=canvas.getContext('2d');c.scale(2,2);
 if(controls){
  const tools=el('div',undefined,'row'),replay=el('button','Replay construction'),seek=el('input');
  replay.type='button';seek.type='range';seek.min=0;seek.max=100;seek.value=100;seek.setAttribute('aria-label',title+' · construction progress');
  tools.append(replay,seek);fig.append(tools);
  let token=0;
  seek.oninput=()=>{token++;fraction=+seek.value/100;replay.textContent='Replay construction';paint()};
  replay.onclick=()=>{
   if(replay.textContent==='Pause'){token++;replay.textContent='Resume';return}
   const serial=++token,from=replay.textContent==='Resume'?fraction:0,start=performance.now();
   replay.textContent='Pause';
   function next(now){
    if(serial!==token||!fig.isConnected)return;
    fraction=Math.min(1,from+(now-start)/6500);seek.value=fraction*100;paint();
    if(fraction<1)requestAnimationFrame(next);else replay.textContent='Replay construction'
   }
   requestAnimationFrame(next)
  }
 }
 paint();
 function paint(){
 c.clearRect(0,0,480,300);
 const [l,r,b,t]=bounds,X=x=>30+420*(x-l)/(r-l),Y=y=>270-240*(y-b)/(t-b);
 const inks=['#74e4d0','#ffcf79','#baafff','#ff9393','#99ceff'];
 function path(points,color,width=2.3){
  c.lineWidth=width;c.strokeStyle=color;c.beginPath();let prev;
  for(const [x,y] of points){
   if(!Number.isFinite(x+y)){prev=null;continue}
   if(!prev||Math.abs(Y(y)-Y(prev[1]))>400)c.moveTo(X(x),Y(y));else c.lineTo(X(x),Y(y));prev=[x,y]
  }c.stroke()
 }
 c.save();c.beginPath();c.rect(29,29,422,242);c.clip();
 for(let i=0;i<=10;i++)path([[l+i*(r-l)/10,b],[l+i*(r-l)/10,t]],'#233448',1);
 for(let i=0;i<=6;i++)path([[l,b+i*(t-b)/6],[r,b+i*(t-b)/6]],'#233448',1);
 path([[l,0],[r,0]],'#62758b',1.3);path([[0,b],[0,t]],'#62758b',1.3);
 const [shapes,marks]=motion?motion(fraction):[paths,labels];
 shapes.forEach((fn,i)=>{
  const pts=typeof fn==='function'?Array.from({length:701},(_,j)=>{let x=l+j*(r-l)/700;return [x,fn(x)]}):fn;
  const span=motion?1:Math.min(1,Math.max(0,fraction*shapes.length-i));
  if(!span||!pts.length)return;
  const k=span*(pts.length-1),j=Math.floor(k),drawing=pts.slice(0,j+1);
  if(j+1<pts.length)drawing.push(pts[j].map((v,m)=>v+(pts[j+1][m]-v)*(k-j)));
  path(drawing,inks[i%5])
 });
 c.restore();c.font='15px system-ui';c.fillStyle='#bccde0';
 c.fillText(l,24,290);c.fillText(r,438,290);c.fillText(t,5,23);c.fillText(b,3,270);
 if(motion||fraction>.93)for(const [x,y,s] of marks){c.fillStyle='#f7fcff';c.beginPath();c.arc(X(x),Y(y),3.6,0,7);c.fill();c.fillText(s,X(x)+5,Y(y)-7)}
}
}
function plotList(key){
 const {sin,cos,PI:P,sqrt:S,log:L,exp:E,abs:A,atan:H,tanh}=Math;
 const param=(f,a=0,b=2*P)=>Array.from({length:901},(_,i)=>f(a+(b-a)*i/900));
 const polar=(f,b=P)=>param(t=>[f(t)*cos(t),f(t)*sin(t)],0,b);
 const circle=(x,y,r)=>param(t=>[x+r*cos(t),y+r*sin(t)]);
 const out=[],add=(...args)=>out.push(args),unit=[[0,0],[1,0],[1,1],[0,1],[0,0]];
 const f=x=>7-2*A(x),z=x=>S(1+x*x)-x;
 switch(key){
 case 'old52-4':{
 const u=x=>x/(1+x*x),w=x=>x/(1-x*x);
 add('The inverse branch passes through (0, π)',[-6,6,0,6],[x=>P+H(x)],[[0,P,'π']]);
 add('The inner function turns at −1 and 1',[-5,5,-.8,.8],[u],[[-1,-.5,'min'],[1,.5,'max']]);
 add('The angle returns towards π at both ends',[-5,5,2.3,4],[x=>P+H(u(x)),x=>P]);
 add('Three rising branches separated by two poles',[-5,5,-4,4],[[-5,-1.001],[-.999,.999],[1.001,5]].map(([a,b])=>param(x=>[x,w(x)],a,b)));
 add('Choose the angle continuously through the two joins',[-5,5,-.5,7],[x=>A(x)===1?P+x*P/2:H(w(x))+(x<-1?0:x>1?2*P:P)],[[-1,P/2,'π/2'],[1,1.5*P,'3π/2']]);break}
 case 'old52-7':add('A diameter of one circle is a chord of the other',[-6.125,6.125,-2.5,4.5],[circle(0,0,2),circle(0,1.5,2.5),[[-2,0],[0,1.5],[2,0],[-2,0]]],[[0,1.5,'centre']]);break;
 case 'old53-3':for(const [a,b] of [[2,1],[1,2]]){
 const branch=(sign,l=-1.56,h=1.56)=>param(t=>[a+sign*b*cos(t),a*Math.tan(t)+sign*b*sin(t)],l,h);
 add(a>b?'Two separate branches when a exceeds b':'The inner branch loops through the origin',[-4,6.5,-3,3],[branch(1),branch(-1),[[a,-3],[a,3]]],[[a,2.6,'x = a']])
 }break;
 case 'old53-8':{
 const spiral=(f,a,b)=>param(t=>[f(t)*cos(t),f(t)*sin(t)],a,b);
 add('Each turn shrinks the radius by the same factor',[-3.5,3.5,-2,2],[spiral(t=>E(-t),-2,9)]);
 add('The unit circle separates inward and outward paths',[-3.5,3.5,-2,2],[circle(0,0,1),spiral(t=>1/S(1+E(2*t)),-6,7),spiral(t=>1/S(1-E(2*t)),-6,-.01)]);break}

 case '51-3':for(const [a,b] of [[1,4],[2,4]]){
 const d=(b-a)/2,u=b*d/(b-d),h=Math.min(b,b*d/a),w=h*a/(2*d);
 const shape=[[[0,0],[b,0],[b,b],[0,b],[0,0]],[[d,d],[b-d,d],[b-d,b-d],[d,b-d],[d,d]]];
 add('Corner sight lines · b = '+b+', a = '+a,[-2,6,-.25,4.35],[...shape,[[u,b],[0,0],[b,u]]],[[0,0,'guard']]);
 add('Midpoint sight lines · b = '+b+', a = '+a,[-2,6,-.25,4.35],[...shape,[[b/2-w,h],[b/2,0],[b/2+w,h]]],[[b/2,0,'guard']]);
 }break;
 case '51-10':{
 add('In the bus frame, drops fall vertically at matching speed. Then they hit the front.',[-3.5,3.5,-.6,3.4],[],[],f=>{
 const dx=1-2*f,body=[[-1.6,0],[1.6,0],[1.6,1.25],[-1.6,1.25],[-1.6,0]];
 const drops=Array.from({length:7},(_,i)=>{const x=(i-3)*.72,y=3.15-(f*6+i*.38)%1.35;return [[x,y],[x+dx*.38,y-.38]]});
 const edge=dx>0?-1.6:1.6;
 return [[body,[[0,2.9],[dx,1.9]],...drops,...(Math.abs(dx)<.01?[]:[[[edge,0],[edge,1.25]]])],[[0,.45,Math.abs(dx)<.01?'roof only':dx>0?'back + roof':'front + roof'],[-1.6,0,'back'],[1.6,0,'front']]]
 });break}
 case '51-4':
 add('Slide the midpoint along the parabola. The half rod has fixed length and stays tangent.',[-3.5,5.25,-2,3],[],[],f=>{
 const t=f,L=2*S(2)/S(1+t*t),m=[2*t,t*t],a=[m[0]-L,m[1]-L*t],b=[m[0]+L,m[1]+L*t];
 return [[x=>x>=0?x*x/4:NaN,[a,b],[[m[0],0],m]],[[...m,'P'],[...a,'A']]]
 });
 add('Tangent and parabola · tan α = 1',[-1,4,-1.3,2],[x=>x>=0?x*x/4:NaN,[[0,-1],[2,1]]],[[0,-1,'A'],[2,1,'P']]);break;
 case '51-5':add('The minimum of 2ˣ/x',[0,6,0,7],[x=>2**x/x],[[1/L(2),Math.E*L(2),'min']]);add('Plateau with two tails',[-5,5,-.2,2.6],[x=>2/Math.max(1,A(x))],[[-1,2,'−1'],[1,2,'1']]);break;
 case '51-6':for(const [x,y] of [[-1,1],[-1.5,0]]){
 const v=[[2,0],[0,-2],[x,y],[y,-x],[2,0]],mid=v.slice(1).map(([a,b],i)=>[(a+v[i][0])/2,(b+v[i][1])/2]);
 add(y?'Join consecutive midpoints to see the square.':'The longest diagonal passes straight through O.',[-4.2,4.2,-2.4,2.4],[v,[...mid,mid[0]],[v[0],v[2]],[v[1],v[3]]],v.slice(0,4).map(([a,b],i)=>[a,b,['A','B','A′','B′'][i]]))
 }break;
 case '51-11':{
 const u=0.32,c=cos(u),d=sin(u),point=(x,y)=>[x*c-y*d,x*d+y*c],lower=point(-1,1),upper=point(1,1);
 const arrow=(x,y,a,b)=>[point(x,y),point(x+a,y+b),point(x+.77*a-.12*b,y+.77*b+.12*a),point(x+a,y+b),point(x+.77*a+.12*b,y+.77*b-.12*a)];
 add('On the upper cylinder, friction at the shared contact points away from the plane.',[-4.2,4.2,-1.6,3.2],[[point(-4,0),point(4,0)],circle(...lower,1),circle(...upper,1),arrow(0,1,0,.85),arrow(1,0,.85,0),arrow(-1,0,.85,0)],[[...lower,'lower'],[...upper,'upper']]);break}
 case '51-2':
 add('A third of a turn adds a full turn to the triple angle. Project each point onto the horizontal axis.',[-2.45,2.45,-1.4,1.4],[],[],f=>{
 const angle=P/12+2*P/3*(Math.min(1,f*3)+Math.max(0,Math.min(1,(f-.5)*3))),x=cos(angle),y=sin(angle);
 return [[circle(0,0,1),[[0,0],[x,y]],[[x,y],[x,0]]],[[x,y,Math.round(angle*180/P)+'°'],[x,0,'cos']]]});break;
 case '51-7':add('The maximum changes formula at 2 and 3',[0,5,0,9],[x=>x<2?x/3+2/9:x<=3?x**3/9:3*x-6],[[2,8/9,'2'],[3,3,'3']]);break;
 case '32-2':add('One cosine step · y = 2x² − 1 and y = x',[-1.2,1.2,-1.3,1.3],[x=>2*x*x-1,x=>x]);break;
 case '32-8':case '53-5':add('Four vertices in perspective · join opposite edge pairs',[-1,6,-1,3],[[[0,0],[5,0],[2,1],[0,0],[2.6,2.7],[5,0]],[[2,1],[2.6,2.7]]],[[0,0,'A'],[5,0,'B'],[2,1,'C'],[2.6,2.7,key==='53-5'?'O':'D']]);break;
 case '32-9':add('On level ground · forces along the rigid bar',[-1,6,-1,3],[[[0,0],[0,1],[1.5,1],[1.5,0],[0,0]],[[1.5,.4],[3,.4]],[[3,0],[3,1.4],[4.5,1.4],[4.5,0],[3,0]]],[[0,1,'kM'],[2,.4,'T'],[3,1.4,'M'],[4.5,.6,'D →']]);break;
 case '32-10':add('Vertical section · u = g = 1. Gold is the envelope.',[-.2,1.2,-.2,.7],[x=>x-x*x,x=>(1-x*x)/2,x=>2*x-2.5*x*x]);break;
 case '32-12':add('CDF of the maximum · n = 1, 2, 5',[0,P.toFixed(2)*1,0,1],[1,2,5].map(n=>x=>((1-cos(x))/2)**n));break;
 case '33-1':add('a = 1 · parabola, circle and tangent at y = 1',[-5.25,5.25,-.5,5.5],[x=>x*x/4,circle(0,3,2),x=>1],[[-2,1,'P'],[2,1,'Q']]);break;
 case '33-2':add('k = 2 · 2(1 + sin θ) and 2 + cos θ',[-3.5,4.2,-.2,4.2],[polar(t=>2*(1+sin(t))),polar(t=>2+cos(t))]);break;
 case '33-3':add('Argand plane · base midpoint a, altitude b',[-2,5,-2,2],[[[0,1.5],[0,-1.5],[3,0],[0,1.5]],[[0,0],[3,0]]],[[0,0,'a'],[0,1.5,'a + sbi'],[0,-1.5,'a − sbi'],[3,0,'a + b']]);add('The pole at −1/9 splits the graph',[-1.5,2,-3,1],[x=>(3*x-1)**3/(9*x+1)**2]);break;
 case '33-6':add('arctan x − tanh x and arctan x − (π/2)tanh x',[-9,9,-.65,.65],[x=>H(x)-tanh(x),x=>H(x)-P/2*tanh(x)]);break;
 case '33-8':add('First branches · xe⁻ˣ and e⁻ˣ sin x',[0,3,-.1,.5],[x=>x*E(-x),x=>sin(x)*E(-x)]);break;
 case '33-9':add('Resolve the link into horizontal and vertical parts',[-1,6,-1,3],[[[0,2],[4,0]],[[0,2],[4,2],[4,0]]],[[0,2,'A'],[4,0,'B'],[1,2,'r cos θ'],[4,1,'r sin θ']]);break;
 case '33-10':add('Beam AB and string over C',[-2,5,-1,3],[[[0,0],[1.6,1.2]],[[1.6,1.2],[0,2],[0,.8]]],[[0,0,'A'],[1.6,1.2,'B'],[0,2,'C'],[0,.8,'km']]);break;
 case '42-3':add('Unit circle and half-angle chord',[-2.1,2.1,-1.2,1.2],[circle(0,0,1),[[-1,0],[.6,.8],[0,0]]],[[.6,.8,'P'],[0,.5,'q']]);break;
 case '62-8':add('Remove the projection of b onto a',[-.6,4.3,-.45,2.35],[[[0,0],[4,0]],[[0,0],[2,1.6]],[[2,0],[2,1.6]],[[1.8,0],[1.8,.2],[2,.2]]],[[4,0,'a'],[2,1.6,'b'],[2,.8,'u']]);break;
 case '42-4':add('Two unit directions · their sum bisects the angle',[-.4,2.05,-.2,1.2],[[[1,0],[0,0],[.6,.8]],[[0,0],[1.6,.8]],[[1,0],[1.6,.8],[.6,.8]]],[[1,0,'u'],[.6,.8,'v'],[1.6,.8,'u + v']]);break;
 case '42-7':add('Unit circles and the product level 1/16',[-2.1,2.1,-1.2,1.2],[circle(-1,0,1),circle(1,0,1),x=>S(S(4*x*x+1/16)-x*x),x=>-S(S(4*x*x+1/16)-x*x)]);break;
 case '42-9':add('Trench cross-section · d = g = 1',[-1,4.25,-2.4,.6],[[[-1,0],[1,0],[1,-2],[2,-2],[2,0],[4,0]],param(x=>[x,1.6*x-1.5*x*x],0,(1.6+S(14.56))/3)]);break;
 case '42-10':add('Prism cross-section · resolve along the slope',[-1,6,-1,3],[[[0,0],[0,2],[4,0],[0,0]],[[2,1],[2,0]],[[2,1],[2.5,2]]],[[0,1,'P →'],[2,1,'m'],[2,0,'mg'],[2.5,2,'R']]);break;
 case '42-11':add('y = xˣ · minimum at 1/e',[0,1.8,0,3],[x=>x>0?x**x:NaN],[[1/Math.E,E(-1/Math.E),'minimum']]);break;
 case '43-2':add('√(4(x−1)²+60) and 2(x−1)',[-10,12,-6,25],[x=>S(4*(x-1)**2+60),x=>2*(x-1)]);break;
 case '43-3':add('g(x) · c = ¾ in teal, ¼ in gold',[0,4,-.35,.18],[.75,.25].map(k=>x=>L(1+1/x)-(x+k)/(x*(x+1))));break;
 case '43-4':add('a = 1 · tangents at p = 0 and q = 1',[-3,4,-1,3],[x=>x*x/4,x=>0,x=>x-1],[[1,0,'45°']]);break;
 case '43-8':add('Two factors · y = x − 3 and y = 5 − x',[-1,9,-2,6],[x=>x-3,x=>5-x],[[4,1,'(4, 1)']]);break;
 case '43-9':add('At impact · line of centres and incoming direction',[-2,5,-1.5,2.5],[circle(0,0,1),circle(S(3),1,1),[[0,0],[S(3),1],[5,1]]],[[0,0,'A'],[S(3),1,'B'],[3,1,'← u']]);break;
 case '43-10':add('Aligned centres · two possible pivot levels',[-1.75,1.75,-.2,1.8],[[[-.5,0],[.5,0],[.5,1],[-.5,1],[-.5,0]],[[-.3,1],[-.3,1.6],[.3,1.6],[.3,1]]],[[0,0,'Y'],[0,1,'X'],[.3,1.4,'← P']]);break;
 case '43-12':add('Unit square · radius 1 and radius 1.2',[-.3,1.975,-.1,1.2],[unit,polar(()=>1,P/2),polar(()=>1.2,P/2)]);break;
 case '52-1':add('Lower envelope · min(x², 2x)',[-2,3,-4,6],[x=>Math.min(x*x,2*x)],[[0,0,'0'],[2,4,'(2, 4)']]);add('Final curve · inspect the corner at 1',[-2,3,-6,4],[x=>2*Math.min(x*x,x**3)-5*x],[[1,-3,'(1, −3)']]);break;
 case '52-3':add('ln x / x · peak at e',[0,9,-.3,.5],[x=>L(x)/x],[[Math.E,1/Math.E,'(e, 1/e)']]);break;
 case '52-4':add('Floor function · each step includes its left endpoint',[-3,3,-3,3],Array.from({length:6},(_,i)=>[[i-3,i-3],[i-2,i-3]]));break;
 case '52-6':add('k = 1, a = 2 · contact at height 1',[-3.5,3.5,0,4],[x=>x*x/2,circle(0,2,S(3))]);break;
 case '52-9':add('Initially vertical strings · equal speeds towards the centre',[-2.5,4.5,-2,2],[[[0,1],[0,0]],[[2,1],[2,0]]],[[0,1,'A'],[2,1,'B'],[0,0,'P →'],[2,0,'← Q']]);break;
 case '52-10':add('Rod MP and the two stretched strings',[-1.4,1.4,-.3,1.3],[[[0,0],[.6,.8]],[[-1,0],[.6,.8],[1,0]]],[[-1,0,'A'],[0,0,'M'],[1,0,'B'],[.6,.8,'P']]);break;
 case '52-12':{let p=E(-3.36),bars=[];for(let i=0;i<8;i++){bars.push([[i,0],[i,p]]);p*=3.36/(i+1)}add('Poisson masses · λ = 3.36',[-.5,7.5,0,.25],bars);break}
 case '53-2':for(let i of [2,3])add('f in teal and iteration '+i+' in gold',[-7,7,-8,8],[f,x=>i===2?f(f(x)):f(f(f(x)))]);break;
 case '53-3':add('Example f(x) = √x · the zero lies at 2',[0,5,-2.5,1.5],[[[1,1],[4,-2]]],[[1,1,'A'],[2,0,'X'],[4,-2,'B']]);break;
 case '53-4':add('Ellipse before and after a 45° rotation',[-5.25,5.25,-3,3],[param(t=>[3*cos(t),2*sin(t)]),param(t=>[(3*cos(t)-2*sin(t))/S(2),(3*cos(t)+2*sin(t))/S(2)])]);add('Reflection of 2ˣ across y = 2x',[-4,6.5,-3,3],[x=>2**x,param(t=>[-.6*t+.8*2**t,.8*t+.6*2**t],-6,4),x=>2*x]);add('Sine and its horizontal shear',[0,2*P,-1.2,1.2],[sin,param(t=>[t+2*sin(t),sin(t)])]);break;
 case '53-7':add('√(1+x²) − x',[-3,5,0,6],[z]);add('g in teal · k changes branch at zero',[-4,4,-1,1.7],[x=>H(z(x)),x=>x===0?NaN:H(1/x)/2]);break;
 case '53-9':add('Axial section · n = 4, r = 1',[-1.4,1.4,-.2,1.4],[x=>A(x)<=1?1-x**4:NaN]);break;
 case '53-10':add('Plank length 5 at height 3',[-1,6,-.5,3.5],[[[0,3],[4,0]],[[0,3],[0,0],[4,0]]],[[0,3,'A'],[4,0,'B'],[2,1.5,'C (s = ½)']]);break;
 case '53-11':add('CDF of maximum · λ = 1, n = 1, 2, 5',[0,6,0,1],[1,2,5].map(n=>x=>(1-E(-x))**n));break;
 case '62-2':add('First quadrant · equal real and imaginary parts',[-1,6,-.5,3.5],[x=>x],[[2,2,'π/4']]);break;
 case '62-3':add('r = 3, s = 1 · check which branch survives',[-4,8,-3.43,3.43],[circle(0,0,3),circle(4,0,1),...[-1,1].map(sign=>param(y=>[2+sign*S(1+y*y/3),y],-4,4)),x=>(6-x)/S(3)]);break;
 case '62-6':{let pts=Array.from({length:9},(_,i)=>[cos(i*2*P/9),sin(i*2*P/9)]);add('Nonagon · compare chords from P',[-2.1,2.1,-1.2,1.2],[[...pts,pts[0]],...pts.slice(1,5).map(v=>[pts[0],v])],pts.slice(0,5).map((v,i)=>[...v,i?'A'+i:'P']));break}
 case '62-7':add('Fractional part · reset to zero at every integer',[1,5,0,1.1],[1,2,3,4].map(i=>[[i,0],[i+1,1]]));break;
 case '62-9':add('Illustration · a = 1, T = 1, λ = 0.2, k = 0.4',[0,8,0,4],[x=>x-.1*x*x],[[4,2*S(2),'upper'],[6,1.2*S(2),'lower']]);break;
 case '62-10':add('Cross-section · rod at 30°',[-.4,3.1,-.3,1.7],[[[0,0],[1,0],[1.9,1.559]],[[0,0],[1.5,.866]]],[[0,0,'A'],[1,0,'X'],[1.5,.866,'B']]);break;
 case '62-11':add('The residual is perpendicular to the line',[-1,6,-.5,3.5],[x=>.5*x,[[2,3],[2.8,1.4]]],[[2,3,'(X,Y)']]);break;
 case '63-1':add('Log products · shared zero at 1, contact at 3',[0,4,-36,40],[x=>(x**3-9*x)*L(x),x=>(81-(x-12)**2)*L(x)]);add('x exp(x−1) and eˣ ln x',[0,3.4,-4,40],[x=>x*E(x-1),x=>E(x)*L(x)]);add('Equal slopes at the crossing',[0,4,-2,1],[L,x=>2*x-x*x/2-1.5],[[1,0,'(1, 0)']]);break;
 case '63-3':add('Argand diagram · the circle has diameter QR',[-5.25,4.375,-1,4.5],[[[2,0],[0,4],[-4,0],[2,0]],circle(-.5,1.5,S(10)/2),[[0,0],[1,2],[-1,3]]],[[2,0,'A'],[0,4,'B'],[-4,0,'C'],[1,2,'M'],[-1,1,'P'],[0,0,'Q'],[-1,3,'R']]);break;
 case '63-6':{let x=1,steps=[[1,0]];for(let i=0;i<10;i++){let y=.5**x;steps.push([x,y],[y,y]);x=y}add('Cobweb · a = ½, start at 1',[-.45,1.65,0,1.2],[x=>.5**x,x=>x,steps]);break}
 case '63-8':add('Cartesian trace · asymptote y = x − √2',[0,8,0,7],[polar(t=>1/(S(2)*cos(t)-1),P/4-.001),x=>x-S(2)]);add('P₁ in teal · P₂ in gold, maximum x = 1',[0,2,0,5],[polar(t=>S(3)*sin(t)/(cos(t)*(1+cos(t))),P/2-.001),polar(t=>2*sin(t)/S(cos(t)*(1+cos(t))),P/2-.001)],[[1,S(3),'x = 1']]);break;
 case '63-9':add('Distance from Q · a = k = 1',[0,4,0,3.2],[x=>2-(2*E(-2*x)-E(-4*x)),x=>2+(2*E(-2*x)-E(-4*x)),x=>2]);break;
 case '63-10':add('Position against time · equal masses stick',[-.5,4.5,-1,6],[[[0,0],[1,2]],[[0,1.5],[1,2]],[[1,2],[4,5.75]]],[[1,2,'merge']]);break;
 case '63-11':add('Unit square · y = kx for k = ½, 1, 2',[-.55,1.55,-.1,1.1],[unit,...[.5,1,2].map(k=>[[0,0],[Math.min(1,1/k),Math.min(1,k)]])]);break;
 }
 return out
}
