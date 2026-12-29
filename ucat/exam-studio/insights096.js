/* Local-only learning analytics. Scores are illustrative linear practice indices, never calibrated predictions. */
(()=>{
"use strict";
const KEY="fresh-ucat-insights-v1", RKEY="fresh-ucat-v095-results";
const load=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(key)||"null")??fallback}catch{return fallback}};
const put=(key,value)=>{try{localStorage.setItem(key,JSON.stringify(value))}catch{}};
const all=()=>[...new Map([...BANK,...(window.FRESH_UCAT_EXAM_BANK||[])].map(q=>[q.id,q])).values()];
const pct=(n,d)=>d?Math.round(100*n/d):0;
function skill(q){
 const t=(q.topic||"").toLowerCase(),p=(q.prompt||"").toLowerCase();
 if(q.section==="VR")return /true|false|can't tell|cannot tell/.test(t)||q.options?.length===3?"True / False / Can't Tell":/inference|infer/.test(t+" "+p)?"Inference and deduction":/main|summary|purpose|tone/.test(t+" "+p)?"Main idea and tone":"Text comprehension";
 if(q.section==="DM"){if(q.statements)return /syllog|quantifier|deduct/.test(t)?"Syllogisms":"Multi-statement inference";if(/venn|set logic|overlap/.test(t))return "Venn and set logic";if(/probab|risk|statistic/.test(t))return "Probability and statistics";if(/argument|assumption/.test(t))return "Arguments and assumptions";if(/puzzle|logic|order|constraint/.test(t))return "Logic puzzles";return "Data interpretation"}
 if(q.section==="QR"){if(/percent|price|discount|tax|interest|profit/.test(t+" "+p))return "Percentages and finance";if(/speed|time|rate|work|journey|pace/.test(t+" "+p))return "Rates, speed and time";if(/ratio|proportion|mix/.test(t+" "+p))return "Ratios and proportion";if(/area|volume|geometry|measure|conversion/.test(t+" "+p))return "Units and measurement";if(/mean|average|median|statistic/.test(t+" "+p))return "Averages and statistics";return "Numerical data interpretation"}
 if(/confidential|privacy|data/.test(t))return "Confidentiality";if(/candour|honest|error|integrity|research|probity/.test(t))return "Honesty and integrity";if(/scope|competence|uncertainty/.test(t))return "Scope and uncertainty";if(/safe|concern|fitness|safeguard/.test(t))return "Safety and raising concerns";if(/autonomy|consent|capacity|respect/.test(t))return "Respect and autonomy";if(/boundar|gift|professional/.test(t))return "Professional boundaries";if(/team|communication|conflict/.test(t))return "Teamwork and communication";if(/fair|bias|discrimin/.test(t))return "Fairness";return q.topic||"Professional judgement";
}
function recordSession(s){
 const h=read(),mode=s.timed?"timed":"untimed",items=s.items;
 for(const q of items){if(!s.timed&&s.answers[q.id]===undefined)continue;const before=h[q.id]||{};h[q.id]={...before,lastMode:mode,lastFlagged:s.flags.has(q.id),lastPaceRatio:s.timed?(s.times?.[q.id]||0)/(SPEC[q.section].minutes*60000/SPEC[q.section].count):null};}
 save(h);
 const entry={at:Date.now(),section:s.section,mode,correct:items.filter(q=>isCorrect(q,s.answers[q.id])).length,total:items.length,answered:items.filter(q=>s.answers[q.id]!==undefined).length};
 const log=load(KEY,[]);put(KEY,[...log,entry].slice(-160));
}
function weaknesses(history=read()){
 const groups=new Map();
 for(const q of all()){const h=history[q.id];if(!h||!h.attempts&&!h.last)continue;const name=skill(q),key=q.section+"|"+name;
 const g=groups.get(key)||{section:q.section,name,attempts:0,misses:0,unresolved:0,repeat:0,slow:0,flagged:0,seen:0};
 const attempts=Math.max(1,h.attempts||1),misses=Math.min(attempts,Math.max(0,h.mistakes??(h.correct?0:1)));
 g.seen++;g.attempts+=attempts;g.misses+=misses;g.unresolved+=Number(!h.correct);g.repeat+=Number(misses>=2);g.slow+=Number(h.lastMode==="timed"&&h.lastPaceRatio>1.5);g.flagged+=Number(Boolean(h.lastFlagged));groups.set(key,g);}
 return [...groups.values()].map(g=>({...g,accuracy:pct(g.attempts-g.misses,g.attempts),priority:(g.misses/(g.attempts+2))*45+g.unresolved*2+g.repeat*3+g.slow*1.5+g.flagged})).sort((a,b)=>b.priority-a.priority);
}
function recommended(g,history=read()){
 const candidates=all().filter(q=>q.section===g.section&&skill(q)===g.name&&(BANK.some(x=>x.id===q.id)||history[q.id]?.mistakes>0));
 const priority=q=>{const h=history[q.id];return h&&!h.correct?100+Math.min(20,(h.mistakes||1)*4):!h?60:h.lastFlagged?35:10};
 return candidates.sort((a,b)=>priority(b)-priority(a)||a.id.localeCompare(b.id)).slice(0,10);
}
function estimate(results=load(RKEY,[])){
 const index=new Map((window.FRESH_UCAT_EXAM_BANK||[]).map(q=>[q.id,q])),keys=["VR","DM","QR"];
 const distinct=new Set(),values=[];
 for(const r of results){if(r.kind!=="full"||!r.sections||r.sections.length!==4)continue;
 const signature=keys.map(k=>r.sections.find(s=>s.section===k)?.form).join("|");if(distinct.has(signature))continue;
 const scores={};let valid=true;for(const k of keys){const s=r.sections.find(x=>x.section===k);if(!s||s.items.length!==SPEC[k].count||!s.items.every(id=>index.has(id))){valid=false;break}
 scores[k]=Math.round((300+600*s.items.filter(id=>isCorrect(index.get(id),s.answers[id])).length/s.items.length)/10)*10;}
 if(!valid)continue;distinct.add(signature);values.push({scores,total:keys.reduce((n,k)=>n+scores[k],0)});if(values.length===3)break;
 }
 if(!values.length)return null;const scores=Object.fromEntries(keys.map(k=>[k,Math.round(values.reduce((n,v)=>n+v.scores[k],0)/values.length/10)*10]));
 return {scores,total:keys.reduce((n,k)=>n+scores[k],0),n:values.length,min:Math.min(...values.map(v=>v.total)),max:Math.max(...values.map(v=>v.total))};
}
function recommendations(parent,compact=false){
 const groups=weaknesses().filter(g=>g.priority>0&&recommended(g).length),card=add(parent,"section",undefined,"card fresh-insight-card");
 const heading=add(card,"div",undefined,"row spread");add(heading,"h2","Your next exercises");if(compact)button(heading,"Performance dashboard",()=>[...document.querySelectorAll(".fresh-nav button")].find(b=>b.dataset.page==="analytics")?.click());
 if(!groups.length){add(card,"p","Complete a practice set or mock to unlock recommendations based on your own mistakes, flags and timing.","muted");button(card,"Start a practice set",()=>showPracticeStudio(),"primary");return}
 for(const g of groups.slice(0,compact?3:8)){const r=add(card,"div",undefined,"fresh-rec-row"),copy=add(r,"div");add(copy,"strong",g.section+" · "+g.name);add(copy,"p",g.accuracy+"% attempt accuracy · "+g.unresolved+" unresolved · "+g.repeat+" repeated misses"+(g.slow?" · "+g.slow+" slow timed items":""),"muted");const qs=recommended(g);button(r,"Practise "+qs.length,()=>start(g.section,"all","all",false,qs,"targeted"),"primary");}
 add(card,"small","Prioritises unresolved mistakes, repeated misses, slow timed questions and flags. Sets combine previous attempts with fresh questions where available.","muted");
}
function graph(parent){
 const c=add(parent,"section",undefined,"card fresh-insight-card");add(c,"h2","Accuracy over time");const filters=add(c,"div",undefined,"controls");const sec=select(filters,"Section",[["all","All sections"],...Object.keys(SPEC).map(k=>[k,SPEC[k].name])]),mode=select(filters,"Mode",[["all","All modes"],["timed","Timed"],["untimed","Untimed"]]);const area=add(c,"div");
 function draw(){area.replaceChildren();const vals=load(KEY,[]).filter(s=>(sec.value==="all"||s.section===sec.value)&&(mode.value==="all"||s.mode===mode.value)).slice(-16);
 if(!vals.length){add(area,"p","No completed sessions in this view yet. The graph fills in as you submit sets.","muted");return}
 const trend=add(area,"div",undefined,"fresh-trend");const bars=add(trend,"div",undefined,"fresh-bars");for(const x of vals){const col=add(bars,"div",undefined,"fresh-bar-column"),value=pct(x.correct,x.total);add(col,"strong",value+"%");const track=add(col,"div",undefined,"fresh-bar-track"),bar=add(track,"div",undefined,"fresh-bar");bar.style.height=value+"%";bar.title=x.section+" · "+new Date(x.at).toLocaleDateString()+" · "+x.correct+"/"+x.total;add(col,"small",new Date(x.at).toLocaleDateString(undefined,{month:"short",day:"numeric"}));}
 const first=pct(vals[0].correct,vals[0].total),last=pct(vals.at(-1).correct,vals.at(-1).total);add(area,"p",vals.length===1?"First recorded session":(last-first>=0?"+":"")+(last-first)+" percentage points from first to last visible session","muted");const detail=add(area,"details");add(detail,"summary","Session data");for(const x of vals)add(detail,"p",new Date(x.at).toLocaleString()+" · "+x.section+" · "+x.mode+" · "+x.correct+"/"+x.total+" exact matches");}
 sec.onchange=mode.onchange=draw;draw();
}
function render(parent){
 const h=read(),reviewed=all().filter(q=>h[q.id]?.attempts||h[q.id]?.last),e=estimate();
 const stats=add(parent,"div",undefined,"fresh-metrics");for(const [value,label] of [[reviewed.length,"Questions reviewed"],[reviewed.filter(q=>!h[q.id].correct).length,"Unresolved questions"],[reviewed.length?pct(reviewed.filter(q=>h[q.id].correct).length,reviewed.length)+"%":"—","Latest exact matches"],[load(KEY,[]).length,"Recorded sessions"]]){const m=add(stats,"div");add(m,"strong",String(value));add(m,"span",label)}
 const pred=add(parent,"section",undefined,"card fresh-score");add(pred,"h2","Estimated cognitive practice score");if(!e){add(pred,"p","Complete a full mock to unlock your practice score estimate. A section test alone is insufficient.","muted");button(pred,"Browse full mocks",()=>showMockStudio(),"primary")}else{add(pred,"div",e.total+" / 2700","fresh-score-number");add(pred,"p","Based on "+e.n+" distinct completed full mock"+(e.n===1?"":"s")+(e.n>1?" · observed practice range "+e.min+"–"+e.max:" · limited evidence"));const ks=add(pred,"div",undefined,"fresh-score-sections");for(const [k,n] of Object.entries(e.scores)){const x=add(ks,"div");add(x,"small",k);add(x,"strong",String(n))}}
 add(pred,"p","Illustrative estimate only: 300 + 600 × exact-match accuracy for each cognitive section, rounded to tens, averaged across up to three distinct recent mocks. No official conversion, difficulty calibration or partial credit. SJT bands are not predicted.","muted");anchor(pred,"Official UCAT scoring","https://www.ucat.ac.uk/about-ucat/test-format-and-scoring/");
 graph(parent);recommendations(parent);
 const cards=add(parent,"div",undefined,"grid");for(const [k,s] of Object.entries(SPEC)){const a=reviewed.filter(q=>q.section===k),c=add(cards,"section",undefined,"card");add(c,"h2",s.name);add(c,"p",a.length?a.length+" reviewed · "+pct(a.filter(q=>h[q.id].correct).length,a.length)+"% latest correct":"No results yet");const groups=weaknesses(h).filter(g=>g.section===k);for(const g of groups.slice(0,5)){const row=add(c,"div",undefined,"fresh-skill");add(row,"span",g.name);add(row,"strong",g.accuracy+"%");const meter=add(row,"div",undefined,"fresh-meter");const fill=add(meter,"div");fill.style.width=g.accuracy+"%";add(row,"small",g.attempts+" attempts · "+g.unresolved+" unresolved");}button(c,"Practice "+k,()=>showPracticeStudio(k))}
}
function intro(force=false){return window.FreshFoundations?.open("ucat",force);}
window.FRESH_UCAT_INSIGHTS={recordSession,weaknesses,recommended,estimate,recommendations,render,intro,skill};
})();
