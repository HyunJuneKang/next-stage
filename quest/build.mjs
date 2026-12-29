import {fieldbook} from './fieldbook.mjs';
// Build the standalone two-week adventure.
import fs from 'node:fs';
import {windowsOf} from './sync.mjs';
const slug=g=>g.name.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const catalog=JSON.parse(fs.readFileSync('quest/titles.json','utf8'));
import {avatar} from './avatars.mjs';
const party={includes(g,n){return g.count.split(',').some(p=>{const [lo,hi=lo]=p.split('-').map(Number);return n>=lo&&n<=hi})}};

const read=f=>fs.readFileSync('quest/'+f,'utf8');
const ranks=JSON.parse(read('ranks.json'));
// Additional rows from the supplied Korean PC question, 2026 weeks 44–53.
Object.assign(ranks,{
 'overcooked-2':[2,2,2,2,2,2,2,2,3,3],
 'stardew-valley':[4,5,3,4,3,3,5,5,5,5],
 'deep-rock-galactic':[6,6,6,6,5,7,7,8,7,6],
 'helldivers-2':[3,4,5,5,8,9,10,11,11,9],
 'baldur-s-gate-3':[11,10,11,15,17,15,17,12,12,12],
 plateup:[9,21,24,28,82,74,61,63,28,26]
});
const tags={
 'it-takes-two':['융합','이야기 장치 호흡 모험','둘이 힘을 합쳐 장치 퍼즐을 풀어요.','gear'],
 'split-fiction':['경계','이야기 모험 돌파 전투','두 세계를 넘나들며 함께 돌파해요.','sky'],
 'portal-2':['공간','장치 논리 조사 호흡','포털 두 개로 협동 퍼즐을 풀어요.','gear'],
 'lethal-company':['폐선','위험 운반 잠입 수집','어둠을 피해 폐시설의 고철을 모아요.','haunt'],
 'r-e-p-o':['수송','위험 운반 호흡 장치','깨지기 쉬운 짐을 함께 옮겨요.','haunt'],
 phasmophobia:['심령','위험 조사 단서 잠입','단서를 모아 유령의 정체를 밝혀요.','haunt'],
 'baldur-s-gate-3':['서사','전투 이야기 논리 조사','대화로 운명을 바꾸고 턴제 전투를 펼쳐요.','tower'],
 'overcooked-2':['요리','요리 호흡 운반 돌파','손발을 맞춰 밀린 주문을 처리해요.','town'],
 plateup:['식당','요리 호흡 건축 장치','주방을 설계하고 식당을 키워요.','town'],
 'stardew-valley':['농장','재배 휴식 수집 생활','함께 농사를 짓고 마을을 가꿔요.','field'],
 valheim:['항해','건축 모험 채집 생존','배를 만들고 낯선 바다를 탐험해요.','sea'],
 'don-t-starve-together':['야영','위험 생존 채집 생활','식량과 불씨를 나눠 겨울을 버텨요.','forest'],
 'deep-rock-galactic':['광맥','채굴 탐사 전투 호흡','광물을 캐고 동굴에서 탈출해요.','cave'],
 'helldivers-2':['궤도','전투 지원 작전 돌파','궤도 지원을 불러 분대 임무를 완수해요.','orbit'],
 palworld:['야생','전투 지원 생물 건축','팰을 길들여 함께 싸우고 거점을 지어요.','island'],
 peak:['정상','모험 호흡 등반 탐사','밧줄을 나눠 쓰며 정상에 올라요.','sky']
};
const prices=JSON.parse(read('prices.json'));
const storeLinks=JSON.parse(read('store-links.json'));
const games=catalog.rows.map(g=>{
 const id=slug(g),[symbol,terms,desc,scene]=tags[id]||[g.scene,g.terms,g.desc,g.scene];
 const app=g.app||(id==='split-fiction'?2001120:Number(g.evidence[0].split('/app/')[1].split('/')[0]));
 const solo=g.solo??!['it-takes-two','split-fiction','helldivers-2'].includes(id);
 if(!prices[app]||!storeLinks[app]||!terms||!desc||!scene)throw Error('Missing title data '+id);
 return {id,name:g.name,terms:terms.split(' '),symbol,desc,scene,r:ranks[id]||Array(10).fill(null),url:g.app?g.evidence.at(-1):g.evidence[0],note:g.note,count:g.count,
  solo,shop:'https://store.steampowered.com/app/'+app+'/?cc=kr&l=koreana',price:prices[app],cover:storeLinks[app],
  players:Array.from({length:32},(_,i)=>i+1).filter(n=>n===1?solo:party.includes(g,n))};
});
if(new Set(games.map(g=>g.id)).size!==games.length)throw Error('Duplicate game');
const archive=JSON.parse(read('dates.json')),windows=windowsOf(JSON.parse(read('editions.json')));
const editions={8:windows[0],9:windows[1]};
for(const g of games){
 g.official=g.r;
 g.r=archive.slice(0,8).map((_,i)=>g.official[i]);
 for(const ed of windows)g.r.push(ed.order.indexOf(g.id)+1||null);
}
for(const ed of windows)for(const n of [1,2,3,4])if(!games.some(g=>ed.order.includes(g.id)&&g.players.includes(n)))throw Error('Missing party coverage '+n);
const records={games,archive,editions,syncFailed:process.env.SYNC_OUTCOME==='failure',syncIssue:process.env.SYNC_ISSUE||'',url:catalog.src.F[1],dates:archive.slice(0,8).concat(windows.map(e=>e.week)),
 large:{name:'Lie Swatter',price:prices[331670],cover:storeLinks[331670],scene:'town',shop:'https://store.steampowered.com/app/331670/?cc=kr&l=koreana',url:'https://store.steampowered.com/app/331670/The_Jackbox_Party_Pack/'},
 extra:{name:'Among Us',price:prices[945360],cover:storeLinks[945360],scene:'orbit',shop:'https://store.steampowered.com/app/945360/?cc=kr&l=koreana',url:'https://www.innersloth.com/press-kit-among-us/',source:catalog.src.L[1]}};
const templates=Array.from({length:8},(_,i)=>'<template id="character'+i+'">'+avatar(i)+'</template>').join('');
const short=d=>d.slice(5).replace('-','.');
let html=read('stage.html').replace('12.20',short(windows[0].week)).replace('12.27',short(windows[1].week)).replace('12월 20일과 27일',windows.map(e=>e.week).join(' · ')).replace('/*THEME*/',()=>read('stage.css')+read('results.css')+read('world-ui.css')+read('fifth.css')).replace('<!--PARTY-->',()=>templates).replace('/*RECORDS*/',()=>JSON.stringify(records).replaceAll('<','\\u003c'));
for(const file of ['status','chapters','fifth','panorama','results','crowd','effects','actions','adventure'])html=html.replace('/*'+file+'*/',()=>read(file+'.js'));
html=html.replace('/*mission*/',()=>read('mission.js'));
fs.mkdirSync('site',{recursive:true});fs.writeFileSync('site/quest.html',html.replace('<!--DIRECTORY-->',()=>fieldbook(records,'')));
console.log('site/quest.html',games.length,'games');
if(process.argv.includes('--release'))(await import('./publish.mjs')).publish(html,records);

