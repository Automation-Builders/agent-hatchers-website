// Walks the build-94 onboarding: the one-box first screen, then the one-question-per-screen
// wizard (industry → company → website → tools → agent name → look). Stops on the look question
// unless `generate` is set. Any answer left out takes the quickest path (guess / skip).
async function walkWizard(page,{biz,company='Test Co',industry,site='',tools=[],name='Pip',look='',stopAt,generate=false}={}){
  await page.waitForSelector('#biz-intro');
  await page.fill('#biz-intro',biz);await page.click('[data-action="team"]');
  const at=async q=>{await page.waitForSelector(`.wz[data-q="${q}"]`);return stopAt===q;};
  if(await at('industry'))return;
  await page.click(industry?`[data-industry="${industry}"]`:'[data-industry].wz-tile.is-on, [data-industry="Something else"]');
  if(await at('company'))return;
  await page.fill('#biz-co',company);await page.click('[data-action="wz-next"]');
  if(await at('website'))return;
  if(site){await page.fill('#biz-site',site);await page.click('[data-action="wz-next"]');}else await page.click('[data-action="wz-skip"]');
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
