function storeThumb(g,priority=false){
 return '<img class="storeThumb" width="460" height="215" alt="" data-scene-art="'+g.scene+'" referrerpolicy="no-referrer" loading="'+(priority?'eager':'lazy')+'" src="'+g.cover+'">';
}
// Keep the ranking usable offline. Draw a miniature of the corresponding stage on failure.
const offlineScenes=new Map();
document.addEventListener('error',e=>{
 const img=e.target,scene=img.dataset?.sceneArt;
 if(!scene)return;
 delete img.dataset.sceneArt;
 if(!offlineScenes.has(scene)){
  const c=document.createElement('canvas');
  panorama(c,true,true)(scene);
  offlineScenes.set(scene,c.toDataURL());
 }
 img.src=offlineScenes.get(scene);
 img.title='오프라인 장면 미리보기';
},true);
const money=v=>v===0?'무료':v.toLocaleString('ko-KR')+'원';
function costLink(g){
 const p=g.price;
 const rate=p?.base>p?.price?p.discount??Math.round(100*(1-p.price/p.base)):0;
 const sale=rate?'<span class="discount">-'+rate+'%</span><del>'+money(p.base)+'</del>':'';
 const price=p?money(p.price):'가격 확인';
 return '<a class="cost" href="'+g.shop+'" target="_blank" rel="noopener" aria-label="'+g.name+' 한국 Steam '+(rate?rate+'% 할인 ':'')+price+'">'+sale+'<b>'+price+' ↗</b></a>';
}
function wholeParty(g,n){
 return '<div class="wholeParty"><a href="'+g.shop+'" target="_blank" rel="noopener" aria-label="The Jackbox Party Pack 상점">'+storeThumb(g)+'</a><div><div class="eyebrow">Steam 별도 추천 · '+n+'명 한 판</div><b>'+g.name+'</b><p>영어 OX 퀴즈 · 원격은 화면 공유 후 각자 브라우저로 참여</p><p><a href="'+g.url+'" target="_blank" rel="noopener">The Jackbox Party Pack 수록 · 1~100명 ↗</a></p></div>'+costLink(g)+'</div>';
}
const rankingHead='<div class="gHead"><span>순위</span><span>게임</span><span>인원수</span><span title="한국 Steam 기본판 가격">가격</span></div>';
function gameRow(data,run,g,i,activeId,proof=false){
  const ranks='<div class="rankCell"><b class="place">'+(i>=0?(i+1)+'위':'—')+'</b><a class="sourceRank" href="'+data.url+'" target="_blank" rel="noopener">GenRank <span>'+(g.officialRank?g.officialRank+'위':'AI '+g.votes+'곳')+'</span></a></div>';
  const capacity='<a class="capacity" href="'+g.url+'" target="_blank" rel="noopener" title="지원 인원 확인"><span>'+g.count.replace('-','~')+'명</span>'+(/서버|설정|커스텀|추천|기준/.test(g.note)&&g.note.length<=12?'<small>'+g.note+'</small>':'')+'</a>';
  const intro=storeThumb(g)+'<span class="gameTitle">'+g.name+'</span><span class="synopsis" id="'+(proof?'proof-':'desc-')+g.id+'">'+g.desc+'</span>';
  const game=i<0||proof?'<a class="unrankedCover" href="'+g.shop+'" target="_blank" rel="noopener">'+intro+'</a>':
   '<button class="pickGame" data-game="'+g.id+'" aria-pressed="'+(activeId===g.id)+'" aria-label="'+g.name+' 장면 보기" aria-describedby="desc-'+g.id+'">'+intro+'</button>';
  return '<div class="gameRow '+(i===0?'winner':'')+'">'+ranks+'<div class="gameName">'+game+'<small>'+
   (!run.steps.length?'선택 전 · AI 언급 순':run.bySize?'인원 우선 추천':i>=0?g.termsHit.join(' · ')+' <em>'+g.affinity+'점</em>':'취향 일치 없음')+(proof?' · AI '+g.votes+'곳 언급'+(g.bonus?' · ★ '+g.bonus+'점 포함':''):'')+(proof&&g.note!=='전용 서버 필요'?' · '+g.note:'')+'</small></div>'+capacity+costLink(g)+'</div>';
}
function buildReport(data,n,week,path,server,run,activeId,previous){
 const {ranked,all}=run,none=run.bySize?[]:all.filter(g=>!g.affinity);
 const other=n<100?n+1:n-1;
 const heading=run.split?'팀별 추천 · '+run.split:n===1?'혼자 즐길 게임':n+'명에게 맞는 게임';
 const dates=[...new Set([...data.games,data.extra,data.large].map(g=>g.price?.date).filter(Boolean))].sort();
 const priceDate=dates.length>1?dates[0]+' ~ '+dates.at(-1):dates[0]||'미확인';
 const line=(g,i)=>gameRow(data,run,g,i,activeId);
 const phrase=!previous?'지금 몇 명이야?':previous.size<n?'나도 껴도 돼?':'나 먼저 갈게!';
 const change=previous&&previous.available!==all.length?previous.available+'개 → ':'';
 const status=run.split?'전원 한 판 또는 팀별 플레이':'가능한 게임 '+change+all.length+'개';
 const notice='<div class="changeParty"><div><b>“'+phrase+'”</b><p>'+status+'</p></div>'+
  '<div class="stepper" role="group" aria-label="파티 인원">'+
  '<button data-step="-1" aria-label="한 명 빼기" '+(n===1?'disabled':'')+'>−</button>'+
  '<button data-crew aria-label="인원 직접 변경, 현재 '+n+'명">'+n+'명 ▾</button>'+
  '<button data-step="1" aria-label="한 명 추가" '+(n===100?'disabled':'')+'>+</button></div></div>';
 const mode=run.split?'팀마다 별도 방':server?'팰월드 전용 서버 허용':'기본 모드';
 const ledger='<div class="lineup"><div class="citation">'+data.dates[week]+' · 출처 <a href="'+data.url+'" target="_blank" rel="noopener">GenRank.com 질문 원문 ↗</a></div><h2>'+heading+'</h2><p>'+(run.bySize?'취향 일치가 없어 인원 기준으로 추천해요.':'취향 일치 '+ranked.length+'개 / 인원 충족 '+all.length+'개')+' · '+mode+'</p>'+
  (ranked.length?rankingHead+ranked.map(line).join(''):'<div class="empty">'+(all.length?'일치하는 취향이 없어요.':'후보 중 이 인원을 지원하는 게임이 없어요.')+'</div>')+
  (none.length?'<details '+(!ranked.length?'open':'')+'><summary>순위 밖 · 취향이 겹치지 않는 '+none.length+'개</summary>'+none.map(g=>line(g,-1)).join('')+'</details>':'')+
  '<p class="fine">측정 주 '+data.dates[week]+' · 출처 <a href="'+data.url+'" target="_blank" rel="noopener">GenRank.com ↗</a><br>한국 Steam 기본판 1개 · '+priceDate+' 기준<br>할인 변동 가능 · 서버 요금과 친구 패스 별도</p></div>';
 return notice+(run.split?wholeParty(data.large,n):'')+ledger+rescue(data,n,server,week)+behinds(data,n,week,server,other,path);
}
function behinds(data,n,week,server,other,path){
 const compareSize=n===5?4:n;
 const weekly=data.archive.map((date,i)=>{
  const five=data.games.filter(g=>g.official[i]&&g.official[i]<=5);
  if(five.length!==5||new Set(five.map(g=>g.official[i])).size!==5)throw Error('Incomplete TOP 5');
  return {count:five.filter(g=>g.players.includes(compareSize)).length,party:five.filter(g=>g.players.includes(5))};
 });
 const farm=weekly.filter(w=>w.party.length===1&&w.party[0].id==='stardew-valley').length;
 const discovery=farm===weekly.length?
  farm+'주 내내 GenRank TOP 5에서 기본 모드로 5명이 함께할 수 있는 게임은 <b>스타듀밸리</b>뿐이었어요.':
  'GenRank TOP 5에서 다섯 명이 함께할 수 있는 게임은 몇 개일까요?';
 const cells=weekly.map(({count,party},i)=>'<button data-history="'+i+'" class="'+(data.archive[i]===data.dates[week]?'selected':'')+'"><small>'+(44+i)+'주</small><span>'+compareSize+'인 '+count+'개</span><b>5인 '+party.length+'개</b></button>').join('');
 return '<div class="behindCard"><details class="behinds"><summary><span class="behindLabel">Behinds</span><span class="finding">'+discovery+'</span><span class="foldMark" aria-hidden="true"></span></summary>'+
  '<div class="history"><h2>다섯 번째 친구가 들어오면?</h2><p>GenRank의 ‘친구랑 같이 하기 좋은 PC 게임’ 주간 상위 5개에 게임별 기본 지원 인원을 적용했어요.</p>'+
  '<div class="weeksGrid">'+cells+'</div><p class="fine">주차를 누르면 게임별 지원 인원을 볼 수 있어요. 전용 서버 확장은 제외했어요.</p>'+
  '<p class="fine">2026.10.25 ~ 12.27 · <a target="_blank" rel="noopener" href="'+data.url+'">GenRank 원문 ↗</a> · <a href="https://www.stardewvalley.net/stardew-valley-1-6-update-full-changelog/" target="_blank" rel="noopener">스타듀밸리 지원 인원 ↗</a></p></div>'+
  simulate(data,n,week,server,other,path)+'</details></div>';
}
function simulate(data,n,week,server,other,path){
 const paths=Array.from({length:27},(_,i)=>i.toString(3).padStart(3,'0').split('').map(Number));
 const outcomes=(w,size)=>paths.map(p=>recommend(data,w,size,p,server).top);
 const current=outcomes(week,n);
 if(!current.some(Boolean))return '';
 const chosen=parseInt(path.join(''),3);
 const players=size=>size===1?'혼자 할 때':size+'명이 할 때';
 const date=w=>data.dates[w].slice(5).replace('-','월 ')+'일';
 function picture(label,g){
  return '<div class="caseGame"><small>'+label+'</small>'+(g?'<a href="'+g.shop+'" target="_blank" rel="noopener">'+storeThumb(g)+g.name+'</a>':'<div class="noMatch">취향에 맞는 게임 없음</div>')+'</div>';
 }
 function example(title,before,after,from,to){
  const changed=paths.map((_,i)=>i).filter(i=>from[i]?.id!==to[i]?.id);
  const complete=changed.filter(i=>from[i]&&to[i]);
  const i=changed.includes(chosen)?chosen:(complete[0]??changed[0]??chosen);
  const same=changed.length===0;
  const message=same?'27가지 모두 결과가 같았어요.':'27가지 중 <strong>'+changed.length+'가지</strong>에서 결과가 바뀌었어요.';
  const numbers=paths[i].map(v=>(v+1)+'번').join(' → ');
  return '<section class="case" data-changed="'+changed.length+'"><h3>'+title+'</h3><p>'+message+'</p>'+
   '<div class="caseChoices">'+(i===chosen?'내 선택':'예시')+'　'+numbers+'</div><div class="casePair">'+picture(before,from[i])+'<span aria-hidden="true">'+(same?'＝':'→')+'</span>'+picture(after,to[i])+'</div></section>';
 }
 const otherWeek=outcomes(17-week,n);
 return '<div class="history"><h2>같은 번호를 골라도 추천이 달라질까?</h2>'+
  '<p>세 번 다 1번을 고를 수도, 1번 → 2번 → 3번을 고를 수도 있어요. 이렇게 가능한 27가지를 모두 비교했어요.</p>'+
  '<div class="caseGrid">'+example('친구 한 명이 더 오면?',players(n),players(other),current,outcomes(week,other))+
  example('같은 인원으로 다른 주에 해 보면?',date(8),date(9),week===8?current:otherWeek,week===9?current:otherWeek)+'</div>'+
  '<p class="fine">한 방에서 취향에 맞는 게임 중 1위를 비교했어요. 맞는 게임이 생기거나 사라진 경우도 포함해요. · <a target="_blank" rel="noopener" href="'+data.url+'">GenRank 원문 ↗</a></p></div>';
}
function rescue(data,n,server,week){
 let items='';
 if(n>=5&&n<=32&&data.games.find(g=>g.id==='palworld').r[week]){
  const p=data.games.find(g=>g.id==='palworld');
  items+='<div class="alt"><div><b>Palworld · 5~32명</b><p>기본 4명 · 5명부터 전용 서버 필요</p><button class="pill" data-server>'+(server?'기본 모드로 보기':'전용 서버 포함하기')+'</button></div>'+costLink(p)+'</div>';
 }
 if(n>=4&&n<=15){
  const g=data.extra;
  items+='<div class="alt"><div><a href="'+g.shop+'" target="_blank" rel="noopener">'+storeThumb(g)+'</a><b>Among Us · 비공개 대전</b><p><a href="'+g.url+'" target="_blank" rel="noopener">4~15명 한 방 ↗</a> · <a href="'+g.source+'" target="_blank" rel="noopener">2026.12.27 별도 질문 ↗</a></p></div>'+costLink(g)+'</div>';
 }
 return items?'<div class="rescue"><h2>다른 방법으로 모이기</h2>'+items+'</div>':'';
}
