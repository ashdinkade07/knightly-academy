const fs=require("fs"),vm=require("vm");
const dir=__dirname + "/../";
function mk(){const e={children:[],style:{},dataset:{},handlers:{},attrs:{},_cls:new Set(),hidden:false,_t:"",
 classList:{add(c){e._cls.add(c)},remove(c){e._cls.delete(c)},toggle(c,on){on?e._cls.add(c):e._cls.delete(c)},contains(c){return e._cls.has(c)}},
 append(...a){e.children.push(...a)},remove(){},addEventListener(t,f){e.handlers[t]=f},setAttribute(k,v){e.attrs[k]=v},removeAttribute(k){delete e.attrs[k]},
 setPointerCapture(){},releasePointerCapture(){},focus(){},getBoundingClientRect(){return {left:0,top:0,width:400,height:400}},
 set textContent(v){e.children=[];e._t=v},get textContent(){return e._t},set innerHTML(v){},set className(v){e._cls=new Set(v.split(" "))},get className(){return [...e._cls].join(" ")},
 set disabled(v){e._d=v},get disabled(){return !!e._d}};return e}
const ids={};
global.document={getElementById:i=>ids[i]||(ids[i]=mk()),createElement:()=>mk(),querySelectorAll:()=>[],body:null};
global.localStorage={_d:{},getItem(k){return this._d[k]??null},setItem(k,v){this._d[k]=v}};
global.window={};
for(const f of ["pieces.js","board.js"]) vm.runInThisContext(fs.readFileSync(dir+f,"utf8"));
let pass=0,fail=0;const ok=(c,m)=>{c?pass++:(fail++,console.log("FAIL:",m))};
// --- legal move generation ---
const g=f=>ChessBoard.parseFen(f).grid;
const start=g("rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w");
ok(ChessBoard.legalMoves(start,6,4).sort().join()==="e3,e4","e2 pawn");
ok(ChessBoard.legalMoves(start,7,1).sort().join()==="a3,c3","b1 knight");
ok(ChessBoard.legalMoves(start,7,0).length===0,"a1 rook blocked");
const pin=g("4r1k1/8/8/8/8/8/4B3/4K3 w");
ok(ChessBoard.legalMoves(pin,6,4).length===0,"pinned bishop cannot move");
ok(ChessBoard.legalMoves(pin,7,4).sort().join()==="d1,d2,f1,f2","king escapes e-file check line");
// --- lesson drag / click ---
vm.runInThisContext(fs.readFileSync(dir+"lesson.js","utf8"));
const B=ids["board"], H=B.handlers;
const sqc=(f,r)=>({clientX:"abcdefgh".indexOf(f)*50+25,clientY:(8-r)*50+25,pointerId:1,preventDefault(){}});
const status=()=>ids["step-status"].textContent;
const pieceEl=()=>board.pieces["d1"];
// illegal drop (b4): no onMove, piece slides back
H.pointerdown(sqc("d",1));ok(board.legal.includes("d5"),"dots shown for rook");
H.pointermove(sqc("b",4));H.pointerup(sqc("b",4));
ok(status()==="White to move.","illegal drop ignored");
ok(board.pieces["d1"].style.transform==="translate(300%, 700%)","snap back after illegal drop");
// legal but wrong (d3)
H.pointerdown(sqc("d",1));H.pointermove(sqc("d",3));H.pointerup(sqc("d",3));
ok(status().startsWith("Not quite"),"wrong move rejected");
ok(board.pieces["d1"]&&board.grid[7][3]==="R","rook still on d1");
ok(board.marks.wrong==="d3","wrong square flashed");
// correct drag d1->d5 (capture)
H.pointerdown(sqc("d",1));H.pointermove(sqc("d",5));H.pointerup(sqc("d",5));
ok(status()==="Correct!","correct drag accepted");
ok(board.grid[3][3]==="R"&&board.grid[7][3]===null,"grid updated");
ok(board.pieces["d5"].style.transform==="translate(300%, 300%)","piece slid to d5");
ok(board.last.from==="d1"&&board.last.to==="d5","last move recorded");
ok(!ids["btn-next"].disabled,"next unlocked");
ok(JSON.parse(localStorage.getItem("knightly-tactics1-done")).includes(0),"progress saved");
// click-click on step 2 (knight fork)
ids["btn-next"].handlers.click();
H.pointerdown(sqc("d",5));H.pointerup(sqc("d",5));
ok(board.selected==="d5"&&board.legal.includes("c7"),"knight selected, c7 legal");
H.pointerdown(sqc("c",7));
ok(status()==="Correct!","click-click accepted");
console.log(pass+" passed, "+fail+" failed");
