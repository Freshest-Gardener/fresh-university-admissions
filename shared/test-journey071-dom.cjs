/* Lightweight DOM and calculation regression; no browser dependency. */
const assert=require("node:assert/strict"),vm=require("node:vm"),fs=require("node:fs"),path=require("node:path");
class Node{
 constructor(tag){this.tagName=tag;this.children=[];this.listeners={};this.style={setProperty(k,v){this[k]=v}};this.dataset={};this.attributes={};this._text="";this.inert=false;this.isConnected=true;this.className="";this.id="";}
 append(n){n.parent=this;this.children.push(n)}
 replaceChildren(){this.children=[];this._text=""}
 remove(){this.parent.children=this.parent.children.filter(x=>x!==this);this.isConnected=false}
 addEventListener(k,f){this.listeners[k]=f}
 setAttribute(k,v){this.attributes[k]=v}
 get textContent(){return this._text+this.children.map(x=>x.textContent).join(" ")}
 set textContent(t){this._text=String(t);this.children=[]}
 click(){if(!this.disabled)this.listeners.click?.({})}
 focus(){}
 scrollIntoView(){}
 dispatchEvent(e){this.listeners[e.type]?.(e)}
 getClientRects(){return [1]}
 contains(n){return this===n||this.children.some(e=>e.contains(n))}
 getContext(){return null}
 querySelectorAll(s){const result=[];const filter=s[0]==="."?e=>e.className.split(" ").includes(s.slice(1)):e=>e.tagName===s;function visit(e){e.children.forEach(x=>{if(filter(x))result.push(x);visit(x)})}visit(this);return result}
 querySelector(s){return this.querySelectorAll(s)[0]||null}
}
const body=new Node("body"),workspace=new Node("div");body.append(workspace);const saved={};const document={body,createElement:t=>new Node(t),getElementById:id=>body.children.find(x=>x.id===id),querySelector:s=>body.querySelector(s),addEventListener(){},removeEventListener(){}};
const c={window:{setInterval:()=>1,clearInterval(){}},document,localStorage:{getItem:k=>saved[k]||null,setItem:(k,v)=>saved[k]=v},location:{hash:""},Event:class{constructor(type){this.type=type}}};
vm.createContext(c);vm.runInContext(fs.readFileSync(path.join(__dirname,"journey071.js"),"utf8"),c);
const F=c.window.FreshFoundations;
const click=(dialog,label)=>{const b=dialog.querySelectorAll("button").find(e=>e.textContent===label);assert(b,label);b.click()};
assert.equal(F.version,"0.7.1");
for(const [subject,count] of [["ucat",10],["tmua",11]]){
 assert.equal(F.subjects[subject].chapters.length,count);
 assert(F.open(subject));const dialog=document.getElementById("fresh-foundations");assert(workspace.inert);
 const scenes=dialog.querySelectorAll(".fj-scene");assert.equal(scenes.length,count);assert.equal(dialog.querySelectorAll(".fj-dot").length,count);
 assert.equal(dialog.querySelectorAll(".fj-hero").length,1);assert.equal(dialog.querySelectorAll(".fj-worked").length,count-2);
 const hero=scenes[0];const start=hero.querySelector(".fj-art-caption").textContent;click(hero,"Next model →");assert.notEqual(hero.querySelector(".fj-art-caption").textContent,start);
 click(hero,"Pause motion");assert(hero.querySelectorAll("button").some(x=>x.textContent==="Play motion"));click(hero,"Begin the journey ↓");
 let checked=0;
 for(let i=1;i<count-1;i++){
 const scene=scenes[i],chapter=F.subjects[subject].chapters[i];assert.equal(scene.dataset.kind,chapter.kind);
 for(const input of scene.querySelectorAll("input")){input.value=input.max;input.listeners.input();}
 if(chapter.kind==="venn")assert.match(scene.querySelector(".fi-stage").textContent,/Union = 60/);
 if(chapter.kind==="percent")assert.match(scene.querySelector(".fi-stage").textContent,/= 64/);
 if(chapter.kind==="roots")assert.match(scene.querySelector(".fi-stage").textContent,/No real roots/);
 if(chapter.kind==="rotation")assert.match(scene.querySelector(".fi-stage").textContent,/P′ = \(2, 1\)/);
 if(chapter.kind==="probability")assert.match(scene.querySelector(".fi-stage").textContent,/100%/);
 if(chapter.kind==="rates")assert.match(scene.querySelector(".fi-stage").textContent,/100 km\/h/);
 if(chapter.kind==="trig")assert.match(scene.querySelector(".fi-stage").textContent,/cos θ = 1/);
 if(chapter.kind==="integral")assert.match(scene.querySelector(".fi-stage").textContent,/40 midpoint rectangles/);
 const options=scene.querySelectorAll(".fi-choice");assert.equal(options.length,3);
 options[(chapter.quiz.correct+1)%3].click();assert.match(scene.querySelector(".fi-check").textContent,/Not quite/);
 options[chapter.quiz.correct].click();assert.match(scene.querySelector(".fi-check").textContent,/Correct\./);
 if(chapter.kind==="evidence")click(scene,"Passenger numbers increased by 18% on weekdays.");
 if(chapter.kind==="proof"){click(scene,"2");assert.match(scene.querySelector(".fi-stage").textContent,/Counterexample/);}
 checked++;click(scene,"Continue ↓");
 }
 assert.match(scenes.at(-1).textContent,new RegExp(checked+" / "+checked));
 click(dialog,"Pause motion");assert.equal(dialog.dataset.motion,"false");click(dialog,"Enable motion");assert.equal(dialog.dataset.motion,"true");
 click(dialog,"Enter workspace →");assert.equal(document.getElementById("fresh-foundations"),undefined);assert.equal(workspace.inert,false);
 assert(!F.open(subject));assert(F.open(subject,true));click(document.getElementById("fresh-foundations"),"Skip to workspace");
 console.log("PASS "+subject+": "+count+" continuous scenes, "+checked+" checks, models, worked examples, hero cycling, motion, skip and replay");
}
c.location.hash="#TMUA/library";delete saved["fresh-journey-071-tmua"];assert(!F.open("tmua"));
saved["fresh-ucat-v094-session"]='{"timed":true}';delete saved["fresh-journey-071-ucat"];assert(!F.open("ucat"));
console.log("PASS deep-linked TMUA content and saved UCAT sessions bypass auto-intro");
