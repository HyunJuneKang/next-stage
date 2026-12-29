import {fifthStudy} from './fifth.js';
export function fieldbook(d,base){
 const a=fifthStudy(d),ed=d.editions[9],past=d.editions[8];
 const games=ed.order.map(id=>d.games.find(g=>g.id===id));
 const picks=games.filter(g=>ed.votes[g.id]&&g.players.includes(5));
 const old=games.filter(g=>ed.votes[g.id]&&g.players.includes(4));
 const newPicks=picks.filter(g=>!a.unique.includes(g.id));
 const target=' target="_blank" rel="noopener"';
 const ref='<a href="'+d.url+'"'+target+'>GenRank.com 질문 원문 ↗</a>';
 const gameLink=g=>base?'<a href="'+base+'game/'+g.id+'/">'+g.name+' ›</a>':'<a href="'+g.shop+'"'+target+'>'+g.name+' ↗</a>';
 const cap=g=>'<a href="'+g.url+'"'+target+'>'+g.count+'명 ↗</a>';
 const notebook=a.rows.map(r=>'<details><summary><time>'+r.date.slice(5).replace('-','.')+'</time><span>4인 '+r.four.length+'개</span><b>5인 '+r.five.length+'개</b></summary><ol>'+r.top.map(g=>'<li>'+g.name+' · '+cap(g)+'</li>').join('')+'</ol>'+ref+'</details>').join('');
 const source='<div class="citation">'+ed.week+' 측정 · 출처 '+ref+'</div>';
 return '<section id="fieldbook" aria-label="다섯 번째 친구 조사 기록">'+
 '<div class="chapterMark">01　/　열 번의 일요일</div><h2>다섯 명이면 왜 또 농장일까?</h2>'+
 '<p>‘친구랑 같이 하기 좋은 PC 게임’을 물은 '+a.rows.length+'주 동안 매주 상위 다섯 게임에 친구 한 명을 더 앉혀 봤어요. 총 '+a.rows.length*5+'자리 중 네 명이 함께할 수 있던 자리는 <b>'+a.four+'개</b>. 다섯 명으로 바꾸니 <b>'+a.five+'개</b>가 남았어요.</p>'+
 '<div class="seatGrid">'+[4,5].map((n,i)=>'<div><strong>'+n+'명</strong><div aria-hidden="true">'+a.rows.map(r=>'<i>'+r.top.map(g=>'<s class="'+(g.players.includes(n)?'lit':'')+'"></s>').join('')+'</i>').join('')+'</div><b>'+[a.four,a.five][i]+' / '+a.rows.length*5+'</b></div>').join('')+'</div>'+
 '<p>'+(a.onlyFarm?'다섯 명이 들어간 열 자리는 전부 <b>스타듀밸리</b>였어요.':'5인용으로 남은 게임은 '+a.unique.length+'종이에요.')+' 같은 게임이 여러 주에 들면 주마다 한 번씩 세요. 한 줄은 한 주, 왼쪽부터 1~5위예요. 밝은 칸이 함께할 수 있는 자리예요.</p>'+
 '<div class="citation">'+a.rows[0].date+' ~ '+a.rows.at(-1).date+' · 출처 '+ref+'</div>'+
 '<div class="notebook">'+notebook+'</div><p>날짜를 누르면 당시 순위와 게임별 인원 근거를 볼 수 있어요. 현재 PC 기본 모드에서 한 방에 들어갈 수 있는 인원으로 비교했어요. 전용 서버 확장과 비공식 모드는 제외했어요.</p>'+
 '<div class="chapterMark">02　/　순위표 너머</div><h2>우리 다섯이 갈 수 있는 다른 세계</h2>'+
 '<p>'+ed.week+'에 답한 AI '+ed.models+'곳의 답변에서 인원을 검토한 게임만 세었어요. 이 주에 언급된 '+Object.keys(ed.votes).length+'종 중 네 명이 할 수 있는 게임은 '+old.length+'종, 다섯 명이 할 수 있는 게임은 '+picks.length+'종이에요. 그중 <b>'+newPicks.length+'종</b>은 위 10주 동안 한 번도 5인용으로 상위 다섯 자리에 들지 못했어요.</p>'+source+
 '<div class="discoverList">'+newPicks.map(g=>'<div><strong>'+gameLink(g)+'</strong><span>'+cap(g)+'</span><span><a href="'+d.url+'"'+target+'>AI '+ed.votes[g.id]+'곳 ↗</a></span><p>'+g.desc+'</p></div>').join('')+'</div>'+
 '<div class="chapterMark">03　/　탐험 규칙</div><h2>이번 주에만 통하는 길</h2>'+
 '<p>우주 팀은 Helldivers 2와 Deep Rock Galactic, 섬 팀은 Palworld와 Valheim이에요. 같은 AI가 두 게임을 말하면 각각 한 표로 세요. '+past.week+'에는 우주 '+past.orbit+'표와 섬 '+past.island+'표, '+ed.week+'에는 우주 '+ed.orbit+'표와 섬 '+ed.island+'표였어요. 우주 팀이 더 많으면 궤도 정거장에서, 그 밖에는 바람의 군도에서 출발해요.</p>'+
 '<p>세 번의 행동에서 고른 태그가 맞으면 차례로 1점, 2점, 3점을 받아요. 언급이 많은 ★ 태그가 맞으면 1점 더 받아요. 점수가 같으면 이번 주와 최근 4주 언급 수 순으로 골라요. 모험 순위와 GenRank 공식 순위를 따로 표시해요.</p>'+source+
 '<h2>최근 4주 탐험 도감 · '+games.length+'종</h2><p>이번 주 언급이 없어도 최근 4주에 등장했다면 모험에서 만날 수 있어요. 이름을 눌러 인원과 게임 정보를 확인하세요.</p>'+
 '<div class="atlas">'+games.map(g=>'<div>'+gameLink(g)+'<small>'+g.count+'명</small></div>').join('')+'</div>'+
 (base?'<div class="bookLinks"><a href="'+base+'category/pc/">PC 게임 도감 전체 ›</a><a href="'+base+'question/gaming-pc-best-general-2/">질문별 언급 기록 ›</a></div>':'')+
 '<a class="gold" href="#logo">모험으로 돌아가기 ↑</a></section>';
}