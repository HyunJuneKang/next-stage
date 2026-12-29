// Hand-built low-resolution landscapes, drawn locally without external artwork.
function panorama(canvas,lowMotion,thumbnail=false){
 const ctx=canvas.getContext('2d',{alpha:false}),base=document.createElement('canvas');
 let c=base.getContext('2d'),w,h=216,world='',seed=7,pal,stars=[],sparks=[],falls=[],locked=0;
 const rand=()=>{seed=seed*16807%2147483647;return seed/2147483647};
 const ri=(n)=>Math.floor(rand()*n);
 const rect=(x,y,a,b,col)=>{c.fillStyle=col;c.fillRect(Math.round(x),Math.round(y),Math.ceil(a),Math.ceil(b))};
 const oval=(x,y,a,b,col)=>{for(let k=-b;k<=b;k++){let l=Math.round(a*Math.sqrt(1-(k/b)**2));rect(x-l,y+k,l*2+1,1,col)}};
 const disc=(x,y,r,col)=>oval(x,y,r,r,col);
 const line=(x,y,u,v,col,s=1)=>{const n=Math.max(1,Math.ceil(Math.max(Math.abs(u-x),Math.abs(v-y))));for(let i=0;i<=n;i++)rect(x+(u-x)*i/n,y+(v-y)*i/n,s,s,col)};
 const tri=(x,y,a,b,col)=>{for(let j=0;j<=b;j++)rect(x-a*j/b,y+j,1+2*a*j/b,1,col)};
 const poly=(p,col)=>{let ys=p.map(k=>k[1]);for(let y=Math.min(...ys)|0;y<=Math.max(...ys);y++){
  let xs=[];p.forEach(([x1,y1],i)=>{const [x2,y2]=p[(i+1)%p.length];if((y1<=y&&y2>y)||(y2<=y&&y1>y))xs.push(Math.round(x1+(y-y1)*(x2-x1)/(y2-y1)))});
  xs.sort((a,b)=>a-b);for(let i=1;i<xs.length;i+=2)rect(xs[i-1],y,xs[i]-xs[i-1]+1,1,col);
 }};
 const glow=(x,y,r,col)=>{let g=c.createRadialGradient(x,y,1,x,y,r);g.addColorStop(0,col);g.addColorStop(1,col.slice(0,7)+'00');rect(x-r,y-r,r*2,r*2,g)};
 const themes={
 orbit:'171b43 553568 c35564 ff8760 ffd084 995374 4f355c 211e3c fff3bc',
 island:'123958 1c8299 49c7bc a5e5bb fff7b6 508f8c 276865 123747 fff5a9',
 fire:'2b153e 932d4e f65335 ff9a39 ffd86e bf4142 602642 28152e ffe89f',
 wild:'122f37 235947 89b85b fee081 fff8c4 51904e 256349 112f33 fff4ab',
 cave:'101237 25235d 4241a5 417ad7 7af4e4 364c94 28265e 141336 73fdf4',
 town:'201b4a 50356f be5076 fb966a ffdb89 874268 583459 281e38 ffd775',
 forest:'121932 24385e 3e7e80 88c98c fddc90 34546a 224253 101d32 ffec8e',
 field:'4e385a b34d63 f69859 ffcc6a ffeea3 c87639 835337 352339 fff4b9',
 haunt:'190e28 462549 8e3558 bb4551 ff8876 77304f 442142 180f27 ffd1a6',
 gear:'101933 153961 256a81 3fb092 b1f692 286277 203b51 101a30 8fffe6',
 tower:'20193f 472e77 8155bf d491ec f9c8b2 6e4b91 3b2a6c 1c1339 f9caff',
 sea:'13204c 254880 1f8bad 86dfd3 ecdcb7 327296 234873 131c42 ffe7a0',
 sky:'223055 5272b6 71b8df ffcebe fff5d5 688ec7 4c5a9b 242847 fffff5',
 storm:'191332 2c2557 604585 cd6380 feb85c 7f496f 452859 201836 ffb853'
 };
 function build(){
  seed=Object.keys(themes).indexOf(world)*9307+231;stars=[];sparks=[];falls=[];
  c=base.getContext('2d');pal=themes[world].split(' ').map(s=>'#'+s);
  const [d,sky,mid,low,haze,far,back,near,light]=pal;
  const g=c.createLinearGradient(0,0,0,154);
  [d,sky,mid,low,haze].forEach((col,i)=>g.addColorStop([0,.33,.62,.82,1][i],col));
  rect(0,0,w,h,g);
  const orbit=world==='orbit',space=orbit||world==='storm',lava=world==='fire',island=world==='island',cave=world==='cave',haunt=world==='haunt',gear=world==='gear',water=['island','sea','town','field','wild'].includes(world);
  const x0=Math.round(w*(w<340?.74:.70)),y0=w<340?65:70;
  for(let i=0;i<w*.56;i++){
   let x=ri(w),y=ri(113);
   rect(x,y,1,1,rand()<.5?'#ffffff83':'#f1d5ff55');
   if(i%12===0) stars.push([x,y,ri(91)]);
  }
  const cloud=(x,y,l,col,bright)=>{
   for(let i=0;i<l/3;i++){
    let a=ri(l),height=Math.max(1,Math.floor((1-Math.abs(a/l-.5)*2)*ri(14)));
    rect(x+a,y-height,ri(25)+3,height+1,col);
    if(bright&&i%2===0)rect(x+a,y+1,ri(21)+1,1,bright);
   }
  };
  const mountain=(top,size,col,rough=4)=>{
   let n=0;for(let x=0;x<w;x++){n=n*.9+(rand()-.5)*rough;
   let y=Math.round(top+size*(Math.sin(x*.028+size)+Math.sin(x*.07+top)*.48+Math.sin(.17*x)*.18)+n);rect(x,y,1,h-y,col)}
  };
  const pine=(x,y,z,col)=>{
   rect(x-1,y-z,2,z,col);
   for(let i=0;i<4;i++)tri(x,y-z+i*z*.165,(.094+.034*i)*z,Math.ceil(z*.34),col);
  };
  const tree=(x,y,z,col,hi)=>{
   line(x,y,x-1,y-z*.76,col,3);
   for(let i=0;i<6;i++){
    let a=x+ri(z*.55)-z*.28,b=y-z*(.61+rand()*.34);
    line(x,y-z*.32,a,b,col,2);oval(a,b,Math.ceil(z*.22),Math.ceil(z*.16),col);
    if(hi)for(let j=0;j<8;j++)rect(a+ri(z*.31)-z*.14,b-z*.16+ri(3),ri(6)+1,2,hi);
   }
  };
  const sail=(x,y,z)=>{
   line(x,y-z,x,y+4,near,2);poly([[x+3,y-z+3],[x+z*.55,y-3],[x+3,y-2]],light);poly([[x-2,y-z*.8],[x-2,y-4],[x-z*.34,y-6]],low);poly([[x-z*.56,y],[x+z*.65,y],[x+z*.45,y+6],[x-z*.34,y+6]],near);
  };
  function ring(cx,cy,r,front){
   for(let i=0;i<=390;i++){
    const a=Math.PI*(i/390+(front?0:1)),u=Math.cos(a),v=Math.sin(a);
    for(let k=0;k<8;k++){
     let t=(r*1.95+k-5)*u;
     if(k!==5)rect(cx+t,cy-t*.34+v*r*.27+k*.48,1,1,[light,'#ffc083',low,'#ec765b',light,low,low,'#ffa77a'][k]);
    }
   }
  }
  if(!cave&&!gear){
   const r=orbit?39:haunt?29:island?23:world==='sky'?35:19;
   glow(x0,y0,94,haze+'5f');
   if(orbit)ring(x0,y0,r,false);
   disc(x0,y0,r+1,light);
   disc(x0,y0,r,orbit?'#ffbf84':light);
   if(orbit){
    for(let j=-r;j<=r;j++){
     const dx=Math.floor(Math.sqrt(r*r-j*j));
     const offset=Math.round(.5*dx+j*.7+10);
     rect(x0-dx,y0+j,Math.min(2*dx+1,Math.max(0,dx+offset)),1,j<0?'#f58061':'#da555d');
     if(j>0)rect(x0-dx,y0+j,Math.min(dx+1,Math.floor(j*.6)),1,'#bc485e');
    }
    for(let i=0;i<45;i++){
     let a=ri(36)-23,b=ri(44)-23;
     if(a*a+b*b<640)line(x0+a,y0+b,x0+a+ri(10),y0+b-2,'#f69b714a',1);
    }
    ring(x0,y0,r,true);disc(x0+71,24,5,'#ffe1a3');disc(x0+69,23,4,'#c0586b');
   }else if(haunt)disc(x0,y0,25,'#ff7370');
   for(let i=0;i<w/26;i++){const y=62+ri(72);cloud(ri(w)-45,y,12+ri(60),i%2===0?haze+'25':sky+'30',light+'41')}
   for(let i=0;i<54;i++)rect(ri(w),ri(65)+84,ri(41)+1,1,haze+'4c');
  }
  mountain(135,11,far);mountain(149,13,back);
  if(water||lava){
   const ocean=c.createLinearGradient(0,149,0,191);ocean.addColorStop(0,lava?'#ffae34':mid);ocean.addColorStop(1,lava?'#bf3342':back);
   rect(0,149,w,54,ocean);
   for(let i=0;i<380;i++)rect(ri(w),149+ri(36),2+ri(13),1,rand()<.5?light+'52':near+'3c');
   for(let i=0;i<68;i++)rect(x0+ri(70)-42,149+ri(34),ri(19)+2,1,light+'87');
  }
  if(space||haunt||world==='town'||gear||world==='tower'){
   for(let x=0;x<w;x+=4+ri(8)){
    let z=5+ri(23),y=149-z;
    rect(x,y,7,haunt?77:z,back);rect(x+2,y-5,1,6,back);
    for(let j=y+2;j<147;j+=4)if(rand()<.42)rect(x+1,j,3,1,low);
   }
  }
  if(space||gear){
   for(let x=0;x<w;x+=47){
    const y=136+ri(19);
    rect(x,y,49,4,near);rect(x,y,49,1,mid);
    for(let i=0;i<3;i++){line(x+i*16,y+4,x+8+i*16,y+12,near);line(x+8+i*16,y+12,x+15+i*16,y+4,near)}
    rect(x,y,4,56,near);
   }
   function spire(x,y,s){
    const box=(a,b,width,height,col)=>rect(x+a*s,y+b*s,width*s,height*s,col);
    box(-8,25,16,95,near);box(-12,48,24,29,near);box(-4,13,8,24,near);
    box(-1,0,2,26,near);box(-5,7,1,19,near);box(3,4,1,18,near);
    box(-12,20,24,8,near);box(-10,23,17,2,low);box(-2,0,3,2,light);
    for(let i=0;i<10;i++){box(-7,32+7*i,4,2,back);box(4,32+7*i,2,4,i%3?sky:light)}
    for(let j of [-1,1])line(x+j*7*s,y+32*s,x+j*23*s,y+89*s,near,2);
    stars.push([x,y,0]);
   }
   spire(w*.49,80,.82);spire(w*.30,99,.58);spire(w*.88,69,1.04);
   for(let i=0;i<10;i++){const x=ri(w);rect(x,157+ri(13),ri(18)+8,30,near)}
   for(let x of [7,w-14]){
    rect(x-8,0,17,200,near);rect(x-6,0,2,200,back);
    let dir=x>50?-1:1;
    for(let y=0;y<172;y+=24){rect(x-9,y,20,4,d);rect(x-4,y+4,6,1,mid);line(x,y+4,x+dir*16,y+20,near,3);rect(x+dir*16,y+14,3,20,near)}
    line(x,5,x+dir*74,-2,near,8);
    for(let k=0;k<2;k++)for(let i=0;i<87;i++)rect(x+dir*i,12+Math.sin(i/88*Math.PI)*(16+k*10)-i*.27,1,2,near);
   }
  }
  if(island||world==='wild'||world==='sky'){
   function isle(x,y,size){
    for(let j=-size;j<=size;j++){
     const v=(1-Math.abs(j)/(size+1));const depth=Math.round(size*(.27+rand()*.34)*v)+4;
     rect(x+j,y,1,depth,back);rect(x+j,y,1,depth*.64,far);
     rect(x+j,y-ri(4),1,5,near);rect(x+j,y-ri(4)-2,1,3,'#bad96c');
    }
    if(size>=22){tree(x-3,y-4,Math.ceil(size*.98),near,'#79c36c');tree(x+size*.49,y-4,16,back,'#a3da70')}
    if(size>18){const a=x-size*.55;rect(a,y-2,5,149-y,'#86eff1ac');rect(a,y,2,148-y,'#d4fff6cf');falls.push([a,y,148-y])}
   }
   if(world==='sky'){
    for(let x=0;x<w;x+=22)cloud(x,145+ri(17),74,'#e2ecff','#ffe6c9');
    poly([[w*.4,166],[w*.68,27],[w*.92,170]],'#4d5291');
    poly([[w*.68,27],[w*.77,89],[w*.71,72],[w*.69,82],[w*.66,59],[w*.60,82]],'#fff2db');
    line(w*.68,27,w*.68,13,near);rect(w*.68,13,13,6,'#f5634f');
   }else{
    isle(w*.63,112,33);isle(w*.87,91,21);isle(w*.45,75,15);
    if(island)sail(w*.8,159,30);
   }
  }
  if(world==='sea'){sail(w*.7,157,68);sail(w*.87,150,27);for(let x=0;x<w;x+=8)rect(x,171+4*Math.sin(x/17),10,1,'#92ffe9')}
  if(lava){
   const mx=w*.69;
   poly([[mx-99,148],[mx-19,74],[mx+14,74],[mx+106,148]],near);
   for(let i=0;i<24;i++)disc(mx+ri(39)-20+Math.sin(i)*4,67-ri(58),6+ri(13),d+'70');
   for(let i=0;i<14;i++){let x=ri(30)-15;for(let y=74;y<144;y++){x+=Math.sign(x)*rand()+ri(3)-1;rect(mx+x,y,2,1,i%2?'#ff6b22':'#ffc44c')}}
   glow(mx,74,43,'#ff9928c6');
  }
  if(cave||gear){
   for(let i=0;i<85;i++)tri(ri(w),0,2+ri(8),18+ri(38),back);
   for(let x=0;x<w;x+=5){const length=13+ri(38);rect(x,0,5,length,near);rect(x,0,1,length+ri(12),near)}
   for(let j=0;j<3;j++)for(let x=0;x<w;x+=11){
    const length=23+ri(48)+j*9,y=177;const color=[far,back,near][j];
    if(rand()<.34)poly([[x,y],[x-4,y-length],[x+2,y-length-8],[x+9,y-length],[x+14,y]],color);
   }
   if(cave){
    for(let i=0;i<13;i++){
     const x=x0+ri(98)-49,y=151+ri(20),z=22+ri(70),e=x+ri(24)-12;
     poly([[x-9,y],[e-5,y-z],[e,y-z-10],[e+8,y-z+4],[x+9,y]],'#2595ba');
     poly([[x-9,y],[e-5,y-z],[e,y-z-10],[x,y]],'#61f9e6');
     line(e,y-z-10,e+7,y-z+3,'#efffff',2);
    }
    glow(x0,104,88,'#72fbe465');
   }else{
    for(let [x,y,r] of [[x0,95,37],[x0+51,131,17],[x0-52,59,16]]){
     for(let i=0;i<16;i++)rect(x+Math.sin(i*.3927)*r-4,y+Math.cos(i*.3927)*r-4,8,8,light);
     disc(x,y,r,light);disc(x,y,r-5,near);disc(x,y,r-9,back);disc(x,y,6,light);line(x,y-r+5,x,y+r-5,light);line(x-r+5,y,x+r-5,y,light);
    }
   }
  }
  if(haunt||world==='tower'||world==='town'||world==='field'){
   function house(x,y,r,z){
    rect(x-r,y-z,r*2,z,near);tri(x,y-z-r*.6,r+4,Math.ceil(r*.6),back);rect(x-r-3,y-z,2*r+6,2,d);
    rect(x+r*.53,y-z-r*.55,4,12,near);
    for(let i=-r+3;i<r-4;i+=8)for(let j=6;j<z-3;j+=11)rect(x+i,y-z+j,4,6,rand()>.44?light:sky);
    rect(x-4,y-13,8,13,d);
   }
   if(haunt||world==='tower'){
    house(x0,176,42,68);house(x0-32,174,13,94);house(x0+32,174,13,94);
    if(haunt){rect(x0-2,83,4,16,'#ff4636');rect(x0-8,89,16,4,'#ff4636');glow(x0,95,24,'#ff3e5588')}
    else{house(x0,147,11,100);glow(x0,35,23,light+'98')}
   }else{
    for(let x=26;x<w-6;x+=49)house(x,166,16+ri(9),20+ri(20));
    if(world==='town')for(let x=0;x<w;x++){let y=53+Math.sin(x*.039)*14;rect(x,y,1,1,d);if(x%15===0){rect(x-2,y,5,7,light);glow(x,y,14,'#ffd22688')}}
    else for(let x=0;x<w;x+=2)rect(x,163+ri(9),2,16,'#eda63b');
   }
  }
  if(!space&&!cave&&!gear){
   for(let x=0;x<w;x+=7){
    const edge=Math.min(x,w-x);
    if(edge>w*.15)continue;
    let size=Math.floor((1-edge/(w*.18))*(50+ri(100)))+12;
    if(island||world==='wild'||world==='field')tree(x,189,size,near,back);
    else pine(x,190,size,near);
   }
  }
  // A broken foreground ridge makes the party part of the landscape.
  for(let i=0;i<w;i++){
    const edge=Math.abs(i-w/2)/(w/2);
    const y=Math.round(181-(edge>.6?(edge-.6)*31:0)+ri(3));
    rect(i,y,1,216-y,'#100f21');rect(i,y,1,2,near);
    if(rand()<.75)rect(i,y,1,1,mid);
    if(!space&&rand()<.42)line(i,y,i+ri(5)-2,y-ri(8),near);
  }
  for(let i=0;i<w*.58;i++)rect(ri(w),184+ri(32),1+ri(7),1,back+'69');
  if(space){rect(0,180,w,4,near);rect(0,180,w,1,low);for(let x=0;x<w;x+=21){rect(x,181,8,1,light);line(x,187,x+8,195,back,2)}}
  for(let i=0;i<57;i++)sparks.push([ri(w),ri(135),ri(500)]);
 }
 function draw(time){
  if(!world)return;
  ctx.drawImage(base,0,0);c=ctx;
  const t=lowMotion?0:time/1000,bright=pal[8],space=world==='orbit'||world==='storm';
  for(let [x,y,s] of stars){
   if(Math.sin(t*1.9+s)>.52){rect(x-1,y,3,1,bright);rect(x,y-1,1,3,bright)}
  }
  for(let [x,y,z] of falls)for(let j=0;j<6;j++)rect(x+j%5,y+((t*32+j*17)%z),1,4,'#efffffaa');
  if(space){
   for(let k=0;k<3;k++){
    const x=w-((t*15+k*39+57)%(w+58)),y=42+k*12+Math.sin(t*.7+k)*3;
    rect(x+10,y,45,1,'#ffe9ad60');rect(x+8,y,16,1,bright);
    poly([[x,y],[x+9,y-3],[x+7,y],[x+11,y+1],[x+2,y+1]],pal[7]);
   }
  }else if(world==='island'||world==='sea'||world==='sky'){
   for(let i=0;i<6;i++){
    const x=(w*.46+t*6+i*12)%w,y=52+i*4+Math.sin(i)*10;
    for(let a of [-1,1])line(x,y,x+a*3,y-2*Math.cos(t*3+i),pal[7]);
   }
  }
  if(world==='storm'&&Math.sin(t*2.4)>.8){let x=w*.72;for(let y=0;y<145;y+=10){let b=x+Math.sin(y)*12;line(x,y,b,y+10,'#ffed96',2);x=b}}
  for(let [x,y,s] of sparks){
   if(world==='haunt')line(x,(y+t*92+s)%193,x-2,(y+t*92+s)%193+7,'#ffc1d266');
   else{
    let u=x+Math.cos(t+s)*3,v=193-(y+t*(5+s%9))%127;
    if(Math.sin(t*1.8+s)>-.12)rect(u,v,1,s%9?1:2,bright+(s%3?'ae':'ff'));
   }
  }
 }
 function update(name){
  let width=thumbnail?462:Math.min(850,Math.max(212,Math.round(216*canvas.clientWidth/(canvas.clientHeight||300))));
  if(world===name&&width===w)return;
  w=width;world=name;base.width=canvas.width=w;base.height=canvas.height=h;
  build();draw(performance.now());
  if(thumbnail)return;
  // Carry the landscape behind the menu without running a second animation loop.
  const horizon=document.getElementById('horizon');
  horizon.width=w;horizon.height=h;
  horizon.getContext('2d').drawImage(base,0,0);
  ['night','dusk','sky','sunset','haze','ridge','hill','earth','spark'].forEach((name,i)=>{
    document.body.style.setProperty('--'+name,pal[i]);
  });
  document.querySelector('meta[name="theme-color"]').content=pal[0];
 }
 let last=0;
 function loop(t){if(t-last>=42){last=t;draw(t)}requestAnimationFrame(loop)}
 if(!lowMotion)requestAnimationFrame(loop);
 if(!thumbnail)new ResizeObserver(()=>{if(world)update(world)}).observe(canvas);
 return update;
}
