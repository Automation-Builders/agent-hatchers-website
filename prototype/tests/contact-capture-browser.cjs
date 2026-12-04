// Local rendered-page regression check. Requires Playwright + Chromium and a static
// server at PROTOTYPE_TEST_URL (default http://127.0.0.1:8768). No remote calls allowed.
// 16 Nov 2026: prospects finished the flow without leaving a name or email. The hatch screen
// now asks; this checks the card shows, rejects a bad email, sends the details with the
// session save, and keeps them across a reload. Build 84: the details are the gate — the
// designs stay frosted and can't be picked or used until they're in. Dec 2026: the email is
// verified with a 6-digit code first; if the code service is down the prospect is let through.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const {walkWizard}=require('./wizard-helper.cjs');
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
    let portraits=0;page.on('request',r=>{if(/prototype-portrait/.test(r.url()))portraits++;});
    await page.goto(origin+'/prototype/');
    // Build 107: the email is its own question straight after the style; the designs draw meanwhile.
    await walkWizard(page,{biz:'small Brisbane plumbing business',company:'Pipe Pros',name:'Pip',look:'a robot plumber with a wrench',generate:true});
    await page.waitForSelector('.wz[data-q="email"] #who-card');
    assert.equal(await page.$('.egg-cell'),null,'agent not revealed before the email');
    await page.waitForTimeout(400);assert.ok(portraits>0,'designs start drawing while the email is asked');
    assert.ok(await page.$('.who-note a[href="/privacy-policy.html#demo"]'),'collection notice links the policy');
    // Marketing consent (build 108): an unticked box; the agent comes either way.
    assert.equal(await page.isChecked('#who-optin'),false,'consent box starts unticked');
    assert.match(await page.textContent('.who-optin'),/Send me occasional tips and updates from Agent Hatchers\. Unsubscribe anytime\./);
    if(verifyDown)await page.check('#who-optin');
    await page.fill('#who-email','jane@pipepros');await page.click('.who-btn');
    assert.equal(await page.getAttribute('#who-email','aria-invalid'),'true','bad email rejected');
    if(shot)await page.screenshot({path:shot.replace('.png','-card.png')});
    if(verifyDown){await page.fill('#who-email','Jane@PipePros.com.au');await page.click('.who-btn');}
    if(!verifyDown){
      // an address the mail provider refuses is bounced back to the prospect, not waved through
      await page.fill('#who-email','x@refused.example');await page.click('.who-btn');
      await page.waitForSelector('.who-err:not([hidden])');
      assert.match(await page.textContent('.who-err'),/can’t send to that address/);
      assert.equal(await page.$('.egg-cell'),null,'refused address does not reveal');
      await page.fill('#who-email','Jane@PipePros.com.au');await page.click('.who-btn');
      await page.waitForSelector('#who-code');
      // a reload with a code pending comes back to the code box
      await page.waitForTimeout(700);await page.reload();
      await page.waitForSelector('#who-code');
      assert.equal(verifies.filter(v=>v.op==='send').length,2,'no second code sent after reload');
      assert.equal(verifies.at(-1).op,'send');assert.equal(verifies.at(-1).email,'Jane@PipePros.com.au');
      await page.fill('#who-code','111111');await page.waitForSelector('.who-err:not([hidden])');
      assert.match(await page.textContent('.who-err'),/doesn’t match/);
      assert.equal(await page.$('.egg-cell'),null,'wrong code does not reveal');
      await page.fill('#who-code','424242');
    }
    // revealed: the hatch screen, ungated
    await page.waitForSelector('.hatch-zone .egg-cell');
    await page.waitForSelector('.who-done');
    assert.match(await page.textContent('.who-done'),verifyDown?/Thanks.*Jane@PipePros\.com\.au/:/Email verified.*Jane@PipePros\.com\.au/);
    if(shot)await page.screenshot({path:shot});
    assert.equal(await page.$('.hatch-row.is-veiled'),null,'no veil after the email');
    await page.waitForSelector('.egg-cell.is-ready',{timeout:20000});
    await page.waitForSelector('[data-action="market"]');
    await page.click('.egg-cell.is-ready');assert.ok(await page.$('.egg-cell.selected'),'pickable after the email');
    await page.waitForTimeout(1500);
    const last=saves[saves.length-1];
    assert.ok(last,'session pushed');assert.equal(last.email,'Jane@PipePros.com.au');
    assert.equal(last.marketing.given,verifyDown,'consent only when ticked');
    assert.equal(last.marketing.text,'Send me occasional tips and updates from Agent Hatchers. Unsubscribe anytime.','the wording they saw travels with it');
    if(verifyDown)assert.ok(!isNaN(Date.parse(last.marketing.at)),'tick time recorded');else assert.equal(last.marketing.at,'');
    await page.waitForTimeout(800);
    const snap=await page.evaluate(()=>new Promise(ok=>{const r=indexedDB.open('ah-prototype',1);r.onsuccess=()=>{const q=r.result.transaction('session','readonly').objectStore('session').get('/prototype/');q.onsuccess=()=>ok(q.result);};}));
    assert.equal(snap.email,'Jane@PipePros.com.au');assert.equal(snap.contactSaved,true);assert.equal(snap.emailVerified,!verifyDown);
    assert.equal(last.emailVerified,!verifyDown);assert.equal(last.emailProof,verifyDown?'':'P'.repeat(32),'server proof travels with the save');
    assert.deepEqual(errors,[]);
    console.log(`contact card${verifyDown?' (code service down → let through unverified)':' (email verified by code)'}: shown, validated, sent with the session save, kept for reload`);
    await context.close();
  }}finally{await browser.close();}
})().catch(e=>{console.error(e);process.exit(1);});
