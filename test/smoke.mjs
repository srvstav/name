import {chromium} from 'playwright';
import {preview} from 'vite';
import assert from 'node:assert/strict';
const server = process.env.URL ? null : await preview({preview:{host:'127.0.0.1',port:0}});
const origin=process.env.URL || 'http://127.0.0.1:'+server.httpServer.address().port;
const b=await chromium.launch({executablePath:process.env.CHROMIUM||undefined, args:['--no-sandbox']});
const names=['Say','Leafers','awe.land','100eva','Logic','Pramaan','Engineering Scale','Earth','sketch','radar','hush','act'];
try{
for(const width of [390,1440]){
 const p=await b.newPage({viewport:{width,height:width===390?844:960},isMobile:width===390,hasTouch:width===390});
 const errors=[],requests=[];
 p.setDefaultTimeout(6500);
 p.on('pageerror',e=>errors.push(e.message));
 p.on('request',r=>requests.push(r.url()));
 if(!process.env.URL)await p.route('**/*',async r=>{
    const u=r.request().url();
    if(u.startsWith(origin))return r.continue();
    if(r.request().resourceType()==='document'){await new Promise(resolve=>setTimeout(resolve,450));return r.fulfill({contentType:'text/html',body:'<h1>Embedded</h1>'})}
    return r.abort();
 });
 await p.goto(origin,{waitUntil:'load',timeout:40000});
 await p.waitForSelector('.hero__name');
 assert.deepEqual(await p.locator('.card__name').allTextContents(),names);
 assert.equal(await p.locator('.orbit,.orbit__time').count(),0);
 assert.equal(await p.locator('.seen-dots button').count(),12);
 await p.waitForTimeout(950);
 const view=async()=>p.evaluate(()=>({width:document.documentElement.scrollWidth,signature:document.querySelector('h1').getBoundingClientRect().toJSON(),paint:performance.getEntriesByType('paint').map(e=>[e.name,e.startTime]),video:[...document.querySelectorAll('video')].filter(e=>e.src).map(e=>[e.src,e.videoWidth,e.currentTime,e.error?.code])}));
 const state=await view();console.log(width,JSON.stringify(state));assert(state.width<=width+1);
 if(process.env.SHOTS)await p.screenshot({path:process.env.SHOTS+width+'.jpg'});
 const rail=p.locator('.rail');
 await rail.evaluate(e=>e.scrollIntoView({block:'center'}));
 await p.waitForTimeout(900);
 if(process.env.SHOTS)await p.screenshot({path:process.env.SHOTS+width+'rail.jpg'});
 for(const i of process.env.URL?[1,6]:[1,6,2,0,3,4,5,7,8,9,10,11]){
   const c=p.locator('.card').nth(i);await c.evaluate(e=>e.scrollIntoView({inline:'center',block:'center',behavior:'instant'}));
   await p.waitForTimeout(260);
   if(width===1440&&i===1){await c.hover();await p.waitForTimeout(380)}
   await c.click({timeout:6000});
   const dialog=p.getByRole('dialog');await dialog.waitFor();
   assert.equal(await dialog.locator('h2').innerText(),names[i]);
   if(i===7)assert.equal(await dialog.locator('video').count(),1);
   if(i!==11 && i!==7){
    await dialog.locator('.embed.ready').waitFor({timeout:25000});
    assert.equal(await p.locator('iframe').count(),1);
    if(i===6)assert.equal(await dialog.frameLocator('iframe').locator('h1').textContent(),'Engineering Scale');
    if(i===1&&!process.env.URL)assert.equal(requests.filter(u=>u==='https://leafers.in/').length,1);
   }
   await dialog.locator('.sheet__close').click();await dialog.waitFor({state:'detached'});
 }
 console.log('errors',errors.slice(0,3));assert.deepEqual(errors,[]);
 await p.close();console.log(width,'passed');
}
}finally{await b.close();await server?.close()}
