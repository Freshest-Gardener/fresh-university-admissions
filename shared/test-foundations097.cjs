/* Browser regression test. Run a static server at repository root, then
   FRESH_TEST_URL=http://127.0.0.1:8766 node shared/test-foundations097.cjs
   Requires Playwright and a Chromium executable (or its installed browser). */
const assert=require("node:assert/strict");
const {chromium}=require("playwright");
const url=process.env.FRESH_TEST_URL||"http://127.0.0.1:8766";
(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:["--no-sandbox"]});
 try{
 for(const [subject,count,checks] of [["ucat",8,6],["tmua",9,7]]){
 const context=await browser.newContext({viewport:{width:1440,height:900},reducedMotion:"reduce"});
 const page=await context.newPage();const errors=[];page.on("pageerror",e=>errors.push(e.message));
 await page.goto(url+"/"+subject+"/");const dialog=page.getByRole("dialog",{name:subject.toUpperCase()+" interactive foundations"});await dialog.waitFor({timeout:15000});
 assert.equal(await dialog.locator(".fi-chapter").count(),count);
 assert.equal(await page.locator("#app").evaluate(e=>e.closest('body > *').inert),true);
 await dialog.getByRole("button",{name:"Begin mini-class"}).click();
 let attempted=0;
 for(let i=1;i<count-1;i++){
 const quiz=dialog.locator(".fi-check");assert.equal(await quiz.count(),1);
 const sliders=dialog.getByRole("slider");for(let j=0;j<await sliders.count();j++){const slider=sliders.nth(j);const old=await slider.inputValue();await slider.press("End");const end=await slider.inputValue();if(end===old)await slider.press("Home");assert.notEqual(await slider.inputValue(),old);}
 const choices=quiz.locator(".fi-choice");assert.equal(await choices.count(),3);await choices.first().click();assert.match(await quiz.locator(".fi-live").innerText(),/Correct\.|Not quite\./);
 attempted++;
 if(subject==="ucat"&&i===1){await dialog.locator(".fi-evidence-line").nth(1).click();assert.match(await dialog.locator(".fi-stage .fi-live").innerText(),/Evidence found/)}
 if(subject==="tmua"&&i===7){await dialog.locator(".fi-token-button").nth(1).click();assert.match(await dialog.locator(".fi-stage .fi-live").innerText(),/Counterexample/)}
 if(subject==="tmua"&&i===2){assert.match(await dialog.locator(".fi-stage .fi-live").innerText(),/No real roots/)}
 await dialog.getByRole("button",{name:"Continue →",exact:true}).click();
 }
 assert.equal(attempted,checks);assert.match(await dialog.locator(".fi-stage").innerText(),new RegExp(checks+" / "+checks));
 await dialog.getByRole("button",{name:"Enter workspace →",exact:true}).click();assert.equal(await dialog.count(),0);
 assert.equal(await page.locator("#app").evaluate(e=>e.closest('body > *').inert),false);
 await page.reload();assert.equal(await dialog.count(),0);
 const replay=page.getByRole("button",{name:subject==="ucat"?"Foundations mini-class":"Replay TMUA foundations mini-class",exact:true});await replay.click();await dialog.waitFor();
 if(process.env.FRESH_TEST_SCREENSHOTS){await page.screenshot({path:process.env.FRESH_TEST_SCREENSHOTS+"/"+subject+"-welcome.png"});await dialog.locator(".fi-chapter").nth(2).click();await page.screenshot({path:process.env.FRESH_TEST_SCREENSHOTS+"/"+subject+"-chapter.png"});}
 await page.keyboard.press("Escape");assert.equal(await dialog.count(),0);
 await page.setViewportSize({width:390,height:844});await replay.click();await dialog.waitFor();
 await dialog.locator(".fi-chapter").nth(3).click();assert.equal(await dialog.evaluate(e=>e.scrollWidth<=e.clientWidth),true);
 const main=dialog.locator(".fi-main");assert.equal(await main.evaluate(e=>e.scrollWidth<=e.clientWidth+2),true);
 if(process.env.FRESH_TEST_SCREENSHOTS)await page.screenshot({path:process.env.FRESH_TEST_SCREENSHOTS+"/"+subject+"-mobile.png"});
 await dialog.getByRole("button",{name:"Skip to workspace",exact:true}).click();assert.equal(await dialog.count(),0);
 assert.deepEqual(errors,[],subject+" JS errors");await context.close();console.log("PASS "+subject+": "+count+" chapters, "+checks+" knowledge checks, sliders, completion, replay, Escape, mobile and no page errors");
 }
 const context=await browser.newContext();const p=await context.newPage();await p.goto(url+"/tmua/#TMUA/library");assert.equal(await p.locator("#fresh-foundations").count(),0);await context.close();
 console.log("PASS TMUA deep link bypasses first-visit introduction");
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)});
