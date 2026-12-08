const fs=require("fs"),vm=require("vm");
global.localStorage={_d:{},getItem(k){return this._d[k]??null},setItem(k,v){this._d[k]=String(v)}};
global.document={};
vm.runInThisContext(fs.readFileSync(__dirname + "/../progress.js","utf8"));
const KP=KnightlyProgress;let pass=0,fail=0;const ok=(c,m)=>{c?pass++:(fail++,console.log("FAIL:",m))};
const D=(y,m,d,h=12)=>new Date(y,m-1,d,h);
let i=KP.streakInfo(D(2026,12,8));ok(i.current===0&&!i.today&&i.best===0,"empty");
i=KP.recordPractice(D(2026,12,8,9));ok(i.current===1&&i.today&&i.best===1,"first day");
i=KP.recordPractice(D(2026,12,8,22));ok(i.current===1&&KP.streakInfo(D(2026,12,8)).total===1,"same day twice counts once");
i=KP.streakInfo(D(2026,12,9,8));ok(i.current===1&&!i.today,"next morning: streak still alive, not done today");
i=KP.recordPractice(D(2026,12,9));ok(i.current===2&&i.best===2,"two days");
i=KP.streakInfo(D(2026,12,11));ok(i.current===0&&i.best===2,"missed a day: streak broken, best kept");
i=KP.recordPractice(D(2026,12,11));ok(i.current===1&&i.best===2,"new streak");
// month and year boundaries
localStorage._d={};
[D(2026,12,30),D(2026,12,31),D(2027,1,1),D(2027,1,2)].forEach(d=>KP.recordPractice(d));
i=KP.streakInfo(D(2027,1,2));ok(i.current===4&&i.best===4,"across new year: "+i.current);
localStorage._d={};
[D(2027,2,27),D(2027,2,28),D(2027,3,1)].forEach(d=>KP.recordPractice(d));
ok(KP.streakInfo(D(2027,3,1)).current===3,"across end of February");
// week strip
i=KP.streakInfo(D(2027,3,2));ok(i.week.length===7&&i.week[6].today&&!i.week[6].done&&i.week[5].done&&i.week[3].done&&!i.week[2].done,"week strip");
ok(KP.dayKey(D(2027,3,2,0))==="2027-03-02"&&KP.dayKey(D(2027,3,2,23))==="2027-03-02","local day keys");
// bad stored data is ignored
localStorage._d={"knightly-streak":"{oops"};ok(KP.streakInfo().current===0,"corrupt data ignored");
// ----- streak badges -----
localStorage._d={};
let r=KP.recordPractice(D(2027,4,1));ok(r.newBadges.length===0,"no badge on day 1");
r=KP.recordPractice(D(2027,4,2));ok(r.newBadges.length===0,"no badge on day 2");
r=KP.recordPractice(D(2027,4,3));ok(r.newBadges.length===1&&r.newBadges[0].id==="streak3","Warming Up on day 3");
r=KP.recordPractice(D(2027,4,3,20));ok(r.newBadges.length===0,"same day again: no duplicate badge");
let b=KP.streakBadges(D(2027,4,3));
ok(b[0].earned&&b[0].date==="2027-04-03"&&!b[1].earned&&b[1].next&&b[1].toGo===4&&Math.abs(b[1].progress-3/7)<1e-9,"badge list after day 3");
ok(b.filter(x=>x.next).length===1,"exactly one next badge");
for(let d=4;d<=7;d++) r=KP.recordPractice(D(2027,4,d));
ok(r.newBadges.length===1&&r.newBadges[0].id==="streak7","Week Warrior on day 7");
b=KP.streakBadges(D(2027,4,20));
ok(b[0].earned&&b[1].earned&&!b[2].earned&&b[2].toGo===14&&b[2].progress===0,"broken streak keeps badges, next restarts");
// a long gap-free run unlocks several at once only when best jumps (legacy data)
localStorage._d={"knightly-streak":JSON.stringify({days:[],best:30})};
b=KP.streakBadges(D(2027,5,1));ok(b[3].earned&&b[3].date===null&&!b[4].earned,"legacy best counts, no date");
r=KP.recordPractice(D(2027,5,1));ok(r.newBadges.map(x=>x.id).join()==="streak3,streak7,streak14,streak30","legacy badges recorded on next practice");
ok(JSON.parse(localStorage._d["knightly-streak"]).earned.streak30==="2027-05-01","earned date stored");
ok(KP.streakBadges(D(2027,5,1)).every((x,k)=>k<4?x.earned:!x.earned),"badges 1-4 earned");
// all earned
localStorage._d={"knightly-streak":JSON.stringify({days:[],best:400})};
ok(KP.streakBadges().every(x=>x.earned&&!x.next),"all badges earned, none next");
KP.announceBadges([KP.STREAK_BADGES[0]]);ok(true,"announce without a DOM body does not throw");
console.log(pass+" passed, "+fail+" failed");
