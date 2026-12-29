import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {setTimeout as sleep} from 'node:timers/promises';
import {pathToFileURL} from 'node:url';
const titles=JSON.parse(fs.readFileSync('quest/titles.json','utf8'));
const slug=titles.src.F[1].split('/').pop(),path='quest/editions.json';
const ids=new Map();
const norm=s=>s.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]/gu,'');
for(const g of titles.rows){
 const id=g.name.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
 for(const a of [g.name,...g.aliases,...(id==='peak'?['피크 (게임)']:[])])ids.set(norm(a),id);
}
const catalogVersion=createHash('sha256').update(JSON.stringify([...ids])).digest('hex').slice(0,12);
export function parse(j,week){
 if(j.question?.slug!==slug||j.week_start!==week||!Array.isArray(j.responses))throw Error('질문 또는 측정 주 불일치');
 const answers=j.responses.filter(a=>a.status==='ok');
 if(answers.length<3||new Set(answers.map(a=>a.model_id)).size!==answers.length)throw Error('유효한 AI 응답 부족 또는 중복');
 const votes={};
 for(const a of answers){
  if(!a.model_id||a.week_start!==week||!Array.isArray(a.entities))throw Error('응답 확인 필요');
  const picked=new Set(a.entities.map(e=>ids.get(norm(e.name))).filter(Boolean));
  for(const id of picked)votes[id]=(votes[id]||0)+1;
 }
 if(Object.keys(votes).length<4)throw Error('확인 가능한 게임 부족');
 return {week,models:answers.length,votes,catalogVersion};
}
export function windowsOf(history){
 if(history.length!==5)throw Error('5주 기록 필요');
 return [0,1].map(i=>{
  const block=history.slice(i,i+4),last=block.at(-1),counts={};
  for(const [k,r] of block.entries()){
   if(new Date(r.week+'T00:00:00Z').getUTCDay()!==0||Date.parse(r.week)-Date.parse(block[0].week)!==604800000*k)throw Error('측정 주 누락');
   for(const [id,v] of Object.entries(r.votes)){
    if(!Number.isInteger(v)||v<1||v>r.models)throw Error('언급 수 이상');
    counts[id]=(counts[id]||0)+v;
   }
  }
  const v=id=>last.votes[id]||0;
  const order=Object.keys(counts).sort((a,b)=>v(b)-v(a)||counts[b]-counts[a]||a.localeCompare(b));
  if(order.length<6)throw Error('게임 매칭 부족');
  return {...last,order,counts,orbit:v('helldivers-2')+v('deep-rock-galactic'),island:v('palworld')+v('valheim')};
 });
}
export async function sync(key,request=fetch){
 if(!key?.startsWith('grk_'))throw Error('GENRANK_API_KEY missing');
 async function get(route){
  for(let i=0;i<3;i++){
   try{
    const r=await request('https://www.genrank.com/api/v2/'+route,{headers:{Authorization:'Bearer '+key},redirect:'error',signal:AbortSignal.timeout(20000)});
    if(r.ok&&!['1','true'].includes(r.headers.get('x-genrank-stale')))return await r.json();
    if([400,401,403,404].includes(r.status))throw Error('GenRank HTTP '+r.status);
    throw Error('재시도 필요 '+r.status);
   }catch(e){if(i===2||/^GenRank HTTP/.test(e.message))throw e;await sleep(8000*(i+1))}
  }
 }
 const old=fs.existsSync(path)?JSON.parse(fs.readFileSync(path,'utf8')):[];
 const weeks=[...new Set((await get('runs?language=ko&weeks=10')).runs.filter(r=>r.status==='completed'&&/^\d{4}-\d\d-\d\d$/.test(r.week_start)).map(r=>r.week_start))].sort().slice(-5);
 if(weeks.length!==5||weeks.at(-1)<old.at(-1)?.week)throw Error('측정 주 부족 또는 역행');
 const next=[];
 for(const week of weeks){
  const prev=old.find(r=>r.week===week&&r.catalogVersion===catalogVersion);
  if(prev){next.push(prev);continue}
  const scratch='private/question-'+week+'.json';
  const j=fs.existsSync(scratch)?JSON.parse(fs.readFileSync(scratch,'utf8')):await get('questions/'+slug+'/results?language=ko&week='+week);
  next.push(parse(j,week));
 }
 const windows=windowsOf(next);
 console.log(windows.map(w=>[w.week,w.models,w.order.length,w.orbit,w.island]));
 if(JSON.stringify(old)!==JSON.stringify(next)){
  fs.writeFileSync(path+'.tmp',JSON.stringify(next,null,2)+'\n');fs.renameSync(path+'.tmp',path);
 }
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
 if(fs.existsSync('.env.local'))process.loadEnvFile('.env.local');
 try{await sync(process.env.GENRANK_API_KEY)}
 catch(err){
  const issue=err.name==='TimeoutError'?'slow':/부족|누락|불일치/.test(err.message)?'empty':'failed';
  if(process.env.GITHUB_OUTPUT)fs.appendFileSync(process.env.GITHUB_OUTPUT,'issue='+issue+'\n');
  console.error('GenRank sync:',issue);process.exitCode=1;
 }
}
