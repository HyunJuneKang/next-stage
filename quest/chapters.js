// Each episode changes the narrative, the environment and the verbs. Choice IDs remain comparable.
const profiles={
 orbit:['궤도 정거장','외곽 전초 기지','#ffc372','signal'],
 island:['바람의 군도','떠오르는 섬','#ffdf73','leaf'],
 fire:['불타는 능선','붉은 협곡','#ff946f','sword'],
 wild:['야생의 숲','고대의 둥지','#b6f57d','leaf'],
 cave:['수정 광산','메아리 동굴','#83edef','gem'],
 town:['등불 마을','저녁 장터','#ffcf75','pot'],
 haunt:['안개 병동','사라진 불빛','#ff8b8b','ghost'],
 sea:['푸른 해협','출항 부두','#6befe7','boat'],
 forest:['밤의 숲','숨은 야영지','#ceef86','fire'],
 field:['노을 농장','황금 들판','#ffda71','leaf'],
 gear:['태엽 실험실','회전하는 문','#7af5dc','key'],
 tower:['마법사 탑','봉인된 서고','#e4afff','star'],
 sky:['구름의 정상','바람 절벽','#bcecff','mount'],
 storm:['폭풍 전선','낙뢰 지대','#ffb870','bolt']
};
const option=(label,terms,icon,act)=>({label,terms:terms.split(' '),icon,act});
function chapter(path,space){
 const a=path[0],b=path[1];
 const scene=(art,title,line,choices)=>({art,title,line,choices});
 if(!path.length)return space?
 scene('orbit','별이 추락한 밤','구조 신호가 끊겼다. 어디로 갈까?',[
 option('조난 지점으로 돌진하기','전투 지원','sword','dash'),option('푸른 갱도 탐사하기','탐사 조사','gem','scan'),option('마을로 향하기','생활 건축','home','walk')]):
 scene('island','하늘을 나는 섬','떠오른 섬에서 인기척이 난다. 어디지?',[
 option('울음소리 따라가기','전투 지원','paw','track'),option('폭포 뒤 살피기','탐사 조사','gem','splash'),option('숲의 불빛 따라가기','생활 건축','home','lantern')]);
 if(path.length===1){
  if(a===0)return space?
   scene('fire','하늘에서 온 지원','협곡에 갇힌 일행을 어떻게 구할까?',[
    option('지원대 부르기','지원 전투','signal','radio'),option('방벽 세우기','건축 생존','shield','wall'),option('몰래 잠입하기','잠입 위험','ghost','sneak')]):
   scene('wild','숲의 작은 수호자','작은 생물 뒤로 포식자가 다가온다!',[
    option('동료와 구출하기','지원 전투','paw','rescue'),option('둥지 만들기','건축 생존','home','nest'),option('몰래 뒤쫓기','잠입 위험','ghost','stalk')]);
  if(a===1)return space?
   scene('cave','빛을 삼키는 동굴','비상등이 깜빡인다. 어디를 비출까?',[
    option('문틈 살피기','위험 조사','ghost','peek'),option('원석 찾기','채굴 탐사','gem','mine'),option('톱니 문 열기','논리 장치','key','unlock')]):
   scene('sea','잠긴 해안선','파도에 난파선이 드러났다. 어디로 갈까?',[
    option('난파선 잠입하기','위험 잠입','ghost','sneak'),option('절벽 원석 캐기','채굴 등반','gem','mine'),option('잠수정 암호 풀기','논리 장치','key','code')]);
  return space?
   scene('town','달빛 아래의 장터','장터가 분주하다. 어디에 손을 보탤까?',[
    option('주문 돕기','요리 호흡','pot','cook'),option('묵은 밭 일구기','재배 휴식','leaf','till'),option('정찰선 고치기','건축 모험','boat','repair')]):
   scene('field','풍년의 종소리','저녁 종이 울렸다. 잔치를 준비하자.',[
    option('잔칫상 차리기','요리 호흡','pot','feast'),option('동물 돌보기','생물 생활','paw','pet'),option('나룻배 만들기','건축 모험','boat','boat')]);
 }
 const scenes=[
 [scene(space?'storm':'forest',space?'마지막 투하 지점':'야생의 약속',space?'30초 남았다. 마지막 명령은?':'구해 준 친구와 뭘 할까?',[
  option(space?'전선 돌파하기':'함께 돌파하기','지원 전투','sword','slash'),option(space?'기지 세우기':'보금자리 짓기','생물 건축','home','build'),option('비밀 통로 조사하기','이야기 조사 논리','key','inspect')]),
 scene('sea','닻을 올릴 시간','불길이 번진다. 배에 뭘 실을까?',[option('목재 싣기','건축 모험','home','wood'),option('식량과 불씨 챙기기','생존 채집','fire','torch'),option('치료 도구 싣기','생물 지원','paw','heal')]),
 scene('haunt','불 꺼진 감시소','순찰이 돌아오기 전, 하나만 챙기자.',[option('유령 탐지기 챙기기','조사 단서','signal','radar'),option('수레 끌고 가기','장치 운반','box','cart'),option('고철 가방 들기','잠입 수집 운반','bag','bag')])],
 [scene('haunt','열세 번째 병실','무전기가 내 이름을 불렀다. 누굴까?',[option('증거 모으기','조사 단서','signal','inspect'),option('함께 유리병 옮기기','운반 호흡 장치','box','glass'),option('고철 챙겨 탈출하기','수집 잠입 운반','bag','escape')]),
 scene('sky','구름 너머의 절벽','절벽 너머로 신호가 잡힌다. 어떻게 갈까?',[option('암벽 오르기','등반 모험','mount','climb'),option('광맥 뚫기','채굴 전투','gem','drill'),option('다리 놓기','건축 채집','home','bridge')]),
 scene('gear','무한 동력실','발판이 돌면 문이 바뀐다. 열 방법은?',[option('동시에 스위치 누르기','장치 호흡 논리','key','switch'),option('장비 변형하기','이야기 장치 모험','star','morph'),option('두 세계 넘나들기','돌파 이야기 전투','bolt','portal')])],
 [scene('field','축제의 마지막 손님','마지막 손님이 왔다. 무슨 일을 맡을까?',[option('요리 배달하기','요리 운반 돌파','pot','serve'),option('주방 재배치하기','요리 건축 장치','key','wrench'),option('씨앗 뿌리기','휴식 재배','leaf','sow')]),
 scene('forest','별빛 아래 첫 수확','모닥불 옆에서 씨앗이 빛난다. 뭘 할까?',[option('작물 키우기','재배 휴식','leaf','grow'),option('겨울 준비하기','생존 위험 채집','fire','torch'),option('동물과 마을 짓기','생물 건축','paw','build')]),
 scene('sea','지도에 없던 해협','검은 그림자가 떠올랐다. 어디로 갈까?',[option('섬에 기지 짓기','모험 건축 채집','boat','build'),option('전설 추적하기','이야기 조사','star','map'),option('광맥 탐사하기','탐사 채굴','gem','scan')])]
 ];
 if(!space){
  const alternate=[
   [null,scene('town','물 위의 피난처','동물들이 모여든다. 뭘 준비할까?',[option('방어선 세우기','건축 모험','home','wall'),option('겨울 식량 모으기','생존 채집 위험','fire','food'),option('새끼 길들이기','생물 지원','paw','pet')]),
    scene('tower','시계탑의 비밀','탑 안에서 짐승이 운다. 어떻게 할까?',[option('발자국 조사하기','조사 단서','signal','track'),option('장치 옮기기','장치 운반','box','crate'),option('유물 챙겨 탈출하기','잠입 운반 수집','bag','relic')])],
   [scene('haunt','안개 속의 난파선','난파선에서 구조 신호가 들린다.',[option('승객 흔적 찾기','조사 단서','signal','inspect'),option('유리 화물 옮기기','운반 장치 호흡','box','glass'),option('고철 챙겨 달아나기','수집 운반 잠입','bag','escape')]),
    scene('cave','바닷속 광맥','물이 차오른다. 어느 길로 갈까?',[option('함께 암벽 오르기','등반 모험','mount','climb'),option('광맥 파고들기','채굴 전투','gem','drill'),option('광석으로 도구 만들기','건축 채집','home','forge')]),
    scene('tower','옛 항해사의 수수께끼','탑 바닥에 새겨진 암호를 풀어 보자.',[option('함께 장치 돌리기','장치 논리 호흡','key','gear'),option('몸을 줄여 탈출하기','이야기 장치 모험','star','shrink'),option('세계의 경계 허물기','돌파 이야기 전투','bolt','portal')])],
   [scene('town','작은 섬의 큰 만찬','마지막 한 접시다. 누가 뭘 맡을까?',[option('손님에게 배달하기','요리 운반 돌파','pot','serve'),option('주방 구조 바꾸기','요리 건축 장치','key','wrench'),option('밭에서 재료 따기','휴식 재배','leaf','harvest')]),
    scene('wild','숨은 둥지','길 잃은 동물들이 따라온다. 어쩌지?',[option('함께 밭 가꾸기','재배 휴식','leaf','grow'),option('모닥불 피우기','생존 위험 채집','fire','fire'),option('둥지 짓기','생물 건축','paw','nest')]),
    scene('sky','구름의 바다','배가 하늘로 떠올랐다. 목적지는?',[option('새 섬에 정착하기','건축 모험 채집','home','sail'),option('고성 탐험하기','이야기 조사','star','map'),option('산 정상 오르기','등반 탐사','mount','climb')])]
  ];
  if(alternate[a][b])return alternate[a][b];
 }
 return scenes[a][b];
}
const boards=new WeakMap();
function board(data,week){
 const ed=data.editions[week];
 if(!ed?.order.length)throw Error('GenRank 측정 기록이 없어요.');
 if(boards.has(ed))return boards.get(ed);
 const lead=ed.orbit>ed.island,weight=new Map(),rooms=new Map();
 for(const g of data.games)for(const t of g.terms)weight.set(t,(weight.get(t)||0)+(ed.votes[g.id]||0));
 function room(path){
  const key=path.slice(0,2).join('');
  if(rooms.has(key))return rooms.get(key);
  const c=chapter(path.slice(0,2),lead);
  for(const o of c.choices){
   o.terms.sort((a,b)=>weight.get(b)-weight.get(a));
   o.power=weight.get(o.terms[0])||0;
   o.star=o.power?o.terms[0]:null;
  }
  if(key.length===2)c.choices.sort((a,b)=>b.power-a.power);
  rooms.set(key,c);
  return c;
 }
 const map={lead,room};boards.set(ed,map);return map;
}
function recommend(data,week,n,path,server=false){
 const {lead,room}=board(data,week),ed=data.editions[week];
 const steps=path.map((choice,i)=>room(path.slice(0,i)).choices[choice]);
 const all=data.games.filter(g=>g.r[week]&&(g.players.includes(n)||(server&&g.id==='palworld'&&n>=5&&n<=32))).map(g=>{
  const rank=g.r[week], matching=steps.map(o=>o.terms.filter(t=>g.terms.includes(t)));
  const bonus=matching.filter((s,i)=>s.includes(steps[i].star)).length;
  const affinity=matching.reduce((sum,s,i)=>sum+s.length*(i+1),bonus);
  const mode=n===1?{count:'1',note:'싱글플레이',desc:soloText[g.id]||g.desc}:g.id==='palworld'&&n>4?{count:'5-32',note:'전용 서버 필요'}:{};
  return {...g,...mode,rank,bonus,votes:ed.votes[g.id]||0,officialRank:g.official[data.archive.indexOf(ed.week)],affinity,termsHit:[...new Set(matching.flat())]};
 }).sort((a,b)=>b.affinity-a.affinity||a.rank-b.rank||a.id.localeCompare(b.id));
 const ranked=steps.length?all.filter(g=>g.affinity>0):all;
 return {lead,steps,all,ranked,top:ranked[0]||null,chapter:room(path)};
}
const soloText={
 'portal-2':'혼자서 두 공간을 연결하고 실험실의 퍼즐을 풀어요.',
 'lethal-company':'어두운 시설에 홀로 들어가 고철을 모으고 무사히 돌아오세요.',
 'r-e-p-o':'혼자서 물건을 조심스럽게 옮기며 괴물을 피하세요.',
 phasmophobia:'혼자 장비를 챙겨 현장을 조사하고 유령의 정체를 밝혀요.',
 'baldur-s-gate-3':'동료 캐릭터를 지휘하며 이야기의 흐름을 결정해요.',
 'overcooked-2':'두 요리사를 번갈아 조작하며 요리와 서빙을 해요.',
 plateup:'식당의 동선을 직접 설계하고 혼자서 주문을 처리해요.',
 'stardew-valley':'내 농장을 일구며 원하는 속도로 하루를 보내요.',
 valheim:'숲에서 재료를 모으고 배를 만들어 미지의 바다로 나가요.',
 'don-t-starve-together':'자원을 관리하며 야생의 밤을 홀로 버텨요.',
 'deep-rock-galactic':'동굴 속에서 광물을 캐고 로봇의 도움을 받아 탈출해요.',
 palworld:'혼자서도 생물 동료와 거점을 키워 갈 수 있어요.',
 peak:'내 손으로 등반 경로를 찾고 정상에 올라요.'
};
// Keep the strict, single-room calculation intact for the historical comparison.
function partyReport(data,week,n,path,server=false){
 const direct=recommend(data,week,n,path,server);
 let result=direct,split='';
 if(!direct.all.length&&n>4){
  const teams=Math.ceil(n/4),small=Math.floor(n/teams),extra=n%teams;
  split=extra?(teams-extra)+'팀 × '+small+'명 + '+extra+'팀 × '+(small+1)+'명':small+'명씩 '+teams+'팀';
  const team=recommend(data,week,Math.ceil(n/teams),path,false);
  const all=team.all.filter(g=>g.players.includes(small));
  result={...team,all,ranked:all.filter(g=>!path.length||g.affinity)};
 }
 const bySize=!result.ranked.length&&!!result.all.length;
 const ranked=bySize?result.all:result.ranked;
 return {...result,ranked,top:ranked[0]||null,split,bySize,directCount:direct.all.length};
}
if(typeof module!=='undefined')module.exports={chapter,recommend,partyReport,profiles};
