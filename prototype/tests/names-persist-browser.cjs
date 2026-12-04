// Local rendered-page regression check. Requires Playwright + Chromium and a static
// server at PROTOTYPE_TEST_URL (default http://127.0.0.1:8768). No remote calls allowed.
// 15 Oct 2026 (QA): company and agent names typed on "Create your agent" were lost on
// Back → Next and on reload, before "Hatch 3 designs" was pressed. (Dec 2026: the company
// name moved to step 1.)
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const {walkWizard}=require('./wizard-helper.cjs');
(async()=>{
  const origin=process.env.PROTOTYPE_TEST_URL||'http://127.0.0.1:8768';
  const browser=await chromium.launch({headless:true,channel:'chromium'});
  try{
    const context=await browser.newContext({viewport:{width:1280,height:800}});
    const page=await context.newPage();const errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    await context.route('**/*',route=>new URL(route.request().url()).origin!==origin
      ?route.fulfill({status:400,contentType:'application/json',body:'{}'}):route.continue());
    await page.goto(origin+'/prototype/');
    await walkWizard(page,{biz:'small Brisbane plumbing business',size:'11–50',pains:['Chasing unpaid invoices'],company:'Pipe Pros',tools:['Xero'],stopAt:'name'});
    // Typed but not yet Continued: kept across Back → Continue and across a reload.
    await page.fill('#agent-name','Pip');
    const backTo=async q=>{await page.click('[data-action="back"]');await page.waitForSelector(`.wz[data-q="${q}"]`);};
    await backTo('tools');assert.equal(await page.getAttribute('[data-tool-tile="Xero"]','aria-pressed'),'true','tool after Back');
    await backTo('company');
    assert.equal(await page.inputValue('#biz-co'),'Pipe Pros','company after Back');
    for(const q of ['tools','name']){await page.click('[data-action="wz-next"]');await page.waitForSelector(`.wz[data-q="${q}"]`);}
    assert.equal(await page.inputValue('#agent-name'),'Pip','agent name after Back → Continue');
    await page.click('[data-action="wz-next"]');await page.waitForSelector('#agent-look');
    await page.fill('#agent-look','a robot plumber with a wrench');await page.waitForTimeout(700);   // past the 400ms save debounce
    await page.reload();await page.waitForSelector('#agent-look');
    assert.equal(await page.inputValue('#agent-look'),'a robot plumber with a wrench','look after reload');
    await backTo('name');assert.equal(await page.inputValue('#agent-name'),'Pip','agent name after reload');
    await backTo('tools');await backTo('company');
    assert.equal(await page.inputValue('#biz-co'),'Pipe Pros','company after reload');
    await backTo('pains');assert.equal(await page.getAttribute('[data-pain="Chasing unpaid invoices"]','aria-pressed'),'true','pain after reload');
    await backTo('size');assert.equal(await page.getAttribute('[data-size="11–50"]','aria-pressed'),'true','size after reload');
    await page.click('[data-action="back"]');await page.waitForSelector('#biz-intro');
    assert.equal(await page.inputValue('#biz-intro'),'small Brisbane plumbing business','business after Back to the start');
    // A business-type tile needs no typing: one tap and the size question is up.
    await page.click('[data-biz-type="law"]');await page.waitForSelector('.wz[data-q="size"]');
    assert.equal(await page.evaluate(()=>document.querySelector('.wz-row[data-biz-type]')),null,'on to the size question');   // build 107: no business chip above the card
    assert.deepEqual(errors,[]);
    console.log('names persist across Back and reload');
  }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exit(1);});
