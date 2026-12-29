// Browser QA. Run after building the static edition. Screenshots use the game's offline artwork.
const {chromium}=require('playwright'),{pathToFileURL}=require('node:url'),fs=require('fs'),assert=require('node:assert/strict');
const devices=[[320,568],[360,740],[375,667],[390,844],[412,915],[430,932],[768,1024],[1366,768]];
const target=process.env.LIVE||pathToFileURL('dist/index.html').href;
const out=process.env.PROOF||'.cache/proof';fs.mkdirSync(out,{recursive:true});
(async()=>{
 const b=await chromium.launch({channel:process.env.CHANNEL||'chrome'});
 const errors=[],seen=[];
 try{
 const p=await b.newPage({reducedMotion:'reduce',hasTouch:true});
 p.setDefaultTimeout(4500);p.on('pageerror',e=>errors.push(e.message));
 if(!process.env.LIVE)await p.route('https://**',r=>r.abort());
 for(const [width,height] of devices){
  await p.setViewportSize({width,height});
  await p.goto('about:blank');await p.goto(target,{waitUntil:'domcontentloaded',timeout:20000});
  await p.waitForSelector('[data-ready]');
  await p.evaluate(()=>localStorage.removeItem('next-stage:discoveries:v1'));
  await p.reload({waitUntil:'domcontentloaded'});
  const tap=sel=>p.locator(sel).first().tap();
  const test=async(name,sel)=>{
   const metrics=await p.evaluate(sel=>({
    overflow:document.documentElement.scrollWidth-innerWidth,
    clipped:[...document.querySelectorAll(sel)].filter(e=>e.offsetWidth&&(e.scrollWidth>e.clientWidth+2||e.getBoundingClientRect().height<43.9)).map(e=>e.id||e.className)
   }),sel);
   if(metrics.overflow||metrics.clipped.length)errors.push([width,name,metrics]);
   seen.push([width,name]);
   if([320,390,1366].includes(width))await p.screenshot({path:out+'/'+width+'-'+name+'.png'});
  };
  const controls='.choice,#crew,#join,#book,#controls button,.weeks button';
  await test('start',controls);
  await tap('#join');assert.equal(await p.locator('#n').innerText(),'5명');
  await test('five',controls);
  await tap('#pastProof');assert.equal(await p.locator('#panel .row').count(),5);await tap('#close');
  await tap('#book');await test('book','.clue,#close');
  await tap(await p.locator('[data-hunt="party-animals"]').count()?'[data-hunt="party-animals"]':'[data-hunt]');
  for(let i=0;i<3;i++)await tap('.guided');
  assert(await p.locator('#book .got').count()>0);
  await test('end',controls+',#buy,#pitch');
  await tap('#pitch');assert.match(await p.locator('#startUrl').inputValue(),/store.steampowered.com/);
  await test('invite','#copy,#close');await tap('#close');
  await tap('#store');await test('list','[data-step],[data-crew]');
  await tap('[data-step="-1"]');assert.equal(await p.locator('#n').innerText(),'4명');
  await tap('#crew');await tap('[data-count="100"]');await test('party',controls);
  await p.locator('#fieldbook').evaluate(e=>e.scrollIntoView());
  await test('archive','.notebook summary');
 }
 console.log(seen.length,'views',errors);assert.deepEqual(errors,[]);
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});