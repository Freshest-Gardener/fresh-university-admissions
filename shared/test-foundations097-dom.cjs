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
 getClientRects(){return [1]}
 contains(n){return this===n||this.children.some(e=>e.contains(n))}
 getContext(){return null}
 querySelectorAll(s){const result=[];const filter=s[0]==="."?e=>e.className.split(" ").includes(s.slice(1)):e=>e.tagName===s;function visit(e){e.children.forEach(x=>{if(filter(x))result.push(x);visit(x)})}visit(this);return result}
 querySelector(s){return this.querySelectorAll(s)[0]||null}
}
const body=new Node("body"),workspace=new Node("div");body.append(workspace);const saved={};const document={body,createElement:t=>new Node(t),getElementById:id=>body.children.find(x=>x.id===id),querySelector:s=>body.querySelector(s),addEventListener(){},removeEventListener(){}};
const c={window:{},document,localStorage:{getItem:k=>saved[k]||null,setItem:(k,v)=>saved[k]=v},location:{hash:""}};
vm.createContext(c);vm.runInContext(fs.readFileSync(path.join(__dirname,"foundations097.js"),"utf8"),c);
const F=c.window.FreshFoundations;
const click=(dialog,label)=>{const b=dialog.querySelectorAll("button").find(e=>e.textContent===label);assert(b,label);b.click()};
for(const [subject,count] of [["ucat",8],["tmua",9]]){
 assert.equal(F.subjects[subject].chapters.length,count);
 assert(F.open(subject));const dialog=document.getElementById("fresh-foundations");assert(workspace.inert);assert.equal(dialog.querySelectorAll(".fi-chapter").length,count);
 click(dialog,"Begin mini-class →");
 let checked=0;
 for(let i=1;i<count-1;i++){
 const chapter=F.subjects[subject].chapters[i];
 for(const input of dialog.querySelectorAll("input")){input.value=input.max;input.listeners.input();}
 if(chapter.kind==="venn"){assert.match(dialog.querySelector(".fi-stage").textContent,/Union = 60/);}
 if(chapter.kind==="percent"){assert.match(dialog.querySelector(".fi-stage").textContent,/= 64/);}
 if(chapter.kind==="roots"){assert.match(dialog.querySelector(".fi-stage").textContent,/No real roots/);}
 if(chapter.kind==="rotation"){assert.match(dialog.querySelector(".fi-stage").textContent,/P′ = \(2, 1\)/);}
 const options=dialog.querySelectorAll(".fi-choice");assert.equal(options.length,3);
 options[(chapter.quiz.correct+1)%3].click();assert.match(dialog.querySelector(".fi-check").textContent,/Not quite/);
 options[chapter.quiz.correct].click();assert.match(dialog.querySelector(".fi-check").textContent,/Correct\./);
 if(chapter.kind==="evidence")click(dialog,"Passenger numbers increased by 18% on weekdays.");
 if(chapter.kind==="proof"){click(dialog,"2");assert.match(dialog.querySelector(".fi-stage").textContent,/Counterexample/);}
 checked++;
 click(dialog,"Continue →");
 }
 assert.match(dialog.textContent,new RegExp(checked+" / "+checked));
 click(dialog,"Enter workspace →");assert.equal(document.getElementById("fresh-foundations"),undefined);assert.equal(workspace.inert,false);
 assert(!F.open(subject));assert(F.open(subject,true));click(document.getElementById("fresh-foundations"),"Skip to workspace");
 console.log("PASS "+subject+": "+count+" chapters, "+checked+" checks, all models, correct/incorrect feedback, skip and replay");
}
c.location.hash="#TMUA/library";delete saved["fresh-foundations-097-tmua"];assert(!F.open("tmua"));
saved["fresh-ucat-v094-session"]='{"timed":true}';delete saved["fresh-foundations-097-ucat"];assert(!F.open("ucat"));
console.log("PASS deep-linked TMUA content and saved UCAT sessions bypass auto-intro");
