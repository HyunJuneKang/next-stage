(()=>{
 // Capture the untouched page before adding the party, URL choices or dialog contents.
 const startPage='<!doctype html>\n'+document.documentElement.outerHTML;
 let downloadURL;
 const $=id=>document.getElementById(id),reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const paint=panorama($('land'),reduced);
 const link=(url,title)=>'<a target="_blank" rel="noopener" href="'+url+'">'+title+' ↗</a>';
 const caption=w=>w===8?'지난주':'이번 주';
 const stageTitles=['도착','탐색','결단','엔딩'];
 const params=new URLSearchParams(location.hash.slice(1));
 const validCount=v=>Number.isInteger(v)&&v>=1&&v<=100;
 const crowd=partyCrowd($,reduced);
 let week=params.get('w')==='8'?8:9,n=validCount(+params.get('n'))?+params.get('n'):4;
 let server=params.get('server')==='1'&&n>=5&&n<=32;
 let path=/^[012]{1,3}$/.test(params.get('p'))?[...params.get('p')].map(Number):[];
 let selected=null;
 let run,busy=false,timer;
 const fx=actionAudio();
 const modal=document.querySelector('dialog');
 const iconShapes={
  invite:'...........tt/........ttttt/.....tttttwt./..tttttttwtt./tttttttwwttt./.wwtttwwttt../...wwwwtttt../....bbttttt../....bb.tttt../....b...tt.../.........t...',
  sword:'..........www/.........wwtw/........wwtt./.......wwtt../......wwtt.../.....wwtt..../..t.wwtt...../..ttwtt....../...ttt......./..b.ttt....../.b....t....../tt...........',
  gem:'.....w......./....wwt....../...wwttt...../..wwttttt..../.wwttttttt.../wwtttttbbbt../.tttttbbbt.../..tttbbbt..../...tbbbt...../....bbt....../.....t.......',
  home:'.....w......./....wtt..b.../...wtttt.b.../..wttttttb.../.wttttttttt../ttbbbbbbbbtt./.bwwwwwwwwb../.bwwttwwwwb../.bwwbbwwttb../.bwwbbwwttb../.bbbbbbbbbb..',
  paw:'...tt..tt..../..twt..twt.../..ttt..ttt.../tt..tttt..tt./wt.ttwwtt.tw./ttttwwtttttt./..ttwttttt.../.tttttttttt../.tttttttttt../..ttt..ttt...',
  signal:'....w......../...wt......../..wt.....t.../.wt.....tt.../wt.....ttt.../..w...tttt.../..t..ttttt.../....tttttt.../...ttttttt.../..tttttttt...',
  ghost:'....tttt...../..ttwwtttt.../.twwttttttt../.twtttttttt../.ttbbttbbtt../.ttbbttbbtt../.tttttttttt../.ttttbbtttt../.tttttttttt../.tttttttttt../.tt..tt..tt..',
  pot:'...w..w..w.../..w..w..w..../...w..w..w.../....tttt...../..ttwwtttt.../.tttttttttt../............./tttttttttttt./.twtttttttt../.twtttttttt../..tttttttt.../..bbbbbbbb...',
  leaf:'..........tt./......tttttt./....tttwwttt./...ttwwwtttt./..ttwwttttt../..twwtttttt../..wwtttttt.../..wttttt...../.t..tt......./t............',
  boat:'.....t......./....wt......./...wwt.t...../..wwwt.tt..../.wwwwt.ttt.../wwwwwt.tttt../.....t......./ttttttttttttt/.ttttttttttt./..bbbbbbbbb..',
  key:'.......tttt../......twbbtt./......ttbbtt./......tttttt./.....tt.ttt../....tt......./...tt......../..tttt......./.tt..t......./tttt........./...t.........',
  shield:'.ttttwwtttt../.twwwtttttt../.twwtttbbbt../.twttttbbbt../.ttttttbbbt../.ttttttbbbt../..tttttbbt.../..tttttbbt.../...ttttbt..../....tttt...../.....tt......',
  mount:'......t....../.....twt...../....twwwt..../...twwwwwt.../..ttwtwtwtt../..tttttbbtt../.tttttttbbtt./.tttttttbbtt./ttttttttbbbbb',
  box:'.wwwwwwwwww../.wttttttttt../.wttttttttt../.bbbbbbbbbb../.twwttbbttt../.twtttbbttt../.twtttttttt../.tttttttttt../.bbbbbbbbbb..',
  fire:'......t....../.....ttt...../....ttttt..../..t.ttttt..../..tttttttt.../.ttttwwtttt../.tttwwwwttt../.tttwwwwttt../..ttwwwwtt.../...ttwwtt....',
  bolt:'.....ttttt.../....twttt..../...twttt...../..twttt....../.twtttttttt../.ttttttttt.../.....tttt..../....tttt...../...tttt....../...ttt......./..tt.........',
  star:'.....tt....../.....tt....../....twwt...../....twwt...../tttttwwttttt./.ttwwwwwwtt../...ttwwtt..../....twwt...../....tttt...../....t..t.....'
 };
 function icon(kind,tint){
   const shape=iconShapes[kind]||iconShapes[kind==='bag'?'box':'star'];
   return '<svg viewBox="0 0 13 13" shape-rendering="crispEdges" aria-hidden="true">'+shape.split('/').map((row,y)=>[...row].map((v,x)=>v==='.'?'':'<rect x="'+x+'" y="'+y+'" width="1" height="1" fill="'+(v==='w'?'#fff9da':v==='b'?'#796385':tint)+'"/>').join('')).join('')+'</svg>';
 }
 function crest(family,badge,accent){
  const wing={
   space:'M0 6h15v1H0zM18 4h4l-3 5h-4zm6 0h4l-3 5h-4zm6 0h4l-3 5h-4zM35 6h9v1h-9zM40 3h5v1h-5z',
   arcane:'M1 6h21v1H1zM24 6l3-3 3 3-3 3zm8 0 4-4 4 4-4 4zm9 0 3-3v6z',
   meadow:'M0 6h44v1H0zM18 1h5v2h3v3h-5V4h-3zM25 7h6v3h-3v2h-5v-2h2zM30 0h6v2h3v4h-6V4h-3zM36 7h6v3h-6z',
   noir:'M0 6h17v1H0zm18 0h3V4h2v4h2V1h2v10h1V5h3v2h4V4h2v2h7v1h-8v2h-2V8h-4V7h-1v6h-3v-3h-2V9h-2V7h-4z'
  }[family];
  const side='<svg class="wing" viewBox="0 0 45 13" shape-rendering="crispEdges"><path fill="currentColor" d="'+wing+'"/></svg>';
  return side+icon(badge,accent)+side;
 }
 function sound(kind){fx.play(['report','share','compare'][kind]||'report')}
 function toast(text){$('toast').textContent=text;clearTimeout(timer);timer=setTimeout(()=>$('toast').textContent='',2500)}
 function show(t,html){$('heading').textContent=t;$('panel').innerHTML=html;if(!modal.open)modal.showModal();modal.scrollTop=0}
 // A weekly record contains only local IDs, numbers and a measurement date.
 const logKey='next-stage:checkpoint:v1', runs=new Map();
 let guide=null;
 function savedRun(){
  try{
   const s=JSON.parse(localStorage.getItem(logKey));
   if(s&&validCount(s.n)&&typeof s.p==='string'&&/^[012]{3}$/.test(s.p)&&typeof s.date==='string'&&/^\d{4}-\d\d-\d\d$/.test(s.date)&&data.games.some(g=>g.id===s.id))return s;
  }catch{}
  return null;
 }
 function trail(w,size){
  const key=[w,size,server].join('/');
  if(!runs.has(key)){
   const arr=Array.from({length:27},(_,i)=>{
    const p=Array.from(i.toString(3).padStart(3,'0'),Number);
    const play=partyReport(data,w,size,p,server);
    return {p,top:play.top,split:play.split,bySize:play.bySize};
   });
   runs.set(key,arr);
  }
  return runs.get(key);
 }
 const shifted=()=>n<100?n+1:99;
 const replaceCount=(a,b)=>a.filter((x,i)=>x.top.id!==b[i].top.id).length;
 const digits=p=>p.map(v=>Number(v)+1).join(' → ');
 function strip(){
  const other=shifted(),next=partyReport(data,week,other,[],server);
  const label=(run.split||next.split)?'팀을 나누면?':n+'명 → '+other+'명';
  const count=(run.split||next.split)?(run.split?'한 팀 최대 4명':other+'명부터 분리'):'게임 '+run.directCount+'개 → '+next.directCount+'개';
  const s=savedRun(),ending=path.length===3;
  const saved=s&&s.date===data.dates[week]&&s.n===n&&s.p===path.join('')&&!!s.server===server;
  let note='지난주와 이번 주',value='1위가 바뀐 길 '+replaceCount(trail(8,n),trail(9,n))+'개';
  if(ending&&!saved){note='다음 주에 비교';value='내 결말 저장'}
  else if(s){
   const current=partyReport(data,9,s.n,Array.from(s.p,Number),!!s.server);
   note=s.n+'인 · '+s.date.slice(5).replace('-','.')+' 기록';
   value=s.date===data.dates[9]?'저장한 결말 보기':current.top.id===s.id?'이번 주도 1위!':'1위가 바뀌었어!';
  }
  $('shift').innerHTML=icon('invite','var(--accent)')+'<span>'+label+'</span><b>'+count+'</b>';
  $('weekly').innerHTML=icon('star','var(--accent)')+'<span>'+note+'</span><b>'+value+'</b>';
  $('shift').onclick=()=>{if(!busy)study(false)};
  $('weekly').onclick=()=>{
   if(busy)return;
   if(ending&&!saved){
    const entry={n,p:path.join(''),id:run.top.id,date:data.dates[week],server};
    try{localStorage.setItem(logKey,JSON.stringify(entry))}catch{show('저장할 수 없어요','<p>이 브라우저에서 사이트 저장 공간을 허용해 주세요.</p>');return}
    strip();record(entry,true);
   }else if(s)record(s);else study(true);
  };
  if(guide&&guide.slice(0,path.length)!==path.join(''))guide=null;
  if(guide&&path.length<3){
   const b=$('choices').children[+guide[path.length]];
   b.classList.add('guided');
   $('story').querySelector('small').textContent='도전 경로  /  '+digits([...guide]);
  }
 }
 function pair(left,a,right,b){
  return '<div class="logPair">'+[[left,a],[right,b]].map(([label,g])=>'<div><small>'+label+'</small>'+storeThumb(g,true)+'<b>'+g.name+'</b></div>').join('')+'</div>';
 }
 function follow(code,count,w,allow){
  transition(()=>{n=count;week=w;server=allow;path=[];guide=code;window.scrollTo({top:0,behavior:'instant'})},2);
 }
 function study(weekly){
  const x=weekly?8:week,y=weekly?9:week,m=weekly?n:shifted();
  const a=trail(x,n),b=trail(y,m),diff=replaceCount(a,b);
  const changed=(o,i)=>o.top.id!==b[i].top.id;
  let i=path.length===3?parseInt(path.join(''),3):-1;
  if(i<0)i=a.findIndex((o,k)=>changed(o,k)&&!o.bySize&&!b[k].bySize);
  if(i<0)i=Math.max(0,a.findIndex(changed));
  const title=weekly?'같은 선택, 다른 주':n+'명에서 '+m+'명이 되면?';
  const label=(w,size)=>data.dates[w].slice(5).replace('-','.')+' · '+size+'명';
  const code=a[i].p.join(''),mode=o=>o.split?' · 팀별':o.bySize?' · 인원 우선':'';
  const note=weekly?'같은 인원과 같은 번호로 두 주를 비교했어요.':'인원만 바꾸고 선택 번호는 그대로 두었어요.';
  show(title,'<p>'+note+' 27가지 중 <b>'+diff+'가지</b>에서 추천 1위가 달라져요.</p>'+
   '<div class="logHint">'+(path.length===3?'내 선택':'도전 경로')+'　'+digits(a[i].p)+'</div>'+
   pair(label(x,n)+mode(a[i]),a[i].top,label(y,m)+mode(b[i]),b[i].top)+
   '<div class="logActions"><button id="follow" class="gold">'+(weekly?'이번 주':m+'명으로')+' 도전하기</button><button class="pill" id="detail">'+(weekly?'세계가 바뀐 이유':'인원 바꾸기')+'</button></div>'+
   '<small>실제 추천 결과 기준 · 팀 분할 및 인원 우선 포함<br>'+data.dates[x]+(x===y?'':' ~ '+data.dates[y])+' · 출처 '+link(data.url,'GenRank.com')+'</small>');
  $('follow').onclick=()=>follow(code,m,y,server&&m>=5&&m<=32);
  $('detail').onclick=weekly?compare:crew;
 }
 function record(s,fresh=false){
  const old=data.games.find(g=>g.id===s.id),current=partyReport(data,9,s.n,Array.from(s.p,Number),!!s.server);
  const same=s.date===data.dates[9],title=fresh?'결말을 저장했어!':same?'내 모험 기록':current.top.id===s.id?'이번 주에도 1위!':'새로운 1위가 나타났다!';
  show(title,'<p>'+s.n+'명 · '+digits([...s.p])+(s.server?' · 전용 서버 허용':'')+'</p>'+
    (same?'<div class="weekPick">'+storeThumb(old,true)+'<span>'+old.name+'</span></div>':pair(s.date,old,data.dates[9],current.top))+
    '<p>이 브라우저에 마지막으로 저장한 1위를 기억해요. 다음 측정 주에 다시 열면 같은 선택의 새 결과를 보여줘요.</p>'+
    '<div class="logActions"><button class="gold" id="replay">같은 길 다시 걷기</button><button class="pill" id="weeklyInfo">현재 판 비교</button><button id="forget">기록 지우기</button></div>'+
    '<small>측정 주 '+s.date+' · 출처 '+link(data.url,'GenRank.com')+'</small>');
  $('replay').onclick=()=>follow(s.p,s.n,9,!!s.server);
  $('weeklyInfo').onclick=()=>study(true);
  $('forget').onclick=()=>{try{localStorage.removeItem(logKey)}catch{}modal.close();strip()};
 }
 function setUrl(){
  try{history.replaceState(null,'','#w='+week+'&n='+n+'&p='+path.join('')+(server?'&server=1':'')+(selected?'&game='+encodeURIComponent(selected.id):''))}catch{}
 }
 function burst(family,end){
  if(reduced||!document.body.animate)return;
  const colors=[['#ffba62','#f75654','#fff6ab'],['#a1fdff','#83a1ff','#efcaff'],['#e1f588','#55e899','#ffcd83']][family];
  const layer=document.createElement('div');layer.className='shower';$('vista').append(layer);
  for(let j=0;j<(end?72:35);j++){
   const el=document.createElement('i'),angle=j*2.4,rad=55+Math.random()*310;
   const x=(end?Math.random()*94+3:family===0?38:family===1?68:95),y=end?-6:family===1?48:90;
   const dx=end?Math.random()*90-45:family===2?-Math.random()*690:Math.cos(angle)*rad;
   const dy=end?layer.clientHeight+65:family===1?Math.sin(angle)*rad:-Math.random()*320;
   el.style.cssText='left:'+x+'%;top:'+y+'%;background:'+colors[j%3]+';width:'+(3+j%6)+'px;height:'+(3+j%4*2)+'px';
   layer.append(el);
   el.animate([{transform:'translate(0px,0px)',opacity:0},{opacity:1,offset:.18},{opacity:.9,offset:.61},{transform:'translate('+dx+'px,'+dy+'px) rotate('+(j%2?450:-370)+'deg)',opacity:0}],{duration:(end?1400:720)+Math.random()*490,delay:Math.random()*(end?470:160),easing:end?'ease-in':'ease-out',fill:'both'});
  }
  setTimeout(()=>layer.remove(),2500);
 }
 function transition(fn,kind=0,family=1,gameId){
  if(busy)return;
  if(modal.open)modal.close();sound(kind);
  if(reduced){fn();draw(gameId);return}
  busy=true;
  const f=$('flash');f.className='';$('game').classList.remove('arrive');
  f.dataset.family=family;
  f.style.setProperty('--paint',getComputedStyle(document.documentElement).getPropertyValue('--accent'));
  f.innerHTML=Array.from({length:26},(_,i)=>'<i style="--t:'+Math.round((family===0?i:family===1?Math.abs(i-12.5)*2:25-i)*3.25+(i%4)*7)+'ms"></i>').join('');
  void f.offsetWidth;f.className='sweep';
  setTimeout(()=>{fn();draw(gameId);$('game').classList.add('arrive');burst(family,path.length===3)},313);
  setTimeout(()=>{busy=false;f.className='';f.innerHTML=''},702);
 }
 function stageCard(label,small,art,i,act){
   const tone=[['#ff9b78','#8cddff','#b1ed95'],['#a8efbb','#ffe289','#9fceff'],['#d1a7ff','#ffb979','#85ebdc']][(path.length+(run.lead?0:1))%3][i];
   return '<button class="choice" style="--tone:'+tone+';--i:'+i+'" '+act+'>'+icon(art,tone)+'<em><strong>'+small+'</strong>'+label+'</em><kbd>'+(i+1)+'</kbd></button>';
 }
 function choose(i){
  if(path.length>=3||busy||modal.open)return;
  const act=run.chapter.choices[i].act;
  const button=$('choices').children[i];
  fx.play(act);
  if(reduced){path.push(i);draw();return}
  busy=true;
  const flash=$('flash'),tone=button.style.getPropertyValue('--tone');
  const paintAction=actionCutIn($,act,path.length%Math.min(4,n),tone);
  const started=performance.now();
  let swapped=false;
  function frame(now){
   const elapsed=Math.max(0,now-started);
   if(!swapped&&elapsed>=675){
    swapped=true;path.push(i);draw();$('game').classList.add('arrive');
    if(path.length===3)burst(i,true);
   }
   if(elapsed>=930){
    flash.replaceChildren();delete flash.dataset.action;
    busy=false;return;
   }
   paintAction(elapsed/1000);
   requestAnimationFrame(frame);
  }
  $('game').classList.remove('arrive');
  frame(started);
 }
 function draw(gameId,previous){
  run=partyReport(data,week,n,path,server);
  const {steps,chapter:l,all}=run;
  const k=path.length,end=k===3;
  selected=end&&gameId!==run.top?.id?run.ranked.find(g=>g.id===gameId):null;
  const top=selected||run.top;
  const place=selected?run.ranked.indexOf(selected)+1:1;
  const art=end?(top?.scene||'forest'):l.art;
  const [loc,area,accent,badge]=profiles[art];
  document.documentElement.style.setProperty('--accent',accent);
  $('game').dataset.scene=art;
  $('game').classList.toggle('ending',end&&!!top);
  $('game').dataset.layout=({island:'meadow',wild:'meadow',field:'meadow',forest:'meadow',sea:'meadow',town:'meadow',cave:'arcane',gear:'arcane',tower:'arcane',sky:'arcane',haunt:'noir'})[art]||'space';
  document.body.dataset.world=$('game').dataset.layout;
  document.body.dataset.scene=art;
  $('trim').innerHTML=crest(document.body.dataset.world,badge,accent);
  $('n').textContent=n+'명';
  document.querySelectorAll('[data-week]').forEach(b=>{let active=week===+b.dataset.week;b.classList.toggle('active',active);b.setAttribute('aria-pressed',active)});
  $('hero').innerHTML='<div class="kicker">'+(end?(top?'MISSION CLEAR':'ROUTE CHECK'):'STAGE 0'+(k+1)+' / 03')+'</div><h1 class="'+(end?'end':'')+'">'+(end?(top?.name||'새 길을 찾아서'):l.title)+'</h1><p>'+(end?(top?top.count+'명 · '+top.note:n+'명 · 일치하는 게임 없음'):k?steps.at(-1).label:n===1?'세 번 고르면 싱글 게임 추천':n+'명이 할 PC 게임 찾기')+'</p>';
  $('stageDots').innerHTML=[0,1,2].map(i=>'<i class="'+(i<=k?'lit':'')+'"></i>').join('');
  if(selected)$('hero').querySelector('.kicker').textContent='RANK '+String(place).padStart(2,'0')+' / '+String(run.ranked.length).padStart(2,'0');
  if(end&&run.split)$('hero').querySelector('p').textContent=run.split+' · 별도 방';
  $('loc').innerHTML=icon(badge,accent)+loc+' <span>/</span> '+area;
  crowd.show(n,k,art);
  const hint=run.split?'팀별 추천 · '+run.split:run.bySize?'인원 우선 추천':top?.termsHit.slice(0,3).join(' · ');
  const reason=all.length?'취향이 맞는 게임이 없어요. 한 수 물러날까요?':n>32?'이 정도면 대회네! '+Math.ceil(n/4)+'팀으로 나눠 볼까?':'한 방에 모이기 어렵네요. 인원을 바꿔 볼까요?';
  $('story').innerHTML='<div class="speaker"><div class="portrait">'+$('character'+(end?4:k)).innerHTML+'</div><div><small>'+(end?(top?'추천 '+place+'위  /  '+hint:'구출 미션 · 조건 확인'):['대장 루','정찰대원 풀','길잡이 토리'][k]+'  /  '+stageTitles[k])+'</small><p>'+(end?(top?.desc||reason):l.line)+'</p></div></div>';
  $('choices').innerHTML=end?
   stageCard(top?'순위와 가격 보기':'다른 방법 보기',top?run.ranked.length+'개 추천':'구출 미션','signal',0,'id="store"')+
   stageCard('다른 주와 비교하기',caption(17-week)+'와 비교','star',1,'id="other"')+
   stageCard('친구에게 공유하기','사이트 공유','invite',2,'id="share"'):
   l.choices.map((v,i)=>stageCard(v.label,(v.star?'★ ':'')+v.terms.join(' · '),v.icon,i,'data-choice="'+i+'"')).join('');
  if(end){
   $('store').onclick=()=>{if(!busy){fx.play('report');goToReport(!top)}};
   $('other').onclick=()=>{if(!busy){fx.play('compare');compare()}};
   $('share').onclick=()=>{if(!busy){fx.play('share');share()}};
  }
  $('back').disabled=!k;$('restart').disabled=!k&&!guide;
  $('date').textContent=data.dates[week].replaceAll('-','.');
  const world=data.editions[week];
  $('signal').textContent='우주 '+world.orbit+' · 섬 '+world.island+'　|　★ 태그 +1점';
  $('signal').onclick=compare;
  $('current').innerHTML='<div class="now">'+(top?'<a class="currentCover" href="'+top.shop+'" target="_blank" rel="noopener" aria-label="'+top.name+' Steam 상점">'+storeThumb(top,true)+'</a>':'<div class="chip">'+icon(badge,accent)+'</div>')+'<div><small>'+(end?'최종 추천':!k?'출발 전 후보':'현재 추천')+' · '+n+'인 가능 '+all.length+'개</small><strong>'+(top?top.name+' <span class="tag">AI '+top.votes+'곳'+'</span>':all.length?'취향 일치 없음':'인원 조건 미충족')+'</strong></div></div><button id="why" class="pill"><svg viewBox="0 0 16 16" aria-hidden="true" shape-rendering="crispEdges"><path fill="currentColor" d="M3 1h6v1h2v2h1v5h-1v1h1v1h2v2h2v2h-1v1h-2v-2h-2v-2H9v-1H8v1H4v-1H2V9H1V4h1V2h1z"/><path fill="var(--ink)" d="M4 3h5v1h1v5H8v1H4V9H3V4h1z"/><path fill="#fff" d="M5 4h2v1H5v2H4V5h1z"/></svg>추천 근거</button>';
  $('outcome').hidden=!end;
  if(selected)$('current').querySelector('small').textContent='선택한 게임 · 추천 '+place+'위';
  if(run.bySize)$('current').querySelector('small').textContent=n+'인 우선 추천 · 취향 일치 없음';
  if(run.split){
   $('current').querySelector('small').textContent='팀별 추천 · '+run.split;
   $('current').querySelector('strong').insertAdjacentHTML('afterend','<a class="allTogether" target="_blank" rel="noopener" href="'+data.large.url+'">'+n+'명 한 판 · '+data.large.name+' ↗</a>');
  }
  $('outcome').innerHTML=end?buildReport(data,n,week,path,server,run,top?.id,previous):'';
  if(end){
   const details=$('outcome').querySelector('.behinds');
   details.ontoggle=()=>{
    if(details.open)details.scrollIntoView({block:'nearest',behavior:reduced?'instant':'smooth'});
   };
  }
  $('why').onclick=explain;
  strip();paint(art);setUrl();
 }
 function explain(){
  const {top,all}=run;
  show('어떻게 골랐을까?', '<p>측정 주 '+data.dates[week]+' · 출처 '+link(data.url,'GenRank.com 질문')+'</p>'+
   (run.split?'<p>후보 중 '+n+'명이 한 방에서 할 수 있는 게임이 없어 '+run.split+'으로 나눴어요. 모든 팀이 각자 방을 열어 즐길 수 있는 게임만 골랐어요.</p>'+wholeParty(data.large,n):'')+
   (run.bySize?'<p>취향이 일치하는 게임이 없어 인원이 맞는 게임을 AI 언급 순으로 보여줘요.</p>':'')+
   '<details><summary>추천 점수 계산법</summary><p>태그마다 1·2·3단계에서 각각 1·2·3점을 받아요. 카드에서 첫 번째 ★ 태그가 맞으면 1점을 더 받아요.</p><p>게임마다 그 주에 언급한 AI 수를 태그에 더해요. 합이 가장 큰 태그에 ★이 붙고, 마지막 세 카드는 이 합이 큰 순서대로 나와요.</p><p>최근 4주간 언급된 게임 중 인원을 확인한 게임만 골라요. 점수가 같으면 이번 주, 최근 4주 언급 수, 게임 ID 순으로 정해요. GenRank 공식 순위는 기록이 있는 주에만 따로 표시해요.</p>'+
   '<p>'+(n===1?'싱글은 Steam의 싱글플레이 표시를 확인한 게임만 포함해요.':server?'팰월드는 전용 서버를 포함했어요.':'')+'</p></details>'+
   '<div class="evidence">'+rankingHead+all.map((g,i)=>gameRow(data,run,g,i<run.ranked.length?i:-1,top?.id,true)).join('')+'</div><p>한국 Steam 기본판 1개 기준 · 할인은 바뀔 수 있어요.</p>');
 }
 function compare(){
  const r=[partyReport(data,8,n,path,server),partyReport(data,9,n,path,server)];
  const diff=r[0].top?.id===r[1].top?.id;
  const line=path.length?(diff?'같은 경로에서 두 주의 추천이 같아요.':'같은 선택 순서로 두 주의 추천이 달라져요.'):'첫 번째 선택부터 추천에 취향이 반영돼요.';
  show('지난주와 이번 주','<p>'+(run.split?run.split+' · ':'')+line+'</p>'+
   '<div class="weekCards">'+r.map(({top,steps,lead,bySize},i)=>'<div class="row '+(8+i===week?'activeWeek':'')+'"><small>'+caption(8+i)+' · '+data.dates[8+i]+' · '+(lead?'궤도 정거장':'바람의 군도')+' · 우주 '+data.editions[8+i].orbit+' / 섬 '+data.editions[8+i].island+'</small><div class="weekPick"><a href="'+top.shop+'" target="_blank" rel="noopener">'+storeThumb(top,true)+'<span>'+top.name+'</span></a><small>AI '+top.votes+'곳 언급'+(bySize?' · 인원 우선':'')+'</small></div><p>'+(steps.map(s=>s.label).join(' → ')||'시작 지점')+'</p><button class="pill" data-go="'+(8+i)+'">'+(8+i===week?'현재 판 계속하기':'같은 경로로 이동')+'</button></div>').join('')+'</div>'+
   '<h3>출발 세계를 정하는 법</h3><p>헬다이버즈 2와 딥 록 갤럭틱의 AI 언급 수 합이 팰월드와 발헤임보다 크면 정거장, 같거나 작으면 섬에서 시작해요.</p><table><tr><th>게임</th><th>'+data.dates[8].slice(5)+'</th><th>'+data.dates[9].slice(5)+'</th></tr>'+
   data.games.filter(g=>['palworld','helldivers-2','valheim','deep-rock-galactic','phasmophobia'].includes(g.id)).map(g=>'<tr><td><a class="comparisonGame" href="'+g.shop+'" target="_blank" rel="noopener">'+storeThumb(g)+g.name+'</a></td><td>'+(data.editions[8].votes[g.id]||0)+'곳</td><td>'+(data.editions[9].votes[g.id]||0)+'곳</td></tr>').join('')+'</table><p>출처 '+link(data.url,'GenRank.com 질문')+' · 게임별 AI 언급 수</p>');
 }
 function share(){
  const url=new URL(location.href);
  url.search='';url.hash='';
  const online=/^https?:$/.test(url.protocol)&&!['localhost','127.0.0.1','[::1]'].includes(url.hostname);
  const faces=[0,1,2,3].map(i=>$('character'+i).innerHTML).join('');
  show('친구에게 공유하기','<div class="inviteParty">'+faces+'</div><p>친구도 처음부터 세 번 골라볼 수 있어요.</p>'+
   (online?'<input id="startUrl" aria-label="시작 링크" readonly><div class="buttons"><button class="gold" id="copy">링크 복사</button>'+(navigator.share?'<button class="pill" id="send">공유하기</button>':'')+'</div>':
    '<p>로컬 버전이에요. HTML 파일을 저장해서 친구에게 보내 주세요.</p><a class="gold" id="saveGame" download="NEXT-STAGE.html">게임 파일 저장</a>'));
  if(!online){
   downloadURL??=URL.createObjectURL(new Blob([startPage],{type:'text/html;charset=utf-8'}));
   $('saveGame').href=downloadURL;return;
  }
  $('startUrl').value=url.href;
  $('copy').onclick=async()=>{
   try{await navigator.clipboard.writeText(url.href);$('copy').textContent='복사했어요'}
   catch{$('startUrl').select();$('copy').textContent='선택한 링크를 복사하세요'}
  };
  if($('send'))$('send').onclick=async()=>{
   try{await navigator.share({title:'NEXT STAGE',text:'오늘 뭐 할까? 세 번 골라봐!',url:url.href})}
   catch(e){if(e.name!=='AbortError')$('startUrl').select()}
  };
 }
 function goToReport(alternative=false){
  const section=alternative&&$('outcome').querySelector('.rescue')||$('outcome');
  section.scrollIntoView({block:'start',behavior:reduced?'instant':'smooth'});
 }
 function changeCount(v){
  if(!validCount(v)||busy)return;
  transition(()=>{n=v;guide=null;server=server&&n>=5&&n<=32},1);
 }
 function crew(){
  show('몇 명이 할까요?','<p>나까지 1~100명</p><div class="buttons" id="partySizes">'+[1,2,3,4,5,6,7,8,9,10,12,15,20,32,50,100].map(v=>'<button class="'+(v===n?'gold':'pill')+'" data-count="'+v+'">'+(v===1?'혼자':v===100?'100명?!':v+'명')+'</button>').join('')+'</div><form id="pickCount"><label for="many">인원 직접 입력</label><input type="number" min="1" max="100" step="1" id="many" required value="'+n+'"><button type="submit" class="gold">적용</button></form><p id="prospect"></p>');
  const preview=()=>{
   const v=$('many').valueAsNumber;
   if(!validCount(v)){$('prospect').textContent='1~100명까지 탑승 가능해요.';return}
   const neu=partyReport(data,week,v,path,server);
   $('prospect').textContent=neu.split?neu.split+' · '+neu.top.name+' 추천':v+'명 · 인원 충족 '+neu.all.length+'개'+(path.length?' · 취향 일치 '+(neu.bySize?0:neu.ranked.length)+'개':'');
  };
  $('many').oninput=preview;preview();
  $('pickCount').onsubmit=e=>{e.preventDefault();changeCount($('many').valueAsNumber)};
 }
 $('outcome').onclick=e=>{
  const b=e.target.closest('button');if(!b||busy)return;
  if(b.hasAttribute('data-game')){
   window.scrollTo({top:0,behavior:'instant'});
   $('game').focus({preventScroll:true});
   transition(()=>{},1,1,b.dataset.game);
   return;
  }
  if(b.hasAttribute('data-step')){
   const delta=Number(b.dataset.step);
   if(!validCount(n+delta))return;
   const previous={size:n,available:run.directCount};
   const y=b.getBoundingClientRect().top;
   n+=delta;server=server&&n>=5&&n<=32;
   sound(delta>0?1:2);
   draw(null,previous);
   const next=$('outcome').querySelector('[data-step="'+delta+'"]');
   (next.disabled?$('outcome').querySelector('[data-crew]'):next).focus({preventScroll:true});
   window.scrollBy({top:next.getBoundingClientRect().top-y,behavior:'instant'});
  }
  if(b.hasAttribute('data-crew'))crew();
  if(b.hasAttribute('data-server'))transition(()=>{server=!server;toast(server?'전용 서버로 가능한 게임을 포함했어요':'기본 모드로 돌아왔어요')},1);
  if(b.hasAttribute('data-history')){
   const i=+b.dataset.history;
   const topFive=data.games.filter(g=>g.official[i]&&g.official[i]<=5).sort((a,b)=>a.official[i]-b.official[i]);
   const compareSize=n===5?4:n;
   const status=(g,size)=>g.players.includes(size)?'<strong>'+size+'인 가능</strong>':size+'인 제외';
   show((44+i)+'주 · 상위 다섯 게임','<p>'+data.archive[i]+' 측정 주 · '+link(data.url,'GenRank.com 원문')+'</p><p>당시 순위 · 현재 기본 인원 · Steam 싱글 표시 기준</p>'+topFive.map(g=>'<div class="row"><a class="comparisonGame" href="'+g.shop+'" target="_blank" rel="noopener">'+storeThumb(g)+'<b>'+g.official[i]+'위 · '+g.name+'</b></a><p>'+link(g.url,g.count+'명')+' · '+status(g,compareSize)+' · '+status(g,5)+'</p></div>').join(''));
  }
 };
 $('help').onclick=()=>{
  const example=partyReport(data,week,4,[0,0,0]);
  const faces=[0,1,2,3].map(i=>$('character'+i).innerHTML).join('');
  const moves=example.steps.map((action,i)=>'<i style="--i:'+i+'">'+icon(action.icon,'var(--accent)')+'</i>').join('');
  const arrow='<svg class="flowArrow" aria-hidden="true" viewBox="0 0 13 11" shape-rendering="crispEdges"><path fill="currentColor" d="M0 4h8V2H6V0h3v2h2v2h2v3h-2v2H9v2H6V9h2V7H0z"/></svg>';
  const pointer='<svg class="guideCursor" aria-hidden="true" viewBox="0 0 13 16" shape-rendering="crispEdges"><path fill="white" stroke="#181128" d="M1 1v12l3-3 3 5 3-2-3-5h5z"/></svg>';
  function step(scene,picture,name,caption){
   return '<div class="guideStep"><div class="guideArt '+scene+'" aria-hidden="true">'+picture+'</div><div><b>'+name+'</b><small>'+caption+'</small></div></div>';
  }
  show('다음 판, 뭐 할까?','<div class="guide">'+
   '<div class="guideFlow">'+step('guideParty',faces,'인원 고르기','예시 · 4명')+arrow+
   step('guideMoves',moves+pointer,'세 번 선택하기','1번 → 1번 → 1번')+arrow+
   step('guidePick',storeThumb(example.top,true),'게임 추천',example.top.name)+'</div>'+
   '<div class="guideKeys"><span><kbd>1</kbd> <kbd>2</kbd> <kbd>3</kbd> 선택</span><span><kbd>←</kbd> 뒤로가기</span></div>'+
   '<div class="guideFoot"><div>★ 태그가 맞으면 1점 추가! 날짜를 바꾸면 ★도 바뀌어요.<small>'+link(data.url,'GenRank.com')+' · '+data.dates.slice(-2).join(' / ')+' · '+data.editions[week].order.length+'개 게임</small></div><button class="gold" data-review>두 주 비교하기</button></div></div>');
 };
 $('panel').onclick=e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.hasAttribute('data-review'))compare();
  if(b.hasAttribute('data-go')){if(week===+b.dataset.go)modal.close();else transition(()=>week=+b.dataset.go)}
  if(b.hasAttribute('data-count'))changeCount(+b.dataset.count);
 };
 $('crew').onclick=crew;
 $('jump').onclick=()=>{if(!busy){crowd.jump();sound(1)}};
 $('choices').onclick=e=>{const b=e.target.closest('[data-choice]');if(b)choose(+b.dataset.choice)};
 if(!reduced)$('choices').onpointermove=e=>{
  if(document.body.dataset.world!=='noir'||e.pointerType==='touch')return;
  const button=e.target.closest('.choice');if(!button)return;
  const bounds=button.getBoundingClientRect();
  button.style.setProperty('--light-x',(e.clientX-bounds.left)+'px');
  button.style.setProperty('--light-y',(e.clientY-bounds.top)+'px');
 };
 $('close').onclick=()=>modal.close();
 $('back').onclick=()=>transition(()=>path.pop(),2);
 $('restart').onclick=$('logo').onclick=()=>transition(()=>{path=[];guide=null},2);
 function soundIcon(){
  const audioOn=fx.on;$('sound').setAttribute('aria-pressed',audioOn);$('sound').setAttribute('aria-label',audioOn?'효과음 끄기':'효과음 켜기');
  $('wave').setAttribute('d',audioOn?'M14 5q4 4 0 8M17 2q5 7 0 14':'M14 6l5 6m0-6l-5 6');
 }
 soundIcon();
 $('sound').onclick=()=>{fx.set(!fx.on);soundIcon();sound(1)};
 document.querySelectorAll('[data-week]').forEach(b=>b.onclick=()=>{if(+b.dataset.week!==week)transition(()=>week=+b.dataset.week,1)});
 document.addEventListener('keydown',e=>{
  if(e.repeat||modal.open||busy||e.ctrlKey||e.metaKey||e.altKey)return;
  if(['1','2','3'].includes(e.key))$('choices').children[+e.key-1].click();
  if(e.key==='ArrowLeft'&&path.length){e.preventDefault();$('back').click()}
 });
 draw(params.get('game'));document.body.dataset.ready='true';$('game').classList.add('arrive');
})();
