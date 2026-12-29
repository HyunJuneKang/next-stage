// Short, locally synthesized sound effects. Times in seconds from the selected action.
function actionAudio(){
 let ctx,output,enabled=true;
 const clips=new Map();
 try{enabled=localStorage.getItem('nextStageSfx')!=='off'}catch{}
 function set(on){
  enabled=on;
  if(output)output.gain.setTargetAtTime(on?1:0,ctx.currentTime,.007);
  try{localStorage.setItem('nextStageSfx',on?'on':'off')}catch{}
 }
 function make(id){
  const rate=24000,buffer=ctx.createBuffer(1,Math.floor(.91*rate),rate),samples=buffer.getChannelData(0);
  let seed=47;
  function layer(start,length,from,to,level,shape='sine',attack=.005){
   const offset=Math.round(start*rate),frames=Math.round(length*rate);
   let phase=0,low=0,prev=0;
   for(let j=0;j<frames&&offset+j<samples.length;j++){
    const u=j/frames,f=from*(to/from)**u;
    phase+=f/rate;
    let sample;
    if(shape==='noise'){
     seed=seed*16807%2147483647;
     const r=seed/1073741824-1;
     low+=Math.min(.98,f*5/rate)*(r-low);
     sample=(low-prev)*2.5;prev+=.035*(low-prev);
    }else if(shape==='pulse')sample=phase%1>.5?1:-1;
    else if(shape==='tri')sample=1-4*Math.abs(phase%1-.5);
    else sample=Math.sin(phase*2*Math.PI);
    const env=Math.min(1,j/(attack*rate))*(1-u)**2;
    samples[offset+j]+=sample*level*env;
   }
  }
  const air=(t,l,f,g,v)=>layer(t,l,f,g,v,'noise',l*.23);
  const hit=(t,f=230,v=.25)=>{layer(t,.145,f,58,v,'tri');layer(t,.064,3100,340,v*.59,'noise',.001)};
  const ring=(t,f,v=.14)=>{layer(t,.31,f,f*.992,v);layer(t,.16,f*2.62,f*2.6,v*.31)};
  const click=(t,f)=>{layer(t,.056,f,f*.54,.13,'pulse',.001);layer(t,.075,4700,1700,.063,'noise')};
  const steps=(f,v)=>[.07,.23,.38,.52].forEach((t,i)=>hit(t,i%2?f*.79:f,v));
  const wind=()=>air(.06,.61,410,3500,.11);
  const splash=()=>{air(.02,.62,3700,660,.16);for(let j=0;j<6;j++)layer(.14+j*.058,.109,440+j*87,900+j*100,.083)};
  const crackle=()=>{air(.01,.72,650,1700,.13);for(let j=0;j<11;j++)layer(.07+j*.051,.03,1340+j*177,400,.097,'noise',.001)};
  const magic=(f,g)=>{layer(.015,.59,f,g,.17,'tri',.073);layer(.093,.56,f*1.024,g*.99,.1);air(.14,.55,220,3800,.085)};
  switch(id){
   case 'dash':wind();steps(330,.17);hit(.46,125,.29);break;
   case 'slash':air(0,.26,5300,430,.22);hit(.23,180);ring(.25,1088);air(.36,.32,3800,200,.14);break;
   case 'scan':layer(.02,.36,280,1740,.105,'tri');ring(.31,1234);ring(.46,1234,.073);break;
   case 'walk':steps(305,.22);air(.05,.44,620,200,.08);break;
   case 'track':steps(530,.11);layer(.08,.18,830,1340,.118);layer(.26,.21,1220,640,.1);break;
   case 'splash':splash();break;
   case 'lantern':steps(270,.11);click(.1,500);ring(.22,928);break;
   case 'radio':air(.01,.29,4600,3100,.16);[.105,.32,.42].forEach(t=>layer(t,.078,1170,1170,.078,'pulse'));break;
   case 'wall':hit(.22,153);hit(.48,101);air(.45,.32,610,180,.18);break;
   case 'sneak':case 'stalk':air(.03,.5,750,280,.14);hit(.14,140,.15);hit(.45,115,.12);if(id==='stalk')layer(.3,.3,230,97,.15);break;
   case 'rescue':case 'pet':layer(.105,.21,430,825,.2);layer(.295,.22,793,562,.135);if(id==='rescue')wind();else ring(.48,1110,.08);break;
   case 'nest':air(.01,.48,4800,430,.13);hit(.22,820,.18);hit(.48,1030,.18);break;
   case 'peek':layer(.01,.73,182,62,.18,'tri');air(.14,.55,336,3300,.11);click(.41,280);break;
   case 'mine':case 'forge':case 'repair':{
    const f=id==='mine'?1340:id==='forge'?885:653;
    for(const t of [.22,.48]){air(t-.16,.165,3100,700,.113);hit(t,258);ring(t,f,t>.4?.17:.11)}
    if(id==='mine')ring(.51,2075,.078);break;
   }
   case 'unlock':case 'gear':case 'wrench':{
    const speed=id==='gear'?.065:.103;
    for(let i=0;i<5;i++)click(.024+i*speed,440+i*73);
    hit(.51,270);if(id==='unlock')ring(.53,912);else air(.22,.42,1260,390,.13);break;
   }
   case 'code':[.04,.14,.24,.39].forEach((t,i)=>layer(t,.09,1220-i*100,1200-i*100,.076,'pulse'));ring(.51,1570,.118);break;
   case 'cook':case 'feast':case 'serve':
    if(id==='cook')air(0,.7,4444,3000,.12);else if(id==='serve')steps(440,.15);else air(.08,.55,880,1300,.103);
    hit(.19,590,.14);ring(.26,1800,.09);ring(.47,1274);break;
   case 'till':case 'build':case 'bridge':case 'boat':
    for(const t of [.22,.48]){hit(t,id==='till'?142:380);if(id==='till')air(t,.22,2500,370,.18);else layer(t,.146,id==='bridge'?740:560,410,.13)}
    if(id==='boat')air(.24,.53,637,3220,.084);break;
   case 'wood':case 'crate':case 'bag':case 'cart':case 'food':
    air(.01,.27,3400,580,.11);hit(.23,249);hit(.47,186);
    if(id==='cart')layer(.21,.38,830,580,.09,'tri');
    if(id==='bag')ring(.23,810);if(id==='crate')click(.46,710);if(id==='food')air(.33,.26,3200,750,.1);break;
   case 'torch':case 'fire':crackle();if(id==='torch')wind();else hit(.21,175);break;
   case 'heal':ring(.21,920);magic(430,850);break;
   case 'radar':for(const t of [.04,.25,.39,.48])layer(t,.13,1260,1170,.086,'tri');air(0,.64,1230,4200,.064);break;
   case 'inspect':click(.085,780);air(.03,.27,1920,360,.105);ring(.385,1420);break;
   case 'glass':ring(.1,1830);ring(.27,2180,.089);ring(.49,1849,.1);hit(.45,380,.12);break;
   case 'escape':steps(290,.206);wind();ring(.16,584);break;
   case 'climb':wind();hit(.11,380);hit(.34,293);hit(.55,436);break;
   case 'drill':for(let j=0;j<13;j++)hit(.08+.036*j,291+j*7,.1);layer(.05,.6,83,136,.107,'pulse');break;
   case 'switch':click(.22,485);hit(.24,140);layer(.27,.32,175,915,.117,'tri');break;
   case 'morph':magic(220,1540);click(.36,620);break;
   case 'portal':magic(1240,84);layer(.31,.47,90,950,.21);break;
   case 'shrink':magic(470,2670);break;
   case 'sow':case 'grow':case 'harvest':
    air(.06,.54,2550,570,.13);[.18,.31,.46].forEach((t,i)=>layer(t,.134,294+i*39,660+i*66,.159));
    if(id==='grow')ring(.49,1630,.113);if(id==='harvest')hit(.46,360);break;
   case 'map':air(0,.3,2600,4370,.141);air(.21,.29,1600,680,.17);click(.49,1210);break;
   case 'relic':ring(.2,1050);ring(.27,1645,.089);air(0,.45,119,1630,.115);break;
   case 'sail':splash();wind();hit(.16,180,.16);break;
   case 'report':case 'share':case 'compare':
    click(0,620);if(id==='share')layer(.05,.17,460,1050,.1);else if(id==='compare')click(.1,820);else ring(.06,1200,.09);break;
   default: throw Error('Missing effect for '+id);
  }
  for(let j=0;j<samples.length;j++)samples[j]=.76*Math.tanh(samples[j]);
  return buffer;
 }
 function play(id){
  if(!enabled)return;
  try{
   ctx=ctx||new AudioContext();
   if(!output){output=ctx.createGain();output.connect(ctx.destination)}
   if(ctx.state==='suspended')ctx.resume().catch(()=>{});
   if(!clips.has(id))clips.set(id,make(id));
   const source=ctx.createBufferSource();
   source.buffer=clips.get(id);source.connect(output);source.start();
   source.onended=()=>source.disconnect();
  }catch(e){console.warn('Sound unavailable',e)}
 }
 return {play,set,get on(){return enabled}};
}
