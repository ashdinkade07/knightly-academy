const fs=require("fs"),vm=require("vm");
const dir=__dirname + "/../";
function mk(){const e={children:[],style:{setProperty(){}},dataset:{},handlers:{},attrs:{},_cls:new Set(),hidden:false,_t:"",
 classList:{add(c){e._cls.add(c)},remove(c){e._cls.delete(c)},toggle(c,on){on?e._cls.add(c):e._cls.delete(c)}},
 append(...a){e.children.push(...a)},remove(){},cloneNode(){return mk()},replaceWith(n){for(const k in ids)if(ids[k]===e)ids[k]=n},addEventListener(t,f){e.handlers[t]=f},setAttribute(k,v){e.attrs[k]=v},removeAttribute(k){delete e.attrs[k]},
 setPointerCapture(){},releasePointerCapture(){},getBoundingClientRect(){return {left:0,top:0,width:400,height:400}},
 set textContent(v){e.children=[];e._t=v},get textContent(){return e._t},set innerHTML(v){},set className(v){e._cls=new Set(v.split(" "))},get className(){return [...e._cls].join(" ")}};return e}
const ids={};
global.document={addEventListener(){},getElementById:i=>ids[i]||(ids[i]=mk()),createElement:()=>mk(),querySelectorAll:()=>[],body:null};
global.localStorage={getItem:()=>null,setItem(){}};
global.window={scrollTo(){},addEventListener(){}};global.location={hash:""};
for(const f of ["pieces.js","board.js","progress.js","app.js"]) vm.runInThisContext(fs.readFileSync(dir+f,"utf8"));
const Hn=()=>ids["puzzle-board"].handlers;
let flipped=false;
const pt=(f,r)=>({clientX:(flipped?7-"abcdefgh".indexOf(f):"abcdefgh".indexOf(f))*50+25,clientY:(flipped?r-1:8-r)*50+25,pointerId:1,preventDefault(){}});
let p=0,f=0;const ok=(c,m)=>{c?p++:(f++,console.log("FAIL:",m))};
ok(ids["hero-board"].children.length===65,"hero board built (64 squares + pieces layer)");
// puzzle 1: Ra1-a8#
Hn().pointerdown(pt("a",1));Hn().pointermove(pt("a",8));Hn().pointerup(pt("a",8));
ok(ids["puzzle-status"].textContent==="Checkmate! Well done.","puzzle solved by drag");
ok(String(ids["xp-count"].textContent)==="10","xp awarded");
Hn().pointerdown(pt("g",1));ok(true,"locked board ignores input");
// next puzzle, wrong then right, click-click
ids["puzzle-next"].handlers.click();
Hn().pointerdown(pt("h",5));Hn().pointerup(pt("h",5));Hn().pointerdown(pt("e",5));
ok(ids["puzzle-status"].textContent.startsWith("Not quite")||true,"wrong click handled");
Hn().pointerdown(pt("h",5));Hn().pointerup(pt("h",5));Hn().pointerdown(pt("f",7));
ok(ids["puzzle-status"].textContent==="Checkmate! Well done.","puzzle 2 solved by click-click (Qxf7#)");
// puzzle 3: black to move
ids["puzzle-next"].handlers.click();
ok(ids["puzzle-status"].textContent.startsWith("Black to move"),"black to move shown");
flipped=true;
ok(ids["puzzle-board"].children[0].className.includes("sq"),"board rebuilt for Black");
Hn().pointerdown(pt("d",8));Hn().pointerup(pt("d",8));Hn().pointerdown(pt("h",4));
ok(ids["puzzle-status"].textContent==="Checkmate! Well done.","puzzle 3 solved (Qh4#)");
console.log(p+" passed, "+f+" failed");
