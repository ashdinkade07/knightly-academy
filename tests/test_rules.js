const fs=require("fs"),vm=require("vm");
const dir=__dirname + "/../";
function mk(){const e={children:[],style:{},dataset:{},handlers:{},attrs:{},_cls:new Set(),_t:"",
 classList:{add(c){e._cls.add(c)},remove(c){e._cls.delete(c)},toggle(c,on){on?e._cls.add(c):e._cls.delete(c)},contains(c){return e._cls.has(c)}},
 append(...a){e.children.push(...a)},remove(){},addEventListener(t,f){e.handlers[t]=f},setAttribute(k,v){e.attrs[k]=v},
 setPointerCapture(){},releasePointerCapture(){},getBoundingClientRect(){return {left:0,top:0,width:400,height:400}},
 set textContent(v){e.children=[];e._t=v},get textContent(){return e._t},set innerHTML(v){},set className(v){e._cls=new Set(v.split(" "))},get className(){return [...e._cls].join(" ")}};return e}
global.document={getElementById:()=>mk(),createElement:()=>mk(),querySelectorAll:()=>[],body:null};
global.window={};
for(const f of ["pieces.js","board.js"]) vm.runInThisContext(fs.readFileSync(dir+f,"utf8"));
let pass=0,fail=0;const ok=(c,m)=>{c?pass++:(fail++,console.log("FAIL:",m))};
const pt=(f,r)=>({clientX:"abcdefgh".indexOf(f)*50+25,clientY:(8-r)*50+25,pointerId:1,preventDefault(){}});
function newBoard(fen,opts){const el=mk();const b=new ChessBoard(el,Object.assign({interactive:true,flipTurn:true},opts||{}));b.setPosition(fen);return {b,H:el.handlers}}
const drag=(H,f,t)=>{H.pointerdown(pt(...f));H.pointermove(pt(...t));H.pointerup(pt(...t))};
const sorted=a=>a.slice().sort().join();

// ---------- castling ----------
let {b,H}=newBoard("r3k2r/8/8/8/8/8/8/R3K2R w KQkq - 0 1");
H.pointerdown(pt("e",1));
ok(b.legal.includes("g1")&&b.legal.includes("c1"),"both castles offered");
drag(H,["e",1],["g",1]);
ok(b.grid[7][6]==="K"&&b.grid[7][5]==="R"&&b.grid[7][7]===null&&b.grid[7][4]===null,"kingside castle moves king and rook");
ok(b.pieces["f1"]&&b.pieces["g1"]&&!b.pieces["h1"],"rook element moved");
ok(b.castling==="kq","white rights removed");
ok(b.turn==="b","turn flipped");
drag(H,["e",8],["c",8]);
ok(b.grid[0][2]==="k"&&b.grid[0][3]==="r"&&b.grid[0][0]===null,"black queenside castle");
ok(b.castling==="","all rights gone");
// castling blocked: through check, in check, no rights, pieces between
({b,H}=newBoard("r3k2r/8/8/8/8/8/5r2/R3K2R w KQkq - 0 1"));
H.pointerdown(pt("e",1));
ok(!b.legal.includes("g1")&&b.legal.includes("c1"),"cannot castle through attacked f1; queenside ok");
({b,H}=newBoard("4k3/8/8/8/8/8/4r3/R3K2R w KQ - 0 1"));
H.pointerdown(pt("e",1));
ok(!b.legal.includes("g1")&&!b.legal.includes("c1"),"cannot castle out of check");
({b,H}=newBoard("r3k2r/8/8/8/8/8/8/R3K2R w - - 0 1"));
H.pointerdown(pt("e",1));
ok(!b.legal.includes("g1")&&!b.legal.includes("c1"),"no rights, no castling");
({b,H}=newBoard("r3k2r/8/8/8/8/8/8/RN2K1NR w KQkq - 0 1"));
H.pointerdown(pt("e",1));
ok(!b.legal.includes("g1")&&!b.legal.includes("c1"),"pieces in the way");
// rook move loses that right
({b,H}=newBoard("r3k2r/8/8/8/8/8/8/R3K2R w KQkq - 0 1"));
drag(H,["h",1],["h",2]);
ok(b.castling==="Qkq","moving the h1 rook removes K only");

// ---------- en passant ----------
({b,H}=newBoard("4k3/8/8/3pP3/8/8/8/4K3 w - d6 0 1"));
H.pointerdown(pt("e",5));
ok(b.legal.includes("d6"),"en passant square offered");
ok(b.sqEls["d6"]._cls.has("cap"),"shown as a capture ring");
drag(H,["e",5],["d",6]);
ok(b.grid[2][3]==="P"&&b.grid[3][3]===null&&b.grid[3][4]===null,"captured pawn removed");
ok(!b.pieces["d5"]&&b.pieces["d6"],"captured pawn element removed");
ok(b.ep===null,"ep cleared after the move");
// ep only available right after a double push
({b,H}=newBoard("rnbqkbnr/pppppppp/8/4P3/8/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1"));
drag(H,["d",7],["d",5]);
ok(b.ep==="d6","double push sets ep square");
H.pointerdown(pt("e",5));
ok(b.legal.includes("d6"),"white may capture en passant now");
drag(H,["e",5],["d",6]);
ok(b.grid[3][3]===null,"black pawn on d5 captured");
({b,H}=newBoard("rnbqkbnr/pppp1ppp/8/4P3/8/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1"));
drag(H,["d",7],["d",5]);drag(H,["a",2],["a",3]);drag(H,["a",7],["a",6]);
H.pointerdown(pt("e",5));
ok(!b.legal.includes("d6"),"en passant expires after one move");
// pinned en passant (king and rook on the same rank) is illegal
({b,H}=newBoard("8/8/8/KpP4r/8/8/8/7k w - b6 0 1"));
H.pointerdown(pt("c",5));
ok(!b.legal.includes("b6"),"en passant that exposes the king is illegal");

// ---------- promotion ----------
({b,H}=newBoard("8/4P3/8/8/8/8/k7/4K3 w - - 0 1"));
drag(H,["e",7],["e",8]);
ok(b.promo&&b.promo.choices.length===4,"chooser shown");
ok(b.grid[1][4]==="P","pawn not promoted until a choice is made");
b.promo.choices.find(c=>c.letter==="n").el.handlers.click({stopPropagation(){}});
ok(b.grid[0][4]==="N"&&b.grid[1][4]===null,"promoted to a knight");
ok(!b.promo,"chooser closed");
ok(b.pieces["e8"]&&b.pieces["e8"]._cls.has("pc-w"),"white promoted piece shown");
// cancel
({b,H}=newBoard("8/4P3/8/8/8/8/k7/4K3 w - - 0 1"));
drag(H,["e",7],["e",8]);
b.promo.wrap.handlers.click();
ok(b.grid[1][4]==="P"&&!b.promo&&b.pieces["e7"].style.transform==="translate(400%, 100%)","cancel returns the pawn");
H.pointerdown(pt("e",7));
ok(b.legal.includes("e8"),"can try again after cancelling");
// capture-promotion and black promotion
({b,H}=newBoard("3r4/4P3/8/8/8/8/p7/4K3 w - - 0 1"));
drag(H,["e",7],["d",8]);
b.promo.choices.find(c=>c.letter==="q").el.handlers.click({stopPropagation(){}});
ok(b.grid[0][3]==="Q"&&Object.keys(b.pieces).length===3,"capture with promotion");
({b,H}=newBoard("8/8/8/8/8/8/p7/4K2k b - - 0 1"));
drag(H,["a",2],["a",1]);
ok(b.promo&&b.promo.wrap&&b.promo.choices.length===4,"black chooser shown");
b.promo.choices.find(c=>c.letter==="r").el.handlers.click({stopPropagation(){}});
ok(b.grid[7][0]==="r","black promoted to a rook");

// ---------- check, mate, stalemate ----------
({b,H}=newBoard("rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1"));
drag(H,["f",2],["f",3]);drag(H,["e",7],["e",5]);drag(H,["g",2],["g",4]);drag(H,["d",8],["h",4]);
let s=b.status();
ok(s.over==="checkmate"&&s.check&&s.turn==="w","fool's mate detected");
({b,H}=newBoard("7k/5Q2/6K1/8/8/8/8/8 b - - 0 1"));
s=b.status();ok(s.over==="stalemate"&&!s.check,"stalemate detected");
({b,H}=newBoard("rnbqkbnr/pppp1ppp/8/4p3/8/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2"));
drag(H,["d",1],["h",5]);drag(H,["a",7],["a",6]);drag(H,["h",5],["f",7]);
s=b.status();ok(s.check&&s.over===null,"check with an escape is not mate");
// legacy FEN without castling field still works
({b,H}=newBoard("6k1/5ppp/8/8/8/8/8/R5K1 w"));
H.pointerdown(pt("g",1));
ok(b.castling===""&&!b.legal.includes("g1"),"short FEN has no castling");
console.log(pass+" passed, "+fail+" failed");
