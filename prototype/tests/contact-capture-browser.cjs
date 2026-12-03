// Local rendered-page regression check. Requires Playwright + Chromium and a static
// server at PROTOTYPE_TEST_URL (default http://127.0.0.1:8768). No remote calls allowed.
// 16 Nov 2026: prospects finished the flow without leaving a name or email. The hatch screen
// now asks; this checks the card shows, rejects a bad email, sends the details with the
// session save, and keeps them across a reload. Build 84: the details are the gate — the
// designs stay frosted and can't be picked or used until they're in. Dec 2026: the email is
// verified with a 6-digit code first; if the code service is down the prospect is let through.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
(async()=>{
  const origin=process.env.PROTOTYPE_TEST_URL||'http://127.0.0.1:8768';
  const shot=process.env.SHOT||'';
  const browser=await chromium.launch({headless:true,...(process.env.CHROME?{executablePath:process.env.CHROME}:{channel:'chromium'})});
  try{for(const verifyDown of [false,true]){const verifies=[];
    const context=await browser.newContext({viewport:{width:1280,height:900}});
    const page=await context.newPage();const errors=[];const saves=[];
    page.on('pageerror',e=>errors.push(e.message));
    await context.route('**/*',route=>{const u=new URL(route.request().url());
      if(u.origin===origin)return route.continue();
      if(/prototype-verify/.test(u.pathname)){const b=JSON.parse(route.request().postData()||'{}');verifies.push(b);
        if(verifyDown)return route.fulfill({status:503,contentType:'application/json',body:'{"ok":false,"error":"not-configured"}'});
        if(b.op==='send'&&/refused/.test(b.email))return route.fulfill({status:422,contentType:'application/json',body:'{"ok":false,"error":"bad-email"}'});
        if(b.op==='send')return route.fulfill({status:200,contentType:'application/json',body:'{"ok":true,"ticket":"1700000000000.abcdefghijklmnopqrstuvwxyzABCDEF"}'});
        const ok=b.code==='424242';return route.fulfill({status:ok?200:401,contentType:'application/json',body:JSON.stringify(ok?{ok:true,proof:'P'.repeat(32)}:{ok:false,error:'wrong',triesLeft:5})});}
      if(/prototype-session/.test(u.pathname)&&route.request().method()==='POST'){try{saves.push(JSON.parse(route.request().postData()));}catch(e){}return route.fulfill({status:200,contentType:'application/json',body:'{"ok":true}'});}
      // A drawn design (a 1x1 PNG): since the hatch no longer passes a failed draw off as a design,
      // the gate needs the portrait call to succeed.
      if(/prototype-portrait/.test(u.pathname))return route.fulfill({status:200,contentType:'application/json',body:JSON.stringify({image:'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg=='})});
      return route.fulfill({status:400,contentType:'application/json',body:'{}'});});
    await page.goto(origin+'/prototype/');await page.waitForSelector('#biz-intro');
    await page.fill('#biz-co','Pipe Pros');await page.fill('#biz-intro','small Brisbane plumbing business');
    await page.click('[data-action="team"]');await page.waitForSelector('#agent-name');
    await page.fill('#agent-name','Pip');await page.fill('#agent-look','a robot plumber with a wrench');
    await page.click('[data-action="generate"]');
    await page.waitForSelector('#who-card');
    assert.ok(await page.$('.hatch-row.is-veiled'),'designs start veiled');
    await page.waitForSelector('.egg-cell.is-ready',{timeout:20000});await page.waitForTimeout(1500);
    assert.equal(await page.$('[data-action="market"]'),null,'no Use this avatar while gated');
    await page.click('.egg-cell.is-ready');
    assert.equal(await page.$('.egg-cell.selected'),null,'gated design cannot be picked');
    assert.equal(await page.evaluate(()=>document.activeElement.id),'who-name','pick nudges to the name field');
    await page.click('.who-btn');
    assert.equal(await page.getAttribute('#who-name','aria-invalid'),'true','name required');
    assert.ok(await page.$('.who-note a[href="/privacy-policy.html#demo"]'),'collection notice links the policy');
    await page.fill('#who-name','Jane Doe');await page.fill('#who-email','jane@pipepros');
    await page.click('.who-btn');
    assert.equal(await page.getAttribute('#who-email','aria-invalid'),'true','bad email rejected');
    if(shot)await page.screenshot({path:shot.replace('.png','-card.png')});
    if(verifyDown){await page.fill('#who-email','Jane@PipePros.com.au');await page.click('.who-btn');}
    if(!verifyDown){
      // an address the mail provider refuses is bounced back to the prospect, not waved through
      await page.fill('#who-email','x@refused.example');await page.click('.who-btn');
      await page.waitForSelector('.who-err:not([hidden])');
      assert.match(await page.textContent('.who-err'),/can’t send to that address/);
      assert.ok(await page.$('.hatch-row.is-veiled'),'refused address keeps the veil');
      assert.equal(await page.$('.who-done'),null);
      await page.fill('#who-email','Jane@PipePros.com.au');await page.click('.who-btn');
      await page.waitForSelector('#who-code');
      // a reload with a code pending comes back to the code box (designs re-hatch first)
      await page.waitForTimeout(700);await page.reload();
      await page.waitForSelector('[data-action="generate"],#who-code');
      if(await page.$('[data-action="generate"]'))await page.click('[data-action="generate"]');
      await page.waitForSelector('#who-code');
      assert.equal(verifies.filter(v=>v.op==='send').length,2,'no second code sent after reload');
      assert.equal(verifies.at(-1).op,'send');assert.equal(verifies.at(-1).email,'Jane@PipePros.com.au');
      assert.ok(await page.$('.hatch-row.is-veiled'),'still veiled until the code is in');
      await page.fill('#who-code','111111');await page.waitForSelector('.who-err:not([hidden])');
      assert.match(await page.textContent('.who-err'),/doesn’t match/);
      assert.ok(await page.$('.hatch-row.is-veiled'),'wrong code keeps the veil');
      await page.fill('#who-code','424242');
    }
    await page.waitForSelector('.who-done');
    assert.match(await page.textContent('.who-done'),verifyDown?/Thanks, Jane.*Jane@PipePros\.com\.au/:/Email verified, Jane.*Jane@PipePros\.com\.au/);
    if(shot)await page.screenshot({path:shot});
    assert.equal(await page.$('.hatch-row.is-veiled'),null,'veil lifts on save');
    await page.waitForSelector('[data-action="market"]');
    await page.click('.egg-cell.is-ready');assert.ok(await page.$('.egg-cell.selected'),'pickable after save');
    await page.waitForTimeout(1500);
    const last=saves[saves.length-1];
    assert.ok(last,'session pushed');assert.equal(last.you,'Jane Doe');assert.equal(last.email,'Jane@PipePros.com.au');
    await page.waitForTimeout(800);
    const snap=await page.evaluate(()=>new Promise(ok=>{const r=indexedDB.open('ah-prototype',1);r.onsuccess=()=>{const q=r.result.transaction('session','readonly').objectStore('session').get('/prototype/');q.onsuccess=()=>ok(q.result);};}));
    assert.equal(snap.email,'Jane@PipePros.com.au');assert.equal(snap.contactSaved,true);assert.equal(snap.emailVerified,!verifyDown);
    assert.equal(last.emailVerified,!verifyDown);assert.equal(last.emailProof,verifyDown?'':'P'.repeat(32),'server proof travels with the save');
    assert.deepEqual(errors,[]);
    console.log(`contact card${verifyDown?' (code service down → let through unverified)':' (email verified by code)'}: shown, validated, sent with the session save, kept for reload`);
    await context.close();
  }}finally{await browser.close();}
})().catch(e=>{console.error(e);process.exit(1);});
