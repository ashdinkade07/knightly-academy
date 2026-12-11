const CID=process.env.C||"london";
const fs=require("fs"),vm=require("vm");
const dir=__dirname + "/../";
function mk(){const e={children:[],style:{},dataset:{},handlers:{},attrs:{},_cls:new Set(),_t:"",hidden:false,disabled:false,
 classList:{add(c){e._cls.add(c)},remove(c){e._cls.delete(c)},toggle(c,on){on?e._cls.add(c):e._cls.delete(c)},contains(c){return e._cls.has(c)}},
 append(...a){e.children.push(...a)},remove(){},addEventListener(t,f){e.handlers[t]=f},setAttribute(k,v){e.attrs[k]=v},
 setPointerCapture(){},releasePointerCapture(){},scrollIntoView(){},getBoundingClientRect(){return {left:0,top:0,width:400,height:400}},
 set textContent(v){e.children=[];e._t=String(v)},get textContent(){return e._t},set innerHTML(v){},set className(v){e._cls=new Set(v.split(" "))},get className(){return [...e._cls].join(" ")}};return e}
const ids={};
global.document={getElementById:i=>ids[i]||(ids[i]=mk()),createElement:()=>mk(),createElementNS:()=>mk(),createTextNode:s=>({_t:s}),querySelectorAll:()=>[],body:null,title:""};
let timers=[];global.setTimeout=(f)=>{timers.push(f);return timers.length};global.clearTimeout=()=>{};
const flush=()=>{let n=0;while(timers.length&&n++<3000){const f=timers.shift();f()}};
global.localStorage={_d:{},getItem(k){return this._d[k]??null},setItem(k,v){this._d[k]=v}};
global.location={search:"?c="+CID+""};global.window={};
for(const f of ["pieces.js","board.js","progress.js","course-"+CID+".js"]) vm.runInThisContext(fs.readFileSync(dir+f,"utf8"));
const D=COURSE_DATA[CID];const SIDE=D.side==="black"?1:0;const mine=i=>i%2===SIDE;const fst=p=>p+((p%2)!==SIDE?1:0);const WA=SIDE?"a7a6":"a2a3",WB=SIDE?"h7h6":"h2h3";
let pass=0,fail=0;const ok=(c,m)=>{c?pass++:(fail++,console.log("FAIL:",m))};
const START="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";
function checkLine(line,label){
  const b=new ChessBoard(mk(),{flipTurn:true});b.setPosition(START);let msg="";
  line.forEach((it,i)=>{
    const f=it.m.slice(0,2),t=it.m.slice(2,4);const rr=8-+f[1],cc="abcdefgh".indexOf(f[0]);const p=b.grid[rr][cc];
    const white=p&&p===p.toUpperCase();
    if(!p||white!==(i%2===0)||!ChessBoard.legalMoves(b.grid,rr,cc,b.state()).includes(t)) msg+=" bad move "+i+" "+it.m; else b.move(f,t,it.m[4]);
    if(!it.san) msg+=" nosan "+i;
    if(mine(i)&&(!it.note||!it.hint)) msg+=" missing text "+i;
  });
  ok(!msg,label+msg);
}
D.chapters.forEach(ch=>{
  ch.lessons.forEach(L=>{L.runs.forEach((r,i)=>checkLine(r.line,L.id+" run "+i));L.teach.forEach((s,i)=>{if(s.line)checkLine(s.line,L.id+" slide "+i)})});
  ch.quiz.pool.forEach((v,i)=>checkLine(v.line,ch.id+" pool "+i));
});
vm.runInThisContext(fs.readFileSync(dir+"course.js","utf8"));
const H=ids["board"].handlers;
const pt=n=>({clientX:(SIDE?7-"abcdefgh".indexOf(n[0]):"abcdefgh".indexOf(n[0]))*50+25,clientY:(SIDE?(+n[1]-1):(8-+n[1]))*50+25,pointerId:1,preventDefault(){}});
const drag=(f,t)=>{H.pointerdown(pt(f));H.pointermove(pt(t));H.pointerup(pt(t))};
const txt=id=>ids[id].textContent, click=id=>{ids[id].handlers.click();flush()};
ChessBoard.prototype.askPromotion=function(f,t,w,done){done(globalThis.__promo||null)};
const mv=(m)=>{globalThis.__promo=m[4]||null;drag(m.slice(0,2),m.slice(2,4));flush()};
flush();
// studies were built
D.chapters.forEach(ch=>{
  ok(ch.studies&&ch.studies.length>=1,ch.id+" has studies "+(ch.studies&&ch.studies.length));
  ch.studies.forEach(st=>{ok(st.slides.length>=1&&st.runs.length>=1,st.id+" slides/runs");ok(st.slides.every(s=>s.line),st.id+" slide lines")});
});
ok(!ids["view-home"].hidden&&ids["view-chapter"].hidden&&ids["view-play"].hidden,"opens on course home");
ok(ids["chapter-cards"].children.length===D.chapters.length,"chapter cards");
ok(txt("btn-continue")==="Start course","start label");
click("btn-continue");
ok(!ids["view-play"].hidden&&ids["view-home"].hidden,"continue opens player");
let xpExpected=0;const xp=()=>JSON.parse(localStorage.getItem("knightly-xp"));
let totalItems=0,firstStudy=true;
D.chapters.forEach((ch,ci)=>{
  ch.studies.forEach((st,si)=>{
    ok(txt("mode-pill")==="Learn"&&txt("stage-title")==="Study "+(si+1)+": "+st.title,"on learn "+st.id+" got "+txt("stage-title"));
    // learn
    let finishedByMove=false;
    for(let k=0;k<st.slides.length;k++){
      const s=st.slides[k];
      ok(txt("coach-text")===s.text,st.id+" slide "+k+" text");
      if(ids["btn-primary"].hidden){
        ok(ids["board"]._cls.has("interactive")&&txt("coach-sub").startsWith("Your turn"),st.id+" move slide live "+k);
        if(firstStudy&&k===1){drag(WA.slice(0,2),WA.slice(2));ok(txt("coach-sub").startsWith("Not that one"),"wrong move in learn rejected")}
        mv(s.line[s.at].m);
        const nx=st.slides[k+1];
        if(nx&&nx.line!==s.line){ok(txt("btn-primary")==="Next variation","manual switch "+st.id+" "+k);click("btn-primary")}
        if(!nx)finishedByMove=true;
      } else {
        ok(txt("btn-primary")===(k<st.slides.length-1?"Next":"Finish study"),st.id+" label "+k+": "+txt("btn-primary"));
        click("btn-primary");
      }
    }
    ok(txt("mode-pill")==="Learned","learn done "+st.id+" got "+txt("mode-pill"));
    xpExpected+=15;ok(xp()===xpExpected,"xp after learn "+st.id+" "+xp()+" vs "+xpExpected);
    ok(txt("btn-primary")==="Practice it","next is skill");
    click("btn-primary");
    // skill
    ok(txt("mode-pill")==="Skill","skill mode "+st.id);
    st.runs.forEach((r,ri)=>{
      if(firstStudy&&ri===0){drag(WA.slice(0,2),WA.slice(2));ok(txt("coach-sub").startsWith("That is not the move"),"off-book rejected");click("btn-hint");ok(txt("coach-sub").startsWith("Hint: the highlighted")&&!txt("coach-sub").includes("d4"),"hint lights piece")}
      for(let q=fst(r.prelude);q<r.line.length;q+=2) mv(r.line[q].m);
      if(ri<st.runs.length-1){ok(txt("btn-primary")==="Next variation","manual next run");click("btn-primary")}
    });
    if(firstStudy){ok(txt("btn-primary")==="Review misses","misses replayed");click("btn-primary");const r=st.runs[0];for(let q=fst(r.prelude);q<r.line.length;q+=2)mv(r.line[q].m)}
    ok(txt("mode-pill")==="Skill complete","skill complete "+st.id+" got "+txt("mode-pill"));
    xpExpected+=firstStudy?15:25;ok(xp()===xpExpected,"xp after skill "+st.id+" "+xp()+" vs "+xpExpected);
    firstStudy=false;
    const last=si===ch.studies.length-1;
    ok(txt("btn-primary")===(last?"Take the chapter test":"Next study"),"after skill label "+txt("btn-primary"));
    click("btn-primary");
  });
  // test
  ok(txt("mode-pill")==="Quiz"&&txt("btn-primary")==="Start quiz","quiz intro "+ch.id);
  let rnd=0;Math.random=()=>rnd;
  const shuffleLike=a=>{const r=a.slice();for(let i=r.length-1;i>0;i--){const j=Math.floor(rnd*(i+1));const t=r[i];r[i]=r[j];r[j]=t}return r};
  const picks=shuffleLike(ch.quiz.pool).slice(0,Math.min(ch.quiz.count,ch.quiz.pool.length));
  if(ci===0){
    click("btn-primary");
    drag(WA.slice(0,2),WA.slice(2));ok(txt("coach-sub").startsWith("Not quite"),"quiz wrong move");
    drag(WB.slice(0,2),WB.slice(2));drag(WA.slice(0,2),WA.slice(2));
    ok(txt("coach-text").includes("out of hearts"),"fails after 3");
    ok(txt("btn-primary")==="Try again","retry");
    rnd=0.3;click("btn-primary");
    const p2=shuffleLike(ch.quiz.pool).slice(0,Math.min(ch.quiz.count,ch.quiz.pool.length));
    drag(WA.slice(0,2),WA.slice(2));
    p2.forEach(v=>{for(let k=fst(v.prelude);k<v.line.length;k+=2)mv(v.line[k].m)});
    ok(txt("coach-text").includes("missed"),"missed position returns");
    mv(p2[0].line[fst(p2[0].prelude)].m);
  } else {
    click("btn-primary");
    picks.forEach(v=>{for(let k=fst(v.prelude);k<v.line.length;k+=2)mv(v.line[k].m)});
  }
  ok(txt("mode-pill")==="Test passed","test passed "+ch.id+" got "+txt("mode-pill"));
  xpExpected+=30;ok(xp()===xpExpected,"xp after test "+ch.id);
  if(ci<D.chapters.length-1){ok(txt("btn-primary")==="Start next chapter","next chapter");click("btn-primary")}
});
// back to the map and home
click("btn-back");ok(!ids["view-chapter"].hidden,"chapter map from test end");
ok(ids["path"].children.length===ch_items(D.chapters.length-1),"path nodes: "+ids["path"].children.length);
function ch_items(ci){return D.chapters[ci].studies.length*2+1}
const saved=JSON.parse(localStorage.getItem("knightly-course3-"+CID));
const total=D.chapters.reduce((n,c)=>n+c.studies.length*2+1,0);
ok(saved.done.length===total,"all "+total+" steps saved, got "+saved.done.length);
click("btn-to-home");
ok(!ids["view-home"].hidden&&txt("progress-pct")==="100%","home shows 100%");
ok(txt("btn-continue")==="Review course","review label");
// drill shuffle
rnd=0;click("btn-drill");
ok(!ids["view-play"].hidden&&txt("mode-pill")==="Quiz","drill opens quiz");
click("btn-primary");
{ // play the drill through and check it is recorded for the Practice page
  const shuffleLike=a=>{const r=a.slice();for(let i=r.length-1;i>0;i--){const j=Math.floor(rnd*(i+1));const t=r[i];r[i]=r[j];r[j]=t}return r};
  const pool=[];D.chapters.forEach(ch=>ch.studies.forEach(st=>st.runs.forEach(r=>pool.push(r))));
  const picks=shuffleLike(pool).slice(0,Math.min(5,pool.length));
  picks.forEach(v=>{for(let k=fst(v.prelude);k<v.line.length;k+=2)mv(v.line[k].m)});
  ok(txt("mode-pill")==="Drill complete","drill complete, got "+txt("mode-pill"));
  const sv=JSON.parse(localStorage.getItem("knightly-course3-"+CID));
  ok(sv.drills===1&&sv.lastDrill>0,"drill recorded "+sv.drills);
}
{ const sk=JSON.parse(localStorage.getItem("knightly-streak")); ok(sk&&sk.days.length===1&&sk.best===1,"streak recorded once today"); ok(txt("streak-count")==="1","streak chip shows 1"); }
console.log(pass+" passed, "+fail+" failed");
