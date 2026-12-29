// Eight original sprites with twelve pixel hats. Instances share the same SVG paths.
function partyCrowd($,reduced){
 const stage=$('vista'),box=$('squad'),speech=$('wisecrack'),jump=$('jump');
 const hats=[
  '',
  '.............. ...ggg..ggg... ....gggggg.... ......gg...... ......gg......',
  '......yy...... .....yyyy..... ....yywwyy.... ....yyyyyy.... ..yyyyyyyyyy..',
  '....pp..pp.... ...pppppppp... ...pppwwppp... ....pp..pp....',
  '.....xxxx..... .....xxxx..... .....rrrr..... ...xxxxxxxx...',
  '......yy...... .....yyyy..... .....yxyyoo... ....yyyyyy.... ...yyyyyyyy...',
  '......oo...... .....oooo..... .....wwww..... ....oooooo.... ...oooooooo...',
  '......pp...... .....pppp..... ....pppppp.... ...pppppppp... ..wwwwwwwwww..',
  '....wwwww..... ...wwyyyww.... ..wwwyyywwww.. .wwwwwwwwwww..',
  '...cc....cc... ...cc....cc... ..ccc....ccc.. ..ccc....ccc..',
  '....rrrrrr.... ...rrrwwrrr... ...rrrrrrrrrr. ...rr.........',
  '...cc....pp... ....ccccpp.... ......yy...... ......yy......',
  '..y...y...y... ..yy.yyy.yy... ..yyyyyyyyy... ..yypyyyycy... ..yyyyyyyyy...'
 ];
 const colors={y:'#ffcf43',g:'#84ee66',w:'#fffae7',c:'#58ecff',p:'#ff79af',r:'#fe544c',x:'#372346',o:'#ff893a'};
 const art=hats.map((map,j)=>'<g id="hat-'+j+'">'+map.split(' ').map((row,y)=>[...row].map((c,x)=>colors[c]?'<rect x="'+x+'" y="'+y+'" width="1" height="1" fill="'+colors[c]+'"/>':'').join('')).join('')+'</g>');
 for(let i=0;i<8;i++)art.push('<g id="guest-'+i+'">'+$('character'+i).content.querySelector('svg').innerHTML+'</g>');
 document.body.insertAdjacentHTML('beforeend','<svg width="0" height="0" aria-hidden="true" style="position:absolute"><defs>'+art.join('')+'</defs></svg>');
 let count=0,step=0,taps=0,scene='';
 const lines=[
  '마이크 한 명만 켜 봐!',
  '누가 단톡방에 링크 뿌렸어?',
  '맨 뒤에 계신 분도 친구예요?',
  '잠깐, 한 명 화장실 갔대.',
  '방장 누구야? 나가셨다고?',
  '점프 안 한 사람 한 명 봤다.'
 ];
 function joke(){
  if(taps)return lines[(taps-1)%lines.length];
  if(step===3&&count>32)return '우리끼리 리그 열자.';
  if(step===3)return '일단 단체 사진부터!';
  if(scene==='haunt')return '유령이 사람 많다고 갔대.';
  if(scene==='sea')return '배가 자꾸 가라앉는데?';
  if(scene==='town'||scene==='field')return '여기 '+count+'인분이요!';
  if(step===1)return '다 왔지? 하나, 둘… 잠깐.';
  if(step===2)return '엄마, 나 친구 많아.';
  if(count===100)return '잠깐. 나 친구가 100명이나 돼?';
  if(count>=70)return '야, 전세 버스 한 대 더 불러!';
  if(count>=33)return '이거 길드야? 동창회야?';
  if(count>=16)return '친구의 친구까지만 부르랬지!';
  return '한 명만 더 온다며…';
 }
 function arrange(){
  if(count<=8)return;
  const hero=$('hero'),mobile=stage.clientWidth<710;
  const w=stage.clientWidth*.94, floor=stage.clientHeight*.843;
  const room=floor-hero.offsetTop-hero.offsetHeight-(mobile?48:58);
  // Fit the largest readable faces with even rows and a half-step stagger.
  let rows=1,unit=0;
  for(let r=1;r<=Math.min(count,12);r++){
   const cols=Math.ceil(count/r);
   const size=Math.min(w/(cols*1.06+.5),room/(r*1.07+.36),mobile?48:78);
   if(size>unit){rows=r;unit=size}
  }
  unit=Math.max(10,Math.floor(unit));
  const height=Math.ceil(unit*(rows*1.07+.36));
  box.style.height=height+'px';
  box.style.setProperty('--unit',unit+'px');
  let id=0;
  for(let row=0;row<rows;row++){
   const cols=Math.floor(count/rows)+(row<count%rows?1:0);
   for(let col=0;col<cols;col++){
    const el=box.children[id++];
    const shift=rows===1?0:row%2?.23:-.23;
    const x=(col-(cols-1)/2)*1.06+shift;
    el.style.left='calc(50% + '+Math.round((x-.5)*unit)+'px)';
    el.style.bottom=Math.round(row*unit*1.07)+'px';
    el.style.zIndex=rows-row;
    el.style.setProperty('--wave',Math.round(col/cols*580+row*36)+'ms');
    el.style.setProperty('--phase',-Math.round(col/cols*1450+row*381)+'ms');
   }
  }
  speech.style.bottom=Math.ceil(stage.clientHeight-floor+height+12)+'px';
 }
 function show(n,k,artName){
  const big=n>8;
  count=n;step=k;taps=0;scene=artName;
  $('game').classList.toggle('crowded',big);
  $('game').classList.toggle('stadium',n>40);
  box.classList.remove('jumping');
  jump.hidden=speech.hidden=!big;
  speech.textContent=big?joke():'';
  box.removeAttribute('style');
  box.innerHTML=Array.from({length:n},(_,i)=>{
   if(!big)return '<i style="--i:'+i+'">'+$('character'+i).innerHTML+'</i>';
   const type=(i+3*Math.floor(i/8))%8;
   const hat=i<8?0:1+((Math.floor(i/8)-1+type*7)%12);
   return '<i style="--i:'+i+'"><svg aria-hidden="true" shape-rendering="crispEdges" viewBox="0 0 14 20"><use href="#guest-'+type+'" y="4"/><use href="#hat-'+hat+'"/></svg></i>';
  }).join('');
  arrange();
 }
 function wave(){
  if(count<=8)return;
  taps++;speech.textContent=joke();
  if(reduced)return;
  box.classList.remove('jumping');void box.offsetWidth;box.classList.add('jumping');
 }
 box.addEventListener('click',()=>{if(count>8)jump.click()});
 const observer=new ResizeObserver(arrange);
 observer.observe(stage);observer.observe($('hero'));
 return {show,jump:wave};
}
