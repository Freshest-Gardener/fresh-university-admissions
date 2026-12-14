
function createFreshCalculator(){
 let display="0",acc=null,op=null,fresh=true,entered=false,memory=0,recalled=false,error=false;
 const format=n=>Number.isFinite(n)?String(Number(n.toPrecision(8))):"Error";
 function set(n){display=format(n);error=display==="Error";fresh=true}
 function apply(a,b,k){return k==="+"?a+b:k==="−"?a-b:k==="×"?a*b:a/b}
 function press(k){
  if(k==="ON/C"){display="0";acc=null;op=null;fresh=true;entered=false;error=false;recalled=false;return display}
  if(error)return display;
  if(k==="MRC"){if(recalled){memory=0;recalled=false}else{set(memory);entered=true;recalled=true}return display}
  recalled=false;
  if(/^[0-9.]$/.test(k)){let next=fresh?(k==="."?"0.":k):display==="0"&&k!=="."?k:display+k;if(k==="."&&!fresh&&display.includes("."))return display;if(next.replace(/[-.]/g,"").length<=8){display=next;fresh=false;entered=true}return display}
  const v=Number(display);
  if(k==="M+"||k==="M−"){memory+=k==="M+"?v:-v;fresh=true;return display}
  if(k==="+/−"){set(-v);entered=true;return display}
  if(k==="√"){set(Math.sqrt(v));entered=true;return display}
  if(k==="%"){set(v/100);entered=true;return display}
  if(["+","−","×","÷","="].includes(k)){
    if(op!==null&&entered){set(apply(acc,v,op));if(error){acc=null;op=null;return display}}
    else if(op!==null&&k==="="){set(apply(acc,v,op));if(error){acc=null;op=null;return display}}
    if(k==="="){acc=null;op=null}else{acc=Number(display);op=k}
    fresh=true;entered=false;return display
  }
  return display
 }
 return {press,get display(){return display},get memory(){return memory}}
}
let freshCalcClose=null;
function closeFreshCalculator(){if(freshCalcClose)freshCalcClose()}
function mountFreshCalculator(toolbar,host){
 closeFreshCalculator();let panel=null,engine=null,active=false,screen=null,mem=null,drag=null;
 const launch=button(toolbar,"Calculator",open,"fresh-calc-launch");
 launch.setAttribute("title","Alt+C");
 const keymap={"*":"×","/":"÷","-":"−","+":"+","=":"=","Enter":"=","Backspace":"ON/C","Delete":"ON/C","x":"√","c":"MRC","p":"M+","m":"M−","%":"%","." :"."};
 function update(k){engine.press(k);screen.textContent=engine.display;mem.textContent=engine.memory!==0?"M":""}
 function open(){if(panel){active=true;panel.focus?.();return}engine=createFreshCalculator();panel=add(host,"section",undefined,"fresh-calc-window");panel.tabIndex=0;panel.setAttribute("role","dialog");panel.setAttribute("aria-label","Calculator");const bar=add(panel,"div",undefined,"fresh-calc-title");add(bar,"span","Calculator");button(bar,"×",hide,"fresh-calc-close").setAttribute("aria-label","Close calculator");
 const body=add(panel,"div",undefined,"fresh-calc-body"),lcd=add(body,"div",undefined,"fresh-calc-lcd");mem=add(lcd,"span","");screen=add(lcd,"output","0");screen.setAttribute("aria-live","polite");add(body,"div","FRESH · 108","fresh-calc-brand");add(body,"div","","fresh-calc-solar");const pad=add(body,"div",undefined,"fresh-calc-pad");
 for(const [i,k] of ["+/−","√","%","÷","MRC","M−","M+","×","7","8","9","−","4","5","6","+","1","2","3","=","ON/C","0","."].entries()){const b=button(pad,k,()=>{active=true;update(k);panel.focus?.()},/^[0-9.]$/.test(k)?"fresh-calc-num":"fresh-calc-op");if(k==="=")b.className+=" fresh-calc-equals"}
 panel.onpointerdown=()=>{active=true};bar.onpointerdown=e=>{if(e.target?.tagName==="BUTTON"||!panel.getBoundingClientRect)return;const rect=panel.getBoundingClientRect();drag={dx:e.clientX-rect.left,dy:e.clientY-rect.top};bar.setPointerCapture?.(e.pointerId);e.preventDefault?.()};bar.onpointermove=e=>{if(!drag)return;panel.style.left=Math.max(0,Math.min(window.innerWidth-panel.offsetWidth,e.clientX-drag.dx))+"px";panel.style.top=Math.max(0,Math.min(window.innerHeight-panel.offsetHeight,e.clientY-drag.dy))+"px";panel.style.right="auto"};bar.onpointerup=bar.onpointercancel=()=>{drag=null};active=true;panel.focus?.()}
 function hide(){panel?.remove?.();panel=null;active=false;drag=null}
 function outside(e){if(panel&&!panel.contains(e.target)&&e.target!==launch)active=false}
 function keyboard(e){const k=e.key;if(e.altKey&&((e.code==="KeyC")||k.toLowerCase()==="c")){e.preventDefault();open();return}if(e.altKey||e.ctrlKey||e.metaKey){active=false;return}if(!panel||!active)return;if(k==="Escape"){hide();return}const mapped=/^\d$/.test(k)?k:keymap[k]||keymap[k.toLowerCase()];if(mapped){e.preventDefault();e.stopPropagation?.();update(mapped)}}
 document.addEventListener("keydown",keyboard);document.addEventListener("pointerdown",outside);
 freshCalcClose=()=>{hide();document.removeEventListener("keydown",keyboard);document.removeEventListener("pointerdown",outside);freshCalcClose=null};
 return {open,hide};
}
