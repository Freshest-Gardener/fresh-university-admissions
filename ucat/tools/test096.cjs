/* Run with node tools/test096.cjs. Lightweight DOM test; no browser dependencies. */
const assert=require("node:assert/strict"),fs=require("node:fs"),vm=require("node:vm"),path=require("node:path");
process.chdir(path.resolve(__dirname,".."));
class E{
 constructor(tag){this.tagName=tag.toUpperCase();this.children=[];this.dataset={};this.attributes={};this.style={};this.className="";this._text="";this._value=undefined;this.classList={toggle:(name,on)=>{let a=this.className.split(/\s+/).filter(x=>x&&x!==name);if(on)a.push(name);this.className=a.join(" ")}}}
 append(...nodes){for(const node of nodes){if(node.parentNode)node.remove();this.children.push(node);node.parentNode=this}}
 appendChild(node){this.append(node);return node}
 insertBefore(node,ref){if(node.parentNode)node.remove();let i=this.children.indexOf(ref);this.children.splice(i<0?this.children.length:i,0,node);node.parentNode=this}
 replaceChildren(...nodes){this.children.forEach(x=>x.parentNode=null);this.children=[];this._text="";this.append(...nodes)}
 remove(){if(this.parentNode){this.parentNode.children=this.parentNode.children.filter(x=>x!==this);this.parentNode=null}}
 set textContent(x){this.children=[];this._text=String(x??"")}
 get textContent(){return this._text+this.children.map(x=>x.textContent).join(" ")}
 set value(x){this._value=String(x)}
 get value(){return this._value??(this.tagName==="SELECT"?this.children[0]?.value??"":"")}
 setAttribute(k,v){this.attributes[k]=String(v)}
 getAttribute(k){return this.attributes[k]}
 focus(){}
 click(){if(!this.disabled)this.onclick?.()}
 querySelectorAll(s){const all=[];function walk(node){for(const x of node.children){all.push(x);walk(x)}}walk(this);if(s.includes(" ")){let [a,b]=s.split(" ");return this.querySelectorAll(a).flatMap(x=>x.querySelectorAll(b))}return all.filter(x=>s[0]==="."?x.className.split(/\s+/).includes(s.slice(1)):x.tagName===s.toUpperCase())}
 querySelector(s){return this.querySelectorAll(s)[0]||null}
}
const app=new E("main"),sidebar=new E("nav");sidebar.className="fresh-nav";const body=new E("body");body.append(sidebar,app);const state={};
const store={getItem:k=>state[k]??null,setItem:(k,v)=>state[k]=String(v),removeItem:k=>delete state[k]};
let now=Date.now(),timers=new Map(),nextTimer=0;
class Clock extends Date{static now(){return now}}
const c={window:{},document:{getElementById:id=>id==="app"?app:id==="fresh-nav"?sidebar:null,createElement:t=>new E(t),createElementNS:(ns,t)=>new E(t),addEventListener(){},removeEventListener(){},querySelectorAll:s=>body.querySelectorAll(s)},localStorage:store,Date:Clock,console,confirm:()=>true,alert:x=>{throw Error("Alert: "+x)},setInterval:fn=>{timers.set(++nextTimer,fn);return nextTimer},clearInterval:i=>timers.delete(i)};
vm.createContext(c);
for(const m of fs.readFileSync("index.html","utf8").matchAll(/src="([^"?]+)(?:\?[^"]*)?"/g))vm.runInContext(fs.readFileSync(m[1],"utf8"),c,{filename:m[1]});
const run=code=>vm.runInContext(code,c);const find=(label,parent=app)=>parent.querySelectorAll("button").find(b=>b.textContent===label);
const click=(label,parent=app)=>{const b=find(label,parent);assert.ok(b,"Missing button "+label);b.click()};
const w=c.window,bank=w.FRESH_UCAT_BANK,exams=w.FRESH_UCAT_EXAM_BANK,forms=w.FRESH_UCAT_SECTION_MOCKS,counts={VR:44,DM:35,QR:36,SJT:69};
assert.equal(bank.length,1177);assert.equal(w.FRESH_UCAT_LESSONS.length,69);
assert.equal(new Set(bank.map(q=>q.id)).size,bank.length);assert.equal(new Set(exams.map(q=>q.id)).size,exams.length);const allBank=new Set(bank.map(q=>q.id)),allExam=new Map(exams.map(q=>[q.id,q]));
assert.ok(exams.every(q=>!allBank.has(q.id)));
for(const [s,fs] of Object.entries(forms)){for(const f of fs){assert.equal(f.questions.length,counts[s]);assert.equal(new Set(f.questions).size,counts[s]);assert.ok(f.questions.every(id=>allExam.get(id)?.section===s))}}
const newPractice=bank.filter(q=>q.id.startsWith("SJT095")),newExam=exams.filter(q=>q.id.startsWith("SJT095"));
assert.equal(newPractice.length,70);assert.equal(newExam.length,69);
const contextSet=new Set(newPractice.map(q=>q.stimulus));assert.ok(newExam.every(q=>!contextSet.has(q.stimulus)));
assert.ok([...newPractice,...newExam].every(q=>q.options.length===4&&q.answer>=0&&q.answer<4&&q.explanation));
assert.ok(app.textContent.includes("1177"));assert.equal(sidebar.querySelectorAll("button").length,10);
click("Mock tests",sidebar);assert.ok(app.textContent.includes("184 questions"));click("Start full mock 01");assert.ok(app.textContent.includes("Section 1 of 4"));
click("Start section now");assert.equal(run("session.section"),"VR");assert.equal(run("session.items.length"),44);assert.ok(!app.textContent.includes("Expected answer:"));
click("⚐ Flag for review");assert.equal(run("session.flags.size"),1);click("Navigator");assert.ok(app.textContent.includes("Question navigator"));click("Close");
run("session.answers[session.items[0].id]=session.items[0].answer");click("Next →");click("Exit");
assert.ok(app.textContent.includes("Continue your session"));click("Resume");assert.equal(run("session.index"),1);assert.equal(run("session.flags.size"),1);
for(const s of ["VR","DM","QR","SJT"]){
 assert.equal(run("session.section"),s);
 if(s!=="VR"){assert.ok(app.textContent.includes("Instructions")||app.textContent.includes("instruction period"));click("Start section now")}
 assert.equal(run("session.items.length"),counts[s]);
 assert.ok(!app.textContent.includes("Correct answer:"));
 run("session.items.forEach(q=>session.answers[q.id]=q.answer); session.index=session.items.length-1; render()");
 click("Review →");click("Submit answers");
}
assert.ok(app.textContent.includes("Full mock 01 · Results"));assert.ok(app.textContent.includes("69 / 69"));assert.ok(app.textContent.includes("44 / 44"));assert.equal(JSON.parse(state["fresh-ucat-v095-results"])[0].sections.reduce((n,s)=>n+s.items.length,0),184);
assert.ok(!state["fresh-ucat-v095-full"]);assert.ok(!state["fresh-ucat-v094-session"]);
click("Mock tests",sidebar);click("Past results");assert.ok(app.textContent.includes("Full mock 01"));click("Review");assert.ok(app.textContent.includes("184")||app.textContent.includes("69 / 69"));
click("Mock tests",sidebar);click("Section tests");click("SJT");click("Start test");click("Next →");click("Yes");assert.equal(run("session.section"),"SJT");assert.equal(run("session.items.length"),69);run("session.index=68; render()");click("Review →");click("Submit answers");assert.ok(app.textContent.includes("Situational Judgement · F095-SJT-01"));
click("Study notes",sidebar);assert.ok(app.textContent.includes("Diagnose a passage before reading"));click("Digital library",sidebar);assert.ok(app.textContent.includes("Digital Library"));click("Untimed practice",sidebar);assert.ok(app.textContent.includes("matching questions"));
click("Mock tests",sidebar);click("Start full mock 01");now+=118*60000;for(const t of [...timers.values()])t();assert.ok(app.textContent.includes("Full mock 01 · Results"));assert.ok(!state["fresh-ucat-v095-full"]);

const fulls=w.FRESH_UCAT_FULL_MOCKS;
assert.equal(fulls.length,3); assert.equal(Object.values(forms).flat().length,17);
assert.equal(exams.length,859);
const newQuestions=exams.filter(q=>q.id.startsWith("F096-"));
assert.equal(newQuestions.length,256);
for(const q of newQuestions){
 assert.ok(q.prompt&&q.stimulus&&q.explanation,q.id+" missing material");
 if(q.statements){assert.equal(q.statements.length,5);assert.equal(q.answer.length,5);assert.ok(q.answer.every(a=>a===0||a===1));}
 else {assert.ok(q.options.length>=3);assert.equal(new Set(q.options).size,q.options.length);assert.ok(Number.isInteger(q.answer)&&q.answer>=0&&q.answer<q.options.length);if(q.section==="QR")assert.equal(q.options.length,5)}
}
const selected=new Set();
for(const full of fulls){
 const ids=Object.keys(counts).flatMap(s=>forms[s].find(f=>f.id===full.forms[s]).questions);
 assert.equal(ids.length,184);assert.equal(new Set(ids).size,184);
 // IDs are distinct across all three full mocks; revision may reuse underlying earlier practice material.
 for(const id of ids){assert.ok(!selected.has(id),"Shared full-mock ID "+id);selected.add(id)}
}
for(const no of ["02","03"]){
 click("Mock tests",sidebar);click("Start full mock "+no);
 assert.ok(app.textContent.includes("Full mock "+no));
 const def=fulls.find(f=>f.title==="Full mock "+no);
 assert.equal(JSON.parse(state["fresh-ucat-v095-full"]).mockId,def.id);
 click("Save and exit");assert.ok(app.textContent.includes("Full mock "+no));click("Resume");
 for(const s of ["VR","DM","QR","SJT"]){
  assert.ok(app.textContent.includes("Full mock "+no));
  click("Start section now"); assert.equal(run("session.section"),s);
  assert.equal(run("session.examId"),def.forms[s]);assert.equal(run("session.items.length"),counts[s]);
  assert.ok(!app.textContent.includes("Expected answer:"));
  run("session.items.forEach(q=>session.answers[q.id]=q.answer); session.index=session.items.length-1; render()");
  click("Review →");click("Submit answers");
 }
 assert.ok(app.textContent.includes("Full mock "+no+" · Results"));
 assert.ok(app.textContent.includes("69 / 69"));
 const latest=JSON.parse(state["fresh-ucat-v095-results"])[0];assert.equal(latest.title,"Full mock "+no);assert.equal(latest.sections.reduce((n,s)=>n+s.items.length,0),184);
 assert.ok(!state["fresh-ucat-v095-full"]);
}
// Analytics and new ranking interactions, independent of the existing full mock tests.
const insights=w.FRESH_UCAT_INSIGHTS;
assert.equal(insights.estimate([]),null);
assert.equal(insights.estimate().total,2100);
assert.equal(insights.estimate().n,3);
const formatQuestions=bank.filter(q=>q.id.startsWith("SJT096-F-"));assert.equal(formatQuestions.length,41);
for(const q of formatQuestions){assert.ok(q.explanation&&q.format);if(q.rankItems){assert.equal(q.rankItems.length,4);assert.equal(new Set(q.answer).size,4);assert.ok(q.answer.every(a=>a>=0&&a<4));}else{assert.equal(q.options.length,4);assert.ok(q.answer>=0&&q.answer<4)}}
click("Overview",sidebar);click("Performance",sidebar);assert.ok(app.textContent.includes("2100 / 2700"));assert.ok(app.textContent.includes("Accuracy over time"));
const rank=formatQuestions.find(q=>q.rankItems);run(`start("SJT","all","all",false,[BANK.find(q=>q.id==="${rank.id}")],"practice")`);
click("Next →");click("Yes");const ranks=app.querySelectorAll("select").filter(x=>x.getAttribute("aria-label")?.startsWith("Rank action"));assert.equal(ranks.length,4);
for(let i=0;i<4;i++){ranks[i].value=String(i+1);ranks[i].onchange()}
assert.ok(run("complete(session.items[0])"));assert.ok(app.textContent.includes("Not an exact match"));
click("Review →");click("Submit answers");assert.ok(JSON.parse(state["fresh-ucat-pilot-v1"])[rank.id].mistakes>=1);
const weak=insights.weaknesses().find(g=>g.section==="SJT"&&g.name===insights.skill(rank));assert.ok(weak.misses>=1);
assert.ok(insights.recommended(weak).some(q=>q.id===rank.id));
click("Performance",sidebar);assert.ok(app.textContent.includes("Your next exercises"));
click("Mistake notebook",sidebar);assert.ok(app.textContent.includes("misses"));
const logs=JSON.parse(state["fresh-ucat-insights-v1"]);assert.ok(logs.some(x=>x.mode==="untimed"&&x.section==="SJT"));
console.log("PASS: 1,177 practice, 859 timed-bank entries, 69 lessons, 17 section tests, 3 distinct full mock forms. All full flows, resume, flags, review, expiration, navigation and new question schema passed.");

