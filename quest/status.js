// Start the clock before the game payload is parsed. Keep the plain HTML fieldbook usable.
const serviceState=(()=>{
 const region=document.getElementById('health');
 const copy={
  loading:'시작이 4초 넘게 걸리고 있어요. 아래 도감을 먼저 읽어 보세요.',
  broken:'게임을 시작하지 못했어요. 아래 도감에서 게임을 고를 수 있어요.',
  empty:'GenRank의 새 응답에 확인 가능한 게임이 부족해요.',
  slow:'GenRank 응답 시간이 초과됐어요.',
  failed:'GenRank API 갱신에 실패했어요.',
  stale:'새 측정 자료를 기다리고 있어요.'
 };
 function announce(kind,date){
  region.hidden=!kind;region.dataset.state=kind||'';
  if(!kind)return;
  region.textContent=copy[kind]+(date?' '+date+'까지의 기록으로 플레이할 수 있어요. ':' ');
  for(const text of ['다시 열기','닫기']){
   const b=document.createElement('button');b.textContent=text;
   b.onclick=()=>text==='닫기'?region.hidden=true:location.reload();
   region.append(b);
  }
 }
 const timer=setTimeout(()=>announce('loading'),4000);
 function broken(){
  if(!document.body.dataset.ready){clearTimeout(timer);announce('broken')}
 }
 window.addEventListener('error',broken);
 return d=>{
  clearTimeout(timer);window.removeEventListener('error',broken);
  const date=d.dates[9],old=Date.now()-Date.parse(date)>10*86400000;
  const kind=d.syncFailed?(['empty','slow'].includes(d.syncIssue)?d.syncIssue:'failed'):old?'stale':'';
  announce(kind,date);
  if(kind)for(const b of document.querySelectorAll('[data-week]'))b.firstChild.textContent=b.dataset.week==='8'?'이전 기록 ':'최근 기록 ';
 };
})();