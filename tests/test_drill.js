const fs=require("fs"),vm=require("vm");
const dir=__dirname + "/../";
function mk(){const e={children:[],style:{},dataset:{},handlers:{},attrs:{},_cls:new Set(),_t:"",hidden:false,disabled:false,id:"",
 classList:{add(c){e._cls.add(c)},remove(c){e._cls.delete(c)},toggle(c,on){on?e._cls.add(c):e._cls.delete(c)},contains(c){return e._cls.has(c)}},
 append(...a){e.children.push(...a)},remove(){},addEventListener(t,f){e.handlers[t]=f},setAttribute(k,v){e.attrs[k]=v},
 replaceWith(n){ids[e.id]=n;n.id=e.id},
 setPointerCapture(){},releasePointerCapture(){},scrollIntoView(){},getBoundingClientRect(){return {left:0,top:0,width:400,height:400}},
 set textContent(v){e.children=[];e._t=String(v)},get textContent(){return e._t},set innerHTML(v){},set className(v){e._cls=new Set(v.split(" "))},get className(){return [...e._cls].join(" ")}};return e}
const ids={};
global.document={getElementById:i=>{if(!ids[i]){ids[i]=mk();ids[i].id=i}return ids[i]},createElement:()=>mk(),createElementNS:()=>mk(),createTextNode:s=>({_t:s}),querySelectorAll:()=>[],head:{append(el){setTimeout(()=>el.onerror&&el.onerror())}},body:null};
let timers=[];global.setTimeout=f=>{timers.push(f);return timers.length};
const flush=()=>{let n=0;while(timers.length&&n++<5000)timers.shift()()};
global.localStorage={_d:{},getItem(k){return this._d[k]??null},setItem(k,v){this._d[k]=String(v)}};
let pass=0,fail=0;const ok=(c,m)=>{c?pass++:(fail++,console.log("FAIL:",m))};
for(const f of ["pieces.js","board.js","progress.js","course-vienna.js","course-traps-black.js","course-london.js"]) vm.runInThisContext(fs.readFileSync(dir+f,"utf8"));
const KP=globalThis.KnightlyProgress;
// progress: vienna and traps-black finished, london partly
for(const [id,all] of [["vienna",1],["traps-black",1],["london",0]]){const st=KP.courseSteps(COURSE_DATA[id]);KP.writeSaved(id,{done:all?st.ids:st.ids.slice(0,9),stars:{}})}
const poolL=KP.drillPool(COURSE_DATA.london,KP.readSaved("london"));
ok(poolL.length>0&&poolL.length<KP.drillPool(COURSE_DATA.london,{done:KP.courseSteps(COURSE_DATA.london).ids}).length,"partial pool is smaller: "+poolL.length);
global.location={search:"?c=vienna,traps-black,london,nope&n=12",href:""};
vm.runInThisContext(fs.readFileSync(dir+"drill.js","utf8"));
const tick=()=>new Promise(r=>setImmediate(r));
(async()=>{
  for(let i=0;i<5;i++){flush();await tick();}
  const txt=i=>ids[i].textContent;
  ok(txt("btn-primary")==="Start drill","intro button "+txt("btn-primary"));
  ok(ids["mix-list"].children.length===3,"3 courses in the mix (bad id skipped): "+ids["mix-list"].children.length);
  ok(txt("coach-sub").includes("turns round"),"warns about the board turning");
  const H=()=>ids["board"].handlers;
  const S=()=>__drillState();
  const pt=n=>{const b=S().black;return {clientX:(b?7-"abcdefgh".indexOf(n[0]):"abcdefgh".indexOf(n[0]))*50+25,clientY:(b?(+n[1]-1):(8-+n[1]))*50+25,pointerId:1,preventDefault(){}}};
  ChessBoard.prototype.askPromotion=function(f,t,w,done){done(globalThis.__promo||null)};
  const mv=m=>{globalThis.__promo=m[4]||null;const h=H();h.pointerdown(pt(m.slice(0,2)));h.pointermove(pt(m.slice(2,4)));h.pointerup(pt(m.slice(2,4)));flush()};
  const playCurrent=()=>{const s=S();const mineP=p=>p%2===(s.black?1:0);for(let k=s.ply;k<s.endPly;k++){if(mineP(k))mv(s.line[k].m)}};
  Math.random=(()=>{let x=7;return()=>(x=(x*9301+49297)%233280)/233280})();
  ids["btn-primary"].handlers.click();flush();
  const q=S().queue;ok(q.length===12,"12 lines picked: "+q.length);
  const counts={};q.forEach(c=>counts[c]=(counts[c]||0)+1);
  ok(Object.keys(counts).length===3,"all 3 courses used "+JSON.stringify(counts));
  let repeats=0;for(let i=1;i<q.length;i++)if(q[i]===q[i-1])repeats++;
  ok(repeats<=2,"few back-to-back repeats: "+repeats+" "+q.join(" "));
  // first line: one wrong move costs a heart and the position comes back at the end
  const s0=S();const sideChanges=[];
  const wrong=s0.black?"a7a6":"a2a3";const h=H();h.pointerdown(pt(wrong.slice(0,2)));h.pointermove(pt(wrong.slice(2)));h.pointerup(pt(wrong.slice(2)));flush();
  ok(S().hearts===2,"wrong move costs a heart");
  ok(S().queue.length===13&&S().queue[12].endsWith("*"),"missed position queued");
  let guard=0,lastBlack=null,flips=0;
  while(txt("btn-primary")!=="Drill again"&&guard++<40){ if(lastBlack!==null&&S().black!==lastBlack)flips++; lastBlack=S().black; playCurrent(); }
  ok(txt("btn-primary")==="Drill again","drill passed: "+txt("coach-text"));
  ok(flips>0,"board turned round between sides: "+flips);
  ok(ids["board"].children.length>0,"board element rebuilt");
  const mix=JSON.parse(localStorage.getItem("knightly-mixed-drills"));
  ok(mix&&mix.count===1,"mixed drill recorded");
  ok(["vienna","traps-black","london"].every(id=>KP.readSaved(id).lastDrill>0),"last drilled set on each course");
  ok(JSON.parse(localStorage.getItem("knightly-xp"))===24,"xp +24: "+localStorage.getItem("knightly-xp"));
  ok(txt("streak-count")==="1"&&txt("result-text").includes("Streak: 1 day"),"drill starts a streak: "+txt("result-text"));
  console.log(pass+" passed, "+fail+" failed");
})();
