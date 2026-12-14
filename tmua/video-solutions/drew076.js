// Full-paper video metadata. Links, not copied video files. Missing chapter times are never fabricated.
const drew076 = [
  {
    "year": 2016,
    "paper": 1,
    "id": "SlgDJrYNCWM",
    "source": "R2Drew2",
    "reference": "https://tmua.examday.co.uk/papers/official-2016-paper-1"
  },
  {
    "year": 2016,
    "paper": 2,
    "id": "iz83TswdzSQ",
    "source": "R2Drew2",
    "reference": "https://tmua.examday.co.uk/papers/official-2016-paper-2"
  },
  {
    "year": 2017,
    "paper": 1,
    "id": "RP9-dN4Hcxw",
    "source": "R2Drew2",
    "reference": "https://tmua.examday.co.uk/papers/official-2017-paper-1"
  },
  {
    "year": 2017,
    "paper": 2,
    "id": "dMFUcNt1Qw0",
    "source": "R2Drew2",
    "reference": "https://www.youtube.com/watch?v=dMFUcNt1Qw0"
  },
  {
    "year": 2018,
    "paper": 1,
    "id": "Wm7mQH8FuY4",
    "source": "R2Drew2",
    "reference": "https://tmua.examday.co.uk/papers/official-2018-paper-1"
  },
  {
    "year": 2018,
    "paper": 2,
    "id": "aKwYMKqTyBc",
    "source": "R2Drew2",
    "reference": "https://tmua.examday.co.uk/papers/official-2018-paper-2"
  },
  {
    "year": 2019,
    "paper": 1,
    "id": "o3MpMieMp4g",
    "source": "R2Drew2",
    "reference": "https://tmua.examday.co.uk/papers/official-2019-paper-1"
  },
  {
    "year": 2019,
    "paper": 2,
    "id": "egJsynrTlA8",
    "source": "R2Drew2",
    "reference": "https://tmua.examday.co.uk/papers/official-2019-paper-2"
  },
  {
    "year": 2020,
    "paper": 1,
    "id": "4-8zv0WocsM",
    "source": "R2Drew2",
    "reference": "https://tmua.examday.co.uk/papers/official-2020-paper-1"
  },
  {
    "year": 2020,
    "paper": 2,
    "id": "vSJeOzgJRoY",
    "source": "R2Drew2",
    "reference": "https://tmua.examday.co.uk/papers/official-2020-paper-2"
  },
  {
    "year": 2021,
    "paper": 1,
    "id": "Pe2GLZIIfvg",
    "source": "R2Drew2",
    "reference": "https://www.youtube.com/watch?v=Pe2GLZIIfvg"
  },
  {
    "year": 2021,
    "paper": 2,
    "id": "i5NAll6Kzn0",
    "source": "R2Drew2",
    "reference": "https://tmua.examday.co.uk/papers/official-2021-paper-2"
  },
  {
    "year": 2022,
    "paper": 1,
    "id": "3jSB9koqeLQ",
    "source": "R2Drew2",
    "reference": "https://tmua.examday.co.uk/papers/official-2022-paper-1"
  },
  {
    "year": 2022,
    "paper": 2,
    "id": "lTq8HEbNku8",
    "source": "R2Drew2",
    "reference": "https://tmua.examday.co.uk/papers/official-2022-paper-2"
  },
  {
    "year": 2023,
    "paper": 1,
    "id": "gbimoOhjEk0",
    "source": "R2Drew2",
    "reference": "https://www.youtube.com/watch?v=gbimoOhjEk0"
  },
  {
    "year": 2023,
    "paper": 2,
    "id": "SAdjip7FvUg",
    "source": "R2Drew2",
    "reference": "https://www.youtube.com/watch?v=SAdjip7FvUg"
  }
];
const community076 = [{title:"TMUA.co.uk R2Drew2 edition · Paper 1",id:"YTN8kUIFKbU"},{title:"Euclid R2Drew2 edition",id:"6YfMSlvCtos"}];
const chapterKey076='fresh-drew-chapters-v076';
function parseStamp076(t){if(!/^\d{1,3}:\d{2}(?::\d{2})?$/.test(t))return null;const a=t.split(':').map(Number);if(a.slice(1).some(x=>x>=60))return null;return a.reduce((x,y)=>60*x+y,0)}
function readChapters076(){try{const a=JSON.parse(localStorage.getItem(chapterKey076)||'[]');return Array.isArray(a)?a.filter(v=>drew076.some(d=>d.year===v.year&&d.paper===v.paper&&d.id===v.id)&&Number.isInteger(v.q)&&v.q>=1&&v.q<=20&&parseStamp076(v.stamp)===v.seconds&&Number.isFinite(v.seconds)):[]}catch{return []}}
let extra076=readChapters076();
function exact076(y,p,q){return extra076.find(v=>v.year===y&&v.paper===p&&v.q===q)||video071.find(v=>v.year===y&&v.paper===p&&v.q===q)}
function paper076(y,p){return drew076.find(v=>v.year===y&&v.paper===p)}
function count076(y,p){return Array.from({length:20},(_,i)=>i+1).filter(q=>exact076(y,p,q)).length}
// v0.7.8: plain official embed. No iframe API startup dependency or custom referrer spoofing.
const hosted077='https://freshest-gardener.github.io/fresh-university-admissions/';
function webOrigin077(){return /^https?:$/.test(location.protocol)&&location.origin!=='null'}
function videoURL077(v,privacy=false){const u=new URL('https://'+(privacy?'www.youtube-nocookie.com':'www.youtube.com')+'/embed/'+(v.playlist?'videoseries':v.id));if(v.playlist)u.searchParams.set('list',v.playlist);if(v.seconds>0)u.searchParams.set('start',String(Math.floor(v.seconds)));u.searchParams.set('playsinline','1');u.searchParams.set('rel','0');return u.href}
function watchURL077(v){return v.playlist?'https://www.youtube.com/playlist?list='+encodeURIComponent(v.playlist):'https://www.youtube.com/watch?v='+encodeURIComponent(v.id)+'&t='+Math.max(0,Math.floor(v.seconds||0))+'s'}
function localLink077(v){return hosted077+'?release=078#TMUA/videos'+(v.year&&v.paper?'/'+v.year+'-'+v.paper+'-'+(v.q||1):'')}
let activePlayer078=null;
function embed076(parent,v,label){const wrap=add(parent,'div',undefined,'player077');const host=add(wrap,'div',undefined,'player-host');const status=add(wrap,'p',undefined,'muted');status.setAttribute('role','status');const buttons=add(wrap,'div',undefined,'player-actions077');
 function mount(privacy=false){if(activePlayer078&&activePlayer078!==host)activePlayer078.replaceChildren();host.replaceChildren();activePlayer078=host;
  if(v.url&&!v.id){const f=el('video');f.controls=true;f.playsInline=true;f.preload='metadata';f.className='video-frame';f.src=v.url;f.addEventListener('loadedmetadata',()=>status.textContent='Publisher video loaded. Press play.');f.addEventListener('playing',()=>status.textContent='Playing inside Fresh.');f.addEventListener('error',()=>status.textContent='Publisher media could not load. Select the timestamped YouTube alternative if available.');host.append(f);status.textContent='Loading publisher video…';return}
  if(!webOrigin077()){status.textContent='Local file has no HTTP referrer. Start the local server in the README or open the hosted Fresh release.';link(host,'Open hosted Fresh',localLink077(v)).className='cta-link';return}
  if(!(v.playlist?/^[A-Za-z0-9_-]+$/.test(v.playlist):/^[A-Za-z0-9_-]{11}$/.test(v.id||''))){status.textContent='Invalid video reference.';return}
  const f=el('iframe');f.className='video-frame';f.title=v.title||'Fresh embedded video solution';f.referrerPolicy='strict-origin-when-cross-origin';f.allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen';f.allowFullscreen=true;f.src=videoURL077(v,privacy);host.append(f);status.textContent='Press play in the embedded player. If it displays an error, use the playback test below.';
 }
 const play=btn(buttons,label||'Play inside Fresh',()=>mount(false));play.className='primary';
 if(v.id||v.playlist){if(webOrigin077())btn(buttons,'Try privacy-enhanced embed',()=>mount(true));const detail=add(wrap,'details');add(detail,'summary','Playback troubleshooting');add(detail,'p','Error 153: missing website identification. Error 101/150: publisher blocks embedding. Error 100: video unavailable. The plain iframe cannot read internal YouTube errors because it is cross-origin.');const params=new URLSearchParams();if(v.id){params.set('id',v.id);params.set('start',String(v.seconds||0))}link(detail,'Run independent playback test','video-check.html?'+params.toString());external(detail,'Open original video (optional fallback)',watchURL077(v));if(!webOrigin077()){status.textContent='Finder preview: run Fresh through an HTTP server to use YouTube.';link(buttons,'Hosted Fresh',localLink077(v))}}else if(v.url){const d=add(wrap,'details');add(d,'summary','Publisher source');external(d,'Open original publisher video (optional)',v.url)}
 return host}

const warwickAlt077=["tmua2021p1q1.mp4", "tmua2021p1q2.mp4", "tmua2021p1q3.mp4", "2021_paper_1_q4.mp4", "tmua2021p1q5.mp4", "tmua_2021_p1_q6.mp4", "2021_paper_1_q7.mp4", "tmua_2021_p1_q8.mp4", "tmua_2021_p1_q9.mp4", "tmua_2021_p1_q10.mp4", "tmua_2021_p1_q11.mp4", "tmua_2021_p1_q12.mp4", "tmua_2021_p1_q13.mp4", "tmua_2021_p1_q14.mp4", "tmua_2021_p1_q15.mp4", "tmua_2021_p1_q16.mp4", "tmua_2021_p1_q17.mp4", "tmua_2021_p1_q18.mp4", "tmua_2021_p1_q19.mp4", "tmua_2021_p1_q20.mp4"] .map((file,i)=>({year:2021,paper:1,q:i+1,url:warwick071+file,stamp:"0:00",seconds:0,source:"University of Warwick · individual walkthrough"}));

function videoReview076(parent,y,p,q){const v=exact076(y,p,q),full=paper076(y,p),alt=warwickAlt077.find(a=>a.year===y&&a.paper===p&&a.q===q);const primary=alt||v;if(primary){add(parent,'p',`${primary.source} · Q${q} · ${primary.stamp}`,'muted');embed076(parent,primary,'Play question inside Fresh · '+primary.stamp)}else add(parent,'p',`Q${q}: no verified question timestamp yet. Full-paper playback starts at the beginning, not at Q${q}.`,'muted');const other=primary===alt?v:alt;if(other&&other!==primary){const fold=add(parent,'details');add(fold,'summary',other.url?'Alternative · Warwick video (no YouTube player)':'Alternative · timestamped YouTube video');embed076(fold,other,'Play alternative inside Fresh · '+other.stamp)}if(full){const fold=add(parent,'details');fold.open=!primary;add(fold,'summary','R2Drew2 · Full paper walkthrough');embed076(fold,full,'Play full paper inside Fresh');external(add(fold,'p'),'Source reference',full.reference)}if(!primary&&!full)add(parent,'p','No indexed video for this paper yet.','muted')}
function import076(parent,y,p,refresh){const full=paper076(y,p);if(!full)return;const box=add(parent,'details',undefined,'card');add(box,'summary','Add chapter timestamps (editor)');add(box,'p','Paste question-number and time pairs from this R2Drew2 video description. Example: Q1 — 0:46. Existing published chapters are preserved unless you add a local override. These additions are saved on this browser only.');const input=add(box,'textarea');input.rows=7;input.placeholder='Q1 — 0:46\nQ2 — 1:23';input.setAttribute('aria-label','Paste chapter timestamps');const status=add(box,'p');status.setAttribute('role','status');btn(box,'Save supplied chapters',()=>{const found=[];const used=new Set();for(const line of input.value.split(/\r?\n/).map(s=>s.trim()).filter(Boolean)){const m=line.match(/^(?:Q(?:uestion)?\s*)?(\d{1,2})\s*[:.\-–—)\s]+(\d{1,3}:\d{2}(?::\d{2})?)\s*$/i)||line.match(/^(\d{1,3}:\d{2}(?::\d{2})?)\s*[-–—: ]+Q(?:uestion)?\s*(\d{1,2})$/i)?.map((x,i,a)=>i===1?a[2]:i===2?a[1]:x);if(!m||+m[1]<1||+m[1]>20||parseStamp076(m[2])===null||used.has(+m[1])){status.textContent='Invalid or duplicate chapter line: '+line;return}used.add(+m[1]);found.push({...full,q:+m[1],stamp:m[2],seconds:parseStamp076(m[2]),source:'R2Drew2 · locally supplied timestamp'})}if(!found.length){status.textContent='Paste at least one chapter first.';return}const next=[...extra076.filter(v=>!found.some(n=>n.year===v.year&&n.paper===v.paper&&n.q===v.q)),...found];try{localStorage.setItem(chapterKey076,JSON.stringify(next))}catch{status.textContent='Browser storage unavailable; nothing saved.';return}extra076=next;refresh()}).className='primary';btn(box,'Export local chapters',()=>{const blob=new Blob([JSON.stringify(extra076,null,2)],{type:'application/json'});const u=URL.createObjectURL(blob),a=el('a','Download chapter data');a.href=u;a.download='fresh-drew-chapters.json';box.append(a);a.click();setTimeout(()=>URL.revokeObjectURL(u),1000)});}
function questionVideos076(area){add(area,'h2','Video solutions · R2Drew2');add(area,'p','All 16 historical papers (2016–2023, both papers) have full-paper video references. Exact question jumps are shown only when a chapter or individual walkthrough is known. Warwick direct publisher videos are preferred when available; timestamped YouTube alternatives remain. YouTube requires an HTTP(S) page. Use the independent player test to isolate playback issues.');const counts=add(area,'p',undefined,'muted');link(area,'Run independent video playback test (v0.7.8)','video-check.html');const c=add(area,'div',undefined,'library-controls');function sel(title,values){const l=add(c,'label',title),s=add(l,'select');s.setAttribute('aria-label',title);for(const v of values)add(s,'option',String(v));return s}const y=sel('Year',[2023,2022,2021,2020,2019,2018,2017,2016]);y.value='2021';const p=sel('Paper',[1,2]),n=sel('Question',Array.from({length:20},(_,i)=>i+1));const route=location.hash.match(/videos\/(20(?:1[6-9]|2[0-3]))-([12])-(\d{1,2})$/);if(route&&+route[3]>=1&&+route[3]<=20){y.value=route[1];p.value=route[2];n.value=route[3];}const grid=add(area,'div',undefined,'chapter-grid'),player=add(area,'section',undefined,'card'),editor=add(area,'section');function update(){const year=+y.value,paper=+p.value,q=+n.value;counts.textContent=`${drew076.length}/16 full-paper references · ${drew076.reduce((a,d)=>a+count076(d.year,d.paper),0)}/320 exact question references`;grid.replaceChildren();player.replaceChildren();editor.replaceChildren();for(let j=1;j<=20;j++){const v=exact076(year,paper,j),b=btn(grid,'Q'+j+(v?' · '+v.stamp:' · full paper'),()=>{n.value=String(j);update()});b.className=(j===q?'primary ':'')+(!v?'missing-chapter':'');b.title=v?'Exact question video':'Full paper only; no question timestamp'}add(player,'h3',`${year} · Paper ${paper} · Q${q}`);videoReview076(player,year,paper,q);import076(editor,year,paper,update)}y.onchange=p.onchange=n.onchange=update;update();const community=add(area,'section',undefined,'card');add(community,'h3','Additional R2Drew2 mock walkthroughs');add(community,'p','Community mock videos, not official historical papers. No question timestamps indexed.','muted');for(const v of community076){const item=add(community,'div',undefined,'card');add(item,'h3',v.title);embed076(item,v)}const playlist=add(area,'details',undefined,'card');add(playlist,'summary','TMUA preparation playlist');embed076(playlist,{playlist:'PL5cY5CwQvGSTTZ4y1wfjw5dpM84h0lL_X',title:'TMUA preparation playlist'},'Load playlist inside Fresh');add(area,'p','Playback is streamed by YouTube or Warwick and requires network access. Publishers can disable embeds.','muted')}
