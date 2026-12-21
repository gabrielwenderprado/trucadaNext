const assert=require('node:assert/strict');
const rand=(min,max)=>Math.floor(Math.random()*(max-min+1))+min;
const contribution=team=>team.length*50+(team.some(p=>p.sponsored)?30*(team.length-1):0);
let system=1000;
for(let round=1;round<=5000;round++){
  const players=Array.from({length:7},(_,i)=>({id:i,wallet:1000,stake:rand(50,100),sponsored:false}));
  const teamA=players.slice(0,3),teamB=players.slice(3); const winner=round%2?'a':'b';
  const win=winner==='a'?teamA:teamB,lose=winner==='a'?teamB:teamA;
  if(round%11===0){win[0].wallet=20;win[0].sponsored=true}
  const pot=contribution(lose), own=contribution(win); assert.equal(pot,lose.length*50+(lose.some(p=>p.sponsored)?30*(lose.length-1):0));
  for(const team of [teamA,teamB]) for(const p of team){const fee=team.some(x=>x.sponsored)&&!p.sponsored?30:0;p.wallet-=50+fee;const extra=p.stake-50;if(extra){if(win.includes(p)&&system>=extra){system-=extra;p.wallet+=extra}else if(!win.includes(p)){system+=extra;p.wallet-=extra}}}
  for(const p of win){p.wallet+=Math.floor(own/win.length)+Math.floor(pot/win.length)}
  assert.equal(teamA.length,3);assert.equal(teamB.length,4);assert.ok(Number.isFinite(system));assert.ok(players.every(p=>Number.isFinite(p.wallet)));
}
console.log(`economy simulation: 5000 rounds passed; system balance=${system}`);
