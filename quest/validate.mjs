import fs from 'node:fs';
import assert from 'node:assert/strict';
import {partyReport} from './chapters.js';
import {parse,windowsOf,sync} from './sync.mjs';
import {createHash} from 'node:crypto';
const read=p=>fs.readFileSync(p,'utf8'),main=read('dist/index.html');
const d=JSON.parse(main.match(/const data=(.*);/)[1]);
assert.throws(()=>parse({responses:[]},'2027-01-03'));
assert.throws(()=>windowsOf([]));
const old=read('quest/editions.json');
await assert.rejects(sync('grk_test',async()=>new Response('',{status:401})),/401/);
await assert.rejects(sync('grk_test',async()=>Response.json({runs:[]})),/측정 주/);
assert.equal(read('quest/editions.json'),old);
assert.throws(()=>partyReport({...d,editions:{}},9,4,[]));
const endings=[[],[]];
for(const w of [8,9])for(let n=1;n<=100;n++)for(let i=0;i<27;i++){
 const path=i.toString(3).padStart(3,'0').split('').map(Number);
 const run=partyReport(d,w,n,path);
 assert(run.top);
 const teams=run.split?Math.ceil(n/4):1;
 for(const g of run.ranked){
  assert(g.players.includes(Math.floor(n/teams))&&g.players.includes(Math.ceil(n/teams)));
  assert(d.editions[w].counts[g.id]>0);
  assert(g.price.price>=0&&g.price.price<=g.price.base);
 }
 assert.equal(run.steps.length,3);
 if(n===4)endings[w-8].push(run.top.id);
}
console.log('5400 plays verified. 4-player changes',endings[0].filter((g,i)=>g!==endings[1][i]).length);
const urls=[...read('dist/sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]);
assert.equal(urls.length,3+d.editions[9].order.length);
const sets=Array.from({length:4},()=>new Set());
for(const url of urls){
 const page=read('dist/'+url.slice(urls[0].length)+'index.html');
 assert(page.includes('<link rel="canonical" href="'+url+'">'));
 assert(page.includes(d.url)&&page.includes(d.dates[9]));
 assert(!/grk_[a-zA-Z0-9]{15,}|response_text|Authorization: Bearer/.test(page));
 const image=page.match(/property="og:image" content="([^"]+)"/)[1];
 const bytes=fs.readFileSync('dist/'+image.slice(urls[0].length));
 assert.equal(bytes.readUInt32BE(16),1200);assert.equal(bytes.readUInt32BE(20),630);
 const values=[page.match(/<title>([^<]+)<\/title>/)[1],page.match(/name="description" content="([^"]+)"/)[1],image,createHash('sha256').update(bytes).digest('hex')];
 values.forEach((v,i)=>sets[i].add(v));
 for(const m of page.split('<script>')[0].matchAll(/href="(https:\/\/hyunjunekang.github.io\/next-stage\/[^"]*)"/g))assert(urls.includes(m[1].split('#')[0]),m[1]);
}
assert(sets.every(s=>s.size===urls.length));
console.log(urls.length,'unique titles, descriptions, OG images and canonicals verified');
