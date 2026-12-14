// Fresh v0.7.9 permanent chapter database. User-supplied chapter positions, not independent playback verification.
const chapterData079={
  "2016-1": "0:00 0:43 1:35 3:00 3:39 4:40 5:49 6:23 7:16 9:00 9:37 10:45 11:54 13:04 14:19 15:23 16:39 18:47 20:56 22:03",
  "2016-2": "0:00 0:00 1:24 1:54 1:54 3:42 5:28 5:28 8:00 8:00 11:26 12:37 13:44 15:43 17:28 19:25 20:41 23:03 25:14 26:19",
  "2017-1": "0:00 0:00 1:15 2:37 3:24 4:14 5:27 7:01 8:41 9:34 10:39 11:58 12:41 13:56 15:20 16:19 17:34 18:30 19:15 20:10",
  "2017-2": "0:00 0:45 2:20 3:25 4:16 4:52 5:43 6:38 7:52 9:01 10:24 11:18 12:37 13:41 14:14 16:37 17:24 18:12 18:55 20:48",
  "2018-1": "0:00 0:42 1:11 2:02 2:38 3:39 4:41 6:05 7:42 9:14 10:38 11:38 13:19 14:30 15:12 16:10 18:02 19:20 21:04 22:56",
  "2018-2": "0:00 0:30 1:27 2:32 3:51 4:24 5:09 6:17 6:42 7:50 8:36 9:25 10:08 11:13 11:42 13:01 14:49 16:54 17:49 18:52",
  "2019-1": "0:00 0:28 1:07 1:54 2:42 3:20 4:09 4:49 6:09 7:07 7:45 8:29 9:18 10:50 12:08 13:00 13:53 16:23 17:51 19:28",
  "2019-2": "0:00 1:00 1:37 2:05 2:35 3:21 4:02 4:39 5:45 7:00 8:04 8:51 9:57 11:31 13:04 13:32 14:22 15:44 16:32 17:42",
  "2020-1": "0:00 0:46 1:22 2:15 3:22 4:17 5:06 5:52 6:48 8:17 8:55 9:56 11:12 11:53 13:11 14:01 15:16 16:18 17:20 17:50",
  "2020-2": "0:00 0:37 1:43 1:58 2:53 3:40 4:53 6:03 6:32 7:09 8:31 9:49 11:20 12:41 14:08 15:11 15:54 17:00 18:48 20:29",
  "2022-2": "0:00 0:33 1:03 1:39 2:24 3:47 4:35 6:54 8:08 9:19 10:37 12:45 13:55 15:25 16:16 17:15 19:47 22:25 24:56 30:10",
  "2023-1": "0:00 0:33 1:11 2:02 3:26 4:08 5:36 6:36 7:32 8:08 9:37 10:16 11:06 11:56 13:24 15:29 18:17 21:32 23:02 24:22",
  "2023-2": "0:00 0:28 0:56 1:40 2:55 3:38 5:51 7:06 8:08 9:39 11:14 12:22 13:45 14:56 16:41 18:30 20:19 21:41 23:55 26:21"
};
const playlists079={
  "2016-1": {
    "playlist": "PLGOlmSYeKeJUxq_O-nO_8ra-EUJITeTa-",
    "id": "-BD8hIASLfU"
  },
  "2018-2": {
    "playlist": "PLB_8V9tqk59jgjNybe4LbGm2p6FPxDszd",
    "id": "oRibm1wtvXk"
  },
  "2022-2": {
    "playlist": "PLB_8V9tqk59jurXigxx0BzeqPD5xqjunm",
    "id": "4G-ZLo4nMs4"
  }
};
const published079=Object.entries(chapterData079).flatMap(([key,times])=>{
 const [year,paper]=key.split('-').map(Number), full=paper076(year,paper);
 return times.split(' ').map((stamp,i)=>({...full,year,paper,q:i+1,stamp,seconds:parseStamp076(stamp),source:'R2Drew2 · supplied chapter'}));
});
// Public video descriptions explicitly identify question starts; no guessed playlist ordering.
const direct079=[
  {
    "year": 2016,
    "paper": 1,
    "q": 10,
    "id": "pzryVQrJG8A",
    "stamp": "0:35",
    "seconds": 35,
    "source": "SHBP · publisher chapter"
  },
  {
    "year": 2016,
    "paper": 1,
    "q": 11,
    "id": "pzryVQrJG8A",
    "stamp": "2:22",
    "seconds": 142,
    "source": "SHBP · publisher chapter"
  },
  {
    "year": 2016,
    "paper": 1,
    "q": 12,
    "id": "pzryVQrJG8A",
    "stamp": "6:47",
    "seconds": 407,
    "source": "SHBP · publisher chapter"
  },
  {
    "year": 2016,
    "paper": 1,
    "q": 13,
    "id": "8fG_6UVAbDs",
    "stamp": "1:35",
    "seconds": 95,
    "source": "SHBP · publisher chapter"
  },
  {
    "year": 2016,
    "paper": 1,
    "q": 14,
    "id": "8fG_6UVAbDs",
    "stamp": "8:07",
    "seconds": 487,
    "source": "SHBP · publisher chapter"
  },
  {
    "year": 2016,
    "paper": 1,
    "q": 15,
    "id": "8fG_6UVAbDs",
    "stamp": "15:10",
    "seconds": 910,
    "source": "SHBP · publisher chapter"
  }
];
const previousExact079=exact076;
exact076=function(y,p,q){
 return ((y===2016||(y===2018&&p===2))?published079.find(v=>v.year===y&&v.paper===p&&v.q===q):null)||extra076.find(v=>v.year===y&&v.paper===p&&v.q===q)||published079.find(v=>v.year===y&&v.paper===p&&v.q===q)||direct079.find(v=>v.year===y&&v.paper===p&&v.q===q)||previousExact079(y,p,q);
};
const previousLocal079=localLink077;
localLink077=v=>previousLocal079(v).replace('release=078','release=0794');
function chapterPlaylist079(y,p){return playlists079[y+'-'+p]}
const previousReview079=videoReview076;
videoReview076=function(parent,y,p,q){
 const published=published079.find(v=>v.year===y&&v.paper===p&&v.q===q);
 const local=extra076.find(v=>v.year===y&&v.paper===p&&v.q===q);
 const supplied=((y===2016||(y===2018&&p===2))?published:null)||local||published;
 const direct=direct079.find(v=>v.year===y&&v.paper===p&&v.q===q);
 const list=chapterPlaylist079(y,p);
 const chosen=supplied||direct;
 if(chosen){
  add(parent,'p',chosen.source+' · Q'+q+' · '+chosen.stamp,'muted');
  embed076(parent,chosen,'Play Q'+q+' inside Fresh · '+chosen.stamp);
  if(y===2023&&p===2&&q===6&&published)embed076(parent,{...published,seconds:292,stamp:'4:52'},'Q6 additional chapter · 4:52');
  const old=video071.find(v=>v.year===y&&v.paper===p&&v.q===q);
  if(supplied&&direct){const d=add(parent,'details');add(d,'summary','Alternative publisher chapter');embed076(d,direct,'Play alternative · '+direct.stamp);}
  if(old){const d=add(parent,'details');add(d,'summary','Alternative publisher walkthrough');embed076(d,old,'Play alternative · '+old.stamp);}
 }
 if(list){
  const d=add(parent,'details');d.open=!chosen;add(d,'summary','Question walkthrough playlist · inside Fresh');
  add(d,'p','Select Q'+q+' by its title in the player playlist. The question-to-video mapping is not yet verified; selecting a question here does not automatically select its video.','muted');
  embed076(d,{...list,year:y,paper:p,q,title:'TMUA '+y+' Paper '+p+' playlist'},'Load embedded playlist');
 }
 if(!chosen){previousReview079(parent,y,p,q);}
 else{const full=paper076(y,p);if(full){const d=add(parent,'details');add(d,'summary','Full paper from beginning');embed076(d,full);}}
};
questionVideos076=function(area){
 add(area,'h2','Video solutions · question navigator');
 add(area,'p','Choose a year, paper and question. Supplied chapter bookmarks and individual walkthroughs play inside Fresh; some questions have a shared chapter. All three supplied playlists are available in the embedded player.');
 const totals=add(area,'p',undefined,'muted');
 const nav=add(area,'nav');link(nav,'Advanced course','#TMUA/lessons');link(nav,'Digital library','#TMUA/library');link(nav,'Exam Studio','#TMUA/studio');link(nav,'Historical papers','#TMUA/archive');
 const c=add(area,'div',undefined,'library-controls');
 function select(title,values){const l=add(c,'label',title),s=add(l,'select');s.setAttribute('aria-label',title);values.forEach(v=>add(s,'option',String(v)));return s;}
 const y=select('Year',[2023,2022,2021,2020,2019,2018,2017,2016]),p=select('Paper',[1,2]),n=select('Question',Array.from({length:20},(_,i)=>i+1));
 const route=location.hash.match(/videos\/(20(?:1[6-9]|2[0-3]))-([12])-(\d{1,2})$/);
 if(route&&+route[3]>=1&&+route[3]<=20){y.value=route[1];p.value=route[2];n.value=route[3];}
 const grid=add(area,'div',undefined,'chapter-grid'),player=add(area,'section',undefined,'card'),editor=add(area,'section');
 function update(){
  const year=+y.value,paper=+p.value,q=+n.value;
  totals.textContent=drew076.reduce((a,d)=>a+count076(d.year,d.paper),0)+'/320 indexed question starts · 16/16 full-paper references · 3 embedded playlists · 260 supplied bookmarks · 6 alternative 2016 Paper 1 publisher chapters';
  grid.replaceChildren();player.replaceChildren();editor.replaceChildren();
  for(let j=1;j<=20;j++){const v=exact076(year,paper,j),list=chapterPlaylist079(year,paper),b=btn(grid,'Q'+j+' · '+(v?v.stamp:list?'playlist':'full paper'),()=>{n.value=String(j);update()});b.className=(j===q?'primary ':'')+(!v?'missing-chapter':'');b.title=v?'Indexed chapter or individual video':list?'Choose question in playlist':'Full paper only';}
  add(player,'h3',year+' · Paper '+paper+' · Q'+q);videoReview076(player,year,paper,q);
  link(player,'Direct link to this question','#TMUA/videos/'+year+'-'+paper+'-'+q);import076(editor,year,paper,update);
 }
 y.onchange=p.onchange=n.onchange=update;update();
 const extras=add(area,'details',undefined,'card');add(extras,'summary','Additional preparation and mock walkthroughs');for(const v of community076){add(extras,'h3',v.title);embed076(extras,v);}embed076(extras,{playlist:'PL5cY5CwQvGSTTZ4y1wfjw5dpM84h0lL_X',title:'TMUA preparation playlist'},'Load preparation playlist');
 const credits=add(area,'section',undefined,'card');add(credits,'h3','Acknowledgements');add(credits,'p','Special thanks to R2Drew2 for the TMUA video walkthroughs that support our historical question navigator. Videos remain the property of their original creators and are streamed from YouTube. Fresh is independent and is not endorsed by the creators.','muted');external(credits,'R2Drew2 on YouTube','https://www.youtube.com/@rtwodrew2');add(credits,'p','Additional TMUA preparation resource featured in R2Drew2’s videos:','muted');external(credits,'Explore TMUA.co.uk','https://tmua.co.uk/');
 link(area,'Playback diagnostics','video-check.html');add(area,'p','Videos are streamed by their original publishers; internet access and permission to embed are required. Chapter times are supplied by the maintainer or publisher descriptions; playback has not been independently tested.','muted');
};
function release079(){const r=document.querySelector('.release-line');if(r)r.textContent='v0.7.9.4 · Chapter-indexed video solutions · Native lessons and tests';}
window.addEventListener('hashchange',release079);
// MAT is retired from the active admissions workspace; legacy routes return home.
delete data.MAT;
if(/^#MAT(?:\/|$)/i.test(location.hash))location.hash='home';
render();release079();
