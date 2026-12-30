/* Fresh v0.7.1 · finite entrance films with original soundtracks */
(()=>{
 const script=document.currentScript;
 const chooser=script?.hasAttribute('data-chooser');
 const goldenAngle=Math.PI*(3-Math.sqrt(5));
 const ecgRate=.9,ecgPeak=.35;
 // Generate a soundscape from the same clock and geometry as the film.
 function score(ctx,med,offset){
   const start=ctx.currentTime+.025, zero=start-offset;
   const bus=ctx.createGain(),end=zero+24;
   bus.connect(ctx.destination);
   bus.gain.setValueAtTime(0,start);
   bus.gain.linearRampToValueAtTime(.64,Math.min(start+.8,zero+22.8));
   bus.gain.linearRampToValueAtTime(0,end);
   function voice(time,hz,ratio,level,attack,length,pan){
     if(time<offset||time>=23.85)return;
     const t=zero+time,osc=ctx.createOscillator(),env=ctx.createGain();
     osc.frequency.setValueAtTime(hz,t);
     osc.frequency.exponentialRampToValueAtTime(hz*ratio,t+Math.min(.17,length*.65));
     env.gain.setValueAtTime(0,t);
     env.gain.linearRampToValueAtTime(level,t+attack);
     env.gain.exponentialRampToValueAtTime(.00005,t+length);
     osc.connect(env);
     if(ctx.createStereoPanner){
       const panner=ctx.createStereoPanner();panner.pan.value=pan;
       env.connect(panner);panner.connect(bus)
     }else env.connect(bus);
     osc.start(t);osc.stop(t+length+.01)
   }
   const root=med?146.83:123.47;
   // Slow independent swells over a spacious, consonant foundation.
   const ratios=med?[1,1.5,2,2.4,3]:[1,1.5,2,2.5,3.75];
   ratios.forEach((ratio,i)=>{
     const osc=ctx.createOscillator(),gain=ctx.createGain();
     osc.frequency.value=root*ratio;
     for(let t=offset;t<24.5;t+=.45){
       const level=(.036+.017*Math.sin(t*(.48+.09*i)+i*1.7))/(1+i*.3);
       gain.gain.linearRampToValueAtTime(level,zero+t)
     }
     osc.connect(gain);gain.connect(bus);osc.start(start);osc.stop(end)
   });
   // Each scene opens with a rising glassy accent and its softer reflection.
   for(let j=0;j<6;j++){
     const hz=root*ratios[(j*3+1)%5]*2;
     voice(4*j+.15,hz,med?1.32:1.5,.052,.05,1.42,.38*Math.sin(j));
     voice(4*j+.51,hz*1.5,1.005,.022,.08,1.6,-.38*Math.sin(j))
   }
   if(med){
     // Network impulses, dilating iris, ECG, flow, paired strands and breath.
     for(let i=0;i<7;i++){
       voice(.62+i*.46,root*(3+i%3),1.13,.036,.018,.48,.7*Math.sin(i*2))
     }
     for(let i=0;i<3;i++)voice(4.36+i*1.12,root*3,1.42,.046,.14,1.05,0);
     // Align the low double pulse with each central R peak on the moving trace.
     for(let k=7;k<11;k++){
       const t=(k+.048-ecgPeak)/ecgRate;
       if(t<8||t>=12)continue;
       voice(t,108,.62,.14,.022,.38,0);
       voice(t+.19,91,.73,.085,.018,.32,0)
     }
     for(let i=0;i<8;i++)voice(12.2+i*.47,root*(2+i%3),.86,.04,.12,.84,.6*Math.sin(i));
     for(let i=0;i<6;i++){
       const pitch=root*(i%2?3:4);
       voice(16.1+i*.62,pitch,1.05,.045,.055,.83,-.48);
       voice(16.33+i*.62,pitch*1.5,.99,.032,.055,.87,.48)
     }
     for(let i=0;i<3;i++)voice(20.2+i*.48,root*ratios[i+1],1.01,.052,.68,2.38,(i-1)*.5)
   }else{
     for(let j=0;j<6;j++){
       if(j===4)continue;
       for(let i=0;i<4;i++){
         const angle=(i+j)*goldenAngle;
         voice(j*4+.68+i*.81,root*2*ratios[(i*2+j)%5],1.008,.043,.045,1.14,.66*Math.cos(angle))
       }
     }
     // Sample the plotted seeds. Radius controls pitch, horizontal position controls stereo.
     for(let i=0;i<13;i++){
       const time=16.08+i*.292,seed=1+149*i,radius=Math.sqrt(seed/1850);
       const angle=seed*goldenAngle+time*.56;
       const hz=root*2*[1,1.125,1.25,1.5,1.875,2,2.25,2.5,3][Math.floor(radius*9)];
       voice(time,hz,1.018,.058,.025,.89,radius*Math.cos(angle));
       voice(time+.074,hz*2,1,.013,.032,.62,radius*Math.sin(angle))
     }
   }
 }
 function openFilm(med,after){
 const name=med?'UCAT':'TMUA';
 if(document.getElementById('fresh-film'))return;
 const film=document.createElement('dialog');
 film.setAttribute('aria-label',name+' opening film');
 film.innerHTML='<canvas aria-hidden="true"></canvas><div class="film-title"><h1>'+name+'</h1><span class="film-phrase"></span><p></p></div><aside class="film-symbol" aria-hidden="true"></aside><span class="film-audio-hint" aria-live="polite" hidden>Tap the animation to enable sound</span><button type="button">Skip</button>';
 film.id='fresh-film';
 const style=document.createElement('style');
 style.textContent=`
 #fresh-film{position:fixed!important;inset:0!important;margin:0!important;max-width:none;max-height:none;width:100%;height:100%;padding:0;border:0;border-radius:0;background:#040915;overflow:hidden;color:white;box-sizing:border-box;overscroll-behavior:none}
 #fresh-film::backdrop{background:#040915}
 #fresh-film canvas{position:absolute;inset:0;z-index:0;display:block;width:100%;height:100%;touch-action:none}
 #fresh-film .film-title{position:absolute;z-index:1;bottom:6%;left:6%;max-width:88%;pointer-events:none;text-shadow:0 3px 35px #030612}
 #fresh-film h1{color:#fff;font:600 clamp(54px,8vw,132px)/1 system-ui;letter-spacing:-.075em;margin:0}
 #fresh-film .film-phrase{display:block;color:#fff;font:400 clamp(20px,3vw,46px)/1.12 system-ui;letter-spacing:-.04em;margin:14px 0 0;max-width:24ch}
 #fresh-film p{font:500 clamp(11px,1.12vw,16px)/1.5 system-ui;color:#e4edff;letter-spacing:.12em;margin:9px 0 0;text-transform:uppercase}
 #fresh-film .film-symbol{position:absolute;z-index:1;top:max(28px,env(safe-area-inset-top));left:6%;max-width:68%;color:#d6e9ff;font:italic 400 clamp(14px,2.05vw,29px)/1.3 Georgia,serif;letter-spacing:.035em;pointer-events:none}
 @media(max-width:600px){#fresh-film .film-title{bottom:8%}#fresh-film .film-phrase{max-width:22ch}#fresh-film p{max-width:32ch}}
 #fresh-film .film-audio-hint{position:absolute;z-index:1;right:5%;bottom:6%;font:400 12px/1.4 system-ui;color:#bdd1e6;text-align:right;max-width:32%;pointer-events:none;margin:0}
 @media(max-width:600px){#fresh-film .film-audio-hint{bottom:2%;max-width:90%}}
 #fresh-film button{position:absolute;z-index:2;top:max(24px,env(safe-area-inset-top));right:5%;font:600 15px system-ui;color:white;background:#08132880;border:1px solid #ffffff65;border-radius:50px;padding:12px 26px;cursor:pointer}
 #fresh-film button:hover,#fresh-film button:focus-visible{background:white;color:#071227}
 html:has(#fresh-film[open]){overflow:hidden}
 `;
 document.head.append(style);document.body.append(film);
 const cv=film.querySelector('canvas'),c=cv.getContext('2d'),label=film.querySelector('p'),phrase=film.querySelector('.film-phrase'),symbol=film.querySelector('.film-symbol');
 if(!c||!film.showModal){film.remove();style.remove();after?.();return}
 const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
 let frame,done=false,w,h,r,g,start,dx=0,dy=0;
 const hint=film.querySelector('.film-audio-hint'),skip=film.querySelector('button');
 let context=null,scheduled=false;
 function stopMusic(){
   if(!context)return;
   context.onstatechange=null;
   context.close().catch(()=>{});
   context=null
 }
 function startScore(){
   if(done||scheduled||start===undefined||context?.state!=='running')return;
   const elapsed=Math.max(0,(performance.now()-start)/1000);
   if(elapsed>=22.7)return;
   scheduled=true;hint.hidden=true;
   try{score(context,med,elapsed)}catch{stopMusic()}
 }
 function playMusic(){
   const AC=window.AudioContext||window.webkitAudioContext;
   if(still||done||!AC)return;
   try{
     context??=new AC();
     context.onstatechange=startScore;
     if(context.state==='running'){startScore();return}
     hint.hidden=false;
     context.resume().then(startScore).catch(()=>{})
   }catch{hint.hidden=true;stopMusic()}
 }
 const leave=()=>finish(false);
 const finish=(navigate=true)=>{
   if(done)return;done=true;stopMusic();cancelAnimationFrame(frame);clearTimeout(limit);
   window.removeEventListener('resize',size);window.removeEventListener('pagehide',leave);
   film.close();film.remove();style.remove();
   if(navigate!==false)after?.()
 };
 const limit=setTimeout(finish,still?3000:24500);
 skip.onclick=()=>finish();film.oncancel=e=>{e.preventDefault();finish()};
 cv.addEventListener('click',()=>{if(!hint.hidden)playMusic()});
 window.addEventListener('pagehide',leave,{once:true});
 film.showModal();playMusic();
 const {sin,cos,PI,exp,pow}=Math,T=2*PI;
 const palette=med?['#53ffe0','#7fc5ff','#ffc491']:['#c19aff','#77deff','#ffd599'];
 const names=med?['Neural pathways','The iris','The rhythm of a heartbeat','Red blood cells','The double helix','The bronchial tree']:['A torus knot','A tesseract','Waves in superposition','A cardioid','The golden angle','A ruled hyperboloid'];
 const phrases=med?[
   'Every thought begins with a signal.',
   'A universe revealed by light.',
   'Life has a rhythm.',
   'A journey through the living body.',
   'Life, written in a molecular code.',
   'A single breath. A thousand pathways.'
 ]:[
   'Discover the shape of infinity.',
   'Beyond the third dimension.',
   'Where patterns meet possibility.',
   'Symmetry hidden in motion.',
   'The elegance of the golden angle.',
   'Straight lines. Curved worlds.'
 ];
 const symbols=med?['SYNAPTIC SIGNALS','LIGHT · PERCEPTION','RHYTHM · TIME','FLOW · TRANSPORT','A · T · G · C','BRANCHING · EXCHANGE']:[
   'Topology  /  (2, 3) torus knot',
   'ℝ⁴  →  ℝ³  →  ℝ²',
   'f(x,t) = A sin(kx − ωt)',
   'r = a(1 − cos θ)',
   'θ = π(3 − √5)',
   'x² + z² − y² = 1'
 ];
 function size(){
 w=film.clientWidth;h=film.clientHeight;r=Math.min(w*.45,h*.365);const d=Math.min(devicePixelRatio,2);
 cv.width=w*d;cv.height=h*d;c.setTransform(d,0,0,d,0,0);
 g=c.createRadialGradient(w*.55,h*.43,0,w*.55,h*.43,Math.max(w,h)*.72);
 g.addColorStop(0,med?'#0a3946':'#292257');g.addColorStop(.6,'#080f24');g.addColorStop(1,'#020510');
 if(still)paint(2)
 }
 const stars=Array.from({length:540},()=>[Math.random(),Math.random(),Math.random()]);
 const nodes=Array.from({length:165},(_,i)=>{let a=i*2.4,b=Math.sqrt((i+1)/165);return [b*cos(a),b*sin(a)*.85,Math.sin(i*47)]});
 const edges=[];nodes.forEach(([x,y],i)=>nodes.slice(0,i).forEach(([u,v],j)=>{if((x-u)**2+(y-v)**2<.067)edges.push([i,j])}));
 function dot(x,y,s,col,a){c.globalAlpha=a;c.fillStyle=col;c.beginPath();c.arc(x,y,s,0,T);c.fill()}
 function line(points,col,a,width=1){c.globalAlpha=a;c.strokeStyle=col;c.lineWidth=width;c.beginPath();for(const [x,y] of points)c.lineTo(x,y);c.stroke()}
 const clamp=x=>Math.max(0,Math.min(1,x));
 const smooth=x=>{x=clamp(x);return x*x*(3-2*x)};
 function path(fn,steps,col,a,width,from=0,to=T){
   const pts=[];for(let i=0;i<=steps;i++)pts.push(fn(from+(to-from)*i/steps));
   line(pts,col,a,width);return pts
 }
 // A continuous field gives the six chapters a common visual space.
 function atmosphere(t){
   c.globalCompositeOperation='source-over';c.globalAlpha=1;c.fillStyle=g;c.fillRect(0,0,w,h);
   const cx=w*(w>h?.56:.5),cy=h*.40;
   c.save();c.translate(cx,cy);c.rotate(t*.025);c.globalCompositeOperation='lighter';
   for(let i=0;i<stars.length;i++){
     const [x,y,z]=stars[i],v=x*T+t*(.03+.035*z),d=(y+.035*t*(.25+z))%1;
     const radius=(.18+1.2*d)*Math.hypot(w,h)*.5;
     const X=radius*cos(v),Y=radius*sin(v),a=(.12+.48*z)*sin(PI*d);
     dot(X,Y,.35+1.1*z,palette[i%3],a);
     if(i%8===0)line([[X,Y],[X-11*z*cos(v),Y-11*z*sin(v)]],palette[i%3],a*.55,.7)
   }
   c.restore()
 }
 function companion(scene,t,A,project){
   // Complement each existing diagram with a moving, closely related construction.
   const q=t*.62;
   if(!med){
     if(scene===0){ // Möbius strip
       for(let j=-4;j<=4;j++){
         const d=j*.045;
         path(v=>project((1.04+d*cos(v/2))*cos(v),(1.04+d*cos(v/2))*sin(v),d*sin(v/2)),150,palette[1],A*.24,.003)
       }
       for(let i=0;i<34;i++){const v=i*T/34,pts=[-.18,.18].map(d=>project((1.04+d*cos(v/2))*cos(v),(1.04+d*cos(v/2))*sin(v),d*sin(v/2)));line(pts,palette[0],A*.24,.003)}
     }else if(scene===1){ // rotating coordinate cage and projected orbit
       for(let j=0;j<3;j++)path(v=>project(j===0?0:1.08*cos(v),j===1?0:j===0?1.08*cos(v):1.08*sin(v),j===2?0:1.08*sin(v)),96,palette[j],A*.16,.002);
       const axes=[[1,0,0],[0,1,0],[0,0,1]];
       for(const [x,y,z] of axes)line([project(-1.2*x,-1.2*y,-1.2*z),project(1.2*x,1.2*y,1.2*z)],palette[1],A*.23,.003)
     }else if(scene===2){ // Lissajous harmonics
       c.save();c.translate(.66,-.55);c.scale(.37,.37);
       for(let j=0;j<5;j++)path(v=>[sin(3*v+q+j*.09),sin(2*v)],200,palette[j%3],A*.25,.006);
       dot(sin(3*q+q),sin(2*q),.035,palette[2],A);c.restore()
     }else if(scene===3){ // rolling circle of an epicycloid
       const v=q*1.45,R=.36,x=2*R*cos(v),y=2*R*sin(v);
       path(a=>[R*cos(a),R*sin(a)],100,palette[1],A*.38,.004);
       path(a=>[x+R*cos(a),y+R*sin(a)],100,palette[2],A*.72,.006);
       const P=[x-R*cos(2*v),y-R*sin(2*v)];
       line([[0,0],[x,y],P],palette[2],A*.62,.005);dot(P[0],P[1],.017,palette[2],A)
     }else if(scene===4){ // counter-rotating logarithmic spirals
       for(let j=0;j<5;j++)path(v=>{let R=.055*exp(.285*v),a=v+q+j*T/5;return [R*cos(a),R*sin(a)]},220,palette[j%3],A*.58,.004,0,10.6)
     }else{ // parallel sections and a travelling helix
       for(let i=0;i<12;i++){
         const y=-.67+i*1.34/11,R=.54*Math.sqrt(1+1.6*y*y);
         path(v=>project(R*cos(v),y,R*sin(v)),84,palette[1],A*.20,.003)
       }
       path(v=>project(.65*cos(v+q),v*.19,.65*sin(v+q)),180,palette[2],A*.82,.007,-3.4,3.4)
     }
   }else if(scene===0){ // signal pulses radiating through the network
     for(let n=0;n<7;n++){
       const v=(t*.68+n/7)%1;
       path(a=>project(v*1.23*cos(a),v*1.04*sin(a),.18*sin(a*3-q)),100,palette[n%2],A*(1-v)*.35,.007)
     }
   }else if(scene===1){ // optical rays through the iris
     for(let j=-5;j<=5;j++){
       const y=j*.13;line([[-1.4,y],[-1.02,y],[-.72,y*.67]],palette[1],A*.36,.004);
       line([[.72,y*.67],[1.02,y],[1.4,y]],palette[2],A*.28,.004)
     }
     for(let i=0;i<3;i++)path(v=>[1.02*cos(v+q),(.98+i*.045)*sin(v+q)],150,palette[i],A*.21,.003)
   }else if(scene===2){ // concentric waves sent out by the pulse
     for(let i=0;i<6;i++){const f=(q*.9+i/6)%1;path(v=>[(.15+f)*cos(v),(.09+f*.58)*sin(v)],120,palette[0],A*(1-f)*.38,.004)}
     for(let i=0;i<16;i++){const v=(i/16+q*.18)%1;dot(2.2*v-1.1,.48+.03*sin(v*12+q),.009,palette[2],A*.7)}
   }else if(scene===3){ // blood cells travelling along a stylised flow field
     for(let i=0;i<9;i++)path(x=>[x,.22*sin(x*3-q+i*.38)+(i-4)*.145],110,palette[i%3],A*.19,.003,-1.4,1.4);
     for(let j=0;j<25;j++){const f=(j/25+.3*t)%1,x=2.6*f-1.3;dot(x,.22*sin(x*3-q+j*.38)+(j%9-4)*.145,.01,palette[2],A*sin(PI*f)*.8)}
   }else if(scene===4){ // a wider rotating molecular backbone
     for(let j=0;j<2;j++)path(v=>project(.7*cos(4*v+q+j*PI),v,.7*sin(4*v+q+j*PI)),170,palette[1+j],A*.30,.005,-.96,.96);
   }else{ // stylised sacs at the ends of branching airways
     for(let j=0;j<12;j++){
       const v=j*.97,x=.87*cos(v),y=.18+.57*sin(v),R=.05+.026*(1+sin(q*2+j));
       for(let k=0;k<5;k++){const a=k*T/5;path(v=>[x+R*.7*cos(a)+R*cos(v),y+R*.7*sin(a)+R*sin(v)],32,palette[j%2],A*.38,.003)}
     }
   }
 }
 function renderScene(scene,t,alpha,u,shift,zoom){
   c.save();
   c.translate(w*(w>h?.56:.5)+dx*r*.16+shift*r,h*(w>h?.39:.38)+dy*r*.10);
   c.rotate(shift*.12+.06*sin(t*.65));
   c.scale(r*zoom,r*zoom);c.globalCompositeOperation='lighter';
   const a=t*.70+dx*.85,b=.75*sin(t*.62)+dy*.65;
   function project(x,y,z){const X=x*cos(a)-z*sin(a),Z=x*sin(a)+z*cos(a),Y=y*cos(b)-Z*sin(b),k=4/(4+Z*cos(b)+y*sin(b));return [X*k,Y*k,k]}
   companion(scene,t,alpha,project);
 if(med&&scene===0){
 const pts=nodes.map(([x,y,z])=>project(x,y,z*.45));
 for(const [i,j] of edges){const p=pts[i],q=pts[j];line([p,q],palette[1],alpha*.19,.002);const f=(i*.73+t*.63)%1;if(i%3===0)dot(p[0]+f*(q[0]-p[0]),p[1]+f*(q[1]-p[1]),.005,palette[0],alpha*.8)}
 pts.forEach(([x,y,k],i)=>{let s=.009*k*(1+.45*sin(t*3+i));dot(x,y,s*4,palette[0],alpha*.075);dot(x,y,s,palette[i%3],alpha*.88)})
 }else if(med&&scene===1){
 const pupil=.32+.09*cos(2.8*u);
 for(let i=0;i<440;i++){
   let v=T*i/440+.16*t,pts=[];
   for(let j=0;j<=28;j++){
     let f=j/28,d=pupil+(.92-pupil)*f,A=v+.035*sin(14*f+i*37+u)*sin(PI*f)+.14*f*sin(u);
     pts.push([d*cos(A),d*sin(A)])
   }
   line(pts,palette[i%9===0?2:i%2],alpha*(.28+.18*sin(i*43+u)),.004);
   dot(...pts[0],.006,palette[2],alpha*.65)
 }
 dot(-.22,-.24,.075,'white',alpha*.75);dot(-.1,-.29,.022,'white',alpha);
 }else if(med&&scene===3){
 for(let i=0;i<13;i++){
   const f=(i/13+.16*u)%1,v=i*2.4+.23*u,d=.12+f*.97;
   c.save();c.translate(d*cos(v),d*sin(v));c.rotate(v+u*.65);c.scale(.065+.24*f,.065+.24*f);
   for(let j=1;j<=26;j++){
     const R=j/26,pts=[],tilt=.94*sin(i+u);
     for(let k=0;k<=64;k++){
       const A=k*T/64,z=(.12+.4*R*R)*Math.sqrt(1-R*R);
       pts.push([R*cos(A),R*sin(A)*cos(tilt)+z*sin(tilt)])
     }
     line(pts,j===26?'#ffc491':'#ff596b',alpha*Math.sin(PI*f)*.48,.026)
   }
   c.restore()
 }
 }else if(med&&scene===5){
 function branch(x,y,v,len,n){
   const X=x+len*sin(v),Y=y+len*cos(v);
   line([[x,y],[X,Y]],palette[1],alpha*.13,.018*n);
   line([[x,y],[X,Y]],palette[0],alpha*.78,.005*n);
   let f=(u*1.6+n*.18)%1;dot(x+f*(X-x),y+f*(Y-y),.008,palette[2],alpha);
   if(n===1){dot(X,Y,.022,palette[1],alpha*.45);return}
   for(let s of [-1,1])branch(X,Y,v*.74+s*(n===8?.95:.54+.09*sin(x*17+u)),n===8?.45:len*.68,n-1)
 }
 c.scale(1+.035*sin(2*u),1+.05*sin(2*u));branch(0,-.93,0,.62,8);
 }else if(med&&scene===2){
 for(let j=0;j<24;j++){let pts=[];for(let i=0;i<=520;i++){let x=i/260-1,v=(x*1.65-t*ecgRate+j*.004+20)%1;const pulse=(m,s)=>exp(-(((v-m)/s)**2));let y=.07*pulse(.13,.05)-.15*pulse(.31,.025)+.83*pulse(ecgPeak,.017)-.26*pulse(.39,.024)+.18*pulse(.63,.09);pts.push([x,-y+(j-12)*.012+.03*sin(4*x+t)])}line(pts,palette[j%2],alpha*(j===12?.95:.15),j===12?.008:.002)}
 }else if(med){
 for(let j=0;j<=110;j++){const y=j/55-1,z=y*8+t*2.1+dx,p=.33*cos(z),q=.33*sin(z),P=[p+y*.37,y*.89-p*.4],Q=[-p+y*.37,y*.89+p*.4];if(j%3===0)line([P,Q],palette[1],alpha*.54,.004);
 for(const [i,[x,v]] of [P,Q].entries()){const s=.018+(i?-q:q)*.027;dot(x,v,s*1.8,palette[i],alpha*.13);dot(x,v,s,palette[i],alpha*.88)}}
 }else if(scene===0){
 for(let j=0;j<36;j++){let pts=[];for(let i=0;i<=380;i++){let v=T*i/380,k=j*T/36+v*3+t*.85,R=.69+.27*cos(v*3)+.09*cos(k);pts.push(project(R*cos(2*v),R*sin(2*v),.34*sin(3*v)+.09*sin(k)))}line(pts,palette[j%2],alpha*.23,.0024);const [x,y]=pts[Math.floor((t*.13+j/36)%1*380)];dot(x,y,.006,palette[2],alpha)}
 }else if(scene===1){
 const corners=[],v=u*.85;
 for(let i=0;i<16;i++){
   const [x,y,z,q]=[1,2,4,8].map(bit=>i&bit?.44:-.44);
   const k=2/(2+x*sin(v)+q*cos(v));
   const P=project((x*cos(v)-q*sin(v))*k,y*k,z*k);
   corners.push(P);
   for(const bit of [1,2,4,8])if(i&bit){
     const edge=[P,corners[i-bit]],col=palette[bit===8?2:i>>3];
     line(edge,col,alpha*.13,.024);line(edge,col,alpha*.78,.005)
   }
   dot(P[0],P[1],.015,'white',alpha);
 }
 }else if(scene===3){
 const rim=v=>[.91*cos(v),.91*sin(v)];
 c.rotate(t*.32);
 for(let i=0;i<240;i++){
   let v=i*T/240+u*.65,P=rim(v),Q=rim(2*v);
   line([P,Q],palette[Math.floor(i/80)],alpha*.29,.003);
   dot(...P,.006,palette[1],alpha*.9)
 }
 }else if(scene===5){
 const twist=1.95+.54*sin(u*1.7);
 for(let s of [-1,1])for(let i=0;i<64;i++){
   const v=T*i/64,P=project(.72*cos(v),-.67,.72*sin(v)),Q=project(.72*cos(v+s*twist),.67,.72*sin(v+s*twist));
   line([P,Q],palette[s===1?0:1],alpha*.44,.003);
   dot(P[0],P[1],.008,palette[2],alpha)
 }
 }else if(scene===2){
 for(let j=0;j<56;j++){let pts=[];for(let i=0;i<=150;i++){let x=i/75-1,z=j/33-1,y=.26*sin(6*x+t*1.6)*cos(z*4-t)+.16*cos(7*z-t*1.3);pts.push([x*.85+z*.23,y+z*.49+x*.13])}line(pts,palette[j%3],alpha*.38,.003)}
 }else{
 for(let i=1;i<=1850;i++){let v=i*goldenAngle+t*.56,d=Math.sqrt(i/1850);dot(d*cos(v),d*sin(v),.003+.009*d,palette[Math.floor(d*9+t*.35)%3],alpha*(.55+.34*cos(d*16-t*2)))}
 }
 c.restore();c.globalAlpha=1
 }
 function paint(t){
   atmosphere(t);
   const scene=Math.min(5,Math.floor(t/4)),u=t-scene*4;
   const cross=still?0:smooth((u-3.22)/.78),next=Math.min(5,scene+1),transition=next!==scene?cross:0;
   const inFade=still?1:smooth(t/.45),outFade=still?1:smooth((24-t)/.6);
   const opacity=(1-transition)*inFade*outFade;
   const zoom=still?1:.86+.23*smooth(u/4);
   renderScene(scene,t,opacity,u,-.21*transition,zoom+.13*transition);
   if(transition>0)renderScene(next,t,transition,0,.29*(1-transition),.70+.16*transition);
   const captionScene=transition>=.5?next:scene;
   const captionOpacity=(transition>0?Math.abs(1-2*transition):1)*inFade*outFade;
   if(label.textContent!==names[captionScene]){
     label.textContent=names[captionScene];phrase.textContent=phrases[captionScene];symbol.textContent=symbols[captionScene]
   }
   label.style.opacity=phrase.style.opacity=symbol.style.opacity=captionOpacity;
   if(!still)phrase.style.transform='translateY('+((1-captionOpacity)*8)+'px)';
 }
 function tick(now){if(done)return;start??=now;startScore();const t=(now-start)/1000;if(t>=24)return finish();paint(t);frame=requestAnimationFrame(tick)}
 cv.onpointermove=e=>{if(!still){dx=e.clientX/w-.5;dy=e.clientY/h-.5}};
 window.addEventListener('resize',size);size();if(!still)frame=requestAnimationFrame(tick);
 }
 if(chooser){
   document.addEventListener('click',e=>{
     const link=e.target.closest('a[data-fresh-film]');
     if(!link||e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
     e.preventDefault();
     const target=new URL(link.href);
     openFilm(link.dataset.freshFilm==='ucat',()=>{
       target.searchParams.set('fresh-film','played');location.assign(target.href)
     })
   });
   return;
 }
 const med=location.pathname.includes('/ucat/'),name=med?'UCAT':'TMUA';
 const lessons=window.FreshFoundations;
 if(med&&lessons){
   const open=lessons.open;
   lessons.open=(which,force)=>force?open(which,true):false;
 }
 if(!med){
   const home=()=>{if(location.hash==='#home')location.replace('../')};
   window.addEventListener('hashchange',home);home();
   document.addEventListener('click',e=>{if(e.target.closest('a[href="#home"]')){e.preventDefault();location.assign('../')}},true);
   const header=document.querySelector('.main071 header');
   if(header&&lessons){const b=document.createElement('button');b.className='fi-launch';b.textContent='Foundations mini-class';b.onclick=()=>lessons.open('tmua',true);header.append(b)}
   if(location.hash&&location.hash!=='#TMUA')return;
 }
 // Remove the one-time navigation marker so Refresh or a new direct visit still plays the intro.
 const url=new URL(location.href);
 if(url.searchParams.get('fresh-film')==='played'){
   url.searchParams.delete('fresh-film');history.replaceState(history.state,'',url.href);return
 }
 openFilm(med);
})();

