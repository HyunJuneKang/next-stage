import {fieldbook} from './fieldbook.mjs';
import fs from 'node:fs';
import {createRequire} from 'node:module';
import {partyReport,recommend} from './chapters.js';
const {createCanvas,GlobalFonts}=createRequire(import.meta.url)('@napi-rs/canvas');
const base='https://hyunjunekang.github.io/next-stage/';
const root='dist/',question='question/gaming-pc-best-general-2/',category='category/pc/';
const write=(path,value)=>{fs.mkdirSync(root+path.slice(0,path.lastIndexOf('/')+1),{recursive:true});fs.writeFileSync(root+path,value)};
const esc=s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
const draw=new Function('document',fs.readFileSync('quest/panorama.js','utf8')+'\nreturn panorama;')({createElement:()=>createCanvas(2,2)});
for(const f of ['C:/Windows/Fonts/malgunbd.ttf','/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc'])if(fs.existsSync(f))GlobalFonts.registerFromPath(f,'Hangul');
function card(scene,title,subtitle){
 const art=createCanvas(462,216);draw(art,true,true)(scene);
 const out=createCanvas(1200,630),c=out.getContext('2d');
 c.imageSmoothingEnabled=false;c.drawImage(art,0,0,1200,630);
 c.fillStyle='#13142fe6';c.fillRect(0,328,1200,302);
 c.fillStyle='#93f6e8';c.fillRect(58,374,28,28);
 const line=(s,y,size,col)=>{c.fillStyle=col;c.font='bold '+size+'px Hangul, "Noto Sans CJK KR", sans-serif';c.fillText(s,y===402?104:54,y,1080)};
 line('NEXT STAGE    /    PC GAMES',402,34,'#93f6e8');
 line(title,506,74,'#fff9ee');line(subtitle,580,35,'#ffd08c');
 return out.toBuffer('image/png');
}
const style=`*{box-sizing:border-box}body{margin:0;background:#0f1123;color:#f5f1e6;font:17px/1.65 system-ui,sans-serif;word-break:keep-all;overflow-wrap:anywhere}main{width:min(94%,900px);margin:auto;padding:26px 0 70px}a{color:#94e8dd;text-underline-offset:5px}nav,footer{display:flex;flex-wrap:wrap;gap:12px 24px;font-size:15px}footer{padding:20px 0}nav a:first-child{color:#ffcc80;font-weight:900}article{padding:clamp(16px,4vw,42px);background:#1a203a;border:2px solid #405674;margin:22px 0;box-shadow:0 5px #07091c}h1{font-size:clamp(28px,5vw,46px);line-height:1.26;margin:0 0 18px}h2{font-size:22px;color:#ffcc80}small{color:#baccdf}li{padding:12px 0;border-bottom:1px solid #43506a}ul{padding:0;list-style:none}li a{display:flex;flex-wrap:wrap;justify-content:space-between;gap:10px;text-decoration:none}li a:hover{text-decoration:underline}li span{font-size:15px;color:#e3e6ee}.play{display:inline-block;background:#93eedc;color:#0a1b2d;font-weight:800;padding:12px 20px;text-decoration:none;box-shadow:0 4px #338987;margin:12px 0}img{width:100%;max-width:460px;height:auto;border:1px solid #6888a9}`;
export function publish(html,d){
 const urls=[],week=d.dates[9],now=d.editions[9],prev=d.editions[8];
 const initial=partyReport(d,9,4,[]),games=now.order.map(id=>d.games.find(g=>g.id===id));
 const first=initial.chapter,link=g=>'game/'+g.id+'/';
 const outcomes=(w,n)=>Array.from({length:27},(_,i)=>recommend(d,w,n,i.toString(3).padStart(3,'0').split('').map(Number)).top?.id);
 const current=outcomes(9,4),changes=(w,n)=>outcomes(w,n).filter((id,i)=>current[i]!==id).length;
 const finding='<h2>친구가 한 명 더 오면?</h2><p>이번 주 4명에서 5명으로 바꾸면 27개 경로 중 <b>'+changes(9,5)+'개</b>에서 1위가 달라져요. 4명 그대로 지난주와 비교하면 <b>'+changes(8,4)+'개</b>가 바뀌어요.</p><small>세 장면에서 같은 번호를 눌렀을 때 기본 모드로 한 방에 모일 수 있는 취향 일치 게임을 비교했어요. 일치하는 게임이 생기거나 사라지는 경우도 포함해요.</small>';
 const votes=g=>now.votes[g.id]||0;
 const list=games=>'<ul>'+games.map(g=>'<li><a href="'+base+link(g)+'"><b>'+g.name+'</b><span>'+g.count+'명 ›</span></a><a href="'+d.url+'">AI '+votes(g)+'곳 · GenRank.com ↗</a></li>').join('')+'</ul>';
 const nav='<nav><a href="'+base+'">▶ NEXT STAGE</a><a href="'+base+category+'">PC 게임 도감</a><a href="'+base+question+'">이번 주 AI 추천</a></nav>';
 const source='<footer>측정 주 '+week+' · 출처 <a href="'+d.url+'">GenRank.com 질문 원문 ↗</a></footer>';
 const play=(n,label)=>'<a class="play" href="'+base+'#w=9&n='+n+'&p=">'+label+' ▶</a>';
 function page(path,title,desc,art,body,subtitle){
  const url=base+path,img='og/'+(path.split('/').at(-2)||'next-stage')+'.png';
  urls.push(url);
  const name=esc(title+' | NEXT STAGE'),description=esc(desc);
  const meta='<title>'+name+'</title><meta name="description" content="'+description+'"><link rel="canonical" href="'+url+'"><meta property="og:url" content="'+url+'"><meta property="og:type" content="website"><meta property="og:locale" content="ko_KR"><meta property="og:title" content="'+name+'"><meta property="og:description" content="'+description+'"><meta property="og:image" content="'+base+img+'"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image"><script type="application/ld+json">'+JSON.stringify({'@context':'https://schema.org','@type':path?'WebPage':'WebApplication',url,name:title,description:desc,inLanguage:'ko',image:base+img})+'</script>';
  write(img,card(art,title,subtitle));
  if(path)write(path+'index.html','<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'+meta+'<style>'+style+'</style></head><body><main>'+nav+'<article><h1>'+title+'</h1><p>'+desc+'</p>'+source+(d.syncFailed?'<p>GenRank API 갱신에 실패해 마지막 확인 자료를 표시하고 있어요.</p>':'')+(path===question?finding:'')+body+'</article>'+nav+'</main></body></html>');
  else write('index.html',html.replace(/<title>.*?<\/title>/,'').replace(/<meta name="description"[^>]+>/,()=>meta)
   .replace('<!--DIRECTORY-->',()=>fieldbook(d,base)).replace('<span id="date"></span>','<span id="date">'+week+'</span>')
   .replace('id="n"></span>','id="n">4명</span>')
   .replace('id="shift"></button>','id="shift">4명 → 5명 · 게임 '+initial.directCount+'개 → '+partyReport(d,9,5,[]).directCount+'개</button>')
   .replace('id="weekly"></button>','id="weekly">지난주와 이번 주 · 1위가 바뀐 길 '+changes(8,4)+'개</button>')
   .replace('id="hero"></div>','id="hero"><div class="kicker">NEXT STAGE</div><h1>다섯 번째 친구</h1><p>오늘 모인 4명에게 맞는 PC 게임 찾기</p></div>')
   .replace('id="story" aria-live="polite"></div>','id="story" aria-live="polite"><p>“나도 껴도 돼?” 다섯 번째 친구가 오면 어떤 게임이 남을까요?</p></div>')
   .replace('id="choices"></div>','id="choices">'+first.choices.map(o=>'<span>'+o.label+'</span>').join('')+'</div>')
   .replace('id="current"></div>','id="current"><strong>4인 추천 후보 '+initial.all.length+'개 · '+initial.top.name+'</strong><a href="'+base+category+'">전체 게임 보기</a></div>'));
 }
 page('','다섯 번째 친구 · 인원별 PC 게임 추천',week+' GenRank 추천으로 열린 '+first.title+'. 10주간 상위 5개 중 다섯 명이 할 게임은 스타듀밸리뿐. 친구를 한 명 더 초대하고 숨은 5인용 게임을 찾아보세요.',first.art,'','10주 동안 5인용은 왜 늘 같은 농장이었을까?');
 page(category,'함께할 PC 게임 도감','최근 4주 AI 답변에서 찾은 '+games.length+'개 게임의 기본 멀티 인원과 '+week+' 주간 언급 수를 확인하세요.','town',play(4,'우리 파티로 시작')+list(games)+'<small>지원 인원을 확인한 게임만 수록했어요. 게임명으로 상세 페이지를 열 수 있어요.</small>','기본 지원 인원 · 장르 · 한국 Steam 가격');
 page(question,'친구랑 같이 하기 좋은 PC 게임',week+'에 AI '+now.models+'곳에 물었어요. 게임별로 언급한 AI 수를 세어 이번 주 모험을 만들었어요.',first.art,
 '<h2>출발지는 '+(initial.lead?'궤도 정거장':'바람의 군도')+'</h2><p>헬다이버즈 2와 딥 록 갤럭틱을 언급한 횟수가 팰월드와 발헤임보다 많으면 우주에서 시작해요. 같은 AI가 두 게임을 언급하면 두 번 세요.</p><p>'+prev.week+'　우주 '+prev.orbit+' · 섬 '+prev.island+'<br>'+week+'　우주 '+now.orbit+' · 섬 '+now.island+'</p>'+play(4,'이번 주 모험 시작')+'<h2>언급한 AI가 많은 순서</h2><p>동점이면 최근 4주 언급 수와 게임 ID 순이에요. GenRank 공식 순위와는 계산법이 달라요.</p>'+list(games),week+' · 우주 '+now.orbit+' vs 섬 '+now.island);
 for(const g of games){
  const p=g.price,n=g.players.filter(x=>x<=4).at(-1)||g.players[0];
  const price=p?(p.price===0?'무료':p.price.toLocaleString('ko-KR')+'원')+(p.discount?' · '+p.discount+'% 할인':'')+' ('+p.date+' 기준)':'가격 확인';
  const body='<img src="'+esc(g.cover)+'" alt="'+esc(g.name)+' Steam" width="460" height="215"><h2>'+g.terms.join(' · ')+'</h2><p>'+g.note+' · '+(g.solo?'싱글 지원':'멀티 전용')+' · <a href="'+esc(g.url)+'">인원 근거 ↗</a></p><p><a href="'+esc(g.shop)+'">한국 Steam '+price+' ↗</a></p>'+play(n,n+'명으로 모험 시작')+'<h2>이 게임을 추천한 AI 수</h2>'+source+'<p>'+prev.week+'　'+(prev.votes[g.id]||0)+' / '+prev.models+'곳<br>'+week+'　'+votes(g)+' / '+now.models+'곳</p><p>최근 4주 답변에서 총 '+now.counts[g.id]+'번 언급됐어요. 한 답변에 같은 게임이 여러 번 나와도 한 번만 세요.</p><h2>비슷한 게임</h2>'+list(games.filter(x=>x.id!==g.id&&x.terms.some(t=>g.terms.includes(t))).slice(0,3));
  page(link(g),g.name+' 인원과 가격',g.name+' 기본 멀티는 '+g.count+'명입니다. '+g.desc+' '+week+' 기준 AI '+votes(g)+'곳에서 언급했어요.',g.scene,body,g.count+'명 · '+g.terms.join(' · '));
 }
 write('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+urls.map(u=>'<url><loc>'+u+'</loc></url>').join('')+'</urlset>');
 write('robots.txt','User-agent: *\nAllow: /\nSitemap: '+base+'sitemap.xml\n');
 write('404.html','<!doctype html><html lang="ko"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><meta name="robots" content="noindex"><title>길을 잃었어요 | NEXT STAGE</title><style>'+style+'</style><main><h1>길을 잃었어요</h1>'+nav+'</main></html>');
 write('.nojekyll','');
 console.log(urls.length,'static pages');
}
