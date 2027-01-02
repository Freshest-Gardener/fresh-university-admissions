// Encode independent VP8 pictures from the chalkboard. One cluster per beat gives
// exact millisecond chapter starts, including seeks in long papers.
const Studio=(()=>{
const bytes=(...a)=>new Uint8Array(a),join=a=>{const b=new Uint8Array(a.reduce((s,x)=>s+x.length,0));let i=0;for(const x of a){b.set(x,i);i+=x.length}return b};
const uint=n=>{let a=[];do{a.unshift(n&255);n=Math.floor(n/256)}while(n);return bytes(...a)};
const tag=(id,...items)=>{const data=items.map(x=>typeof x==='string'?new TextEncoder().encode(x):typeof x==='number'?uint(x):x),len=data.reduce((n,x)=>n+x.length,0);return join([uint(id),uint(0x10000000+len),...data])};
function webm(frames,duration,sections){
 const header=tag(0x1a45dfa3,tag(0x4286,1),tag(0x42f7,1),tag(0x42f2,4),tag(0x42f3,8),tag(0x4282,'webm'),tag(0x4287,2),tag(0x4285,2));
 const d=new Uint8Array(8);new DataView(d.buffer).setFloat64(0,duration);
 const info=tag(0x1549a966,tag(0x2ad7b1,1000000),tag(0x4d80,'Fresh'),tag(0x5741,'Fresh'),tag(0x4489,d));
 const tracks=tag(0x1654ae6b,tag(0xae,tag(0xd7,1),tag(0x73c5,1),tag(0x83,1),tag(0x86,'V_VP8'),tag(0xe0,tag(0xb0,960),tag(0xba,540))));
 const chapterData=tag(0x1043a770,tag(0x45b9,...sections.map((s,i)=>tag(0xb6,tag(0x73c4,i+1),tag(0x91,s.at*1000000),tag(0x92,(sections[i+1]?.at??duration)*1000000),tag(0x80,tag(0x85,s.name),tag(0x437c,'eng'))))));
 let offset=info.length+tracks.length+chapterData.length;const list=[],cues=[];
 for(const [ms,data] of frames){
 const block=tag(0x1f43b675,tag(0xe7,ms),tag(0xa3,bytes(129,0,0,128),data));
 list.push(block);cues.push(tag(0xbb,tag(0xb3,ms),tag(0xb7,tag(0xf7,1),tag(0xf1,offset))));offset+=block.length
 }
 return new Blob([header,uint(0x18538067),bytes(1,255,255,255,255,255,255,255),info,tracks,chapterData,...list,tag(0x1c53bb6b,...cues)],{type:'video/webm'})
}
function picture(canvas){
 const s=canvas.toDataURL('image/webp',.84);if(!s.startsWith('data:image/webp'))throw Error('WebP unavailable');
 const raw=atob(s.split(',')[1]),i=raw.indexOf('VP8 ');if(i<0)throw Error('VP8 unavailable');
 const a=Uint8Array.from(raw,c=>c.charCodeAt(0));return a.subarray(i+8,i+8+new DataView(a.buffer).getUint32(i+4,true))
}
function dog(c,t){
 const dark='#132129',brown='#a95a2e',tan='#efa851',milk='#ffe6b6',red='#f0504e';
 function oval(x,y,a,b,col,r=0){c.beginPath();c.ellipse(x,y,a,b,r,0,7);c.fillStyle=col;c.fill()}
 function line(points,col,w){c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.stroke()}
 oval(119,468,105,13,'#081c20');oval(122,427,72,65,'#254555');oval(122,420,39,61,milk);
 c.save();c.translate(119,317);c.rotate(.045*Math.sin(t*3));
 oval(0,0,76,74,tan);oval(-71,3,29,61,brown,.23);oval(71,3,29,61,brown,-.23);
 oval(-30,-9,31,38,'#d67c38');oval(2,11,20,57,milk);
 for(const x of [-30,30]){
 oval(x,-6,25,25,dark);oval(x,-6,22,22,'#fff6da');oval(x+5,-6,9,Math.cos(t*3)<-.95?1:13,dark);oval(x+8,-12,3,3,'#fff');
 line([[x-11,-39],[x+6,-42]],brown,5)
 }
 line([[-6,-6],[7,-6]],dark,4);
 oval(2,42,17,8+5*Math.sin(t*6),dark);oval(2,47,9,4,'#ff8783');
 oval(-15,28,26,18,milk);oval(19,28,26,18,milk);oval(2,17,17,12,dark);oval(-3,13,6,2,'#718893');
 c.restore();
 for(const sign of [-1,1]){oval(120+sign*24,396,19,21,'#b42e3e',sign*.48);oval(120+sign*25,392,18,18,red);line([[120+sign*12,395],[120+sign*26,392]],'#962835',3)}
 oval(120,395,13,14,'#ff7160');oval(59,457,26,18,tan);
 const end=316+Math.sin(2*t)*34;line([[193,444],[235,end]],'#ffd6a0',5);oval(235,end,6,6,'#fff3c2');oval(193,433,22,21,tan)
}
function paint(canvas,s,t=0,phase=2){
 const c=canvas.getContext('2d');const gradient=c.createLinearGradient(0,0,940,540);gradient.addColorStop(0,'#164847');gradient.addColorStop(1,'#061d25');c.fillStyle=gradient;c.fillRect(0,0,960,540);
 c.fillStyle='#b5efd30b';for(let x=10;x<960;x+=26)for(let y=15;y<540;y+=26)c.fillRect(x,y,2,2);
 c.fillStyle='#081f28';c.fillRect(0,475,960,65);
 function label(v,x,y,size,col='#fff',font='bold Arial',w=900){c.font=font.replace(' ', ' '+size+'px ');c.fillStyle=col;c.fillText(v,x,y,w)}
 const gold='#ffcf81',mint='#8de5cf';
 label('fresh.',36,53,33);label('STEP    /    '+s.kicker,155,50,18,mint,'bold Arial',525);
 if(!s.image)label(s.title,36,128,40,'#fff6dd','bold Georgia',885);
 if(!s.image){c.fillStyle='#7abfb666';c.fillRect(36,153,882,2)}
 dog(c,t);
 label(s.label.toUpperCase(),260,205,20,gold,'bold Arial',650);
 if(s.image){
  const scale=Math.min(705/s.image.width,378/s.image.height);
  c.fillStyle='#091e25';c.fillRect(233,80,727,394);
  c.drawImage(s.image,240,88,s.image.width*scale,s.image.height*scale);
  label('Q'+s.num,35,127,30,gold);label(s.panelName,35,166,17,mint,'bold Arial',188);
 }else if(s.plot){
 const h=document.createElement('div');const [title,bounds,paths,marks,motion]=s.plot;
 const part=s.animation??1;
 drawModel(h,title,bounds,paths,marks,motion,part,false);
 c.drawImage(h.querySelector('canvas'),255,221,390,244);
 const words=s.plain.split(' ');let line='',y=255;c.font='20px Georgia';
 for(const w of words){if(c.measureText(line+w).width>255){label(line,660,y,20,mint,'normal Georgia',255);y+=24;line=''}line+=w+' '}
 label(line,660,y,20,mint,'normal Georgia',255);
 }else{
 const text=s.plain;
 let lines=[],sz=35;
 do{lines=[];let l='';c.font=sz+'px Georgia';for(const word of text.split(/\s+/)){const test=l?l+' '+word:word;if(l&&c.measureText(test).width>650){lines.push(l);l=word}else l=test}lines.push(l);if(lines.length*sz*1.27<247)break;sz--}while(sz>15);
 const lim=phase===2?lines.length:Math.max(1,Math.ceil(lines.length*(phase?0.68:.35)));
 lines.slice(0,lim).forEach((l,i)=>label(l,260,224+sz+i*sz*1.27,sz,/[=∫≤≥]/.test(l)?'#ffe1a1':'#f6fcf6','normal Georgia',650));
 }
 label('PROFESSOR PIP',43,515,17,gold);label(s.index+'   /   '+s.total,828,516,18,mint,'bold Arial',105);
 c.fillStyle='#2d5156';c.fillRect(260,506,525,5);c.fillStyle=mint;c.fillRect(260,506,525*(s.index-1+(phase+1)/3)/s.total,5)
}
return {paint,picture,webm}
})();
