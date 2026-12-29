 // Loaded inside the adventure closure. The archive is fixed, the collection changes every week.
 const historySample=fifthStudy(data);
 const maps={8:fifthMap(data,8,historySample),9:fifthMap(data,9,historySample)};
 const stamps=new Set();
 const stampKey='next-stage:discoveries:v1';
 let persistent=true;
 try{
  const prior=JSON.parse(localStorage.getItem(stampKey)||'[]');
  if(Array.isArray(prior))for(const s of prior)if(typeof s==='string'&&s.length<80)stamps.add(s);
 }catch{persistent=false}
 const stampId=id=>data.dates[week]+'/'+id;
 const found=id=>stamps.has(stampId(id));
 const source=w=>'<a class="proofLink" target="_blank" rel="noopener" href="'+data.url+'">'+data.dates[w]+' · GenRank.com 질문 ↗</a>';
 function journal(){
  const {routes,pool}=maps[week];
  const entries=[...routes.values()];
  show('다섯 번째 친구의 도감',
   '<p>10주간 TOP 5에서 다섯 명이 갈 수 있었던 곳은 스타듀밸리뿐이었어. '+data.dates[week]+' 답변 속 5인용 '+pool.length+'종 중, 세 번의 선택으로 찾을 수 있는 다른 게임을 모아 봐.</p>'+
   source(week)+'<p>단서를 누르고 표시된 길을 따라가면 해당 게임의 장면이 열려. 1위가 아닌 게임도 있어.</p>'+
   (entries.length?entries.map(({g,index,p},i)=>'<button class="clue" data-hunt="'+g.id+'">'+(found(g.id)?storeThumb(g,true):icon(profiles[g.scene][3],'var(--accent)'))+'<span><small>'+(found(g.id)?'발견 완료':('단서 '+(i+1)+' · '+g.terms.slice(0,2).join(' · ')))+'</small><b>'+(found(g.id)?g.name:profiles[g.scene][0])+'</b></span><strong>'+digits([...p])+' ›</strong></button>').join(''):'<p>이번 주엔 새로 열리는 길이 없어. 이전 기록도 확인해 봐.</p>')+
   '<p>'+(persistent?'이 브라우저에 측정 주별로 기록해.':'저장 공간이 잠겨 있어 이번 방문 동안만 기록해.')+'</p><button class="pill" id="seeWeeks">10주간의 순위와 인원 보기 ↓</button>');
  $('seeWeeks').onclick=()=>{modal.close();$('fieldbook').scrollIntoView()};
  for(const b of $('panel').querySelectorAll('[data-hunt]'))b.onclick=()=>{
   const t=routes.get(b.dataset.hunt);
   follow(t.p,5,week,false,t.g.id);
  };
 }
 let questId=null;
 function mission(top,end,k){
  const card=$('mission'),bar=$('expedition'),intro=k===0;
  const five=n===5&&!server;
  const {routes}=maps[week],pool=[...routes.keys()];
  const hit=five&&end&&top&&routes.has(top.id);
  const isNew=hit&&!found(top.id);
  if(isNew){
   stamps.add(stampId(top.id));
   try{localStorage.setItem(stampKey,JSON.stringify([...stamps].slice(-180)))}catch{persistent=false}
  }
  $('game').classList.toggle('prologue',intro&&(n===4||five));
  $('pastFive').hidden=!(intro&&(n===4||five));
  if(!$('pastFive').hidden){
   const row=historySample.rows.find(r=>r.date===data.dates[week])||historySample.rows.at(-1);
   const date=row.date.slice(5).replace('-','.');
   $('pastFive').innerHTML='<button id="pastProof" aria-label="'+row.date+' 상위 5개 중 '+n+'인 가능 게임 보기">'+date+' · '+row.top.filter(g=>g.players.includes(n)).length+' / 5 '+row.top.map(g=>'<i title="'+g.name+'" class="'+(g.players.includes(n)?'yes':'')+'"></i>').join('')+'</button>';
   $('pastProof').onclick=()=>show(n+'명이면 어디까지?', '<p>'+row.date+' · GenRank TOP 5 중 '+row.top.filter(g=>g.players.includes(n)).length+'개 가능</p>'+link(data.url,'GenRank.com 질문 원문')+row.top.map((g,i)=>'<div class="row"><a class="comparisonGame" href="'+g.url+'" rel="noopener" target="_blank">'+storeThumb(g)+'<b>'+(i+1)+'위 · '+g.name+'</b></a><p>'+g.count+'명 · '+(g.players.includes(n)?'<strong>함께 가능</strong>':'인원 초과')+'</p></div>').join('')+'<button id="pastRecord" class="gold">10주 전체 보기 ↓</button>');
   $('pastProof').addEventListener('click',()=>{$('pastRecord').onclick=()=>{modal.close();$('fieldbook').scrollIntoView()}});
  }
  if(intro&&(n===4||five)){
   $('hero').querySelector('.kicker').textContent='5인 PC 게임 추천  /  01';
   $('hero').querySelector('h1').textContent=five?'또 농장이라고?':'다섯 번째 친구';
   const headline=$('hero').querySelector('p');
   headline.innerHTML=link(data.url,five?'10주간 AI 추천 TOP 5, 5인용은 스타듀밸리뿐':'AI 추천 TOP 5, 10주 내내 5인용은 하나?');
   headline.firstChild.title='2026.10.25 ~ 12.27 · 출처 GenRank.com 질문 원문';
   if(!five)$('hero').querySelector('.kicker').textContent='4인 PC 게임 추천  /  01';
   if(!guide){
    $('story').querySelector('small').textContent=five?'다섯 번째 친구  /  농장 탈출':'오늘 할 게임 고르는 중';
    $('story').querySelector('p').textContent=five?'다른 5인 게임을 찾아보자!':'“나도 껴도 돼?”';
    $('story').querySelector('.portrait').innerHTML=$('character4').innerHTML;
   }
   if(!five){
    $('story').insertAdjacentHTML('beforeend','<button class="gold" id="join">+ 한 명 더</button>');
    $('join').onclick=()=>changeCount(5);
   }
  }
  card.hidden=!five;
  if(five){
   if(guide&&questId&&!end)$('story').querySelector('small').textContent='도감 경로  /  '+digits([...guide]);
   card.innerHTML='<button id="book"><span>'+(isNew?'새 세계 발견':end?'다른 길 찾기':'숨은 게임 도감')+'</span><span class="stamps" aria-hidden="true">'+pool.map(id=>'<i class="'+(found(id)?'got':'')+'"></i>').join('')+'</span><b>'+pool.filter(found).length+' / '+pool.length+'　›</b></button>';
   $('book').onclick=journal;
   if(!end)for(const [j,b] of [...$('choices').children].entries()){
    const prefix=path.join('')+j;
    const possible=new Set(trail(week,5).filter(t=>t.p.join('').startsWith(prefix)&&routes.has(t.top.id)&&!found(t.top.id)).map(t=>t.top.id));
    if(possible.size)b.querySelector('strong').insertAdjacentHTML('beforeend','<span class="unseen"> · 미발견 '+possible.size+'</span>');
   }
   if(end){
    $('hero').querySelector('.kicker').textContent=hit?'도감 등록  /  추천 '+(run.ranked.indexOf(top)+1)+'위':top.id==='stardew-valley'?'다시 농장으로  /  도감에서 다른 길 찾기':'5인 탐험 완료';
    if(hit)$('story').querySelector('small').innerHTML=link(data.url,'10주 TOP 5 밖에서 발견')+' · '+top.termsHit.slice(0,3).join(' · ');
   }
  }else card.replaceChildren();
  bar.hidden=!end;
  bar.innerHTML=end?'<div><small>'+(run.split?run.split:n+'명')+' · '+(run.bySize?'인원 우선':top.termsHit.join(' · '))+'</small><b>'+top.name+'</b></div><a class="gold" id="buy" href="'+top.shop+'" rel="noopener" target="_blank">Steam에서 보기 · '+money(top.price.price)+' ↗</a><button class="pill" id="pitch">'+(n===1?'게임 정보 복사':'친구에게 제안')+'</button>':'';
  if(end){
   $('pitch').onclick=()=>share(top);
   if(n===1)$('pitch').textContent='게임 정보';
  }
  $('current').querySelector('.tag')?.replaceWith(Object.assign(document.createElement('a'),{className:'tag',target:'_blank',rel:'noopener',href:data.url,textContent:'AI '+top.votes+'곳 ↗',title:data.dates[week]+' GenRank.com 질문 원문'}));
  $('scoutSource').innerHTML='<button id="traceBook">'+(five?'10주 근거 보기':'5인 게임 탐험 도감')+' ›</button>'+source(week);
  $('traceBook').onclick=()=>five?$('fieldbook').scrollIntoView():journal();
 }
 function share(g=selected||run.top){
  const url=new URL(location.href);
  url.search='';
  if(url.protocol==='file:')url.href='https://hyunjunekang.github.io/next-stage/'+url.hash;
  const msg=[(run.split?run.split+'으로':n===1?'혼자':n+'명이서')+' '+g.name+' 어때?',g.desc,
   (run.split?'팀별':n+'인')+' · '+(g.note||g.count+'명')+' · Steam 한 장 '+money(g.price.price)+' ('+g.price.date+')',
   g.shop,'우리의 선택 '+digits(path)+' · '+data.dates[week]+' 측정판',url.href].join('\n');
  show(n===1?'게임 정보 복사':'친구에게 제안하기','<div class="weekPick">'+storeThumb(g,true)+'<span>'+g.name+'</span></div><p>게임과 가격, 같은 선택을 열 수 있는 링크를 담았어요. 새 측정 주에는 순위가 바뀔 수 있어요.</p><textarea id="startUrl" aria-label="보낼 게임 제안" readonly rows="7"></textarea><div class="buttons"><button class="gold" id="copy">제안 복사</button>'+(navigator.share?'<button class="pill" id="send">공유하기</button>':'')+'</div>');
  $('startUrl').value=msg;
  $('copy').onclick=async()=>{try{await navigator.clipboard.writeText(msg);$('copy').textContent='복사했어요'}catch{$('startUrl').select();$('copy').textContent='선택한 글을 복사하세요'}};
  if($('send'))$('send').onclick=async()=>{try{await navigator.share({title:g.name,text:msg})}catch(e){if(e.name!=='AbortError')$('send').textContent='복사를 이용해 주세요'}};
 }