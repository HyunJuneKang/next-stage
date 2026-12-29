// Refresh the Korean Steam prices and discounts for the offline build.
import fs from 'node:fs';
import {setTimeout as wait} from 'node:timers/promises';
const ids=[1426210,620,548430,728880,1966720,1086940,413150,892970,3527290,2001120,553850,3241660,739630,1623730,1599600,322330,945360,331670];
const path='quest/prices.json',values=fs.existsSync(path)?JSON.parse(fs.readFileSync(path,'utf8')):{};
for(const id of ids){
 const u='https://store.steampowered.com/api/appdetails?appids='+id+'&cc=kr&l=koreana&filters=price_overview';
 try{
  const r=await fetch(u,{signal:AbortSignal.timeout(12000),redirect:'error'});
  if(!r.ok)throw Error('HTTP '+r.status);
  const p=(await r.json())[id]?.data?.price_overview;
  if(!p||p.currency!=='KRW'||![p.initial,p.final].every(v=>Number.isInteger(v)&&v>0&&v%100===0)||p.final>p.initial)throw Error('Missing KRW');
  if(!Number.isInteger(p.discount_percent)||p.discount_percent<0||p.discount_percent>100)throw Error('Invalid discount');
  const entry={base:p.initial/100,price:p.final/100,discount:p.discount_percent,date:new Date(Date.now()+32400000).toISOString().slice(0,10)};
  values[id]=entry;
  console.log(id,entry);
 }catch(err){console.error(id,err.message);process.exitCode=1}
 await wait(500);
}
fs.writeFileSync(path+'.tmp',JSON.stringify(values,null,2)+'\n');
fs.renameSync(path+'.tmp',path);
