// A dated ten-week sample is separate from the two rolling API editions.
function fifthStudy(d){
 const rows=d.archive.map((date,i)=>{
  const top=d.games.filter(g=>g.official[i]>=1&&g.official[i]<=5).sort((a,b)=>a.official[i]-b.official[i]);
  if(top.length!==5||top.some((g,j)=>g.official[i]!==j+1))throw Error('주간 상위 5개 기록 누락');
  const fit=n=>top.filter(g=>g.players.includes(n));
  return {date,top,four:fit(4),five:fit(5)};
 });
 const total=k=>rows.reduce((s,r)=>s+r[k].length,0);
 const unique=[...new Set(rows.flatMap(r=>r.five.map(g=>g.id)))];
 const onlyFarm=unique.length===1&&unique[0]==='stardew-valley'&&rows.every(r=>r.five.length===1);
 return {rows,four:total('four'),five:total('five'),unique,onlyFarm};
}
// Map a discoverable game to its strongest reachable ending. Some games are runners-up.
function fifthMap(d,w,study=fifthStudy(d)){
 const ed=d.editions[w],pool=d.games.filter(g=>g.players.includes(5)&&ed.votes[g.id]>0);
 const getRun=typeof module==='undefined'?partyReport:require('./chapters.js').partyReport;
 const routes=new Map();
 for(let i=0;i<27;i++){
  const p=i.toString(3).padStart(3,'0'),run=getRun(d,w,5,[...p].map(Number));
  if(run.split||run.bySize)continue;
  run.ranked.forEach((g,index)=>{
   if(!ed.votes[g.id]||study.unique.includes(g.id))return;
   const prior=routes.get(g.id);
   if(!prior||index<prior.index||index===prior.index&&g.affinity>prior.g.affinity)routes.set(g.id,{g,index,p});
  });
 }
 return {pool,routes};
}
if(typeof module!=='undefined')module.exports={fifthStudy,fifthMap};