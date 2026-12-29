/* Fresh v0.7.1 · finite, silent entrance films */
(()=>{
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
 const film=document.createElement('dialog');
 film.setAttribute('aria-label',name+' opening film');
 film.innerHTML='<canvas aria-hidden="true"></canvas><div><h1>'+name+'</h1><p></p></div><button type="button">Skip</button>';
 film.id='fresh-film';
 const style=document.createElement('style');
 style.textContent=`
 #fresh-film{position:fixed!important;inset:0!important;margin:0!important;max-width:none;max-height:none;width:100%;height:100%;padding:0;border:0;border-radius:0;background:#040915;overflow:hidden;color:white;box-sizing:border-box;overscroll-behavior:none}
 #fresh-film::backdrop{background:#040915}
 #fresh-film canvas{display:block;width:100%;height:100%;touch-action:none}
 #fresh-film div{position:absolute;bottom:6%;left:6%;pointer-events:none;text-shadow:0 3px 35px #030612}
 #fresh-film h1{color:#fff;font:600 clamp(54px,8vw,132px)/1 system-ui;letter-spacing:-.075em;margin:0}
 #fresh-film p{font:500 clamp(12px,1.32vw,20px)/1.5 system-ui;color:#e4edff;letter-spacing:.09em;margin:12px 0 0}
 #fresh-film button{position:absolute;top:max(24px,env(safe-area-inset-top));right:5%;font:600 15px system-ui;color:white;background:#08132880;border:1px solid #ffffff65;border-radius:50px;padding:12px 26px;cursor:pointer}
 #fresh-film button:hover,#fresh-film button:focus-visible{background:white;color:#071227}
 html:has(#fresh-film[open]){overflow:hidden}
 `;
 document.head.append(style);document.body.append(film);
 const cv=film.querySelector('canvas'),c=cv.getContext('2d'),label=film.querySelector('p');
 if(!c||!film.showModal){film.remove();style.remove();return}
 const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
 let frame,done=false,w,h,r,g,start,dx=0,dy=0;
 const finish=()=>{if(done)return;done=true;cancelAnimationFrame(frame);clearTimeout(limit);window.removeEventListener('resize',size);film.close();film.remove();style.remove()};
 const limit=setTimeout(finish,still?3000:24500);
 film.querySelector('button').onclick=finish;film.oncancel=finish;
 film.showModal();
 const {sin,cos,PI,exp,pow}=Math,T=2*PI;
 const palette=med?['#53ffe0','#7fc5ff','#ffc491']:['#c19aff','#77deff','#ffd599'];
 const names=med?['Neural pathways','The iris','The rhythm of a heartbeat','Red blood cells','The double helix','The bronchial tree']:['A torus knot','A tesseract','Waves in superposition','A cardioid','The golden angle','A ruled hyperboloid'];
 function size(){
 w=film.clientWidth;h=film.clientHeight;r=Math.min(w*.43,h*.39);const d=Math.min(devicePixelRatio,2);
 cv.width=w*d;cv.height=h*d;c.setTransform(d,0,0,d,0,0);
 g=c.createRadialGradient(w*.55,h*.43,0,w*.55,h*.43,Math.max(w,h)*.72);
 g.addColorStop(0,med?'#0a3946':'#292257');g.addColorStop(.6,'#080f24');g.addColorStop(1,'#020510');
 if(still)paint(3)
 }
 const stars=Array.from({length:540},()=>[Math.random(),Math.random(),Math.random()]);
 const nodes=Array.from({length:165},(_,i)=>{let a=i*2.4,b=Math.sqrt((i+1)/165);return [b*cos(a),b*sin(a)*.85,Math.sin(i*47)]});
 const edges=[];nodes.forEach(([x,y],i)=>nodes.slice(0,i).forEach(([u,v],j)=>{if((x-u)**2+(y-v)**2<.067)edges.push([i,j])}));
 function dot(x,y,s,col,a){c.globalAlpha=a;c.fillStyle=col;c.beginPath();c.arc(x,y,s,0,T);c.fill()}
 function line(points,col,a,width=1){c.globalAlpha=a;c.strokeStyle=col;c.lineWidth=width;c.beginPath();for(const [x,y] of points)c.lineTo(x,y);c.stroke()}
 function paint(t){
 c.globalAlpha=1;c.fillStyle=g;c.fillRect(0,0,w,h);
 for(const [x,y,z] of stars)dot((x*w+t*3*z)%w,y*h,.3+z,'#cedcff',.24+.16*sin(z*40+t));
 const scene=Math.min(5,Math.floor(t/4)),u=t-scene*4,alpha=Math.max(0,Math.min(1,u*2.5,(4-u)*2.5));
 if(label.textContent!==names[scene])label.textContent=names[scene];label.style.opacity=alpha;
 c.save();c.translate(w*(w>h?.56:.5)+dx*r*.08,h*.43+dy*r*.07);c.scale(r,r);c.globalCompositeOperation='lighter';
 const a=t*.32+dx*.5,b=.55*sin(t*.37)+dy*.4;
 function project(x,y,z){const X=x*cos(a)-z*sin(a),Z=x*sin(a)+z*cos(a),Y=y*cos(b)-Z*sin(b),k=4/(4+Z*cos(b)+y*sin(b));return [X*k,Y*k,k]}
 if(med&&scene===0){
 const pts=nodes.map(([x,y,z])=>project(x,y,z*.45));
 for(const [i,j] of edges){const p=pts[i],q=pts[j];line([p,q],palette[1],alpha*.19,.002);const f=(i*.73+t*.63)%1;if(i%3===0)dot(p[0]+f*(q[0]-p[0]),p[1]+f*(q[1]-p[1]),.005,palette[0],alpha*.8)}
 pts.forEach(([x,y,k],i)=>{let s=.009*k*(1+.45*sin(t*3+i));dot(x,y,s*4,palette[0],alpha*.075);dot(x,y,s,palette[i%3],alpha*.88)})
 }else if(med&&scene===1){
 const pupil=.32+.09*cos(2*u);
 for(let i=0;i<440;i++){
   let v=T*i/440,pts=[];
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
 for(let j=0;j<24;j++){let pts=[];for(let i=0;i<=520;i++){let x=i/260-1,v=(x*1.65-t*.9+j*.004+20)%1;const pulse=(m,s)=>exp(-(((v-m)/s)**2));let y=.07*pulse(.13,.05)-.15*pulse(.31,.025)+.83*pulse(.35,.017)-.26*pulse(.39,.024)+.18*pulse(.63,.09);pts.push([x,-y+(j-12)*.012+.03*sin(4*x+t)])}line(pts,palette[j%2],alpha*(j===12?.95:.15),j===12?.008:.002)}
 }else if(med){
 for(let j=0;j<=110;j++){const y=j/55-1,z=y*8+t*1.3+dx,p=.33*cos(z),q=.33*sin(z),P=[p+y*.37,y*.89-p*.4],Q=[-p+y*.37,y*.89+p*.4];if(j%3===0)line([P,Q],palette[1],alpha*.54,.004);
 for(const [i,[x,v]] of [P,Q].entries()){const s=.018+(i?-q:q)*.027;dot(x,v,s*1.8,palette[i],alpha*.13);dot(x,v,s,palette[i],alpha*.88)}}
 }else if(scene===0){
 for(let j=0;j<36;j++){let pts=[];for(let i=0;i<=380;i++){let v=T*i/380,k=j*T/36+v*3+t*.32,R=.69+.27*cos(v*3)+.09*cos(k);pts.push(project(R*cos(2*v),R*sin(2*v),.34*sin(3*v)+.09*sin(k)))}line(pts,palette[j%2],alpha*.23,.0024);const [x,y]=pts[Math.floor((t*.13+j/36)%1*380)];dot(x,y,.006,palette[2],alpha)}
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
 for(let i=0;i<240;i++){
   let v=i*T/240+u*.23,P=rim(v),Q=rim(2*v);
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
 for(let j=0;j<66;j++){let pts=[];for(let i=0;i<=150;i++){let x=i/75-1,z=j/33-1,y=.26*sin(6*x+t*1.6)*cos(z*4-t)+.16*cos(7*z-t*1.3);pts.push([x*.85+z*.23,y+z*.49+x*.13])}line(pts,palette[j%3],alpha*.38,.003)}
 }else{
 for(let i=1;i<=1850;i++){let v=i*PI*(3-Math.sqrt(5))+t*.22,d=Math.sqrt(i/1850);dot(d*cos(v),d*sin(v),.003+.009*d,palette[Math.floor(d*9+t*.35)%3],alpha*(.55+.34*cos(d*16-t*2)))}
 }
 c.restore();c.globalAlpha=1
 }
 function tick(now){if(done)return;start??=now;const t=(now-start)/1000;if(t>=24)return finish();paint(t);frame=requestAnimationFrame(tick)}
 cv.onpointermove=e=>{if(!still){dx=e.clientX/w-.5;dy=e.clientY/h-.5}};
 window.addEventListener('resize',size);size();if(!still)frame=requestAnimationFrame(tick);
})();