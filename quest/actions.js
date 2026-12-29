// Transition cut-ins use the same pixel sprites as the party. Body, head,
// hands and feet have separate pivots so a swing, step or crouch reads at a glance.
function actionCutIn($,act,actor,tone){
 const stage=$('flash'),canvas=document.createElement('canvas');
 stage.dataset.action=act;
 const w=canvas.width=360,h=canvas.height=Math.round(w*stage.clientHeight/stage.clientWidth);
 const c=canvas.getContext('2d'),s=Math.min(w/64,h/43);
 const back=document.createElement('canvas');
 back.width=w;back.height=h;
 const b=back.getContext('2d');b.imageSmoothingEnabled=false;
 const land=$('land'),scale=Math.max(w/land.width,h/land.height);
 b.drawImage(land,(w-land.width*scale)/2,(h-land.height*scale)/2,land.width*scale,land.height*scale);
 b.fillStyle='#09081b9c';b.fillRect(0,0,w,h);
 const glow=b.createRadialGradient(w/2,h/2,0,w/2,h/2,24*s);
 glow.addColorStop(0,tone+'88');glow.addColorStop(1,tone+'00');b.fillStyle=glow;b.fillRect(0,0,w,h);
 stage.replaceChildren(canvas);
 const ink='#221831',white='#fff9de',gold='#ffcf56',green='#8dfa8b',blue='#76eaff',red='#ff655b',oak='#ac623c';
 const blocks=Array.from($('character'+actor).content.querySelectorAll('rect'),r=>[+r.getAttribute('x')-7,+r.getAttribute('y')-16,+r.getAttribute('width'),r.getAttribute('fill')]);
 const has=str=>str.split(' ').includes(act);
 const clamp=v=>Math.max(0,Math.min(1,v));
 const smooth=v=>{const x=clamp(v);return x*x*(3-2*x)};
 const rect=(x,y,a,d,k)=>{c.fillStyle=k;c.fillRect(x,y,a,d)};
 const line=(x,y,u,v,k,size=1)=>{
  const count=Math.max(1,Math.ceil(Math.hypot(x-u,y-v)));
  for(let i=0;i<=count;i++)rect(Math.round(x+(u-x)*i/count),Math.round(y+(v-y)*i/count),size,size,k);
 };
 const circle=(x,y,r,k)=>{
  for(let j=-r;j<=r;j++){const dx=Math.round(Math.sqrt(r*r-j*j));rect(x-dx,y+j,2*dx+1,1,k)}
 };
 const stamp=(x,y,shape,color=tone)=>{
  const map=patterns[shape],colors={k:ink,w:white,t:color,a:gold,r:red,b:blue,g:green,o:oak};
  map.forEach((row,j)=>[...row].forEach((v,i)=>{if(colors[v])rect(i+x-row.length/2,y+j-map.length/2,1.05,1.05,colors[v])}));
 };
 const patterns={
  heart:['.rr.rr.','rwrrrrr','rrrrrrr','.rrrrr.','..rrr..','...r...'],
  paw:['..g.g..','g.g.g.g','g..g..g','..ggg..','.ggggg.','.gg.gg.'],
  gem:['..www..','.wwbbt.','wwbbttt','.bbttt.','..btt..','...t...'],
  flame:['...r..','..rr.r','.rrarr','rraaar','rawwar','.raar.'],
  leaf:['.....g','..gggg','.ggwgg','ggwgg.','ggg...','g.....'],
  star:['...w...','..www..','..waw..','wwaaaww','..waw..','..www..','...w...'],
  home:['....r....','...rrr...','..rrarr..','.rraaar r.'.replace(' ',''),'rraaaaarr','.wbbwkkw.','.wbbwkkw.','.www wkkw.'.replace(' ','')],
  vial:['..oo..','..wb..','.wwbb.','wbbbbt','wbbttt','.tttt.'],
  meal:['...gg...','.aaaaaa.','gggrrrgg','oooooooo','aaaaaaaa','wwwwwwww'],
  aid:['.wwwww.','wwwrwww','wwrrrww','wwwrwww','.wwwww.'],
  log:['.ooooooo','aoooaaoo','awoooooo','.ooooooo'],
  bag:['..aa..','.oooo.','oaaooo','oaaooo','oaaaa o'.replace(' ',''),'.oooo.'],
  box:['aaaaaaa','aooooaa','aaooaoa','aoaaooa','aoaoaoa','aaaooaa','aaaaaaa'],
  shield:['..www..','wwttttw','wttwttw','wttwttw','.wtttw.','..wtw..','...w...'],
  switch:['.rrrrr.','.rwwwr.','wwwwwww','kkkkkkk'],
  key:['....aaa','....awa','...aaaa','..a....','.aa....','aa.a...'],
  sail:['...w...','...ww..','...www.','...wwww','...o...','aaaaaaa','.ooooo.'],
  bolt:['...aa','..aa.','.aa..','aaaaa','..aa.','.aa..','aa...']
 };
 const strike=has('mine drill forge repair till build bridge wall boat nest');
 const run=has('walk dash slash track sneak stalk escape lantern serve sail');
 const sneaky=has('sneak stalk peek');
 const spell=has('portal morph shrink');
 const lift=has('wood food bag cart crate glass relic torch heal');
 function render(t){
  const q=clamp(t/.66),wave=Math.sin(q*Math.PI),stride=Math.sin(6*Math.PI*q);
  const swing=Math.max(0,1-Math.abs(t-.22)/.105,1-Math.abs(t-.48)/.105);
  const swingDown=smooth((t-.08)/.14)-smooth((t-.22)/.11)+smooth((t-.34)/.14)-smooth((t-.48)/.15);
  const x=run?-14+27*smooth(q):act==='climb'?-7+12*q:strike?-6:lift?-4+6*q:-3;
  const y=act==='climb'?5-14*q:run?-Math.abs(stride)*(sneaky?.5:1.5):spell?-4*wave:lift?2*Math.sin(q*2*Math.PI):0;
  const tilt=run?.21:act==='climb'?-.12*stride:strike?-.13+.4*swingDown:lift?.2*Math.sin(q*2*Math.PI):.11*Math.sin(2*Math.PI*q);
  const scale=act==='shrink'?1-.74*smooth(q):act==='portal'?1-.77*Math.pow(wave,5):1;
  const box=(x,y,bw,bh,k)=>{rect(x-1,y-1,bw+2,bh+2,ink);rect(x,y,bw,bh,k)};
  function spark(px,py,age,color,amount=12){
   if(age<=0||age>.33)return;
   const f=age/.33;
   for(let i=0;i<amount;i++){
    const angle=i*2.4;
    const a=px+Math.cos(angle)*f*(7+i%10),d=py+Math.sin(angle)*f*8-15*f+18*f*f;
    rect(a,d,1.3-f,1.7-f,i%3?color:white);
   }
  }
  c.resetTransform();c.drawImage(back,0,0);
  c.save();c.translate(w*.5,h*.5+7*s);c.scale(s,s);
  // Depth streaks, floor and contact shadow
  for(let j=0;j<30;j++){
   const a=((j*37+q*(run?-100:18)+220)%110)-55;
   rect(a,j*17%38-26,j%4+1,.27,j%3?tone+'65':'#ffffff83');
  }
  rect(-w/s,1,w*2/s,16,'#0c0a20a6');rect(-w/s,.85,w*2/s,.3,tone+'77');
  rect(x-7,0,14,1.3,ink);rect(x-5,1,10,1,ink);
  if(run){
   for(let j=0;j<9;j++){
    const d=(q*2+j/9)%1;
    rect(x-5-17*d,-d*(j%4)-1,1.7-d,1.7-d,act==='sail'?blue:tone);
    if(!sneaky)rect(x-8-20*d,-5-j,3+j%5,.43,white+'ae');
   }
  }
  if(act==='climb'){
   line(3,-30,3,12,oak,2);line(4,-30,4,12,gold);
   for(let j=-28;j<12;j+=5)rect(2,j,4,1,oak);
  }
  if(spell){
   for(let j=0;j<46;j++){
    const angle=q*5+j*.137;
    rect(x+12*Math.cos(angle),-10+13*Math.sin(angle),1,1,j%3?tone:white);
   }
  }
  if(act==='splash'||act==='sail'){
   for(let j=0;j<18;j++)rect(-26+j*3,Math.sin(j+q*13)*1.6,3,2,j%3?blue:white);
   spark(7,-3,t-.19,blue,22);
  }
  if(strike){
   if(has('mine drill forge')){circle(7,-2,4,'#58527b');stamp(8,-4,'gem',act==='forge'?red:'#8b88ff')}
   else if(act==='till')box(4,-2,10,2,oak);
   else if(act==='nest'){rect(3,-2,11,3,oak);stamp(8,-2,'leaf')}
   else if(has('boat repair')){stamp(8,-4,'sail');rect(2,-1,13,2,oak)}
   else if(act==='bridge'){for(let j=0;j<6*q;j++)box(4+3*j,-1,2,2,oak)}
   else if(act==='build'&&t>.47)stamp(8,-4,'home');
   else for(let j=0;j<(t<.22?1:t<.48?2:3);j++)box(4,-2-j*2.6,9,2,j%2?'#7c75a3':'#aca7c3');
  }
  if(act==='switch')stamp(7,t<.22?-2:0,'switch');
  if(act==='cart'){circle(x+9,-1,2,ink);circle(x+15,-1,2,ink);rect(x+6,-5,12,4,oak)}
  // Footfall and head rotation are independent of the hands holding the tools.
  c.save();c.translate(x,y);c.rotate(tilt);c.scale(scale,scale*(sneaky?.73:strike?1-.11*swing:1));
  for(const [a,d,l,k] of blocks){
   const leg=d>=-2&&(run||act==='climb');
   const phase=a<0?stride:-stride;
   rect(a+(leg?phase*1.9:0),d+(leg?Math.min(0,phase*1.6):0),l+.02,1.02,k);
  }
  c.restore();
  function hand(a,d){
   line(x+3*scale,y-4*scale,a,d,ink,2);
   line(x+3*scale,y-4*scale,a,d,white);
   circle(a,d,2,ink);circle(a,d,1,white);
  }
  if(strike){
   const drill=act==='drill';
   const angle=drill?1.53+Math.sin(88*q)*.08:-.62+swingDown*2.12;
   const ax=x+5+2*swingDown,ay=-6+1.7*swingDown;
   c.save();c.translate(ax,ay);c.rotate(angle);
   box(-.75,-9,1.5,12,oak);
   if(act==='mine'){rect(-4,-9,9,2,blue);rect(-3,-10,7,1,white);rect(-5,-8,2,3,blue);rect(4,-8,2,3,blue)}
   else if(drill){box(-2,-6,4,6,gold);rect(-1,-11,2,5,white)}
   else if(act==='till'){box(-1,-10,5,2,'#d4d6e5')}
   else{box(-3,-10,7,4,act==='forge'?red:'#aeb9cf');rect(-3,-10,7,1,white)}
   c.restore();hand(ax,ay);
   for(const when of [.22,.48])spark(8,-5,t-when,act==='mine'?blue:gold,18);
   if(drill)spark(8,-4,t-.34,blue);
  }else if(run){
   const ax=x+5+stride*2,ay=y-5+stride*1.2;
   hand(ax,ay);
   if(has('dash slash')){
    const turn=act==='slash'?-.3+smooth((t-.11)/.18)*2.25:1.08;
    c.save();c.translate(ax,ay);c.rotate(turn);box(-1,-13,2,11,white);rect(0,-12,1,10,blue);rect(-3,-2,7,1,gold);c.restore();
    if(act==='slash'&&t>.2&&t<.46)for(let j=0;j<20;j++)rect(x+8+Math.sin(.15*j)*11,-17+j,.7+Math.sin(.15*j),1.5,white);
    spark(ax+8,-6,t-.24,gold);
   }else if(act==='lantern'){circle(ax+2,ay-3,6,'#ffcd4b50');box(ax,ay-5,4,5,gold)}
   else if(act==='serve')stamp(ax+3,ay-3,'meal');
   else if(act==='track')stamp(x+11,-11-wave*3,'paw');
   else if(act==='escape')stamp(ax+3,-5,'bag');
   else if(act==='sail')stamp(ax+4,-5,'sail');
   else if(act==='walk')stamp(17,-6,'home');
   else if(sneaky){rect(x+6,-14,6,1,white);rect(x+9,-16,4,1,white)}
  }else if(lift){
   const up=smooth((t-.09)/.3);
   const item={wood:'log',food:'meal',bag:'bag',cart:'box',crate:'box',glass:'vial',relic:'star',torch:'flame',heal:'aid'}[act];
   const ax=x+8-6*up,ay=-3-18*up+Math.sin(q*7);
   hand(ax-2,ay+3);stamp(ax,ay,item);spark(ax,ay,t-.39,act==='glass'?blue:gold);
  }else if(has('pet rescue')){
   const ax=14-6*wave;circle(ax,-3,3,ink);circle(ax,-3,2,gold);rect(ax+1,-4,1,1,ink);rect(ax+2,-3,2,1,red);
   hand(ax-1,-7+stride);stamp(ax,-11-wave*3,'heart');
  }else if(has('grow sow harvest')){
   hand(x+7,-6+stride*2);
   for(let j=0;j<3;j++){
    const u=smooth((q-j*.19)*2.2),px=6+j*5;
    if(act==='sow'&&u<.8){rect(px,-10+u*11,1.5,2,gold);continue}
    rect(px,-7*u,1,7*u,green);if(u>.4)stamp(px,-7*u,'leaf');
    if(u>.8)circle(px,-9-(act==='harvest'?6*wave:0),2,act==='harvest'?red:gold);
   }
  }else if(has('feast cook')){
   hand(4,-6+stride);box(5,-4,11,4,'#61678b');rect(4,-5,13,2,white);
   stamp(10,-7-9*Math.abs(stride),'meal');spark(10,-5,t-.23,gold);
  }else if(act==='fire'){
   stamp(9,-2,'log');c.save();c.translate(9,-5);c.scale(1.5,1.4+wave);stamp(0,-1,'flame');c.restore();spark(9,-6,t-.28,gold);hand(5,-6);
  }else if(has('gear unlock wrench code switch')){
   hand(6,-7+3*swing);
   if(act==='code'){
    box(6,-14,12,9,'#32445f');for(let j=0;j<4;j++)rect(7+j*3,-10,2,3,q>(j+1)/6?green:ink);
   }else if(act!=='switch'){
    c.save();c.translate(10,-9);c.rotate(q*5);
    if(act==='unlock')stamp(0,0,'key');else{
     for(let j=0;j<8;j++){rect(-1,-6,2,3,gold);c.rotate(Math.PI*.25)}
     circle(0,0,4,oak);circle(0,0,2,white);
    }c.restore();
   }
   spark(9,-9,t-.44,green);
  }else if(act==='climb'){hand(3,y-10+stride*4);spark(3,y-4,t-.32,white)}
  else if(spell){stamp(x+10,-11+stride*4,act==='portal'?'bolt':'star');spark(x,-11,t-.3,tone,24)}
  else if(has('radio radar')){
   box(3,-10,4,7,'#566389');rect(6,-15,1,6,ink);rect(4,-9,2,2,green);hand(4,-5);
   for(let j=0;j<3;j++){const r=2+((q*12+j*4)%12);for(let a=-1.3;a<.5;a+=.08)rect(7+Math.cos(a)*r,-14+Math.sin(a)*r,.85,.85,j%2?white:tone)}
  }else if(act==='map'){
   box(1,-12,13,10,'#ffdf95');line(3,-5,9,-9,oak);stamp(10,-9,'star');hand(1,-4);
  }else{
   const ax=6+3*Math.sin(q*4),ay=-11+3*Math.sin(q*6);
   if(has('peek scan splash')){
    const angle=Math.sin(q*6)*.55;
    for(let j=0;j<22;j++)rect(ax+j,ay+j*angle-j*.4,1.1,1+j*.8,'#ffeda864');
    box(ax-3,ay-1,4,3,'#a5b5da');rect(ax+1,ay-1,1,3,white);hand(ax-2,ay+1);
    if(act==='scan')stamp(17,-7,'gem');
   }else{
    line(ax-3,ay+3,ax-7,ay+7,oak,2);circle(ax,ay,5,ink);circle(ax,ay,4,blue);circle(ax,ay,3,'#4093b2');rect(ax-2,ay-2,2,2,white);hand(ax-6,ay+7);
    if(q>.48)stamp(13,-15,'star');
   }
  }
  c.restore();
  // Wipe in with stepped strips, then expose the new landscape underneath.
  for(let j=0;j<24;j++){
   const delay=(j%4)*.014+Math.abs(j-12)*.002;
   const shown=smooth((t-delay)/.12)-smooth((t-.69-delay)/.16);
   const cut=Math.ceil(h*(1-shown));
   if(cut>0)c.clearRect(j*15,j%2?0:h-cut,15,cut);
  }
 }
 return render;
}
