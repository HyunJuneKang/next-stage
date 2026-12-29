// Refresh the Korean Steam prices and discounts for the offline build.
import fs from 'node:fs';
import {setTimeout as wait} from 'node:timers/promises';
const ids=Object.keys(JSON.parse(fs.readFileSync('quest/store-links.json','utf8')));
const path='quest/prices.json',values=fs.existsSync(path)?JSON.parse(fs.readFileSync(path,'utf8')):{};
for(const id of ids){
 const u='https://store.steampowered.com/api/appdetails?appids='+id+'&cc=kr&l=koreana&filters=price_overview,basic';
 try{
  const r=await fetch(u,{signal:AbortSignal.timeout(12000),redirect:'error'});
  if(!r.ok)throw Error('HTTP '+r.status);
  const item=(await r.json())[id]?.data;
  if(item?.is_free===true){values[id]={base:0,price:0,discount:0,date:new Date(Date.now()+32400000).toISOString().slice(0,10)};console.log(id,'free');await wait(500);continue}
  const p=item?.price_overview;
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
