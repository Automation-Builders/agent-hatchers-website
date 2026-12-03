// Walks the build-96 onboarding: business-type tiles (or "Something else" + a typed description),
// then one question per card — team size → where the time goes → company + website → tools →
// agent name → look. Stops on the look question unless `generate` is set, or earlier at `stopAt`.
// Research starts when the "where the time goes" card is continued.
async function walkWizard(page,{type,biz,size='2–5',pains=[],company='Test Co',site='',tools=[],name='Pip',look='',stopAt,generate=false}={}){
  await page.waitForSelector('[data-biz-type]');
  if(type)await page.click(`[data-biz-type="${type}"]`);
  else{await page.click('[data-biz-type="other"]');await page.fill('#biz-intro',biz);await page.click('[data-action="team"]');}
  const at=async q=>{await page.waitForSelector(`.wz[data-q="${q}"]`);return stopAt===q;};
  if(await at('size'))return;
  await page.click(`[data-size="${size}"]`);
  if(await at('pains'))return;
  for(const p of pains)await page.click(`[data-pain="${p}"]`);
  await page.click('[data-action="wz-next"]');
  if(await at('company'))return;
  await page.fill('#biz-co',company);if(site)await page.fill('#biz-site',site);
  await page.click('[data-action="wz-next"]');
  if(await at('tools'))return;
  for(const t of tools)await page.click(`[data-tool-tile="${t}"]`);
  await page.click('[data-action="wz-next"]');
  if(await at('name'))return;
  await page.fill('#agent-name',name);await page.click('[data-action="wz-next"]');
  if(await at('look'))return;
  if(look)await page.fill('#agent-look',look);
  if(generate)await page.click('[data-action="generate"]');
}
module.exports={walkWizard};
