/* Fresh Foundations · original interactive introductions for UCAT and TMUA.
   Isolated from scored practice, local-only completion/preferences. */
(()=>{
"use strict";
const root=window, D=document;
const colors={mint:"#86edc9",blue:"#75bfff",violet:"#b9a4ff",amber:"#ffce86",rose:"#f6a5a7",ink:"#dce9f4",grid:"#ffffff19"};
const E=(tag,cls,text)=>{const e=D.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e};
function add(p,tag,cls,text){const e=E(tag,cls,text);p.append(e);return e}
function button(p,text,fn,cls="fi-btn"){const b=add(p,"button",cls,text);b.type="button";b.addEventListener("click",fn);return b}
function read(key,fallback){try{return JSON.parse(localStorage.getItem(key)||"null")??fallback}catch{return fallback}}
function write(key,v){try{localStorage.setItem(key,JSON.stringify(v))}catch{}}
const fmt=n=>String(Number(n.toFixed(2)));
const datasets={
 ucat:{name:"UCAT",title:"Thinking under pressure.",sub:"A short course in seeing evidence, testing assumptions, reasoning with numbers and making responsible decisions.",duration:"8–12 min",accent:colors.mint,chapters:[
 {name:"First principles",kind:"welcome",tag:"The four disciplines",title:"Thinking under pressure.",lead:"Good reasoning is not about moving faster at any cost. It is about seeing what matters, choosing a method and checking the result.",note:"Explore a skill or begin the guided sequence. Your answers here are for learning, not a mock score."},
 {name:"Verbal · Evidence",kind:"evidence",tag:"Verbal reasoning",title:"Read for proof, not familiarity.",lead:"A matching word is not a matching claim. Find the sentence that supports the exact statement, then check scope, exceptions and comparisons.",note:"True means the passage guarantees the claim. False means it contradicts it. Can't tell means neither follows.",quiz:{q:"A report states that the new service was trialled in two towns. It gives no results. Statement: The trial was successful.",a:["True","False","Can't tell"],correct:2,why:"The report gives a location, not an outcome. Success is possible but not established."}},
 {name:"Verbal · Quantifiers",kind:"quantifiers",tag:"Verbal reasoning",title:"One word changes everything.",lead:"Some means at least one. Most means more than half, and does not rule out all. All means every member. A stronger claim is not automatically false; it may simply be unsupported.",note:"Look for a countermodel: if the words in the passage can be true while the statement is false, the statement is not guaranteed.",quiz:{q:"The passage says that most of a non-empty group completed a task. The statement says all completed it.",a:["True","False","Can't tell"],correct:2,why:"Most permits both 60% and 100%. Neither all nor not-all is guaranteed."}},
 {name:"Decision · Sets",kind:"venn",tag:"Decision making",title:"Make overlap visible.",lead:"Counting two groups separately counts people in both groups twice. Subtract their intersection once to find the union.",note:"Total = A only + both + B only + neither. A ∪ B counts anyone in at least one group.",quiz:{q:"Of 120 students, 70 take statistics, 55 take ethics and 25 take both. How many take neither?",a:["20","25","45"],correct:0,why:"The union is 70 + 55 − 25 = 100. Subtract from 120 to get 20."}},
 {name:"Quantitative · Percentages",kind:"percent",tag:"Quantitative reasoning",title:"Think in multipliers.",lead:"A rise of p% multiplies a quantity by 1 + p/100. A reduction multiplies it by 1 − p/100. Successive changes act on the new amount, not the original.",note:"Reverse a percentage by dividing by its multiplier. An increase of 20% followed by a decrease of 20% produces 96% of the original.",quiz:{q:"A price is £96 after a 20% reduction. What was the original?",a:["£115.20","£120","£76.80"],correct:1,why:"Divide £96 by 0.8 to reverse the discount: £120."}},
 {name:"Quantitative · Time",kind:"pace",tag:"Quantitative reasoning",title:"Budget your attention.",lead:"A fixed time budget makes every decision about attention matter. Estimate before calculating, flag a slow problem, and leave room to review. A pacing guide is a reference, not a requirement to answer each item in the same time.",note:"This model uses the site's 36-question, 26-minute QR practice format. The average is about 43 seconds per question.",quiz:{q:"You have 8 minutes left and 12 questions remaining. What is the average time available per question?",a:["30 seconds","40 seconds","60 seconds"],correct:1,why:"8 × 60 ÷ 12 = 40 seconds. Allocate flexibly across the remaining questions."}},
 {name:"Judgement · Integrity",kind:"judgement",tag:"Situational judgement",title:"Choose the responsible next step.",lead:"Situational judgement is about context, professional boundaries, honesty and respectful communication. Do not invent details. Consider the immediate issue, your role and an appropriate way to raise a concern.",note:"These educational examples illustrate general professional principles; they are not official UCAT ratings or clinical guidance.",quiz:{q:"A student accidentally sends a private project record to the wrong group. What is the most responsible initial response?",a:["Ignore it if nobody complains","Explain the mistake and report it through the appropriate channel","Ask everyone not to tell the supervisor"],correct:1,why:"Prompt, transparent reporting helps the responsible people limit the impact and decide what to do next."}},
 {name:"Your next move",kind:"finish",tag:"Make it stick",title:"From a method to a habit.",lead:"Use what you have learned on real practice questions. Review the explanation, identify the reasoning error, then revisit the skill in a short targeted set.",note:"Start with accuracy, then build pace. The main workspace records submitted practice and mocks separately from this introduction."}
 ]},
 tmua:{name:"TMUA",title:"Mathematics is reasoning made visible.",sub:"Explore the structures behind the problems: functions, roots, inequalities, vectors, calculus, sequences and proof.",duration:"12–16 min",accent:colors.violet,chapters:[
 {name:"First principles",kind:"welcome",tag:"The mathematical toolkit",title:"Mathematics is reasoning made visible.",lead:"A formula is more than a recipe. It describes a relationship. Change an assumption, watch the structure move, and ask which conclusions survive.",note:"Move through the interactive chapters in any order. No score from this course changes your exam practice history."},
 {name:"Functions · Translation",kind:"translation",tag:"Functions and graphs",title:"A function is a machine for structure.",lead:"For y = f(x − h) + k, horizontal movement comes from replacing the input and vertical movement comes from changing the output. For f(x) = x², the vertex becomes (h, k).",note:"The sign inside the bracket can be surprising: x − h shifts the graph h units to the right when h is positive.",quiz:{q:"The graph y = (x + 3)² − 2 has its vertex at:",a:["(3, −2)","(−3, −2)","(−3, 2)"],correct:1,why:"Rewrite x + 3 as x − (−3). The horizontal shift is −3 and the vertical shift is −2."}},
 {name:"Quadratics · Roots",kind:"roots",tag:"Algebra and discriminants",title:"When do roots disappear?",lead:"For ax² + bx + c = 0 with a ≠ 0, the discriminant Δ = b² − 4ac tells you the number of distinct real roots. Positive gives two, zero gives one repeated root, and negative gives none.",note:"A double root is where the graph touches the horizontal axis. Changing c moves the whole parabola vertically.",quiz:{q:"For 2x² − 4x + 3 = 0, how many distinct real roots are there?",a:["0","1","2"],correct:0,why:"Δ = (−4)² − 4(2)(3) = −8, which is negative."}},
 {name:"Inequalities · Signs",kind:"signs",tag:"Algebra and inequalities",title:"The sign is the solution.",lead:"A product changes sign at a simple root. For (x + 2)(x − 3), the factors have opposite signs between −2 and 3, and the same sign outside that interval.",note:"For a strict inequality, exclude the roots. For ≤ or ≥, include any roots at which the expression is defined.",quiz:{q:"Solve (x + 1)(x − 4) < 0.",a:["x < −1 or x > 4","−1 < x < 4","−1 ≤ x ≤ 4"],correct:1,why:"The product is negative only between its distinct roots; the endpoints make it zero and are excluded."}},
 {name:"Geometry · Rotation",kind:"rotation",tag:"Coordinates and geometry",title:"Transform a point, preserve a distance.",lead:"Rotating (x, y) anticlockwise about the origin through θ produces (x cos θ − y sin θ, x sin θ + y cos θ). The length from the origin is preserved.",note:"At 90°, cos θ = 0 and sin θ = 1, so (x, y) becomes (−y, x). Test the rotation rather than memorising a picture.",quiz:{q:"Rotate (3, −2) anticlockwise through 90° about the origin.",a:["(−2, −3)","(−3, 2)","(2, 3)"],correct:2,why:"Apply (x, y) → (−y, x): (3, −2) → (2, 3)."}},
 {name:"Calculus · Tangents",kind:"tangent",tag:"Differentiation",title:"A derivative measures local change.",lead:"The gradient of the tangent to y = x² at x = t is 2t. A small movement along the horizontal axis is approximately multiplied by that gradient to predict the vertical change.",note:"The tangent line passes through (t, t²), so y − t² = 2t(x − t). It is a local linear approximation, not the original curve.",quiz:{q:"Find the tangent gradient to y = x² + 2x at x = 3.",a:["6","8","11"],correct:1,why:"Differentiate to get 2x + 2. Substitute x = 3 to obtain 8."}},
 {name:"Sequences · Growth",kind:"sequence",tag:"Sequences and series",title:"A ratio shapes a sequence.",lead:"A geometric sequence has terms a, ar, ar², …; its nth term is arⁿ⁻¹. When 0 < r < 1 the positive terms decrease, when r = 1 they are constant, and when r > 1 they grow.",note:"For r ≠ 1, Sₙ = a(1 − rⁿ)/(1 − r). When r = 1, Sₙ = na.",quiz:{q:"Evaluate the sum of the first four terms of a geometric sequence with a = 3 and r = 2.",a:["24","45","48"],correct:1,why:"The terms are 3, 6, 12, 24. Their sum is 45."}},
 {name:"Proof · Counterexample",kind:"proof",tag:"Logic and proof",title:"Prove the implication, not its converse.",lead:"If P implies Q, then P is sufficient for Q and Q is necessary for P. The converse Q implies P need not hold. The contrapositive not-Q implies not-P is equivalent to the original implication.",note:"One counterexample defeats a universal statement. To disprove Q implies P, find a case where Q is true and P is false.",quiz:{q:"For real x, x > 3 implies x² > 9. Which is a counterexample to the converse?",a:["x = 4","x = −4","x = 2"],correct:1,why:"At x = −4, x² = 16 > 9, but x > 3 is false."}},
 {name:"Your next move",kind:"finish",tag:"Make it stick",title:"Move from observing to proving.",lead:"In a mathematical admissions problem, you are often not being asked to calculate a large number. You are being asked to notice structure, rule out possibilities and justify the step that unlocks the answer.",note:"Try the relevant lesson, solve an original question and write a line justifying your crucial step. Keep practising until you can explain why the method works."}
 ]}
};
// v0.7.1: all scenes are mounted at once, in document order.
datasets.ucat.duration="15–20 min";
datasets.tmua.duration="18–25 min";
datasets.ucat.chapters.splice(4,0,
 {name:"Decision · Probability",kind:"probability",tag:"Decision making",title:"Chance is a tree, not a guess.",lead:"When selecting two items without replacement, the second probability depends on the first selection. To find at least one success, calculate the complement: 1 − P(no successes).",note:"If four of ten tokens are green, drawing two non-green tokens has probability (6/10)(5/9). Subtract from one for at least one green.",quiz:{q:"A box holds 3 green and 5 blue tokens. Two are chosen without replacement. What is P(at least one green)?",a:["5/14","9/14","3/8"],correct:1,why:"P(both blue) = (5/8)(4/7) = 5/14. Its complement is 9/14."}});
datasets.ucat.chapters.splice(7,0,
 {name:"Quantitative · Rates",kind:"rates",tag:"Quantitative reasoning",title:"Speed is distance divided by time.",lead:"The average speed over a whole trip depends on time spent in each part. Equal distances at different speeds do not give equal times. Work in consistent units first.",note:"On two equal-distance legs, the average is 2ab/(a+b), not generally (a+b)/2.",quiz:{q:"A cyclist travels 30 km at 15 km/h and 30 km at 30 km/h. What is the overall average speed?",a:["20 km/h","22.5 km/h","25 km/h"],correct:0,why:"Total distance is 60 km; total time is 2 + 1 = 3 hours. Average = 20 km/h."}});
datasets.tmua.chapters.splice(5,0,
 {name:"Geometry · Trigonometry",kind:"trig",tag:"Trigonometry",title:"A circle generates a wave.",lead:"The coordinates of a point on the unit circle are (cos θ, sin θ). As the angle increases, its vertical coordinate traces the sine graph. Both functions repeat every 360° or 2π radians.",note:"The identity sin² θ + cos² θ = 1 is Pythagoras on the unit circle.",quiz:{q:"For an obtuse angle θ, sin θ = 3/5. What is cos θ?",a:["4/5","−4/5","−3/5"],correct:1,why:"cos² θ = 1 − 9/25 = 16/25. Cosine is negative for an obtuse angle, so −4/5."}});
datasets.tmua.chapters.splice(7,0,
 {name:"Calculus · Integration",kind:"integral",tag:"Integration",title:"Build an area from tiny rectangles.",lead:"A definite integral measures signed area. For y = x² from x = 0 to x = 2, split the interval into equal widths and sum rectangle areas. Increasing the number of rectangles improves the approximation.",note:"∫₀² x² dx = [x³/3]₀² = 8/3. The midpoint sum here approaches the exact value from below.",quiz:{q:"What is the exact area under y = 3x² from x = 0 to x = 2?",a:["4","8","12"],correct:1,why:"The antiderivative is x³. Evaluating from 0 to 2 gives 8."}});
const worked={
 evidence:["A survey found that 62% of respondents preferred the new layout.","Do not read that as 62% of everybody. The evidence describes the respondents, not necessarily the entire population."],
 quantifiers:["Most A are B. Most A are C.","Within the same non-empty group A, both subsets contain more than half. Therefore some A must be both B and C."],
 venn:["60 in A + 45 in B − 20 in both = 85 in either.","The remaining 15 of 100 belong to neither group. The overlap belongs to both circles, but counts once in the union."],
 probability:["P(at least one green) = 1 − P(both non-green).","The complement groups all the other outcomes together, so it is often faster than listing each route."],
 percent:["£150 reduced by 10%, then increased by 10% = £148.50.","Multiplying by 0.9 then 1.1 gives 0.99. Equal percentages in opposite directions do not cancel."],
 pace:["30 seconds saved on 6 quick items = 3 minutes.","Use that extra time on harder problems; don't force the same pace on every question."],
 rates:["60 km at 30 km/h takes 2 h; 60 km at 60 km/h takes 1 h.","120 ÷ 3 = 40 km/h. The slower leg uses twice as much time."],
 judgement:["A colleague notices a mistaken entry on a shared record.","Address the error constructively and follow the relevant reporting process. Hiding it prevents correction and learning."],
 translation:["y = (x + 2)² + 3","The vertex is (−2, 3). The entire curve moves left by 2, then up by 3."],
 roots:["x² − 6x + 9 = (x − 3)²","Δ = 36 − 36 = 0. There is one distinct real root at 3; the curve is tangent to the x-axis."],
 signs:["(x − 1)²(x + 2) < 0","The double root at 1 does not change the sign. The product is negative for x < −2 only."],
 rotation:["Rotate (1, 2) through 180° about the origin.","The image is (−1, −2). Its distance from the origin is still √5."],
 trig:["sin 150° = sin 30° = 1/2.","Both points have the same vertical coordinate. Their horizontal coordinates have opposite signs."],
 tangent:["For f(x)=x², f(t+h)−f(t) = 2th+h².","Divide by h ≠ 0, then let h approach 0. The slope tends to 2t."],
 integral:["A rectangle sum uses height × width for each strip.","The integral adds those strips in the limiting case; it does not depend on an arbitrary choice of finite widths."],
 sequence:["2 + 4 + 8 + 16 + 32 = 62","Double the sum and subtract the original: 2S − S = 64 − 2 = 62."],
 proof:["If x is a multiple of 6, then x is a multiple of 3.","The converse is not true: x = 3 is a counterexample. Prove the original using x = 6k = 3(2k)."]
};
function slider(p,label,min,max,step,value,onChange){
 const wrap=add(p,"label","fi-slider");const row=add(wrap,"span","fi-slider-top");add(row,"span","",label);const out=add(row,"output","",fmt(value));const input=add(wrap,"input","");input.type="range";input.min=min;input.max=max;input.step=step;input.value=value;input.setAttribute("aria-label",label);input.addEventListener("input",()=>{out.textContent=fmt(+input.value);onChange(+input.value)});return input
}
function live(p,text=""){const box=add(p,"div","fi-live",text);box.setAttribute("aria-live","polite");return box}
function chip(p,text){return add(p,"span","fi-chip",text)}
function stat(p,label,value){const e=add(p,"div","fi-stat");add(e,"small","",label);return add(e,"strong","",value)}
function graph(p,desc){const cv=add(p,"canvas","fi-graph");cv.width=800;cv.height=440;cv.setAttribute("role","img");cv.setAttribute("aria-label",desc);return cv}
function context(cv){try{return cv.getContext("2d")}catch{return null}}
function axes(cv,xmin,xmax,ymin,ymax,equal=false){
 const c=context(cv);if(!c)return null;const W=cv.width,H=cv.height;let l=55,r=W-24,t=26,b=H-40;
 if(equal){const rangeX=xmax-xmin,rangeY=ymax-ymin,scale=Math.min((r-l)/rangeX,(b-t)/rangeY),pw=rangeX*scale,ph=rangeY*scale;l=(W-pw)/2;r=l+pw;t=(H-ph)/2;b=t+ph;}
 const X=x=>l+(x-xmin)/(xmax-xmin)*(r-l),Y=y=>b-(y-ymin)/(ymax-ymin)*(b-t);
 c.clearRect(0,0,W,H);c.font="16px system-ui";c.lineWidth=1;c.fillStyle=colors.ink;
 for(let x=Math.ceil(xmin);x<=xmax;x++){c.strokeStyle=colors.grid;c.beginPath();c.moveTo(X(x),t);c.lineTo(X(x),b);c.stroke();if(x!==0)c.fillText(String(x),X(x)-7,Math.min(b-3,Y(0)+22));}
 for(let y=Math.ceil(ymin);y<=ymax;y++){c.strokeStyle=colors.grid;c.beginPath();c.moveTo(l,Y(y));c.lineTo(r,Y(y));c.stroke();if(y!==0&&((ymax-ymin)<=12||y%2===0))c.fillText(String(y),Math.max(l+2,X(0)-31),Y(y)-4);}
 c.strokeStyle="#a9c0d6";c.lineWidth=1.8;c.beginPath();c.moveTo(l,Y(0));c.lineTo(r,Y(0));c.moveTo(X(0),t);c.lineTo(X(0),b);c.stroke();c.fillStyle=colors.ink;c.fillText("x",r-12,Y(0)-9);c.fillText("y",X(0)+9,t+15);c.save();c.beginPath();c.rect(l,t,r-l,b-t);c.clip();
 const line=(x1,y1,x2,y2,color,width=3,dash=[])=>{c.setLineDash(dash);c.strokeStyle=color;c.lineWidth=width;c.beginPath();c.moveTo(X(x1),Y(y1));c.lineTo(X(x2),Y(y2));c.stroke();c.setLineDash([])};
 const curve=(fn,color,width=4,dash=[])=>{c.strokeStyle=color;c.lineWidth=width;c.setLineDash(dash);c.beginPath();for(let i=0;i<=500;i++){const x=xmin+(xmax-xmin)*i/500,y=fn(x);if(i===0)c.moveTo(X(x),Y(y));else c.lineTo(X(x),Y(y))}c.stroke();c.setLineDash([])};
 const point=(x,y,color,label)=>{c.fillStyle=color;c.beginPath();c.arc(X(x),Y(y),7,0,Math.PI*2);c.fill();if(label){c.font="bold 17px system-ui";c.fillText(label,X(x)+10,Y(y)-10)}};
 return {c,X,Y,line,curve,point,done:()=>c.restore()}
}
function bar(p,name,amount,max,color){const e=add(p,"div","fi-bar");const row=add(e,"div","fi-bar-label");add(row,"span","",name);const v=add(row,"strong","",amount);const track=add(e,"div","fi-bar-track");const fill=add(track,"div","fi-bar-fill");fill.style.background=color;const update=n=>{fill.style.width=Math.max(0,Math.min(100,n/max*100))+"%";v.textContent=fmt(n)};update(amount);return update}
function demo(p,lesson,subject,navigate,model){
 add(p,"div","fi-demo-head",lesson.kind==="welcome"?"Explore the course":lesson.kind==="finish"?"Your learning route":"Try it yourself");
 switch(lesson.kind){
 case "welcome":{
 const visual=add(p,"div","fi-orbit-map");const center=add(visual,"div","fi-orbit-center");add(center,"span","","FRESH");add(center,"strong","",subject.name);add(center,"small","","FOUNDATIONS");const skills=subject.name==="UCAT"?[[1,"Evidence"],[3,"Logic"],[4,"Numbers"],[6,"Judgement"]]:[[1,"Functions"],[2,"Algebra"],[4,"Geometry"],[5,"Calculus"],[6,"Sequences"],[7,"Proof"]];const orbit=add(visual,"div","fi-orbit-skills");skills.forEach(([i,name],j)=>{const b=button(orbit,name,()=>navigate(i),"fi-orbit-button");b.style.setProperty("--orb-color",Object.values(colors)[j%6]);b.style.setProperty("--orb-angle",(j*360/skills.length)+"deg");b.setAttribute("aria-label","Explore "+name)});
 add(p,"p","fi-hint","Choose any concept above, or continue in order. Each chapter has an explanation, a model or decision, and a knowledge check.");break}
 case "evidence":{
 const passage=add(p,"div","fi-passage");add(passage,"small","","Practice passage");const lines=["The city piloted a new evening bus route for six weeks.","Passenger numbers increased by 18% on weekdays.","The report did not compare weekend passenger numbers."];const selected=live(p,"Select the sentence that tells you what the report measured.");lines.forEach((line,i)=>button(passage,line,()=>{selected.textContent=i===1?"Evidence found: 18% is explicitly limited to weekdays. A weekend comparison is not established.":i===2?"This identifies a limitation. The report gives no weekend comparison.":"This states the duration and purpose, not the measured increase."},"fi-evidence-line"));break}
 case "quantifiers":{
 let m=7;const people=add(p,"div","fi-token-grid");const tokens=Array.from({length:10},(_,i)=>add(people,"div","fi-token",String(i+1)));const out=live(p);function draw(){tokens.forEach((t,i)=>{t.dataset.active=String(i<m);t.setAttribute("aria-label","Sample "+(i+1)+(i<m?" passed":" did not pass"))});out.textContent=m+" out of 10 passed. "+(m>5?"Most passed. ":"Most did not pass or only half passed. ")+(m===10?"All passed too.":m>5?"Not all passed.":"")}slider(p,"Number passing",0,10,1,m,v=>{m=v;draw()});draw();add(p,"p","fi-hint","Set the count to 6, then 10. Both satisfy 'most', but the second also satisfies 'all'.");break}
 case "venn":{
 let o=20;const cv=graph(p,"Interactive Venn diagram for groups A and B");const out=live(p);function draw(){const c=context(cv);if(c){c.clearRect(0,0,800,440);const ra=145,rb=ra*Math.sqrt(45/60),scale=Math.PI*ra*ra/60,target=o*scale;
 function overlap(d){if(d<=ra-rb)return Math.PI*rb*rb;if(d>=ra+rb)return 0;const aa=Math.acos((d*d+ra*ra-rb*rb)/(2*d*ra)),bb=Math.acos((d*d+rb*rb-ra*ra)/(2*d*rb));return ra*ra*aa+rb*rb*bb-.5*Math.sqrt(Math.max(0,(-d+ra+rb)*(d+ra-rb)*(d-ra+rb)*(d+ra+rb)))}
 let lo=ra-rb,hi=ra+rb;for(let j=0;j<40;j++){const mid=(lo+hi)/2;if(overlap(mid)>target)lo=mid;else hi=mid}const d=(lo+hi)/2,xa=400-(d+rb-ra)/2,xb=xa+d,y=205;
 c.strokeStyle="#6f859a";c.strokeRect(42,30,716,365);for(const [x,r,col] of [[xa,ra,colors.blue],[xb,rb,colors.violet]]){c.globalAlpha=.26;c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill();c.globalAlpha=1;c.strokeStyle=col;c.lineWidth=3;c.stroke()}
 c.textAlign="center";c.fillStyle=colors.ink;c.font="20px system-ui";c.fillText("A: 60",215,58);c.fillText("B: 45",585,58);
 c.font="bold 28px system-ui";if(60-o>0)c.fillText(60-o,(xa-ra+xb-rb)/2,y+8);c.fillText(o,(Math.max(xa-ra,xb-rb)+Math.min(xa+ra,xb+rb))/2,y+8);if(45-o>0&&xb+rb-xa-ra>28)c.fillText(45-o,(xa+ra+xb+rb)/2,y+8);
 c.font="17px system-ui";c.fillText("A only: "+(60-o)+"     Both: "+o+"     B only: "+(45-o)+"     Neither: "+(o-5),400,378);c.textAlign="start"}out.textContent="A only "+(60-o)+" · Both "+o+" · B only "+(45-o)+" · Neither "+(o-5)+". Union = "+(105-o)+".";cv.setAttribute("aria-label",out.textContent)}slider(p,"Intersection A ∩ B",5,45,1,o,v=>{o=v;draw()});draw();add(p,"p","fi-hint","Circle areas represent the fixed group sizes. Drag the slider to change their overlap. Total population: 100.");break}
 case "percent":{
 let rise=20,drop=20;const stats=add(p,"div","fi-stats");const a=stat(stats,"Original","100"),b=stat(stats,"After increase","120"),c=stat(stats,"After decrease","96");const bars=add(p,"div","fi-bars");const B=[bar(bars,"Original",100,160,colors.blue),bar(bars,"After increase",120,160,colors.mint),bar(bars,"After decrease",96,160,colors.violet)];const out=live(p);function draw(){const mid=100*(1+rise/100),end=mid*(1-drop/100);b.textContent=fmt(mid);c.textContent=fmt(end);B[1](mid);B[2](end);out.textContent="100 × "+fmt(1+rise/100)+" × "+fmt(1-drop/100)+" = "+fmt(end)+" · net change "+(end>=100?"+":"")+fmt(end-100)+"%."}slider(p,"Increase (%)",0,60,5,rise,v=>{rise=v;draw()});slider(p,"Decrease (%)",0,60,5,drop,v=>{drop=v;draw()});draw();break}
 case "pace":{
 let mins=10,answered=14;const stats=add(p,"div","fi-stats");const time=stat(stats,"Time remaining",""),q=stat(stats,"Questions left",""),rate=stat(stats,"Seconds per item","");const timeline=add(p,"div","fi-bars");const elapsed=bar(timeline,"Time elapsed (%)",0,100,colors.blue),complete=bar(timeline,"Items completed (%)",0,100,colors.mint);const out=live(p);function draw(){const rem=36-answered,t=26-mins;time.textContent=t+" min";q.textContent=String(rem);rate.textContent=rem?fmt(60*t/rem):"—";elapsed(mins/26*100);complete(answered/36*100);const target=36*mins/26;out.textContent=rem===0?"All questions visited. Use any remaining time to review.":t===0?"The time budget has ended.":"At a uniform pace, "+fmt(target)+" items would be completed. You have "+rem+" left. "+(answered>=target?"You are at or ahead of this guide.":"Consider flagging a slow item and returning later.")}slider(p,"Minutes elapsed",0,26,1,mins,v=>{mins=v;draw()});slider(p,"Questions completed",0,36,1,answered,v=>{answered=v;draw()});draw();break}
 case "judgement":{
 add(p,"div","fi-passage","A teammate asks you to add their name to a clinical placement reflection even though they did not contribute. They say it is just a small administrative detail.");const options=[["Agree so the team avoids conflict.","This prioritises convenience over honesty."],["Explain why the record must be accurate and seek appropriate guidance if the concern remains.","This respects the teammate and protects the accuracy of the record."],["Publicly accuse the teammate in front of everyone.","This may escalate unnecessarily and fails to handle the concern respectfully."]];const out=live(p,"Choose a response to explore its consequences.");options.forEach(([label,reason],i)=>button(p,label,()=>{out.textContent=reason;out.dataset.tone=i===1?"positive":"review"},"fi-evidence-line"));break}
 case "translation":{
 let h=1,k=-1;const cv=graph(p,"Parabola with movable vertex");const out=live(p);function draw(){const a=axes(cv,-6,6,-5,9);if(a){a.curve(x=>x*x,"#7e91aa",2,[7,7]);a.curve(x=>(x-h)**2+k,colors.violet);a.point(h,k,colors.mint);a.done()}out.textContent="y = (x − ("+fmt(h)+"))² + ("+fmt(k)+") · vertex ("+fmt(h)+", "+fmt(k)+").";cv.setAttribute("aria-label",out.textContent)}slider(p,"Horizontal shift h",-3,3,.5,h,v=>{h=v;draw()});slider(p,"Vertical shift k",-3,3,.5,k,v=>{k=v;draw()});draw();add(p,"p","fi-hint","Dashed curve: y = x². Solid curve: your transformed function.");break}
 case "roots":{
 let c=0;const cv=graph(p,"Quadratic and real roots");const out=live(p);function draw(){const a=axes(cv,-5,5,-5,9),d=4-4*c;if(a){a.curve(x=>x*x-2*x+c,colors.violet);if(d>=0){a.point(1-Math.sqrt(1-c),0,colors.mint);if(d>0)a.point(1+Math.sqrt(1-c),0,colors.mint)}a.done()}const roots=d>0?"Roots "+fmt(1-Math.sqrt(1-c))+" and "+fmt(1+Math.sqrt(1-c)):d===0?"One repeated root at x = 1":"No real roots";out.textContent="Δ = "+fmt(d)+" · "+roots;cv.setAttribute("aria-label",out.textContent)}slider(p,"Constant c in x² − 2x + c",-3,5,.5,c,v=>{c=v;draw()});draw();break}
 case "signs":{
 let x=0;const cv=graph(p,"Product (x + 2)(x − 3) and its selected point");const out=live(p);const strips=add(p,"div","fi-signstrip");["x < −2","−2 < x < 3","x > 3"].forEach((s,i)=>{const c=add(strips,"div",i===1?"fi-neg":"fi-pos");add(c,"strong","",i===1?"−":"+");add(c,"small","",s)});function draw(){const value=(x+2)*(x-3),a=axes(cv,-5,5,-9,10);if(a){a.curve(t=>(t+2)*(t-3),colors.violet);a.point(-2,0,colors.mint);a.point(3,0,colors.mint);a.point(x,value,value<0?colors.rose:colors.mint);a.done()}out.textContent="At x = "+fmt(x)+", the product is "+fmt(value)+". "+(value<0?"The strict inequality < 0 holds.":value===0?"This is a root, excluded from < 0.":"The product is positive.");cv.setAttribute("aria-label",out.textContent)}slider(p,"Test value x",-4,5,.5,x,v=>{x=v;draw()});draw();break}
 case "rotation":{
 let theta=45;const cv=graph(p,"Point (2,1) rotated about the origin");const out=live(p);function draw(){const t=theta*Math.PI/180,x=2*Math.cos(t)-Math.sin(t),y=2*Math.sin(t)+Math.cos(t),a=axes(cv,-4,4,-4,4,true);if(a){const {c,X,Y}=a;c.strokeStyle="#ffffff34";c.setLineDash([7,6]);c.beginPath();c.arc(X(0),Y(0),X(Math.sqrt(5))-X(0),0,2*Math.PI);c.stroke();c.setLineDash([]);a.line(0,0,2,1,colors.blue);a.line(0,0,x,y,colors.mint);a.point(2,1,colors.blue,"P");a.point(x,y,colors.mint,"P′");a.done()}out.textContent=theta+"° · P′ = ("+fmt(x)+", "+fmt(y)+") · distance from origin = √5 ≈ "+fmt(Math.sqrt(5));cv.setAttribute("aria-label",out.textContent)}slider(p,"Anticlockwise rotation (degrees)",0,360,15,theta,v=>{theta=v;draw()});draw();break}
 case "tangent":{
 let t=1;const cv=graph(p,"Curve y = x² and tangent at a movable point");const out=live(p);function draw(){const a=axes(cv,-4,4,-3,9);if(a){a.curve(x=>x*x,colors.violet);a.curve(x=>2*t*x-t*t,colors.mint,3,[8,5]);a.point(t,t*t,colors.amber);a.done()}out.textContent="At x = "+fmt(t)+": tangent gradient "+fmt(2*t)+" · point ("+fmt(t)+", "+fmt(t*t)+"). Tangent: y = "+fmt(2*t)+"x − "+fmt(t*t)+".";cv.setAttribute("aria-label",out.textContent)}slider(p,"Point of tangency t",-2.5,2.5,.25,t,v=>{t=v;draw()});draw();add(p,"p","fi-hint","The dashed tangent rotates with the slope. At t = 0, the gradient is zero.");break}
 case "sequence":{
 let r=1.5;const row=add(p,"div","fi-token-grid fi-series");const cells=Array.from({length:5},(_,i)=>{const e=add(row,"div","fi-term");add(e,"small","","a"+(i+1));return add(e,"strong","","")});const out=live(p);const bars=add(p,"div","fi-bars");const bs=cells.map((_,i)=>bar(bars,"Term "+(i+1),0,32,colors.violet));function draw(){const values=cells.map((_,i)=>2*r**i);values.forEach((v,i)=>{cells[i].textContent=fmt(v);bs[i](v)});out.textContent="a = 2 · ratio "+fmt(r)+" · fifth term "+fmt(values[4])+" · sum of first five "+fmt(values.reduce((a,b)=>a+b,0))+"."}slider(p,"Common ratio r",.5,2,.25,r,v=>{r=v;draw()});draw();break}
 case "proof":{
 add(p,"div","fi-passage","P: n is divisible by 4.\nQ: n is divisible by 2.\nClaim: P ⇒ Q.");const grid=add(p,"div","fi-token-grid fi-proof-grid");const out=live(p,"Select an integer. Try to find one where Q is true but P is false.");for(let n=1;n<=12;n++){button(grid,String(n),()=>{const P=n%4===0,Q=n%2===0;out.textContent="n = "+n+" · P "+(P?"true":"false")+" · Q "+(Q?"true":"false")+". "+(Q&&!P?"Counterexample to Q ⇒ P.":P?"This satisfies the original implication and its converse in this case.":"This is not a counterexample to the converse.");out.dataset.tone=Q&&!P?"positive":"review"},"fi-token-button")}add(p,"p","fi-hint","The finite examples help you see the pattern; a proof for every integer follows by writing n = 4k = 2(2k).");break}
 case "probability":{
 let n=4;const stats=add(p,"div","fi-stats");const first=stat(stats,"First non-green",""),second=stat(stats,"Second non-green",""),result=stat(stats,"At least one green","");const grid=add(p,"div","fi-token-grid"),tokens=Array.from({length:10},(_,i)=>add(grid,"div","fi-token",String(i+1)));const out=live(p);
 function draw(){tokens.forEach((e,i)=>{e.dataset.active=String(i<n);e.setAttribute("aria-label","Token "+(i+1)+(i<n?" green":" non-green"))});first.textContent=(10-n)+"/10";second.textContent=(9-n)+"/9";const probability=1-(10-n)*(9-n)/90;result.textContent=fmt(100*probability)+"%";out.textContent="1 − ("+(10-n)+"/10 × "+(9-n)+"/9) = "+fmt(probability);}
 slider(p,"Green tokens in a set of 10",1,9,1,n,v=>{n=v;draw()});draw();break}
 case "rates":{
 let a=30,b=60;const stats=add(p,"div","fi-stats");const s1=stat(stats,"First 60 km",""),s2=stat(stats,"Second 60 km",""),avg=stat(stats,"Average speed","");const bars=add(p,"div","fi-bars");const b1=bar(bars,"First leg hours",2,6,colors.blue),b2=bar(bars,"Second leg hours",1,6,colors.mint),out=live(p);
 function draw(){let t1=60/a,t2=60/b;s1.textContent=fmt(t1)+" h";s2.textContent=fmt(t2)+" h";avg.textContent=fmt(120/(t1+t2))+" km/h";b1(t1);b2(t2);out.textContent="120 km ÷ ("+fmt(t1)+" + "+fmt(t2)+") h = "+fmt(120/(t1+t2))+" km/h";}
 slider(p,"First leg speed (km/h)",10,100,5,a,v=>{a=v;draw()});slider(p,"Second leg speed (km/h)",10,100,5,b,v=>{b=v;draw()});draw();break}
 case "trig":{
 let theta=60;const cv=graph(p,"Unit circle and sine wave");const out=live(p);function draw(){const c=context(cv),t=theta*Math.PI/180,co=Math.cos(t),si=Math.sin(t);if(c){c.clearRect(0,0,800,440);const cx=180,cy=210,R=125;c.strokeStyle="#ffffff50";c.lineWidth=2;c.beginPath();c.arc(cx,cy,R,0,Math.PI*2);c.stroke();c.beginPath();c.moveTo(cx-R-20,cy);c.lineTo(770,cy);c.moveTo(cx,cy-R-20);c.lineTo(cx,cy+R+20);c.stroke();c.strokeStyle=colors.violet;c.lineWidth=4;c.beginPath();for(let i=0;i<=360;i++){let x=350+i*1.1,y=cy-R*Math.sin(i*Math.PI/180);i?c.lineTo(x,y):c.moveTo(x,y)}c.stroke();const x=cx+R*co,y=cy-R*si;c.strokeStyle=colors.mint;c.beginPath();c.moveTo(cx,cy);c.lineTo(x,y);c.lineTo(350+theta*1.1,y);c.stroke();c.fillStyle=colors.amber;for(const px of [x,350+theta*1.1]){c.beginPath();c.arc(px,y,7,0,Math.PI*2);c.fill()}c.fillStyle=colors.ink;c.font="18px system-ui";c.fillText("0°",350,cy+24);c.fillText("360°",710,cy+24);}
 out.textContent=theta+"° · cos θ = "+fmt(co)+" · sin θ = "+fmt(si)+" · sin² θ + cos² θ = 1.";cv.setAttribute("aria-label",out.textContent);}
 slider(p,"Angle θ (degrees)",0,360,15,theta,v=>{theta=v;draw()});draw();break}
 case "integral":{
 let n=4;const cv=graph(p,"Midpoint rectangles approximating area under y = x²");const out=live(p);function draw(){const a=axes(cv,0,2.4,0,5),dx=2/n;let sum=0;for(let i=0;i<n;i++){let x=i*dx,y=(x+dx/2)**2;sum+=y*dx;if(a){const {c,X,Y}=a;c.fillStyle="#b9a4ff38";c.fillRect(X(x),Y(y),X(x+dx)-X(x),Y(0)-Y(y));c.strokeStyle=colors.violet;c.strokeRect(X(x),Y(y),X(x+dx)-X(x),Y(0)-Y(y))}}if(a){a.curve(x=>x*x,colors.mint);a.done()}out.textContent=n+" midpoint rectangles · estimate "+fmt(sum)+" · exact 8/3 ≈ 2.67 · absolute error "+(8/3-sum).toFixed(4);cv.setAttribute("aria-label",out.textContent);}
 slider(p,"Number of rectangles",2,40,2,n,v=>{n=v;draw()});draw();break}
 case "finish":{
 const total=subject.chapters.filter(x=>x.quiz).length,checked=Object.keys(model.answers).length,correct=subject.chapters.filter((x,i)=>x.quiz&&model.answers[i]===x.quiz.correct).length;
 const stats=add(p,"div","fi-stats");stat(stats,"Checks attempted",checked+" / "+total);stat(stats,"Currently correct",correct+" / "+checked);stat(stats,"Chapters visited",model.visited.size+" / "+subject.chapters.length);
 const tasks=subject.name==="UCAT"?["Try a section practice set","Use explanations to inspect mistakes","Build a timed routine"]:["Practise a topic from the course","Explain why a solution works","Try a timed paper"];
 tasks.forEach((task,i)=>{const r=add(p,"div","fi-route-step");add(r,"span","",String(i+1));add(r,"strong","",task)});add(p,"p","fi-hint","This result is a formative check only. You can go back to any chapter and try again.");break}
 }
}
/* Immersive, original procedural hero. No external assets or animation library. */
function heroArt(parent,which,reduced){
 const surface=add(parent,"div","fj-art");const cv=add(surface,"canvas","fj-art-canvas");cv.setAttribute("role","img");
 const modes=which==="tmua"?[
  ["Parametric helix","A helix follows x = cos t, y = sin t, z = t (shown with scaled axes). One parameter specifies three coordinates."],
  ["Torus knot","A closed curve can wind around a torus in two directions. Two different frequencies create its shape."],
  ["Saddle surface","The surface z = x² − y² rises along one axis and falls along the other."]
 ]:[
  ["Signal and noise","A schematic evidence filter: many candidate details converge into coherent streams. Only relevant evidence supports a claim."],
  ["Overlapping groups","Two sets can share members. The intersection belongs to both, while the union counts each member once."],
  ["Decision pathways","A branching network represents possible choices. Conditions narrow the options; evidence determines which remain."]
 ];
 const caption=add(surface,"div","fj-art-caption");const title=add(caption,"strong","","");const explanation=add(caption,"p","","");
 const controls=add(surface,"div","fj-art-controls");const prev=button(controls,"← Model",()=>switchMode(-1),"fi-btn fi-quiet");const next=button(controls,"Next model →",()=>switchMode(1),"fi-btn fi-quiet");const pause=button(controls,reduced?"Play motion":"Pause motion",()=>{paused=!paused;pause.textContent=paused?"Play motion":"Pause motion";pause.setAttribute("aria-pressed",String(paused));if(!paused&&visible)start()},"fi-btn fi-quiet");
 add(surface,"p","fj-art-hint","Drag to rotate · tap the model to transform it.");
 const c=context(cv);let mode=0,previous=0,morph=1,angle=0.4,pitch=.28,paused=reduced,visible=true,raf=0,last=0,drag=null,w=800,h=600;
 const N=which==="tmua"?1300:1150,TAU=2*Math.PI;
 function rand(i,j){const k=Math.sin(i*127.1+j*311.7)*43758.5453;return k-Math.floor(k)}
 function xyz(i,m){
  const u=i/(N-1),r=rand(i,1),s=rand(i,2),o=rand(i,3);
  if(which==="tmua"){
   if(m===0){const t=u*TAU*3,rad=1.08+(r-.5)*.16;return [rad*Math.cos(t),rad*Math.sin(t),3.2*(u-.5)+(s-.5)*.10]}
   if(m===1){const t=u*TAU,rad=1.14+.45*Math.cos(3*t);return [(rad+(r-.5)*.07)*Math.cos(2*t),(rad+(s-.5)*.07)*Math.sin(2*t),.62*Math.sin(3*t)+(o-.5)*.07]}
   const x=(r-.5)*2.9,y=(s-.5)*2.9;return [x,y,(x*x-y*y)*.46]
  }else{
   if(m===0){const lane=i%4,theta=lane*TAU/4+u*TAU*1.28,rad=1.35*(1-u)+.22,noise=(1-u)*.38;return [Math.cos(theta)*rad+(r-.5)*noise,Math.sin(theta)*rad+(s-.5)*noise,2.9*(u-.5)+(o-.5)*noise]}
   if(m===1){const set=i%2,a=r*TAU,R=.95*Math.sqrt(s),x=(set? .52:-.52)+R*Math.cos(a),y=R*Math.sin(a);return [x,y,(o-.5)*.23]}
   const branch=i%8,level=Math.floor(u*4),v=u*4-level,x=(branch-3.5)/2.5;return [(level*x/3)*(0.65+v*.35)+(r-.5)*.04,1.4-u*2.8,(s-.5)*.35+Math.sin(branch)*.24*level/3]
  }
 }
 const shapes=modes.map((_,m)=>Array.from({length:N},(_,i)=>xyz(i,m)));
 function switchMode(step){previous=mode;mode=(mode+step+modes.length)%modes.length;morph=paused?1:0;updateCaption();if(paused)draw(0);else start()}
 function updateCaption(){title.textContent=modes[mode][0];explanation.textContent=modes[mode][1];cv.setAttribute("aria-label",modes[mode].join(". "));}
 function size(){const rect=cv.getBoundingClientRect?.();if(rect?.width&&rect?.height){w=rect.width;h=rect.height}const dpr=Math.min(root.devicePixelRatio||1,2);cv.width=Math.round(w*dpr);cv.height=Math.round(h*dpr);if(c)c.setTransform(dpr,0,0,dpr,0,0);draw(0)}
 function draw(dt){if(!c)return;if(!paused){angle+=dt*.00023;morph=Math.min(1,morph+dt/1000)}const mix=morph*morph*(3-2*morph);c.clearRect(0,0,w,h);
  const cx=w*.5,cy=h*.48,scale=Math.min(w,h)*.258,ca=Math.cos(angle),sa=Math.sin(angle),cp=Math.cos(pitch),sp=Math.sin(pitch);
  c.strokeStyle=which==="tmua"?"#b9a4ff25":"#86edc925";c.lineWidth=1;for(let i=1;i<4;i++){c.beginPath();c.ellipse(cx,cy,scale*(.62+i*.48),scale*(.26+i*.20),-.25,0,TAU);c.stroke()}
  const pts=[];for(let i=0;i<N;i++){const a=shapes[previous][i],b=shapes[mode][i],x=a[0]+(b[0]-a[0])*mix,y=a[1]+(b[1]-a[1])*mix,z=a[2]+(b[2]-a[2])*mix,xx=x*ca-z*sa,zz=x*sa+z*ca,yy=y*cp-zz*sp,depth=y*sp+zz*cp,k=3.8/(3.8+depth);pts.push([cx+xx*scale*k,cy+yy*scale*k,depth,k,i])}
  pts.sort((a,b)=>b[2]-a[2]);for(const [x,y,z,k,i] of pts){const alpha=Math.max(.22,Math.min(.95,.72-z*.17));c.globalAlpha=alpha;c.fillStyle=which==="tmua"?(i%5===0?"#e7b3ff":i%3===0?"#91c4ff":"#cbb6ff"):(i%5===0?"#ffd29e":i%3===0?"#64baf0":"#91f0c7");c.beginPath();c.arc(x,y,(1.02+rand(i,4)*1.15)*k,0,TAU);c.fill()}c.globalAlpha=1;
 }
 function frame(now){raf=0;if(!visible||paused||!surface.isConnected){last=0;return}const dt=last?Math.min(40,now-last):16;last=now;draw(dt);raf=root.requestAnimationFrame(frame)}
 function start(){if(c&&!paused&&visible&&!raf&&root.requestAnimationFrame){last=0;raf=root.requestAnimationFrame(frame)}}
 cv.addEventListener("pointerdown",e=>{drag={x:e.clientX,y:e.clientY,moved:false};cv.setPointerCapture?.(e.pointerId)});
 cv.addEventListener("pointermove",e=>{if(!drag)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(Math.abs(dx)+Math.abs(dy)>2)drag.moved=true;angle+=dx*.012;pitch=Math.max(-1.25,Math.min(1.25,pitch+dy*.008));drag.x=e.clientX;drag.y=e.clientY;draw(0)});
 cv.addEventListener("pointerup",()=>{if(drag&&!drag.moved)switchMode(1);drag=null});cv.addEventListener("pointercancel",()=>{drag=null});
 let ro,io;if(root.ResizeObserver){ro=new root.ResizeObserver(size);ro.observe(surface)}if(root.IntersectionObserver){io=new root.IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(visible)start();else if(raf){root.cancelAnimationFrame(raf);raf=0;last=0}});io.observe(surface)}
 updateCaption();size();start();pause.setAttribute("aria-pressed",String(paused));
 return {stop(){if(raf)root.cancelAnimationFrame(raf);ro?.disconnect();io?.disconnect();visible=false},motion(on){paused=!on;pause.textContent=paused?"Play motion":"Pause motion";pause.setAttribute("aria-pressed",String(paused));if(paused){if(raf)root.cancelAnimationFrame(raf);raf=0;morph=1;draw(0)}else start()}};
}
function open(which,force=false){
 const subject=datasets[which];if(!subject||!D.body)return false;
 if(D.getElementById("fresh-foundations"))return true;
 const key="fresh-journey-071-"+which;
 if(!force&&read(key,false))return false;
 if(!force&&which==="ucat"&&(read("fresh-ucat-v094-session",null)||read("fresh-ucat-v095-full",null)))return false;
 if(!force&&which==="tmua"&&location.hash&&!/^#(?:home|TMUA)$/i.test(location.hash))return false;
 let reduced=!!root.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
 const model={index:0,visited:new Set([0]),answers:{}},cleanup=[],scenes=[],buttons=[],demos=[],summary={};
 const oldFocus=D.activeElement,oldOverflow=D.body.style.overflow;
 const others=[...D.body.children].map(e=>[e,e.inert]);others.forEach(([e])=>{e.inert=true});D.body.style.overflow="hidden";
 const overlay=add(D.body,"div","fi-overlay fj-overlay");overlay.id="fresh-foundations";overlay.dataset.subject=which;overlay.dataset.motion=String(!reduced);overlay.setAttribute("role","dialog");overlay.setAttribute("aria-modal","true");overlay.setAttribute("aria-label",subject.name+" interactive journey v0.7.1");overlay.style.setProperty("--fi-accent",subject.accent);
 const head=add(overlay,"header","fi-header fj-header");const brand=add(head,"div","fi-brand");add(brand,"strong","","fresh.");add(brand,"span","","/ "+subject.name+" Journey");add(brand,"small","fj-version","v0.7.1");
 const actions=add(head,"div","fi-header-actions");add(actions,"span","fi-duration",subject.duration+" · self-paced");
 const motion=button(actions,reduced?"Enable motion":"Pause motion",toggleMotion,"fi-btn fi-quiet");motion.setAttribute("aria-pressed",String(reduced));button(actions,"Skip to workspace",close,"fi-btn fi-quiet");
 const progress=add(head,"div","fj-progress");const progressFill=add(progress,"div","");
 const main=add(overlay,"main","fj-scroll");main.tabIndex=0;
 const nav=add(overlay,"nav","fj-nav");nav.setAttribute("aria-label","Jump to a lesson");const position=add(nav,"span","fj-position","Introduction");
 const dotList=add(nav,"div","fj-dots");let art=null,scrollFrame=0,closed=false;
 const total=subject.chapters.filter(c=>c.quiz).length;
 function close(){if(closed)return;closed=true;write(key,true);art?.stop();cleanup.forEach(fn=>fn());if(scrollFrame&&root.cancelAnimationFrame)root.cancelAnimationFrame(scrollFrame);overlay.remove();D.body.style.overflow=oldOverflow;others.forEach(([e,v])=>{e.inert=v});D.removeEventListener("keydown",keys);if(oldFocus&&oldFocus.isConnected&&oldFocus!==D.body)oldFocus.focus();else D.querySelector("#app button, #app a, #menu071, .fresh-nav button")?.focus();}
 function toggleMotion(){reduced=!reduced;overlay.dataset.motion=String(!reduced);motion.textContent=reduced?"Enable motion":"Pause motion";motion.setAttribute("aria-pressed",String(reduced));art?.motion(!reduced);if(reduced)demos.forEach(x=>x.stop());schedule()}
 function keys(e){if(e.key==="Escape"){e.preventDefault();close();return}if(e.key!=="Tab")return;const items=[...overlay.querySelectorAll("button:not([disabled]), input:not([disabled]), a[href], select:not([disabled])")].filter(x=>x.getClientRects().length);if(!items.length)return;if(e.shiftKey&&(D.activeElement===items[0]||!overlay.contains(D.activeElement))){e.preventDefault();items.at(-1).focus()}else if(!e.shiftKey&&D.activeElement===items.at(-1)){e.preventDefault();items[0].focus()}}
 function jump(i){const section=scenes[i];if(!section)return;section.scrollIntoView?.({behavior:reduced?"auto":"smooth",block:"start"});section.querySelector("h1, h2")?.focus({preventScroll:true});model.index=i;model.visited.add(i);refresh();}
 function refresh(){let count=Object.keys(model.answers).length,correct=subject.chapters.filter((x,i)=>x.quiz&&model.answers[i]===x.quiz.correct).length;
  if(summary.attempted){summary.attempted.textContent=count+" / "+total;summary.correct.textContent=correct+" / "+total;summary.explored.textContent=model.visited.size+" / "+subject.chapters.length}
  position.textContent=subject.chapters[model.index].name;buttons.forEach((b,i)=>{b.dataset.active=String(i===model.index);b.setAttribute("aria-current",i===model.index?"step":"false")});
 }
 function schedule(){if(closed||scrollFrame)return;if(!root.requestAnimationFrame){onScroll();return}scrollFrame=root.requestAnimationFrame(()=>{scrollFrame=0;onScroll()})}
 function onScroll(){const rect=main.getBoundingClientRect?.();if(!rect||!rect.height)return;let best=Infinity,active=0;const mid=rect.top+rect.height*.44;
   scenes.forEach((s,i)=>{const b=s.getBoundingClientRect();const visible=b.bottom>rect.top&&b.top<rect.bottom;if(visible){s.dataset.revealed="true";if(b.top<rect.bottom-rect.height*.23)model.visited.add(i)}if(!reduced&&visible){const offset=Math.max(-1,Math.min(1,((b.top+b.bottom)/2-mid)/rect.height));s.style.setProperty("--fj-shift",(offset*32).toFixed(1)+"px");s.style.setProperty("--fj-turn",(offset*4).toFixed(2)+"deg")}else s.style.setProperty("--fj-shift","0px");const dist=mid<b.top?b.top-mid:mid>b.bottom?mid-b.bottom:0;if(dist<best){best=dist;active=i}});
   model.index=active;const denom=main.scrollHeight-main.clientHeight;progressFill.style.width=(denom>0?100*main.scrollTop/denom:0)+"%";demos.forEach(x=>{if(x.section!==scenes[active])x.stop()});refresh();
 }
 function animateInputs(stage,section){const inputs=[...stage.querySelectorAll('input')].filter(x=>x.type==="range");if(!inputs.length)return;
  let timer=0,step=0;const b=button(stage,"▶ Animate model",()=>{if(timer){stop();return}if(reduced){toggleMotion()}b.textContent="Ⅱ Pause model";b.setAttribute("aria-pressed","true");const anim=()=>{step++;inputs.forEach((input,i)=>{const min=+input.min,max=+input.max,inc=+input.step||1,t=(Math.sin(step*.13+i*.8)+1)/2,v=Math.max(min,Math.min(max,min+Math.round((max-min)*t/inc)*inc));input.value=v;input.dispatchEvent(new Event("input",{bubbles:true}))})};anim();timer=root.setInterval(anim,100)},"fj-play");
  b.setAttribute("aria-pressed","false");function stop(){if(timer){root.clearInterval(timer);timer=0;b.textContent="▶ Animate model";b.setAttribute("aria-pressed","false")}}
  inputs.forEach(x=>x.addEventListener("pointerdown",stop));inputs.forEach(x=>x.addEventListener("keydown",stop));demos.push({section,stop});cleanup.push(stop);
 }
 subject.chapters.forEach((ch,i)=>{
  const section=add(main,"section","fj-scene "+(i===0?"fj-hero":ch.kind==="finish"?"fj-end":"fj-lesson"));section.dataset.kind=ch.kind;section.dataset.revealed=String(i===0);section.id="fj-scene-"+i;scenes.push(section);
  const dot=button(dotList,"",()=>jump(i),"fj-dot");dot.setAttribute("aria-label",ch.name);dot.title=ch.name;buttons.push(dot);
  if(i===0){
   const copy=add(section,"div","fj-hero-copy");add(copy,"p","fj-eyebrow",which==="tmua"?"Mathematical admissions · interactive introduction":"Medical admissions · interactive introduction");
   const h=add(copy,"h1","",which==="tmua"?"Watch maths take shape.":"Find the signal in the noise.");h.tabIndex=-1;add(copy,"p","fj-hero-lead",subject.sub);
   const row=add(copy,"div","fj-actions");button(row,"Begin the journey ↓",()=>jump(1),"fi-btn fi-primary");button(row,"Open practice →",close,"fi-btn fi-quiet");add(copy,"p","fj-intro-note","Scroll at your own pace. Each concept includes a live model, a worked example and a short check.");
   art=heroArt(section,which,reduced);const cue=add(section,"div","fj-scrollcue");add(cue,"span","","↓");add(cue,"span","","Scroll to explore");return;
  }
  if(ch.kind==="finish"){const inner=add(section,"div","fj-end-inner");add(inner,"p","fj-eyebrow","Your next move");const h=add(inner,"h2","",ch.title);h.tabIndex=-1;add(inner,"p","fj-hero-lead",ch.lead);const stats=add(inner,"div","fi-stats");summary.attempted=stat(stats,"Checks attempted","0 / "+total);summary.correct=stat(stats,"Currently correct","0 / "+total);summary.explored=stat(stats,"Scenes explored","1 / "+subject.chapters.length);add(inner,"p","fj-intro-note",ch.note);button(inner,"Enter workspace →",close,"fi-btn fi-primary");button(inner,"Back to the beginning ↑",()=>jump(0),"fi-btn fi-quiet");return;}
  const content=add(section,"div","fj-lesson-content");const copy=add(content,"div","fj-copy");add(copy,"p","fj-eyebrow",ch.tag);const h=add(copy,"h2","",ch.title);h.tabIndex=-1;add(copy,"p","fj-lead",ch.lead);const fact=add(copy,"aside","fj-fact");add(fact,"small","","Key idea");add(fact,"p","",ch.note);
  const stage=add(content,"div","fi-stage fj-stage");demo(stage,ch,subject,jump,model);animateInputs(stage,section);
  if(worked[ch.kind]){const block=add(section,"div","fj-worked");add(block,"span","fj-eyebrow","Worked example");add(block,"strong","",worked[ch.kind][0]);add(block,"p","",worked[ch.kind][1]);}
  if(ch.quiz){const check=add(section,"section","fi-check fj-check");const qh=add(check,"div","fi-check-heading");add(qh,"span","fj-eyebrow","Try a question");add(qh,"p","",ch.quiz.q);const row=add(check,"div","fi-options");const feedback=live(check,"Choose an answer to reveal the reasoning.");const options=[];
   ch.quiz.a.forEach((option,k)=>{const b=button(row,option,()=>{model.answers[i]=k;options.forEach((x,j)=>{x.dataset.selected=String(j===k);x.setAttribute("aria-pressed",String(j===k))});feedback.textContent=(k===ch.quiz.correct?"Correct. ":"Not quite. ")+ch.quiz.why;feedback.dataset.tone=k===ch.quiz.correct?"positive":"review";refresh()},"fi-choice");b.setAttribute("aria-pressed","false");options.push(b)})}
  const next=add(section,"div","fj-next");button(next,"Continue ↓",()=>jump(i+1),"fi-btn fi-quiet");
 });
 main.addEventListener("scroll",schedule,{passive:true});root.addEventListener?.("resize",schedule);cleanup.push(()=>root.removeEventListener?.("resize",schedule));
 D.addEventListener("keydown",keys);refresh();scenes[0].querySelector("h1")?.focus({preventScroll:true});schedule();return true;
}
root.FreshFoundations={open,subjects:datasets,version:"0.7.1"};
if(D.body&&D.body.dataset.foundations==="tmua"){
 const nav=D.querySelector(".main071 header");if(nav){const replay=button(nav,"Foundations mini-class",()=>open("tmua",true),"fi-launch");replay.setAttribute("aria-label","Replay TMUA foundations mini-class");}
 open("tmua");
}
})();
