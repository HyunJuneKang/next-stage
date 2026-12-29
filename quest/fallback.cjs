// Exercise fallback UI in Chromium by serving alternate build flags locally.
const fs=require('node:fs'),assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const html=fs.readFileSync('dist/index.html','utf8');
 const b=await chromium.launch({channel:process.env.CHANNEL||'chrome'});
 try{
  const p=await b.newPage({viewport:{width:320,height:568},reducedMotion:'reduce'});
  let mode='';
  await p.route('**/*',r=>{
   if(r.request().resourceType()!=='document')return r.abort();
   const body=mode==='loading'?html.split('<script>\n\'use strict\';')[0]:
    html.replace(/"syncFailed":(false|true),"syncIssue":"[^"]*"/,'"syncFailed":true,"syncIssue":"'+mode+'"');
   return r.fulfill({contentType:'text/html;charset=utf-8',body});
  });
  for(const state of ['empty','slow','failed','loading']){
   mode=state;
   await p.goto('https://test.invalid/'+state);
   const status=p.locator('#health');
   await status.waitFor({state:'visible',timeout:6500});
   assert.equal(await status.getAttribute('data-state'),state);
   assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
   console.log(state,await status.innerText());
   await p.getByRole('button',{name:'닫기',exact:true}).first().click();
   assert(await p.locator('#fieldbook').isVisible());
   if(state==='loading')continue;
   for(let i=0;i<3;i++)await p.keyboard.press('1');
   assert(await p.locator('.end').innerText());
  }
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});